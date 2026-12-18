// Build a browser-only copy from a fixed allowlist of files in this public repository.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const dest = path.resolve(process.argv[2] || path.join(root, "../Qicheng-Atlas-Offline"));
if (fs.existsSync(dest) && fs.readdirSync(dest).length) throw Error("请选择空的输出目录。");
const data = name => JSON.parse(fs.readFileSync(path.join(root, "data", name), "utf8"));
const m = data("manifest.json");
const files = { "manifest.json": m };
for (const name of [...m.companyChunks, ...m.ownershipChunks]) {
  if (!/^(?:companies|ownership)-\d{3,}\.json$/.test(name) || Object.hasOwn(files, name)) {
    throw Error("数据分片名不符合要求。");
  }
  files[name] = data(name);
}
const companies = m.companyChunks.flatMap(name => files[name]);
const codes = new Set(companies.map(c => c[0]));
const seen = new Set();
const index = new Map();
for (const [i, name] of m.ownershipChunks.entries()) {
  for (const [code, , holder, , pct, report] of files[name]) {
    const key = JSON.stringify([code, holder]);
    if (!codes.has(code) || seen.has(key) || report !== m.period || !Number.isFinite(pct) || pct < 0) {
      throw Error("请核对持股记录 " + code);
    }
    seen.add(key);
    if (!index.has(code)) index.set(code, new Set());
    index.get(code).add(i);
  }
}
if (codes.size !== m.companyCount || codes.size !== companies.length ||
    index.size !== m.companiesWithData || seen.size !== m.edgeCount ||
    Object.keys(m.ownershipIndex).length !== index.size ||
    [...index].some(([code, ids]) => JSON.stringify([...ids]) !== JSON.stringify(m.ownershipIndex[code]))) {
  throw Error("公开数据与分片清单不一致。");
}
const start = fs.readFileSync(path.join(root, "index.html"), "utf8")
  .replace("connect-src 'self'", "connect-src 'none'")
  .replace('<script src="app.js', '<script src="snapshot.js" defer></script>\n  <script src="app.js')
  .replace(/(app\.(?:js|css))\?v=[\d.]+/g, "$1");
if (!start.includes('src="snapshot.js"')) throw Error("请核对页面入口。");
fs.mkdirSync(dest, {recursive:true});
for (const name of ["app.js", "app.css", "mark.svg", "THIRD_PARTY.md"]) {
  fs.copyFileSync(path.join(root, name), path.join(dest, name));
}
fs.writeFileSync(path.join(dest,"snapshot.js"), "window.ATLAS_SNAPSHOT=" + JSON.stringify(files).replace(/</g,"\\u003c") + ";\n");
fs.writeFileSync(path.join(dest,"index.html"), start);
fs.writeFileSync(path.join(dest,"使用说明.txt"), "\uFEFF企澄 Atlas v2.1.1 公开离线版\r\n\r\n请完整解压，使用新版 Edge 或 Chrome 打开 index.html。各文件需放在同一文件夹。\r\n公司持股快照报告期为 2026 年 6 月 30 日。宽基和形态默认使用模拟数据，可导入自己的 CSV。\r\n无须安装、登录或导入密钥。外部参考链接需联网。仅供研究与复盘。\r\n\r\n宽基行情监测借鉴了 icccccccccy/kuanji-watch 的设计思路，感谢原作者。\r\nhttps://github.com/icccccccccy/kuanji-watch\r\nhttps://github.com/joy427/qicheng-atlas-public\r\n");
console.log(codes.size + " companies / " + index.size + " with holdings / " + seen.size + " records");
