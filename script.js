/* =========================================================
   Hiểu để yêu – trang chính
   Nội dung lấy từ content.json (sửa trong /admin/).
   Khi mở trong khung xem trước của admin (?preview=1), trang
   nhận nội dung nháp qua postMessage và vẽ lại ngay.
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PREVIEW = new URLSearchParams(location.search).has('preview');

let C = null;            // nội dung hiện tại
let imgOverrides = {};   // ảnh vừa tải lên trong admin (chưa có trên máy chủ)

/* ---------- tiện ích ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Định dạng đơn giản: **đậm**, *nghiêng*, xuống dòng
const md = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/\*(.+?)\*/g, '<em>$1</em>')
  .replace(/\n/g, '<br>');
const src = u => esc(imgOverrides[u] || u || '');
const safeUrl = u => /^(https?:|mailto:|tel:|#|\/|\.\/)/i.test(u || '') ? esc(u) : '#';
const list = a => Array.isArray(a) ? a : [];
const deadlineMs = () => {
  const d = C?.event?.deadline;
  if (!d) return Infinity;
  return new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(d) ? d : d + '+07:00').getTime();
};
const isClosed = () => Date.now() >= deadlineMs();

/* ---------- các khối nội dung ---------- */
const R = {};

R.hero = h => `
<section class="hero">
  <div class="container hero__grid">
    <div class="hero__text">
      ${h.welcome ? `<p class="script-pill">${esc(h.welcome)}</p>` : ''}
      ${h.eyebrow ? `<p class="eyebrow">${esc(h.eyebrow)}</p>` : ''}
      <h1>${esc(h.title)} <span>${esc(h.titleHighlight)}</span> ${h.programNo ? `<small>${esc(h.programNo)}</small>` : ''}</h1>
      <p class="lead">${md(h.lead)}</p>
      <ul class="stats">${list(h.stats).map(s => `
        <li><strong>${esc(s.value)}${s.stars ? '<span class="stars" aria-hidden="true">★★★★★</span>' : ''}</strong><span>${esc(s.label)}</span></li>`).join('')}
      </ul>
      <div class="hero__cta">
        ${h.ctaPrimary ? `<button class="btn btn--primary btn--lg js-open-register">${esc(h.ctaPrimary)}</button>` : ''}
        ${h.ctaSecondary ? `<a href="#chuong-trinh" class="btn btn--ghost btn--lg">${esc(h.ctaSecondary)}</a>` : ''}
      </div>
    </div>
    <div class="hero__media">
      ${h.video
        ? `<video src="${src(h.video)}" poster="${src(h.poster)}" controls playsinline preload="metadata"></video>`
        : h.poster ? `<img class="hero__poster" src="${src(h.poster)}" alt="">` : ''}
      ${h.decoTop ? `<img class="hero__deco hero__deco--1" src="${src(h.decoTop)}" alt="" aria-hidden="true">` : ''}
      ${h.decoBottom ? `<img class="hero__deco hero__deco--2" src="${src(h.decoBottom)}" alt="" aria-hidden="true">` : ''}
    </div>
  </div>
</section>`;

R.perks = p => `
<section class="section section--cream" id="quyen-loi">
  <div class="container">
    <h2 class="section-title">${esc(p.title)}</h2>
    ${p.subtitle ? `<p class="section-sub">${md(p.subtitle)}</p>` : ''}
    <div class="perks">${list(p.items).map(i => `
      <article class="perk"><div class="perk__icon">${esc(i.icon)}</div><h3>${esc(i.title)}</h3><p>${md(i.text)}</p></article>`).join('')}
    </div>
  </div>
</section>`;

R.event = (e, c) => {
  const p = c.pricing || {};
  return `
<section class="section" id="chuong-trinh">
  <div class="container event">
    <div class="event__info">
      <h2 class="section-title section-title--left">${esc(e.title)}</h2>
      <ul class="info-list">${list(e.info).map(i => `
        <li><span class="ico">${esc(i.icon)}</span><div><b>${esc(i.label)}</b><span>${md(i.text)}</span></div></li>`).join('')}
      </ul>
      ${e.seatsTitle ? `<h3 class="sub-title">${esc(e.seatsTitle)}</h3>` : ''}
      ${e.seatsIntro ? `<p class="muted">${md(e.seatsIntro)}</p>` : ''}
      <ul class="seat-list">${list(e.seats).map(s => `<li>${md(s)}</li>`).join('')}</ul>
    </div>
    <aside class="price-card">
      ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}
      <p class="price-card__label">${esc(p.label)}</p>
      <p class="price-card__price">${esc(p.price)} ${p.oldPrice ? `<del>${esc(p.oldPrice)}</del>` : ''}</p>
      ${p.save ? `<p class="price-card__save">${esc(p.save)}</p>` : ''}
      <hr>
      <p class="price-card__deposit"><b>${esc(p.deposit)}</b><br><span>${md(p.depositNote)}</span></p>
      ${e.deadline ? `
      <div class="countdown" data-countdown>
        <p class="countdown__title">${esc(e.deadlineTitle)}</p>
        <div class="countdown__grid">
          <div><b data-unit="d">00</b><span>Ngày</span></div>
          <div><b data-unit="h">00</b><span>Giờ</span></div>
          <div><b data-unit="m">00</b><span>Phút</span></div>
          <div><b data-unit="s">00</b><span>Giây</span></div>
        </div>
        <p class="countdown__note">${esc(e.deadlineNote)}</p>
      </div>` : ''}
      <button class="btn btn--primary btn--block js-open-register js-register-btn">${esc(p.cta)}</button>
    </aside>
  </div>
</section>`;
};

R.speaker = (s, c) => {
  const g = c.gifts || {}, pr = c.prizes || {};
  return `
<section class="section section--pink" id="dien-gia">
  <div class="container">
    <h2 class="section-title section-title--light">${esc(s.sectionTitle)}</h2>
    <div class="speaker">
      ${s.photo ? `<img src="${src(s.photo)}" alt="${esc(s.name)}" loading="lazy">` : ''}
      <div>
        <p class="eyebrow eyebrow--light">${esc(s.eyebrow)}</p>
        <h3>${esc(s.name)}</h3>
        <ul class="ticks">${list(s.roles).map(r => `<li>${esc(r)}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="cards-3">
      <article class="card">
        ${g.image ? `<img class="card__img" src="${src(g.image)}" alt="" loading="lazy">` : ''}
        <h3>${esc(g.title)}</h3>
        ${list(g.groups).map(gr => `<p class="card__label">${esc(gr.label)}</p><ul>${list(gr.items).map(i => `<li>${esc(i)}</li>`).join('')}</ul>`).join('')}
      </article>
      <article class="card card--prize">
        <h3>${esc(pr.title)}</h3>
        <ul class="prizes">${list(pr.items).map(i => `<li><span>${esc(i.name)}</span><b>${esc(i.value)}</b></li>`).join('')}</ul>
        ${pr.note ? `<p class="muted small">${md(pr.note)}</p>` : ''}
      </article>
      ${pr.image ? `<article class="card card--img"><img src="${src(pr.image)}" alt="Giải thưởng" loading="lazy"></article>` : ''}
    </div>
  </div>
</section>`;
};

R.letter = l => `
<section class="section" id="ve-chung-toi">
  <div class="container letter">
    <div class="letter__photo">
      ${l.photo ? `<img src="${src(l.photo)}" alt="${esc(l.signature)}" loading="lazy">` : ''}
      ${l.motto ? `<p class="script">${esc(l.motto)}</p>` : ''}
    </div>
    <div class="letter__body">
      <p class="eyebrow">${esc(l.eyebrow)}</p>
      <h2 class="section-title section-title--left">${esc(l.title)}</h2>
      ${list(l.paragraphs).map(p => `<p>${md(p)}</p>`).join('')}
      ${list(l.wishes).length ? `<ul class="ticks ticks--dark">${list(l.wishes).map(w => `<li>${md(w)}</li>`).join('')}</ul>` : ''}
      ${list(l.closing).map(p => `<p>${md(p)}</p>`).join('')}
      <div class="signature">
        <p class="script">${esc(l.signature)}</p>
        <p class="muted small">${md(l.signatureRole)}</p>
      </div>
    </div>
  </div>
</section>`;

R.gallery = g => `
<section class="section section--cream" id="hoat-dong">
  <div class="container">
    <h2 class="section-title">${esc(g.title)}</h2>
    ${g.subtitle ? `<p class="section-sub">${md(g.subtitle)}</p>` : ''}
    <div class="gallery" id="gallery"></div>
    <div class="center"><button class="btn btn--ghost" id="galleryMore">${esc(g.moreButton || 'Xem thêm ảnh')}</button></div>
  </div>
</section>`;

R.feedback = f => `
<section class="section" id="phan-hoi">
  <div class="container">
    <h2 class="section-title">${esc(f.title)}</h2>
    ${f.subtitle ? `<p class="section-sub">${md(f.subtitle)}</p>` : ''}
    <div class="feedback">${list(f.items).map(i => `
      <figure><img src="${src(i.image)}" alt="Phản hồi của ${esc(i.name)}" loading="lazy"><figcaption><b>${esc(i.name)}</b><span>${esc(i.place)}</span></figcaption></figure>`).join('')}
    </div>
  </div>
</section>`;

R.partners = p => `
<section class="section section--cream" id="doi-tac">
  <div class="container">
    <h2 class="section-title">${esc(p.title)}</h2>
    ${p.subtitle ? `<p class="section-sub">${md(p.subtitle)}</p>` : ''}
    <div class="partners">${list(p.items).map(i => `
      <div${i.darkBackground ? ' class="partner--dark"' : ''}><p class="eyebrow">${esc(i.label)}</p><img src="${src(i.image)}" alt="${esc(i.name)}" loading="lazy"></div>`).join('')}
    </div>
  </div>
</section>`;

R.cta = c => `
<section class="cta-band" id="dang-ky">
  <div class="container cta-band__inner">
    <div>
      ${c.script ? `<p class="script script--light">${esc(c.script)}</p>` : ''}
      <h2>${esc(c.title)}</h2>
      <p>${md(c.text)}</p>
    </div>
    <div class="cta-band__actions">
      ${c.primary ? `<button class="btn btn--white btn--lg js-open-register js-register-btn">${esc(c.primary)}</button>` : ''}
      ${c.secondary ? `<button class="btn btn--outline-white btn--lg js-open-partner">${esc(c.secondary)}</button>` : ''}
    </div>
  </div>
</section>`;

const ORDER = ['hero', 'perks', 'event', 'speaker', 'letter', 'gallery', 'feedback', 'partners', 'cta'];

/* ---------- khung trang: header, footer, modal ---------- */
function renderChrome(c) {
  const s = c.site || {}, ct = c.contact || {}, f = c.footer || {}, fm = c.form || {}, b = c.bank || {};
  document.title = s.title || s.name || document.title;
  const logo = `${s.logo ? `<img src="${src(s.logo)}" alt="" width="40" height="40">` : ''}<span>${esc(s.name)}</span>`;
  $('[data-r=logo]').innerHTML = logo;
  $('[data-r=nav]').innerHTML = list(s.nav).map(n => `<a href="${safeUrl(n.target)}">${esc(n.label)}</a>`).join('');
  $('[data-r=headerCta]').textContent = s.headerCta || 'Đăng ký';
  $('[data-r=sticky]').innerHTML = s.stickyCta ? `<button class="btn btn--primary btn--block js-open-register js-register-btn">${esc(s.stickyCta)}</button>` : '';
  $('[data-r=sticky]').hidden = !s.stickyCta;

  const contactItems = [
    ct.hotline && `<li>Hotline: <a href="tel:${esc(ct.hotline.replace(/\s/g, ''))}">${esc(ct.hotline)}</a></li>`,
    ct.email && `<li>Email: <a href="mailto:${esc(ct.email)}">${esc(ct.email)}</a></li>`,
    ct.website && `<li>Website: <a href="${safeUrl(ct.website)}">${esc(ct.website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</a></li>`,
    [ct.facebook && `<a href="${safeUrl(ct.facebook)}" target="_blank" rel="noopener">Facebook</a>`,
     ct.zalo && `<a href="${safeUrl(ct.zalo)}" target="_blank" rel="noopener">Nhóm Zalo</a>`].filter(Boolean).join(' · ')
  ].filter(Boolean).map(x => x.startsWith('<li>') ? x : `<li>${x}</li>`).join('');

  $('[data-r=footer]').innerHTML = `
  <div class="container footer__grid">
    <div>
      <a href="#top" class="logo logo--light">${logo}</a>
      ${f.motto ? `<p class="script script--light">${esc(f.motto)}</p>` : ''}
      <p>${md(f.about)}</p>
    </div>
    <div><h4>Liên hệ</h4><ul>${contactItems}</ul></div>
    <div><h4>Hỗ trợ khách hàng</h4><ul>${list(f.links).map(l => `<li><a href="${safeUrl(l.url)}">${esc(l.label)}</a></li>`).join('')}</ul></div>
  </div>
  <p class="footer__copy">© ${new Date().getFullYear()} ${esc(f.copyright)}</p>`;

  const chips = (name, items, type, checkedFirst) => `<div class="chips">${list(items).map((v, i) =>
    `<label><input type="${type}" name="${name}" value="${esc(v)}"${checkedFirst && i === 0 ? ' checked' : ''}><span>${esc(v)}</span></label>`).join('')}</div>`;
  const zalo = ct.zalo ? `<a class="btn btn--zalo btn--block" href="${safeUrl(ct.zalo)}" target="_blank" rel="noopener">` : '';

  $('[data-r=registerModal]').innerHTML = `
    <button class="modal__close" data-close aria-label="Đóng">×</button>
    <form id="registerForm" novalidate>
      <h2 id="regTitle">${esc(fm.title)}</h2>
      <p class="muted">${md(fm.intro)}</p>
      <div class="field-row">
        <label class="field"><span>Họ và tên *</span><input name="name" required autocomplete="name" placeholder="Nguyễn Thị Hoa"></label>
        <label class="field"><span>Số điện thoại *</span><input name="phone" required type="tel" inputmode="tel" autocomplete="tel" placeholder="09xx xxx xxx" pattern="^(0|\\+84)[0-9]{9,10}$"></label>
      </div>
      <fieldset class="field"><legend>Giới tính</legend>${chips('gender', ['Nữ', 'Nam'], 'radio', true)}</fieldset>
      ${list(fm.roles).length ? `<fieldset class="field"><legend>Bạn là</legend>${chips('role', fm.roles, 'radio', true)}</fieldset>` : ''}
      ${list(fm.stages).length ? `<fieldset class="field"><legend>Gia đình bạn hiện ở giai đoạn nào? <small>(chọn nhiều)</small></legend>${chips('stage', fm.stages, 'checkbox')}</fieldset>` : ''}
      ${list(fm.members).length ? `<fieldset class="field"><legend>Ai sẽ tham gia cùng bạn? <small>(chọn nhiều)</small></legend>${chips('members', fm.members, 'checkbox', true)}</fieldset>` : ''}
      <fieldset class="field"><legend>Bạn đã biết đến chúng tôi chưa?</legend>${chips('known', ['Đã biết Minizon / Cao Tuệ Hoa / Hiểu để yêu', 'Lần đầu biết đến'], 'radio', true)}</fieldset>
      <p class="form-error" role="alert" hidden></p>
      <button type="submit" class="btn btn--primary btn--block btn--lg">${esc(fm.submit || 'Gửi đăng ký')}</button>
    </form>
    <div id="registerSuccess" hidden>
      <div class="success-icon">🎉</div>
      <h2>${esc(fm.successTitle)}</h2>
      <p class="muted">${md(fm.successText)}</p>
      <div class="bank">
        ${b.qr ? `<img src="${src(b.qr)}" alt="Mã QR chuyển khoản" loading="lazy">` : ''}
        <dl>
          <dt>Ngân hàng</dt><dd>${esc(b.name)}</dd>
          <dt>Số tài khoản</dt><dd><span data-copyval="${esc(String(b.account || '').replace(/\s/g, ''))}">${esc(b.account)}</span> <button type="button" class="copy">Sao chép</button></dd>
          <dt>Chủ tài khoản</dt><dd>${esc(b.owner)}</dd>
          <dt>Nội dung</dt><dd><span data-copyval="${esc(b.note)}">${esc(b.note)}</span> <button type="button" class="copy">Sao chép</button></dd>
        </dl>
      </div>
      ${zalo ? `${zalo}Tham gia nhóm Zalo để được hỗ trợ</a>` : ''}
      <p class="muted small center">${md(fm.successFooter)}</p>
    </div>
    <div id="registerClosed" hidden>
      <div class="success-icon">💌</div>
      <h2>${esc(fm.closedTitle)}</h2>
      <p class="muted">${md(fm.closedText)}</p>
      ${zalo ? `${zalo}Tham gia nhóm Zalo</a>` : ''}
    </div>`;

  $('[data-r=partnerModal]').innerHTML = `
    <button class="modal__close" data-close aria-label="Đóng">×</button>
    <form id="partnerForm" novalidate>
      <h2 id="partnerTitle">${esc(fm.partnerTitle)}</h2>
      <p class="muted">${md(fm.partnerIntro)}</p>
      <label class="field"><span>Họ tên / Tên đơn vị *</span><input name="name" required></label>
      <label class="field"><span>Số điện thoại *</span><input name="phone" type="tel" required pattern="^(0|\\+84)[0-9]{9,10}$"></label>
      <fieldset class="field"><legend>Bạn muốn</legend>${chips('type', fm.partnerTypes, 'radio', true)}</fieldset>
      <p class="form-error" role="alert" hidden></p>
      <button class="btn btn--primary btn--block" type="submit">Gửi thông tin</button>
    </form>
    <div class="partner-done" hidden>
      <div class="success-icon">🤝</div>
      <h2>Đã nhận thông tin của bạn</h2>
      <p class="muted">${md(fm.partnerDone)}</p>
    </div>`;

  bindForm($('#registerForm'), 'register', () => {
    $('#registerForm').hidden = true; $('#registerSuccess').hidden = false;
    $('#registerModal .modal__box').scrollTop = 0;
  });
  bindForm($('#partnerForm'), 'partner', () => {
    $('#partnerForm').hidden = true; $('.partner-done').hidden = false;
  });
}

/* ---------- vẽ toàn trang ---------- */
function render(c) {
  C = c;
  renderChrome(c);
  $('#main').innerHTML = ORDER
    .filter(k => c[k] && c[k].show !== false)
    .map(k => R[k](c[k], c)).join('');
  initGallery();
  tick();
  if (!PREVIEW) initReveal();
}

/* ---------- đếm ngược ---------- */
const pad = n => String(n).padStart(2, '0');
function tick() {
  if (!C) return;
  const end = deadlineMs();
  const diff = Math.max(0, end - Date.now());
  const parts = { d: Math.floor(diff / 864e5), h: Math.floor(diff / 36e5) % 24, m: Math.floor(diff / 6e4) % 60, s: Math.floor(diff / 1e3) % 60 };
  $$('[data-countdown]').forEach(cd => {
    Object.entries(parts).forEach(([k, v]) => ($(`[data-unit="${k}"]`, cd).textContent = isFinite(end) ? pad(v) : '--'));
    cd.classList.toggle('is-over', !diff);
    if (!diff) $('.countdown__note', cd).textContent = C.event.closedNote || 'Đã hết hạn đăng ký';
  });
  if (!diff && C.event.closedButton) $$('.js-register-btn').forEach(b => (b.textContent = C.event.closedButton));
}
setInterval(tick, 1000);

/* ---------- menu mobile ---------- */
const nav = $('#nav'), toggle = $('#navToggle');
toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', nav.classList.toggle('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) nav.classList.remove('open'); });

/* ---------- modal ---------- */
let lastFocus;
function openModal(m) {
  lastFocus = document.activeElement;
  m.hidden = false; document.body.style.overflow = 'hidden';
  setTimeout(() => ($('input:not([type=radio]):not([type=checkbox]), a.btn', m) || m).focus(), 50);
}
function closeModal(m) { m.hidden = true; document.body.style.overflow = ''; lastFocus && lastFocus.focus(); }

document.addEventListener('click', async e => {
  const t = e.target;
  if (t.closest('.js-open-register')) {
    const closed = isClosed();
    $('#registerForm').hidden = closed;
    $('#registerClosed').hidden = !closed;
    $('#registerSuccess').hidden = true;
    return openModal($('#registerModal'));
  }
  if (t.closest('.js-open-partner')) {
    $('#partnerForm').hidden = false; $('.partner-done').hidden = true;
    return openModal($('#partnerModal'));
  }
  const modal = t.closest('.modal');
  if (modal && (t === modal || t.closest('[data-close]'))) return closeModal(modal);
  if (t.closest('.copy')) {
    const v = t.closest('dd').querySelector('[data-copyval]').dataset.copyval;
    try { await navigator.clipboard.writeText(v); toast('Đã sao chép: ' + v); }
    catch { toast('Không sao chép được, hãy chọn và sao chép thủ công'); }
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { $$('.modal:not([hidden])').forEach(closeModal); if (!lb.hidden) closeLb(); }
  if (!lb.hidden && e.key === 'ArrowLeft') showLb(lbIdx - 1);
  if (!lb.hidden && e.key === 'ArrowRight') showLb(lbIdx + 1);
});

function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ---------- form ---------- */
function collect(form) {
  const data = {};
  new FormData(form).forEach((v, k) => (data[k] = data[k] ? `${data[k]}, ${v}` : v));
  data.submittedAt = new Date().toISOString();
  data.program = C.hero?.programNo || '';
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
  const endpoint = C.form?.endpoint;
  if (PREVIEW) return; // không gửi thật khi đang xem trước trong admin
  if (!endpoint) {
    const key = 'hdy_' + type; const arr = JSON.parse(localStorage.getItem(key) || '[]');
    arr.push(data); localStorage.setItem(key, JSON.stringify(arr));
    console.info('[Hiểu để yêu] Chưa cấu hình địa chỉ nhận form – đã lưu tạm trong trình duyệt:', data);
    return;
  }
  await fetch(endpoint, {
    method: 'POST', mode: 'no-cors',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ type, ...data })
  });
}
function bindForm(form, type, onDone) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!validate(form)) return;
    const btn = $('button[type=submit]', form), label = btn.textContent;
    btn.disabled = true; btn.textContent = 'Đang gửi…';
    try { await send(collect(form), type); form.reset(); onDone(); }
    catch {
      const err = $('.form-error', form); err.hidden = false;
      err.textContent = 'Chưa gửi được do lỗi kết nối. Kiểm tra mạng và thử lại, hoặc nhắn cho chúng tôi qua nhóm Zalo.';
    } finally { btn.disabled = false; btn.textContent = label; }
  });
  form.addEventListener('input', e => e.target.classList?.remove('invalid'));
}

/* ---------- thư viện ảnh + lightbox ---------- */
const STEP = 9; let shown = 0;
const thumb = u => u.replace(/\/s\d+x\d+\//, '/s450x450/');
function initGallery() {
  const g = $('#gallery'); if (!g) return;
  shown = 0; g.innerHTML = '';
  renderMore();
  $('#galleryMore').onclick = renderMore;
}
function renderMore() {
  const g = $('#gallery'), imgs = list(C.gallery?.images);
  imgs.slice(shown, shown + STEP).forEach((u, i) => {
    const idx = shown + i;
    const b = document.createElement('button');
    b.setAttribute('aria-label', `Xem ảnh hoạt động ${idx + 1}`);
    b.innerHTML = `<img src="${src(imgOverrides[u] ? u : thumb(u))}" alt="Hoạt động cộng đồng ${esc(C.site?.name)}" loading="lazy">`;
    b.onclick = () => openLb(idx);
    g.appendChild(b);
  });
  shown = Math.min(imgs.length, shown + STEP);
  $('#galleryMore').hidden = shown >= imgs.length;
}
const lb = $('#lightbox'), lbImg = $('img', lb); let lbIdx = 0;
function showLb(i) { const imgs = list(C.gallery?.images); lbIdx = (i + imgs.length) % imgs.length; lbImg.src = imgOverrides[imgs[lbIdx]] || imgs[lbIdx]; }
function openLb(i) { showLb(i); lb.hidden = false; document.body.style.overflow = 'hidden'; }
function closeLb() { lb.hidden = true; document.body.style.overflow = ''; }
$('.lightbox__close').onclick = closeLb;
$('.lightbox__prev').onclick = () => showLb(lbIdx - 1);
$('.lightbox__next').onclick = () => showLb(lbIdx + 1);
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });

/* ---------- hiệu ứng khi cuộn ---------- */
let io;
function initReveal() {
  io?.disconnect();
  io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: .12 });
  $$('.section-title, .section-sub, .perk, .card, .feedback figure, .partners div, .info-list li, .price-card, .speaker')
    .forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

/* ---------- khởi động ---------- */
if (PREVIEW) {
  // Admin gửi nội dung nháp sang; giữ vị trí cuộn khi vẽ lại
  window.addEventListener('message', e => {
    if (e.origin !== location.origin || e.data?.type !== 'hdy-preview') return;
    imgOverrides = e.data.images || {};
    const y = scrollY;
    render(e.data.content);
    // Mở sẵn cửa sổ đăng ký khi đang sửa phần form / chuyển khoản
    $$('.modal').forEach(m => (m.hidden = true)); document.body.style.overflow = '';
    const view = e.data.modal;
    if (view === 'register' || view === 'success' || view === 'closed') {
      $('#registerForm').hidden = view !== 'register';
      $('#registerSuccess').hidden = view !== 'success';
      $('#registerClosed').hidden = view !== 'closed';
      $('#registerModal').hidden = false;
    } else if (view === 'partner') {
      $('#partnerModal').hidden = false;
    }
    if (e.data.scrollTo === 'top') scrollTo(0, 0);
    else if (e.data.scrollTo) {
      const go = () => document.getElementById(e.data.scrollTo)?.scrollIntoView({ block: 'start' });
      go(); setTimeout(go, 400); setTimeout(go, 1200); // ảnh tải xong làm lệch vị trí
    }
    else scrollTo(0, y);
  });
  parent.postMessage({ type: 'hdy-preview-ready' }, location.origin);
} else {
  fetch('content.json', { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(render)
    .catch(err => {
      console.error(err);
      $('#main').innerHTML = '<div class="page-loading">Không tải được nội dung trang. Vui lòng tải lại trang sau ít phút.</div>';
    });
}
