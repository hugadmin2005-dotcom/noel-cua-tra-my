/* ==========================================================
 *  CẤU HÌNH NHANH (Chỉnh sửa tại đây trong 1 phút!)
 * ========================================================== */
const CONFIG = {
  recipientName: 'Trà My',
  senderName: 'Anh',
  year: '2026',

  heroGreeting: 'Dành tặng em, Trà My!',
  heroSubtitle: 'Nghiêng điện thoại để cây thông lắc lư · Chạm sao & quả châu để nhận bất ngờ\u00A0✨',

  introSubtitle: 'Anh gói một bầu trời đầy tuyết, cây thông lấp lánh và những điều dịu dàng nhất để gửi riêng cho em đêm nay…',

  // Nội dung lá thư tay (món quà duy nhất dưới gốc cây)
  letterTitle: 'Gửi Trà My yêu thương,',
  letterLines: [
    'Giáng Sinh lại về rồi, ngoài kia trời se lạnh nhưng lòng anh lại ấm áp vô cùng vì có em ở bên.',
    'Cảm ơn Trà My vì nụ cười dịu dàng, vì những lần trò chuyện chẳng biết chán và vì đã làm cho những ngày bình thường của anh trở nên thật đặc biệt.',
    'Chúc em mùa Giáng Sinh năm nay thật bình an, luôn rạng rỡ, ngủ ngon mỗi tối và đạt được tất cả những điều em đang ấp ủ.',
    'Dù ngoài kia có bao nhiêu mùa đông đi nữa, anh vẫn muốn được cùng em đón thêm thật nhiều mùa Noel ấm áp như thế này!'
  ],

  // 8 lời chúc / lời khen ngọt ngào ẩn trong 8 quả châu trên cây thông
  ornamentMessages: [
    { badge: 'Quả châu 1 · Nụ cười', text: 'Trà My ơi, nụ cười của em còn ấm áp hơn cả ánh đèn dây Giáng Sinh đêm nay nữa đó!' },
    { badge: 'Quả châu 2 · Bình an', text: 'Chúc em lúc nào cũng bình an, nhẹ nhàng và chẳng bao giờ phải muộn phiền một mình.' },
    { badge: 'Quả châu 3 · Dịu dàng', text: 'Điều anh thích nhất ở Trà My là sự dịu dàng và chân thành trong từng điều nhỏ bé.' },
    { badge: 'Quả châu 4 · Rạng rỡ', text: 'Mùa đông có thể lạnh, nhưng chỉ cần nhìn thấy em là cả bầu trời lại sáng bừng.' },
    { badge: 'Quả châu 5 · Ngọt ngào', text: 'Nếu có một món quà Giáng Sinh quý nhất trên đời, chắc chắn đó là được gặp em.' },
    { badge: 'Quả châu 6 · Mơ ước', text: 'Chúc mọi dự định của Trà My trong năm mới đều nở hoa thật đẹp nhé!' },
    { badge: 'Quả châu 7 · Kỷ niệm', text: 'Cảm ơn em đã ở đây để mỗi ngày của anh đều có thêm lý do để mỉm cười.' },
    { badge: 'Quả châu 8 · Lời hứa', text: 'Đông này lạnh lắm, có gì cứ kể anh nghe — vai anh luôn sẵn sàng cho em tựa.' }
  ],

  // Các câu chúc style Gen Z tự động bay trên đèn trời
  lanternWishes: [
    'Noel không lạnh vì có em slay hết phần thiên hạ ✨',
    'Chúc Trà My mãi xinh, ví dày, deadline nhẹ tênh 💸',
    'Em là ngoại lệ dịu dàng nhất mùa đông 2026 💖',
    'Chúc cục cưng ăn ngon không lo tăng cân nha 🍰',
    'Vibe anh thích nhất 4 mùa vẫn luôn là Trà My 🫶',
    'Noel này ngủ siêu ngon, 0 stress, full hạnh phúc 🌙',
    'Em cứ tỏa sáng đi, việc thương em để anh lo ✨',
    'Chúc em auto gặp chuyện vui, luck max ping 🍀',
    'Lạnh mấy cũng chill vì đã có nhau rồi nè 🎄',
    'Trà My ơi, em xứng đáng với mọi điều xịn nhất 💛'
  ],

  santaDropMessages: [
    'Hộp quà từ ông già Noel rơi xuống cho Trà My nè! 🎁',
    'Bắt được xe tuần lộc rồi! Chúc em một đêm kỳ diệu ✨',
    'Mưa trái tim và may mắn đang bay tới em đó 💖'
  ]
};

const $ = (sel, parent = document) => parent.querySelector(sel);
const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

let toastTimer = null;
function showToast(message, duration = 2600) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), duration);
}

function applyConfigTexts() {
  if ($('#hero-title')) $('#hero-title').textContent = CONFIG.heroGreeting;
  if ($('#hero-subtitle')) $('#hero-subtitle').textContent = CONFIG.heroSubtitle;
  if ($('#intro-sub')) $('#intro-sub').textContent = CONFIG.introSubtitle;
  if ($('#status-text')) $('#status-text').textContent = `Dành tặng em · ${CONFIG.recipientName}`;
  if ($('#footer-recipient')) $('#footer-recipient').textContent = CONFIG.recipientName;
  if ($('#footer-sender')) $('#footer-sender').textContent = CONFIG.senderName;
  if ($('#footer-year')) $('#footer-year').textContent = CONFIG.year;
  if ($('#letter-title')) $('#letter-title').textContent = CONFIG.letterTitle;
  document.title = `Dành tặng em · ${CONFIG.recipientName} 🎄`;
}

/* ==========================================================
 *  1. NHẠC HỘP GIÁNG SINH (WEB AUDIO API)
 * ========================================================== */
class MusicBox {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.step = 0;
    this.btn = $('#music-btn');
    this.autoTried = false;

    this.melody = [
      [392.0, 1], [523.25, 1], [523.25, 0.5], [587.33, 0.5], [523.25, 0.5], [493.88, 0.5],
      [440.0, 1], [440.0, 1], [440.0, 1], [587.33, 1],
      [587.33, 0.5], [659.25, 0.5], [587.33, 0.5], [523.25, 0.5], [493.88, 1], [392.0, 1],
      [392.0, 1], [659.25, 1], [659.25, 0.5], [698.46, 0.5], [659.25, 0.5], [587.33, 0.5],
      [523.25, 1], [440.0, 1], [392.0, 0.5], [392.0, 0.5], [440.0, 1],
      [587.33, 1], [493.88, 1], [523.25, 2]
    ];
    this.bass = {
      0: 196.0, 1: 261.63, 6: 220.0, 9: 293.66, 14: 196.0, 17: 261.63, 22: 220.0, 26: 293.66, 28: 261.63
    };
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playBell(freq, duration = 0.65, volume = 0.08, type = 'sine') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const overGain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.016);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    overGain.gain.setValueAtTime(0.0001, now);
    overGain.gain.exponentialRampToValueAtTime(volume * 0.25, now + 0.01);
    overGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.55);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration * 0.6 + 0.05);
  }

  playChime(chord = [523.25, 659.25, 783.99, 1046.5]) {
    if (!this.ctx && !this.autoTried) return;
    chord.forEach((f, idx) => setTimeout(() => this.playBell(f, 0.9, 0.052), idx * 55));
  }

  tick() {
    if (!this.isPlaying) return;
    const [freq, beats] = this.melody[this.step];
    this.playBell(freq, Math.max(0.5, beats * 0.62), 0.072);
    if (this.bass[this.step]) this.playBell(this.bass[this.step], 1.15, 0.038, 'triangle');
    this.step = (this.step + 1) % this.melody.length;
    this.timer = setTimeout(() => this.tick(), beats * 460);
  }

  start() {
    this.autoTried = true;
    const ctx = this.ensureContext();
    if (!ctx || this.isPlaying) return;
    this.isPlaying = true;
    this.btn?.classList.add('playing');
    this.btn?.setAttribute('aria-pressed', 'true');
    this.tick();
  }

  stop() {
    this.isPlaying = false;
    clearTimeout(this.timer);
    this.btn?.classList.remove('playing');
    this.btn?.setAttribute('aria-pressed', 'false');
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      showToast('Đã tạm tắt nhạc hộp pha lê');
    } else {
      this.start();
      showToast('Đang phát nhạc hộp Giáng Sinh ♪');
    }
  }
}

const musicBox = new MusicBox();
$('#music-btn')?.addEventListener('click', () => musicBox.toggle());

/* ==========================================================
 *  2. TUYẾT RƠI ĐA LỚP + ĐỌNG TUYẾT DẦN DƯỚI CHÂN MÀN HÌNH
 * ========================================================== */
let snowBurstBoost = 0;

(function initSnow() {
  const canvas = $('#snow-canvas');
  const pileBar = $('#snow-pile-bar');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let flakes = [];
  let wind = 0;
  let targetWind = 0;
  let lastTouchX = null;
  let pileHeight = 12;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(130, Math.max(70, Math.floor((width * height) / 4200)));
    flakes = Array.from({ length: count }, (_, i) => {
      const layer = i % 3;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: layer === 2 ? 3.2 + Math.random() * 2.5 : layer === 1 ? 1.9 + Math.random() * 1.4 : 0.9 + Math.random() * 1,
        vy: layer === 2 ? 1.2 + Math.random() * 0.8 : layer === 1 ? 0.65 + Math.random() * 0.45 : 0.3 + Math.random() * 0.25,
        alpha: layer === 2 ? 0.48 + Math.random() * 0.38 : layer === 1 ? 0.6 + Math.random() * 0.3 : 0.38 + Math.random() * 0.3,
        drift: Math.random() * Math.PI * 2,
        layer
      };
    });
  }

  window.addEventListener('resize', resize);
  resize();

  window.addEventListener('touchmove', (e) => {
    const x = e.touches[0]?.clientX;
    if (x == null) return;
    if (lastTouchX != null) {
      targetWind = Math.max(-5.8, Math.min(5.8, targetWind + (x - lastTouchX) * 0.055));
    }
    lastTouchX = x;
  }, { passive: true });
  window.addEventListener('touchend', () => { lastTouchX = null; }, { passive: true });

  // Tuyết nghiêng theo cảm biến điện thoại
  window.addEventListener('deviceorientation', (e) => {
    if (typeof e.gamma === 'number') {
      targetWind = Math.max(-5, Math.min(5, e.gamma * 0.09));
    }
  }, { passive: true });

  // Hiệu ứng tuyết đọng dày dần nhẹ nhàng
  setInterval(() => {
    if (pileHeight < 28 && pileBar) {
      pileHeight += 0.6;
      pileBar.style.height = `${pileHeight}px`;
    }
  }, 1800);

  function loop() {
    ctx.clearRect(0, 0, width, height);
    wind += (targetWind - wind) * 0.05;
    targetWind *= 0.985;
    snowBurstBoost *= 0.96;

    for (const f of flakes) {
      f.drift += 0.016;
      const sway = Math.sin(f.drift) * (0.28 + f.layer * 0.22);
      f.x += sway + wind * (0.35 + f.layer * 0.4);
      f.y += f.vy + snowBurstBoost * (0.6 + f.layer * 0.5);

      if (f.y > height + 8) {
        f.y = -8;
        f.x = Math.random() * width;
      }
      if (f.x > width + 10) f.x = -10;
      if (f.x < -10) f.x = width + 10;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(246, 250, 255, ${f.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ==========================================================
 *  3. VỆT BỤI PHÉP THUẬT (SPARKLES, HEARTS & FIREWORKS)
 * ========================================================== */
const fx = (() => {
  const canvas = $('#sparkle-canvas');
  if (!canvas) return { burst() {}, firework() {} };
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  const particles = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();

  function spawn(x, y, vx, vy, size, color, shape = 'star', life = 0.9) {
    if (particles.length > 260) particles.shift();
    particles.push({ x, y, vx, vy, size, color, shape, life, maxLife: life });
  }

  function trail(x, y) {
    const colors = ['#fff0b8', '#f5c969', '#ff9db3', '#7ff0d7'];
    for (let i = 0; i < 2; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 0.4 + Math.random() * 1.4;
      spawn(
        x + (Math.random() - 0.5) * 8,
        y + (Math.random() - 0.5) * 8,
        Math.cos(ang) * spd,
        Math.sin(ang) * spd - 0.6,
        3.5 + Math.random() * 3.5,
        colors[Math.floor(Math.random() * colors.length)],
        Math.random() > 0.68 ? 'heart' : 'star',
        0.55 + Math.random() * 0.45
      );
    }
  }

  function burst(x, y, count = 20) {
    const colors = ['#fff3c4', '#f7c966', '#ff829f', '#64ebd0'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.35;
      const spd = 1.6 + Math.random() * 4.2;
      spawn(x, y, Math.cos(ang) * spd, Math.sin(ang) * spd - 1.2, 4 + Math.random() * 4.5, colors[Math.floor(Math.random() * colors.length)], i % 3 === 0 ? 'heart' : 'star', 0.7 + Math.random() * 0.6);
    }
  }

  function firework(cx, cy) {
    const colors = ['#fff6cc', '#ffd46b', '#ff8da6', '#72f2d6'];
    for (let i = 0; i < 34; i++) {
      const ang = (Math.PI * 2 * i) / 34;
      const spd = 1.8 + Math.random() * 3.8;
      spawn(cx, cy, Math.cos(ang) * spd, Math.sin(ang) * spd, 3.5 + Math.random() * 3.2, colors[i % colors.length], 'star', 0.85 + Math.random() * 0.55);
    }
  }

  function drawStar(x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      ctx.lineTo(x + Math.cos(a + Math.PI / 4) * (r * 0.32), y + Math.sin(a + Math.PI / 4) * (r * 0.32));
    }
    ctx.closePath();
    ctx.fill();
  }

  function drawHeart(x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.35);
    ctx.bezierCurveTo(x - s, y - s * 0.3, x - s * 0.6, y - s, x, y - s * 0.35);
    ctx.bezierCurveTo(x + s * 0.6, y - s, x + s, y - s * 0.3, x, y + s * 0.35);
    ctx.fill();
  }

  window.addEventListener('pointermove', (e) => {
    if (e.buttons || e.pointerType === 'touch') trail(e.clientX, e.clientY);
  }, { passive: true });
  window.addEventListener('pointerdown', (e) => trail(e.clientX, e.clientY), { passive: true });

  function loop() {
    ctx.clearRect(0, 0, width, height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= 0.016;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      if (p.shape === 'heart') drawHeart(p.x, p.y, p.size * 0.9);
      else drawStar(p.x, p.y, p.size);
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }
  loop();

  return { burst, firework };
})();

/* ==========================================================
 *  4. ĐÈN TRỜI CÂU CHÚC GEN Z TỰ ĐỘNG BAY
 * ========================================================== */
const lanternController = (() => {
  const sky = $('#lantern-sky');
  let wishIdx = 0;

  function launchOne(forcedLeft = null) {
    if (!sky) return;
    const text = CONFIG.lanternWishes[wishIdx % CONFIG.lanternWishes.length];
    wishIdx++;

    const lantern = document.createElement('div');
    lantern.className = 'sky-lantern';
    const leftPct = forcedLeft != null ? forcedLeft : 6 + Math.random() * 68;
    lantern.style.left = `${leftPct}%`;
    lantern.style.setProperty('--drift-x', `${(Math.random() - 0.5) * 90}px`);
    lantern.style.setProperty('--lantern-dur', `${15 + Math.random() * 6}s`);

    const body = document.createElement('div');
    body.className = 'lantern-body';
    body.textContent = text;
    const flame = document.createElement('div');
    flame.className = 'lantern-flame';

    lantern.appendChild(body);
    lantern.appendChild(flame);

    lantern.addEventListener('click', (e) => {
      e.stopPropagation();
      fx.burst(e.clientX, e.clientY, 16);
      musicBox.playBell(880, 0.55, 0.055);
      showToast(text, 2800);
    });

    sky.appendChild(lantern);
    setTimeout(() => lantern.remove(), 22000);
  }

  function launchWave(count = 3) {
    const lanes = [8, 38, 66];
    for (let i = 0; i < count; i++) {
      setTimeout(() => launchOne(lanes[i % lanes.length] + (Math.random() - 0.5) * 8), i * 650);
    }
  }

  // Tự động thả đèn lời chúc đều đặn
  setTimeout(() => launchWave(2), 1200);
  setInterval(() => launchOne(), 4600);

  $('#burst-lanterns-btn')?.addEventListener('click', () => {
    launchWave(3);
    musicBox.playChime([587.33, 739.99, 880, 1174.66]);
    showToast('Đang thả thêm đèn lời chúc siêu cute cho Trà My 🏮✨');
  });

  return { launchWave };
})();

/* ==========================================================
 *  5. HIỆU ỨNG MỞ ĐẦU ("Dành tặng em - Trà My")
 * ========================================================== */
(function initIntro() {
  const overlay = $('#intro-overlay');
  const openBtn = $('#intro-open-btn');
  if (!overlay || !openBtn) return;

  openBtn.addEventListener('click', async () => {
    // Xin quyền cảm biến nghiêng trên iOS 13+ (nếu trình duyệt yêu cầu)
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        await DeviceOrientationEvent.requestPermission();
      } catch (_) {
        // Không sao nếu người dùng từ chối
      }
    }

    overlay.classList.add('opened');
    musicBox.start();
    musicBox.playChime([523.25, 659.25, 783.99, 1046.5, 1318.5]);
    snowBurstBoost = 2.6;
    lanternController.launchWave(3);
    fx.firework(window.innerWidth * 0.28, window.innerHeight * 0.28);
    setTimeout(() => fx.firework(window.innerWidth * 0.72, window.innerHeight * 0.26), 240);
    setTimeout(() => fx.firework(window.innerWidth * 0.5, window.innerHeight * 0.42), 480);
    showToast(`Giáng Sinh An Lành, ${CONFIG.recipientName}! ✨`, 3200);
  });
})();

/* ==========================================================
 *  6. CÂY THÔNG Ở GIỮA MÀN HÌNH: LẮC LƯ THEO NGHIÊNG MÁY & TƯƠNG TÁC
 * ========================================================== */
(function initChristmasTree() {
  const swayAnchor = $('#tree-sway-anchor');
  const lightsGroup = $('#tree-lights');
  const ornamentsLayer = $('#ornaments-layer');
  const starBtn = $('#tree-star');
  const ambientGlow = $('#tree-ambient-glow');
  const themeBadge = $('#theme-badge');

  // Lắc lư cây thông theo cảm biến nghiêng điện thoại (DeviceOrientation)
  let targetTilt = 0;
  let currentTilt = 0;
  let idleTime = 0;

  window.addEventListener('deviceorientation', (e) => {
    if (typeof e.gamma === 'number') {
      targetTilt = Math.max(-10, Math.min(10, e.gamma * 0.28));
    }
  }, { passive: true });

  // Hỗ trợ lắc nhẹ theo con trỏ trên máy tính
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') {
      const ratio = (e.clientX / window.innerWidth) * 2 - 1;
      targetTilt = ratio * 3.8;
    }
  }, { passive: true });

  function animateSway() {
    idleTime += 0.022;
    const gentleBreeze = Math.sin(idleTime) * 1.4;
    currentTilt += (targetTilt - currentTilt) * 0.08;
    if (swayAnchor) {
      swayAnchor.style.transform = `rotate(${(currentTilt + gentleBreeze).toFixed(2)}deg)`;
    }
    requestAnimationFrame(animateSway);
  }
  animateSway();

  // Rung tuyết rơi thêm
  $('#shake-snow-btn')?.addEventListener('click', () => {
    snowBurstBoost = 3.8;
    targetTilt = (Math.random() > 0.5 ? 1 : -1) * 7.5;
    setTimeout(() => { targetTilt = 0; }, 450);
    fx.burst(window.innerWidth * 0.5, window.innerHeight * 0.34, 18);
    musicBox.playBell(987.77, 0.7, 0.055);
    showToast('Tuyết đang rơi phủ trắng cây thông của em ❄');
  });

  // Chủ đề đèn dây
  const themes = [
    {
      name: 'Vàng Champagne',
      colors: ['#ffeaa3', '#f5c45e', '#fff6d6', '#ffb86b'],
      glow: 'radial-gradient(circle at 50% 45%, rgba(255, 218, 120, 0.36), rgba(245, 190, 90, 0.1) 50%, transparent 72%)'
    },
    {
      name: 'Hồng Kẹo Ngọt',
      colors: ['#ff88a4', '#fff0b8', '#ff5477', '#ffd1dc'],
      glow: 'radial-gradient(circle at 50% 45%, rgba(255, 118, 152, 0.34), rgba(255, 200, 140, 0.1) 50%, transparent 72%)'
    },
    {
      name: 'Cực Quang Băng',
      colors: ['#63f2d3', '#a688ff', '#d6f9ff', '#ffe8a3'],
      glow: 'radial-gradient(circle at 50% 45%, rgba(83, 227, 198, 0.34), rgba(159, 121, 255, 0.14) 50%, transparent 72%)'
    },
    {
      name: 'Lễ Hội Hoàng Gia',
      colors: ['#ff4f6a', '#ffe38a', '#5ae8c8', '#ffffff'],
      glow: 'radial-gradient(circle at 50% 45%, rgba(255, 220, 120, 0.34), rgba(224, 58, 86, 0.14) 50%, transparent 72%)'
    }
  ];

  const bulbCoords = [
    [146, 154], [176, 166], [206, 168], [234, 158], [254, 146],
    [120, 232], [152, 248], [186, 256], [220, 254], [254, 242], [284, 224],
    [92, 310], [128, 328], [164, 338], [202, 342], [238, 336], [274, 324], [312, 302],
    [68, 390], [108, 408], [150, 418], [192, 422], [234, 416], [276, 404], [316, 390], [340, 378]
  ];

  let themeIndex = 0;

  function renderLights() {
    if (!lightsGroup) return;
    const theme = themes[themeIndex];
    lightsGroup.innerHTML = bulbCoords.map(([cx, cy], idx) => {
      const color = theme.colors[idx % theme.colors.length];
      return `
        <g class="tree-bulb" style="transform-origin:${cx}px ${cy}px;--twinkle-dur:${1.4 + (idx % 4) * 0.45}s;--twinkle-delay:${(idx % 5) * 0.22}s">
          <circle cx="${cx}" cy="${cy}" r="9.5" fill="${color}" opacity="0.28"/>
          <circle cx="${cx}" cy="${cy}" r="4.2" fill="${color}"/>
        </g>
      `;
    }).join('');
    if (ambientGlow) ambientGlow.style.background = theme.glow;
    if (themeBadge) themeBadge.textContent = `Đèn: ${theme.name}`;
  }

  renderLights();

  starBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    themeIndex = (themeIndex + 1) % themes.length;
    renderLights();
    const rect = starBtn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const ripple = document.createElement('div');
    ripple.className = 'shockwave';
    ripple.style.left = `${cx}px`;
    ripple.style.top = `${cy}px`;
    $('#ripple-layer')?.appendChild(ripple);
    setTimeout(() => ripple.remove(), 1200);

    fx.burst(cx, cy, 24);
    musicBox.playChime([659.25, 783.99, 987.77, 1318.5]);
    showToast(`Đã đổi sang đèn "${themes[themeIndex].name}" ✨`);
  });

  // 8 quả châu treo trên cây
  const ornamentPositions = [
    { x: 46, y: 27, color: '#e63b57', dark: '#7c0f24', glow: 'rgba(230,59,87,0.75)' },
    { x: 58, y: 34, color: '#f7c966', dark: '#a86b15', glow: 'rgba(247,201,102,0.75)' },
    { x: 37, y: 46, color: '#5be3c6', dark: '#136b5b', glow: 'rgba(91,227,198,0.75)' },
    { x: 52, y: 49, color: '#ff8da8', dark: '#9e2648', glow: 'rgba(255,141,168,0.75)' },
    { x: 66, y: 47, color: '#f5d27d', dark: '#9b6414', glow: 'rgba(245,210,125,0.75)' },
    { x: 30, y: 65, color: '#e63b57', dark: '#7c0f24', glow: 'rgba(230,59,87,0.75)' },
    { x: 48, y: 68, color: '#b092ff', dark: '#4d2b9c', glow: 'rgba(176,146,255,0.75)' },
    { x: 70, y: 66, color: '#5be3c6', dark: '#136b5b', glow: 'rgba(91,227,198,0.75)' }
  ];

  ornamentPositions.forEach((pos, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ornament';
    btn.style.left = `${pos.x}%`;
    btn.style.top = `${pos.y}%`;
    btn.style.setProperty('--orn-color', pos.color);
    btn.style.setProperty('--orn-dark', pos.dark);
    btn.style.setProperty('--orn-glow', pos.glow);
    btn.setAttribute('aria-label', `Quả châu ${idx + 1}`);

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      btn.classList.remove('swinging');
      void btn.offsetWidth;
      btn.classList.add('swinging', 'opened');

      const rect = btn.getBoundingClientRect();
      fx.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
      musicBox.playBell(698.46 + idx * 55, 0.85, 0.08);

      const msg = CONFIG.ornamentMessages[idx % CONFIG.ornamentMessages.length];
      $('#ornament-modal-badge').textContent = msg.badge;
      $('#ornament-modal-title').textContent = `Gửi ${CONFIG.recipientName}`;
      $('#ornament-modal-text').textContent = msg.text;
      openModal($('#ornament-modal'));
    });

    ornamentsLayer?.appendChild(btn);
  });
})();

/* ==========================================================
 *  7. EASTER EGG: XE TUẦN LỘC & MẶT TRĂNG
 * ========================================================== */
(function initEasterEggs() {
  const santa = $('#santa-sleigh');
  const moon = $('#moon-btn');
  const dropLayer = $('#drop-layer');

  santa?.addEventListener('click', () => {
    const rect = santa.getBoundingClientRect();
    const startX = Math.max(24, Math.min(window.innerWidth - 24, rect.left + rect.width / 2));
    const startY = rect.top + rect.height / 2;
    const icons = ['🎁', '💖', '🎀', '⭐', '🎄', '💝'];

    for (let i = 0; i < 14; i++) {
      const item = document.createElement('span');
      item.className = 'falling-gift';
      item.textContent = icons[i % icons.length];
      item.style.left = `${startX + (Math.random() - 0.5) * 90}px`;
      item.style.top = `${startY}px`;
      item.style.setProperty('--dx', `${(Math.random() - 0.5) * 140}px`);
      item.style.setProperty('--rot', `${(Math.random() - 0.5) * 420}deg`);
      item.style.setProperty('--dur', `${2.1 + Math.random() * 1.4}s`);
      dropLayer?.appendChild(item);
      setTimeout(() => item.remove(), 3600);
    }

    fx.burst(startX, startY, 22);
    musicBox.playChime([783.99, 987.77, 1174.66, 1567.98]);
    showToast(CONFIG.santaDropMessages[Math.floor(Math.random() * CONFIG.santaDropMessages.length)], 3200);
  });

  moon?.addEventListener('click', () => {
    const rect = moon.getBoundingClientRect();
    fx.firework(rect.left + rect.width / 2, rect.top + rect.height / 2);
    musicBox.playBell(1046.5, 1.1, 0.06);
    showToast(`Mặt trăng gửi lời chúc ngủ ngon đến ${CONFIG.recipientName} 🌙`);
  });
})();

/* ==========================================================
 *  8. MODAL & LÁ THƯ TAY 3D (MÓN QUÀ DUY NHẤT)
 * ========================================================== */
function openModal(modal) {
  if (!modal) return;
  modal.hidden = false;
  document.body.classList.add('modal-open');
}

function closeModal(modal) {
  if (!modal) return;
  modal.hidden = true;
  if ($$('.modal').every((m) => m.hidden)) document.body.classList.remove('modal-open');
}

$$('.modal').forEach((modal) => {
  $$('[data-close]', modal).forEach((btn) => btn.addEventListener('click', () => closeModal(modal)));
});

let typewriterTimer = null;
function startTypewriter() {
  const body = $('#letter-body');
  const sig = $('#letter-signature');
  if (!body || !sig) return;
  clearTimeout(typewriterTimer);
  body.textContent = '';
  sig.textContent = '';
  const fullText = CONFIG.letterLines.join('\n\n');
  let i = 0;

  function step() {
    if (i <= fullText.length) {
      body.textContent = fullText.slice(0, i);
      i++;
      body.scrollTop = body.scrollHeight;
      typewriterTimer = setTimeout(step, fullText[i - 1] === '\n' ? 90 : 22);
    } else {
      sig.textContent = `Yêu thương, ${CONFIG.senderName} ❤`;
    }
  }
  step();
}

function openLetterModal() {
  const modal = $('#letter-modal');
  const env = $('#envelope');
  env?.classList.remove('open');
  openModal(modal);
  setTimeout(() => {
    env?.classList.add('open');
    setTimeout(startTypewriter, 520);
  }, 180);
}

$('#letter-gift-btn')?.addEventListener('click', (e) => {
  const btn = e.currentTarget;
  btn.classList.remove('shake');
  void btn.offsetWidth;
  btn.classList.add('shake', 'opened');
  const hint = $('#gift-state-text');
  if (hint) hint.textContent = 'Đã mở · Chạm để đọc lại 💌';

  const rect = btn.getBoundingClientRect();
  fx.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
  musicBox.playChime([523.25, 659.25, 783.99, 1046.5]);
  setTimeout(openLetterModal, 240);
});

$('#replay-letter-btn')?.addEventListener('click', startTypewriter);

applyConfigTexts();
