/* ============================================
   works-dtp.html：ギャラリー＋ライトボックス
   全8項目・メイン画像クリックでライトボックスを開く
   サムネイル4枚・前後ボタンあり
============================================ */
(function () {

  var galleries = [
    {
      id: 1,
      currentIndex: 0,
      images: [
        'images/dtp/dtp01-oliveA.webp',
        'images/dtp/dtp01-oliveB.webp'
      ],
      captions: [
        'オリーブの葉をモチーフにしたグリーン×ベージュで、癒しと信頼感を表現しました。',
        '院内写真と診療メニューを豊富に盛り込み、医院のイメージを明確に伝えるリーフレットです。'
      ]
    },
    {
      id: 2,
      currentIndex: 0,
      images: [
        'images/dtp/dtp02-mocaA.webp',
        'images/dtp/dtp02-mocaB.webp'
      ],
      captions: [
        '新聞風のデザインにポップなイラストを組み合わせた、眼鏡専門店mocaのフリーペーパー「MOCA TIMES」。',
        '医療器具としてのメガネの知識とiPadを活用した新サービスを、読み物として楽しく伝える紙面構成を意識しました。'
      ]
    },
    {
      id: 3,
      currentIndex: 0,
      images: [
        'images/dtp/dtp03-spaA.webp',
        'images/dtp/dtp03-spaB.webp'
      ],
      captions: [
        'ブラウン×ゴールドで非日常の上質感を演出しながら、メインビジュアルとコピーで癒しの空間が伝わるようなデザインを目指しました。',
        '情報量の多い料金表ですが、見やすさを損なわないようエリアごとにメリハリをつけたレイアウト構成にこだわりました。'
      ]
    },
    {
      id: 4,
      currentIndex: 0,
      images: [
        'images/dtp/dtp04-shopperA.webp',
        'images/dtp/dtp04-shopperB.webp'
      ],
      captions: [
        '産前から産後までの期間をカテゴライズし、それぞれの時期に必要なケアとメニューを上から下に視線誘導を意識しています。',
        '妊活期から子育て期まで、ライフステージに沿って各メニューと料金が一目で把握できるように情報を整理しました。'
      ]
    },
    {
      id: 5,
      currentIndex: 0,
      images: [
        'images/dtp/dtp05-shopperA.webp'
      ],
      captions: [
        'アイソメトリックイラストと鮮やかなオレンジで周年記念を打ち出したDMハガキです。'
      ]
    },
    {
      id: 6,
      currentIndex: 0,
      images: [
        'images/dtp/dtp06-shopperA.webp'
      ],
      captions: [
        '清潔感と温かみをイメージさせ、痛みの原因についての説明を限られたスペースに端的に伝わるようレイアウトしました。'
      ]
    },
    {
      id: 7,
      currentIndex: 0,
      images: [
        'images/dtp/dtp07-shopperA.webp',
        'images/dtp/dtp07-shopperB.webp',
        'images/dtp/dtp07-shopperC.webp'
      ],
      captions: [
        'メガネの金剛様とmoca、各ブランドのショッパー完成イメージです。',
        'メガネのシルエットをアイコン化し、KONGOのブランドイメージを落とし込みました。',
        'カラフルなストライプとパープルで、mocaの個性とスタイリッシュさを表現しました。'
      ]
    },
    {
      id: 8,
      currentIndex: 0,
      images: [
        'images/dtp/dtp08-alaquaA.webp',
        'images/dtp/dtp08-alaquaB.webp',
        'images/dtp/dtp08-alaquaC.webp',
        'images/dtp/dtp08-alaquaD.webp'
      ],
      captions: [
        '水面に漂うような透明感と清潔感を表現した、スクラブ洗顔料のパッケージビジュアル。',
        '手に取った瞬間に清潔感が伝わる、チューブと外箱の商品画像です。',
        '店頭で手に取った瞬間に機能が伝わるよう、POPシールをデザインしました。',
        '泡と水をモチーフにしたビジュアルをチューブ・外箱・展開図に落とし込みました。',
      ]
    }
  ];

  /* ============================================
     ギャラリー：サムネイル・前後ボタンの切り替え
  ============================================ */
  galleries.forEach(function (gallery) {
    var gid = gallery.id;
    var mainImg = document.getElementById('mainImg' + gid);
    var thumbs = document.querySelectorAll('[data-gallery="' + gid + '"].work-gallery__thumb');
    var prevBtn = document.querySelector('[data-gallery="' + gid + '"].work-gallery__btn--prev');
    var nextBtn = document.querySelector('[data-gallery="' + gid + '"].work-gallery__btn--next');

    if (!mainImg) return;

    mainImg.style.transition = 'opacity 0.3s ease';

    function showImage(index) {
      var len = gallery.images.length;
      if (index < 0) index = len - 1;
      if (index >= len) index = 0;
      gallery.currentIndex = index;

      mainImg.style.opacity = '0';
      setTimeout(function () {
        mainImg.src = gallery.images[index];
        mainImg.style.opacity = '1';
      }, 150);

      thumbs.forEach(function (btn, i) {
        btn.classList.toggle('is-active', i === index);
      });
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { showImage(gallery.currentIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { showImage(gallery.currentIndex + 1); });

    thumbs.forEach(function (btn, i) {
      btn.addEventListener('click', function () { showImage(i); });
    });
  });

  /* ============================================
     ライトボックス共通関数
  ============================================ */
  function createLightbox(opts) {
    var gallery = opts.gallery;
    var lightbox = document.getElementById('lightbox' + opts.id);
    var lbImg = document.getElementById('lightboxImg' + opts.id);
    var lbClose = document.getElementById('lightboxClose' + opts.id);
    var lbPrev = document.getElementById('lightboxPrev' + opts.id);
    var lbNext = document.getElementById('lightboxNext' + opts.id);
    var lbCaption = document.getElementById('lightboxCaption' + opts.id);
    if (!lightbox) return;

    function updateCaption(index) {
      if (lbCaption && gallery.captions) {
        lbCaption.textContent = gallery.captions[index] || '';
      }
    }

    function open(index) {
      gallery.currentIndex = index;
      lbImg.src = gallery.images[index];
      updateCaption(index);
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    }
    function show(index) {
      var len = gallery.images.length;
      if (index < 0) index = len - 1;
      if (index >= len) index = 0;
      gallery.currentIndex = index;
      lbImg.src = gallery.images[index];
      updateCaption(index);
    }

    lbClose.addEventListener('click', close);
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) close(); });
    if (lbPrev) lbPrev.addEventListener('click', function (e) { e.stopPropagation(); show(gallery.currentIndex - 1); });
    if (lbNext) lbNext.addEventListener('click', function (e) { e.stopPropagation(); show(gallery.currentIndex + 1); });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft' && lbPrev) show(gallery.currentIndex - 1);
      if (e.key === 'ArrowRight' && lbNext) show(gallery.currentIndex + 1);
    });

    return { open: open, close: close };
  }

  /* 作品1：メイン画像クリックでライトボックスを開く */
  var gallery1 = galleries.find(function (g) { return g.id === 1; });
  var lb1 = createLightbox({ id: 1, gallery: gallery1 });
  var zoomTrigger1 = document.getElementById('zoomTrigger1');
  if (zoomTrigger1 && lb1) {
    zoomTrigger1.addEventListener('click', function () {
      lb1.open(gallery1.currentIndex);
    });
  }

  /* 作品2：メイン画像クリックでライトボックスを開く */
  var gallery2 = galleries.find(function (g) { return g.id === 2; });
  var lb2 = createLightbox({ id: 2, gallery: gallery2 });
  var zoomTrigger2 = document.getElementById('zoomTrigger2');
  if (zoomTrigger2 && lb2) {
    zoomTrigger2.addEventListener('click', function () {
      lb2.open(gallery2.currentIndex);
    });
  }

  /* 作品3：メイン画像クリックでライトボックスを開く */
  var gallery3 = galleries.find(function (g) { return g.id === 3; });
  var lb3 = createLightbox({ id: 3, gallery: gallery3 });
  var zoomTrigger3 = document.getElementById('zoomTrigger3');
  if (zoomTrigger3 && lb3) {
    zoomTrigger3.addEventListener('click', function () {
      lb3.open(gallery3.currentIndex);
    });
  }

  /* 作品4：メイン画像クリックでライトボックスを開く */
  var gallery4 = galleries.find(function (g) { return g.id === 4; });
  var lb4 = createLightbox({ id: 4, gallery: gallery4 });
  var zoomTrigger4 = document.getElementById('zoomTrigger4');
  if (zoomTrigger4 && lb4) {
    zoomTrigger4.addEventListener('click', function () {
      lb4.open(gallery4.currentIndex);
    });
  }

  /* 作品5：メイン画像クリックでライトボックスを開く */
  var gallery5 = galleries.find(function (g) { return g.id === 5; });
  var lb5 = createLightbox({ id: 5, gallery: gallery5 });
  var zoomTrigger5 = document.getElementById('zoomTrigger5');
  if (zoomTrigger5 && lb5) {
    zoomTrigger5.addEventListener('click', function () {
      lb5.open(gallery5.currentIndex);
    });
  }

  /* 作品6：メイン画像クリックでライトボックスを開く */
  var gallery6 = galleries.find(function (g) { return g.id === 6; });
  var lb6 = createLightbox({ id: 6, gallery: gallery6 });
  var zoomTrigger6 = document.getElementById('zoomTrigger6');
  if (zoomTrigger6 && lb6) {
    zoomTrigger6.addEventListener('click', function () {
      lb6.open(gallery6.currentIndex);
    });
  }

  /* 作品7：メイン画像クリックでライトボックスを開く */
  var gallery7 = galleries.find(function (g) { return g.id === 7; });
  var lb7 = createLightbox({ id: 7, gallery: gallery7 });
  var zoomTrigger7 = document.getElementById('zoomTrigger7');
  if (zoomTrigger7 && lb7) {
    zoomTrigger7.addEventListener('click', function () {
      lb7.open(gallery7.currentIndex);
    });
  }

  /* 作品8：メイン画像クリックでライトボックスを開く */
  var gallery8 = galleries.find(function (g) { return g.id === 8; });
  var lb8 = createLightbox({ id: 8, gallery: gallery8 });
  var zoomTrigger8 = document.getElementById('zoomTrigger8');
  if (zoomTrigger8 && lb8) {
    zoomTrigger8.addEventListener('click', function () {
      lb8.open(gallery8.currentIndex);
    });
  }

})();
