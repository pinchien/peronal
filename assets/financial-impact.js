/* V4 Financial Impact addition. Load after the existing V4 application script. */
(() => {
  const copy = {
    en: {
      eyebrow: 'FINANCIAL & OPERATIONAL IMPACT',
      title: 'IT Budget, Procurement & Cloud Optimization',
      summary: 'Managed USD 300K+ in annual IT budget and USD 120K+ in technology procurement; delivered USD 43K+ in annual cloud savings and up to 95% cost reduction through optimization.',
      items: [
        ['USD 300K+', 'Annual IT budget managed'],
        ['USD 120K+', 'Technology procurement managed'],
        ['USD 43K+', 'Annual cloud savings'],
        ['Up to 95%', 'Cost reduction through optimization']
      ],
      scope: 'The 95% figure represents the maximum reduction achieved in an optimization scope, not overall IT spending. Budget, procurement, and savings are distinct measures and should not be added together.'
    },
    zh: {
      eyebrow: '財務與營運成果',
      title: 'IT 預算、技術採購與雲端成本優化',
      summary: '管理年度 IT 預算逾 30 萬美元及技術採購逾 12 萬美元，透過雲端與技術資源優化，每年節省雲端費用逾 4.3 萬美元，特定優化項目的成本降幅最高達 95%。',
      items: [
        ['USD 300K+', '年度 IT 預算管理'],
        ['USD 120K+', '技術採購管理'],
        ['USD 43K+', '每年雲端成本節省'],
        ['最高 95%', '特定項目成本優化降幅']
      ],
      scope: '95% 是特定優化範圍的最高降幅，並非整體 IT 支出減少 95%。預算、採購與節省金額屬不同指標，不應加總。'
    }
  };
  function render() {
    const app = document.getElementById('app');
    if (!app) return;
    const isZh = document.documentElement.lang.toLowerCase().startsWith('zh');
    const c = copy[isZh ? 'zh' : 'en'];
    const headings = [...app.querySelectorAll('h2')];
    const target = headings.find(h => /Measured Operational Impact|可衡量的營運改善成果|量化改善成果/i.test(h.textContent || ''));
    if (!target) return;
    const section = target.closest('section');
    if (!section) return;
    const grid = section.querySelector('.grid4');
    if (!grid) return;
    let card = section.querySelector('[data-financial-impact]');
    if (!card) {
      card = document.createElement('article');
      card.className = 'card impact financial-impact-section';
      card.setAttribute('data-financial-impact', 'true');
      grid.insertAdjacentElement('afterend', card);
    }
    const key = isZh ? 'zh' : 'en';
    if (card.dataset.lang === key) return;
    card.dataset.lang = key;
    card.innerHTML = '';
    const eyebrow = document.createElement('div'); eyebrow.className='eyebrow'; eyebrow.textContent=c.eyebrow;
    const title = document.createElement('h3'); title.textContent=c.title;
    const summary = document.createElement('p'); summary.textContent=c.summary;
    const details = document.createElement('div'); details.className='financial-details';
    c.items.forEach(([number,label]) => {
      const line = document.createElement('div'); line.className='financial-line';
      const strong = document.createElement('strong'); strong.textContent=number;
      const span = document.createElement('span'); span.textContent=label;
      line.append(strong,span);details.appendChild(line);
    });
    const note = document.createElement('p'); note.className='scope'; note.textContent=c.scope;
    card.append(eyebrow,title,summary,details,note);
  }
  const css = document.createElement('style');
  css.textContent = '.financial-impact-section{margin-top:28px;border-left:4px solid #c6a77a}.financial-details{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px;margin-top:18px}.financial-line{border-top:1px solid #e4dfd6;padding-top:12px}.financial-line strong{display:block;font-size:22px;color:#987342}.financial-line span{font-size:12px;color:#606975}@media(max-width:680px){.financial-details{grid-template-columns:repeat(2,minmax(0,1fr))}}';
  document.head.appendChild(css);
  const root = document.getElementById('app');
  if(root){new MutationObserver(render).observe(root,{childList:true,subtree:true});render();}
})();
