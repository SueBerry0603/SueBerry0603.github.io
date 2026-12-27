(() => {
  // 与上方图集共用一组大图及键盘操作。
  const thumbs = document.querySelectorAll('.thumbs button');
  document.querySelectorAll('[data-shot]').forEach(button => {
    button.addEventListener('click', () => {
      thumbs[Number(button.dataset.shot)].click();
      document.querySelector('.main-shot').click();
    });
  });
})();
