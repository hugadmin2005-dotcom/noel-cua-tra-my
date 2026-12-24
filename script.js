/* ==========================================================
 *  CẤU HÌNH NHANH (Chỉnh sửa tại đây trong 1 phút!)
 * ========================================================== */
const CONFIG = {
  recipientName: 'Trà My',
  senderName: 'Anh',
  year: '2026',

  heroGreeting: 'Dành tặng em, Trà My!',
  heroSubtitle: 'Nghiêng điện thoại để cây thông lắc lư & tuyết bay theo gió · Chạm sao & quả châu nhé\u00A0✨',

  introSubtitle: 'Anh gói một bầu trời đầy tuyết, cây thông lấp lánh và những điều dịu dàng nhất để gửi riêng cho em đêm nay…',

  letterTitle: 'Gửi Trà My yêu thương,',
  letterLines: [
    'Giáng Sinh lại về rồi, ngoài kia trời se lạnh nhưng lòng anh lại ấm áp vô cùng vì có em ở bên.',
    'Cảm ơn Trà My vì nụ cười dịu dàng, vì những lần trò chuyện chẳng biết chán và vì đã làm cho những ngày bình thường của anh trở nên thật đặc biệt.',
    'Chúc em mùa Giáng Sinh năm nay thật bình an, luôn rạng rỡ, ngủ ngon mỗi tối và đạt được tất cả những điều em đang ấp ủ.',
    'Dù ngoài kia có bao nhiêu mùa đông đi nữa, anh vẫn muốn được cùng em đón thêm thật nhiều mùa Noel ấm áp như thế này!'
  ],

  ornamentMessages: [
    { badge: 'Quả châu 1 · Nụ cười', text: 'Trà My ơi, nụ cười của em còn ấm áp hơn cả ánh đèn dây Giáng Sinh đêm nay nữa đó!' },
    { badge: 'Quả châu 2 · Bình an', text: 'Chúc em lúc nào cũng bình an, nhẹ nhàng và chẳng bao giờ phải muộn phiền một mình.' },
    { badge: 'Quả châu 3 · Dịu dàng', text: 'Điều anh thích nhất ở em là việc em để ý những thứ nhỏ nhặt của anh và quan tâm anh.' },
    { badge: 'Quả châu 4 · Rạng rỡ', text: 'Mùa đông có thể lạnh, nhưng chỉ cần nhìn thấy em là cả bầu trời lại sáng bừng.' },
    { badge: 'Quả châu 5 · Ngọt ngào', text: 'Nếu có một món quà Giáng Sinh quý nhất trên đời, chắc chắn đó là được gặp em.' },
    { badge: 'Quả châu 6 · Mơ ước', text: 'Chúc mọi dự định của em trong năm mới đều nở hoa thật đẹp nhé!' },
    { badge: 'Quả châu 7 · Kỷ niệm', text: 'Cảm ơn em đã ở đây để mỗi ngày của anh đều có thêm lý do để mỉm cười.' },
    { badge: 'Quả châu 8 · Lời hứa', text: 'Đông này lạnh lắm, có gì cứ kể anh nghe — vai anh luôn sẵn sàng cho em tựa.' }
  ],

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
  ],

  kittyMessages: {
    left: [
      'Meow~ Kitty chúc Trà My Giáng Sinh ngọt ngào nhất quả đất 🎀',
      'Bé Kitty tặng em một ngôi sao may mắn nè ⭐💖',
      'Trà My hôm nay xinh như công chúa luôn đó 🎀✨'
    ],
    right: [
      'Kitty pha cacao nóng giữ ấm cho Trà My nè ☕💗',
      'Trời lạnh nhớ mặc ấm nhé cục cưng ơi 🧣💖',
      'Ôm bé Kitty một cái cho ấm lòng nào 🎀'
    ],
    peek: [
      'Meow~ Mở lá thư tay bên dưới đi nè Trà My ơi 💌🎀',
      'Anh viết nhiều điều dễ thương trong thư lắm đó 💖'
    ]
  }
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
 *  2. CÂY THÔNG NOEL SIÊU CHI TIẾT (6 TẦNG LÁ KIM + QUẢ THÔNG + ĐÈN)
 * ========================================================== */
// Định nghĩa 6 tầng tán thông (dùng chung cho SVG lá kim và vật lý đọng tuyết trên cành!)
const TREE_TIERS = [
  { yTop: 62,  yBase: 146, halfW: 54,  boughs: 5, dark: '#0c3b2f', mid: '#186652', light: '#2b9479' },
  { yTop: 112, yBase: 206, halfW: 84,  boughs: 6, dark: '#0a362b', mid: '#165e4b', light: '#25876e' },
  { yTop: 168, yBase: 270, halfW: 116, boughs: 7, dark: '#093227', mid: '#145846', light: '#217d65' },
  { yTop: 228, yBase: 336, halfW: 146, boughs: 8, dark: '#082d23', mid: '#12503f', light: '#1d735c' },
  { yTop: 292, yBase: 404, halfW: 174, boughs: 9, dark: '#07271f', mid: '#0f4738', light: '#196853' },
  { yTop: 356, yBase: 462, halfW: 196, boughs: 10, dark: '#06221a', mid: '#0c3e31', light: '#155c49' }
];

const treeEngine = (() => {
  const foliageG = $('#tree-foliage');
  const garlandsG = $('#tree-garlands');
  const pineconesG = $('#tree-pinecones');
  const lightsG = $('#tree-lights');
  const ornamentsLayer = $('#ornaments-layer');
  const swayAnchor = $('#tree-sway-anchor');
  const starBtn = $('#tree-star');
  const ambientGlow = $('#tree-ambient-glow');
  const themeBadge = $('#theme-badge');

  // Vẽ 1 chùm cành lá kim có răng cưa tự nhiên (pine frond cluster)
  function buildFrondPath(cx, cy, tipX, tipY, spread) {
    const dx = tipX - cx;
    const dy = tipY - cy;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;

    const ptsLeft = [];
    const ptsRight = [];
    const segs = 5;
    for (let i = 1; i <= segs; i++) {
      const t = i / (segs + 1);
      const bx = cx + dx * t;
      const by = cy + dy * t;
      const w = spread * Math.sin(t * Math.PI) * (1 - t * 0.25);
      // Răng cưa lá kim nhọn ra ngoài
      const jutX = bx + nx * w + dx * 0.06;
      const jutY = by + ny * w + dy * 0.06;
      const inX = bx + nx * (w * 0.42);
      const inY = by + ny * (w * 0.42);
      ptsLeft.push(`${jutX.toFixed(1)},${jutY.toFixed(1)}`, `${inX.toFixed(1)},${inY.toFixed(1)}`);

      const jutRX = bx - nx * w + dx * 0.06;
      const jutRY = by - ny * w + dy * 0.06;
      const inRX = bx - nx * (w * 0.42);
      const inRY = by - ny * (w * 0.42);
      ptsRight.unshift(`${inRX.toFixed(1)},${inRY.toFixed(1)}`, `${jutRX.toFixed(1)},${jutRY.toFixed(1)}`);
    }
    return `M${cx.toFixed(1)},${cy.toFixed(1)} L${ptsLeft.join(' L')} L${tipX.toFixed(1)},${tipY.toFixed(1)} L${ptsRight.join(' L')} Z`;
  }

  // Tạo toàn bộ 6 tầng tán thông chi tiết từ dưới lên trên
  function buildBotanicalTree() {
    if (!foliageG) return;
    let html = '';

    for (let tIdx = TREE_TIERS.length - 1; tIdx >= 0; tIdx--) {
      const tier = TREE_TIERS[tIdx];
      const cx = 210;
      const shadowY = tier.yBase + 10;

      // Bóng đổ mềm dưới mỗi tầng tán tạo chiều sâu 3D
      html += `<path d="M${cx},${tier.yTop + 14} Q${cx - tier.halfW * 0.6},${tier.yBase} ${cx - tier.halfW * 0.92},${shadowY} Q${cx},${shadowY + 14} ${cx + tier.halfW * 0.92},${shadowY} Q${cx + tier.halfW * 0.6},${tier.yBase} ${cx},${tier.yTop + 14} Z" fill="#031410" opacity="0.58"/>`;

      // Lớp lá nền tối (back fronds)
      const count = tier.boughs;
      for (let i = 0; i < count; i++) {
        const u = count === 1 ? 0 : (i / (count - 1)) * 2 - 1; // -1..1
        const droop = Math.abs(u) * 14 + (1 - Math.abs(u)) * 18;
        const tipX = cx + u * tier.halfW * 1.02;
        const tipY = tier.yBase + droop * 0.42 - Math.abs(u) * 6;
        const rootX = cx + u * tier.halfW * 0.24;
        const rootY = tier.yTop + 12 + Math.abs(u) * 16;
        html += `<path d="${buildFrondPath(rootX, rootY, tipX, tipY, 17 + tIdx * 1.6)}" fill="${tier.dark}"/>`;
      }

      // Lớp lá giữa (mid rich pine fronds)
      for (let i = 0; i < count; i++) {
        const u = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
        const tipX = cx + u * tier.halfW * 0.96;
        const tipY = tier.yBase + (1 - Math.abs(u) * 0.6) * 8 - 4;
        const rootX = cx + u * tier.halfW * 0.16;
        const rootY = tier.yTop + 4 + Math.abs(u) * 10;
        html += `<path d="${buildFrondPath(rootX, rootY, tipX, tipY, 15 + tIdx * 1.4)}" fill="${tier.mid}"/>`;
      }

      // Lớp lá highlight đầu cành (front sunlit/moonlit needle clusters)
      const hiCount = Math.max(3, count - 1);
      for (let i = 0; i < hiCount; i++) {
        const u = (i / (hiCount - 1)) * 2 - 1;
        const tipX = cx + u * tier.halfW * 0.84;
        const tipY = tier.yBase - 8 + (1 - Math.abs(u)) * 10;
        const rootX = cx + u * tier.halfW * 0.12;
        const rootY = tier.yTop + 2 + Math.abs(u) * 6;
        html += `<path d="${buildFrondPath(rootX, rootY, tipX, tipY, 11.5 + tIdx * 1.1)}" fill="${tier.light}" opacity="0.88"/>`;
      }

      // Chi tiết kim thông mảnh sáng sương ở rìa tán
      for (let i = 0; i < count + 2; i++) {
        const u = (i / (count + 1)) * 2 - 1;
        const x1 = cx + u * tier.halfW * 0.9;
        const y1 = tier.yBase - 4 + (1 - Math.abs(u)) * 6;
        const x2 = x1 + u * 8;
        const y2 = y1 + 6;
        html += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#84d9c0" stroke-width="1.1" stroke-linecap="round" opacity="0.34"/>`;
      }
    }

    foliageG.innerHTML = html;

    // Dây kim tuyến ngọc trai vàng champagne rủ tự nhiên (catenary curves)
    if (garlandsG) {
      const drapes = [
        [156, 140, 212, 174, 266, 134],
        [124, 206, 210, 250, 298, 198],
        [96, 272, 212, 326, 328, 264],
        [68, 340, 210, 400, 354, 330],
        [44, 412, 210, 466, 376, 402]
      ];
      let gHtml = '';
      drapes.forEach(([x1, y1, cx, cy, x2, y2]) => {
        // Sợi dây vàng chính
        gHtml += `<path d="M${x1},${y1} Q${cx},${cy} ${x2},${y2}" stroke="url(#goldRibbon)" stroke-width="3.2" fill="none" stroke-linecap="round" opacity="0.88"/>`;
        // Chuỗi hạt ngọc trai vàng rủ dọc đường cong
        const beads = 15;
        for (let b = 0; b <= beads; b++) {
          const t = b / beads;
          const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2;
          const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2 + 4.5;
          gHtml += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${b % 2 === 0 ? 2.1 : 1.3}" fill="#fff1c2" opacity="0.82"/>`;
        }
      });
      garlandsG.innerHTML = gHtml;
    }

    // Quả thông nhỏ & chùm quả berry đỏ nhung ẩn giữa tán lá
    if (pineconesG) {
      const cones = [
        [176, 178, -14], [248, 224, 16], [142, 286, -18],
        [278, 312, 14], [116, 386, -12], [298, 396, 15], [212, 434, 4]
      ];
      const berries = [
        [228, 148], [164, 232], [262, 266], [182, 346], [244, 368], [156, 428], [274, 432]
      ];
      let pHtml = '';
      cones.forEach(([x, y, rot]) => {
        pHtml += `
          <g transform="translate(${x},${y}) rotate(${rot})">
            <ellipse cx="0" cy="0" rx="6.5" ry="9.5" fill="#5e3420"/>
            <path d="M-5,-4 Q0,-1 5,-4 M-6,0 Q0,3 6,0 M-5,4 Q0,7 5,4" stroke="#996141" stroke-width="1.3" fill="none"/>
            <ellipse cx="-2" cy="-5" rx="3" ry="1.8" fill="#eef6ff" opacity="0.72"/>
          </g>`;
      });
      berries.forEach(([x, y]) => {
        pHtml += `
          <g transform="translate(${x},${y})">
            <circle cx="-3" cy="2" r="3.4" fill="#d42642"/>
            <circle cx="3" cy="2" r="3.4" fill="#b81b35"/>
            <circle cx="0" cy="-2.5" r="3.6" fill="#ec3d59"/>
            <circle cx="-1" cy="-3.5" r="1" fill="#ffd9e0" opacity="0.85"/>
          </g>`;
      });
      pineconesG.innerHTML = pHtml;
    }
  }

  buildBotanicalTree();

  // 4 bảng màu đèn dây (36 bóng phát sáng có hào quang)
  const themes = [
    {
      name: 'Vàng Champagne',
      colors: ['#fff2ba', '#f7c85c', '#fffbe6', '#ffb766'],
      glow: 'radial-gradient(circle at 50% 48%, rgba(255, 220, 128, 0.36), rgba(245, 190, 90, 0.1) 50%, transparent 72%)'
    },
    {
      name: 'Hồng Kẹo Ngọt',
      colors: ['#ff88a4', '#fff0b8', '#ff4f78', '#ffd1dc'],
      glow: 'radial-gradient(circle at 50% 48%, rgba(255, 118, 152, 0.34), rgba(255, 200, 140, 0.1) 50%, transparent 72%)'
    },
    {
      name: 'Cực Quang Băng',
      colors: ['#63f2d3', '#a688ff', '#d6f9ff', '#ffe8a3'],
      glow: 'radial-gradient(circle at 50% 48%, rgba(83, 227, 198, 0.34), rgba(159, 121, 255, 0.14) 50%, transparent 72%)'
    },
    {
      name: 'Lễ Hội Hoàng Gia',
      colors: ['#ff4f6a', '#ffe38a', '#5ae8c8', '#ffffff'],
      glow: 'radial-gradient(circle at 50% 48%, rgba(255, 220, 120, 0.34), rgba(224, 58, 86, 0.14) 50%, transparent 72%)'
    }
  ];

  const bulbCoords = [
    [164, 144], [190, 156], [218, 158], [244, 148], [262, 138],
    [134, 210], [164, 226], [196, 236], [228, 234], [260, 222], [290, 204],
    [106, 276], [140, 294], [176, 306], [212, 310], [248, 304], [284, 292], [318, 270],
    [78, 346], [116, 366], [154, 378], [192, 384], [230, 382], [268, 374], [306, 358], [344, 336],
    [54, 416], [94, 434], [134, 444], [174, 450], [214, 452], [254, 448], [294, 438], [334, 424], [368, 408]
  ];

  let themeIndex = 0;

  function renderLights() {
    if (!lightsG) return;
    const theme = themes[themeIndex];
    lightsG.innerHTML = bulbCoords.map(([cx, cy], idx) => {
      const color = theme.colors[idx % theme.colors.length];
      return `
        <g class="tree-bulb" style="transform-origin:${cx}px ${cy}px;--twinkle-dur:${1.2 + (idx % 5) * 0.42}s;--twinkle-delay:${(idx % 6) * 0.2}s">
          <circle cx="${cx}" cy="${cy}" r="11" fill="${color}" opacity="0.22"/>
          <circle cx="${cx}" cy="${cy}" r="5.5" fill="${color}" opacity="0.45"/>
          <circle cx="${cx}" cy="${cy}" r="3.1" fill="#ffffff"/>
          <circle cx="${cx}" cy="${cy}" r="2.2" fill="${color}"/>
        </g>`;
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

  // 8 quả châu thủy tinh bóng loáng
  const ornamentPositions = [
    { x: 44, y: 26, color: '#e63b57', dark: '#7c0f24', glow: 'rgba(230,59,87,0.75)' },
    { x: 58, y: 33, color: '#f7c966', dark: '#a86b15', glow: 'rgba(247,201,102,0.75)' },
    { x: 35, y: 45, color: '#5be3c6', dark: '#136b5b', glow: 'rgba(91,227,198,0.75)' },
    { x: 51, y: 49, color: '#ff8da8', dark: '#9e2648', glow: 'rgba(255,141,168,0.75)' },
    { x: 67, y: 47, color: '#f5d27d', dark: '#9b6414', glow: 'rgba(245,210,125,0.75)' },
    { x: 28, y: 65, color: '#e63b57', dark: '#7c0f24', glow: 'rgba(230,59,87,0.75)' },
    { x: 47, y: 69, color: '#b092ff', dark: '#4d2b9c', glow: 'rgba(176,146,255,0.75)' },
    { x: 71, y: 66, color: '#5be3c6', dark: '#136b5b', glow: 'rgba(91,227,198,0.75)' }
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

  // Lắc lư cây thông bằng bộ dao động lò xo tắt dần vật lý (Spring-Damper Oscillator)
  let theta = 0;
  let omega = 0;
  let targetTilt = 0;
  let lastGamma = null;
  let breezeTime = 0;

  window.addEventListener('deviceorientation', (e) => {
    if (typeof e.gamma === 'number') {
      const clamped = Math.max(-11, Math.min(11, e.gamma * 0.28));
      // Nếu nghiêng máy nhanh đột ngột -> rụng tuyết nhẹ từ cành cây!
      if (lastGamma !== null && Math.abs(e.gamma - lastGamma) > 16) {
        snowPhysics?.shedFromTree(18);
      }
      lastGamma = e.gamma;
      targetTilt = clamped;
    }
  }, { passive: true });

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') {
      const ratio = (e.clientX / window.innerWidth) * 2 - 1;
      targetTilt = ratio * 3.6;
    }
  }, { passive: true });

  function stepSway() {
    breezeTime += 0.018;
    const windBreeze = Math.sin(breezeTime) * 1.15 + Math.sin(breezeTime * 2.3) * 0.45;
    const goal = targetTilt + windBreeze;
    // F = -k(theta - goal) - c * omega
    const accel = (goal - theta) * 0.055 - omega * 0.14;
    omega += accel;
    theta += omega;

    if (swayAnchor) {
      swayAnchor.style.transform = `rotate(${theta.toFixed(2)}deg)`;
    }
    requestAnimationFrame(stepSway);
  }
  stepSway();

  function impulse(strength = 1.9) {
    omega += strength;
  }

  return { impulse };
})();

/* ==========================================================
 *  3. HỆ THỐNG TUYẾT VẬT LÝ & ĐỌNG TUYẾT THẬT (CÀNH CÂY + MẶT ĐẤT)
 * ========================================================== */
const snowPhysics = (() => {
  const snowCanvas = $('#snow-canvas');
  const groundCanvas = $('#snow-ground-canvas');
  const treeSnowCanvas = $('#tree-snow-canvas');
  const treeStage = $('#tree-stage');
  if (!snowCanvas || !groundCanvas || !treeSnowCanvas) return null;

  const sCtx = snowCanvas.getContext('2d');
  const gCtx = groundCanvas.getContext('2d');
  const tCtx = treeSnowCanvas.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = 1;

  // Heightmap đọng tuyết mặt đất (độ phân giải 3px/cột để siêu mượt 60fps)
  const COL_W = 3;
  let cols = 0;
  let groundHeights = new Float32Array(0);
  let backHillHeights = new Float32Array(0);
  let groundDirty = true;
  let groundSparkles = [];

  // Đọng tuyết thực trên từng tầng cành thông (mỗi tầng có mảng độ dày tuyết riêng!)
  const TREE_W = 420;
  const TREE_H = 530;
  const BRANCH_SEGS = 28;
  const branchSnow = TREE_TIERS.map((tier, idx) => {
    const arr = new Float32Array(BRANCH_SEGS);
    for (let i = 0; i < BRANCH_SEGS; i++) {
      const u = i / (BRANCH_SEGS - 1);
      // Phân bố tuyết tự nhiên ban đầu (mỏng ở giữa đỉnh, dày mềm hơn ở đầu nhánh)
      const edgeBias = 0.55 + 0.45 * Math.sin(u * Math.PI);
      const naturalNoise = 0.72 + 0.28 * Math.sin(i * 1.9 + idx * 2.1);
      arr[i] = (4.2 + idx * 0.75) * edgeBias * naturalNoise;
    }
    return arr;
  });
  let treeSnowDirty = true;

  // Hạt tuyết rơi vật lý (đa lớp chiều sâu, quay, chao lượn, chịu gió & trọng lực)
  const flakes = [];
  const shedParticles = []; // Tuyết rơi rụng từ cành thông khi rung/nghiêng

  let windX = 0.15;
  let targetWindX = 0.15;
  let gravityBoost = 0;
  let lastTouchX = null;
  let simTime = 0;

  function makeFlake(randomY = false) {
    const z = 0.28 + Math.random() * 0.72; // 0.28 xa -> 1.0 gần
    const r = z > 0.88 ? 4.4 + Math.random() * 2.4 : z > 0.55 ? 2.1 + Math.random() * 2.1 : 0.9 + Math.random() * 1.1;
    const type = z > 0.9 ? 'bokeh' : z > 0.62 && Math.random() > 0.42 ? 'crystal' : 'soft';
    return {
      x: Math.random() * (width || 390),
      y: randomY ? Math.random() * (height || 844) : -12 - Math.random() * 40,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (0.45 + z * 1.35) * (0.85 + Math.random() * 0.35),
      r,
      z,
      mass: 0.4 + z * 0.9,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.035,
      wobblePhase: Math.random() * Math.PI * 2,
      wobbleFreq: 0.015 + Math.random() * 0.025,
      wobbleAmp: 0.25 + (1 - z * 0.4) * 0.65,
      alpha: type === 'bokeh' ? 0.22 + Math.random() * 0.18 : 0.45 + z * 0.48,
      type
    };
  }

  function initHeightmap() {
    cols = Math.ceil(width / COL_W) + 2;
    groundHeights = new Float32Array(cols);
    backHillHeights = new Float32Array(cols);
    for (let i = 0; i < cols; i++) {
      const u = i / Math.max(1, cols - 1);
      // Đụn tuyết tự nhiên nhấp nhô 2 bên, thấp nhẹ ở giữa để lộ hộp quà
      backHillHeights[i] = 44 + Math.sin(u * Math.PI * 2.3 + 0.5) * 18 + Math.cos(u * Math.PI * 4.5) * 7;
      groundHeights[i] = 28 + Math.sin(u * Math.PI * 2 + 1.1) * 10 + Math.cos(u * Math.PI * 3.4) * 5;
    }
    groundSparkles = Array.from({ length: 34 }, () => ({
      u: Math.random(),
      offsetY: 3 + Math.random() * 14,
      phase: Math.random() * Math.PI * 2,
      speed: 0.04 + Math.random() * 0.05
    }));
    groundDirty = true;
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;

    snowCanvas.width = Math.floor(width * dpr);
    snowCanvas.height = Math.floor(height * dpr);
    sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    groundCanvas.width = Math.floor(width * dpr);
    groundCanvas.height = Math.floor(height * dpr);
    gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    treeSnowCanvas.width = Math.floor(TREE_W * dpr);
    treeSnowCanvas.height = Math.floor(TREE_H * dpr);
    tCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    initHeightmap();
    treeSnowDirty = true;

    const targetCount = Math.min(180, Math.max(105, Math.floor((width * height) / 2800)));
    flakes.length = 0;
    for (let i = 0; i < targetCount; i++) flakes.push(makeFlake(true));
  }

  window.addEventListener('resize', resize);
  resize();

  // Gió vật lý từ cử chỉ vuốt
  window.addEventListener('touchmove', (e) => {
    const x = e.touches[0]?.clientX;
    if (x == null) return;
    if (lastTouchX != null) {
      targetWindX = Math.max(-6.2, Math.min(6.2, targetWindX + (x - lastTouchX) * 0.07));
    }
    lastTouchX = x;
  }, { passive: true });
  window.addEventListener('touchend', () => { lastTouchX = null; }, { passive: true });

  // Gió vật lý từ cảm biến nghiêng điện thoại
  window.addEventListener('deviceorientation', (e) => {
    if (typeof e.gamma === 'number') {
      targetWindX = Math.max(-5.5, Math.min(5.5, e.gamma * 0.11));
    }
  }, { passive: true });

  // Bồi thêm tuyết vào ground heightmap kèm khuếch tán mượt (angle of repose)
  function depositGroundSnow(x, volume) {
    const c = Math.floor(x / COL_W);
    if (c < 1 || c >= cols - 1) return;
    const maxH = Math.min(108, height * 0.145);
    if (groundHeights[c] >= maxH) return;

    // Phân bổ kiểu hình chuông Gaussian để tạo đụn tuyết mềm mại
    const radii = [-2, -1, 0, 1, 2];
    const weights = [0.12, 0.24, 0.36, 0.24, 0.12];
    for (let k = 0; k < radii.length; k++) {
      const idx = c + radii[k];
      if (idx >= 0 && idx < cols) {
        groundHeights[idx] = Math.min(maxH, groundHeights[idx] + volume * weights[k]);
      }
    }
    groundDirty = true;
  }

  // Làm mịn / sạt lở nhẹ theo góc nghỉ tự nhiên của tuyết
  function relaxGroundSnow() {
    const maxSlope = 1.65;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 1; i < cols - 1; i++) {
        const diffL = groundHeights[i] - groundHeights[i - 1];
        if (diffL > maxSlope) {
          const shift = (diffL - maxSlope) * 0.35;
          groundHeights[i] -= shift;
          groundHeights[i - 1] += shift;
        }
        const diffR = groundHeights[i] - groundHeights[i + 1];
        if (diffR > maxSlope) {
          const shift = (diffR - maxSlope) * 0.35;
          groundHeights[i] -= shift;
          groundHeights[i + 1] += shift;
        }
      }
    }
  }

  // Kiểm tra tuyết rơi trúng tán thông -> bám đọng vào đúng vị trí cành!
  function tryDepositOnTree(screenX, screenY, volume) {
    if (!treeStage) return false;
    const rect = treeStage.getBoundingClientRect();
    if (screenX < rect.left || screenX > rect.right || screenY < rect.top || screenY > rect.bottom) {
      return false;
    }
    const tx = ((screenX - rect.left) / rect.width) * TREE_W;
    const ty = ((screenY - rect.top) / rect.height) * TREE_H;

    for (let t = 0; t < TREE_TIERS.length; t++) {
      const tier = TREE_TIERS[t];
      const u = (tx - 210) / tier.halfW; // -1..1
      if (Math.abs(u) > 0.96) continue;
      // Đường cong bề mặt phía trên của tầng lá
      const ridgeY = tier.yBase - 12 + (1 - Math.abs(u)) * 10 - Math.cos(u * Math.PI * 2.5) * 3;
      if (Math.abs(ty - ridgeY) < 7.5) {
        const seg = Math.max(0, Math.min(BRANCH_SEGS - 1, Math.floor(((u + 1) * 0.5) * (BRANCH_SEGS - 1))));
        const maxThick = 11.5 + t * 1.1;
        if (branchSnow[t][seg] < maxThick) {
          branchSnow[t][seg] = Math.min(maxThick, branchSnow[t][seg] + volume * 0.55);
          if (seg > 0) branchSnow[t][seg - 1] = Math.min(maxThick, branchSnow[t][seg - 1] + volume * 0.28);
          if (seg < BRANCH_SEGS - 1) branchSnow[t][seg + 1] = Math.min(maxThick, branchSnow[t][seg + 1] + volume * 0.28);
          treeSnowDirty = true;
        }
        return true;
      }
    }
    return false;
  }

  // Vẽ lớp tuyết đọng tự nhiên thành từng mảng gối tuyết mềm trên từng nhánh cành thông
  function drawTreeSnow() {
    tCtx.clearRect(0, 0, TREE_W, TREE_H);

    for (let t = 0; t < TREE_TIERS.length; t++) {
      const tier = TREE_TIERS[t];
      const arr = branchSnow[t];
      const cx = 210;
      const boughCount = tier.boughs;

      for (let b = 0; b < boughCount; b++) {
        const u = boughCount === 1 ? 0 : (b / (boughCount - 1)) * 2 - 1; // -1..1
        const segIdx = Math.max(0, Math.min(BRANCH_SEGS - 1, Math.round(((u + 1) * 0.5) * (BRANCH_SEGS - 1))));
        const thickness = arr[segIdx];
        if (thickness < 1.2) continue;

        // Vị trí chính xác của từng chùm nhánh lá kim
        const tipX = cx + u * tier.halfW * 0.88;
        const tipY = tier.yBase - 6 + (1 - Math.abs(u) * 0.65) * 7;
        const pillowW = (tier.halfW * 1.45) / boughCount + 4;
        const pillowH = Math.min(13.5, 2.8 + thickness * 0.72);
        const tilt = u * 0.24;

        tCtx.save();
        tCtx.translate(tipX, tipY);
        tCtx.rotate(tilt);

        // Vẽ gối tuyết bồng bềnh gồm 3 múi cong tự nhiên ôm đầu cành thông
        tCtx.beginPath();
        tCtx.moveTo(-pillowW * 0.52, pillowH * 0.28);
        tCtx.bezierCurveTo(
          -pillowW * 0.48, -pillowH * 0.78,
          -pillowW * 0.14, -pillowH * 0.96,
          0, -pillowH * 0.65
        );
        tCtx.bezierCurveTo(
          pillowW * 0.18, -pillowH * 1.02,
          pillowW * 0.5, -pillowH * 0.72,
          pillowW * 0.52, pillowH * 0.26
        );
        tCtx.quadraticCurveTo(pillowW * 0.24, pillowH * 0.58, 0, pillowH * 0.34);
        tCtx.quadraticCurveTo(-pillowW * 0.24, pillowH * 0.58, -pillowW * 0.52, pillowH * 0.28);
        tCtx.closePath();

        const grad = tCtx.createLinearGradient(0, -pillowH, 0, pillowH * 0.65);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
        grad.addColorStop(0.58, 'rgba(232, 244, 255, 0.92)');
        grad.addColorStop(1, 'rgba(164, 198, 236, 0.76)');
        tCtx.fillStyle = grad;
        tCtx.shadowColor = 'rgba(195, 224, 255, 0.34)';
        tCtx.shadowBlur = 5;
        tCtx.fill();

        // Điểm lấp lánh sương tuyết trên đỉnh gối tuyết
        tCtx.shadowBlur = 0;
        tCtx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        tCtx.beginPath();
        tCtx.ellipse(-pillowW * 0.12, -pillowH * 0.35, pillowW * 0.22, pillowH * 0.18, -0.1, 0, Math.PI * 2);
        tCtx.fill();

        tCtx.restore();
      }
    }
    treeSnowDirty = false;
  }

  // Vẽ đụn tuyết mặt đất 3D (đồi xa + đụn tuyết đọng thật + lấp lánh băng)
  function drawGroundSnow() {
    gCtx.clearRect(0, 0, width, height);

    // 1. Đồi tuyết lớp sau tạo chiều sâu
    gCtx.beginPath();
    gCtx.moveTo(0, height);
    for (let i = 0; i < cols; i++) {
      gCtx.lineTo(i * COL_W, height - backHillHeights[i]);
    }
    gCtx.lineTo(width, height);
    gCtx.closePath();
    const backGrad = gCtx.createLinearGradient(0, height - 90, 0, height);
    backGrad.addColorStop(0, 'rgba(195, 218, 248, 0.52)');
    backGrad.addColorStop(1, 'rgba(128, 158, 202, 0.72)');
    gCtx.fillStyle = backGrad;
    gCtx.fill();

    // 2. Lớp tuyết đọng vật lý phía trước
    gCtx.beginPath();
    gCtx.moveTo(0, height);
    for (let i = 0; i < cols; i++) {
      const x = i * COL_W;
      const y = height - groundHeights[i];
      if (i === 0) gCtx.lineTo(x, y);
      else {
        const prevX = (i - 1) * COL_W;
        const prevY = height - groundHeights[i - 1];
        gCtx.quadraticCurveTo(prevX, prevY, (prevX + x) * 0.5, (prevY + y) * 0.5);
      }
    }
    gCtx.lineTo(width, height - groundHeights[cols - 1]);
    gCtx.lineTo(width, height);
    gCtx.closePath();

    const frontGrad = gCtx.createLinearGradient(0, height - 110, 0, height);
    frontGrad.addColorStop(0, '#ffffff');
    frontGrad.addColorStop(0.32, '#eef5ff');
    frontGrad.addColorStop(0.75, '#cfe1f7');
    frontGrad.addColorStop(1, '#abc4e6');
    gCtx.fillStyle = frontGrad;
    gCtx.shadowColor = 'rgba(200, 226, 255, 0.4)';
    gCtx.shadowBlur = 14;
    gCtx.fill();
    gCtx.shadowBlur = 0;

    // 3. Viền sáng ánh trăng trên đỉnh đụn tuyết
    gCtx.beginPath();
    for (let i = 0; i < cols; i++) {
      const x = i * COL_W;
      const y = height - groundHeights[i];
      if (i === 0) gCtx.moveTo(x, y);
      else gCtx.lineTo(x, y);
    }
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    gCtx.lineWidth = 2;
    gCtx.stroke();

    // 4. Hạt tinh thể băng lấp lánh trên mặt tuyết đọng
    for (const sp of groundSparkles) {
      const col = Math.min(cols - 1, Math.floor(sp.u * cols));
      const sx = col * COL_W;
      const sy = height - groundHeights[col] + sp.offsetY;
      const twinkle = 0.25 + 0.75 * Math.max(0, Math.sin(simTime * sp.speed * 60 + sp.phase));
      gCtx.fillStyle = `rgba(255, 255, 255, ${twinkle * 0.85})`;
      gCtx.beginPath();
      gCtx.arc(sx, sy, 1.4 * twinkle + 0.4, 0, Math.PI * 2);
      gCtx.fill();
    }
  }

  // Vẽ bông tuyết tinh thể 6 cánh sắc nét
  function drawCrystalFlake(x, y, r, angle, alpha) {
    sCtx.save();
    sCtx.translate(x, y);
    sCtx.rotate(angle);
    sCtx.strokeStyle = `rgba(246, 251, 255, ${alpha})`;
    sCtx.lineWidth = Math.max(0.8, r * 0.24);
    sCtx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      sCtx.rotate(Math.PI / 3);
      sCtx.beginPath();
      sCtx.moveTo(0, 0);
      sCtx.lineTo(0, -r);
      sCtx.moveTo(0, -r * 0.58);
      sCtx.lineTo(r * 0.28, -r * 0.8);
      sCtx.moveTo(0, -r * 0.58);
      sCtx.lineTo(-r * 0.28, -r * 0.8);
      sCtx.stroke();
    }
    sCtx.restore();
  }

  // Rung rụng tuyết đọng từ các nhánh cây thông (tạo mảng tuyết rơi vật lý!)
  function shedFromTree(count = 42) {
    if (!treeStage) return;
    const rect = treeStage.getBoundingClientRect();
    gravityBoost = Math.max(gravityBoost, 1.9);

    for (let i = 0; i < count; i++) {
      const t = Math.floor(Math.random() * TREE_TIERS.length);
      const tier = TREE_TIERS[t];
      const seg = Math.floor(Math.random() * BRANCH_SEGS);
      const u = (seg / (BRANCH_SEGS - 1)) * 2 - 1;

      // Giảm nhẹ lượng tuyết vừa rụng trên cành
      if (branchSnow[t][seg] > 2.4) {
        branchSnow[t][seg] -= 1.2;
        treeSnowDirty = true;
      }

      const sx = rect.left + ((210 + u * tier.halfW * 0.9) / TREE_W) * rect.width;
      const sy = rect.top + ((tier.yBase - 4) / TREE_H) * rect.height;
      shedParticles.push({
        x: sx + (Math.random() - 0.5) * 10,
        y: sy + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 2.2 + windX * 0.5,
        vy: -0.4 + Math.random() * 1.4,
        r: 2.2 + Math.random() * 3.4,
        alpha: 0.78 + Math.random() * 0.22
      });
    }
  }

  function loop() {
    simTime += 0.016;
    sCtx.clearRect(0, 0, width, height);

    // Gió tự nhiên có những cơn gió thoảng (gust)
    const naturalGust = Math.sin(simTime * 0.55) * 0.55 + Math.sin(simTime * 1.4) * 0.25;
    windX += (targetWindX + naturalGust - windX) * 0.04;
    targetWindX *= 0.992;
    gravityBoost *= 0.965;

    // Cập nhật từng bông tuyết rơi vật lý
    for (const f of flakes) {
      f.wobblePhase += f.wobbleFreq;
      f.angle += f.spin;

      // Nhiễu động gió theo độ cao & thời gian
      const localTurbulence = Math.sin(f.y * 0.012 + simTime * 1.6) * 0.32 * f.z;
      const targetVx = windX * (0.35 + f.z * 0.65) + Math.sin(f.wobblePhase) * f.wobbleAmp + localTurbulence;
      f.vx += (targetVx - f.vx) * 0.08;

      const fallSpeed = (f.vy + gravityBoost * f.mass * 0.7) * (1 + Math.abs(windX) * 0.05);
      f.x += f.vx;
      f.y += fallSpeed;

      // Xoay vòng ngang
      if (f.x > width + 18) f.x = -16;
      if (f.x < -18) f.x = width + 16;

      // Kiểm tra đáp lên cành cây thông (xác suất vật lý để tuyết đọng dần mượt mà)
      if (f.z > 0.5 && f.y > 100 && f.y < height - 110 && Math.random() < 0.08) {
        if (tryDepositOnTree(f.x, f.y, f.r * 0.16)) {
          Object.assign(f, makeFlake(false));
          continue;
        }
      }

      // Kiểm tra chạm bề mặt đụn tuyết mặt đất -> đọng lại thật!
      const col = Math.max(0, Math.min(cols - 1, Math.floor(f.x / COL_W)));
      const groundY = height - groundHeights[col];
      if (f.y >= groundY) {
        if (f.z > 0.42) {
          depositGroundSnow(f.x, f.r * 0.14);
        }
        Object.assign(f, makeFlake(false));
        continue;
      }

      // Vẽ bông tuyết theo 3 kiểu vật lý
      if (f.type === 'crystal') {
        drawCrystalFlake(f.x, f.y, f.r, f.angle, f.alpha);
      } else if (f.type === 'bokeh') {
        const g = sCtx.createRadialGradient(f.x, f.y, 0.5, f.x, f.y, f.r);
        g.addColorStop(0, `rgba(255, 255, 255, ${f.alpha})`);
        g.addColorStop(0.6, `rgba(225, 240, 255, ${f.alpha * 0.45})`);
        g.addColorStop(1, 'rgba(225, 240, 255, 0)');
        sCtx.fillStyle = g;
        sCtx.beginPath();
        sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        sCtx.fill();
      } else {
        sCtx.fillStyle = `rgba(246, 251, 255, ${f.alpha})`;
        sCtx.beginPath();
        sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        sCtx.fill();
      }
    }

    // Cập nhật các mảng tuyết rụng từ cành cây (rơi có gia tốc trọng trường g!)
    for (let i = shedParticles.length - 1; i >= 0; i--) {
      const p = shedParticles[i];
      p.vy += 0.11; // Gia tốc trọng trường
      p.vx += (windX * 0.28 - p.vx) * 0.03;
      p.x += p.vx;
      p.y += p.vy;

      const col = Math.max(0, Math.min(cols - 1, Math.floor(p.x / COL_W)));
      const groundY = height - groundHeights[col];
      if (p.y >= groundY) {
        depositGroundSnow(p.x, p.r * 0.35);
        shedParticles.splice(i, 1);
        continue;
      }

      sCtx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
      sCtx.beginPath();
      sCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      sCtx.fill();
    }

    if (groundDirty) {
      relaxGroundSnow();
      groundDirty = false;
    }
    drawGroundSnow();
    if (treeSnowDirty) drawTreeSnow();

    requestAnimationFrame(loop);
  }
  loop();

  return { shedFromTree };
})();

// Nút Rung tuyết rơi -> làm cây lắc lư mạnh & tuyết đọng trên cành rụng xuống mặt đất!
$('#shake-snow-btn')?.addEventListener('click', () => {
  treeEngine.impulse((Math.random() > 0.5 ? 1 : -1) * 2.4);
  snowPhysics?.shedFromTree(52);
  fx.burst(window.innerWidth * 0.5, window.innerHeight * 0.34, 18);
  musicBox.playBell(987.77, 0.7, 0.055);
  showToast('Tuyết trên cành thông đang rơi phủ xuống thật mịn ❄');
});

/* ==========================================================
 *  4. VỆT BỤI PHÉP THUẬT (SPARKLES, HEARTS & FIREWORKS)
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
 *  5. ĐÈN TRỜI CÂU CHÚC GEN Z TỰ ĐỘNG BAY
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
 *  6. HIỆU ỨNG MỞ ĐẦU ("Dành tặng em - Trà My")
 * ========================================================== */
(function initIntro() {
  const overlay = $('#intro-overlay');
  const openBtn = $('#intro-open-btn');
  if (!overlay || !openBtn) return;

  openBtn.addEventListener('click', async () => {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        await DeviceOrientationEvent.requestPermission();
      } catch (_) {
        // Bỏ qua nếu người dùng không cấp quyền
      }
    }

    overlay.classList.add('opened');
    musicBox.start();
    musicBox.playChime([523.25, 659.25, 783.99, 1046.5, 1318.5]);
    treeEngine.impulse(1.6);
    snowPhysics?.shedFromTree(30);
    lanternController.launchWave(3);
    fx.firework(window.innerWidth * 0.28, window.innerHeight * 0.28);
    setTimeout(() => fx.firework(window.innerWidth * 0.72, window.innerHeight * 0.26), 240);
    setTimeout(() => fx.firework(window.innerWidth * 0.5, window.innerHeight * 0.42), 480);
    showToast(`Giáng Sinh An Lành, ${CONFIG.recipientName}! ✨`, 3200);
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

  // Tương tác với các bé Hello Kitty dễ thương
  const kittyBindings = [
    ['#kitty-left', 'left', 783.99],
    ['#kitty-right', 'right', 880.0],
    ['#kitty-peek', 'peek', 987.77]
  ];
  kittyBindings.forEach(([selector, key, note]) => {
    const el = $(selector);
    let msgIdx = 0;
    el?.addEventListener('click', (e) => {
      e.stopPropagation();
      el.classList.remove('hop');
      void el.offsetWidth;
      el.classList.add('hop');
      const rect = el.getBoundingClientRect();
      fx.burst(rect.left + rect.width / 2, rect.top + rect.height / 3, 18);
      musicBox.playChime([note, note * 1.25, note * 1.5]);
      const list = CONFIG.kittyMessages[key] || ['Meow~ Chúc Trà My Giáng Sinh vui vẻ 🎀'];
      showToast(list[msgIdx % list.length], 2900);
      msgIdx++;
    });
  });
})();

/* ==========================================================
 *  8. MODAL & LÁ THƯ TAY 3D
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
