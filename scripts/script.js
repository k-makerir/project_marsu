document.addEventListener('DOMContentLoaded', () => {

    /* =========================
       1. JOBS BUBBLE ANIMATION
    ========================= */
    if (window.innerWidth >= 768) {
        const bubble = document.querySelector('.jobs__bubble');
        const glow = document.querySelector('.jobs__glow');

        if (bubble && glow) {
            let targetX = 0;
            let targetY = 0;
            let currentX = 0;
            let currentY = 0;

            bubble.addEventListener('mousemove', (e) => {
                const rect = bubble.getBoundingClientRect();

                const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
                const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;

                targetX = x;
                targetY = y;
            });

            bubble.addEventListener('mouseleave', () => {
                targetX = 0;
                targetY = 0;
            });

            function animate() {
                currentX += (targetX - currentX) * 0.08;
                currentY += (targetY - currentY) * 0.08;

                const rotateX = currentY * -10;
                const rotateY = currentX * 10;

                bubble.style.setProperty('--rx', rotateX + 'deg');
                bubble.style.setProperty('--ry', rotateY + 'deg');

                const px = 50 + currentX * 25;
                const py = 50 + currentY * 25;

                glow.style.background = `
                    radial-gradient(
                        circle at ${px}% ${py}%,
                        rgba(255,255,255,0.35),
                        rgba(255,255,255,0.12),
                        transparent 70%
                    )
                `;

                requestAnimationFrame(animate);
            }

            animate();
        }
    }


    /* =========================
       2. MODULE ACCORDION
    ========================= */
    const modules = document.querySelectorAll('.module');

    modules.forEach((module) => {
        const header = module.querySelector('.module__header');
        const content = module.querySelector('.module__content');

        header.addEventListener('click', (e) => {
            e.preventDefault();

            const isOpen = module.classList.contains('open');

            modules.forEach(m => {
                m.classList.remove('open');
                m.querySelector('.module__content').style.maxHeight = null;
            });

            if (!isOpen) {
                module.classList.add('open');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });


    /* =========================
       3. INFO CARDS 3D EFFECT
    ========================= */
    const cards = document.querySelectorAll('.info__card');

    cards.forEach(card => {
        let currentX = 0;
        let currentY = 0;
        let targetX = 0;
        let targetY = 0;

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();

            targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            targetY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        });

        card.addEventListener('mouseleave', () => {
            targetX = 0;
            targetY = 0;
        });

        function animate() {
            currentX += (targetX - currentX) * 0.08;
            currentY += (targetY - currentY) * 0.08;

            const rotateX = currentY * -5;
            const rotateY = currentX * 5;

            card.style.transform = `
                perspective(800px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-3px)
            `;

            requestAnimationFrame(animate);
        }

        animate();
    });


    /* =========================
       4. MOBILE BURGER MENU
    ========================= */
    const burger = document.querySelector('.burger');
    const menu = document.querySelector('.mobile-menu');

    if (burger && menu) {
        burger.addEventListener('click', () => {
            menu.classList.toggle('open');
            burger.classList.toggle('active');
        });
    }


    /* =========================
       5. MODAL WINDOW
    ========================= */
    const modal = document.querySelector('#formModal');
    const openBtns = document.querySelectorAll('.js-open-modal');
    const closeBtn = document.querySelector('.modal__close');
    const overlay = document.querySelector('.modal__overlay');

    if (modal) {

        const openModal = (e) => {
            if (e) e.preventDefault();
            modal.classList.add('open');
            document.body.style.overflow = 'hidden';
        };

        const closeModal = () => {
            modal.classList.remove('open');
            document.body.style.overflow = '';
        };

        openBtns.forEach(btn => {
            btn.addEventListener('click', openModal);
        });

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (overlay) overlay.addEventListener('click', closeModal);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });
    }

});