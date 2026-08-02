(() => {
    const header = document.querySelector('[data-header]');
    const menu = document.querySelector('[data-menu]');
    const button = document.querySelector('[data-menu-button]');

    const closeMenu = () => {
        menu?.classList.remove('open');
        button?.setAttribute('aria-expanded', 'false');
        button?.setAttribute('aria-label', 'Abrir menu');
        document.body.classList.remove('menu-open');
    };

    button?.addEventListener('click', () => {
        const open = !menu?.classList.contains('open');
        menu?.classList.toggle('open', open);
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
        document.body.classList.toggle('menu-open', open);
    });

    menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
    });
    document.addEventListener('click', (event) => {
        if (!menu?.contains(event.target) && !button?.contains(event.target)) closeMenu();
    });
    window.addEventListener('resize', () => {
        if (window.innerWidth > 960) closeMenu();
    });

    const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 18);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    const reveals = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        reveals.forEach((element) => element.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12 });

    reveals.forEach((element) => observer.observe(element));
})();
