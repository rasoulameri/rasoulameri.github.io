document.addEventListener('DOMContentLoaded', () => {
  const toolbar = document.querySelector('.activity-filters');
  const menu = document.querySelector('.menu-button');
  const nav = document.querySelector('.nav-links');
  if (menu && nav) menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(nav.classList.contains('open'))));
  if (!toolbar) return;
  const buttons = [...toolbar.querySelectorAll('button[data-filter]')];
  const cards = [...document.querySelectorAll('.activity-card')];
  const status = document.getElementById('activity-filter-status');
  toolbar.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    cards.forEach(card => { card.hidden = selected !== 'all' && card.dataset.category !== selected; });
    if (status) status.textContent = `${cards.filter(card => !card.hidden).length} activities shown.`;
  }));
});
