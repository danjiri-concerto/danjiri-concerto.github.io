# だんじり協奏曲 — サイト概要 (CLAUDE.md)

## プロジェクト概要

**だんじり協奏曲**はボードゲーム制作サークルの公式 GitHub Pages サイトです。  
URL: `https://danjiri-concerto.github.io/`

### 制作ゲーム
| タイトル | ジャンル | ページパス |
|---|---|---|
| PROJECT EDGEWORTH | 通信衛星網構築・同時アクション選択 | `/project-edgeworth/` |
| MINIMUM JOURNEY（入口） | デッキ構築・宇宙開発競争 | `/minimum-journey/` |
| MINIMUM JOURNEY ABYSS & BLUR 第二版 | 基本セット＋拡張 2 種の箱 | `/minimum-journey/abyss-blur/` |
| MINIMUM JOURNEY CREW & DUAL Σ・Π | 1 箱で遊べる独立拡張 2 箱（国家・聖域と禁域） | `/minimum-journey/crew-dual/` |
| MINIMUM JOURNEY（初版） | 初版の基本セット | `/minimum-journey/v1/` |
| MINIMUM JOURNEY -ABYSS-（初版） | MJ 拡張（5〜6人対応） | `/minimum-journey/v1/abyss/` |
| MINIMUM JOURNEY -BLUR-（初版） | MJ 拡張（イベントカード） | `/minimum-journey/v1/blur/` |
| 我廻る、故に我あり (I Revolve, Therefore I Am) | エンジンビルド・ワーカープレイスメント | `/i-revolve-therefore-i-am/` |
| 龍翔蛇尾（りゅうしょうだび。英語名は DRAKE。英語ページでは「龍翔蛇尾 DRAKE」） | 推理×龍つなぎの協力パズル（1〜5人）。2026-12-26 に紹介ページを作り、ナビとトップに載せた。遊ぶ人向けのサイトは `https://ryusho-dabi.pages.dev/` | `/ryusho-dabi/` |

### MINIMUM JOURNEY の旧版と新版

`/minimum-journey/` の下を、旧版（`v1/`）と新版に分ける（2026-12-14）。

| ページ | 場所 |
|---|---|
| 入口（箱ごとのカード・初版へのリンク・BGA の案内） | `/minimum-journey/index.html`（2026-12-21 に初版の本体から切り替えた） |
| 新版の箱のページ（ABYSS & BLUR） | `/minimum-journey/abyss-blur/` |
| 新版の箱のページ（CREW & DUAL Σ・Π） | `/minimum-journey/crew-dual/`（2026-12-21 に公開） |
| 旧版 本体・ABYSS・BLUR | `/minimum-journey/v1/`・`/minimum-journey/v1/abyss/`・`/minimum-journey/v1/blur/` |
| 旧版 FAQ・エラッタ | `/minimum-journey/faq.html`・`errata.html`・`data/`（動かしていない） |
| 転送だけ | `/minimum-journey/v2/`（→ 入口）・`/minimum-journey-abyss/`・`/minimum-journey-blur/`（→ `v1/`） |

- **公式サイト（このサイト）と特設サイト（`https://minimum-journey.pages.dev/`。リポジトリ `../minimum-journey-homepage`）の分け方**（2026-12-21）。同じ内容を両方に書かない。
  - 公式サイト = 買う前の人向け: 新版の紹介（世界観・遊び方の概要・内容物・PV・予約と購入・価格）、イベントのお知らせ、旧版のページ・FAQ・エラッタ、QR の転送（`support.html`）。
  - 特設サイト = 買った人・遊んでいる人向け: 新版の Q&A・効果アイコンの読み方・優先度・用語・ルールの細目・英語の案内・新版のエラッタ。
  - 特設サイトのパス（ABYSS & BLUR）: 入口 `/abyss-blur/`・Q&A `/qa/`・用語とアイコン `/guide/`、英語は `/en/abyss-blur/`（`?c=A151` でカードを 1 枚引ける）。**カード一覧は作らない**（印刷して使われるのを防ぐため。2026-12-21）。紹介ページからは入口（英語版からは `/en/abyss-blur/`）へリンクする。特設サイトからは `minimum-journey/abyss-blur/index.html`・`index-en.html` と `contact.html`・`contact-en.html` へリンクしているので、これらのパスを変えるときは向こうも直す。
- CREW & DUAL の紹介ページ（`body.page-ab.page-cd`。部品は ABYSS & BLUR と同じで、足した分は `.cd-*`）: PV の公開（2026-12-21）に合わせて公開した。文の元は `../minimum-journey-revision/`（説明書 = `ideas/rulebook/06-text-crew-dual.md`、箱の裏 = `scripts/gen/box_back.py`、キャッチ = `ideas/text/13-catchcopy.md`、PV = `ideas/promo/05-pv-crew-dual.md`・`06-pv-crew-dual-post.md`）。PV は、日本語ページ = `https://youtu.be/rQRZa_4NAPw`（最初に公開した `UbLM0Xqx51o` は遺物鑑定の数が違ったので、差し替えて非公開にした）、英語ページ = 英語版の `https://youtu.be/SrvKQd9c0RU`（2026-12-25）。画像は `images/minimum-journey/crew-dual/`（`desk*.webp` = PV のサムネイル Q12 と同じ場面、`nation-*.webp` = 国家カード 34 枚。印刷に使えないように小さくしてある）。
  - **遺物鑑定の図は、説明書の決まりで描いてある**: 1 人だけ引いて失敗した最後の 1 枚は横向きで、聖域・禁域を数えない（Q369）。点は聖域 +1・+1・+2・+2、禁域 −1・−2・−3・−4。
  - まだ発表していない細目（禁域の数が素数のとき・順位の点・Q&A など）は、特設サイトに載るまで書かない。
- 試遊（基本セットのカードで、AI の 3 人と 1 人で遊べるページ。特設サイトにある）の案内（2026-12-24）: 入口・ABYSS & BLUR・CREW & DUAL の `#trial`（日英で 6 ページ）と、ABYSS & BLUR の先頭のボタン（`.ab-actions`。日英）。リンク先は、日本語のページから `https://minimum-journey.pages.dev/play/`、英語のページから `https://minimum-journey.pages.dev/en/play/`。リンク先が変わったら、この 8 か所を直す。絵は `images/minimum-journey/trial/`（試遊の表紙と同じ 4 枚）。遊ぶ時間・価格・発売日は書かない。
- 説明書（PDF。日本語・英語とも 2026-12-24）: 買う前に読めるように、日英の紹介ページ（ABYSS & BLUR の `#rule` の終わりと `#contents`、CREW & DUAL の `#boxes` の Σ・Π）にボタンを置く。PDF はこのサイトに置かず、特設サイトの `https://minimum-journey.pages.dev/rulebook/minimum-journey-<abyss-blur｜crew-dual-sigma｜crew-dual-pi>.pdf`（英語は `/en/rulebook/…-en.pdf`）へリンクする（直したときに片方だけ古くならないように）。日本語の PDF は、箱に入れる冊子に、優先度の例と効果アイコンの読み方を足した版。大きさが変わったら、ボタンの「約 11 MB」なども直す。
- 入口の `#bga`（Board Game Arena の公式実装の証明）は、BGA に URL を伝えている可能性があるので、`/minimum-journey/index.html` から動かさない。
- ABYSS & BLUR の紹介ページ（`body.page-ab`）: 文の元は `../minimum-journey-revision/`（説明書 = `ideas/rulebook/05-text-abyss-blur.md`、箱の裏の言葉 = `ideas/text/13-catchcopy.md`、PV = `ideas/promo/`）。内容物の枚数や人数が変わったら日英とも直す。遊び方の図は、カードの絵（`images/minimum-journey/abyss-blur/card-*.webp`）を HTML で並べたもので、図の中の字は HTML にある。価格と発売日は、決まるまで書かない。PV は、日本語ページ = `https://youtu.be/eyJ4nzWboqE`、英語ページ = 英語版の `https://youtu.be/y1OzsFMjhOM`（2026-12-25）。ルール説明動画（2026-12-24。セットアップからルールまでの 12 分ほどの動画）は `#rule` の終わり（説明書のボタンの上）に貼ってある: 日本語ページ = `https://youtu.be/G1GyNuEeu7w`、英語ページ = 英語版の `https://youtu.be/0IAujhXCIzI`（動画のカードは英語で、製品のカードは日本語だと添えてある）。動画を上げ直したら、この 2 か所を替える（記録は `../minimum-journey-revision/ideas/promo/07-rule-video.md`）。カードの重ね方は PV に合わせてある（右へ幅の 27%・上へ高さの 15%）。**1つの場面に同じカードを 2 枚出さない**（カードは全部絵が違う。国旗 101-1〜6・乗組員 102-01〜12・初期探査船 103-1〜6 も 1 枚ずつ。2026-12-24）。4 人の持ち札は PV・X の告知と同じ組み合わせ。カードの絵は、Google ドライブの `minimum-journey/build/png/standard/<ID>.png` を 420×587・WebP 品質 82 にした物。
- 新版の通販（BOOTH。2027年4月〜5月に始める予定。いまは在庫 0 で「入荷お知らせメール」だけ受け付け）: ABYSS & BLUR = `items/9489479`、CREW & DUAL Σ = `items/9489539`、Π = `items/9489555`。日本語ページは `https://danjiriconcerto.booth.pm/`、英語ページは英語表示の `https://booth.pm/en/` へリンクする。時期の文は、入口・ABYSS & BLUR・CREW & DUAL の `#reservation`（日英で 6 ページ）にあるので、販売開始の日が決まったら全部直す。商品ページの文の控えは `../minimum-journey-revision/ideas/promo/10-booth.md`。
- **説明書の QR に刷るパスは消さない・変えない:** `/minimum-journey/abyss-blur/support.html`・`/minimum-journey/crew-dual/support.html`・`/minimum-journey/crew-dual/support-en.html`（購入者向け。2026-12-17 に `index.html` から変えた）。箱を買った人はまずここに着くので、専用サイトのセットごとのページへ送る転送ページにする。
  - 送り先: `abyss-blur/support.html` → `https://minimum-journey.pages.dev/abyss-blur/`、`crew-dual/support.html` → `https://minimum-journey.pages.dev/crew-dual/`、`crew-dual/support-en.html` → `https://minimum-journey.pages.dev/en/crew-dual/`。Q&A などへのリンクは専用サイトの側に置く。
  - 作りは龍翔蛇尾の転送ページと同じ: `location.replace()`（クエリ・ハッシュも引き継ぐ）・JavaScript が動かないとき用の `<noscript>` の `<meta http-equiv="refresh">`・本文のリンク。`<link rel="canonical">` は送り先、`<meta name="robots" content="noindex">`。sitemap には載せない。
  - 送り先を変えるときは、それぞれの canonical・noscript の refresh・本文のリンク（リンクの文字も）の 3 か所を直す。
- `/minimum-journey/abyss-blur/index.html`・`/minimum-journey/crew-dual/index.html`・`/minimum-journey/crew-dual/index-en.html` は、買う前の人向けの紹介ページ。QR には刷らなくなったが、もう公開しているので消さない。
- 前の URL `/minimum-journey-abyss/`・`/minimum-journey-blur/`（日英とも）は、`v1/` の下へ送る転送ページ。貼られたリンクがあるので消さない。ナビなどのサイト内リンクは新しい URL に向ける。sitemap には載せない。
- `minimum-journey/data/faq-data.json` は旧版用なので、新版の Q&A で上書きしない。

### PROJECT EDGEWORTH の専用サイト（2026-12-24 に FAQ とエラッタを移した）

遊ぶ人に向けた物は、専用サイト `https://project-edgeworth.pages.dev/`（リポジトリ `../project-edgeworth-homepage`）にある。同じ内容を両方に書かない。

- 公式サイト = 買う前の人向け: 紹介ページ（世界観・遊び方の概要・内容物・PV・購入・価格・イベント・BGA の証明）。専用サイト = 買った人・遊んでいる人向け: サマリーシート・得点計算・FAQ・エラッタ・説明書・ルール説明動画。
- **FAQ とエラッタの元データは、専用サイトのリポジトリにある**（`data/faq.xlsx`・`content/errata.toml`）。このサイトでは直さない。
- `/project-edgeworth/faq.html`・`errata.html` は、専用サイトの `/faq/`・`/errata/` へ送る転送ページ（作りは `minimum-journey/abyss-blur/support.html` と同じ）。貼られたリンクがあるので消さない。検索語（`?q=`）も引き継ぐ。sitemap には載せない。送り先を変えるときは、canonical・noscript の refresh・本文のリンクの 3 か所を直す。
- **紹介ページ `/project-edgeworth/` は、説明書 p.28 の「FAQ」の QR に刷ってあるので、場所を変えない・転送しない。** 説明書から来た人がすぐ FAQ に行けるように、先頭に「遊ぶ人へ（FAQ・エラッタ）」のボタンを置く。
- `images/project-edgeworth/` のカードの絵は、専用サイトの `tools/art.py` が写して使うので、このサイトで使わなくなっても、消す前に向こうを確かめる。

### 我廻る、故に我あり の専用サイト（2026-12-26 に FAQ を移した）

遊ぶ人に向けた物は、専用サイト `https://i-revolve-therefore-i-am.pages.dev/`（リポジトリ `../i-revolve-threfore-i-am-homepage`）にある。分け方は PROJECT EDGEWORTH と同じで、同じ内容を両方に書かない。いまは日本語だけ。

- **FAQ とエラッタの元データは、専用サイトのリポジトリにある**（`data/faq.csv`・`content/errata.toml`）。このサイトでは直さない。
- **`/i-revolve-therefore-i-am/data/card.csv` は、このサイトに残す。** 全カードのデータの正本で、BGA 版（`../i-revolve-threfore-i-am-bga`）のビルドと専用サイトの `tools/art.py` が、この場所を読む。
- `/i-revolve-therefore-i-am/faq.html` は、専用サイトの `/faq/` へ送る転送ページ（作りは `project-edgeworth/faq.html` と同じ）。貼られたリンクがあるので消さない。sitemap には載せない。送り先を変えるときは、canonical・noscript の refresh・本文のリンクの 3 か所を直す。
- `images/i-revolve-therefore-i-am/web/` の絵は、専用サイトの `tools/art.py` が写して使うので、このサイトで使わなくなっても、消す前に向こうを確かめる。

### トップ・PROJECT EDGEWORTH・我廻る・龍翔蛇尾 の作り（2026-12-24 に作り直し。龍翔蛇尾は 2026-12-26）

どれも `body.page-ab`（MINIMUM JOURNEY の新版と同じ部品 `.ab-*`）に、ページごとのクラスを足した形。色と見出しの字は CSS 変数（`--ab-navy`・`--ab-cream`・`--ab-blue`＝ボタン・`--ab-link`・`--ab-display`）で替える。目次は置かない。

| ページ | クラス | 見た目 | 足した部品 |
|---|---|---|---|
| トップ | `page-top` | ロゴと箱の棚（`.top-shelf`。押すと下のゲームへ飛ぶ）→ ゲームごとに画面の幅いっぱいの帯（`.top-game`） | `.top-*` |
| PROJECT EDGEWORTH | `page-pe` | 夜の紺。先頭は、盤の上を衛星が飛び「圏外」が「つながる」に変わる。盤面の節（`#replay`）は、8 枚のボードをボタンで並べ替えられる | `.pe-*` |
| 我廻る | `page-ir` | 灯りのともる迷宮と箱。PC ではマウスのまわりだけ迷宮が明るくなる | `.ir-*` |
| 龍翔蛇尾 | `page-rd` | 次第書の夜の紺と、心得書の和紙と墨（`.rd-washi`）。見出しは墨の筆字（Yuji Syuku。英語は Optima／Marcellus）、ボタンは題字の印の朱。くわしくは「龍翔蛇尾の紹介ページ」 | `.rd-*` |

- ルールの図は、カードやコマの絵を HTML で並べたもの。図の中の字は HTML にあるので、直すときは日英とも HTML を直す。英語ページのカードは日本語版の絵で、日本語だと添えてある。
- **箱の絵は、どれも同じ向き（左の側面が見える）・同じ縮尺・同じ光で描く**（トップの棚 `images/top/box-*.webp`、我廻る・PROJECT EDGEWORTH のページの `web/box.webp`）。描くのは `scripts/render_boxes.py`（`scripts/` は git に入れていないので手元だけ）。面の絵は Google ドライブの `danjiri-concerto/` にある展開図（入稿データ）から切り出す。棚の箱の大きさは実寸の比なので、`.top-shelf` の `flex` の幅だけを片方だけ変えない。箱を足すときも、ほかの所の箱の絵を流用せず、これで描く。
- **トップの各ゲームの帯は「箱＋そのゲームの物」にそろえる**（2026-12-24）。PROJECT EDGEWORTH の帯の絵は `images/project-edgeworth/web/box-fan.webp`（箱・プロジェクトカードの扇・衛星コマを 1 枚にした物）で、盤は背景に暗く敷く。
- **PROJECT EDGEWORTH のカードの絵の正は、最終の入稿データ**（2026-12-25）。`../project-edgeworth-movie/materials/cards/` は印刷前の版で、番号・コスト・名声の違うカードがあるので使わない。`cards/`・`cards_web/` の P001〜P099 と A004 は、入稿データ（Dropbox の `danjiri-concerto/project-edgeworth/illustration/`）から描いた物、R001〜R025 は `../project-edgeworth-bga/data/cards/rockets/` の物。描き方は `../project-edgeworth-homepage/tools/art.py` の `printed()`。紹介ページの `web/card-wall.webp`・`rocket-*.webp`・`part-project.webp` は、この `cards/` の絵から作る。
- PROJECT EDGEWORTH の `#replay` は、モジュラーボードの説明（「遊ぶたびに、盤面が変わる。」）。軌道の話にしない。8 枚の地域ボード（`web/map-<a〜h><f=表｜b=裏>.webp`）を、ボタンで並べ替えて裏返せる。A〜D と E〜H は列のずれ方が違うので、同じ段に混ぜない（回さない並べ方）。ボードの名前は、箱と説明書に合わせて「地域ボード」。
- PROJECT EDGEWORTH の `#purchase` の「出展予定のイベント」（日英）: 名古屋ボードゲーム楽市（2027-04-10・名古屋国際会議場）とゲームマーケット2027春（2027-05-29・30・幕張メッセ）。終わったイベントや、受付の終わった予約の案内は残さず消す。
- PROJECT EDGEWORTH のキャッチは「地球から、圏外をなくせ。」（英語は "Leave no place on Earth without a signal."）。トップの帯と紹介ページの先頭で同じ文を使う（2026-12-24。前の「現場の精度と実行力で、軌道の覇者となれ！」はキャッチとして弱いのでやめた）。
- `css/style.css` の `body.page-edgeworth`・`#hero-edgeworth`・`.pe-chip`・`.pe-faq-*` などは、専用サイトに移した前の FAQ・エラッタのページの部品なので、紹介ページでは使わない（札は `.pe-signal`）。
- `#cards`・`#story`・`#purchase` などの ID はほかのページにもあるので、CSS では必ず `.page-pe`・`.page-ir` を付けて書く。
- 画像は `images/top/`・`images/project-edgeworth/web/`・`images/i-revolve-therefore-i-am/web/`・`images/ryusho-dabi/web/`。元の絵は `../project-edgeworth-movie`（盤・コマは `work/thumbs/art.py` で描く）と `../i-revolve-therefore-i-am-movie/materials/`。
- 我廻るの想い出カードの見方（`.ir-card`・`.ir-call`）は、PC では引き出し線、スマホではカードの横に拡大付きで縦に並べる。字の位置を % で固定した図は、狭い幅で折り返すと重なるので、日英とも 320px まで確かめる。
- **iPhone（Safari）でも確かめる**: 高さが `aspect-ratio` で決まる箱の中では、絵の `max-height: ○%` が Safari で効かない（Chrome では効くので気づけない）。我廻るの 8 つの影（`.ir-selves`）のように、絵を絶対配置にする。
- 我廻るの英語の用語は、英語ルールブックと `../i-revolve-threfore-i-am-bga/docs/specs/002-card-data.md` に合わせる。
- `#bga` の段落は、BGA の証明なので文を変えない。

### クレジットと生成 AI の注記

PROJECT EDGEWORTH・我廻る（`#bga` の下）と、MINIMUM JOURNEY 第二版の ABYSS & BLUR・CREW & DUAL・龍翔蛇尾（`#reservation` の下）に、同じ部品 `.ab-credits` で載せる（日英で 10 ページ。2026-12-24。龍翔蛇尾は 2026-12-26）。テストプレイ協力は載せない。

- アートワークの名前に「※」を付け、下に注記（`.ab-credits-note`）を置く。文は 10 ページとも同じなので、直すときは全部直す。
- 注記は、作り手に配慮した言い方にする（「他者の作品は入れていません」のような言い切りだけの短い文にしない）。書けるのは自分たちがしたこと・していないことだけで、AI のモデルそのものの学習データについては書かない。CREW & DUAL の説明書の注記（「他者の作品を追加の学習や参考画像に使用していません」）と食い違わないようにする。

### 龍翔蛇尾の紹介ページ（2026-12-26）

`/ryusho-dabi/index.html`・`index-en.html`（`body.page-ab.page-rd`。部品は `.ab-*`、足した分は `.rd-*`、動きは `ryusho-dabi/page.js`）。買う前の人向けの紹介で、遊ぶ人に向けた物（段のページ・覚え書き・問いと答えなど）は専用サイトに置き、ここからはボタンで送る。

- 節の順: 先頭（題字の印・キャッチ・箱と札の扇）→ `#about`（紹介と PV）→ `#story`（和紙。心得書の序と同じ 4 つの場面の拓本の絵と物語）→ `#ryu`（繋ぐ。御頭から御尾までの列が、見えたときに順に灯る）→ `#sassuru`（察し合う。懐を自分の側と仲間の側から）→ `#rule`（手番の 4 つ。木札 い・ろ・は・に に、札とトークンの絵で何をするかの図を添える。このページだけ見た人にも、手番でできることが分かるように。と神の還り方）→ `#kekkai`（段のはじめの結界 12 と、臥龍岳の絵図。番号を押すと舞台の景色と物語）→ `#shinshi`（神使 15）→ `#contents`（和紙）→ `#players`（専用サイト・試しに祀る）→ `#reservation`（予約の案内とクレジット）。
- **文の元は drake-testplay**（`../drake-testplay`）。キャッチ・柱の文 = `docs/promo.md` の「アピールポイント」（「砕けた龍を、天へ還せ！」「しゃべらずに、通じ合う。」「段ごとに変わる、65の結界。」「ばらばらの石が、一柱の龍になる。」、英語は "Send the shattered dragon home."）、遊びの情報 = `docs/product-plan.md`（人数 1〜5 人・時間 10〜30 分・複雑度 2.0）、物語 = `tools/worldview_terms.py` の `STORY`（英語 = `rules/en/rulebook.md` の The Story）、言葉 = 向こうの `docs/worldview.md` と `../drake/docs/english-terms.md`。**価格・発売日・予約の開始日は、決まるまで書かない**（予約の節は「決まりしだいお知らせ」）。段の答えの盤面は見せない（結界は段のはじめの絵だけ）。
- **英語ページの言葉の説明**（2026-12-26、ユーザー:「言語依存は少なく、非日本語プレイヤーでも楽しめることを取り上げて欲しい」）: 「You don’t need to read Japanese to enjoy it.」を先に言う。札で日本語の文があるのは神使 15 枚だけで、どれにも効果の図がある。心得書と次第書が日本語なことは、そのまま書く（「言語依存なし」とは書かない）。専用サイトは、試遊・問いと答えも含めて全部に英語のページがあるので、英語ページからは `/en/…` へリンクする。英語の YouTube の概要欄（`../drake-testplay/docs/pv-youtube.md`・`rule-video-youtube.md`）と同じ内容にそろえる。
- PV（2026-12-26 公開。74 秒・声なし）: 日本語ページ = `https://youtu.be/nLBWixxvjss`、英語ページ = 英語版の `https://youtu.be/RTIL0NFNWIE`。記録は `../drake-testplay/docs/pv-youtube.md`。BGM のクレジットは動画と概要欄にある。
- **英語ページ `/ryusho-dabi/index-en.html` は、心得書の奥付の「English homepage」と次第書 p.2 の QR に刷ってある**ので、場所を変えない・転送しない。日本語ページは奥付の「ホームページ」の QR。
- 絵は `images/ryusho-dabi/web/`。`scripts/ryusho_assets.py`（手元だけ）が drake-testplay の絵（git の管理外の `images/`・`output/` も）から縮めて写す: 題字の印・舞台の景色 14・絵図・物語の拓本 4・札・結界 12・神使 15・冊子の表紙・トークン、箱の後ろに札を扇に開いた `box-fan.webp`（トップの帯と先頭）。印刷に使えないように小さくしてある（札 240 px・神使 320 px）。箱は `scripts/render_boxes.py rd`（入稿データ `output/nyuko/src/box/box.tif` を ICC で sRGB にして、蓋の天面と側面を切る）。
- 十三の舞台・結界・神使の一覧の HTML は、`python3 scripts/ryusho_assets.py html` が drake-testplay の `docs/stories.md`・`rules/en/stories.md` から `scripts/ryusho_parts_<ja|en>.html` に書くので、物語や名前が変わったら作り直して貼り替える。
- リンクを貼ったときの絵（og:image。2026-12-26）: 日本語 = `images/ryusho-dabi/web/ogp-1.jpg`（drake-testplay の広報の絵 A「箱と札の扇」の `output/promo/A_box_fan_og_1200x630.png`）、英語 = `ogp-en-1.jpg`（同じ組み方で字を英語にした物。`scripts/ryusho_assets.py og` が Optima で描く。英語の YouTube のサムネイルは「TRAILER」と入っているので使わない）。絵を替えるときは、SNS の読み置きを避けるため、名前の番号を上げて日英の og:image を直す。
- 神の還り方の 6 つ（`#rule` の `.rd-kaeri`）には、心得書・祀り手の頁と同じ丸い紋の印（`web/kaeri-<zuiun|amakake|kangyo|gyokan|hankan|fukan>.svg`。drake-testplay の `tools/kaeri_icons.py` を `scripts/ryusho_assets.py kaeri` が SVG に書き出す）。条件の文は drake-testplay の `kaeri_icons.KAERI_TEXT` に合わせる（瑞雲 = 余った御札が段に書かれた数**以上**、天翔 = 瑞雲の数の半分以上）。
- 結界の一覧（`.rd-boards`）の段の名前の下に、その段の仕掛けを絵と名前の札（`.rd-mech`）で出す。仕掛けは祀り手の頁の `../drake/build/site.json` の `dans[].items`、絵は `web/mech-<key>.webp`（トークンと札の絵。対応は `scripts/ryusho_assets.py` の `MECH`）。仕掛けのない段は「仕掛けなし」。
- 丸いトークンの絵は透明の地なので、四角い `box-shadow` を付けない（`.is-token` = 形どおりの `drop-shadow`）。冊子の表紙は、入稿の見本の灰色の地が入らないように切る。
- 題字の印は、黒い「翔」が夜の地に沈むので、和紙の題簽（`.rd-title`）に捺す。
- 振り仮名は `<ruby>`。`line-break.js` は `ruby` の中に `<wbr>` を入れない。

### 龍翔蛇尾の転送

龍翔蛇尾の遊ぶ人向けのウェブ（段ごとのページ・Q&A など）は、このサイトではなく Cloudflare の専用サイト `https://ryusho-dabi.pages.dev/` で作る（リポジトリ `../drake`）。箱の QR は `https://danjiri-concerto.github.io/ryusho-dabi/...` で刷り、`/ryusho-dabi/` の下のパスは、このサイトから専用サイトの**同じパス**へ転送する。パスの正本は `../drake/docs/urls.md`（★ = QR に刷る）。

- **`/ryusho-dabi/` そのもの（`index.html`・`index-en.html`）は転送しない。** このサイトの龍翔蛇尾の紹介ページ（上の節）。遊ぶ人向けのサイトへは、先頭と `#players` のボタンで送る（日本語 = `/`、英語 = 英語の入口 `/en/`）。心得書の奥付「ホームページ」の QR はここに着く。sitemap に載せる。
- **QR に刷ったパスは消さない・変えない。** `/ryusho-dabi/memo/`・`/ryusho-dabi/extra/`・`/ryusho-dabi/record/`・`/ryusho-dabi/qa/` に転送ページ（`index.html`）を置く。中身は `location.replace()`（クエリ `?dan=12`・ハッシュ `#Q001` も引き継ぐ）と、JavaScript が動かないとき用の `<noscript>` の `<meta http-equiv="refresh">`・本文のリンク。`<link rel="canonical">` は送り先、`<meta name="robots" content="noindex">`。
- それ以外の `/ryusho-dabi/...`（`/ryusho-dabi/dan/12/` など）は、`/404.html` が同じパスのまま送る。ほかのパスでは、ふつうの「ページが見つかりません」を見せる。
- 転送ページは sitemap に載せない。
- 送り先を変えるときは、`ryusho-dabi/` の下の転送ページ（それぞれ canonical・noscript の refresh・本文のリンクの 3 か所）と `/404.html` の中の URL を直す。

各ゲームページには英語版 `index-en.html` があります（後述「日本語・英語ページ」）。

---

## ディレクトリ構成

```
/
├── index.html                     # トップページ（ゲーム一覧）
├── index-en.html                  # 英語版トップページ
├── contact.html                   # お問い合わせページ
├── contact-en.html                # 英語版お問い合わせページ
├── game.html                      # ゲーム一覧（モバイル用）
├── 404.html                       # 無いパスに出すページ（GitHub Pages が返す）。/ryusho-dabi/... だけは龍翔蛇尾のサイトへ送る
├── sitemap.xml                    # サイトマップ
│
├── css/
│   └── style.css                  # 全ページ共通スタイルシート
│
├── images/
│   ├── header.webp                # 旧トップページヒーロー画像（現在は game.html のみ）
│   ├── logos/
│   │   ├── danjiri-concerto/      # 団体ロゴ（103 巴太鼓）。元データは ../danjiri-concerto-logo/concepts/103-tomoe-ring-wa
│   │   │   ├── lockup-dark.png    # トップページの先頭（横組み・暗い背景用）
│   │   │   ├── lockup-dark-nav.webp # ナビのロゴ（lockup-dark.png の余白を切った物。日英共通）
│   │   │   ├── mark-dark-160.png  # 前のナビのアイコン（未使用）
│   │   │   └── mark-*.png / lockup-*.png / *.svg  # その他の書き出し（SVG は文字がフォント依存なのでサイトでは PNG を使う）
│   │   ├── flags/                 # 言語切り替えの丸い国旗（en.svg・ja.svg）
│   │   ├── favicon-192.png / favicon-48.png / apple-touch-icon.png  # mark-on-black から作ったファビコン
│   │   └── danjiri.png            # 旧ロゴ（未使用）
│   ├── top/                       # トップページ用（箱の切り抜き・薄く敷く紋）
│   ├── minimum-journey/           # MJ用画像
│   ├── project-edgeworth/         # EDGEWORTH用画像（web/ = 紹介ページ用）
│   ├── ryusho-dabi/web/           # 龍翔蛇尾の紹介ページ用（scripts/ryusho_assets.py が drake-testplay から写す）
│   └── i-revolve-therefore-i-am/  # 我廻る用画像（web/ = 紹介ページ用）
│
├── minimum-journey/
│   ├── index.html                 # MJ の入口（箱ごとのカード）
│   ├── index-en.html              # 英語版
│   ├── errata.html / errata-en.html # 誤植訂正（ゲームページから分離）
│   ├── faq.html                   # 初版の FAQ（日本語のみ）
│   ├── v1/ v1/abyss/ v1/blur/     # 旧版の本体と拡張（それぞれ index.html / index-en.html）
│   ├── v2/                        # 入口への転送ページ
│   └── abyss-blur/ crew-dual/     # 新版（それぞれ日英の紹介ページ）。abyss-blur/support.html・crew-dual/support(-en).html は説明書の QR の転送ページ
│
├── minimum-journey-abyss/         # v1/abyss/ への転送ページ（index.html / index-en.html）
├── minimum-journey-blur/          # v1/blur/ への転送ページ（同上）
│
├── i-revolve-therefore-i-am/
│   ├── index.html                 # 我廻るゲームページ
│   ├── index-en.html              # 英語版
│   └── faq.html                   # 専用サイトへの転送（「我廻る、故に我あり の専用サイト」）
│
├── project-edgeworth/
│   ├── index.html / index-en.html
│   └── faq.html / errata.html     # 専用サイトへの転送（「PROJECT EDGEWORTH の専用サイト」）
│
├── ryusho-dabi/                   # 龍翔蛇尾の紹介ページ。index.html / index-en.html（転送しない）・page.js（絵図と札の列の動き）
│   └── memo/ extra/ record/ qa/   # QR の転送ページ（それぞれ index.html。「龍翔蛇尾の転送」）
│
├── rulebooks/                     # PDFルールブック（ローカル保管分）
│   ├── minimum_journey_rulebook.pdf
│   └── minimum_journey_rulebook_en.pdf
│
├── scripts/
│   └── convert_faq.py             # FAQ変換スクリプト（Python）
│
# ── 共有HTMLフラグメント ──────────────────────────────────
├── navbar-desktop.html            # PC用ナビゲーションバー
├── navbar-mobile.html             # モバイル用ナビゲーションバー
├── footer.html                    # フッター
├── navbar-desktop-en.html         # 英語版（以下同様）
├── navbar-mobile-en.html
├── footer-en.html
│
# ── JavaScript ────────────────────────────────────────────
├── loadHtml.js                    # fetch() でHTMLフラグメントを挿入
├── line-break.js                  # 言葉の途中で改行しないようにする（全ページで読み込む）
└── device-detection.js            # UA判定・ナビゲーションバー切り替え
```

---

## アーキテクチャ

### HTML フラグメントの動的読み込み

ナビゲーションバーとフッターは `loadHtml.js` の `loadHtml()` 関数で `fetch()` してページに挿入します。

```html
<!-- 各ページ共通の末尾スクリプト -->
<div id="footer-placeholder"></div>
<script>loadHtml("footer-placeholder", "/footer.html");</script>
```

ナビゲーションバーは `device-detection.js` が UA と画面幅 (≤768px) を判定し、  
`navbar-desktop.html` または `navbar-mobile.html` を読み込みます。PC でウィンドウの幅を変えて 768px をまたいだら、読み込み直します（スマホの端末は、いつもスマホ用）。  
`<html lang="en">` のページでは `-en` 付きのナビゲーションバーを読み込みます。

---

## 日本語・英語ページ

日本語ページ `foo/index.html` と英語ページ `foo/index-en.html` を対で管理します（トップは `/index-en.html`、お問い合わせは `/contact-en.html`）。

### ルール

- **片方を更新したら、もう片方も同じ内容に更新する**（予約状況・価格・誤植・リンク・動画など）。
- 英語ページは `<html lang="en">`、フッターは `/footer-en.html`、サイト内リンクは英語ページ（`index-en.html`, `/contact-en.html`）へ向ける。
- 両方のページの `<head>` に、対になるページへの `<link rel="alternate" hreflang="ja|en">` を入れる。ナビの言語切替リンク（`.lang-switch`）はこれを読んで飛び先を決める。ない場合はトップページへ飛ぶ。
- 言語の切り替えは、右上の丸い国旗（2026-12-24）。日本語ページは英国旗（`images/logos/flags/en.svg`）、英語ページは日本の国旗（`ja.svg`）＝**押すと行く先の言語の旗**。スマホでは、メニューの中ではなくハンバーガーの左に常に出す。字は画像の `alt` と `title`（English・日本語）にある。
- 日本語のルール説明画像・図解は英語ページに貼らず、同じ内容を英語の本文で書く。英語版画像（例: `images/minimum-journey/rules/rule_en.png`）がある場合はそれを使う。
- 英語ページから日本語のみの資料（FAQ・エラッタ・ルールブック・動画・予約フォーム）へリンクするときは「(Japanese)」と明記する。
- 動画は日本語ページに日本語版、英語ページに英語版を貼る。**英語ページに日本語の動画は貼らない**（2026-12-25）。英語版がない場合は、動画なしにする。
- MINIMUM JOURNEY の用語は英語ルールブック（`rulebooks/minimum_journey_rulebook_en.pdf`）に合わせる：exploration power / exploration output / exploration cost / fame points / amulet card / drifting cards / preparation area / exploration row / DRAW・STOP。
- カード名は印刷が日本語なので、英語ページでは `"航路安全のお守り" (Amulet of Safe Voyage)` のように日本語名＋英訳で書く。
- 新しいページを追加したら `sitemap.xml` に日英両方の URL を追加する。

### CSS 設計方針

`css/style.css` 一枚に全スタイルを集約しています。

**`css/style.css` を直したら、全ページの読み込み先の `?v=` を付け替える**（2026-12-24）。GitHub Pages の CSS は 10 分キャッシュされるので、付け替えないと、更新直後に見た人には新しい HTML と古い CSS の組み合わせで出て、大きく崩れる。コミットの前に次を実行する（`?v=` は CSS の中身から決まるので、直していなければ何も変わらない）。

```bash
V=$(md5 -q css/style.css | cut -c1-8); git ls-files '*.html' | xargs sed -i '' -E "s#(href=\"/?css/style\.css)(\?v=[0-9a-f]+)?\"#\1?v=$V\"#"
```

- **CSS変数** (`:root` の `--color-*`, `--font`, `--ease`, `--radius`, `--shadow-*`) で色・フォント・影を一元管理
- Google Fonts `Noto Sans JP` を `@import` で読み込み
- `clamp()` でレスポンシブな文字サイズを実現
- モバイルブレークポイントは `@media (max-width: 768px)`
- **PC（1024px 以上）では字を大きくする**（2026-12-25）: `html` の `font-size` を画面の幅に合わせて 16px → 18px（1280px 以上）にし、`rem` の大きさをまとめて上げる（本文 17.6px）。中身の幅（`.ab-wrap`。最大 1200px）も同じ割合で広げてあるので、片方だけ変えると見出しや1行の説明が折れる。字の大きさは `px` でなく `rem` で書く
- **本文のリンクはボタンにする**（スマホで押しやすいように。2026-12-22）。文の中のリンクは文字に戻し、段落の下に `<p class="link-btns">` を置いて `<a class="link-btn">` を並べる。「通販（日本国内）」のような見出しの横に置くときは `<p class="link-btns"><span>見出し</span><a class="link-btn">…</a></p>`。色は各ページのリンクの色を使う。例外: `#bga` の段落（BGA の証明なので文を変えない）、目次（`.toc`）、ゲームや箱のカード、ナビ・フッター。

### 改行（言葉の途中で折らない）

2026-12-25 から、全ページで `/line-break.js` を読み込む（`loadHtml.js` の次の行。新しいページにも入れる）。Safari は文節で折る設定（`word-break: auto-phrase`）に対応していないので、スクリプトで折ってよい所に `<wbr>` を入れ、`.is-phrased`（`word-break: keep-all`）でほかの所では折れなくしている。

- 日本語: 見出し・ボタン・ごく短い文は文節、本文は言葉の切れ目で折る。最後の行に「す。」のような数文字だけを残さない。
- 英語: 最後の2語を改行しない空白でつなぐ（表などの狭い欄は除く）。
- 折れ方が気に入らない所は、HTML に `<wbr>` を書けば、そこだけで折れる（例: 国名の「プリウィ`<wbr>`レギウム`<wbr>`商会」）。
- 本文の幅は `.ab-measure`・`.ab-lead p` の 42em まで。見出しの下に1文だけで、PC で1行に収まる説明は `ab-measure is-wide` にして、幅の制限で折らない。

### セクション ID の命名規則

| ID | 用途 |
|---|---|
| `#hero-top` / `#hero-pe` / `#hero-ir` / `#hero-rd` | トップページ・PROJECT EDGEWORTH・我廻る・龍翔蛇尾 のヒーロー |
| `#hero-mj` | MINIMUM JOURNEY ヒーロー |
| `#hero-edgeworth` / `#hero-revolve` | EDGEWORTH・我廻る のヒーロー（いまは `game.html` だけで使う） |
| `#games` | トップページのゲーム一覧 |
| `#about` / `#rule` / `#reservation` / `#error` / `#faq` | 各ゲームページ内セクション |

---

## 新しいゲームを追加する手順

1. **ディレクトリ作成**  
   `/<game-slug>/index.html`・`/<game-slug>/index-en.html`・`/<game-slug>/faq.html` を作成

2. **ヒーロー画像**  
   `images/<game-slug>/` に WebP 形式で用意し、`css/style.css` に `#hero-<game-slug>` セクションを追記

3. **ナビゲーションバーに追加**  
   `navbar-desktop.html`・`navbar-mobile.html` と、その `-en` 版のゲームリストに `<li>` を追加（新しいゲームを上に。いまは 龍翔蛇尾 → MINIMUM JOURNEY → PROJECT EDGEWORTH → 我廻る）

4. **トップページに追加**  
   `index.html` と `index-en.html` の `#games` に `.top-game` の帯を、先頭の `.top-shelf` に箱を追加（帯は新しいものを上、棚は左）。箱の絵は `scripts/render_boxes.py` で、ほかの箱と同じ向きに描く

5. **sitemap.xml を更新**  
   新ページの URL を日英とも追加

---

## 開発ワークフロー

### ローカル確認

GitHub Pages は静的サイトのため、ローカルサーバーが必要です（`fetch()` 使用のため）。

```bash
# Python 3（推奨）
python3 -m http.server 8000
# → http://localhost:8000/

# Node.js (npx)
npx serve .
```

### ブランチ運用

- `gh-pages` : GitHub Pages 公開ブランチ（本番）。作業はこのブランチで直接行う
- `main`     : 古いので使わない（`gh-pages` にマージしない）

### デプロイ

`gh-pages` ブランチに push するとサイトが自動更新されます。

```bash
git push origin gh-pages
```

---

## CSS カスタムプロパティ一覧

| 変数名 | 値 | 用途 |
|---|---|---|
| `--color-bg` | `#f6f6f8` | ページ背景 |
| `--color-text` | `#1e1e2e` | 本文テキスト |
| `--color-dark` | `#1e1e2e` | ヘッダー・フッター背景 |
| `--color-dark-soft` | `#2d2d3f` | ドロップダウン背景 |
| `--color-light` | `#f0f0f2` | ダーク背景上のテキスト |
| `--color-accent` | `#5e81f4` | アクセントカラー（リンク・ボーダー） |
| `--color-accent-dark` | `#3d5bd9` | アクセントホバー |
| `--color-danger` | `#e64e4e` | 重要表記 (`.highlight`) |
| `--font` | `'Noto Sans JP', Arial, sans-serif` | 全ページフォント |
| `--ease` | `0.25s ease` | トランジション速度 |
| `--radius` | `14px` | 角丸サイズ |
| `--shadow-sm/md/lg` | 各種 `box-shadow` | 影の深さ |

---

## FAQ 管理

MINIMUM JOURNEY 旧版の FAQ は `scripts/convert_faq.py` で変換生成します（Python 3 / uv 環境）。PROJECT EDGEWORTH の FAQ は、専用サイトのリポジトリで直します。

```bash
# 仮想環境のアクティベート
source .venv/bin/activate
# または uv run
uv run python scripts/convert_faq.py
```

---

## 連絡先・SNS

- メール: `danjiri.concerto at gmail.com`
- X (Twitter): `@danjiriconcerto`
