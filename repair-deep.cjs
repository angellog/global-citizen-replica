const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const NM = 'node_modules';

function findMissing(dir) {
  const missing = [];
  try {
    const entries = fs.readdirSync(dir, {withFileTypes: true});
    for (const e of entries) {
      if (e.name.startsWith('.') || e.name === '.bin') continue;
      const full = path.join(dir, e.name);
      if (e.isDirectory()) {
        try {
          const pkgJson = path.join(full, 'package.json');
          if (fs.existsSync(pkgJson)) {
            const pkg = JSON.parse(fs.readFileSync(pkgJson, 'utf8'));
            const deps = Object.keys(pkg.dependencies || {});
            for (const dep of deps) {
              const depPath = path.join(full, 'node_modules', dep);
              const topLevel = path.join(NM, dep);
              if (!fs.existsSync(path.join(depPath, 'package.json')) && !fs.existsSync(path.join(topLevel, 'package.json'))) {
                missing.push(dep);
              }
            }
          }
        } catch(e) {}
        missing.push(...findMissing(full));
      }
    }
  } catch(e) {}
  return [...new Set(missing)];
}

const missing = findMissing(NM);
console.log('Nested missing deps:', missing.length);

let ok = 0;
for (const dep of missing) {
  const dest = path.join(NM, dep);
  if (fs.existsSync(path.join(dest, 'package.json'))) { ok++; continue; }
  try {
    const url = 'https://registry.npmjs.org/' + dep.replace('/', '%2F');
    const data = JSON.parse(execSync('curl -sL "' + url + '"', {timeout: 15000}));
    const latest = data['dist-tags'].latest;
    const tarball = data.versions[latest].dist.tarball;
    fs.mkdirSync(dest, {recursive: true});
    execSync('curl -sL "' + tarball + '" | tar xz --strip-components=1', {cwd: dest, timeout: 15000});
    process.stdout.write('.');
    ok++;
  } catch(e) {
    process.stdout.write('x');
  }
}

console.log('\nFixed:', ok, '/', missing.length);
