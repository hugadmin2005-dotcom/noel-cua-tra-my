/* ==========================================================
 *  CẤU HÌNH NHANH (Chỉnh sửa tại đây trong 1 phút!)
 * ========================================================== */
const CONFIG = {
  recipientName: 'Trà My',
  senderName: 'Anh',
  year: '2026',

  heroGreeting: 'Giáng Sinh An Lành,\nTrà My!',
  heroSubtitle: 'Chạm vào ngôi sao đỉnh cây, những quả châu phát sáng và 3 hộp quà bí mật dưới gốc thông nhé\u00A0✨',

  // Nội dung lá thư trong Hộp quà 1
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

  // Nội dung thẻ cào trong Hộp quà 2
  scratchVoucher: {
    badge: 'VOUCHER GIÁNG SINH ĐẶC BIỆT',
    title: 'Quà Riêng Cho Trà My',
    detail: '1 buổi hẹn hò ăn món Trà My thích + 1 ly cacao nóng + 100 cái ôm không giới hạn',
    code: 'NOEL-TRAMY-2026',
    footer: 'Hạn dùng: Mãi mãi 💛'
  },

  // Bộ ảnh Polaroid trong Hộp quà 3 (thay bằng assets/anh-1.jpg... của hai bạn!)
  polaroids: [
    {
      image: 'assets/polaroid-1.svg',
      caption: 'Dưới bầu trời đầy sao đêm đông',
      date: '24 · 12 · 2026'
    },
    {
      image: 'assets/polaroid-2.svg',
      caption: 'Hai ly cacao nóng sưởi ấm bàn tay',
      date: 'Kỷ niệm mùa đông'
    },
    {
      image: 'assets/polaroid-3.svg',
      caption: 'Cây thông lấp lánh của riêng em',
      date: 'Đêm Giáng Sinh'
    },
    {
      image: 'assets/polaroid-4.svg',
      caption: 'Cùng thả điều ước lên bầu trời',
      date: 'Mãi bên nhau'
    }
  ],

  // Gợi ý nhanh khi thả đèn trời
  wishSuggestions: [
    'Luôn bình an & vui vẻ',
    'Ăn ngon không lo béo',
    'Năm mới thật rực rỡ',
    'Đi du lịch cùng nhau'
  ],

  // Lời nhắn ngẫu nhiên khi chạm vào xe tuần lộc
  santaDropMessages: [
    'Hộp quà từ ông già Noel rơi xuống cho Trà My nè! 🎁',
    'Bắt được xe tuần lộc rồi! Chúc em một đêm kỳ diệu ✨',
    'Mưa trái tim và may mắn đang bay tới em đó 💖'
  ]
};

/* ==========================================================
 *  TIỆN ÍCH CHUNG
 * ========================================================== */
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
  const heroTitle = $('#hero-title');
  const frostGreeting = $('#frost-greeting');
  if (heroTitle) heroTitle.innerHTML = CONFIG.heroGreeting.replace(/\n/g, '<br />');
  if (frostGreeting) frostGreeting.innerHTML = CONFIG.heroGreeting.replace(/\n/g, '<br />');
  if ($('#hero-subtitle')) $('#hero-subtitle').textContent = CONFIG.heroSubtitle;
  if ($('#status-text')) $('#status-text').textContent = `Đêm Giáng Sinh của ${CONFIG.recipientName}`;
  if ($('#footer-recipient')) $('#footer-recipient').textContent = CONFIG.recipientName;
  if ($('#footer-sender')) $('#footer-sender').textContent = CONFIG.senderName;
  if ($('#footer-year')) $('#footer-year').textContent = CONFIG.year;
  if ($('#letter-title')) $('#letter-title').textContent = CONFIG.letterTitle;
  if ($('#prize-badge')) $('#prize-badge').textContent = CONFIG.scratchVoucher.badge;
  if ($('#prize-title')) $('#prize-title').textContent = CONFIG.scratchVoucher.title;
  if ($('#prize-detail')) $('#prize-detail').textContent = CONFIG.scratchVoucher.detail;
  if ($('#prize-code')) $('#prize-code').textContent = CONFIG.scratchVoucher.code;
  if ($('#prize-footer')) $('#prize-footer').textContent = CONFIG.scratchVoucher.footer;
  document.title = `Giáng Sinh An Lành, ${CONFIG.recipientName} 🎄`;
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

    // Giai điệu hộp nhạc "We Wish You a Merry Christmas" (tần số Hz, độ dài beat)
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

  playBell(freq, duration = 0.65, volume = 0.085, type = 'sine') {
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
    chord.forEach((f, idx) => {
      setTimeout(() => this.playBell(f, 0.9, 0.055), idx * 55);
    });
  }

  tick() {
    if (!this.isPlaying) return;
    const [freq, beats] = this.melody[this.step];
    const tempoMs = 460;
    this.playBell(freq, Math.max(0.5, beats * 0.62), 0.075);
    if (this.bass[this.step]) {
      this.playBell(this.bass[this.step], 1.15, 0.04, 'triangle');
    }
    this.step = (this.step + 1) % this.melody.length;
    this.timer = setTimeout(() => this.tick(), beats * tempoMs);
  }

  start() {
    this.autoTried = true;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.isPlaying) return;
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

// Tự động phát ngay sau lần chạm đầu tiên của Trà My
function unlockAudioOnce() {
  if (!musicBox.autoTried) {
    musicBox.start();
  }
  window.removeEventListener('pointerdown', unlockAudioOnce);
  window.removeEventListener('touchstart', unlockAudioOnce);
}
window.addEventListener('pointerdown', unlockAudioOnce, { passive: true });
window.addEventListener('touchstart', unlockAudioOnce, { passive: true });

/* ==========================================================
 *  2. TUYẾT RƠI ĐA LỚP (HTML5 CANVAS + GIÓ VUỐT + NGHIÊNG MÁY)
 * ========================================================== */
(function initSnow() {
  const canvas = $('#snow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let flakes = [];
  let wind = 0;
  let targetWind = 0;
  let lastTouchX = null;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(115, Math.max(60, Math.floor((width * height) / 4800)));
    flakes = Array.from({ length: count }, (_, i) => {
      const layer = i % 3; // 0 xa, 1 giữa, 2 gần
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: layer === 2 ? 3.2 + Math.random() * 2.4 : layer === 1 ? 1.8 + Math.random() * 1.4 : 0.9 + Math.random() * 0.9,
        vy: layer === 2 ? 1.2 + Math.random() * 0.7 : layer === 1 ? 0.65 + Math.random() * 0.45 : 0.3 + Math.random() * 0.25,
        alpha: layer === 2 ? 0.42 + Math.random() * 0.35 : layer === 1 ? 0.55 + Math.random() * 0.3 : 0.35 + Math.random() * 0.3,
        drift: Math.random() * Math.PI * 2,
        layer
      };
    });
  }

  window.addEventListener('resize', resize);
  resize();

  // Gió thổi khi vuốt trái / phải
  window.addEventListener('touchmove', (e) => {
    const x = e.touches[0]?.clientX;
    if (x == null) return;
    if (lastTouchX != null) {
      const dx = x - lastTouchX;
      targetWind = Math.max(-5.5, Math.min(5.5, targetWind + dx * 0.055));
    }
    lastTouchX = x;
  }, { passive: true });
  window.addEventListener('touchend', () => { lastTouchX = null; }, { passive: true });

  // Hỗ trợ cảm biến nghiêng điện thoại (DeviceOrientation)
  if (window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', (e) => {
      if (typeof e.gamma === 'number') {
        targetWind = Math.max(-4.5, Math.min(4.5, e.gamma * 0.08));
      }
    }, { passive: true });
  }

  function loop() {
    ctx.clearRect(0, 0, width, height);
    wind += (targetWind - wind) * 0.05;
    targetWind *= 0.985;

    for (const f of flakes) {
      f.drift += 0.015;
      const sway = Math.sin(f.drift) * (0.25 + f.layer * 0.2);
      f.x += sway + wind * (0.35 + f.layer * 0.38);
      f.y += f.vy;

      if (f.y > height + 8) {
        f.y = -8;
        f.x = Math.random() * width;
      }
      if (f.x > width + 10) f.x = -10;
      if (f.x < -10) f.x = width + 10;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(244, 249, 255, ${f.alpha})`;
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
      spawn(
        x, y,
        Math.cos(ang) * spd,
        Math.sin(ang) * spd - 1.2,
        4 + Math.random() * 4.5,
        colors[Math.floor(Math.random() * colors.length)],
        i % 3 === 0 ? 'heart' : 'star',
        0.7 + Math.random() * 0.6
      );
    }
  }

  function firework(cx, cy) {
    const colors = ['#fff6cc', '#ffd46b', '#ff8da6', '#72f2d6'];
    for (let i = 0; i < 34; i++) {
      const ang = (Math.PI * 2 * i) / 34;
      const spd = 1.8 + Math.random() * 3.8;
      spawn(
        cx, cy,
        Math.cos(ang) * spd,
        Math.sin(ang) * spd,
        3.5 + Math.random() * 3.2,
        colors[i % colors.length],
        'star',
        0.85 + Math.random() * 0.55
      );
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
  window.addEventListener('pointerdown', (e) => {
    trail(e.clientX, e.clientY);
  }, { passive: true });

  function loop() {
    ctx.clearRect(0, 0, width, height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= 0.016;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      if (p.shape === 'heart') {
        drawHeart(p.x, p.y, p.size * 0.9);
      } else {
        drawStar(p.x, p.y, p.size);
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }
  loop();

  return { burst, firework };
})();

/* ==========================================================
 *  4. MÀN HÌNH MỞ ĐẦU — KÍNH PHỦ BĂNG TUYẾT (CANVAS)
 * ========================================================== */
(function initFrostOverlay() {
  const overlay = $('#frost-overlay');
  const canvas = $('#frost-canvas');
  const bar = $('#frost-progress-bar');
  const unlockBtn = $('#unlock-btn');
  if (!overlay || !canvas) return;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let width = 0;
  let height = 0;
  let wiping = false;
  let cleared = false;
  let sampleCounter = 0;

  function drawFrost() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, 'rgba(220, 236, 255, 0.96)');
    grad.addColorStop(0.5, 'rgba(182, 208, 240, 0.94)');
    grad.addColorStop(1, 'rgba(210, 228, 252, 0.96)');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Tinh thể sương băng lấp lánh
    for (let i = 0; i < 420; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const r = 1 + Math.random() * 5;
      ctx.fillStyle = `rgba(255, 255, 255, ${0.18 + Math.random() * 0.45})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 36; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      ctx.beginPath();
      ctx.moveTo(x - 12, y);
      ctx.lineTo(x + 12, y);
      ctx.moveTo(x, y - 12);
      ctx.lineTo(x, y + 12);
      ctx.stroke();
    }
  }

  function clearOverlay() {
    if (cleared) return;
    cleared = true;
    overlay.classList.add('cleared');
    if (bar) bar.style.width = '100%';
    musicBox.start();
    musicBox.playChime([523.25, 659.25, 783.99, 1046.5, 1318.5]);
    fx.firework(window.innerWidth * 0.28, window.innerHeight * 0.28);
    setTimeout(() => fx.firework(window.innerWidth * 0.72, window.innerHeight * 0.24), 220);
    setTimeout(() => fx.firework(window.innerWidth * 0.5, window.innerHeight * 0.42), 450);
    showToast(`Giáng Sinh An Lành, ${CONFIG.recipientName}! ✨`, 3400);
  }

  function checkProgress() {
    if (cleared) return;
    const data = ctx.getImageData(0, 0, width, height).data;
    let transparent = 0;
    let total = 0;
    const step = 4 * 28;
    for (let i = 3; i < data.length; i += step) {
      total++;
      if (data[i] < 100) transparent++;
    }
    const pct = Math.min(100, Math.round((transparent / total) * 100));
    if (bar) bar.style.width = `${Math.min(100, Math.round(pct * 2.2))}%`;
    if (pct >= 38) clearOverlay();
  }

  function wipeAt(x, y) {
    if (cleared) return;
    ctx.globalCompositeOperation = 'destination-out';
    const r = 46;
    const brush = ctx.createRadialGradient(x, y, 8, x, y, r);
    brush.addColorStop(0, 'rgba(0,0,0,1)');
    brush.addColorStop(0.7, 'rgba(0,0,0,0.85)');
    brush.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = brush;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    sampleCounter++;
    if (sampleCounter % 8 === 0) checkProgress();
  }

  drawFrost();
  canvas.addEventListener('pointerdown', (e) => {
    wiping = true;
    wipeAt(e.clientX, e.clientY);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!wiping) return;
    wipeAt(e.clientX, e.clientY);
  });
  window.addEventListener('pointerup', () => {
    if (wiping) checkProgress();
    wiping = false;
  });
  unlockBtn?.addEventListener('click', clearOverlay);
})();

/* ==========================================================
 *  5. CÂY THÔNG NOEL TƯƠNG TÁC (SAO, ĐÈN, 8 QUẢ CHÂU, TỰ TRANG TRÍ)
 * ========================================================== */
(function initChristmasTree() {
  const lightsGroup = $('#tree-lights');
  const ornamentsLayer = $('#ornaments-layer');
  const customLayer = $('#custom-decor-layer');
  const treeStage = $('#tree-stage');
  const starBtn = $('#tree-star');
  const ambientGlow = $('#tree-ambient-glow');
  const themeBadge = $('#theme-badge');

  const themes = [
    {
      name: 'Vàng Champagne',
      colors: ['#ffeaa3', '#f5c45e', '#fff6d6', '#ffb86b'],
      glow: 'radial-gradient(circle at 50% 45%, rgba(255, 218, 120, 0.34), rgba(245, 190, 90, 0.1) 50%, transparent 72%)'
    },
    {
      name: 'Hồng Kẹo Ngọt',
      colors: ['#ff88a4', '#fff0b8', '#ff5477', '#ffd1dc'],
      glow: 'radial-gradient(circle at 50% 45%, rgba(255, 118, 152, 0.32), rgba(255, 200, 140, 0.1) 50%, transparent 72%)'
    },
    {
      name: 'Cực Quang Băng',
      colors: ['#63f2d3', '#a688ff', '#d6f9ff', '#ffe8a3'],
      glow: 'radial-gradient(circle at 50% 45%, rgba(83, 227, 198, 0.32), rgba(159, 121, 255, 0.14) 50%, transparent 72%)'
    },
    {
      name: 'Lễ Hội Hoàng Gia',
      colors: ['#ff4f6a', '#ffe38a', '#5ae8c8', '#ffffff'],
      glow: 'radial-gradient(circle at 50% 45%, rgba(255, 220, 120, 0.32), rgba(224, 58, 86, 0.14) 50%, transparent 72%)'
    }
  ];

  const bulbCoords = [
    [132, 180], [156, 194], [182, 200], [208, 192], [232, 176],
    [106, 270], [136, 286], [168, 294], [200, 292], [232, 280], [258, 263],
    [82, 358], [114, 374], [148, 384], [184, 386], [220, 380], [254, 368], [282, 351]
  ];

  let themeIndex = 0;

  function renderLights() {
    if (!lightsGroup) return;
    const theme = themes[themeIndex];
    lightsGroup.innerHTML = bulbCoords.map(([cx, cy], idx) => {
      const color = theme.colors[idx % theme.colors.length];
      return `
        <g class="tree-bulb" style="transform-origin:${cx}px ${cy}px;--twinkle-dur:${1.4 + (idx % 4) * 0.45}s;--twinkle-delay:${(idx % 5) * 0.25}s">
          <circle cx="${cx}" cy="${cy}" r="9" fill="${color}" opacity="0.28"/>
          <circle cx="${cx}" cy="${cy}" r="4.2" fill="${color}"/>
        </g>
      `;
    }).join('');
    if (ambientGlow) ambientGlow.style.background = theme.glow;
    if (themeBadge) themeBadge.textContent = `Đèn: ${theme.name}`;
  }

  renderLights();

  // Sóng ánh sáng vàng khi chạm ngôi sao đỉnh cây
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
    { x: 46, y: 31, color: '#e63b57', dark: '#7c0f24', glow: 'rgba(230,59,87,0.75)' },
    { x: 58, y: 39, color: '#f7c966', dark: '#a86b15', glow: 'rgba(247,201,102,0.75)' },
    { x: 37, y: 49, color: '#5be3c6', dark: '#136b5b', glow: 'rgba(91,227,198,0.75)' },
    { x: 52, y: 54, color: '#ff8da8', dark: '#9e2648', glow: 'rgba(255,141,168,0.75)' },
    { x: 66, y: 51, color: '#f5d27d', dark: '#9b6414', glow: 'rgba(245,210,125,0.75)' },
    { x: 30, y: 69, color: '#e63b57', dark: '#7c0f24', glow: 'rgba(230,59,87,0.75)' },
    { x: 47, y: 72, color: '#b092ff', dark: '#4d2b9c', glow: 'rgba(176,146,255,0.75)' },
    { x: 69, y: 69, color: '#5be3c6', dark: '#136b5b', glow: 'rgba(91,227,198,0.75)' }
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

  // Tự trang trí cây thông
  let activeIcon = null;
  const decorChips = $$('.decor-chip');
  const decorHint = $('#decor-hint');

  decorChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const icon = chip.dataset.icon;
      if (activeIcon === icon) {
        activeIcon = null;
        chip.classList.remove('active');
        if (decorHint) decorHint.textContent = 'Chọn một biểu tượng rồi chạm lên cây để gắn lên nhé';
      } else {
        activeIcon = icon;
        decorChips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        if (decorHint) decorHint.textContent = `Đang cầm ${icon} — chạm bất kỳ vị trí nào trên cây để gắn!`;
      }
    });
  });

  treeStage?.addEventListener('click', (e) => {
    if (!activeIcon || !customLayer) return;
    if (e.target.closest('.tree-star') || e.target.closest('.ornament') || e.target.closest('.custom-ornament')) return;

    const rect = treeStage.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    if (yPct < 16 || yPct > 84 || xPct < 16 || xPct > 84) {
      showToast('Chạm gần tán cây thông để gắn đồ trang trí nhé!');
      return;
    }

    const el = document.createElement('span');
    el.className = 'custom-ornament';
    el.textContent = activeIcon;
    el.style.left = `${xPct}%`;
    el.style.top = `${yPct}%`;
    el.title = 'Chạm để gỡ';
    el.addEventListener('click', (ev) => {
      ev.stopPropagation();
      el.remove();
    });
    customLayer.appendChild(el);
    fx.burst(e.clientX, e.clientY, 10);
    musicBox.playBell(880, 0.45, 0.06);
  });

  $('#decor-undo')?.addEventListener('click', () => {
    const last = customLayer?.lastElementChild;
    if (last) {
      last.remove();
      showToast('Đã gỡ món trang trí vừa gắn');
    }
  });

  $('#decor-clear')?.addEventListener('click', () => {
    if (customLayer) customLayer.innerHTML = '';
    showToast('Đã dọn sạch đồ trang trí thêm');
  });
})();

/* ==========================================================
 *  6. EASTER EGG: XE TUẦN LỘC ÔNG GIÀ NOEL & MẶT TRĂNG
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
    const msg = CONFIG.santaDropMessages[Math.floor(Math.random() * CONFIG.santaDropMessages.length)];
    showToast(msg, 3200);
  });

  moon?.addEventListener('click', () => {
    const rect = moon.getBoundingClientRect();
    fx.firework(rect.left + rect.width / 2, rect.top + rect.height / 2);
    musicBox.playBell(1046.5, 1.1, 0.06);
    showToast(`Mặt trăng gửi lời chúc ngủ ngon đến ${CONFIG.recipientName} 🌙`);
  });
})();

/* ==========================================================
 *  7. QUẢN LÝ MODAL
 * ========================================================== */
function openModal(modal) {
  if (!modal) return;
  modal.hidden = false;
  document.body.classList.add('modal-open');
}

function closeModal(modal) {
  if (!modal) return;
  modal.hidden = true;
  if ($$('.modal').every((m) => m.hidden)) {
    document.body.classList.remove('modal-open');
  }
}

$$('.modal').forEach((modal) => {
  $$('[data-close]', modal).forEach((btn) => {
    btn.addEventListener('click', () => closeModal(modal));
  });
});

/* ==========================================================
 *  8. 3 HỘP QUÀ 3D DƯỚI GỐC CÂY
 * ========================================================== */
(function initGiftBoxes() {
  const gifts = $$('.gift-box');

  function openGiftContent(type, btn) {
    const rect = btn.getBoundingClientRect();
    fx.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
    musicBox.playChime([523.25, 659.25, 783.99, 1046.5]);

    if (type === 'letter') {
      openLetterModal();
    } else if (type === 'scratch') {
      openScratchModal();
    } else if (type === 'polaroid') {
      openPolaroidModal();
    }
  }

  gifts.forEach((btn) => {
    let swipeStartY = null;

    function triggerProgress(instant = false) {
      const stateEl = $('.gift-state', btn);
      if (btn.classList.contains('opened')) {
        openGiftContent(btn.dataset.gift, btn);
        return;
      }
      let taps = Number(btn.dataset.taps || 0) + (instant ? 2 : 1);
      btn.dataset.taps = String(taps);
      btn.classList.remove('shake');
      void btn.offsetWidth;
      btn.classList.add('shake');
      musicBox.playBell(523.25 + taps * 110, 0.4, 0.07);

      if (taps >= 2) {
        btn.classList.add('opened');
        if (stateEl) stateEl.textContent = 'Đã mở · Xem lại';
        setTimeout(() => openGiftContent(btn.dataset.gift, btn), 260);
      } else {
        if (stateEl) stateEl.textContent = 'Thêm 1 lần nữa!';
      }
    }

    btn.addEventListener('touchstart', (e) => {
      swipeStartY = e.touches[0]?.clientY ?? null;
    }, { passive: true });

    btn.addEventListener('touchend', (e) => {
      if (swipeStartY == null) return;
      const endY = e.changedTouches[0]?.clientY ?? swipeStartY;
      if (swipeStartY - endY > 36) {
        e.preventDefault();
        triggerProgress(true);
      }
      swipeStartY = null;
    });

    btn.addEventListener('click', () => triggerProgress(false));
  });
})();

/* ==========================================================
 *  9. HỘP QUÀ 1: PHONG BÌ 3D & CHỮ GÕ DẦN (TYPEWRITER)
 * ========================================================== */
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
      typewriterTimer = setTimeout(step, fullText[i - 1] === '\n' ? 95 : 22);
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

$('#replay-letter-btn')?.addEventListener('click', startTypewriter);

/* ==========================================================
 *  10. HỘP QUÀ 2: THẺ CÀO ĐIỀU ƯỚC (SCRATCH CARD CANVAS)
 * ========================================================== */
const scratchState = { initialized: false, revealed: false };

function drawScratchFoil() {
  const box = $('#scratch-box');
  const canvas = $('#scratch-canvas');
  const pctEl = $('#scratch-percent');
  if (!box || !canvas) return;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const w = box.clientWidth || 310;
  const h = box.clientHeight || 196;
  canvas.width = w;
  canvas.height = h;
  canvas.classList.remove('revealed');
  scratchState.revealed = false;
  if (pctEl) pctEl.textContent = '0%';

  ctx.globalCompositeOperation = 'source-over';
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#c2cbd8');
  grad.addColorStop(0.28, '#eef3f9');
  grad.addColorStop(0.54, '#9ea9b8');
  grad.addColorStop(0.8, '#e3e9f2');
  grad.addColorStop(1, '#b1bcc9');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Hạt nhũ bạc
  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.65)' : 'rgba(110,124,142,0.35)';
    ctx.fillRect(Math.random() * w, Math.random() * h, 2.2, 2.2);
  }

  ctx.fillStyle = '#334155';
  ctx.font = '600 16px "Be Vietnam Pro", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('✨ Cào lớp nhũ bạc tại đây ✨', w / 2, h / 2 - 4);
  ctx.font = '400 12px "Be Vietnam Pro", sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText('Món quà bí mật đang chờ Trà My', w / 2, h / 2 + 20);
}

function revealScratchCard() {
  if (scratchState.revealed) return;
  scratchState.revealed = true;
  const canvas = $('#scratch-canvas');
  canvas?.classList.add('revealed');
  if ($('#scratch-percent')) $('#scratch-percent').textContent = '100%';
  const rect = $('#scratch-box')?.getBoundingClientRect();
  if (rect) fx.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 28);
  musicBox.playChime([659.25, 783.99, 1046.5, 1318.5]);
  showToast('Chúc mừng Trà My đã mở được Voucher đặc biệt! 🎟️');
}

function initScratchEvents() {
  if (scratchState.initialized) return;
  scratchState.initialized = true;
  const canvas = $('#scratch-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let scratching = false;
  let moves = 0;

  function calcPercent() {
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * 20) {
      total++;
      if (data[i] < 100) clear++;
    }
    const pct = Math.min(100, Math.round((clear / total) * 100));
    if ($('#scratch-percent')) $('#scratch-percent').textContent = `${pct}%`;
    if (pct >= 45) revealScratchCard();
  }

  function scratchAt(clientX, clientY) {
    if (scratchState.revealed) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
    moves++;
    if (moves % 6 === 0) calcPercent();
  }

  canvas.addEventListener('pointerdown', (e) => {
    scratching = true;
    canvas.setPointerCapture?.(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!scratching) return;
    scratchAt(e.clientX, e.clientY);
  });
  window.addEventListener('pointerup', () => {
    if (scratching) calcPercent();
    scratching = false;
  });

  $('#scratch-reset-btn')?.addEventListener('click', drawScratchFoil);
  $('#scratch-reveal-btn')?.addEventListener('click', revealScratchCard);
}

function openScratchModal() {
  openModal($('#scratch-modal'));
  initScratchEvents();
  requestAnimationFrame(drawScratchFoil);
}

/* ==========================================================
 *  11. HỘP QUÀ 3: BỘ ẢNH POLAROID VUỐT TRÁI / PHẢI
 * ========================================================== */
let polaroidIndex = 0;
let polaroidEventsReady = false;

function renderPolaroidDeck() {
  const deck = $('#polaroid-deck');
  const counter = $('#polaroid-counter');
  if (!deck) return;
  const total = CONFIG.polaroids.length;
  deck.innerHTML = '';

  for (let offset = total - 1; offset >= 0; offset--) {
    const idx = (polaroidIndex + offset) % total;
    const item = CONFIG.polaroids[idx];
    const card = document.createElement('div');
    card.className = 'polaroid-card';
    const rot = offset === 0 ? 0 : offset % 2 === 1 ? -4 : 4;
    const scale = 1 - Math.min(offset, 3) * 0.045;
    const ty = Math.min(offset, 3) * 7;
    card.style.zIndex = String(total - offset);
    card.style.transform = `translate3d(0, ${ty}px, 0) scale(${scale}) rotate(${rot}deg)`;
    card.style.opacity = offset > 3 ? '0' : '1';

    card.innerHTML = `
      <div class="polaroid-photo-wrap">
        <img src="${item.image}" alt="${item.caption}" loading="lazy" />
      </div>
      <div class="polaroid-caption">${item.caption}</div>
      <div class="polaroid-date">${item.date}</div>
    `;

    if (offset === 0) attachSwipe(card);
    deck.appendChild(card);
  }

  if (counter) counter.textContent = `${polaroidIndex + 1} / ${total}`;
}

function attachSwipe(card) {
  let startX = 0;
  let dx = 0;
  let dragging = false;

  card.addEventListener('pointerdown', (e) => {
    dragging = true;
    startX = e.clientX;
    dx = 0;
    card.style.transition = 'none';
    card.setPointerCapture?.(e.pointerId);
  });

  card.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    dx = e.clientX - startX;
    card.style.transform = `translate3d(${dx}px, ${Math.abs(dx) * 0.08}px, 0) rotate(${dx * 0.06}deg)`;
  });

  card.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    card.style.transition = 'transform 0.36s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.36s ease';
    if (Math.abs(dx) > 68) {
      const dir = dx > 0 ? 1 : -1;
      card.style.transform = `translate3d(${dir * 340}px, 24px, 0) rotate(${dir * 22}deg)`;
      card.style.opacity = '0';
      musicBox.playBell(659.25, 0.35, 0.05);
      setTimeout(() => {
        polaroidIndex = (polaroidIndex + (dir > 0 ? -1 : 1) + CONFIG.polaroids.length) % CONFIG.polaroids.length;
        renderPolaroidDeck();
      }, 210);
    } else {
      card.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
    }
  });
}

function openPolaroidModal() {
  openModal($('#polaroid-modal'));
  if (!polaroidEventsReady) {
    polaroidEventsReady = true;
    $('#polaroid-prev')?.addEventListener('click', () => {
      polaroidIndex = (polaroidIndex - 1 + CONFIG.polaroids.length) % CONFIG.polaroids.length;
      renderPolaroidDeck();
    });
    $('#polaroid-next')?.addEventListener('click', () => {
      polaroidIndex = (polaroidIndex + 1) % CONFIG.polaroids.length;
      renderPolaroidDeck();
    });
  }
  renderPolaroidDeck();
}

/* ==========================================================
 *  12. THẢ ĐÈN TRỜI MANG ĐIỀU ƯỚC
 * ========================================================== */
(function initSkyLanterns() {
  const form = $('#wish-form');
  const input = $('#wish-input');
  const chipsWrap = $('#wish-chips');
  const sky = $('#lantern-sky');
  const countEl = $('#wish-count');
  let wishCount = 0;

  CONFIG.wishSuggestions.forEach((text) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'wish-chip';
    btn.textContent = text;
    btn.addEventListener('click', () => {
      if (input) {
        input.value = text;
        input.focus();
      }
    });
    chipsWrap?.appendChild(btn);
  });

  function launchLantern(text) {
    if (!sky) return;
    const lantern = document.createElement('div');
    lantern.className = 'sky-lantern';
    const leftPct = 14 + Math.random() * 62;
    lantern.style.left = `${leftPct}%`;
    lantern.style.setProperty('--drift-x', `${(Math.random() - 0.5) * 90}px`);
    lantern.style.setProperty('--lantern-dur', `${12 + Math.random() * 5}s`);

    const body = document.createElement('div');
    body.className = 'lantern-body';
    body.textContent = text;
    const flame = document.createElement('div');
    flame.className = 'lantern-flame';

    lantern.appendChild(body);
    lantern.appendChild(flame);
    sky.appendChild(lantern);
    setTimeout(() => lantern.remove(), 18000);
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const wish = input?.value.trim();
    if (!wish) return;
    launchLantern(wish);
    wishCount++;
    if (countEl) countEl.textContent = String(wishCount);
    if (input) input.value = '';
    fx.firework(window.innerWidth * 0.5, window.innerHeight * 0.62);
    musicBox.playChime([587.33, 739.99, 880, 1174.66]);
    showToast('Điều ước của Trà My đang bay lên bầu trời đầy sao 🏮✨', 3200);
  });
})();

/* Khởi động văn bản từ CONFIG */
applyConfigTexts();
