// ============================================
// NAVIGATION CONTROLLER
// ============================================

(function() {
    'use strict';

    // State
    let currentSlide = 0;
    const totalSlides = window.slidesData.length;

    // DOM Elements
    const slideContainer = document.getElementById('slideContainer');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const currentSlideEl = document.getElementById('currentSlide');
    const totalSlidesEl = document.getElementById('totalSlides');
    const progressFill = document.getElementById('progressFill');
    const navDots = document.getElementById('navDots');
    const navSections = document.getElementById('navSections');

    // Section mapping for nav buttons
    const sectionSlides = {
        0: 'Start',
        3: 'Vibe Coding',
        6: 'Ideas',
        8: 'Prompting',
        12: 'Pages',
        14: 'Users',
        16: 'Features',
        19: 'Full Prompt',
        21: 'Iteration',
        23: 'Tools',
        27: 'Launch'
    };

    // Initialize
    function init() {
        renderSlides();
        renderNavDots();
        updateDisplay();
        bindEvents();
        
        // Set total slides count
        totalSlidesEl.textContent = totalSlides;
        
        // Check for hash navigation
        handleHashNavigation();
    }

    // Render all slides
    function renderSlides() {
        slideContainer.innerHTML = window.slidesData.map((slide, index) => {
            const typeClass = slide.type ? slide.type : '';
            return `<div class="slide ${typeClass}" data-slide="${index}">${slide.html}</div>`;
        }).join('');
    }

    // Render navigation dots
    function renderNavDots() {
        const maxDots = 15;
        const dotInterval = Math.ceil(totalSlides / maxDots);
        
        let dotsHTML = '';
        for (let i = 0; i < totalSlides; i += dotInterval) {
            dotsHTML += `<span class="nav-dot" data-slide="${i}"></span>`;
        }
        navDots.innerHTML = dotsHTML;
    }

    // Update display state
    function updateDisplay() {
        // Update slides
        document.querySelectorAll('.slide').forEach((slide, index) => {
            slide.classList.toggle('active', index === currentSlide);
        });

        // Update counter
        currentSlideEl.textContent = currentSlide + 1;

        // Update progress bar
        const progress = ((currentSlide + 1) / totalSlides) * 100;
        progressFill.style.width = `${progress}%`;

        // Update navigation buttons
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide === totalSlides - 1;

        // Update dots
        const dotInterval = Math.ceil(totalSlides / 15);
        document.querySelectorAll('.nav-dot').forEach((dot) => {
            const dotSlide = parseInt(dot.dataset.slide);
            const isActive = currentSlide >= dotSlide && currentSlide < dotSlide + dotInterval;
            dot.classList.toggle('active', isActive);
        });

        // Update section nav
        updateSectionNav();
        
        // Update URL hash
        window.history.replaceState(null, null, `#${currentSlide}`);
    }

    // Update section navigation active state
    function updateSectionNav() {
        const sectionKeys = Object.keys(sectionSlides).map(Number).sort((a, b) => b - a);
        let activeSection = 0;
        
        for (const key of sectionKeys) {
            if (currentSlide >= key) {
                activeSection = key;
                break;
            }
        }

        document.querySelectorAll('.nav-section-btn').forEach(btn => {
            const btnSlide = parseInt(btn.dataset.slide);
            btn.classList.toggle('active', btnSlide === activeSection);
        });
    }

    // Navigate to slide
    function goToSlide(index) {
        if (index >= 0 && index < totalSlides) {
            currentSlide = index;
            updateDisplay();
        }
    }

    // Navigate next
    function nextSlide() {
        if (currentSlide < totalSlides - 1) {
            goToSlide(currentSlide + 1);
        }
    }

    // Navigate previous
    function prevSlide() {
        if (currentSlide > 0) {
            goToSlide(currentSlide - 1);
        }
    }

    // Handle hash navigation
    function handleHashNavigation() {
        const hash = window.location.hash.substring(1);
        if (hash && !isNaN(hash)) {
            const slideIndex = parseInt(hash);
            if (slideIndex >= 0 && slideIndex < totalSlides) {
                currentSlide = slideIndex;
                updateDisplay();
            }
        }
    }

    // Bind events
    function bindEvents() {
        // Navigation buttons
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            switch (e.key) {
                case 'ArrowRight':
                case ' ':
                    e.preventDefault();
                    nextSlide();
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    prevSlide();
                    break;
                case 'Home':
                    e.preventDefault();
                    goToSlide(0);
                    break;
                case 'End':
                    e.preventDefault();
                    goToSlide(totalSlides - 1);
                    break;
            }
        });

        // Dot navigation
        navDots.addEventListener('click', (e) => {
            if (e.target.classList.contains('nav-dot')) {
                goToSlide(parseInt(e.target.dataset.slide));
            }
        });

        // Section navigation
        navSections.addEventListener('click', (e) => {
            if (e.target.classList.contains('nav-section-btn')) {
                goToSlide(parseInt(e.target.dataset.slide));
            }
        });

        // Touch/swipe support
        let touchStartX = 0;
        let touchEndX = 0;

        slideContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        slideContainer.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
        }

        // Hash change
        window.addEventListener('hashchange', handleHashNavigation);
    }

    // Start
    document.addEventListener('DOMContentLoaded', init);
})();
