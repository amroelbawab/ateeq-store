const P = [
  {id:'layl', name:'عتيق الليل', cat:'شرقي', price:340, mat:'عود كمبودي · مسك · عنبر', notes:'ثبات ١٠ ساعات · مسائي', shape:'tall', glass:'#2b1a22', liquid:'#6b2536', badge:'الأكثر طلبًا'},
  {id:'dhahab', name:'عتيق الذهب', cat:'شرقي', price:420, mat:'زعفران · عنبر · صندل', notes:'ثبات ١٢ ساعة · دافئ', shape:'facet', glass:'#3a2a16', liquid:'#a5761f', badge:'فاخر'},
  {id:'ward', name:'ورد دمشقي', cat:'فرنسي', price:260, mat:'ورد · ليتشي · مسك أبيض', notes:'ثبات ٧ ساعات · نهاري', shape:'round', glass:'#3b1c28', liquid:'#b2496b'},
  {id:'misk', name:'مسك أبيض', cat:'مسك وورد', price:220, mat:'مسك أبيض · ياسمين', notes:'ثبات ٦ ساعات · ناعم', shape:'tall', glass:'#2a2630', liquid:'#cdbfae'},
  {id:'sandal', name:'صندل هندي', cat:'شرقي', price:300, mat:'صندل · بخور · فيتيفر', notes:'ثبات ٩ ساعات · خشبي', shape:'facet', glass:'#2c2118', liquid:'#8a5f31'},
  {id:'yasmin', name:'ياسمين غزة', cat:'مسك وورد', price:240, mat:'ياسمين · نيرولي · برغموت', notes:'ثبات ٧ ساعات · زهري', shape:'round', glass:'#1f2a22', liquid:'#c3b45e'},
  {id:'bakhoor', name:'بخور سلطاني', cat:'شرقي', price:520, mat:'عود · لبان · مِرّة', notes:'ثبات ١٤ ساعة · ثقيل', shape:'tall', glass:'#241a14', liquid:'#5b2f1c', badge:'إصدار محدود'},
  {id:'anbar', name:'عنبر ملكي', cat:'شرقي', price:480, mat:'عنبر · فانيلا · تونكا', notes:'ثبات ١١ ساعة · حلو', shape:'facet', glass:'#33231a', liquid:'#8d5a2a'},
  {id:'safar', name:'مجموعة السفر', cat:'هدايا', price:150, mat:'ثلاث عينات ١٠ مل', notes:'الليل · الذهب · ورد', shape:'round', glass:'#2a1b24', liquid:'#9c3f5b', badge:'هدية'}
];
const SIZES = [{k:'30', l:'٣٠ مل', f:.55}, {k:'50', l:'٥٠ مل', f:.8}, {k:'100', l:'١٠٠ مل', f:1}];
const FREE = 400, SHIP = 20, KEY = 'ateeq-cart-v2';
const AR = n => String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const money = n => AR(n) + ' ₪';
const $ = s => document.querySelector(s);

let cart = {};
try { cart = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { cart = {}; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };

let cur = 0, curSize = '50';

function bottle(p, w) {
  const glass = p.glass, liq = p.liquid, id = 'g' + p.id + (w || '');
  let body;
  if (p.shape === 'facet') body = `<path d="M56 78 L78 52 H122 L144 78 V268 a14 14 0 0 1-14 14 H70 a14 14 0 0 1-14-14 Z" fill="url(#${id})" stroke="rgba(240,226,198,.22)" stroke-width="1"/>`;
  else if (p.shape === 'round') body = `<rect x="48" y="58" width="104" height="212" rx="52" fill="url(#${id})" stroke="rgba(240,226,198,.22)" stroke-width="1"/>`;
  else body = `<rect x="56" y="52" width="88" height="228" rx="16" fill="url(#${id})" stroke="rgba(240,226,198,.22)" stroke-width="1"/>`;
  const labelY = p.shape === 'round' ? 168 : 176;
  return `<svg viewBox="0 0 200 300" role="img" aria-label="قارورة ${p.name}">
    <defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${glass}"/><stop offset=".45" stop-color="${liq}"/><stop offset="1" stop-color="${glass}"/>
      </linearGradient>
      <linearGradient id="${id}c" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#8f6d2c"/><stop offset=".4" stop-color="#f0e2c6"/><stop offset="1" stop-color="#a9803c"/>
      </linearGradient>
    </defs>
    <rect x="74" y="8" width="52" height="26" rx="5" fill="url(#${id}c)"/>
    <rect x="86" y="34" width="28" height="18" fill="url(#${id}c)" opacity=".85"/>
    ${body}
    <rect x="62" y="${labelY}" width="76" height="44" rx="3" fill="#f6efe0" opacity=".94"/>
    <text x="100" y="${labelY + 22}" text-anchor="middle" font-family="Amiri, serif" font-size="19" fill="#231607">عتيق</text>
    <text x="100" y="${labelY + 36}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="7" letter-spacing="2.4" fill="#6b5527">ATEEQ</text>
  </svg>`;
}

const priceFor = (p, k) => Math.round(p.price * SIZES.find(s => s.k === k).f);

function renderStage() {
  const p = P[cur];
  const notes = p.mat.split(' · ');
  $('#bottleWrap').innerHTML = bottle(p);
  $('#info').innerHTML = `
    <p class="cat">${p.cat}${p.badge ? ' · ' + p.badge : ''}</p>
    <h3>${p.name}</h3>
    <p class="notes-line">${p.notes}</p>
    <ul class="pyramid">
      <li><span>مقدمة</span><div>${notes[0] || '—'}</div></li>
      <li><span>قلب</span><div>${notes[1] || notes[0] || '—'}</div></li>
      <li><span>قاعدة</span><div>${notes[2] || notes[1] || notes[0] || '—'}</div></li>
    </ul>
    <div class="sizes" role="group" aria-label="الحجم">
      ${SIZES.map(s => `<button data-size="${s.k}" aria-pressed="${s.k === curSize}">${s.l}</button>`).join('')}
    </div>
    <div class="buy-row">
      <span class="big-price" id="stagePrice">${money(priceFor(p, curSize))}<small>للحجم المختار</small></span>
      <button class="add-main" id="stageAdd">أضف إلى الحقيبة</button>
    </div>`;
  $('#idx').textContent = AR(String(cur + 1).padStart(2, '0')) + ' / ' + AR(String(P.length).padStart(2, '0'));
  $('#index').innerHTML = P.map((x, i) => `<button role="tab" aria-selected="${i === cur}" data-i="${i}">
    <i style="background:${x.liquid}"></i>${x.name}</button>`).join('');
  $('#stageAdd').onclick = () => add(p.id, curSize, $('#stageAdd'));
}

function entries() {
  return Object.entries(cart).map(([k, q]) => {
    const [id, size] = k.split('|');
    const p = P.find(x => x.id === id);
    if (!p) return null;
    const s = SIZES.find(s => s.k === size) || SIZES[1];
    return { key: k, p, size: s, q, unit: priceFor(p, s.k) };
  }).filter(Boolean);
}
const count = () => entries().reduce((s, e) => s + e.q, 0);
const subtotal = () => entries().reduce((s, e) => s + e.q * e.unit, 0);

function add(id, size, btn) {
  const k = id + '|' + size;
  cart[k] = (cart[k] || 0) + 1;
  save(); paint();
  if (btn) { btn.textContent = 'أُضيف ✓'; btn.classList.add('done'); setTimeout(() => { btn.textContent = 'أضف إلى الحقيبة'; btn.classList.remove('done'); }, 1300); }
}

function paint() {
  const n = count();
  $('#cnt').textContent = AR(n);
  document.title = (n ? '(' + AR(n) + ') ' : '') + 'عتيق — دار عطور من غزة';
  renderCart();
}

function renderCart() {
  const es = entries(), body = $('#cartBody');
  if (!es.length) {
    body.innerHTML = `<div><p class="empty">الحقيبة فاضية. اختر عطرك من العرض.</p>
      <button class="submit" id="go">رجّعني للعطور</button></div>`;
    $('#go').onclick = closeCart;
    return;
  }
  const sub = subtotal(), ship = sub >= FREE ? 0 : SHIP;
  body.innerHTML = `
    <div class="cart-lines">
      ${es.map(e => `<div class="cl" data-key="${e.key}">
        <div class="th">${bottle(e.p, 't')}</div>
        <div>
          <h4>${e.p.name}</h4>
          <small>${e.size.l} · ${e.p.cat}</small>
          <div class="qty"><button data-act="dec" aria-label="أنقص">−</button><span>${AR(e.q)}</span><button data-act="inc" aria-label="زد">+</button></div>
          <button class="rm" data-act="rm">إزالة</button>
        </div>
        <div class="p">${money(e.unit * e.q)}</div>
      </div>`).join('')}
      <div class="note">${sub >= FREE ? 'التوصيل مجاني ✓' : 'باقي ' + money(FREE - sub) + ' للتوصيل المجاني'}</div>
      <div class="sum"><span>المجموع</span><span>${money(sub)}</span></div>
      <div class="sum"><span>التوصيل</span><span>${ship ? money(ship) : 'مجاني'}</span></div>
      <div class="sum total"><span>الإجمالي</span><span>${money(sub + ship)}</span></div>
    </div>
    <form class="co" id="co">
      <h3>إتمام الطلب (تجريبي)</h3>
      <div class="field"><label for="nm">الاسم</label><input id="nm" required placeholder="الاسم الكامل"></div>
      <div class="field"><label for="ph">الجوال</label><input id="ph" required inputmode="tel" placeholder="05X XXX XXXX"></div>
      <div class="field"><label for="ar">المنطقة</label>
        <select id="ar" required><option value="">اختر المنطقة</option>
          <option>غزة</option><option>جباليا</option><option>دير البلح</option><option>خان يونس</option><option>رفح</option></select>
      </div>
      <div class="field"><label>الدفع</label>
        <div class="pays"><label class="pay"><input type="radio" name="pay" checked> عند الاستلام</label><label class="pay"><input type="radio" name="pay"> محفظة</label></div>
      </div>
      <button class="submit" type="submit">تأكيد الطلب · ${money(sub + ship)}</button>
    </form>`;
  body.querySelectorAll('[data-act]').forEach(b => {
    b.onclick = () => {
      const key = b.closest('.cl').dataset.key, act = b.dataset.act;
      if (act === 'inc') cart[key]++;
      if (act === 'dec') { cart[key]--; if (cart[key] <= 0) delete cart[key]; }
      if (act === 'rm') delete cart[key];
      save(); paint();
    };
  });
  $('#co').onsubmit = ev => {
    ev.preventDefault();
    const nm = $('#nm').value.trim(), ph = $('#ph').value.trim(), ar = $('#ar').value;
    if (!nm || !ph || !ar) return;
    const total = money(sub + ship);
    const order = 'ATQ-' + AR(String(Math.floor(Math.random() * 9000) + 1000));
    cart = {}; save(); paint();
    body.innerHTML = `<div class="done"><strong>تم استلام طلبك يا ${nm}</strong>
      رقم الطلب ${order} · ${total}<br>التوصيل إلى ${ar} خلال ٢٤ ساعة، وسنتصل على ${ph} قبل الوصول.<br><br>
      <em>هذا متجر تجريبي للعرض — لا يُنفَّذ طلب حقيقي.</em></div>
      <button class="submit" id="again" style="margin-top:14px">رجّعني للعطور</button>`;
    $('#again').onclick = closeCart;
  };
}

function openCart() { $('#cart').classList.add('on'); $('#cart').setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
function closeCart() { $('#cart').classList.remove('on'); $('#cart').setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }

$('#bagBtn').onclick = openCart;
$('#closeCart').onclick = closeCart;
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

$('#prev').onclick = () => { cur = (cur - 1 + P.length) % P.length; renderStage(); };
$('#next').onclick = () => { cur = (cur + 1) % P.length; renderStage(); };
$('#index').addEventListener('click', e => {
  const b = e.target.closest('button[data-i]');
  if (!b) return;
  cur = +b.dataset.i; renderStage();
  document.querySelector('.stage-grid').scrollIntoView({ behavior: 'smooth', block: 'center' });
});
$('#info').addEventListener('click', e => {
  const b = e.target.closest('button[data-size]');
  if (!b) return;
  curSize = b.dataset.size;
  $('#info').querySelectorAll('button[data-size]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  const p = P[cur];
  $('#stagePrice').innerHTML = money(priceFor(p, curSize)) + '<small>للحجم المختار</small>';
});
document.querySelector('[data-gift]').onclick = e => add('safar', '100', e.currentTarget);

renderStage(); paint();
