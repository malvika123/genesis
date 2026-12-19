// The host side of the settled-world cache (entry 297): keys by seed, settling days and settings; stores the engine's snapshot on disk
// (v8 serialisation keeps typed arrays exact). Use: require('./spincache').install(dir) before building worlds.
const fs = require('fs'), path = require('path'), v8 = require('v8'), crypto = require('crypto');
function install(dir) {
  fs.mkdirSync(dir, { recursive: true });
  // the key includes every engine source file, so any code change makes old settled worlds unusable
  const srcDir = path.join(__dirname, '..', 'src'), order = fs.readFileSync(path.join(srcDir, 'ORDER'), 'utf8').trim().split(/\n/),
    codeHash = crypto.createHash('sha256').update(order.map((n) => fs.readFileSync(path.join(srcDir, n + '.js'), 'utf8')).join('\n') + fs.readFileSync(path.join(__dirname, 'engine-api.js'), 'utf8')).digest('hex');
  globalThis.__SPINCACHE = {
    key: (seed, spin, cfg) => crypto.createHash('sha256').update(JSON.stringify({ seed, spin, cfg, codeHash })).digest('hex').slice(0, 32),
    get: (k) => { const f = path.join(dir, k + '.bin'); return fs.existsSync(f) ? v8.deserialize(fs.readFileSync(f)) : null; },
    set: (k, s) => { const f = path.join(dir, k + '.bin'), t = f + '.' + process.pid + '.tmp'; fs.writeFileSync(t, v8.serialize(s)); fs.renameSync(t, f); },
  };
}
module.exports = { install };
