/* Angel Chien V4 homepage portrait enhancement. Safe to load after existing site script. */
(function () {
  'use strict';
  const style = document.createElement('style');
  style.textContent = `
    .portrait.has-photo { inset: 13% 12%; overflow: hidden; border: 1px solid #c6a77a; background: #f7f6f2; box-shadow: 0 14px 34px rgba(16,28,44,.17); }
    .portrait.has-photo img { display:block; width:100%; height:100%; object-fit:cover; object-position:center 28%; }
    @media(max-width:680px) { .portrait.has-photo { inset: 9% 17%; } }
  `;
  document.head.appendChild(style);
  function updatePortrait() {
    const holder = document.querySelector('.hero .portrait');
    if (!holder || holder.classList.contains('has-photo')) return;
    const img = document.createElement('img');
    img.src = 'assets/angel-portrait.webp';
    img.alt = 'Professional portrait for Angel Chien executive website';
    img.loading = 'eager';
    img.decoding = 'async';
    img.onerror = function () {
      holder.classList.remove('has-photo');
      holder.replaceChildren();
      const label = document.createElement('span');
      label.textContent = 'AC';
      label.style.cssText = 'font:80px Georgia,serif;color:#a38155';
      holder.appendChild(label);
    };
    holder.replaceChildren(img);
    holder.classList.add('has-photo');
  }
  const target = document.getElementById('app') || document.body;
  const observer = new MutationObserver(updatePortrait);
  observer.observe(target, { childList:true });
  updatePortrait();
})();
