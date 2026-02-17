const tabs = document.querySelectorAll('#sliderTabs .nav-link');
const panes = document.querySelectorAll('.tab-pane');

tabs.forEach(tab => {
  tab.addEventListener('click', (e) => {
    e.preventDefault();

    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    panes.forEach(p => p.classList.remove('active'));
    const target = tab.dataset.target;
    document.getElementById(target).classList.add('active');
  });
});
