// Google Translate Element Initialization
function googleTranslateElementInit() {
    if (window.google && window.google.translate) {
        new window.google.translate.TranslateElement({
            pageLanguage: 'en',
            includedLanguages: 'en,ja,fr,de,ar,ko,zh-CN,es,pt',
            autoDisplay: false
        }, 'google_translate_element');
    }
}

// Ensure Google Translate script is loaded and suppress top banner / body offset
(function() {
    function initGT() {
        if (!document.getElementById('google-translate-script')) {
            var gtScript = document.createElement('script');
            gtScript.id = 'google-translate-script';
            gtScript.type = 'text/javascript';
            gtScript.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
            document.body.appendChild(gtScript);
        }
    }

    // Function to eliminate top banner frame and reset body/html positioning
    function cleanGoogleTranslateUI() {
        // Reset body offset
        if (document.body) {
            if (document.body.style.top && document.body.style.top !== '0px') {
                document.body.style.setProperty('top', '0px', 'important');
            }
            if (document.body.style.position && document.body.style.position === 'relative') {
                document.body.style.setProperty('position', 'static', 'important');
            }
            if (document.body.style.marginTop && document.body.style.marginTop !== '0px') {
                document.body.style.setProperty('margin-top', '0px', 'important');
            }
        }
        // Reset html offset
        if (document.documentElement) {
            if (document.documentElement.style.top && document.documentElement.style.top !== '0px') {
                document.documentElement.style.setProperty('top', '0px', 'important');
            }
            if (document.documentElement.style.marginTop && document.documentElement.style.marginTop !== '0px') {
                document.documentElement.style.setProperty('margin-top', '0px', 'important');
            }
        }
        // Hide banner iframe completely (both legacy and new Google Translate classes/IDs)
        var banners = document.querySelectorAll('.VIpgJd-ZVi9od-ORHb-OEVmcd, .goog-te-banner-frame, iframe.goog-te-banner-frame, iframe[id*="container"], body > .skiptranslate, body > iframe.skiptranslate');
        for (var i = 0; i < banners.length; i++) {
            var el = banners[i];
            if (!el.contains(document.getElementById('google_translate_element'))) {
                el.style.setProperty('display', 'none', 'important');
                el.style.setProperty('visibility', 'hidden', 'important');
                el.style.setProperty('height', '0px', 'important');
                el.style.setProperty('width', '0px', 'important');
                el.style.setProperty('opacity', '0', 'important');
                el.style.setProperty('pointer-events', 'none', 'important');
                el.style.setProperty('position', 'absolute', 'important');
                el.style.setProperty('top', '-9999px', 'important');
                el.style.setProperty('left', '-9999px', 'important');
            }
        }
    }

    // Observe mutations on both body and documentElement
    function setupObserver() {
        if (!window.MutationObserver) return;
        var observer = new MutationObserver(function() {
            cleanGoogleTranslateUI();
        });

        if (document.body) {
            observer.observe(document.body, {
                childList: true,
                attributes: true,
                attributeFilter: ['style', 'class']
            });
        }
        if (document.documentElement) {
            observer.observe(document.documentElement, {
                attributes: true,
                attributeFilter: ['style', 'class']
            });
        }
    }

    // Listen to user language change in the dropdown
    document.addEventListener('change', function(e) {
        if (e.target && (e.target.classList.contains('goog-te-combo') || e.target.closest('#google_translate_element'))) {
            for (var delay of [10, 50, 100, 250, 500, 1000, 2000]) {
                setTimeout(cleanGoogleTranslateUI, delay);
            }
        }
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            initGT();
            setupObserver();
            cleanGoogleTranslateUI();
        });
    } else {
        initGT();
        setupObserver();
        cleanGoogleTranslateUI();
    }

    window.addEventListener('load', cleanGoogleTranslateUI);
})();
