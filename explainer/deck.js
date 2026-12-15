/* Deck navigation: keyboard, buttons, click-anywhere, and an autoplay that
   advances on the same rhythm as the exported video (8 seconds per slide). */

(function () {
  const AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  const ar = (n) => String(n).replace(/\d/g, (d) => AR[Number(d)]);

  const deck = document.getElementById('deck');
  const slides = [...document.querySelectorAll('.slide')];
  const stage = document.getElementById('stage');
  const counter = document.getElementById('counter');
  const playBtn = document.getElementById('play');
  let i = 0;
  let timer = null;

  function fit() {
    const s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    deck.style.transform = `translate(-50%, -50%) scale(${s})`;
  }

  function show(n) {
    i = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach((s, k) => s.classList.toggle('is-on', k === i));
    counter.textContent = `${ar(i + 1)} / ${ar(slides.length)}`;
    if (location.hash !== `#s${i + 1}`) history.replaceState(null, '', `#s${i + 1}`);
  }

  function play() {
    if (timer) return stop();
    playBtn.textContent = 'إيقاف العرض';
    show(0);
    timer = setInterval(() => {
      if (i === slides.length - 1) return stop();
      show(i + 1);
    }, 8000);
  }

  function stop() {
    clearInterval(timer);
    timer = null;
    playBtn.textContent = 'تشغيل العرض';
  }

  document.getElementById('next').addEventListener('click', () => { stop(); show(i + 1); });
  document.getElementById('prev').addEventListener('click', () => { stop(); show(i - 1); });
  playBtn.addEventListener('click', play);

  /* Full video in an overlay, plus a direct download of the MP4. */
  const player = document.getElementById('player');
  const film = document.getElementById('film');
  document.getElementById('watch').addEventListener('click', () => {
    stop();
    player.hidden = false;
    document.body.classList.add('playing');
    film.play().catch(() => undefined);
  });
  document.getElementById('closePlayer').addEventListener('click', () => {
    film.pause();
    player.hidden = true;
    document.body.classList.remove('playing');
  });
  player.addEventListener('click', (e) => {
    if (e.target === player) {
      film.pause();
      player.hidden = true;
      document.body.classList.remove('playing');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !player.hidden) {
      film.pause();
      player.hidden = true;
      document.body.classList.remove('playing');
      return;
    }
    if (e.key === 'ArrowLeft' || e.key === 'PageDown' || e.key === ' ') { stop(); show(i + 1); e.preventDefault(); }
    if (e.key === 'ArrowRight' || e.key === 'PageUp') { stop(); show(i - 1); e.preventDefault(); }
    if (e.key === 'Home') show(0);
    if (e.key === 'End') show(slides.length - 1);
  });

  stage.addEventListener('click', (e) => {
    if (e.target.closest('.hud') || !player.hidden) return;
    stop();
    show(i + 1);
  });

  window.addEventListener('resize', fit);

  /* `?export` freezes the deck for frame capture. */
  const params = new URLSearchParams(location.search);
  if (params.has('export')) {
    document.body.classList.add('exporting');
    const n = Number(params.get('slide') ?? '1') - 1;
    slides.forEach((s, k) => s.classList.toggle('is-on', k === n));
  } else {
    const m = /^#s(\d+)$/.exec(location.hash);
    fit();
    show(m ? Number(m[1]) - 1 : 0);
  }
})();
