    document.addEventListener('DOMContentLoaded', function() {
        // --- Toggle Language ---
        let isEnglish = false;
        const toggleBtn = document.getElementById('languageToggle');

        function switchLanguage() {
            const spanishElements = document.querySelectorAll('.es-content');
            const englishElements = document.querySelectorAll('.en-content');

            if (!isEnglish) {
                spanishElements.forEach(el => el.classList.add('hidden'));
                englishElements.forEach(el => el.classList.remove('hidden'));
                isEnglish = true;
            } else {
                englishElements.forEach(el => el.classList.add('hidden'));
                spanishElements.forEach(el => el.classList.remove('hidden'));
                isEnglish = false;
            }
        }

        if (toggleBtn) {
            toggleBtn.addEventListener('click', function(e) {
                e.preventDefault();
                switchLanguage();
            });
        }

        // --- Navegación scroll suave ---
        function scrollToSection(targetId) {
            const target = document.querySelector(targetId);
            if (target) {
                const navHeight = 80;
                const targetTop = target.offsetTop - navHeight;
                window.scrollTo({
                    top: targetTop,
                    behavior: 'smooth'
                });
            }
        }
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const href = this.getAttribute('href');
                scrollToSection(href);
            });
        });

        // --- Animaciones simples scroll ---
        function addScrollAnimations() {
            const cards = document.querySelectorAll('.content-card, .highlight-card, .comparison-card, .exchange-card');
            function isElementInViewport(el) {
                const rect = el.getBoundingClientRect();
                return (
                    rect.top >= 0 &&
                    rect.left >= 0 &&
                    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
                );
            }
            function animateVisibleElements() {
                cards.forEach(card => {
                    if (isElementInViewport(card)) {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }
                });
            }
            cards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            });
            window.addEventListener('scroll', animateVisibleElements);
            setTimeout(animateVisibleElements, 100);
        }
        addScrollAnimations();
        
        // --- Responsive menu básico (opcional) ---
        function setupMobileMenu() {
            if (window.innerWidth <= 768) {
                const navMenu = document.querySelector('.nav-menu');
                const navContainer = document.querySelector('.nav-container');
                if (!document.querySelector('.mobile-toggle')) {
                    const mobileToggle = document.createElement('button');
                    mobileToggle.className = 'mobile-toggle';
                    mobileToggle.innerHTML = '☰';
                    mobileToggle.style.cssText = `
                        background: none; border: none; color: white; font-size: 1.5rem;
                        cursor: pointer; padding: 8px;
                    `;
                    navContainer.appendChild(mobileToggle);
                    mobileToggle.addEventListener('click', function() {
                        if (navMenu.style.display === 'none' || navMenu.style.display === '') {
                            navMenu.style.display = 'flex';
                            navMenu.style.flexDirection = 'column';
                            navMenu.style.position = 'absolute';
                            navMenu.style.top = '100%';
                            navMenu.style.left = '0';
                            navMenu.style.right = '0';
                            navMenu.style.background = 'rgba(19, 52, 59, 0.98)';
                            navMenu.style.padding = '1rem';
                            navMenu.style.zIndex = '999';
                        } else {
                            navMenu.style.display = 'none';
                        }
                    });
                }
            }
        }
        setupMobileMenu();
        window.addEventListener('resize', setupMobileMenu);
    });
