// Вариант «с характером»: интро-экран (кристалл + пробой молнией) и подгонка крупных заголовков.
(function () {
  /* 1. Интро-экран: 2с тишины → спокойный монолит и молния → заземление → степенный выход заголовка и первого экрана */
  const intro = document.getElementById("intro");
  if (intro) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = (fast) => {
      if (intro.dataset.done) return;
      intro.dataset.done = "1";
      if (fast) intro.classList.add("is-fast-leave");
      intro.classList.add("is-leaving");
      // Интро спокойно уходит, затем степенно и весомо встаёт «Ваш профицитный бизнес» и остальной экран
      setTimeout(() => {
        document.body.classList.remove("has-intro");
        document.body.classList.add(fast ? "is-fast-leave" : "is-arriving");
      }, fast ? 180 : 750);
      setTimeout(() => {
        intro.remove();
        document.body.classList.remove("is-arriving", "is-fast-leave");
      }, fast ? 750 : 3400);
    };
    if (reduced) {
      document.body.classList.remove("has-intro");
      intro.remove();
    } else {
      intro.addEventListener("click", () => finish(true), { once: true });
      setTimeout(() => finish(false), 8000);
    }
  }

  /* 2. Огромные слова подгоняются ровно под ширину блока */
  const words = [...document.querySelectorAll(".mega__word")];
  function fitWords() {
    words.forEach((w) => {
      if (!w.parentElement.clientWidth) return;   // вкладка ещё не разложена — не сжимать слово в 0
      w.style.fontSize = "20px";
      const k = w.parentElement.clientWidth / w.scrollWidth;
      w.style.fontSize = Math.floor(20 * k * 0.995) + "px";
    });
  }

  fitWords();
  addEventListener("resize", fitWords);
  addEventListener("load", fitWords);
  if (document.fonts) document.fonts.ready.then(fitWords);
  new ResizeObserver(fitWords).observe(document.querySelector(".frame"));
})();
