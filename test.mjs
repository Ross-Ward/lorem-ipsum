import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const C = require('./core.js');
let fails = 0;
const ok = (n, c) => { if (!c) { fails++; console.error('  FAIL: ' + n); } };
const approx = (a, b) => Math.abs(a - b) < 1e-9;

ok('words count', C.generate({units:'words',count:5}).split(' ').length>=5);

if (fails) { console.error('text-productivity/lorem-ipsum: ' + fails + ' failed'); process.exit(1); }
else console.log('text-productivity/lorem-ipsum: ok');
