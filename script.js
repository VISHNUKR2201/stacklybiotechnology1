document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    const heroReveals = document.querySelectorAll('.hero .reveal');
    const aboutReveals = document.querySelectorAll('.about-stats .reveal');
    const statsCounter = document.getElementById('stats-counter');
    const bgVideo = document.getElementById('bg-video');

    // 1. Preloader Fade Out
    setTimeout(() => {
        preloader.classList.add('fade-out');

        if (bgVideo) {
            bgVideo.play().catch(error => {
                console.log("Video autoplay blocked");
            });
        }

        setTimeout(() => {
            // Trigger Hero Animations
            heroReveals.forEach(el => el.classList.add('active'));
            if (statsCounter) startHeroCounter(statsCounter);
        }, 500);
    }, 1500);

    // Hero Stats Counter
    function startHeroCounter(targetEl) {
        let count = 0;
        const target = 98;
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            count = Math.floor(progress * target);
            targetEl.innerText = count + '%';
            if (progress < 1) requestAnimationFrame(update);
            else targetEl.innerText = target + '%';
        }
        requestAnimationFrame(update);
    }

    // Generic Number Counter Animation
    function animateValue(el, start, end, duration, decimal = false, suffix = "") {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = progress * (end - start) + start;

            if (decimal) {
                el.innerText = value.toFixed(1) + suffix;
            } else {
                el.innerText = Math.floor(value).toLocaleString('de-DE') + suffix;
            }

            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // Intersection Observer for Sections
    const aboutStats = document.getElementById('about-stats');
    const ourServices = document.getElementById('our-services');
    const whyChooseUs = document.getElementById('why-choose-us');

    // About Stats Observer
    if (aboutStats) {
        const aboutObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const reveals = aboutStats.querySelectorAll('.reveal');
                    const numbers = aboutStats.querySelectorAll('.stat-number');
                    reveals.forEach(el => el.classList.add('active'));
                    numbers.forEach(num => {
                        const target = parseFloat(num.getAttribute('data-target') || num.innerText.replace(/[^0-9.]/g, ''));
                        const suffix = num.getAttribute('data-suffix') || '';
                        animateValue(num, 0, target, 2000, false, suffix);
                    });
                    aboutObserver.unobserve(aboutStats);
                }
            });
        }, { threshold: 0.2 });
        aboutObserver.observe(aboutStats);
    }

    // Our Services Observer
    if (ourServices) {
        const servicesObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const reveals = ourServices.querySelectorAll('.reveal');
                    const ratingScore = document.getElementById('rating-score');
                    const reviewNum = document.getElementById('review-num');

                    reveals.forEach((el, index) => {
                        setTimeout(() => {
                            el.classList.add('active');
                        }, index * 80);
                    });

                    if (ratingScore) animateValue(ratingScore, 0.0, 4.9, 2000, true, '/5');
                    if (reviewNum) animateValue(reviewNum, 0, 4200, 2000);

                    servicesObserver.unobserve(ourServices);
                }
            });
        }, { threshold: 0.1 });
        servicesObserver.observe(ourServices);
    }

    // Why Choose Us Observer
    if (whyChooseUs) {
        const chooseObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const reveals = whyChooseUs.querySelectorAll('.reveal');
                    reveals.forEach((el, index) => {
                        setTimeout(() => {
                            el.classList.add('active');
                        }, index * 100);
                    });
                    chooseObserver.unobserve(whyChooseUs);
                }
            });
        }, { threshold: 0.05 });
        chooseObserver.observe(whyChooseUs);
    }

    // New Bulletproof Reveal Item Observer
    const revealItems = document.querySelectorAll('.reveal-item');
    if (revealItems.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');

                    // Trigger counter animation if it's the stats counter
                    const studyCounter = entry.target.querySelector('#stats-study-counter');
                    if (studyCounter) {
                        animateValue(studyCounter, 0, 98, 2000, false, '%');
                    }

                    const teamCounter = entry.target.querySelector('#stats-team-counter');
                    if (teamCounter) {
                        animateValue(teamCounter, 0, 1500, 2000, false, '+');
                    }

                    // Testimonials Counter
                    const ratingCounter = entry.target.querySelector('#ratingCounter');
                    const reviewsCounter = entry.target.querySelector('#reviewsCounter');
                    if (ratingCounter) animateValue(ratingCounter, 0.0, 4.9, 2000, true);
                    if (reviewsCounter) animateValue(reviewsCounter, 0, 4200, 2000);

                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealItems.forEach(item => revealObserver.observe(item));
    }

    // 7. Achievement Section Logic
    const achievementData = [
        {
            year: "1999",
            title: "Best laboratory ever",
            description: "Best laboratory ever - recognized for our commitment to precision and excellence in research services.",
            image: "assets/lab-technicians-talking-video-call-with-professional-chemist-doctor-explaning-vaccine-reactions.webp"
        },
        {
            year: "2000",
            title: "Best technology Award",
            description: "Awarded for integrating cutting-edge robotics and AI in our diagnostic workflows, setting a new industry standard.",
            image: "assets/group-scientists-wearing-lab-coat-working-laboratory-while-examining-biochemistry-sample-test-tube-scientific-instruments.webp"
        },
        {
            year: "2002",
            title: "Excellence in customer service",
            description: "Highest rated biological research facility for partner communication and timely result delivery for 3 consecutive years.",
            image: "assets/biologist-taking-green-leaf-sample-putting-microscope.webp"
        },
        {
            year: "2004",
            title: "Best project partner",
            description: "Recognized by global health organizations for outstanding collaboration in pandemic research and vaccine development.",
            image: "assets/asian-scientists-working-vaccine-creation.webp"
        }
    ];

    const achievementItems = document.querySelectorAll('.achievement-item-row');
    const displayContainer = document.querySelector('.achievement-display');
    const awardYear = document.getElementById('awardYear');
    const awardImage = document.getElementById('awardImage');
    const awardDescription = document.getElementById('awardDescription');

    if (achievementItems.length > 0) {
        achievementItems.forEach((item, index) => {
            const updateContent = () => {
                if (item.classList.contains('active')) return;

                // Remove active from all
                achievementItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');

                // Fade out
                displayContainer.classList.add('fade-out');

                setTimeout(() => {
                    const data = achievementData[index];
                    if (data) {
                        if (awardYear) awardYear.textContent = data.year;
                        if (awardImage) awardImage.src = data.image;
                        if (awardDescription) awardDescription.textContent = data.description;
                    }

                    // Fade in
                    displayContainer.classList.remove('fade-out');
                }, 300);
            };

            item.addEventListener('mouseenter', updateContent);
            item.addEventListener('click', updateContent);
        });
    }

    // 8. Mobile Menu Toggle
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

// Testimonials Slider Drag & Auto-scroll Logic
const slider = document.querySelector('.testimonials-slider-container');
if (slider) {
    let isDown = false;
    let startX;
    let scrollLeft;
    let autoScrollInterval;

    const startAutoScroll = () => {
        autoScrollInterval = setInterval(() => {
            if (!isDown) {
                slider.scrollLeft += 1;
                // If reached the end, reset to start for a simple loop
                if (slider.scrollLeft >= (slider.scrollWidth - slider.clientWidth)) {
                    slider.scrollLeft = 0;
                }
            }
        }, 30); // Speed of auto-scroll
    };

    const stopAutoScroll = () => {
        clearInterval(autoScrollInterval);
    };

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.style.cursor = 'grabbing';
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
        stopAutoScroll();
    });

    slider.addEventListener('mouseleave', () => {
        isDown = false;
        slider.style.cursor = 'grab';
        startAutoScroll();
    });

    slider.addEventListener('mouseup', () => {
        isDown = false;
        slider.style.cursor = 'grab';
        startAutoScroll();
    });

    slider.addEventListener('mouseenter', () => {
        stopAutoScroll();
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2;
        slider.scrollLeft = scrollLeft - walk;
    });

    // Initial Start
    startAutoScroll();
}
