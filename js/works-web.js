/* ============================================
   works-web.html：複数ギャラリー対応
   ・作品1・2：通常画像切り替え
   ・作品3：通常画像2枚切り替え
   ・作品4：画像1枚のみ
============================================ */
(function () {

  var galleries = [
    {
      id: 1,
      currentIndex: 0,
      images: [
        'images/web/web-siteA-01.webp',
        'images/web/web-siteA-02.webp',
        'images/web/web-siteA-03.webp',
        'images/web/web-siteA-04.webp'
      ],
      captions: [
        'モバイルファーストのデザインを採用することでコンテンツに集中してもらい、効果的に会社情報や求人内容を提供できる設計を目指しました。',
        '多くの情報を表示する必要があり、ユーザーの離脱を防ぐ目的でボタンを押すとモーダルウィンドウが表示されるように導入しました。',
        '多くの情報を表示する必要があり、ユーザーの離脱を防ぐ目的でボタンを押すとモーダルウィンドウが表示されるように導入しました。',
        '多くの情報を表示する必要があり、ユーザーの離脱を防ぐ目的でボタンを押すとモーダルウィンドウが表示されるように導入しました。'
      ]
    },
    {
      id: 2,
      currentIndex: 0,
      images: [
        'images/web/web-siteB-01.webp',
        'images/web/web-siteB-02.webp',
        'images/web/web-siteB-03.webp'
      ],
      captions: [
        '食べるほど、罪なアイス。ファーストビューで世界観を一瞬で伝えるように、インパクトのあるビジュアルを配置しました。',
        'ブランドの世界観を楽しみながら、商品やショップ情報をスムーズに見つけられるように、シンプルで直感的なナビゲーションを採用しました。',
        'ブランドの世界観に合わせた、ロゴデザイン案4点を提案しました。'
      ]
    },
    {
      id: 3,
      currentIndex: 0,
      images: [
        'images/web/web-bannerA-01.webp',
        'images/web/web-bannerA-02.webp'
      ],
      captions: [
        'PC用バナー・1080×500px',
        'SP用バナー・1440×280px'
      ]
    },
    {
      id: 4,
      currentIndex: 0,
      images: [
        'images/web/web-bannerB-01.webp',
        'images/web/web-bannerB-02.webp'
      ],
      captions: [
        'PC用バナー・1080×500px',
        'SP用バナー・1440×280px'
      ]
    },
    {
      id: 5,
      currentIndex: 0,
      images: [
        'images/web/web-bannerC-01.webp'
      ],
      captions: [
        'いちごフラペチーノ・SNS広告バナー'
      ]
    }
  ];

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

    showImage(gallery.currentIndex);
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

  /* ============================================
     作品1
  ============================================ */
  var gallery1 = galleries.find(function (g) { return g.id === 1; });
  var lb1 = createLightbox({ id: 1, gallery: gallery1 });
  var thumbs1 = document.querySelectorAll('[data-gallery="1"].work-gallery__thumb');
  thumbs1.forEach(function (btn, i) {
    btn.addEventListener('click', function () { lb1.open(i); });
  });

  /* ============================================
     作品2：サムネイルクリックでライトボックスを開く
  ============================================ */
  var gallery2 = galleries.find(function (g) { return g.id === 2; });
  var lb2 = createLightbox({ id: 2, gallery: gallery2 });
  var thumbs2 = document.querySelectorAll('[data-gallery="2"].work-gallery__thumb');
  thumbs2.forEach(function (btn, i) {
    btn.addEventListener('click', function () { lb2.open(i); });
  });

  /* ============================================
     作品3：メイン画像クリックでライトボックスを開く
  ============================================ */
  var gallery3 = galleries.find(function (g) { return g.id === 3; });
  var lb3 = createLightbox({ id: 3, gallery: gallery3 });
  var zoomTrigger3 = document.getElementById('zoomTrigger3');
  if (zoomTrigger3 && lb3) {
    zoomTrigger3.addEventListener('click', function () {
      lb3.open(gallery3.currentIndex);
    });
  }

  /* ============================================
     作品4：メイン画像クリックでライトボックスを開く
  ============================================ */
  var gallery4 = galleries.find(function (g) { return g.id === 4; });
  var lb4 = createLightbox({ id: 4, gallery: gallery4 });
  var zoomTrigger4 = document.getElementById('zoomTrigger4');
  if (zoomTrigger4 && lb4) {
    zoomTrigger4.addEventListener('click', function () {
      lb4.open(gallery4.currentIndex);
    });
  }

  /* ============================================
     作品5：メイン画像クリックでライトボックスを開く
  ============================================ */
  var gallery5 = galleries.find(function (g) { return g.id === 5; });
  var lb5 = createLightbox({ id: 5, gallery: gallery5 });
  var zoomTrigger5 = document.getElementById('zoomTrigger5');
  if (zoomTrigger5 && lb5) {
    zoomTrigger5.addEventListener('click', function () {
      lb5.open(0);
    });
  }

})();
