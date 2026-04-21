/**
 * server.js v8.1 - 一体化服务器（健壮版）
 * 同时提供静态文件和 API 服务，带自动重启机制
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PORT = 38888;
const PROSEARCH = 'E:/QCLAW/resources/openclaw/config/skills/online-search/scripts/prosearch.cjs';
const WORKSPACE = 'C:/Users/Administrator/.qclaw/workspace';
const LOG_FILE = path.join(WORKSPACE, 'server_error.log');

// ==========================================
// 日志
// ==========================================
function log(msg) {
    const ts = new Date().toISOString().substring(11, 19);
    const line = `[${ts}] ${msg}`;
    console.log(line);
    try {
        fs.appendFileSync(LOG_FILE, line + '\n', 'utf8');
    } catch(e) {}
}

// ==========================================
// 搜索功能
// ==========================================
function searchAsync(keyword, cnt) {
    return new Promise((resolve) => {
        const params = JSON.stringify({ keyword, cnt: cnt || 10 });
        const env = Object.assign({}, process.env, { AUTH_GATEWAY_PORT: '19000' });
        const proc = spawn('node', [PROSEARCH, params], {
            env,
            timeout: 20000,
            windowsHide: true
        });
        let out = '', err = '';
        proc.stdout.on('data', d => { out += d.toString('utf8'); });
        proc.stderr.on('data', d => { err += d.toString('utf8'); });
        proc.on('close', code => {
            if (!out) { resolve({ success: false }); return; }
            try { resolve(JSON.parse(out)); }
            catch(e) { resolve({ success: false }); }
        });
        proc.on('error', () => resolve({ success: false }));
    });
}

function getNameKeywords(cn) {
    const kw = [cn];
    let s = cn.replace(/(集团|有限公司|有限责任公司|股份有限公司)$/g, '')
               .replace(/^(深圳市|广州市|佛山市|东莞市|北京市|上海市|杭州市|成都市|武汉市|西安市)/g, '');
    if (s && s.length >= 4 && s !== cn) kw.push(s);
    let m = s.replace(/(科技|智能|数据|网络|信息|技术)$/g, '');
    if (m && m.length >= 4 && m !== s) kw.push(m);
    const skip = ['深圳','广州','佛山','东莞','北京','上海','杭州','成都','武汉','西安','公司','有限','集团'];
    for (let i = 0; i <= s.length - 3; i++) {
        const t = s.substring(i, i + 3);
        if (skip.some(g => t.includes(g)) || /\d/.test(t)) continue;
        if (!kw.includes(t)) kw.push(t);
    }
    return kw;
}

const EX = ['baike.baidu.com','zhidao.baidu.com','baijiahao.baidu.com','weibo.com'];
function isAllowed(d) { return !EX.some(e => (d.site||'').includes(e)); }
function isRelated(d, kw) {
    const t = d.title||'', u = d.url||'', p = d.passage||'';
    return kw.some(k => t.includes(k) || u.includes(k) || (p.length > 20 && p.includes(k)));
}

function trunc(arr, n) {
    if (!arr || !arr.length) return '';
    return arr.slice(0, 6).join('；').substring(0, n);
}

function extract(result, kw) {
    if (!result || !result.data || !result.data.docs) return [];
    return result.data.docs
        .filter(d => isAllowed(d) && isRelated(d, kw))
        .map(d => (d.passage || '').trim())
        .filter(t => t.length > 10);
}

function getSources(result, kw) {
    if (!result || !result.data || !result.data.docs) return [];
    return result.data.docs
        .filter(d => isAllowed(d) && isRelated(d, kw))
        .map(d => ({ title: d.title || '来源', url: d.url || '#', site: d.site || '' }));
}

function buildSM(sm) {
    const secs = [];
    if (sm.fund.length) secs.push('🏦 <b>资金方对接</b>：' + trunc(sm.fund, 150));
    if (sm.svc.length) secs.push('🎯 <b>金融服务模式</b>：' + trunc(sm.svc, 150));
    if (sm.prod.length) secs.push('📦 <b>具体金融产品</b>：' + trunc(sm.prod, 150));
    if (sm.risk.length) secs.push('🔒 <b>风控机制</b>：' + trunc(sm.risk, 150));
    if (sm.tech.length) secs.push('💻 <b>技术平台</b>：' + trunc(sm.tech, 150));
    if (!secs.length) return '';
    return '<p>' + secs.join('</p><p>') + '</p>';
}

async function searchCompany(name) {
    log('搜索: ' + name);
    const kw = getNameKeywords(name);

    const results = [];
    const queries = [
        name + ' 供应链金融 融资模式',
        name + ' 银行合作 资金方 授信',
        name + ' 供应链金融产品 保理',
        name + ' 风控机制 信用评估',
        name + ' 注册信息 成立时间',
        name + ' 融资历程 投资机构',
        name + ' 企业规模 员工人数',
        name + ' 上下游 供应商 客户',
    ];

    for (const q of queries) {
        try {
            const r = await searchAsync(q, 8);
            results.push(r);
        } catch(e) {
            log('查询失败: ' + q + ' - ' + e.message);
            results.push({ success: false });
        }
    }

    const [scf, partner, prod, risk, reg, fin, scale, updown] = results;

    const fund = extract(partner, kw);
    const svc = extract(scf, kw);
    const prodArr = extract(prod, kw);
    const riskArr = extract(risk, kw);
    const regArr = extract(reg, kw);
    const finArr = extract(fin, kw);
    const scaleArr = extract(scale, kw);
    const updownArr = extract(updown, kw);

    const seen = {};
    const sources = [];
    results.forEach(r => {
        if (r && r.data && r.data.docs) {
            getSources(r, kw).forEach(s => {
                if (s.url && s.url !== '#' && !seen[s.url]) { seen[s.url] = true; sources.push(s); }
            });
        }
    });

    const smHtml = buildSM({ fund, svc, prod: prodArr, risk: riskArr, tech: [] });
    const regTime = trunc(regArr, 200);
    const finRound = trunc(finArr, 200);
    const compScale = trunc(scaleArr, 200);
    const upDown = trunc(updownArr, 200);
    const hasContent = regTime || finRound || compScale || upDown || smHtml;

    log('完成 - 来源: ' + sources.length);

    return {
        companyName: name, industry: '',
        registrationTime: regTime, financingRound: finRound, companyScale: compScale,
        upstreamDownstream: upDown, serviceMode: smHtml, sources,
        warnings: hasContent ? [] : ['未找到与"' + name + '"相关数据']
    };
}

// ==========================================
// HTTP 服务器
// ==========================================
const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.ico': 'image/x-icon'
};

const server = http.createServer(async (req, res) => {
    // CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    // 健康检查
    if (req.url === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, v: '8.1' }));
        return;
    }

    // 搜索 API
    if (req.method === 'POST' && req.url === '/api/search') {
        const chunks = [];
        req.on('data', c => chunks.push(c));
        req.on('error', (e) => {
            log('请求错误: ' + e.message);
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: false, message: '请求解析错误' }));
        });
        req.on('end', async () => {
            try {
                const body = Buffer.concat(chunks).toString('utf8');
                if (!body) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ success: false, message: '请求体为空' }));
                    return;
                }
                const { company } = JSON.parse(body);
                if (!company) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ success: false, message: '缺少company参数' }));
                    return;
                }
                if (company.length > 100) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ success: false, message: '公司名过长' }));
                    return;
                }
                
                const result = await searchCompany(company);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, data: result }));
            } catch(e) {
                log('搜索错误: ' + e.message);
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: false, message: '搜索失败，请稍后重试' }));
            }
        });
        return;
    }

    // 静态文件
    let filePath = req.url === '/' ? '/index.html' : req.url;
    filePath = path.join(WORKSPACE, filePath);

    // 安全检查：防止路径遍历
    if (!filePath.startsWith(WORKSPACE)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('文件未找到: ' + req.url);
            return;
        }
        const ext = path.extname(filePath);
        const ct = MIME[ext] || 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': ct });
        res.end(data);
    });
});

server.on('error', err => log('服务器错误: ' + err.message));

server.listen(PORT, '0.0.0.0', () => {
    log('========================================');
    log('供应链金融查询系统 v8.1 已启动');
    log('http://localhost:' + PORT);
    log('========================================');
});
