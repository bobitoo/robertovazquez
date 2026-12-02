function toggleMenu() {
    const sidePanel = document.getElementById('sidePanel');
    if (!sidePanel) return;

    // Remember the open/closed state ourselves. The old check (style.top === '15%') was
    // always false on the first click, so on desktop -- where the menu starts out open --
    // the first click did nothing and you had to click twice.
    let isOpen;
    if (sidePanel.dataset.open !== undefined) {
        isOpen = sidePanel.dataset.open === 'true';
    } else {
        isOpen = parseFloat(getComputedStyle(sidePanel).top) >= 0;
    }

    sidePanel.style.top = isOpen ? '-55%' : '15%';
    sidePanel.dataset.open = String(!isOpen);

    const menuIcon = document.querySelector('.menu-icon');
    if (menuIcon) menuIcon.setAttribute('aria-expanded', String(!isOpen));

    // No page has an element with id="mainContent"; the old code crashed here on every click.
    const mainContent = document.getElementById('mainContent');
    if (mainContent) mainContent.style.marginTop = isOpen ? '0' : '99%';
}

// Let keyboard users open the menu with Enter or Space.
document.addEventListener('keydown', function (e) {
    if (e.target.classList && e.target.classList.contains('menu-icon') &&
        (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        toggleMenu();
    }
});
