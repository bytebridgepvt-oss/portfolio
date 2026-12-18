// Mobile navigation menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    const setOpen = (open) => {
        navLinks.classList.toggle('open', open);
        menuToggle.setAttribute('aria-expanded', String(open));

        const icon = menuToggle.querySelector('i');
        if (icon) {
            icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        }
    };

    menuToggle.addEventListener('click', () => {
        setOpen(!navLinks.classList.contains('open'));
    });

    // Close the menu after tapping a link
    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
    });

    // Reset when the window is resized back to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 1100) setOpen(false);
    });
}
