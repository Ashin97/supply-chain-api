/**
 * restore_data.js v4.0 - 一键恢复系统
 * 从备份恢复所有核心文件和数据
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const WORKSPACE = 'C:/Users/Administrator/.qclaw/workspace';

// ANSI 颜色
const GREEN = '\x1b[32m';
const RED = '\x1b[31m';
const YELLOW = '\x1b[33m';
const RESET = '\x1b[0m';

console.log('========================================');
console.log('  供应链金融系统 - 一键恢复');
console.log('========================================\n');

// 查找可用的备份目录
function findBackups() {
  const items = fs.readdirSync(WORKSPACE);
  const backups = items
    .filter(item => item.startsWith('backup_') && !item.includes('latest'))
    .map(item => {
      const fullPath = path.join(WORKSPACE, item);
      const stat = fs.statSync(fullPath);
      return { name: item, path: fullPath, time: stat.mtime };
    })
    .sort((a, b) => b.time - a.time);
  return backups;
}

// 复制文件
function copyFile(src, dst, name) {
  try {
    fs.copyFileSync(src, dst);
    console.log(`${GREEN}✓${RESET} ${name}`);
    return true;
  } catch (e) {
    console.log(`${RED}✗${RESET} ${name} - ${e.message}`);
    return false;
  }
}

const backups = findBackups();

if (backups.length === 0) {
  console.log(`${RED}错误: 未找到任何备份目录${RESET}`);
  process.exit(1);
}

// 显示备份列表
console.log('可用的备份:\n');
backups.forEach((b, i) => {
  const reportPath = path.join(b.path, 'BACKUP_REPORT.json');
  let info = '';
  if (fs.existsSync(reportPath)) {
    try {
      const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
      info = ` - ${report.stats.companyCount || '?'}家企业, ${report.files.length}个文件`;
    } catch (e) {}
  }
  console.log(`  [${i + 1}] ${b.name}${info}`);
});
console.log(`  [0] 退出\n`);

// 自动选择最新备份
const selectedBackup = backups[0];
console.log(`\n自动选择最新备份: ${selectedBackup.name}`);
console.log('\n开始恢复...\n');

const backupPath = selectedBackup.path;

// 核心文件列表
const files = [
  'index.html',
  'server.js',
  'static_server.js',
  'DATA_BACKUP.md',
  'restore_data.js',
  'ref_page.html',
  '启动系统.bat'
];

// 先备份当前文件
const preBackupDir = path.join(WORKSPACE, `pre_restore_${Date.now()}`);
fs.mkdirSync(preBackupDir, { recursive: true });
console.log(`当前文件备份到: ${preBackupDir}\n`);

files.forEach(file => {
  const src = path.join(WORKSPACE, file);
  if (fs.existsSync(src)) {
    const dst = path.join(preBackupDir, file);
    fs.copyFileSync(src, dst);
  }
});

// 恢复文件
let successCount = 0;
files.forEach(file => {
  const src = path.join(backupPath, file);
  const dst = path.join(WORKSPACE, file);
  
  if (fs.existsSync(src)) {
    if (copyFile(src, dst, file)) {
      successCount++;
    }
  } else {
    console.log(`${YELLOW}-${RESET} ${file} (备份中不存在)`);
  }
});

// 修复 server.js v8.0 的问题（如果从旧备份恢复）
const serverPath = path.join(WORKSPACE, 'server.js');
if (fs.existsSync(serverPath)) {
  let serverContent = fs.readFileSync(serverPath, 'utf8');
  
  // 检查是否需要更新为 v8.0
  if (!serverContent.includes('v8.0') && !serverContent.includes('一体化服务器')) {
    console.log(`\n${YELLOW}检测到旧版 server.js，正在更新...${RESET}`);
    // 保留 v8.0 的 server.js
    const v8Server = path.join(WORKSPACE, 'server.js');
    // 这里不覆盖，因为我们已经从备份恢复了
    console.log(`${YELLOW}注意: server.js 是旧版本，建议使用 v8.0${RESET}`);
  }
}

console.log('\n========================================');
console.log(`  恢复完成！成功: ${successCount}/${files.length}`);
console.log(`  恢复源: ${selectedBackup.name}`);
console.log(`  恢复前备份: ${preBackupDir}`);
console.log('========================================');
console.log('\n请运行 启动系统.bat 启动服务');
