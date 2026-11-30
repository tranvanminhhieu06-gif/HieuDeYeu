/* =========================================================
   CẤU HÌNH – sửa phần này cho mỗi chương trình mới
   ========================================================= */
const CONFIG = {
  programNo: 'Số 10',
  eventTime: '8:00 – 12:00, Chủ nhật 05/04/2026',
  eventPlace: 'AKA Coffee – Số 31 TT17, KĐT Văn Phú, Hà Đông, Hà Nội',
  // Hạn chót đăng ký (giờ Việt Nam). Sau thời điểm này nút đăng ký sẽ báo "đã đóng".
  deadline: '2026-03-30T23:59:00+07:00',
  deadlineText: '23h59 ngày 30/03/2026',

  hotline: '',              // ví dụ: '0912 345 678'
  email: '',                // ví dụ: 'hieudeyeu@gmail.com'
  zalo: 'https://zalo.me/g/aovjwa578',

  bank: {
    name: 'BIDV',
    account: '168 2000 168',
    owner: 'TRAN THI HUYEN',
    note: 'Tên + SĐT + VCHDY10',
    qr: 'https://w.ladicdn.com/s600x550/66035f2fb2a09e001205b523/huyenbidv-20240819095100-ic1_a.jpg'
  },

  // URL nhận dữ liệu form (Google Apps Script / Formspree / API riêng).
  // Để trống: dữ liệu chỉ được lưu tạm trong trình duyệt (localStorage) để thử.
  formEndpoint: ''
};

const GALLERY = [
  'dsc07162-2-20251227154855-qfgbm','dsc07185-1-20251227154856-xnsnq','dsc06515-20251227154414-fn9xr',
  'dsc06959-min-20251227153524-u5fok','dsc06970-min-20251227153530-lenp7','dsc06967-min-20251227153530-f1uas',
  'dsc06964-min-20251227153524-vx9_c','dsc06956-min-20251227153524-k-rbk','dsc06950-min-20251227153524-7wn8j',
  'dsc06946-min-20251227153524-s7miz','dsc06944-min-20251227153524-xyrxc','dsc06939-min-20251227153524-utrnc',
  'dsc06972-min-20251227153530-dnsg6','dsc06922-min-20251227153524-un-u1','dsc06919-min-20251227153524-edjmd',
  'dsc06990-20251227154414-zzn6i','dsc07095-20251227154414-wsukv','dsc07155-20251227154427-_nglu',
  'dsc07150-20251227154427-vr51k','dsc07147-20251227154427-sko4x','dsc07141-20251227154426-q7ymy',
  'dsc07135-20251227154426-jhydw','dsc07125-20251227154426-cvzgj','dsc07113-20251227154426-yd1kj',
  'dsc07110-20251227154414-7lbh2','dsc07100-20251227154414-eq3im','dsc07082-20251227154414-t67zi',
  'dsc07076-20251227154414-y1fro','dsc07064-20251227154414-ll2tg'
];
const IMG = (id, size) => `https://w.ladicdn.com/${size}/66035f2fb2a09e001205b523/${id}.jpg`;

/* ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const setText = (sel, v) => $$(sel).forEach(el => (el.textContent = v));

/* ---- Điền nội dung từ CONFIG ---- */
setText('.js-program-no', CONFIG.programNo);
setText('.js-event-time', CONFIG.eventTime);
setText('.js-event-place', CONFIG.eventPlace);
setText('.js-deadline-text', CONFIG.deadlineText);
setText('.js-year', new Date().getFullYear());
setText('.js-bank-name', CONFIG.bank.name);
setText('.js-bank-acc', CONFIG.bank.account);
setText('.js-bank-owner', CONFIG.bank.owner);
setText('.js-bank-note', CONFIG.bank.note);
$$('.js-bank-qr').forEach(img => (img.src = CONFIG.bank.qr));
$$('.js-zalo').forEach(a => (a.href = CONFIG.zalo));
$$('.js-hotline').forEach(a => {
  if (!CONFIG.hotline) return a.closest('li').remove();
  a.textContent = CONFIG.hotline; a.href = 'tel:' + CONFIG.hotline.replace(/\s/g, '');
});
$$('.js-email').forEach(a => {
  if (!CONFIG.email) return a.closest('li').remove();
  a.textContent = CONFIG.email; a.href = 'mailto:' + CONFIG.email;
});

/* ---- Menu mobile ---- */
const nav = $('#nav'), toggle = $('#navToggle');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
$$('#nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

/* ---- Đếm ngược ---- */
const deadline = new Date(CONFIG.deadline).getTime();
const isClosed = () => Date.now() >= deadline;
const pad = n => String(n).padStart(2, '0');
function tick() {
  const diff = Math.max(0, deadline - Date.now());
  const parts = {
    d: Math.floor(diff / 864e5), h: Math.floor(diff / 36e5) % 24,
    m: Math.floor(diff / 6e4) % 60, s: Math.floor(diff / 1e3) % 60
  };
  $$('[data-countdown]').forEach(cd => {
    Object.entries(parts).forEach(([k, v]) => ($(`[data-unit="${k}"]`, cd).textContent = pad(v)));
    if (!diff) {
      cd.classList.add('is-over');
      $('.countdown__note', cd).textContent = 'Đã hết hạn đăng ký chương trình này';
    }
  });
  if (!diff) {
    $$('.js-register-btn').forEach(b => (b.textContent = 'Nhận thông báo chương trình sau'));
    clearInterval(timer);
  }
}
const timer = setInterval(tick, 1000); tick();

/* ---- Modal ---- */
let lastFocus;
function openModal(m) {
  lastFocus = document.activeElement;
  m.hidden = false; document.body.style.overflow = 'hidden';
  setTimeout(() => ($('input:not([type=radio]):not([type=checkbox]), a.btn, button:not(.modal__close)', m) || m).focus(), 50);
}
function closeModal(m) {
  m.hidden = true; document.body.style.overflow = '';
  lastFocus && lastFocus.focus();
}
$$('.modal').forEach(m => {
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) closeModal(m); });
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  $$('.modal:not([hidden])').forEach(closeModal);
  if (!lb.hidden) closeLb();
});

const regModal = $('#registerModal');
$$('.js-open-register').forEach(b => b.addEventListener('click', () => {
  const closed = isClosed();
  $('#registerForm').hidden = closed;
  $('#registerClosed').hidden = !closed;
  $('#registerSuccess').hidden = true;
  openModal(regModal);
}));
$('#openPartner').addEventListener('click', () => openModal($('#partnerModal')));

/* ---- Toast ---- */
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2200);
}
$$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  const text = $(b.dataset.copy, b.closest('dl')).textContent.replace(/\s/g, b.dataset.copy.includes('acc') ? '' : ' ');
  try { await navigator.clipboard.writeText(text); toast('Đã sao chép: ' + text); }
  catch { toast('Không sao chép được, hãy chọn và sao chép thủ công'); }
}));

/* ---- Gửi form ---- */
function collect(form) {
  const data = {};
  new FormData(form).forEach((v, k) => (data[k] = data[k] ? `${data[k]}, ${v}` : v));
  data.submittedAt = new Date().toISOString();
  data.program = CONFIG.programNo;
  return data;
}
function validate(form) {
  const err = $('.form-error', form);
  let msg = '';
  $$('input[required]', form).forEach(i => {
    const bad = !i.value.trim() || !i.checkValidity();
    i.classList.toggle('invalid', bad);
    if (bad && !msg) msg = i.type === 'tel' && i.value.trim()
      ? 'Số điện thoại chưa đúng. Hãy nhập 10 số, bắt đầu bằng 0 (ví dụ 0912345678).'
      : 'Vui lòng điền đủ họ tên và số điện thoại để chúng tôi liên hệ xác nhận.';
  });
  err.hidden = !msg; err.textContent = msg;
  return !msg;
}
async function send(data, type) {
  if (!CONFIG.formEndpoint) {
    const key = 'hdy_' + type; const list = JSON.parse(localStorage.getItem(key) || '[]');
    list.push(data); localStorage.setItem(key, JSON.stringify(list));
    console.info('[Hiểu để yêu] Chưa cấu hình formEndpoint – đã lưu tạm vào localStorage:', data);
    return;
  }
  await fetch(CONFIG.formEndpoint, {
    method: 'POST', mode: 'no-cors',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ type, ...data })
  });
}
async function handleSubmit(form, type, onDone) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!validate(form)) return;
    const btn = $('button[type=submit]', form), label = btn.textContent;
    btn.disabled = true; btn.textContent = 'Đang gửi…';
    try { await send(collect(form), type); form.reset(); onDone(); }
    catch {
      const err = $('.form-error', form);
      err.hidden = false;
      err.textContent = 'Chưa gửi được do lỗi kết nối. Kiểm tra mạng và thử lại, hoặc nhắn cho chúng tôi qua nhóm Zalo.';
    } finally { btn.disabled = false; btn.textContent = label; }
  });
  $$('input', form).forEach(i => i.addEventListener('input', () => i.classList.remove('invalid')));
}
handleSubmit($('#registerForm'), 'register', () => {
  $('#registerForm').hidden = true; $('#registerSuccess').hidden = false;
  $('#registerModal .modal__box').scrollTop = 0;
});
handleSubmit($('#partnerForm'), 'partner', () => {
  $('#partnerForm').hidden = true; $('.partner-done').hidden = false;
});

/* ---- Thư viện ảnh + lightbox ---- */
const gallery = $('#gallery'); const STEP = 9; let shown = 0;
function renderMore() {
  GALLERY.slice(shown, shown + STEP).forEach((id, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `Xem ảnh hoạt động ${shown + i + 1}`);
    b.innerHTML = `<img src="${IMG(id, 's450x450')}" alt="Hoạt động cộng đồng Hiểu để yêu" loading="lazy">`;
    b.addEventListener('click', () => openLb(shown0(b)));
    gallery.appendChild(b);
  });
  shown = Math.min(GALLERY.length, shown + STEP);
  $('#galleryMore').hidden = shown >= GALLERY.length;
}
const shown0 = b => [...gallery.children].indexOf(b);
$('#galleryMore').addEventListener('click', renderMore);
renderMore();

const lb = $('#lightbox'), lbImg = $('img', lb); let lbIdx = 0;
function showLb(i) { lbIdx = (i + GALLERY.length) % GALLERY.length; lbImg.src = IMG(GALLERY[lbIdx], 's1000x850'); }
function openLb(i) { showLb(i); lb.hidden = false; document.body.style.overflow = 'hidden'; }
function closeLb() { lb.hidden = true; document.body.style.overflow = ''; }
$('.lightbox__close').addEventListener('click', closeLb);
$('.lightbox__prev').addEventListener('click', () => showLb(lbIdx - 1));
$('.lightbox__next').addEventListener('click', () => showLb(lbIdx + 1));
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
  if (e.key === 'ArrowRight') showLb(lbIdx + 1);
});

/* ---- Hiệu ứng xuất hiện khi cuộn ---- */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
}), { threshold: .12 });
$$('.section-title, .section-sub, .perk, .card, .feedback figure, .partners div, .info-list li, .price-card, .speaker')
  .forEach(el => { el.classList.add('reveal'); io.observe(el); });
