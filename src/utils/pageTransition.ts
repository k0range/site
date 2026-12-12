const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
if (!mediaQuery.matches) {
  const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));
  const runTransition = async () => {
    let delayMs = 80;

    const main = document.querySelector("main");
    if (!main) {
      return;
    }

    const nodes = main.querySelectorAll<HTMLElement>(".page-transition");

    for (const n of nodes) {
      if (n.classList.contains("nojs-only")) {
        continue;
      }

      n.classList.add("show");
      //setTimeout(() => {
      //  n.classList.remove(...["page-transition", "show"])
      //}, 400)
      await delay(delayMs);
      delayMs *= 0.9;
    }
  };

  document.addEventListener("astro:after-swap", async () => {
    runTransition();
  });

  runTransition();
}
