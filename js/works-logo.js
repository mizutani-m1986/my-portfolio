/* ============================================
   works-logo.html：ギャラリー＋ライトボックス
   全8項目・メイン画像クリックでライトボックスを開く
   サムネイル4枚・前後ボタンあり
============================================ */
(function () {

  var galleries = [
    {
      id: 1,
      currentIndex: 0,
      images: [
        'images/logo/logo01-ichibaA.webp',
        'images/logo/logo01-ichibaB.webp',
        'images/logo/logo01-ichibaC.webp',
        'images/logo/logo01-ichibaD.webp'
      ],
      captions: [
        '『親しみやすいキャラクターが地域とクリニックを結ぶ架け橋に。』ロゴデザイン・いちば駅前歯科クリニック',
        '外観・看板リニューアル、ウィンドウのデザインを担当させていただきました。',
        '壁面サインのデザインを担当しました。',
        '壁面サインのデザインを担当しました。'
      ]
    },
    {
      id: 2,
      currentIndex: 0,
      images: [
        'images/logo/logo02-suzukiA.webp',
        'images/logo/logo02-suzukiB.webp',
        'images/logo/logo02-suzukiC.webp',
        'images/logo/logo02-suzukiD.webp'
      ],
      captions: [
        '『木が根を張り地面を支えるように、来院された患者さまの歯の健康をもとから支える。』どっしりした木をロゴデザインで表現しました。',
        '外観・看板リニューアルのデザインを担当させていただきました。',
        '外観・看板リニューアルのデザインを担当させていただきました。',
        'ウィンドウのデザインを担当しました。'
      ]
    },
    {
      id: 3,
      currentIndex: 0,
      images: [
        'images/logo/logo03-miuraA.webp',
        'images/logo/logo03-miuraB.webp',
        'images/logo/logo03-miuraC.webp'
      ],
      captions: [
        '治療に対する不安を和らげる親しみのあるロゴデザインです。',
        '外観・看板リニューアルのデザインを担当させていただきました。',
        'ウィンドウのデザインを担当しました。'
      ]
    },
    {
      id: 4,
      currentIndex: 0,
      images: [
        'images/logo/logo04-miyajimaA.webp',
        'images/logo/logo04-miyajimaB.webp',
        'images/logo/logo04-miyajimaC.webp',
        'images/logo/logo04-miyajimaD.webp'
      ],
      captions: [
        '十字と心電図をモチーフにした「M」のイニシャル、地域の患者さまとの永続的なつながりをデザインに落とし込みました。',
        '外観・看板リニューアルのデザインを担当させていただきました。',
        '外観・看板リニューアルのデザインを担当させていただきました。',
        'ウィンドウのデザインを担当しました。'
      ]
    },
    {
      id: 5,
      currentIndex: 0,
      images: [
        'images/logo/logo05-ibukinoA.webp',
        'images/logo/logo05-ibukinoB.webp',
        'images/logo/logo05-ibukinoC.webp',
        'images/logo/logo05-ibukinoD.webp'
      ],
      captions: [
        '「丁寧で動物にやさしい診療」と「人と動物が心地よく暮らせる関係」になるように、院の想いをデザインで表現しました。',
        '外観サインおよびウィンドウのデザインを担当しました。',
        '案内板およびウィンドウのデザインを担当しました。',
        '外観サインのデザインを担当しました。'
      ]
    },
    {
      id: 6,
      currentIndex: 0,
      images: [
        'images/logo/logo06-smartA.webp',
        'images/logo/logo06-smartB.webp',
        'images/logo/logo06-smartC.webp',
        'images/logo/logo06-smartD.webp'
      ],
      captions: [
        'テーブルを囲む家族の団欒をモチーフに、ペンダントライトが照らす温かな暮らしのひとときを表現したロゴです。',
        '外観サインのデザインを担当しました。',
        '外観サインのデザインを担当しました。',
        'ガラステーブルのIJシートのデザインも担当させていただきました。'
      ]
    },
    {
      id: 7,
      currentIndex: 0,
      images: [
        'images/logo/logo07-padmaA.webp',
        'images/logo/logo07-padmaB.webp',
        'images/logo/logo07-padmaC.webp',
        'images/logo/logo07-padmaD.webp'
      ],
      captions: [
        '施術を通して本来の自分らしさを取り戻せるよう、蓮の花をモチーフにしたデザインにしました。',
        '名刺・ショップカード等のデザインも担当させていただきました。',
        '名刺・ショップカード等のデザインも担当させていただきました。',
        '外観サインのデザインを担当しました。'
      ]
    },
    {
      id: 8,
      currentIndex: 0,
      images: [
        'images/logo/logo08-kusunokiA.webp',
        'images/logo/logo08-kusunokiB.webp',
        'images/logo/logo08-kusunokiC.webp',
        'images/logo/logo08-kusunokiD.webp'
      ],
      captions: [
        '陽の光を受けながら伸びていく木は、整骨院様のこれからの姿と院に訪れる方が健康になっていく姿をロゴに込めています。',
        'A4三つ折りパンフレットのデザインも担当させていただきました。',
        'A4三つ折りパンフレットのデザインも担当させていただきました。',
        '外観サインおよびウィンドウのデザインを担当しました。'
      ]
    },
    {
      id: 9,
      currentIndex: 0,
      images: [
        'images/logo/logo09-riverhA.webp',
        'images/logo/logo09-riverhB.webp'
      ],
      captions: [
        '創立者様の苗字の一部をロゴで表現し、シンプルでありながら芯のあるカラーで情熱や信頼感のあるイメージに仕上げています。',
        'DMハガキのデザインを担当させていただきました。'
      ]
    },
    {
      id: 10,
      currentIndex: 0,
      images: [
        'images/logo/logo10-unjourA.webp'
      ],
      captions: [
        'マンションのエントランスサインに使用するロゴをデザインしました。'
      ]
    },
    {
      id: 11,
      currentIndex: 0,
      images: [
        'images/logo/logo11-bikatsuA.webp',
        'images/logo/logo11-bikatsuB.webp',
        'images/logo/logo11-bikatsuC.webp',
        'images/logo/logo11-bikatsuD.webp'
      ],
      captions: [
        '美容鍼を使用した美容と健康を高めたい女性のための『美活LABO+』のBrand Logo Design。',
        'A4三つ折りパンフレットのデザイン担当させていただきました。',
        'A4三つ折りパンフレットのデザインも担当させていただきました。',
        'オリジナルのステッカーも制作させていただきました。'
      ]
    },
    {
      id: 12,
      currentIndex: 0,
      images: [
        'images/logo/logo12-rereA.webp'
      ],
      captions: [
        '花を添えた女性シルエットに、落ち着きとやわらかさを併せ持つブラウン×コーラルピンクで女性らしい上品さを表現したロゴです。'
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

  /* 作品11：メイン画像クリックでライトボックスを開く */
  var gallery11 = galleries.find(function (g) { return g.id === 11; });
  var lb11 = createLightbox({ id: 11, gallery: gallery11 });
  var zoomTrigger11 = document.getElementById('zoomTrigger11');
  if (zoomTrigger11 && lb11) {
    zoomTrigger11.addEventListener('click', function () {
      lb11.open(gallery11.currentIndex);
    });
  }

  /* 作品12：メイン画像クリックでライトボックスを開く */
  var gallery12 = galleries.find(function (g) { return g.id === 12; });
  var lb12 = createLightbox({ id: 12, gallery: gallery12 });
  var zoomTrigger12 = document.getElementById('zoomTrigger12');
  if (zoomTrigger12 && lb12) {
    zoomTrigger12.addEventListener('click', function () {
      lb12.open(gallery12.currentIndex);
    });
  }

})();
