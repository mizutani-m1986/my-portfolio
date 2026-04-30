/* ============================================
   ハンバーガーメニュー
============================================ */
const hamburgerBtn = document.getElementById('hamburgerBtn');
const gnav = document.getElementById('gnav');

if (hamburgerBtn && gnav) {
  hamburgerBtn.addEventListener('click', () => {
    const isOpen = gnav.classList.toggle('is-open');
    hamburgerBtn.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
  });

  const links = document.querySelectorAll('.gnav__item a');
  if (links.length) {
    links.forEach(link => {
      link.addEventListener('click', () => {
        gnav.classList.remove('is-open');
        hamburgerBtn.setAttribute('aria-label', 'メニューを開く');
      });
    });
  }

  gnav.addEventListener('click', (e) => {
    if (e.target === gnav) {
      gnav.classList.remove('is-open');
      hamburgerBtn.setAttribute('aria-label', 'メニューを開く');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      gnav.classList.remove('is-open');
      hamburgerBtn.setAttribute('aria-label', 'メニューを開く');
    }
  });
}

/* ============================================
   FV スライダー（改善版）
============================================ */
(function () {
  const track = document.getElementById('fvTrack');
  const prevBtn = document.getElementById('fvPrev');
  const nextBtn = document.getElementById('fvNext');
  const dotsWrap = document.getElementById('fvDots');
  if (!track || !prevBtn || !nextBtn || !dotsWrap) return;

  const origItems = Array.from(track.querySelectorAll('.fv-slider__item'));
  const total = origItems.length;

  // 複製
  const cloneLast = origItems[total - 1].cloneNode(true);
  const cloneFirst = origItems[0].cloneNode(true);
  track.insertBefore(cloneLast, origItems[0]);
  track.appendChild(cloneFirst);

  // itemsキャッシュ
  let items = [];
  function refreshItems() {
    items = Array.from(track.querySelectorAll('.fv-slider__item'));
  }
  refreshItems();

  // ドット生成
  origItems.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'fv-slider__dot';
    dot.setAttribute('aria-label', `スライド ${i + 1}`);
    dot.addEventListener('click', () => goTo(i + 1));
    dotsWrap.appendChild(dot);
  });

  const dots = () => Array.from(dotsWrap.querySelectorAll('.fv-slider__dot'));

  let currentIndex = 1;
  let isMoving = false;
  let autoTimer = null;

  function getGap() {
    return parseFloat(getComputedStyle(track).gap) || 0;
  }

  function getOffset(idx) {
    const itemW = items[0].offsetWidth;
    const gap = getGap();
    const viewW = document.documentElement.clientWidth;
    const center = (viewW - itemW) / 2;
    return center - idx * (itemW + gap);
  }

  function updateActive(idx) {
    items.forEach((el, i) => el.classList.toggle('is-active', i === idx));
    const dotIdx = ((idx - 1) % total + total) % total;
    dots().forEach((d, i) => d.classList.toggle('is-active', i === dotIdx));
  }

  function setPosition(idx, animate) {
    track.style.transition = animate
      ? 'transform 0.4s cubic-bezier(.23,1,.32,1)'
      : 'none';
    track.style.transform = `translateX(${getOffset(idx)}px)`;
  }

  function moveTo(idx) {
    if (isMoving) return;
    isMoving = true;

    updateActive(idx);
    setPosition(idx, true);

    track.addEventListener('transitionend', function handler(e) {
      if (e.propertyName !== 'transform') return;

      track.removeEventListener('transitionend', handler);

      if (idx === 0) {
        track.style.visibility = 'hidden';
        currentIndex = total;
        updateActive(total);
        setPosition(total, false);
        requestAnimationFrame(() => {
          track.style.visibility = '';
          isMoving = false;
        });
      } else if (idx === total + 1) {
        track.style.visibility = 'hidden';
        currentIndex = 1;
        updateActive(1);
        setPosition(1, false);
        requestAnimationFrame(() => {
          track.style.visibility = '';
          isMoving = false;
        });
      } else {
        currentIndex = idx;
        isMoving = false;
      }
    });
  }

  function goNext() { moveTo(currentIndex + 1); startAuto(); }
  function goPrev() { moveTo(currentIndex - 1); startAuto(); }
  function goTo(idx) { if (!isMoving) { moveTo(idx); startAuto(); } }

  function startAuto() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = setInterval(goNext, 3000);
  }

  prevBtn.addEventListener('click', goPrev);
  nextBtn.addEventListener('click', goNext);

  let touchX = 0;
  let touchY = 0;

  track.addEventListener('touchstart', e => {
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  }, { passive: true });

  track.addEventListener('touchend', e => {
    const dx = touchX - e.changedTouches[0].clientX;
    const dy = touchY - e.changedTouches[0].clientY;

    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      dx > 0 ? goNext() : goPrev();
    }
  });

  function init() {
    setPosition(currentIndex, false);
    updateActive(currentIndex);
    startAuto();
  }

  if (document.readyState === 'complete') {
    init();
  } else {
    window.addEventListener('load', init);
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      setPosition(currentIndex, false);
    }, 150);
  });
})();

/* ============================================
   SCROLL INDICATOR
============================================ */
(function () {
  const indicator = document.querySelector('.scroll-indicator');
  if (!indicator) return;

  const worksSection = document.getElementById('works');
  const footer = document.querySelector('.footer');
  const textPath = indicator.querySelector('textPath');
  const arrowPolygon = indicator.querySelector('.scroll-indicator__arrow polygon');

  let isTopMode = false;

  indicator.addEventListener('click', () => {
    if (isTopMode) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  function setScrollMode() {
    isTopMode = false;
    indicator.classList.remove('is-top');
    if (textPath) {
      textPath.setAttribute('textLength', '238.76');
      textPath.textContent = 'SCROLL・SCROLL・SCROLL・SCROLL・';
    }
    if (arrowPolygon) {
      arrowPolygon.setAttribute('points', '6,8 0,0 12,0');
    }
  }

  function setTopMode() {
    isTopMode = true;
    indicator.classList.add('is-top');
    if (textPath) {
      textPath.setAttribute('textLength', '238.76');
      textPath.textContent = 'TOP・TOP・TOP・TOP・TOP・TOP・';
    }
    if (arrowPolygon) {
      arrowPolygon.setAttribute('points', '6,0 0,8 12,8');
    }
  }

  function onScroll() {
    const windowH = window.innerHeight;
    const footerTop = footer ? footer.getBoundingClientRect().top : Infinity;

    if (footerTop < windowH) {
      // フッターが見えたら → TOPモードで表示
      indicator.classList.remove('is-hidden');
      if (!isTopMode) setTopMode();
    } else {
      // それ以外 → SCROLLモードで常に表示
      indicator.classList.remove('is-hidden');
      if (isTopMode) setScrollMode();
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
