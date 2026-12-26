// 龍翔蛇尾の紹介ページ（index.html・index-en.html）の動き
(() => {
    // 臥龍岳の絵図: 番号を押すと、その舞台の景色と物語に切り替わる
    const marks = [...document.querySelectorAll('.rd-mark')];
    const show = (mark) => {
        marks.forEach((m) => {
            const on = m === mark;
            m.setAttribute('aria-pressed', on);
            document.getElementById(m.getAttribute('aria-controls')).hidden = !on;
        });
    };
    marks.forEach((m) => m.addEventListener('click', () => show(m)));

    // 御頭から御尾への列: はじめて見えたとき、御頭の側から順に灯る
    const chain = document.querySelector('.rd-chain');
    if (!chain) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
        chain.classList.add('is-lit');
        return;
    }
    new IntersectionObserver(([e], o) => {
        if (!e.isIntersecting) return;
        o.disconnect();
        chain.classList.add('is-lit');
    }, { threshold: 0.6 }).observe(chain);
})();
