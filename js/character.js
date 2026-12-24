// Вариант «с характером»: интро-экран (кристалл + пробой молнией) и подгонка крупных заголовков.
(function () {
  /* 1. Интро-экран (~7.6 сек): 2 сек тишины → на 3–4 сек кристалл + молния → +3 сек заземление → на 7–8 сек открывается сайт */
  const intro = document.getElementById("intro");
  if (intro) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = () => {
      if (intro.dataset.done) return;
      intro.dataset.done = "1";
      intro.classList.add("is-leaving");
      document.body.classList.remove("has-intro");
      setTimeout(() => intro.remove(), 780);
    };
    if (reduced) {
      document.body.classList.remove("has-intro");
      intro.remove();
    } else {
      intro.addEventListener("click", finish, { once: true });
      setTimeout(finish, 6900);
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
