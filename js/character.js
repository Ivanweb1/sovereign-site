// Вариант «с характером»: огромные слова подгоняются ровно под ширину блока.
(function () {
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
