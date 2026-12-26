// line-break.js（全ページで読み込む）
//
// 【日本語のページ】
// 日本語の文が「携帯通｜信」「引きま｜す」のように言葉の途中で折れないように、折ってよい所に <wbr> を入れる。
// 入れた要素には .is-phrased を付け、css/style.css の word-break: keep-all で、ほかの所では折れなくする。
//  - 見出し・ボタン・ごく短い文 … 文節の切れ目で折る
//  - 本文 … 言葉の切れ目で折る（文節だけにすると、右端がでこぼこになりすぎる）
//  - 最後の行に「す。」のような数文字だけが残らないようにする
// HTML に <wbr> や &#8203; を書いてある所は、そこだけで折る。
//
// 【英語のページ】
// 最後の行に短い1語だけが残らないように、最後の2語を改行しない空白でつなぐ（表などの狭い欄は除く）。
(function () {
    var ENGLISH = document.documentElement.lang === "en";
    if (!ENGLISH && (!window.Intl || !Intl.Segmenter)) return;

    var segmenter = ENGLISH ? null : new Intl.Segmenter("ja", { granularity: "word" });
    var LONG = 32;      // これより長い文は、言葉の切れ目で折る（見出しとボタンは長くても文節）
    var HEADINGS = "h1, h2, h3, h4, th, button, .link-btn, .ab-catch";
    var TAIL = 4;       // 最後の行に残す最小の文字数（12 文字までの短い見出しなどは 2）
    var SKIP = "script, style, noscript, template, svg, select, textarea, ruby, #navbar-placeholder, .is-phrased"; // 振り仮名（ruby）の中では折らない
    var JA = /[\u3040-\u30ff\u3400-\u9fff々]/;
    var NO_START = /^[\s、。，．・：；！？!?,.:;)\]}）」』】》〉］｝”’ー〜～…‥％%々ゝゞぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮ]/;
    var NO_END = /[\s(\[{（「『【《〈［｛“‘約第各全毎おご御+＋−×＝=\/／〜～#]$/;
    var HIRAGANA_ONLY = /^[\u3041-\u309fー]+$/;
    // 前の言葉に付ける、助詞・助動詞・補助の動詞など
    var TAILS = ("は が を に へ と で も の や か ね よ な だ た て ば ず ぬ う ん し さ れ せ り る い く け き ち み め え つ " +
        "です ます でし まし ませ ない なく なっ なら なり なる から まで より ので のに には では とは でも って という として " +
        "だけ ほど など しか こそ さえ ながら たり たら れる られる せる させる させ られ する した して しま いる います ある あり " +
        "たい そう よう ため こと もの ところ とき ごと ずつ くらい ぐらい たち さん おける ついて よって よる").split(" ");

    function canBreak(prev, next, isLong) {
        if (NO_START.test(next) || NO_END.test(prev)) return false;
        if (/[+＋−×＝=\/／]/.test(next[0])) return false;
        if (!JA.test(prev + next) && !/[、。）」』】》！？]$/.test(prev) && !/^[（「『【《]/.test(next)) return false;
        if (/[、。）」』】》！？｜・：]$/.test(prev) || /^[（「『【《]/.test(next)) {
            return !(HIRAGANA_ONLY.test(next) && TAILS.indexOf(next) >= 0 && /[）」』】》]$/.test(prev));
        }
        if (/[0-9０-９]$/.test(prev)) return false;                // 8枚・1区域
        if (/^(この|その|あの|どの|各|同じ)$/.test(prev)) return false; // この｜カード
        if (HIRAGANA_ONLY.test(next)) {                            // 送り仮名・助詞の前では折らない
            return /^[はがをにでもとへや]$/.test(prev) && next.length > 1 && TAILS.indexOf(next) < 0;
        }
        if (/[\u3041-\u309f]$/.test(prev)) return true;
        // ここからは「通信｜衛星」のような、続き言葉の途中
        if (prev.length < 2 || next.length < 2) return false;      // 探査｜力
        if (/[ァ-ー]$/.test(prev) && /^[ァ-ー]/.test(next)) return false; // ルール｜ブック
        var mixed = /[ァ-ー]$/.test(prev) || /^[ァ-ー]/.test(next);
        return prev.length + next.length >= 7 || isLong && !mixed; // 地上｜ネットワーク
    }

    // 文の中の、折ってよい位置
    function findBreaks(text, isHeading) {
        var isLong = !isHeading && text.trim().length > LONG, end = text.replace(/\s+$/, "").length, out = [], prev = "";
        var tail = text.trim().length <= 12 ? 2 : TAIL;
        Array.from(segmenter.segment(text)).forEach(function (s) {
            if (prev && end - s.index >= tail && canBreak(prev, s.segment, isLong)) out.push(s.index);
            prev = s.segment;
        });
        return out;
    }

    function isInline(el) {
        var d = getComputedStyle(el).display;
        return d === "inline" || d === "contents";
    }

    // 同じ段落の文字をまとめる（<br> と画像の所で分ける）
    function collect(root) {
        var groups = [], current = null;
        (function walk(node, block) {
            for (var n = node.firstChild; n; n = n.nextSibling) {
                if (n.nodeType === 3) {
                    if (!current || current.block !== block) groups.push(current = { block: block, nodes: [], text: "" });
                    current.nodes.push({ node: n, start: current.text.length });
                    current.text += n.data;
                } else if (n.nodeType === 1) {
                    if (n.matches(SKIP)) { current = null; continue; }
                    if (n.tagName === "WBR") { if (current) current.manual = true; continue; }
                    if (n.tagName === "BR" || n.tagName === "IMG") { current = null; continue; }
                    if (isInline(n)) walk(n, block);
                    else { current = null; walk(n, n); current = null; }
                }
            }
        })(root, root);
        return groups;
    }

    function joinLastWords(root) {
        collect(root).forEach(function (g) {
            var m = /[^\s\u00a0](\s+)(\S{1,8})\s*$/.exec(g.text);
            if (!m || g.text.trim().split(/\s+/).length < 4) return;
            if (g.block.clientWidth < 200 || g.block.closest("td, th")) return; // 狭い欄では、つなぐとかえって細切れになる
            var from = m.index + 1, to = from + m[1].length;
            g.nodes.forEach(function (item) {                      // 空白が 1 つの文字の並びに収まっているときだけ
                var node = item.node, a = from - item.start, b = to - item.start;
                if (a < 0 || b > node.data.length || a >= node.data.length) return;
                node.data = node.data.slice(0, a) + "\u00a0" + node.data.slice(b);
            });
        });
    }

    function apply(root) {
        if (ENGLISH) return joinLastWords(root);
        collect(root).filter(function (g) {
            return JA.test(g.text) && g.text.trim().length > 3;
        }).forEach(function (g) {
            var manual = g.manual || g.text.indexOf("\u200b") >= 0;
            var breaks = manual ? [] : findBreaks(g.text, !!g.block.closest(HEADINGS));
            var flex = /flex|grid/.test(getComputedStyle(g.block).display);
            g.nodes.slice().reverse().forEach(function (item) {
                var node = item.node, parent = node.parentNode, len = node.data.length;
                var mine = breaks.filter(function (i) { return i > item.start && i < item.start + len || i === item.start && i > 0; });
                if (!mine.length) return;
                if (flex && parent === g.block) {                  // flex の中の文字は 1 つにまとめてから入れる
                    var span = document.createElement("span");
                    parent.insertBefore(span, node);
                    span.appendChild(node);
                    parent = span;
                }
                mine.reverse().forEach(function (i) {
                    var at = i - item.start;
                    var rest = at ? node.splitText(at) : node;
                    parent.insertBefore(document.createElement("wbr"), rest);
                });
            });
            g.block.classList.add("is-phrased");
        });
    }

    function run() {
        apply(document.body);
        // あとから入る所（フッター・FAQ）
        new MutationObserver(function (records) {
            var seen = [];
            records.forEach(function (r) {
                // 中の文字が書き換わって <wbr> が消えた所（開閉のボタン）は、入れ直す
                var lost = Array.prototype.some.call(r.removedNodes, function (n) { return n.nodeType === 1 && (n.tagName === "WBR" || n.querySelector("wbr")); });
                if (lost && r.target.classList.contains("is-phrased")) {
                    r.target.classList.remove("is-phrased");
                    if (seen.indexOf(r.target) < 0) seen.push(r.target);
                }
                r.addedNodes.forEach(function (n) {
                    if (n.nodeType !== 1 || n.tagName === "WBR" || !n.isConnected || n.closest(SKIP) || seen.indexOf(r.target) >= 0) return;
                    seen.push(r.target);
                });
            });
            seen.forEach(function (t) { if (t.isConnected && !t.closest(SKIP)) apply(t); });
        }).observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
    else run();
})();
