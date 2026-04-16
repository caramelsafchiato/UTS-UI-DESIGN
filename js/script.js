document.addEventListener("DOMContentLoaded", () => {
    const root = document.body;

    // Keep links visible and hoverable, but prevent leaving this landing page.
    if (root.classList.contains("landing-only")) {
        const links = document.querySelectorAll('a[href]:not([href="#"])');
        links.forEach((link) => {
            link.classList.add("is-disabled-link");
            link.setAttribute("aria-disabled", "true");
            link.setAttribute("title", "Halaman lain belum tersedia pada versi landing page.");
            link.addEventListener("click", (event) => {
                event.preventDefault();
            });
        });
    }

    const reveals = document.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.16 }
        );

        reveals.forEach((element) => revealObserver.observe(element));
    } else {
        reveals.forEach((element) => element.classList.add("is-visible"));
    }

    const counters = document.querySelectorAll("[data-counter]");
    const runCounter = (counter) => {
        const target = Number(counter.dataset.counter || 0);
        const duration = 1200;
        const start = performance.now();

        const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.floor(target * eased);
            counter.textContent = target >= 1000 ? value.toLocaleString("id-ID") : String(value);

            if (progress < 1) {
                requestAnimationFrame(tick);
            }
        };

        requestAnimationFrame(tick);
    };

    if ("IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        runCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        counters.forEach((counter) => counterObserver.observe(counter));
    } else {
        counters.forEach((counter) => runCounter(counter));
    }

    const tiltCards = document.querySelectorAll(".service-card-flat, .logo-box");
    tiltCards.forEach((card) => {
        card.addEventListener("mousemove", (event) => {
            const bounds = card.getBoundingClientRect();
            const relX = (event.clientX - bounds.left) / bounds.width - 0.5;
            const relY = (event.clientY - bounds.top) / bounds.height - 0.5;
            const rotateY = relX * 6;
            const rotateX = relY * -6;
            card.style.transform = `translateY(-4px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });
});
