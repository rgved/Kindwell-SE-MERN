document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for internal navigation links only.
    document.querySelectorAll('nav ul li a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Intersection Observer for scroll animations (fade-in-up, scroll-scale)
    const fadeInElements = document.querySelectorAll('.fade-in-up');
    const scaleElements = document.querySelectorAll('.scroll-scale');

    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of the item is visible
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    fadeInElements.forEach(el => observer.observe(el));
    scaleElements.forEach(el => observer.observe(el));

    // Number Counting Animation for Impact Section
    const impactNumbers = document.querySelectorAll('.impact-number');

    const countUp = (entry) => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const target = parseInt(entry.target.dataset.target);
            let current = 0;
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 10); // Calculate increment for smoother animation

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                entry.target.textContent = Math.floor(current);
            }, 10);
            entry.target.classList.add('counted'); // Mark as counted
        }
    };

    const numberObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => countUp(entry));
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.7 // Trigger when 70% of the number is visible
    });

    impactNumbers.forEach(num => numberObserver.observe(num));

    // NGO Carousel Functionality
    const carousel = document.querySelector('.ngo-carousel');
    const prevBtn = document.querySelector('.carousel-nav.prev');
    const nextBtn = document.querySelector('.carousel-nav.next');
    // We now get the card width directly in the event listener to handle resizes correctly
    
    if (carousel && prevBtn && nextBtn) {
        // Function to update the disabled state of the carousel buttons
        const updateNavButtons = () => {
            prevBtn.disabled = carousel.scrollLeft <= 0;
            nextBtn.disabled = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth;
        };
        
        // Handle next button click
        nextBtn.addEventListener('click', () => {
            const cardWidth = carousel.querySelector('.ngo-card').offsetWidth + 30; // Get the width with gap
            carousel.scrollLeft += cardWidth * 2;
            updateNavButtons();
        });

        // Handle previous button click
        prevBtn.addEventListener('click', () => {
            const cardWidth = carousel.querySelector('.ngo-card').offsetWidth + 30; // Get the width with gap
            carousel.scrollLeft -= cardWidth * 2;
            updateNavButtons();
        });

        // Add listeners to update button state on scroll and resize
        carousel.addEventListener('scroll', updateNavButtons);
        window.addEventListener('resize', updateNavButtons);
        
        // Initial button state update on page load
        updateNavButtons();
    }
});