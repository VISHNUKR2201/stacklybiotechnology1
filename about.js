document.addEventListener('DOMContentLoaded', () => {
    // 1. Preloader
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        if (preloader) preloader.classList.add('fade-out');
    }, 1500);

    // 2. Intersection Observer for Reveal Elements
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // Trigger specific animations within the revealed element
                const counters = entry.target.querySelectorAll('.counter-value');
                const hBars = entry.target.querySelectorAll('.progress-bar');
                const cBars = entry.target.querySelectorAll('.progress-value');

                counters.forEach(counter => animateCounter(counter));
                hBars.forEach(bar => animateHorizontalBar(bar));
                cBars.forEach(bar => animateCircularBar(bar));

                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal-item').forEach(item => {
        revealObserver.observe(item);
    });

    // 3. Counter Animation Function
    function animateCounter(el) {
        const target = parseFloat(el.getAttribute('data-target'));
        const duration = 2000;
        const startTime = performance.now();
        const startValue = 0;

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = (easeOut * (target - startValue) + startValue);

            if (target % 1 !== 0) {
                el.innerText = current.toFixed(1);
            } else {
                el.innerText = Math.floor(current);
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.innerText = target;
            }
        }
        requestAnimationFrame(update);
    }

    // 4. Horizontal Bar Animation
    function animateHorizontalBar(el) {
        const target = el.getAttribute('data-width');
        setTimeout(() => {
            el.style.width = target + '%';
        }, 300);
    }

    // 5. Circular SVG Progress Animation
    function animateCircularBar(el) {
        const target = parseFloat(el.getAttribute('data-percent'));
        const radius = 45; // Based on cx=50, cy=50, r=45
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (target / 100) * circumference;

        setTimeout(() => {
            el.style.strokeDashoffset = offset;
        }, 300);

        // Also animate the text if present
        const text = el.closest('.circular-progress').querySelector('.progress-text .counter-value');
        if (text) animateCounter(text);
    }

    // 6. Mobile Menu Toggle
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const closeMenuBtn = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');

    if (hamburgerBtn && closeMenuBtn && mobileMenu) {
        hamburgerBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });

        document.querySelectorAll('.mobile-nav-list a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }
});
