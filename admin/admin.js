/* =========================================================
   Trang quản trị nội dung – Hiểu để yêu
   - Sửa toàn bộ content.json bằng form, xem trước trực tiếp
   - Lưu thẳng vào kho GitHub (1 commit gồm nội dung + ảnh mới)
   - Không có GitHub: vẫn sửa được và tải file content.json về
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clone = o => JSON.parse(JSON.stringify(o));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------------- Mô tả các phần nội dung ---------------- */
const ANCHORS = ['#chuong-trinh', '#quyen-loi', '#dien-gia', '#ve-chung-toi', '#hoat-dong', '#phan-hoi', '#doi-tac', '#dang-ky', '#chan-trang'];
const MD = 'Dùng **chữ đậm** và *chữ nghiêng*.';

const SCHEMA = [
  { group: 'Trang chủ', id: 'hero', base: 'hero', icon: '🌸', label: 'Phần đầu trang', anchor: 'top', desc: 'Lời chào, tiêu đề lớn, các con số nổi bật và video.', fields: [
    { k: 'show', t: 'show' },
    { k: 'welcome', t: 'text', l: 'Lời chào (chữ viết tay)' },
    { k: 'eyebrow', t: 'text', l: 'Dòng chữ nhỏ phía trên tiêu đề' },
    { k: 'title', t: 'text', l: 'Tiêu đề – phần chữ đen' },
    { k: 'titleHighlight', t: 'text', l: 'Tiêu đề – phần chữ hồng' },
    { k: 'programNo', t: 'text', l: 'Nhãn số chương trình', h: 'Ví dụ: Số 10. Để trống để ẩn.' },
    { k: 'lead', t: 'md', l: 'Đoạn giới thiệu' },
    { k: 'stats', t: 'list', l: 'Các con số nổi bật', itemTitle: 'label', fields: [
      { k: 'value', t: 'text', l: 'Con số' }, { k: 'label', t: 'text', l: 'Mô tả' }, { k: 'stars', t: 'bool', l: 'Hiện 5 ngôi sao' }] },
    { k: 'ctaPrimary', t: 'text', l: 'Nút chính' },
    { k: 'ctaSecondary', t: 'text', l: 'Nút phụ', h: 'Để trống để ẩn nút.' },
    { k: 'video', t: 'video', l: 'Video', h: 'Dán link .mp4 hoặc tải lên (tối đa 25 MB). Để trống để hiện ảnh bìa thay video.' },
    { k: 'poster', t: 'image', l: 'Ảnh bìa video' },
    { k: 'decoTop', t: 'image', l: 'Hình trang trí góc trên' },
    { k: 'decoBottom', t: 'image', l: 'Hình trang trí góc dưới' }] },

  { group: 'Trang chủ', id: 'perks', base: 'perks', icon: '🎈', label: 'Quyền lợi', anchor: 'quyen-loi', fields: [
    { k: 'show', t: 'show' },
    { k: 'title', t: 'text', l: 'Tiêu đề' }, { k: 'subtitle', t: 'md', l: 'Mô tả ngắn' },
    { k: 'items', t: 'list', l: 'Các quyền lợi', itemTitle: 'title', fields: [
      { k: 'icon', t: 'text', l: 'Biểu tượng (emoji)', h: 'Trên Windows bấm phím Windows + . để chọn emoji.' },
      { k: 'title', t: 'text', l: 'Tên quyền lợi' }, { k: 'text', t: 'md', l: 'Mô tả' }] }] },

  { group: 'Trang chủ', id: 'event', base: 'event', icon: '🗓️', label: 'Thời gian & địa điểm', anchor: 'chuong-trinh', fields: [
    { k: 'show', t: 'show', h: 'Ẩn phần này sẽ ẩn cả thẻ giá vé.' },
    { k: 'title', t: 'text', l: 'Tiêu đề' },
    { k: 'info', t: 'list', l: 'Thông tin', itemTitle: 'label', fields: [
      { k: 'icon', t: 'text', l: 'Biểu tượng (emoji)' }, { k: 'label', t: 'text', l: 'Tên mục' }, { k: 'text', t: 'md', l: 'Nội dung' }] },
    { k: 'seatsTitle', t: 'text', l: 'Tiêu đề số lượng chỗ' },
    { k: 'seatsIntro', t: 'md', l: 'Mô tả số lượng chỗ' },
    { k: 'seats', t: 'strings', l: 'Các điều kiện giữ chỗ', md: true },
    { k: 'deadline', t: 'datetime', l: 'Hạn chót đăng ký', h: 'Giờ Việt Nam. Sau thời điểm này trang tự báo "đã đóng đăng ký". Để trống nếu không giới hạn.' },
    { k: 'deadlineTitle', t: 'text', l: 'Tiêu đề đồng hồ đếm ngược' },
    { k: 'deadlineNote', t: 'text', l: 'Ghi chú dưới đồng hồ' },
    { k: 'closedNote', t: 'text', l: 'Ghi chú khi đã hết hạn' },
    { k: 'closedButton', t: 'text', l: 'Chữ trên nút khi đã hết hạn' }] },

  { group: 'Trang chủ', id: 'pricing', base: 'pricing', icon: '🎟️', label: 'Giá vé', anchor: 'chuong-trinh', fields: [
    { k: 'badge', t: 'text', l: 'Nhãn khuyến mãi', h: 'Ví dụ: Giảm 50%. Để trống để ẩn.' },
    { k: 'label', t: 'text', l: 'Tên vé' },
    { k: 'price', t: 'text', l: 'Giá bán' }, { k: 'oldPrice', t: 'text', l: 'Giá gốc (gạch ngang)' },
    { k: 'save', t: 'text', l: 'Dòng tiết kiệm', h: 'Nhớ cập nhật khi đổi giá.' },
    { k: 'deposit', t: 'text', l: 'Phí cam kết' }, { k: 'depositNote', t: 'md', l: 'Ghi chú phí cam kết' },
    { k: 'cta', t: 'text', l: 'Chữ trên nút đăng ký' }] },

  { group: 'Trang chủ', id: 'speaker', base: 'speaker', icon: '🎤', label: 'Diễn giả', anchor: 'dien-gia', fields: [
    { k: 'show', t: 'show', h: 'Ẩn phần này sẽ ẩn cả quà tặng và bốc thăm.' },
    { k: 'sectionTitle', t: 'text', l: 'Tiêu đề cả phần' },
    { k: 'eyebrow', t: 'text', l: 'Dòng chữ nhỏ' }, { k: 'name', t: 'text', l: 'Tên diễn giả' },
    { k: 'photo', t: 'image', l: 'Ảnh diễn giả', h: 'Nên dùng ảnh vuông, hiển thị hình tròn.' },
    { k: 'roles', t: 'strings', l: 'Vai trò / giới thiệu' }] },

  { group: 'Trang chủ', id: 'gifts', base: 'gifts', icon: '🎁', label: 'Quà tặng', anchor: 'dien-gia', fields: [
    { k: 'title', t: 'text', l: 'Tiêu đề' }, { k: 'image', t: 'image', l: 'Ảnh quà tặng' },
    { k: 'groups', t: 'list', l: 'Nhóm quà', itemTitle: 'label', fields: [
      { k: 'label', t: 'text', l: 'Dành cho' }, { k: 'items', t: 'strings', l: 'Các món quà' }] }] },

  { group: 'Trang chủ', id: 'prizes', base: 'prizes', icon: '🏆', label: 'Bốc thăm trúng thưởng', anchor: 'dien-gia', fields: [
    { k: 'title', t: 'text', l: 'Tiêu đề' },
    { k: 'items', t: 'list', l: 'Các giải', itemTitle: 'name', fields: [
      { k: 'name', t: 'text', l: 'Tên giải' }, { k: 'value', t: 'text', l: 'Giá trị' }] },
    { k: 'note', t: 'md', l: 'Ghi chú' }, { k: 'image', t: 'image', l: 'Ảnh giải thưởng', h: 'Để trống để ẩn ô ảnh.' }] },

  { group: 'Trang chủ', id: 'letter', base: 'letter', icon: '💌', label: 'Thư ngỏ', anchor: 've-chung-toi', fields: [
    { k: 'show', t: 'show' },
    { k: 'eyebrow', t: 'text', l: 'Dòng chữ nhỏ' }, { k: 'title', t: 'text', l: 'Tiêu đề' },
    { k: 'photo', t: 'image', l: 'Ảnh' }, { k: 'motto', t: 'text', l: 'Câu châm ngôn dưới ảnh' },
    { k: 'paragraphs', t: 'strings', l: 'Các đoạn văn', md: true, long: true },
    { k: 'wishes', t: 'strings', l: 'Danh sách mong muốn (có dấu ✓)', md: true },
    { k: 'closing', t: 'strings', l: 'Các đoạn kết', md: true, long: true },
    { k: 'signature', t: 'text', l: 'Chữ ký' }, { k: 'signatureRole', t: 'textarea', l: 'Chức danh dưới chữ ký' }] },

  { group: 'Trang chủ', id: 'gallery', base: 'gallery', icon: '🖼️', label: 'Thư viện ảnh', anchor: 'hoat-dong', fields: [
    { k: 'show', t: 'show' },
    { k: 'title', t: 'text', l: 'Tiêu đề' }, { k: 'subtitle', t: 'md', l: 'Mô tả' },
    { k: 'moreButton', t: 'text', l: 'Chữ trên nút "xem thêm"' },
    { k: 'images', t: 'images', l: 'Ảnh hoạt động', h: 'Ảnh đầu tiên được hiển thị to nhất. Rê chuột vào ảnh để đổi vị trí hoặc xoá.' }] },

  { group: 'Trang chủ', id: 'feedback', base: 'feedback', icon: '💬', label: 'Phản hồi thành viên', anchor: 'phan-hoi', fields: [
    { k: 'show', t: 'show' },
    { k: 'title', t: 'text', l: 'Tiêu đề' }, { k: 'subtitle', t: 'md', l: 'Mô tả' },
    { k: 'items', t: 'list', l: 'Các phản hồi', itemTitle: 'name', fields: [
      { k: 'image', t: 'image', l: 'Ảnh chụp phản hồi' }, { k: 'name', t: 'text', l: 'Tên' }, { k: 'place', t: 'text', l: 'Nơi ở' }] }] },

  { group: 'Trang chủ', id: 'partners', base: 'partners', icon: '🤝', label: 'Đối tác & tài trợ', anchor: 'doi-tac', fields: [
    { k: 'show', t: 'show' },
    { k: 'title', t: 'text', l: 'Tiêu đề' }, { k: 'subtitle', t: 'md', l: 'Lời cảm ơn' },
    { k: 'items', t: 'list', l: 'Các đơn vị', itemTitle: 'name', fields: [
      { k: 'label', t: 'text', l: 'Vai trò', h: 'Ví dụ: Đơn vị tài trợ' }, { k: 'name', t: 'text', l: 'Tên đơn vị' },
      { k: 'image', t: 'image', l: 'Logo' }, { k: 'darkBackground', t: 'bool', l: 'Nền hồng (dùng cho logo màu trắng)' }] }] },

  { group: 'Trang chủ', id: 'cta', base: 'cta', icon: '📣', label: 'Kêu gọi cuối trang', anchor: 'dang-ky', fields: [
    { k: 'show', t: 'show' },
    { k: 'script', t: 'text', l: 'Dòng chữ viết tay' }, { k: 'title', t: 'text', l: 'Tiêu đề' }, { k: 'text', t: 'md', l: 'Nội dung' },
    { k: 'primary', t: 'text', l: 'Nút đăng ký' }, { k: 'secondary', t: 'text', l: 'Nút hợp tác / tài trợ', h: 'Để trống để ẩn.' }] },

  { group: 'Đăng ký', id: 'form', base: 'form', icon: '📝', label: 'Form đăng ký', modal: 'register', desc: 'Các lựa chọn trong form. Họ tên, số điện thoại, giới tính luôn có sẵn.', fields: [
    { k: 'title', t: 'text', l: 'Tiêu đề form' }, { k: 'intro', t: 'md', l: 'Lời dẫn' },
    { k: 'roles', t: 'strings', l: 'Lựa chọn "Bạn là"' },
    { k: 'stages', t: 'strings', l: 'Lựa chọn giai đoạn gia đình' },
    { k: 'members', t: 'strings', l: 'Lựa chọn người tham gia' },
    { k: 'submit', t: 'text', l: 'Chữ trên nút gửi' },
    { k: 'endpoint', t: 'url', l: 'Địa chỉ nhận dữ liệu đăng ký', h: 'Link Google Apps Script / Formspree. Để trống thì đăng ký KHÔNG được gửi đi đâu cả.' }] },

  { group: 'Đăng ký', id: 'closed', base: 'form', icon: '🔒', label: 'Khi đã đóng đăng ký', modal: 'closed', fields: [
    { k: 'closedTitle', t: 'text', l: 'Tiêu đề' }, { k: 'closedText', t: 'md', l: 'Nội dung' }] },

  { group: 'Đăng ký', id: 'payment', base: 'bank', icon: '💳', label: 'Đăng ký thành công & chuyển khoản', modal: 'success', fields: [
    { k: 'form.successTitle', t: 'text', l: 'Tiêu đề thông báo thành công' },
    { k: 'form.successText', t: 'md', l: 'Hướng dẫn chuyển khoản' },
    { k: 'name', t: 'text', l: 'Ngân hàng' }, { k: 'account', t: 'text', l: 'Số tài khoản' },
    { k: 'owner', t: 'text', l: 'Chủ tài khoản' }, { k: 'note', t: 'text', l: 'Nội dung chuyển khoản' },
    { k: 'qr', t: 'image', l: 'Mã QR' },
    { k: 'form.successFooter', t: 'md', l: 'Lời cảm ơn cuối' }] },

  { group: 'Đăng ký', id: 'partnerForm', base: 'form', icon: '🤝', label: 'Form hợp tác / tài trợ', modal: 'partner', fields: [
    { k: 'partnerTitle', t: 'text', l: 'Tiêu đề' }, { k: 'partnerIntro', t: 'md', l: 'Lời dẫn' },
    { k: 'partnerTypes', t: 'strings', l: 'Các lựa chọn' }, { k: 'partnerDone', t: 'md', l: 'Thông báo sau khi gửi' }] },

  { group: 'Chung', id: 'site', base: 'site', icon: '⚙️', label: 'Thông tin chung & menu', anchor: 'top', fields: [
    { k: 'name', t: 'text', l: 'Tên cộng đồng (logo)' }, { k: 'title', t: 'text', l: 'Tiêu đề trên tab trình duyệt' },
    { k: 'logo', t: 'image', l: 'Logo' },
    { k: 'headerCta', t: 'text', l: 'Nút trên thanh menu' },
    { k: 'stickyCta', t: 'text', l: 'Nút nổi cuối màn hình điện thoại', h: 'Để trống để ẩn.' },
    { k: 'nav', t: 'list', l: 'Menu', itemTitle: 'label', fields: [
      { k: 'label', t: 'text', l: 'Tên mục' },
      { k: 'target', t: 'text', l: 'Đi đến', list: ANCHORS, h: 'Chọn một phần của trang (#...) hoặc dán link.' }] }] },

  { group: 'Chung', id: 'contact', base: 'contact', icon: '📞', label: 'Liên hệ', anchor: 'chan-trang', fields: [
    { k: 'hotline', t: 'text', l: 'Hotline', h: 'Để trống để ẩn.' }, { k: 'email', t: 'text', l: 'Email', h: 'Để trống để ẩn.' },
    { k: 'website', t: 'url', l: 'Website' }, { k: 'facebook', t: 'url', l: 'Facebook' },
    { k: 'zalo', t: 'url', l: 'Nhóm Zalo', h: 'Dùng cho nút "Tham gia nhóm Zalo" sau khi đăng ký.' }] },

  { group: 'Chung', id: 'footer', base: 'footer', icon: '📄', label: 'Chân trang', anchor: 'chan-trang', fields: [
    { k: 'motto', t: 'text', l: 'Câu châm ngôn' }, { k: 'about', t: 'textarea', l: 'Giới thiệu ngắn' },
    { k: 'links', t: 'list', l: 'Liên kết hỗ trợ', itemTitle: 'label', fields: [
      { k: 'label', t: 'text', l: 'Tên' }, { k: 'url', t: 'text', l: 'Đường dẫn' }] },
    { k: 'copyright', t: 'text', l: 'Dòng bản quyền', h: 'Năm hiện tại được thêm tự động.' }] }
];

/* ---------------- Trạng thái ---------------- */
let content = null;       // nội dung đang sửa
let baseJson = '';        // bản đã lưu gần nhất (để biết có thay đổi)
let baseContent = null;
let baseSha = null;       // sha của content.json trên GitHub lúc tải về
let source = 'local';     // 'github' | 'local'
const pending = {};       // ảnh/video mới tải lên, chưa lưu: path -> {b64, url}
const previews = {};      // path -> objectURL để hiển thị ảnh mới (giữ cả sau khi lưu)
let current = SCHEMA[0].id;
const openItems = new Set();

/* ---------------- Tiện ích đường dẫn ---------------- */
const pathOf = (sec, k) => k.includes('.') ? k.split('.') : [sec.base, k];
const getAt = (p) => p.reduce((o, k) => (o == null ? undefined : o[k]), content);
function setAt(p, v) {
  let o = content;
  p.slice(0, -1).forEach(k => { if (o[k] == null) o[k] = {}; o = o[k]; });
  o[p[p.length - 1]] = v;
}
const isRel = u => u && !/^(https?:|data:|blob:)/i.test(u);
const viewUrl = u => previews[u] || (isRel(u) ? '../' + u : u);

/* ---------------- Cài đặt GitHub ---------------- */
function guessRepo() {
  const h = location.hostname;
  if (h.endsWith('.github.io')) {
    const owner = h.split('.')[0];
    const seg = location.pathname.split('/').filter(Boolean)[0];
    return { owner, repo: seg && seg !== 'admin' ? seg : `${owner}.github.io` };
  }
  return { owner: 'tranvanminhhieu06-gif', repo: 'HieuDeYeu' };
}
function getGh() {
  const saved = JSON.parse(localStorage.getItem('hdy_gh') || 'null');
  const token = localStorage.getItem('hdy_gh_token') || sessionStorage.getItem('hdy_gh_token') || '';
  return { ...guessRepo(), branch: 'main', path: 'content.json', ...saved, token, remember: !!localStorage.getItem('hdy_gh_token') };
}
let GH = getGh();

async function gh(method, path, body) {
  const res = await fetch(`https://api.github.com/repos/${GH.owner}/${GH.repo}${path}`, {
    method,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${GH.token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      ...(body ? { 'Content-Type': 'application/json' } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });
  if (!res.ok) {
    let msg = ''; try { msg = (await res.json()).message; } catch {}
    const err = new Error(msg || res.statusText); err.status = res.status; throw err;
  }
  return res.status === 204 ? null : res.json();
}
function ghError(e) {
  if (e.status === 401) return 'Token không hợp lệ hoặc đã hết hạn. Hãy tạo token mới.';
  if (e.status === 403) return 'Token chưa có quyền ghi. Kiểm tra mục Contents đã chọn "Read and write" chưa.';
  if (e.status === 404) return `Không tìm thấy kho ${GH.owner}/${GH.repo} (nhánh ${GH.branch}) hoặc token chưa được cấp quyền cho kho này.`;
  if (e.status === 409 || e.status === 422) return 'Kho vừa có thay đổi khác. Bấm "Thêm → Tải lại bản mới nhất" rồi thử lại.';
  if (e instanceof TypeError) return 'Không kết nối được tới GitHub. Kiểm tra mạng rồi thử lại.';
  return 'Lỗi từ GitHub: ' + e.message;
}

/* base64 an toàn cho tiếng Việt */
function bytesToB64(bytes) {
  let s = ''; const CH = 0x8000;
  for (let i = 0; i < bytes.length; i += CH) s += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
  return btoa(s);
}
const textToB64 = t => bytesToB64(new TextEncoder().encode(t));
const b64ToText = b => new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\s/g, '')), c => c.charCodeAt(0)));

/* ---------------- Tải nội dung ---------------- */
async function loadContent() {
  setStatus('Đang tải nội dung…');
  if (GH.token) {
    try {
      const f = await gh('GET', `/contents/${encodeURI(GH.path)}?ref=${encodeURIComponent(GH.branch)}`);
      applyLoaded(JSON.parse(b64ToText(f.content)), f.sha, 'github');
      return;
    } catch (e) {
      toast(ghError(e) + ' Đang dùng bản trên máy.', true);
    }
  }
  try {
    const r = await fetch('../content.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error(r.status);
    applyLoaded(await r.json(), null, 'local');
  } catch {
    setStatus('Không tải được content.json', 'err');
    $('#fields').innerHTML = '<p class="msg err">Không đọc được file content.json. Hãy mở trang admin qua máy chủ web (không mở trực tiếp file), hoặc kết nối GitHub.</p>';
  }
}
function applyLoaded(data, sha, src) {
  content = data; baseContent = clone(data); baseJson = JSON.stringify(data); baseSha = sha; source = src;
  Object.keys(pending).forEach(k => delete pending[k]);
  renderSidebar(); renderEditor(); pushPreview(); updateStatus(); checkDraft();
}

/* ---------------- Bản nháp tự lưu ---------------- */
let draftTimer;
function saveDraft() {
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => {
    if (!isDirty()) return localStorage.removeItem('hdy_draft');
    try { localStorage.setItem('hdy_draft', JSON.stringify({ content, at: Date.now() })); } catch {}
  }, 600);
}
function checkDraft() {
  const d = JSON.parse(localStorage.getItem('hdy_draft') || 'null');
  if (!d || JSON.stringify(d.content) === baseJson) { localStorage.removeItem('hdy_draft'); return; }
  $('#draftTime').textContent = new Date(d.at).toLocaleString('vi-VN');
  $('#draftBanner').hidden = false;
  $('#draftRestore').onclick = () => { content = d.content; $('#draftBanner').hidden = true; changed(true); toast('Đã khôi phục bản nháp. Ảnh tải lên trước đó (nếu có) cần tải lại.'); };
  $('#draftDiscard').onclick = () => { localStorage.removeItem('hdy_draft'); $('#draftBanner').hidden = true; };
}

/* ---------------- Trạng thái lưu ---------------- */
const isDirty = () => JSON.stringify(content) !== baseJson || Object.keys(pending).length > 0;
function setStatus(text, cls = '') {
  const s = $('#status'); s.className = 'status ' + cls; $('.status__text', s).textContent = text;
}
function updateStatus() {
  const where = source === 'github' ? `GitHub · ${GH.repo}/${GH.path}` : 'file trên máy (chưa kết nối GitHub)';
  if (isDirty()) setStatus('Có thay đổi chưa lưu', 'dirty');
  else setStatus('Đã đồng bộ – ' + where, 'ok');
  $('#btnGithub').classList.toggle('gh-on', source === 'github');
  $('#btnSave').textContent = GH.token ? 'Lưu & đăng lên' : 'Lưu';
  // đánh dấu phần đã sửa
  $$('.sidebar button[data-id]').forEach(b => {
    const sec = SCHEMA.find(s => s.id === b.dataset.id);
    const dirty = sec.fields.some(f => {
      const p = pathOf(sec, f.k);
      const a = p.reduce((o, k) => o?.[k], content), z = p.reduce((o, k) => o?.[k], baseContent);
      return JSON.stringify(a) !== JSON.stringify(z);
    });
    const tag = $('.changed', b); if (tag) tag.hidden = !dirty;
  });
}
function changed(full) {
  if (full) { renderSidebar(); renderEditor(); }
  updateStatus(); schedulePreview(); saveDraft();
}

/* ---------------- Thanh bên ---------------- */
function renderSidebar() {
  const sb = $('#sidebar'); sb.innerHTML = '';
  let g = '';
  SCHEMA.forEach(sec => {
    if (sec.group !== g) { g = sec.group; sb.insertAdjacentHTML('beforeend', `<h3>${esc(g)}</h3>`); }
    const hidden = sec.fields.some(f => f.t === 'show') && content?.[sec.base]?.show === false;
    sb.insertAdjacentHTML('beforeend', `<button data-id="${sec.id}" class="${sec.id === current ? 'on' : ''}">
      <span class="ico">${sec.icon}</span><span>${esc(sec.label)}</span>
      ${hidden ? '<span class="hidden-tag">Đang ẩn</span>' : ''}<span class="changed" hidden></span></button>`);
  });
}
$('#sidebar').addEventListener('click', e => {
  const b = e.target.closest('button[data-id]'); if (!b) return;
  current = b.dataset.id;
  $$('#sidebar button').forEach(x => x.classList.toggle('on', x === b));
  renderEditor(); updateStatus();
  pushPreview(true);
  $('#editor').scrollTop = 0;
});

/* ---------------- Trình sửa ---------------- */
function renderEditor() {
  const sec = SCHEMA.find(s => s.id === current);
  $('#editorGroup').textContent = sec.group;
  $('#editorTitle').textContent = sec.label;
  $('#editorDesc').textContent = sec.desc || '';
  const box = $('#fields'); box.innerHTML = '';
  if (!content) return;
  sec.fields.forEach(f => box.appendChild(fieldEl(f, pathOf(sec, f.k))));
}

let uid = 0;
function fieldEl(f, path) {
  const id = 'f' + (++uid);
  const val = getAt(path);
  const wrap = document.createElement('div');
  wrap.className = 'f';
  const hint = f.h ? `<small class="hint">${esc(f.h)}</small>` : '';
  const set = v => { setAt(path, v); changed(); };

  switch (f.t) {
    case 'show': {
      wrap.innerHTML = `<label class="switch switch--show"><input type="checkbox" id="${id}" ${val !== false ? 'checked' : ''}><span><b>Hiển thị phần này trên trang</b>${hint}</span></label>`;
      $('input', wrap).onchange = e => { set(e.target.checked); renderSidebar(); updateStatus(); };
      break;
    }
    case 'bool': {
      wrap.innerHTML = `<label class="switch"><input type="checkbox" id="${id}" ${val ? 'checked' : ''}><span>${esc(f.l)}</span></label>${hint}`;
      $('input', wrap).onchange = e => set(e.target.checked);
      break;
    }
    case 'text': case 'url': case 'datetime': {
      const type = f.t === 'datetime' ? 'datetime-local' : f.t === 'url' ? 'url' : 'text';
      const dl = f.list ? `<datalist id="${id}-dl">${f.list.map(o => `<option value="${esc(o)}">`).join('')}</datalist>` : '';
      wrap.innerHTML = `<label class="lbl" for="${id}">${esc(f.l)}</label><input type="${type}" id="${id}" ${f.list ? `list="${id}-dl"` : ''}>${dl}${hint}`;
      const inp = $('input', wrap); inp.value = val ?? '';
      inp.oninput = e => set(e.target.value);
      break;
    }
    case 'md': case 'textarea': {
      wrap.innerHTML = `<label class="lbl" for="${id}">${esc(f.l)}</label><textarea id="${id}" rows="3"></textarea>${f.t === 'md' ? `<small class="hint">${MD}${f.h ? ' ' + esc(f.h) : ''}</small>` : hint}`;
      const ta = $('textarea', wrap); ta.value = val ?? '';
      ta.oninput = e => { set(e.target.value); autoGrow(ta); };
      requestAnimationFrame(() => autoGrow(ta));
      break;
    }
    case 'image': case 'video':
      wrap.appendChild(mediaField(f, path, val, hint)); break;
    case 'strings':
      wrap.appendChild(stringsField(f, path, val, hint)); break;
    case 'list':
      wrap.appendChild(listField(f, path, val, hint)); break;
    case 'images':
      wrap.appendChild(imagesField(f, path, val, hint)); break;
  }
  return wrap;
}
function autoGrow(ta) { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight + 2, 400) + 'px'; }

/* --- ảnh / video đơn --- */
function mediaField(f, path, val, hint) {
  const el = document.createElement('div');
  const isVid = f.t === 'video';
  el.innerHTML = `<span class="lbl">${esc(f.l)}</span>
    <div class="img-field">
      <div class="thumb">${isVid ? '🎬' : '🖼️'}</div>
      <div class="r">
        <input type="url" placeholder="Dán link ${isVid ? 'video' : 'ảnh'} hoặc tải lên">
        <div class="btns">
          <button type="button" class="tbtn tbtn--sm up">Tải ${isVid ? 'video' : 'ảnh'} lên</button>
          <button type="button" class="tbtn tbtn--sm clr">Xoá</button>
        </div>
        <span class="pending-tag" hidden>Chưa lưu – sẽ được đăng khi bạn bấm Lưu</span>
        ${hint}
      </div>
    </div>`;
  const inp = $('input', el), thumb = $('.thumb', el), tag = $('.pending-tag', el);
  const show = v => {
    inp.value = v || '';
    tag.hidden = !pending[v];
    if (!isVid) { thumb.style.backgroundImage = v ? `url("${viewUrl(v).replace(/"/g, '%22')}")` : ''; thumb.textContent = v ? '' : '🖼️'; }
  };
  show(val);
  inp.oninput = () => { setAt(path, inp.value.trim()); show(inp.value.trim()); changed(); };
  $('.clr', el).onclick = () => { setAt(path, ''); show(''); changed(); };
  $('.up', el).onclick = () => pickFiles(isVid ? 'video/mp4,video/webm' : 'image/*', false, async ([file]) => {
    const p = await addUpload(file, isVid); if (!p) return;
    setAt(path, p); show(p); changed();
  });
  return el;
}

/* --- danh sách chữ --- */
function stringsField(f, path, val, hint) {
  const arr = Array.isArray(val) ? val : [];
  if (!Array.isArray(val)) setAt(path, arr);
  const el = document.createElement('div');
  el.className = 'group';
  el.innerHTML = `<div class="group__head"><b>${esc(f.l)}</b><span class="muted small">${arr.length} mục</span></div><div class="items"></div>
    <button type="button" class="add">+ Thêm dòng</button>${f.md ? `<small class="hint">${MD}</small>` : ''}${hint}`;
  const items = $('.items', el);
  const redraw = () => {
    items.innerHTML = '';
    $('.group__head span', el).textContent = arr.length + ' mục';
    arr.forEach((s, i) => {
      const row = document.createElement('div'); row.className = 'srow';
      row.innerHTML = `${f.long ? '<textarea rows="3"></textarea>' : '<input type="text">'}
        <button type="button" class="ibtn" title="Lên" ${i === 0 ? 'disabled' : ''}>↑</button>
        <button type="button" class="ibtn" title="Xuống" ${i === arr.length - 1 ? 'disabled' : ''}>↓</button>
        <button type="button" class="ibtn del" title="Xoá">✕</button>`;
      const inp = row.firstElementChild; inp.value = s;
      inp.classList.add('f-in'); inp.style.cssText = 'border:1px solid var(--line);border-radius:8px;padding:8px 10px;width:100%;background:#fff';
      inp.oninput = () => { arr[i] = inp.value; if (f.long) autoGrow(inp); changed(); };
      if (f.long) requestAnimationFrame(() => autoGrow(inp));
      const [up, down, del] = $$('.ibtn', row);
      up.onclick = () => { [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; redraw(); changed(); };
      down.onclick = () => { [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; redraw(); changed(); };
      del.onclick = () => { if (arr[i] && !confirm('Xoá dòng này?')) return; arr.splice(i, 1); redraw(); changed(); };
      items.appendChild(row);
    });
  };
  $('.add', el).onclick = () => { arr.push(''); redraw(); changed(); $$('.srow', items).pop()?.firstElementChild.focus(); };
  redraw();
  return el;
}

/* --- danh sách đối tượng --- */
function blankItem(fields) {
  const o = {};
  fields.forEach(f => (o[f.k] = f.t === 'bool' ? false : (f.t === 'strings' || f.t === 'list' || f.t === 'images') ? [] : ''));
  return o;
}
function listField(f, path, val, hint) {
  const arr = Array.isArray(val) ? val : [];
  if (!Array.isArray(val)) setAt(path, arr);
  const key = path.join('.');
  const el = document.createElement('div');
  el.className = 'group';
  el.innerHTML = `<div class="group__head"><b>${esc(f.l)}</b><span class="muted small"></span></div><div class="items"></div>
    <button type="button" class="add">+ Thêm mục</button>${hint}`;
  const items = $('.items', el);
  const redraw = () => {
    items.innerHTML = '';
    $('.group__head span', el).textContent = arr.length + ' mục';
    arr.forEach((it, i) => {
      const ik = key + '#' + i;
      const card = document.createElement('div');
      card.className = 'item' + (openItems.has(ik) ? ' open' : '');
      const title = () => (it[f.itemTitle] || '').toString().replace(/\*/g, '') || `Mục ${i + 1} (chưa có tên)`;
      card.innerHTML = `<div class="item__head" role="button" tabindex="0" aria-expanded="${openItems.has(ik)}">
          <span class="caret">▶</span><span class="t"></span>
          <button type="button" class="ibtn" title="Lên" ${i === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" class="ibtn" title="Xuống" ${i === arr.length - 1 ? 'disabled' : ''}>↓</button>
          <button type="button" class="ibtn" title="Nhân bản">⧉</button>
          <button type="button" class="ibtn del" title="Xoá">✕</button>
        </div><div class="item__body"></div>`;
      $('.t', card).textContent = title();
      const body = $('.item__body', card);
      f.fields.forEach(sf => body.appendChild(fieldEl(sf, [...path, i, sf.k])));
      body.addEventListener('input', () => ($('.t', card).textContent = title()));
      const head = $('.item__head', card);
      const toggle = () => { card.classList.toggle('open'); const o = card.classList.contains('open'); o ? openItems.add(ik) : openItems.delete(ik); head.setAttribute('aria-expanded', o); };
      head.onclick = e => { if (!e.target.closest('.ibtn')) toggle(); };
      head.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === head) { e.preventDefault(); toggle(); } };
      const [up, down, dup, del] = $$('.item__head .ibtn', card);
      const moveOpen = (a, b) => { const A = openItems.has(key + '#' + a), B = openItems.has(key + '#' + b); openItems.delete(key + '#' + a); openItems.delete(key + '#' + b); if (A) openItems.add(key + '#' + b); if (B) openItems.add(key + '#' + a); };
      up.onclick = () => { [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; moveOpen(i, i - 1); redraw(); changed(); };
      down.onclick = () => { [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; moveOpen(i, i + 1); redraw(); changed(); };
      dup.onclick = () => { arr.splice(i + 1, 0, clone(it)); openItems.add(key + '#' + (i + 1)); redraw(); changed(); };
      del.onclick = () => { if (!confirm(`Xoá "${title()}"?`)) return; arr.splice(i, 1); [...openItems].filter(x => x.startsWith(key + '#')).forEach(x => openItems.delete(x)); redraw(); changed(); };
      items.appendChild(card);
    });
  };
  $('.add', el).onclick = () => { arr.push(blankItem(f.fields)); openItems.add(key + '#' + (arr.length - 1)); redraw(); changed(); };
  redraw();
  return el;
}

/* --- thư viện ảnh --- */
function imagesField(f, path, val, hint) {
  const arr = Array.isArray(val) ? val : [];
  if (!Array.isArray(val)) setAt(path, arr);
  const el = document.createElement('div');
  el.className = 'group';
  el.innerHTML = `<div class="group__head"><b>${esc(f.l)}</b><span class="muted small"></span></div>
    <div class="gal"></div>
    <div class="gal-actions">
      <button type="button" class="tbtn tbtn--sm tbtn--primary up">Tải ảnh lên (chọn nhiều)</button>
      <input type="url" placeholder="…hoặc dán link ảnh rồi Enter">
    </div>${hint}`;
  const gal = $('.gal', el);
  const redraw = () => {
    $('.group__head span', el).textContent = arr.length + ' ảnh';
    gal.innerHTML = '';
    arr.forEach((u, i) => {
      const d = document.createElement('div'); d.className = 'gal__item';
      d.style.backgroundImage = `url("${viewUrl(u.replace(/\/s\d+x\d+\//, '/s200x200/')).replace(/"/g, '%22')}")`;
      d.innerHTML = `<span class="num">${i + 1}</span>${pending[u] ? '<span class="pending">Mới</span>' : ''}
        <div class="tools"><button type="button" title="Sang trái" ${i === 0 ? 'disabled' : ''}>←</button>
        <button type="button" title="Xoá ảnh">🗑</button>
        <button type="button" title="Sang phải" ${i === arr.length - 1 ? 'disabled' : ''}>→</button></div>`;
      const [l, del, r] = $$('button', d);
      l.onclick = () => { [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; redraw(); changed(); };
      r.onclick = () => { [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; redraw(); changed(); };
      del.onclick = () => { if (!confirm(`Xoá ảnh số ${i + 1} khỏi thư viện?`)) return; arr.splice(i, 1); redraw(); changed(); };
      gal.appendChild(d);
    });
  };
  const urlIn = $('input', el);
  urlIn.onkeydown = e => {
    if (e.key !== 'Enter') return; e.preventDefault();
    const v = urlIn.value.trim(); if (!v) return;
    arr.push(v); urlIn.value = ''; redraw(); changed();
  };
  $('.up', el).onclick = () => pickFiles('image/*', true, async files => {
    for (const file of files) { const p = await addUpload(file, false); if (p) arr.push(p); }
    redraw(); changed();
  });
  redraw();
  return el;
}

/* ---------------- Tải file lên ---------------- */
function pickFiles(accept, multiple, cb) {
  if (!GH.token) {
    toast('Cần kết nối GitHub để tải file lên. Bạn vẫn có thể dán link ảnh.', true);
    return openGh();
  }
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = accept; inp.multiple = multiple;
  inp.onchange = () => inp.files.length && cb([...inp.files]);
  inp.click();
}
const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase()
  .replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'file';
async function addUpload(file, isVideo) {
  try {
    let blob = file, ext = (file.name.split('.').pop() || '').toLowerCase();
    if (isVideo) {
      if (file.size > 25 * 1024 * 1024) { toast('Video quá lớn (tối đa 25 MB). Hãy nén video hoặc dán link YouTube/Drive… dạng .mp4.', true); return null; }
    } else {
      if (!file.type.startsWith('image/')) { toast('File này không phải ảnh.', true); return null; }
      if (file.type !== 'image/gif' && file.type !== 'image/svg+xml') {
        const r = await shrinkImage(file); blob = r.blob; ext = r.ext;
      }
    }
    const d = new Date(), stamp = d.toISOString().slice(0, 10).replace(/-/g, '') + '-' + d.getTime().toString(36);
    const path = `assets/uploads/${stamp}-${slug(file.name)}.${ext}`;
    const b64 = bytesToB64(new Uint8Array(await blob.arrayBuffer()));
    pending[path] = { b64 };
    previews[path] = URL.createObjectURL(blob);
    toast(`Đã thêm "${file.name}" (${(blob.size / 1024 / 1024).toFixed(1)} MB). Bấm Lưu để đăng lên.`);
    return path;
  } catch (e) {
    console.error(e); toast('Không đọc được file: ' + file.name, true); return null;
  }
}
// Thu nhỏ ảnh lớn (tối đa 1800px) để trang tải nhanh
async function shrinkImage(file) {
  const MAX = 1800;
  const img = await createImageBitmap(file);
  const scale = Math.min(1, MAX / Math.max(img.width, img.height));
  const isPng = file.type === 'image/png';
  if (scale === 1 && file.size < 900 * 1024) return { blob: file, ext: isPng ? 'png' : (file.type === 'image/webp' ? 'webp' : 'jpg') };
  const c = document.createElement('canvas');
  c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  const type = isPng ? 'image/png' : 'image/jpeg';
  const blob = await new Promise(r => c.toBlob(r, type, 0.85));
  return { blob, ext: isPng ? 'png' : 'jpg' };
}

/* ---------------- Lưu ---------------- */
function changedSections() {
  return SCHEMA.filter(sec => sec.fields.some(f => {
    const p = pathOf(sec, f.k);
    return JSON.stringify(p.reduce((o, k) => o?.[k], content)) !== JSON.stringify(p.reduce((o, k) => o?.[k], baseContent));
  })).map(s => s.label);
}
let saving = false;
async function save() {
  if (saving || !content) return;
  if (!GH.token) {
    if (confirm('Chưa kết nối GitHub nên không thể đăng trực tiếp lên website.\n\nBấm OK để tải file content.json về máy (rồi tự thay vào thư mục website), hoặc Huỷ để kết nối GitHub.')) download();
    else openGh();
    return;
  }
  if (!isDirty()) return toast('Không có thay đổi nào để lưu.');
  saving = true; const btn = $('#btnSave'); btn.disabled = true; btn.textContent = 'Đang lưu…';
  setStatus('Đang lưu lên GitHub…', 'dirty');
  try {
    // 1. Kiểm tra có ai sửa content.json sau khi mình tải về không
    let remoteSha = null;
    try { remoteSha = (await gh('GET', `/contents/${encodeURI(GH.path)}?ref=${encodeURIComponent(GH.branch)}`)).sha; }
    catch (e) { if (e.status !== 404) throw e; }
    if (baseSha && remoteSha && remoteSha !== baseSha &&
        !confirm('Nội dung trên GitHub đã thay đổi sau khi bạn mở trang này (có thể do người khác sửa).\n\nOK = ghi đè bằng bản của bạn. Huỷ = dừng lại để kiểm tra.')) {
      throw Object.assign(new Error('cancel'), { cancelled: true });
    }
    // 2. Tạo 1 commit gồm content.json + các file mới
    const ref = await gh('GET', `/git/ref/heads/${encodeURIComponent(GH.branch)}`);
    const parent = await gh('GET', `/git/commits/${ref.object.sha}`);
    const files = [{ path: GH.path, b64: textToB64(JSON.stringify(content, null, 2) + '\n') }];
    const used = JSON.stringify(content);
    Object.entries(pending).forEach(([p, v]) => { if (used.includes(p)) files.push({ path: p, b64: v.b64 }); });
    const tree = [];
    for (const f of files) {
      const blob = await gh('POST', '/git/blobs', { content: f.b64, encoding: 'base64' });
      tree.push({ path: f.path, mode: '100644', type: 'blob', sha: blob.sha });
      if (f.path === GH.path) f.sha = blob.sha;
    }
    const newTree = await gh('POST', '/git/trees', { base_tree: parent.tree.sha, tree });
    const secs = changedSections();
    const msg = `Cập nhật nội dung: ${secs.length ? secs.join(', ') : 'trang web'}` +
      (files.length > 1 ? `\n\nThêm ${files.length - 1} file ảnh/video.` : '') + '\n\n(Lưu từ trang quản trị)';
    const commit = await gh('POST', '/git/commits', { message: msg, tree: newTree.sha, parents: [ref.object.sha] });
    await gh('PATCH', `/git/refs/heads/${encodeURIComponent(GH.branch)}`, { sha: commit.sha });

    baseSha = files[0].sha; baseJson = JSON.stringify(content); baseContent = clone(content); source = 'github';
    Object.keys(pending).forEach(k => delete pending[k]);
    localStorage.removeItem('hdy_draft');
    renderEditor(); updateStatus();
    toast('Đã lưu! Website sẽ cập nhật sau khoảng 1–2 phút.');
  } catch (e) {
    if (e.cancelled) { updateStatus(); toast('Đã dừng lưu. Bạn có thể tải lại bản mới nhất để xem thay đổi.'); }
    else { console.error(e); setStatus('Lưu thất bại', 'err'); toast(ghError(e), true); }
  } finally {
    saving = false; btn.disabled = false; updateStatus();
  }
}
$('#btnSave').onclick = save;
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); save(); }
  if (e.key === 'Escape') { $$('.modal:not([hidden])').forEach(m => (m.hidden = true)); $('#moreMenu').hidden = true; }
});
window.addEventListener('beforeunload', e => { if (isDirty()) { e.preventDefault(); e.returnValue = ''; } });

/* ---------------- Tải xuống / nhập file ---------------- */
function download() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(content, null, 2) + '\n'], { type: 'application/json' }));
  a.download = 'content.json'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  if (Object.keys(pending).length) toast('Lưu ý: ảnh vừa tải lên chưa có trong file này – hãy bấm Lưu khi đã kết nối GitHub.', true);
}
$('#importFile').onchange = async e => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (typeof data !== 'object' || !data.site || !data.hero) throw new Error('Thiếu dữ liệu');
    if (!confirm('Thay toàn bộ nội dung đang sửa bằng nội dung trong file này?')) return;
    content = data; changed(true); toast('Đã nhập nội dung. Bấm Lưu để đăng lên.');
  } catch { toast('File không đúng định dạng content.json của trang.', true); }
};

/* ---------------- Menu "Thêm" ---------------- */
$('#btnMore').onclick = e => { const m = $('#moreMenu'); m.hidden = !m.hidden; e.currentTarget.setAttribute('aria-expanded', !m.hidden); };
document.addEventListener('click', e => { if (!e.target.closest('.menu')) $('#moreMenu').hidden = true; });
$('#moreMenu').onclick = e => {
  const act = e.target.closest('button')?.dataset.act; if (!act) return;
  $('#moreMenu').hidden = true;
  if (act === 'download') download();
  if (act === 'import') $('#importFile').click();
  if (act === 'reload') { if (!isDirty() || confirm('Tải lại sẽ bỏ các thay đổi chưa lưu. Tiếp tục?')) { localStorage.removeItem('hdy_draft'); loadContent(); } }
  if (act === 'revert') {
    if (!isDirty()) return toast('Không có thay đổi nào.');
    if (!confirm('Bỏ mọi thay đổi chưa lưu và quay về bản đã lưu gần nhất?')) return;
    content = clone(baseContent); Object.keys(pending).forEach(k => delete pending[k]);
    localStorage.removeItem('hdy_draft'); changed(true); toast('Đã bỏ các thay đổi.');
  }
};

/* ---------------- Kết nối GitHub ---------------- */
function openGh() {
  const f = $('#ghForm');
  ['owner', 'repo', 'branch', 'path', 'token'].forEach(k => (f[k].value = GH[k] || ''));
  f.remember.checked = GH.remember;
  $('#howtoRepo').textContent = GH.repo;
  $('details', f).open = !GH.token;
  $('#ghMsg').hidden = true;
  $('#ghDisconnect').hidden = !GH.token;
  $('#ghModal').hidden = false;
  (GH.token ? f.token : f.token).focus();
}
$('#btnGithub').onclick = openGh;
$('#ghModal').addEventListener('click', e => { if (e.target.id === 'ghModal' || e.target.closest('[data-close]')) $('#ghModal').hidden = true; });
$('#ghForm').onsubmit = async e => {
  e.preventDefault();
  const f = e.target, msg = $('#ghMsg');
  const next = { owner: f.owner.value.trim(), repo: f.repo.value.trim(), branch: f.branch.value.trim(), path: f.path.value.trim().replace(/^\//, ''), token: f.token.value.trim(), remember: f.remember.checked };
  if (!next.token) { msg.className = 'msg err'; msg.textContent = 'Hãy dán token vào ô Token.'; msg.hidden = false; return; }
  const prev = GH; GH = next;
  msg.className = 'msg'; msg.textContent = 'Đang kiểm tra…'; msg.hidden = false;
  try {
    const repo = await gh('GET', '');
    if (!repo.permissions?.push) throw Object.assign(new Error('no push'), { status: 403 });
    localStorage.setItem('hdy_gh', JSON.stringify({ owner: next.owner, repo: next.repo, branch: next.branch, path: next.path }));
    localStorage.removeItem('hdy_gh_token'); sessionStorage.removeItem('hdy_gh_token');
    (next.remember ? localStorage : sessionStorage).setItem('hdy_gh_token', next.token);
    msg.className = 'msg ok'; msg.textContent = 'Kết nối thành công!';
    const keep = isDirty() && confirm('Kết nối thành công. Giữ các thay đổi bạn đang sửa?\n\nOK = giữ và sửa tiếp. Huỷ = tải nội dung mới nhất từ GitHub.');
    $('#ghModal').hidden = true;
    if (keep) {
      const mine = content;
      await loadContent(); content = mine; changed(true);
    } else await loadContent();
  } catch (err) {
    GH = prev;
    msg.className = 'msg err'; msg.textContent = ghError(err);
  }
};
$('#ghDisconnect').onclick = () => {
  if (!confirm('Ngắt kết nối và xoá token khỏi máy này?')) return;
  localStorage.removeItem('hdy_gh_token'); sessionStorage.removeItem('hdy_gh_token');
  GH = getGh(); $('#ghModal').hidden = true; source = 'local'; updateStatus();
  toast('Đã ngắt kết nối GitHub.');
};

/* ---------------- Xem trước ---------------- */
const iframe = $('#previewIframe');
let previewReady = false, previewTimer;
window.addEventListener('message', e => {
  if (e.origin === location.origin && e.data?.type === 'hdy-preview-ready') { previewReady = true; pushPreview(true); }
});
function pushPreview(jump) {
  if (!previewReady || !content) return;
  const sec = SCHEMA.find(s => s.id === current);
  const images = {}; Object.keys(previews).forEach(k => (images[k] = previews[k]));
  iframe.contentWindow.postMessage({
    type: 'hdy-preview', content, images,
    scrollTo: jump ? (sec.anchor || null) : undefined,
    modal: sec.modal || null
  }, location.origin);
}
function schedulePreview() { clearTimeout(previewTimer); previewTimer = setTimeout(() => pushPreview(false), 250); }
$$('.seg button').forEach(b => b.onclick = () => {
  $$('.seg button').forEach(x => x.classList.toggle('on', x === b));
  $('#previewFrame').classList.toggle('mobile', b.dataset.device === 'mobile');
});
$('#btnShowPreview').onclick = () => $('#preview').classList.add('open');
$('#btnHidePreview').onclick = () => $('#preview').classList.remove('open');

/* ---------------- Toast ---------------- */
function toast(msg, err) {
  const t = $('#toast'); t.textContent = msg; t.classList.toggle('err', !!err); t.classList.add('show');
  clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), err ? 6000 : 3200);
}

loadContent();
