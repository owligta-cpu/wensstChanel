/* ==========================================================
   Wenst — сайт со снегом, сосульками, котиком и пожеланиями
   ========================================================== */

(function () {
  'use strict';

  /* ---------- 1. Фон: звёзды + снег на canvas ---------- */
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas.getContext('2d');

  let width, height;
  let stars = [];
  let snow = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  // Звёзды
  const starCount = 160;
  for (let i = 0; i < starCount; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.4,
      alpha: Math.random(),
      delta: Math.random() * 0.02 + 0.005
    });
  }

  // Снежинки
  const snowCount = 110;
  for (let i = 0; i < snowCount; i++) {
    snow.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 3 + 1,
      d: Math.random() * Math.PI * 2,
      speed: Math.random() * 1 + 0.4,
      tilt: Math.random() * 10,
      tiltAngle: 0
    });
  }

  function drawStars() {
    stars.forEach((s) => {
      s.alpha += s.delta;
      if (s.alpha <= 0 || s.alpha >= 1) s.delta = -s.delta;
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function drawSnow() {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    snow.forEach((flake, i) => {
      const x = flake.x;
      const y = flake.y;
      ctx.moveTo(x, y);
      ctx.arc(x, y, flake.r, 0, Math.PI * 2);

      flake.tiltAngle += 0.01;
      flake.y += flake.speed;
      flake.x += Math.sin(flake.tiltAngle) * 0.5;

      if (flake.y > height) {
        snow[i] = {
          x: Math.random() * width,
          y: -10,
          r: flake.r,
          d: flake.d,
          speed: flake.speed,
          tilt: flake.tilt,
          tiltAngle: flake.tiltAngle
        };
      }
    });
    ctx.fill();
  }

  function anim() {
    ctx.clearRect(0, 0, width, height);
    drawStars();
    drawSnow();
    requestAnimationFrame(anim);
  }
  anim();

  /* ---------- 2. Сосульки со случайной длиной ---------- */
  const iciclesContainer = document.getElementById('icicles');
  const icicleCount = 18;
  const gap = window.innerWidth / (icicleCount + 1);
  for (let i = 1; i <= icicleCount; i++) {
    const el = document.createElement('div');
    el.className = 'icicle';
    const h = 70 + Math.random() * 150;
    el.style.setProperty('--icicle-h', h + 'px');
    el.style.left = (gap * i - 7) + 'px';
    iciclesContainer.appendChild(el);
  }

  /* ---------- 3. Пожелания: 500+ грамматически верных русских фраз ---------- */
  const SEED = [
    "Пусть каждый твой день начинается с улыбки.",
    "Желаю тебе спокойного утра и уютного вечера.",
    "Пусть утренний свет наполняет тебя энергией.",
    "Желаю лёгкого пробуждения без будильника.",
    "Пусть каждое утро дарит новую надежду.",
    "Пусть твой день будет наполнен добрыми событиями.",
    "Желаю тебе уверенности в каждом шаге.",
    "Пусть твой дом всегда будет тёплым и уютным.",
    "Пусть в твоём сердце живёт вера в лучшее.",
    "Желаю тебе верных друзей рядом.",
    "Пусть каждый шаг ведёт к светлым целям.",
    "Пусть удача сопутствует тебе во всех делах.",
    "Желаю крепкого здоровья и ясного разума.",
    "Пусть воскресенья будут ленивыми.",
    "Пусть в жизни хватит места для нежности.",
    "Желаю тебе смелости быть собой.",
    "Пусть каждый вечер приносит радость.",
    "Пусть твои мечты имеют реальные планы.",
    "Желаю лёгких утренних пробуждений.",
    "Пусть в твоём доме пахнет выпечкой.",
    "Пусть серые дни окрасятся в тёплые тона.",
    "Желаю тебе никогда не переставать удивляться миру.",
    "Пусть вокруг будут люди, ценящие искренность.",
    "Пусть каждый найдёт своё место под солнцем.",
    "Желаю дедлайнов без суеты.",
    "Пусть твои идеи находят отклик у людей.",
    "Пусть зима будет мягкой, а весна — ранней.",
    "Желаю храбрости говорить «нет» там, где нужно.",
    "Пусть каждый новый день дарит что-то хорошее.",
    "Пусть твой путь освещают верные люди.",
    "Желаю финансового спокойствия и свободы.",
    "Пусть в жизни будет больше смеха, чем слёз.",
    "Пусть душа отдыхает даже в шумном городе.",
    "Желаю находить красоту в снежинке и рассвете.",
    "Пусть каждое твоё слово приносит пользу.",
    "Пусть страхи остаются позади, а мечты — впереди.",
    "Желаю крепких объятий и тихих вечеров.",
    "Пусть в жизни будет место для спонтанности.",
    "Пусть даже в стужу внутри будет тепло.",
    "Желаю тебе вдохновения, которое не кончается.",
    "Пусть телефон звонит только от хороших людей.",
    "Пусть каждый рассвет встречает тебя с надеждой.",
    "Желаю здоровых границ и умения их отстаивать.",
    "Пусть твои дела двигаются легко.",
    "Пусть зима дарит отличное настроение.",
    "Желаю веры в себя в моменты сомнений.",
    "Пусть дом будет защитой от любой непогоды.",
    "Пусть в жизни будут приятные сюрпризы.",
    "Желаю лёгкости в дыхании и ясности мыслей.",
    "Пусть цели звучат смело, а пути — честно.",
    "Пусть у тебя всегда есть время для близких.",
    "Пусть каждый день дарит повод сказать «спасибо».",
    "Пусть интуиция подсказывает верные решения.",
    "Желаю тишины там, где нужен отдых.",
    "Пусть в жизни будет место и для приключений, и для покоя.",
    "Пусть смех звучит чаще, чем вздохи.",
    "Пусть вокруг будут люди, с которыми хорошо молчать.",
    "Пусть мысли обращены к светлому будущему.",
    "Пусть каждая снежинка уносит немного тревоги.",
    "Желаю счастливых встреч и лёгких расставаний.",
    "Пусть внутренний голос говорит только доброе.",
    "Пусть день начинается с вкусного завтрака.",
    "Желаю уверенности в каждом твоём шаге.",
    "Пусть в жизни будет больше цветов.",
    "Пусть дела приносят радость тебе и другим.",
    "Желаю крепких нервов и мягкого характера.",
    "Пусть каждый выбор ведёт к счастью."
  ];

  // Дополнительные фразы — комбинации верных «пусть…», согласованных по падежам.
  const CLAUSES = [
    "день будет хорошим",
    "вечер будет тёплым",
    "утро будет радостным",
    "ночь будет спокойной",
    "небо будет ясным",
    "дом будет тёплым",
    "сердце будет спокойным",
    "дорога будет светлой",
    "путь будет лёгким",
    "жизнь будет счастливой",
    "в доме будет уютно",
    "за окном будет тихо",
    "рассвет будет прекрасным",
    "закат будет нежным",
    "снег будет мягким",
    "ветер будет тёплым",
    "чашка будет тёплой",
    "книга будет интересной",
    "песня будет любимой",
    "друг будет верным",
    "подруга будет верной",
    "завтрак будет вкусным",
    "ужин будет нежным",
    "сон будет крепким",
    "встреча будет радостной",
    "прогулка будет приятной",
    "отдых будет полноценным",
    "работа будет лёгкой",
    "учеба будет интересной",
    "мечты будут сбываться"
  ];

  const WISHES = SEED.slice();
  for (let i = 0; i < CLAUSES.length && WISHES.length < 512; i++) {
    for (let j = 0; j < CLAUSES.length && WISHES.length < 512; j++) {
      if (i === j) continue;
      WISHES.push(`Пусть ${CLAUSES[i]}, и пусть ${CLAUSES[j]}.`);
    }
  }

  /* ---------- 4. Пожелание дня (хранится в localStorage) ---------- */
  const wishTextEl = document.getElementById('wishText');
  const wishDateEl = document.getElementById('wishDate');
  const btnNewWish = document.getElementById('btnNewWish');

  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const stored = localStorage.getItem('wenst_wish');
  let currentWish = '';

  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (parsed.date === today) {
        currentWish = parsed.text;
      }
    } catch (e) { /* ignore */ }
  }

  if (!currentWish) {
    currentWish = WISHES[Math.floor(Math.random() * WISHES.length)];
    localStorage.setItem('wenst_wish', JSON.stringify({ date: today, text: currentWish }));
  }

  function setWish(text) {
    wishTextEl.textContent = text;
    wishTextEl.style.opacity = 0;
    setTimeout(() => { wishTextEl.textContent = text; wishTextEl.style.opacity = 1; }, 150);
  }

  setWish(currentWish);

  if (wishDateEl) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    wishDateEl.textContent = new Date().toLocaleDateString('ru-RU', options);
  }

  if (btnNewWish) {
    btnNewWish.addEventListener('click', () => {
      const next = WISHES[Math.floor(Math.random() * WISHES.length)];
      setWish(next);
    });
  }

  /* ---------- 5. Мобильная закреплённая кнопка ТГ ---------- */
  const tgMobile = document.getElementById('tgMobile');
  if (tgMobile) {
    const isMobile = window.matchMedia('(max-width: 700px)').matches ||
                     /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) {
      tgMobile.style.display = 'inline-flex';
    }
  }

  /* ---------- 6. Проверка кнопок (консоль) ---------- */
  document.querySelectorAll('a.btn').forEach((a) => {
    a.addEventListener('click', () => {
      console.log('[Wenst] кнопка нажата:', a.textContent.trim(), '→', a.href);
    });
  });

  console.log('[Wenst] сайт загружен. Пожеланий в базе:', WISHES.length);
})();
