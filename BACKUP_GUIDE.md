# 供应链金融系统 - 备份与恢复指南

> 最后更新: 2026-04-22

## 快速操作

| 操作 | 命令 |
|------|------|
| 启动系统 | `node server.js` 然后浏览器打开 `index.html` |
| 创建备份 | `node full_backup.js` |
| 恢复数据 | `node restore_data.js` |

---

## 核心文件

| 文件 | 说明 | 大小 |
|------|------|------|
| `index.html` | 主页面（含所有企业数据 + 函数） | ~214 KB |
| `server.js` | API 服务器（联网搜索后端） | ~9.9 KB |
| `DATA_BACKUP.md` | 纯数据备份（61企/22行业） | ~190 KB |
| `restore_data.js` | 一键恢复脚本 | ~3.9 KB |
| `ref_page.html` | HTML 框架（无数据） | ~39.5 KB |
| `full_backup.js` | 完整备份脚本（自动同步 DATA_BACKUP.md） | ~4 KB |

---

## 数据统计（2026-04-22）

- **企业数量**: 61 家
- **行业数量**: 22 个
- **服务器端口**: 38888
- **公网 API**: https://quantum-blog-respond-deal.trycloudflare.com

---

## GitHub 永久备份

```
仓库: github.com/Ashin97/supply-chain-api
分支: main
状态: 已推送（自动同步）
Netlify: supplychainfinance.netlify.app
```

每次修改后运行 `node full_backup.js` 并手动 push：
```bash
cd C:\Users\Administrator\.qclaw\workspace
git add index.html DATA_BACKUP.md server.js restore_data.js ref_page.html full_backup.js BACKUP_GUIDE.md
git commit -m "Update: 描述本次修改"
git push origin main
```

---

## 备份目录

`backup_YYYY-MM-DDTHH-MM-SS/` — 每次运行 full_backup.js 生成，包含：
- 所有核心文件副本
- BACKUP_REPORT.json（备份报告）

---

## 恢复流程

```bash
node restore_data.js
```

脚本自动：
1. 从 DATA_BACKUP.md 提取最新数据
2. 从 ref_page.html 获取框架
3. 注入联网搜索功能
4. 修复 3 个已知 bug
5. 运行前自动备份当前 index.html

---

## 注意事项

1. **修改数据后**：运行 `node full_backup.js` 更新备份并推送到 GitHub
2. **页面损坏时**：运行 `node restore_data.js` 恢复
3. **服务器启动**：`node server.js`（需后台运行保持端口 38888）
4. **浏览器访问**：打开 index.html（本地）或 supplychainfinance.netlify.app（公网）
5. **联网搜索**：必须先启动 server.js，否则按钮无效

---

## 联网搜索架构

```
浏览器 → index.html
       → POST /api/search
       → server.js (localhost:38888)
       → spawn prosearch.cjs
       → Auth Gateway (19000)
       → 返回搜索结果

公网访问时 server.js 通过 Cloudflare Quick Tunnel 暴露
URL: https://quantum-blog-respond-deal.trycloudflare.com
```

---

## 创建时间: 2026-04-17 | 最后更新: 2026-04-22
