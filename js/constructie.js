// De constructielaag. Zonder dit script blijft de pagina volledig leesbaar.
(() => {
  "use strict";

  const name = document.getElementById("naam");
  const range = document.getElementById("snede");
  const metrics = name.querySelector(".name__metrics");

  const moveCut = () => {
    const thumb = parseFloat(getComputedStyle(document.documentElement).fontSize) * 2.75;
    const x = thumb / 2 + (range.value / 100) * (range.clientWidth - thumb);
    name.style.setProperty("--cut", `${x}px`);
    range.setAttribute("aria-valuetext", `${range.value}% afgewerkt, ${100 - range.value}% constructie`);
  };

  // Meet de echte letterhoogtes en teken per regel de hulplijnen.
  const drawMetrics = () => {
    const style = getComputedStyle(name);
    const ctx = document.createElement("canvas").getContext("2d");
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const cap = ctx.measureText("H").actualBoundingBoxAscent;
    const x = ctx.measureText("x").actualBoundingBoxAscent;
    const top = name.getBoundingClientRect().top;

    const baselines = new Set();
    for (const word of name.querySelectorAll(".name__outline span")) {
      const probe = document.createElement("i");
      probe.style.cssText = "display:inline-block;width:0;height:0";
      word.append(probe);
      baselines.add(Math.round(probe.getBoundingClientRect().bottom - top));
      probe.remove();
    }

    metrics.replaceChildren();
    for (const base of baselines) {
      for (const [label, height] of [["kapitaal", cap], ["x-hoogte", x], ["basislijn", 0]]) {
        const line = document.createElement("i");
        line.style.top = `${Math.round(base - height)}px`;
        const text = document.createElement("b");
        text.textContent = height ? `${label} ${Math.round(height)} px` : label;
        line.append(text);
        metrics.append(line);
      }
    }
  };

  name.classList.add("is-cut");
  name.querySelector(".name__cut").hidden = false;
  document.querySelector(".cut").hidden = false;
  range.addEventListener("input", moveCut);

  const measure = () => {
    moveCut();
    drawMetrics();
  };

  new ResizeObserver(measure).observe(name);
  document.fonts.ready.then(measure);

  // Sluit het mobiele menu na een keuze.
  const menu = document.getElementById("menu");
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a") && menu.matches(":popover-open")) menu.hidePopover();
  });
})();
