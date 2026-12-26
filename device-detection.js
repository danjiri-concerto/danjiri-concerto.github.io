// device-detection.js

var MOBILE_UA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
var navIsMobile = null;   // いま読み込んであるナビ（true = スマホ用）

function isMobileDevice() {
    return window.innerWidth <= 768 || MOBILE_UA;
}

// グローバル関数: navbar-mobile.html の onclick="toggleHamburger()" から直接呼ばれる
function toggleHamburger() {
    var btn = document.getElementById("hamburger-btn");
    var nav = document.getElementById("mobile-nav");
    if (!btn || !nav) return;
    var isOpen = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!isOpen));
    btn.classList.toggle("is-open", !isOpen);
    nav.classList.toggle("is-open", !isOpen);
}

function closeMobileNav() {
    var btn = document.getElementById("hamburger-btn");
    var nav = document.getElementById("mobile-nav");
    if (!btn || !nav) return;
    btn.setAttribute("aria-expanded", "false");
    btn.classList.remove("is-open");
    nav.classList.remove("is-open");
}

function isEnglishPage() {
    return document.documentElement.lang.indexOf("en") === 0;
}

// <link rel="alternate" hreflang="..."> があれば、言語切替リンクを対応ページに向ける
function updateLangSwitch() {
    var targetLang = isEnglishPage() ? "ja" : "en";
    var alt = document.querySelector('link[rel="alternate"][hreflang="' + targetLang + '"]');
    if (!alt) return;
    document.querySelectorAll(".lang-switch").forEach(function(link) {
        link.setAttribute("href", alt.getAttribute("href"));
    });
}

function loadDeviceSpecificNavbar() {
    var isMobile = isMobileDevice();
    navIsMobile = isMobile;
    var suffix = isEnglishPage() ? "-en" : "";
    var headerFile = isMobile ? "/navbar-mobile" + suffix + ".html" : "/navbar-desktop" + suffix + ".html";

    fetch(headerFile)
        .then(function(response) { return response.text(); })
        .then(function(data) {
            if (isMobile !== navIsMobile) return;   // 読み込むあいだに幅が変わって、別のナビを読み込み直している
            document.getElementById("navbar-placeholder").innerHTML = data;
            updateLangSwitch();
            if (isMobile) {
                // リンククリックでメニューを閉じる
                var nav = document.getElementById("mobile-nav");
                if (nav) {
                    nav.querySelectorAll("a").forEach(function(link) {
                        link.addEventListener("click", closeMobileNav);
                    });
                }
            } else {
                initDesktopDropdown();
            }
        })
        .catch(function(error) { console.error("Error loading navbar:", error); });
}

function initDesktopDropdown() {
    document.querySelectorAll('.dropdown').forEach(function(dropdown) {
        var menu = dropdown.querySelector('.dropdown-menu');
        if (!menu) return;
        var timer;
        dropdown.addEventListener('mouseenter', function() {
            clearTimeout(timer);
            menu.style.display = 'block';
        });
        dropdown.addEventListener('mouseleave', function() {
            timer = setTimeout(function() { menu.style.display = 'none'; }, 120);
        });
        menu.addEventListener('mouseenter', function() { clearTimeout(timer); });
        menu.addEventListener('mouseleave', function() {
            timer = setTimeout(function() { menu.style.display = 'none'; }, 120);
        });
    });
}

document.addEventListener("DOMContentLoaded", function() {
    loadDeviceSpecificNavbar();
    // PC でウィンドウの幅を変えて 768px をまたいだら、PC 用とスマホ用のナビを読み込み直す（スマホの端末は、いつもスマホ用のまま）
    if (MOBILE_UA || !window.matchMedia) return;
    var query = window.matchMedia("(max-width: 768px)");
    var onChange = function() {
        if (isMobileDevice() !== navIsMobile) loadDeviceSpecificNavbar();
    };
    if (query.addEventListener) query.addEventListener("change", onChange);
    else query.addListener(onChange);
});
