/**
 * full_backup.js v3.0 - Supply Chain Finance System Complete Backup
 * 
 * Usage: node full_backup.js
 * 
 * What it does:
 * 1. Syncs DATA_BACKUP.md from index.html (extracts latest data)
 * 2. Backs up all core files to a timestamped directory
 * 3. Counts companies and industries
 * 4. Writes a backup report
 * 
 * Restore: node restore_data.js
 */

const fs = require('fs');
const path = require('path');

const WORKSPACE = 'C:/Users/Administrator/.qclaw/workspace';

const CORE_FILES = [
    'index.html',
    'DATA_BACKUP.md',
    'server.js',
    'ref_page.html',
    'restore_data.js',
    'BACKUP_GUIDE.md',
    'package.json',
];

const now = new Date();
const ts = now.toISOString().replace(/[:.]/g, '-').substring(0, 19);
const backupDir = path.join(WORKSPACE, 'backup_' + ts);

console.log('========================================');
console.log('  Supply Chain Finance - Backup v3.0');
console.log('========================================\n');

let companyCount = 0;
let industryCount = 0;

console.log('[1/3] Syncing DATA_BACKUP.md ...');
try {
    const indexPath = path.join(WORKSPACE, 'index.html');
    const indexContent = fs.readFileSync(indexPath, 'utf8');

    const cdStart = indexContent.indexOf('const companyData = {');
    const idStart = indexContent.indexOf('const industryData = {');
    if (cdStart < 0 || idStart < 0) {
        console.log('  ERROR: companyData or industryData not found');
        process.exit(1);
    }

    const companyData = indexContent.substring(cdStart, idStart).trimEnd();
    const industryData = indexContent.substring(idStart).trimEnd();

    companyCount = (companyData.match(/'[^']+':\s*\{/g) || []).length;
    industryCount = (industryData.match(/'[^']+':\s*\{/g) || []).length;

    const dateStr = now.toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' });
    const header = '# Supply Chain Finance Data Backup\n'
        + '> Auto-generated | ' + dateStr + '\n'
        + '> Source: index.html (DO NOT edit manually)\n\n'
        + '---\n\n'
        + '## companyData\n\n'
        + companyCount + ' companies:\n\n';

    const footer = '\n---\n\n## industryData\n\n' + industryCount + ' industries:\n\n';

    const backupMd = header + companyData + footer + industryData;
    const backupMdPath = path.join(WORKSPACE, 'DATA_BACKUP.md');
    fs.writeFileSync(backupMdPath, backupMd, 'utf8');

    const sizeKB = (Buffer.byteLength(backupMd, 'utf8') / 1024).toFixed(1);
    console.log('  OK   DATA_BACKUP.md synced (' + companyCount + ' companies, ' + industryCount + ' industries, ' + sizeKB + ' KB)');
} catch (e) {
    console.log('  ERROR: ' + e.message);
    process.exit(1);
}

console.log('\n[2/3] Creating backup directory ...');
fs.mkdirSync(backupDir, { recursive: true });
console.log('  OK   ' + backupDir);

console.log('\n[3/3] Copying core files ...');
let totalSize = 0;
CORE_FILES.forEach(function(file) {
    var src = path.join(WORKSPACE, file);
    var dst = path.join(backupDir, file);
    if (fs.existsSync(src)) {
        var stat = fs.statSync(src);
        fs.copyFileSync(src, dst);
        var sizeKB = (stat.size / 1024).toFixed(1);
        totalSize += stat.size;
        var padded = file.padEnd(20);
        console.log('  OK   ' + padded + ' ' + sizeKB + ' KB');
    } else {
        console.log('  SKIP ' + file);
    }
});

var reportPath = path.join(backupDir, 'BACKUP_REPORT.json');
fs.writeFileSync(reportPath, JSON.stringify({
    timestamp: ts,
    backupDir: backupDir,
    stats: { totalSize: totalSize, companyCount: companyCount, industryCount: industryCount }
}, null, 2), 'utf8');

console.log('\n========================================');
console.log('  Backup complete!');
console.log('========================================');
console.log('  Directory: ' + backupDir);
console.log('  Size:      ' + (totalSize / 1024).toFixed(1) + ' KB');
console.log('  Companies: ' + companyCount);
console.log('  Industries:' + industryCount);
console.log('');
console.log('  Restore: node restore_data.js');
console.log('========================================');
