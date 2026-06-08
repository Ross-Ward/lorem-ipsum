/* FOUNDRY-BUILT · Lorem Ipsum Generator — Foundry Tools (web surface). Uses LoremCore. */
(function () {
  "use strict";
  const { el, copy } = RW;
  const app = document.getElementById("app");
  let units = "paragraphs";

  function render() {
    app.replaceChildren(el("div.rw-card", null,
      el("div.rw-row", { style: { marginBottom: ".8rem" } },
        tab("Paragraphs", "paragraphs"), tab("Sentences", "sentences"), tab("Words", "words")),
      el("div.rw-row", null,
        el("label.rw-label", { style: { margin: 0 } }, "Count:"),
        el("input", { id: "n", type: "number", value: "3", min: "1", max: "200", style: { maxWidth: "110px" }, oninput: gen }),
        el("label", { style: { display: "flex", gap: ".4rem", alignItems: "center", fontWeight: "600", fontSize: ".9rem" } },
          el("input", { id: "lead", type: "checkbox", checked: "", onchange: gen }), "Start with “Lorem ipsum”"),
        el("button.rw-btn", { onclick: gen }, "↻ Generate"),
        el("button.rw-btn.ghost", { onclick: () => copy(document.getElementById("out").value) }, "Copy")),
      el("textarea", { id: "out", readonly: "", style: { marginTop: ".8rem", minHeight: "260px", fontFamily: "var(--rw-sans)" } })));
    document.getElementById("rw-year").textContent = new Date().getFullYear();
    gen();
  }
  function tab(label, u) { return el("button" + (units === u ? ".rw-btn" : ".rw-btn.ghost"), { onclick: () => { units = u; render(); } }, label); }
  function gen() {
    const count = Math.min(200, Math.max(1, parseInt(document.getElementById("n").value, 10) || 1));
    document.getElementById("out").value = LoremCore.generate({ units, count, startWithLorem: document.getElementById("lead").checked });
  }
  render();
})();
