/**
 * Lissan - Pro-Level Neo-Ethiopic Interactive Script
 * Official Build for lissanlearn.et.com
 */

// 1. Google Translate Initialization (Must be global)
function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'am,om,ti,en', 
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
        autoDisplay: false
    }, 'google_translate_element');
}

document.addEventListener('DOMContentLoaded', () => {
    // --- Element Selectors ---
    const darkModeToggle = document.getElementById('darkModeToggle');
    const languageSelector = document.getElementById('languageSelector');
    const body = document.body;
    const backToTopBtn = document.getElementById('backToTop');
    const searchInput = document.getElementById('lessonSearch');
    const lessonCards = document.querySelectorAll('.feature-item');

    // --- 2. Theme Logic (Persistent Dark Mode) ---
    const savedTheme = localStorage.getItem('lissan-theme');
    if (savedTheme === 'dark') body.classList.add('dark-mode');

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            localStorage.setItem('lissan-theme', body.classList.contains('dark-mode') ? 'dark' : 'light');
        });
    }

    // --- 3. Local Language Translation System ---
    const translatePage = (lang) => {
        const translatableElements = document.querySelectorAll('[data-text-en]');
        translatableElements.forEach(el => {
            const translation = el.getAttribute(`data-text-${lang}`);
            if (translation) {
                el.style.opacity = 0;
                setTimeout(() => {
                    el.textContent = translation;
                    el.style.opacity = 1;
                }, 200);
            }
        });
        localStorage.setItem('lissan-lang', lang);
    };

    if (languageSelector) {
        const savedLang = localStorage.getItem('lissan-lang') || 'en';
        languageSelector.value = savedLang;
        translatePage(savedLang);
        languageSelector.addEventListener('change', (e) => translatePage(e.target.value));
    }

    // --- 4. Power Search Logic ---
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            lessonCards.forEach(card => {
                const title = card.querySelector('h3')?.textContent.toLowerCase() || "";
                const desc = card.querySelector('p')?.textContent.toLowerCase() || "";
                const tags = card.getAttribute('data-tags')?.toLowerCase() || "";

                if (title.includes(query) || desc.includes(query) || tags.includes(query)) {
                    card.style.display = 'block';
                    card.style.opacity = '1';
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => { if(card.style.opacity === '0') card.style.display = 'none'; }, 300);
                }
            });
        });
    }

    // --- 5. Lesson Popup Logic ---
    const popupOverlay = document.getElementById('popupOverlay');
    const lessonPopup = document.getElementById('lessonPopup');
    
    lessonCards.forEach(item => {
        item.addEventListener('click', (e) => {
            // Don't open popup if clicking a button inside the card
            if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') return;

            const title = item.getAttribute('data-lesson');
            const desc = item.getAttribute('data-description');
            
            if (title && lessonPopup) {
                document.getElementById('lessonPopupTitle').textContent = title;
                document.getElementById('lessonPopupDesc').textContent = desc;
                popupOverlay.style.display = 'block';
                lessonPopup.style.display = 'block';
                setTimeout(() => {
                    lessonPopup.style.transform = 'translate(-50%, -50%) scale(1)';
                    lessonPopup.style.opacity = '1';
                }, 10);
            }
        });
    });

    const closePopup = () => {
        if (!lessonPopup) return;
        lessonPopup.style.transform = 'translate(-50%, -50%) scale(0.9)';
        lessonPopup.style.opacity = '0';
        setTimeout(() => {
            popupOverlay.style.display = 'none';
            lessonPopup.style.display = 'none';
        }, 300);
    };

    document.getElementById('closePopupBtn')?.addEventListener('click', closePopup);
    popupOverlay?.addEventListener('click', closePopup);

    // --- 6. Scroll & Back to Top ---
    window.addEventListener('scroll', () => {
        if (backToTopBtn) {
            if (window.scrollY > 400) {
                backToTopBtn.style.display = 'flex';
                backToTopBtn.style.opacity = '1';
            } else {
                backToTopBtn.style.opacity = '0';
                setTimeout(() => { if (backToTopBtn.style.opacity === '0') backToTopBtn.style.display = 'none'; }, 300);
            }
        }
    });

    backToTopBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- 7. Haptic Feedback ---
    document.querySelectorAll('button, .feature-item, nav a').forEach(el => {
        el.addEventListener('click', () => {
            if (navigator.vibrate) navigator.vibrate(15);
        });
    });
});