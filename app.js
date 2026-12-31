const tabs = [...document.querySelectorAll('[role=tab]')];
function selectTab(active) {
  for (const tab of tabs) {
    const show = tab === active;
    tab.setAttribute('aria-selected', String(show));
    tab.tabIndex = show ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !show;
  }
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', event => {
    const next = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (next == null) return;
    event.preventDefault();
    const target = tabs[(next + tabs.length) % tabs.length];
    target.focus();
    selectTab(target);
  });
});
const modal = document.querySelector('dialog');
const large = modal.querySelector('img');
for (const button of document.querySelectorAll('.screen')) {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    large.src = image.src;
    large.alt = image.alt;
    modal.showModal();
  });
}
modal.querySelector('button').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => {
  if (event.target === modal) modal.close();
});
document.querySelector('.hash button').addEventListener('click', async () => {
  const code = document.querySelector('code');
  const message = document.querySelector('.copied');
  const en = document.documentElement.lang === 'en';
  try {
    await navigator.clipboard.writeText(code.textContent);
    message.textContent = en ? 'Checksum copied' : '校验值已复制';
  } catch {
    getSelection().selectAllChildren(code);
    message.textContent = en ? 'Select and copy the checksum' : '请手动复制校验值';
  }
});
