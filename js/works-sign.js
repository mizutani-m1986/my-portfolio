/* ============================================
   works-sign.html：ギャラリー＋ライトボックス
   全8項目・メイン画像クリックでライトボックスを開く
   サムネイル4枚・前後ボタンあり
============================================ */
(function () {

  var galleries = [
    {
      id: 1,
      currentIndex: 0,
      images: [
        'images/sign/sign01-asakusaA.webp',
        'images/sign/sign01-asakusaB.webp',
        'images/sign/sign01-asakusaC.webp',
        'images/sign/sign01-asakusaD.webp'
      ],
      captions: [
        '浅草の街並みに溶け込む、あんぱんを主役にした店舗のファサードです。',
        'あんぱんの外側をひと目で伝えるインパクトのあるサインです。',
        'あんぱんの中身をひと目で伝えるインパクトのあるサインです。',
        'ブラウンの暖簾で周りに調和した佇まいを演出しています。'
      ]
    },
    {
      id: 2,
      currentIndex: 0,
      images: [
        'images/sign/sign02-ririA.webp',
        'images/sign/sign02-ririB.webp',
        'images/sign/sign02-ririC.webp',
        'images/sign/sign02-ririD.webp'
      ],
      captions: [
        'IJを少なくすることで店内の明るく開けた印象が伝わる空間を演出しています。',
        '木目調のIJシートで女性でも入店しやすいようにナチュラルなデザインにしました。',
        '24時間いつでも利用できるよう、目に留まりやすい入口ドアにIJをデザインしました。',
        'ピクトグラムを用いて視認性を高めた案内サインです。'
      ]
    },
    {
      id: 3,
      currentIndex: 0,
      images: [
        'images/sign/sign03-ririA.webp',
        'images/sign/sign03-ririB.webp',
        'images/sign/sign03-ririC.webp',
        'images/sign/sign03-ririD.webp'
      ],
      captions: [
        'ブルーとオレンジのコントラストが目を引く、視認性重視したデザインを設計しました。',
        'ウィンドウサインはロゴマークと統一されたトーンで展開しました。',
        '診療科目や情報を整理した、ブルーで統一感のある案内ウィンドウサインです。',
        '遠くからでも読みやすい、クリニック名を大きく打ち出した壁面サインです。'
      ]
    },
    {
      id: 4,
      currentIndex: 0,
      images: [
        'images/sign/sign04-oliveA.webp',
        'images/sign/sign04-oliveB.webp',
        'images/sign/sign04-oliveC.webp',
        'images/sign/sign04-oliveD.webp'
      ],
      captions: [
        'オリーブの葉モチーフが外壁にも広がる、統一感のあるファサードに仕上げました。',
        'グリーンとホワイトで仕上げた、オリーブの葉が印象的なロゴサインです。',
        '診療時間や案内をコンパクトにまとめた、グリーントーンで統一された案内板サインです。',
        '内装にも大きく映えるオリーブ柄のロゴマークとカルプ文字で、ブランドイメージを強く印象づけています。'
      ]
    },
    {
      id: 5,
      currentIndex: 0,
      images: [
        'images/sign/sign05-soramameA.webp',
        'images/sign/sign05-soramameB.webp',
        'images/sign/sign05-soramameC.webp',
        'images/sign/sign05-soramameD.webp'
      ],
      captions: [
        'そらまめのキャラクターと虹のグラフィックが目を引く、全体を通して明るく印象的な外観です。',
        '整骨院らしさを払拭した、ポップで温かみのあるデザインです。',
        '訪れる人の気分が楽しくなるように鮮やかな配色を用いました。',
        'サイン配置や寸法を細かく落とし込んだ、Illustratorによる設計図です。'
      ]
    },
    {
      id: 6,
      currentIndex: 0,
      images: [
        'images/sign/sign06-rebirthA.webp',
        'images/sign/sign06-rebirthB.webp',
        'images/sign/sign06-rebirthC.webp',
        'images/sign/sign06-rebirthD.webp'
      ],
      captions: [
        '女性シルエットとキャッチコピーを大きく打ち出した、ターゲットへの訴求を意識した外観です。',
        'ウィンドウ面にはグラフィックを抑えることで、すっきりとした印象にまとめました。',
        '「根本原因にアプローチ」を前面に出し、治療方針をひと目で伝えるウィンドウサインです。',
        '入口のウィンドウには診療に必要な情報をコンパクトにまとめました。'
      ]
    },
    {
      id: 7,
      currentIndex: 0,
      images: [
        'images/sign/sign07-leylaA.webp',
        'images/sign/sign07-leylaB.webp'
      ],
      captions: [
        'グレーの外壁に映えるよう計算された、手とお花イラストを大きくあしらったウィンドウサインです。',
        '華やかさと存在感を両立させた、サインデザインの設計図です。'
      ]
    },
    {
      id: 8,
      currentIndex: 0,
      images: [
        'images/sign/sign08-kosugiA.webp',
        'images/sign/sign08-kosugiB.webp',
        'images/sign/sign08-kosugiC.webp',
        'images/sign/sign08-kosugiD.webp'
      ],
      captions: [
        '来院時から回復までの流れを、シルエットの連続でストーリー仕立てに見せたウィンドウサインです。',
        '院長の姿もピクトグラムで表現し、専門性を強調しました。',
        '日常で起こりうる痛みの症状を表現したウィンドウサインです。',
        'サイン配置や寸法を細かく落とし込んだ、Illustratorによる設計図です。'
      ]
    },
    {
      id: 9,
      currentIndex: 0,
      images: [
        'images/sign/sign09-kusunokiA.webp',
        'images/sign/sign09-kusunokiB.webp',
        'images/sign/sign09-kusunokiC.webp',
        'images/sign/sign09-kusunokiD.webp'
      ],
      captions: [
        '木のモチーフとダークブラウン×ライトグリーンで、カフェのような佇まいを演出しました。',
        '治療院らしさを払拭し、日常的に足を運びやすい雰囲気を演出した店舗外観のアングルです。',
        '治療院らしさを払拭し、日常的に足を運びやすい雰囲気を演出した店舗外観の別のアングルです。',
        'サイン配置や寸法を細かく落とし込んだ、Illustratorによる設計図です。'
      ]
    },
    {
      id: 10,
      currentIndex: 0,
      images: [
        'images/sign/sign10-ibukinoA.webp',
        'images/sign/sign10-ibukinoB.webp',
        'images/sign/sign10-ibukinoC.webp',
        'images/sign/sign10-ibukinoD.webp'
      ],
      captions: [
        '入口には動物のイラストを大きくあしらい、来院される方に向けたイメージがひと目で伝わるようにデザインしました。',
        'ペットと飼い主さまが安心して訪れられるようイラストとブラウンの配色で表現しました。',
        '側面からも入口と同様に動物のイラストを展開し、情報が伝わるように設計しました。',
        'サイン配置や寸法を細かく落とし込んだ、Illustratorによる設計図です。'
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

  /* 作品9：メイン画像クリックでライトボックスを開く */
  var gallery9 = galleries.find(function (g) { return g.id === 9; });
  var lb9 = createLightbox({ id: 9, gallery: gallery9 });
  var zoomTrigger9 = document.getElementById('zoomTrigger9');
  if (zoomTrigger9 && lb9) {
    zoomTrigger9.addEventListener('click', function () {
      lb9.open(gallery9.currentIndex);
    });
  }

  /* 作品10：メイン画像クリックでライトボックスを開く */
  var gallery10 = galleries.find(function (g) { return g.id === 10; });
  var lb10 = createLightbox({ id: 10, gallery: gallery10 });
  var zoomTrigger10 = document.getElementById('zoomTrigger10');
  if (zoomTrigger10 && lb10) {
    zoomTrigger10.addEventListener('click', function () {
      lb10.open(gallery10.currentIndex);
    });
  }

})();
