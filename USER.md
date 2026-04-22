# USER.md - About Your Human

- **Name:** (待补充)
- **What to call them:** (待补充)
- **Timezone:** Asia/Shanghai (GMT+8)
- **Notes:**

## 工作上下文

- 维护一个供应链金融数据中心的 HTML 页面 (`index.html`)
- 页面包含企业查询功能、`companyData`（企业数据）、`industryData`（行业数据）等核心数据
- 参考页面：https://steady-croissant-0c44c8.netlify.app/
- 布局：4个统计卡片 + 行业查询 + 企业查询 + 结果展示区

## ⚠️ 重要规则（用户明确要求）

- **修改 index.html 时必须保持原有数据不动**：每次新增或更新企业，之前的所有数据都不能丢失
- **绝不重建整个 JS**，只在正确位置追加或替换
- 每次修改后：校验企业总数、行业总数、JS语法大括号平衡、抽查数据完整性

## 📦 备份体系（2026-04-16 完整版）

### 核心文件清单
| 文件 | 说明 | 大小 |
|------|------|------|
| `index.html` | 主页面（含所有数据 + 联网搜索） | ~205KB |
| `server.js` | API 服务器（prosearch 联网查询） | ~18KB |
| `DATA_BACKUP.md` | companyData + industryData 纯文本备份 | ~176KB |
| `restore_data.js` | 一键恢复脚本（v3.0，含联网搜索） | ~13KB |
| `ref_page.html` | 参考页面框架（HTML/CSS/JS，不含数据） | ~40KB |
| `full_backup.js` | 完整备份脚本 | ~4KB |
| `启动系统.bat` | Windows 一键启动（含服务器） | ~756B |

### 带时间戳备份目录
- `backup_YYYY-MM-DD_HH-MM-SS/` — 运行 `node full_backup.js` 生成
- `index_backup_*.html` — 每次运行 `restore_data.js` 自动生成
- 最新备份：`backup_2026-04-16T01-54-32/`

### 一键恢复命令
```
node restore_data.js
```
**功能**（v3.0）：
1. 从 `DATA_BACKUP.md` 提取数据
2. 从 `ref_page.html` 获取框架
3. 注入联网搜索功能（API_BASE + performOnlineSearch + displayOnlineResult 等）
4. 自动添加"🌐 联网搜索"按钮
5. 修复 3 个已知 bug
6. 运行前自动备份当前 index.html

### 已知 bug（restore_data.js v3.0 已全部修复）
1. `updateStats()` 引用不存在的 `totalIndustries` DOM ID
2. `performCompanySearch()` 错误使用 `industryData[key]`
3. `performIndustrySearch()` 错误使用 `companyData[key]`

### 服务器自启动
- Windows 计划任务 `QClawSupplyChainServer` — 开机自动启动 server.js
- 手动重启：`node C:/Users/Administrator/.qclaw/workspace/server.js`

### 更新 DATA_BACKUP.md（每次修改数据后必须）
1. 修改 index.html 数据后
2. 从 index.html 提取 companyData 和 industryData 写入 DATA_BACKUP.md
3. 运行 `node full_backup.js` 生成新备份

## ☁️ 云端备份状态

**腾讯 SMH COS 上传端点 `/proxy/qclaw-cos` 当前返回 HTTP 500（服务端故障）**
- `list` 命令 ✅ 正常
- `upload` / `batch-upload` 命令 ❌ 持续 500 错误

**云端已有文件**：DATA_BACKUP.md / full_backup.js / ref_page.html / restore_data.js

**云端恢复后手动上传**：
```bash
# 上传核心文件到 supply_chain/ 目录：
index.html | DATA_BACKUP.md | restore_data.js | ref_page.html
```

## 🆕 联网实时搜索系统（2026-04-16）

### 架构
- **server.js** (18 KB): 后端API，监听 `http://localhost:38888`
- **prosearch.cjs**: 底层搜索（调用 AUTH_GATEWAY_PORT=19000）
- **index.html**: 前端，新增"🌐 联网搜索"紫色按钮

### 启动方式
```
node C:/Users/Administrator/.qclaw/workspace/server.js
# 然后在浏览器打开 index.html
```
Windows 计划任务已配置开机自启动。

### API
```
POST http://localhost:38888/api/search
{ "company": "企业名称" }
返回: { success, data: { sources[], serviceMode, registrationTime, financingRound, ... } }
```

### 返回字段（每字段约 200 字）
- registrationTime / financingRound / companyScale（各截断 200 字）
- upstreamDownstream / financialProducts / industryIntro（各截断 200 字）
- serviceMode（截断 6 段，约 2000 字）
- sources（保留全部 URL）

### 数据来源限制
官网、微信公众号、企查查、天眼查、银行官网、工信部、权威媒体、IT桔子、36氪等。禁止 AI 编造。

## 🔑 修复记录

### restore_data.js Bug（历史）
- Bug1: `updateStats()` 中 `totalIndustries`（DOM ID 不存在）→ 已注释
- Bug2: `industryData[key]` 错用为 `companyData[key]` → 已修复
- Bug3: `performIndustrySearch` 中 `companyData[key]` → 应为 `industryData[key]` → 已修复
