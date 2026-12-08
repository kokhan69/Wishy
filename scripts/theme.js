const STORAGE_KEY = 'theme';

if (localStorage.getItem(STORAGE_KEY) === 'light') {
    document.documentElement.dataset.theme = 'light';
}

function syncToggle() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return false;
    toggle.checked = document.documentElement.dataset.theme === 'light';
    return true;
}

document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    if (!header || syncToggle()) return;

    const observer = new MutationObserver(() => {
        if (syncToggle()) observer.disconnect();
    });
    observer.observe(header, { childList: true });
});

document.addEventListener('change', (event) => {
    if (event.target.id !== 'theme-toggle') return;

    if (event.target.checked) {
        document.documentElement.dataset.theme = 'light';
        localStorage.setItem(STORAGE_KEY, 'light');
    } else {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem(STORAGE_KEY, 'dark');
    }
});