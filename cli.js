#!/usr/bin/env node
/* FOUNDRY-BUILT · Lorem Ipsum — terminal surface. Zero deps.
     node cli.js 3                 # 3 paragraphs
     node cli.js --sentences 5
     node cli.js --words 40 */
const core = require("./core.js");
const a = process.argv.slice(2);
let units = "paragraphs", count = 3;
if (a.includes("--words")) { units = "words"; count = +a[a.indexOf("--words") + 1] || 40; }
else if (a.includes("--sentences")) { units = "sentences"; count = +a[a.indexOf("--sentences") + 1] || 5; }
else if (a[0] && !isNaN(+a[0])) count = +a[0];
console.log(core.generate({ units, count, startWithLorem: true }));
