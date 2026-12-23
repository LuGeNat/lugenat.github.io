// Applies the saved theme before the page is drawn; otherwise follows the device.
(function () {
  var root = document.documentElement;
  var system = matchMedia('(prefers-color-scheme: dark)');
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') root.dataset.theme = saved;
  } catch (e) {}
  function isDark() { return root.dataset.theme ? root.dataset.theme === 'dark' : system.matches; }

  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.getElementById('theme');
    function label() {
      toggle.querySelector('span').textContent = isDark() ? 'Light' : 'Dark';
      toggle.setAttribute('aria-label', 'Switch to ' + (isDark() ? 'light' : 'dark') + ' mode');
    }
    toggle.hidden = false;
    label();
    system.addEventListener('change', label);
    toggle.addEventListener('click', function () {
      root.dataset.theme = isDark() ? 'light' : 'dark';
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
      label();
    });
  });
})();
