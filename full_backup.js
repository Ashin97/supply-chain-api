/**
 * full_backup.js v3.0 - 供应链金融系统完整备份
 * 
 * 功能：
 * 1. 自动同步 DATA_BACKUP.md（从 index.html 提取最新数据）
 * 2. 备份所有核心文件到带时间戳目录
 * 3. 统计企业数量和行业数量
 * 4. 生成备份报告
 * 
 * 用法：node full_backup.js
 */

const fs = require('fs');
const path = require('path');

const WORKSPACE = 'C:/Users/Administrator/.qclaw/workspace';

// 核心文件列表（备份到时间戳目录）
const CORE_FILES = [
  'index.html',
  'DATA_BACKUP.md',
  'server.js',
  'ref_page.html',
  'restore_data.js',
  'BACKUP_GUIDE.md',
  'package.json',
];

// 创建时间戳
const now = new Date();
const ts = now.toISOString().replace(/[:.]/g, '-').substring(0, 19);
const backupDir = path.join(WORKSPACE, `backup_${ts}`);

// ============================================================
// Step 1: 同步 DATA_BACKUP.md
// ============================================================
console.log('========================================');
console.log('  供应链金融 - 完整备份 v3.0');
console.log('========================================\n');
console.log('[1/3] 同步 DATA_BACKUP.md ...');

let companyCount = 0;
let industryCount = 0;

try {
  const indexPath = path.join(WORKSPACE, 'index.html');
  const indexContent = fs.readFileSync(indexPath, 'utf8');

  // 提取 companyData
  const cdStart = indexContent.indexOf('const companyData = {');
  const idStart = indexContent.indexOf('const industryData = {');
  if (cdStart < 0 || idStart < 0) {
    console.log('  ERROR: 找不到 companyData 或 industryData');
    process.exit(1);
  }

  const companyData = indexContent.substring(cdStart, idStart).trimEnd();
  const industryData = indexContent.substring(idStart).trimEnd();

  // 统计企业数量
  companyCount = (companyData.match(/'[^']+':\s*\{/g) || []).length;
  industryCount = (industryData.match(/'[^']+':\s*\{/g) || []).length;

  // 构建 DATA_BACKUP.md
  const dateStr = now.toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' });
  const header = '# 供应链金融项目数据备份\n'
    + '> 自动生成 | ' + dateStr + '\n'
    + '> 来源：index.html（请勿手动编辑此文件）\n\n'
    + '---\n\n'
    + '## 数据来源说明\n\n'
    + '本文件包含 companyData 和 industryData 两个核心 JavaScript 数据对象。\n'
    + '每次修改 index.html 后运行本脚本自动同步。\n\n'
    + '---\n\n'
    + '## 数据格式\n\n'
    + '### companyData（企业数据）\n'
    + '格式：\'企业名称\': { industry, projects[], serviceMode?, registrationTime?, ... }\n\n'
    + '### industryData（行业数据）\n'
    + '格式：\'行业名称\': { hasProjects, companies[], projects[], totalAmount?, projectCount? }\n\n'
    + '---\n\n'
    + '## companyData（企业数据）\n\n'
    + companyCount + ' 家企业数据：\n\n';

  const footer = '\n---\n\n## industryData（行业数据）\n\n'
    + industryCount + ' 个行业数据：\n\n';

  const backupMd = header + companyData + footer + industryData;
  const backupMdPath = path.join(WORKSPACE, 'DATA_BACKUP.md');
  fs.writeFileSync(backupMdPath, backupMd, 'utf8');

  console.log('  OK   DATA_BACKUP.md 同步完成 (' + companyCount + '家企业, ' + industryCount + '个行业)');
  console.log('       文件大小: ' + (Buffer.byteLength(backupMd, 'utf8') / 1024).toFixed(1) + ' KB');
} catch (e) {
  console.log('  ERROR: ' + e.message);
  process.exit(1);
}

// ============================================================
// Step 2: 创建备份目录并复制文件
// ============================================================
console.log('\n[2/3] 创建备份目录 ...');
if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir, { recursive: true });
}
console.log('  OK   ' + backupDir);

console.log('\n[3/3] 复制核心文件 ...');
let totalSize = 0;
CORE_FILES.forEach(file => {
  const src = path.join(WORKSPACE, file);
  const dst = path.join(backupDir, file);
  if (fs.existsSync(src)) {
    const stat = fs.statSync(src);
    fs.copyFileSync(src, dst);
    const sizeKB = (stat.size / 1024).toFixed(1);
    totalSize += stat.size;
    console.log(`  OK   ${file.padEnd(20)} ${sizeKB.padStart(7)} KB`);
  } else {
    console.log(`  SKIP ${file.padEnd(20)} (不存在)`);
  }
});

// ============================================================
// Step 3: 生成备份报告
// ============================================================
const report = {
  timestamp: ts,
  backupDir: backupDir,
  files: CORE_FILES.filter(f => fs.existsSync(path.join(WORKSPACE, f))),
  stats: {
    totalSize: totalSize,
    companyCount: companyCount,
    industryCount: industryCount,
  }
};

const reportPath = path.join(backupDir, 'BACKUP_REPORT.json');
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf8');
console.log('');
console.log('  OK   BACKUP_REPORT.json');

// 更新最新备份标记
const latestTxt = path.join(WORKSPACE, 'backup_latest.txt');
fs.writeFileSync(latestTxt, backupDir, 'utf8');

console.log('');
console.log('========================================');
console.log('  备份完成！');
console.log('========================================');
console.log('  备份目录: ' + backupDir);
console.log('  总大小:   ' + (totalSize / 1024).toFixed(1) + ' KB');
console.log('  企业:     ' + companyCount + ' 家');
console.log('  行业:     ' + industryCount + ' 个');
console.log('');
console.log('  恢复命令: node restore_data.js');
console.log('========================================');
