/* FOUNDRY-BUILT · Lorem Ipsum — shared core engine (pure, zero dependencies).
   Generates words / sentences / paragraphs. UMD: window.LoremCore / require. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.LoremCore = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  const WORDS = ("lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum").split(" ");
  const LEAD = "Lorem ipsum dolor sit amet, consectetur adipiscing elit";
  const ri = n => Math.floor(Math.random() * n);

  function sentence() {
    const len = 6 + ri(10);
    const w = [];
    for (let i = 0; i < len; i++) w.push(WORDS[ri(WORDS.length)]);
    let s = w.join(" ");
    if (ri(3) === 0) { const at = 2 + ri(len - 3); w[at] += ","; s = w.join(" "); }
    return s[0].toUpperCase() + s.slice(1) + ".";
  }
  function paragraph() {
    const n = 3 + ri(4), out = [];
    for (let i = 0; i < n; i++) out.push(sentence());
    return out.join(" ");
  }

  function generate(opts) {
    opts = opts || {};
    const units = opts.units || "paragraphs";
    const count = Math.max(1, opts.count || 3);
    let parts = [];
    if (units === "words") {
      for (let i = 0; i < count; i++) parts.push(WORDS[ri(WORDS.length)]);
      let s = parts.join(" "); s = s[0].toUpperCase() + s.slice(1);
      return opts.startWithLorem ? "Lorem ipsum " + s : s;
    }
    for (let i = 0; i < count; i++) parts.push(units === "sentences" ? sentence() : paragraph());
    if (opts.startWithLorem && parts.length) {
      parts[0] = LEAD + ", " + parts[0][0].toLowerCase() + parts[0].slice(1);
    }
    return parts.join(units === "sentences" ? " " : "\n\n");
  }

  return { generate };
});
