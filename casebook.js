(() => {
  // Keep Chinese terms intact in the text that changes as visitors interact.
  const phrases = /(?:每秒\s*)?\d+(?:\.\d+)?\s*(?:点幸运|点|次|张|倍|秒|小时|关)|精神熵|手动阶段|蓄力|超稀有|秘藏|青花|第四道工序|新组合|第一波|仓库|普通卡|基础奖池|棋盘|上游材料|技能树|回忆|击杀记录|半成品|警戒线|存活时间/g;
  const words = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter('zh-CN', {granularity:'word'}) : null;
  const keep = str => {
    const part = document.createElement('span');
    part.className = 'phrase';
    part.textContent = str;
    return part;
  };
  function protectText(node) {
    const s = node.nodeValue;
    if (!s.trim()) return;
    const result = document.createDocumentFragment();
    function segment(text) {
      if (!words) {result.append(text);return}
      for (const item of words.segment(text)) {
        const term = item.segment;
        result.append(item.isWordLike && term.length > 1 ? keep(term) : term);
      }
    }
    let start=0;
    for (const item of s.matchAll(phrases)) {
      segment(s.slice(start,item.index));
      result.append(keep(item[0]));
      start=item.index+item[0].length;
    }
    segment(s.slice(start));
    if (result.childElementCount) node.replaceWith(result);
  }
  function bindPhrases(el) {
    for (const node of [...el.childNodes]) {
      if (node.nodeType === Node.TEXT_NODE) protectText(node);
    }
  }
  document.querySelectorAll('.essay p,.essay dd,.synopsis p,.rulebook td p,.source,.guide').forEach(bindPhrases);
  const obs = new MutationObserver(entries => {
    for (const {target} of entries) if (!target.children.length) bindPhrases(target);
  });
  for(const el of document.querySelectorAll('.lab .explain, .cap > span')) {
    bindPhrases(el);
    obs.observe(el,{childList:true});
  }
})();
