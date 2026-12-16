/* إمبِر · EMBER — storefront logic (no dependencies) */
(() => {
  'use strict';

  /* ---------------- data ---------------- */
  const CATS = [
    { id: 'burger',   name: 'برجر',       img: 'img/cat-burger.webp' },
    { id: 'pizza',    name: 'بيتزا',       img: 'img/cat-pizza.webp' },
    { id: 'chicken',  name: 'فراخ',        img: 'img/cat-chicken.webp' },
    { id: 'grill',    name: 'مشويات',      img: 'img/cat-grill.webp' },
    { id: 'pasta',    name: 'مكرونة',      img: 'img/cat-pasta.webp' },
    { id: 'sandwich', name: 'ساندوتشات',   img: 'img/cat-sandwich.webp' },
    { id: 'dessert',  name: 'حلويات',      img: 'img/cat-dessert.webp' },
    { id: 'drink',    name: 'مشروبات',     img: 'img/cat-drinks.webp' }
  ];

  const DISHES = [
    { id: 'ember-burger', name: 'إمبِر برجر', cat: 'burger', price: 180, rating: 4.9, pop: 1,
      img: 'img/dish-ember-burger.webp',
      desc: 'لحمة بلدي ١٨٠ جرام مشوية على الفحم، شيدر سايح، صوص إمبِر، وعيش بريوش.',
      ing: 'لحمة بلدي، شيدر، صوص إمبِر، مخلل، بصل، عيش بريوش' },
    { id: 'chicken-burger', name: 'برجر فراخ مقرمش', cat: 'burger', price: 150, rating: 4.7,
      img: 'img/dish-chicken-burger.webp',
      desc: 'صدر فراخ مقرمش، كول سلو، وصوص حار خفيف في عيش بريوش.',
      ing: 'صدر فراخ، بقسماط، كول سلو، صوص حار، عيش بريوش' },
    { id: 'pizza-margherita', name: 'بيتزا مارغريتا', cat: 'pizza', price: 160, rating: 4.6,
      img: 'img/dish-pizza-margherita.webp',
      desc: 'عجينة مخمّرة ٢٤ ساعة، صوص طماطم، موتزاريلا، وريحان طازة.',
      ing: 'عجينة، صوص طماطم، موتزاريلا، ريحان، زيت زيتون' },
    { id: 'pizza-pepperoni', name: 'بيتزا بيبروني', cat: 'pizza', price: 195, rating: 4.8,
      img: 'img/dish-pizza-pepperoni.webp',
      desc: 'بيبروني حار، موتزاريلا، وصوص طماطم متبّل في عجينة رقيقة.',
      ing: 'عجينة، صوص طماطم، موتزاريلا، بيبروني، أوريغانو' },
    { id: 'chicken-bucket', name: 'دلو فراخ مقرمش', cat: 'chicken', price: 220, rating: 4.7,
      img: 'img/dish-chicken-bucket.webp',
      desc: '٨ قطع فراخ بتتبيلة إمبِر، مقرمشة من برة وطرية من جوة.',
      ing: 'فراخ، تتبيلة إمبِر، بقسماط، بهارات' },
    { id: 'chicken-sandwich', name: 'ساندوتش فراخ', cat: 'sandwich', price: 120, rating: 4.5,
      img: 'img/dish-chicken-sandwich.webp',
      desc: 'فراخ مشوية، خس وطماطم، وصوص ثوم في عيش فينو طازة.',
      ing: 'فراخ مشوية، خس، طماطم، صوص ثوم، عيش فينو' },
    { id: 'kebab', name: 'كباب لحم', cat: 'grill', price: 320, rating: 4.9, pop: 1,
      img: 'img/dish-kebab.webp',
      desc: 'كباب لحمة بلدي على الفحم، مع عيش بلدي وسلطة وطحينة.',
      ing: 'لحمة بلدي مفرومة، بصل، بقدونس، بهارات، فحم طبيعي' },
    { id: 'kofta', name: 'كفتة مشوية', cat: 'grill', price: 240, rating: 4.8,
      img: 'img/dish-kofta.webp',
      desc: 'كفتة متتبّلة بالبقدونس والبصل، مشوية على الفحم ومقدّمة مع زبادي.',
      ing: 'لحمة مفرومة، بقدونس، بصل، بهارات، زبادي' },
    { id: 'shish-tawook', name: 'شيش طاووق', cat: 'grill', price: 260, rating: 4.8, pop: 1,
      img: 'img/dish-shish-tawook.webp',
      desc: 'صدور فراخ في تتبيلة زبادي وليمون، مشوية على أسياخ الفحم.',
      ing: 'صدور فراخ، زبادي، ليمون، ثوم، فلفل ألوان' },
    { id: 'alfredo', name: 'مكرونة ألفريدو', cat: 'pasta', price: 175, rating: 4.6,
      img: 'img/dish-alfredo.webp',
      desc: 'مكرونة في صوص كريمة وبارميزان، مع فراخ مشوية على الوش.',
      ing: 'مكرونة، كريمة، بارميزان، فراخ مشوية، فلفل أسود' },
    { id: 'shawarma', name: 'شاورما لحم', cat: 'sandwich', price: 140, rating: 4.7, pop: 1,
      img: 'img/dish-shawarma.webp',
      desc: 'شاورما لحمة متبّلة، طحينة ومخلل، ملفوفة في عيش صاج.',
      ing: 'لحمة شاورما، طحينة، مخلل، بصل، عيش صاج' },
    { id: 'cheesecake', name: 'تشيز كيك', cat: 'dessert', price: 90, rating: 4.9, pop: 1,
      img: 'img/dish-cheesecake.webp',
      desc: 'تشيز كيك بيسكوف بطبقة كريمة وكراميل خفيف على الوش.',
      ing: 'جبنة كريمي، بيسكوف، كريمة، كراميل، زبدة' },
    { id: 'lemon-mint', name: 'ليمون بالنعناع', cat: 'drink', price: 60, rating: 4.8,
      img: 'img/dish-lemon-mint.webp',
      desc: 'ليمون طازة ونعناع بلدي، تلج مجروش ورشة سكر.',
      ing: 'ليمون، نعناع، سكر، تلج' },
    { id: 'cola', name: 'مشروب غازي', cat: 'drink', price: 35, rating: 4.4,
      img: 'img/dish-cola.webp',
      desc: 'كولا أو سبرايت أو مياه غازية، ٣٣٠ مل، ساقعة.',
      ing: 'مشروب غازي ٣٣٠ مل' }
  ];

  const OFFER = { id: 'family-offer', name: 'عرض العيلة — مشويات مشكل لـ٤', price: 950, old: 1200,
    img: 'img/offer-family.webp', cat: 'grill' };

  const EXTRAS = {
    grill:    [{ n: 'عيش بلدي إضافي', p: 10 }, { n: 'سلطة بلدي', p: 15 }, { n: 'صوص ثوم', p: 10 }],
    burger:   [{ n: 'جبنة إضافية', p: 15 }, { n: 'بيكر إضافي', p: 30 }, { n: 'بطاطس مقلية', p: 25 }],
    sandwich: [{ n: 'جبنة إضافية', p: 15 }, { n: 'بطاطس مقلية', p: 25 }, { n: 'صوص حار', p: 10 }],
    pizza:    [{ n: 'جبنة إضافية', p: 20 }, { n: 'بيبروني إضافي', p: 25 }, { n: 'صوص حار', p: 10 }],
    chicken:  [{ n: 'صوص إمبِر', p: 10 }, { n: 'بطاطس مقلية', p: 25 }, { n: 'كول سلو', p: 20 }],
    pasta:    [{ n: 'فراخ إضافية', p: 40 }, { n: 'بارميزان', p: 10 }],
    dessert:  [], drink: []
  };

  const DELIVERY = 30;
  const WA = '201000000000';
  const LS = { cart: 'ember_cart', favs: 'ember_favs', user: 'ember_user' };

  /* ---------------- helpers ---------------- */
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const AR = n => Number(n).toLocaleString('ar-EG', { maximumFractionDigits: 0 });
  const ARd = n => Number(n).toLocaleString('ar-EG', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const money = n => AR(n) + ' ج.م';
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  const norm = s => (s || '').toString().toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim();
  const catName = id => (CATS.find(c => c.id === id) || {}).name || '';
  const dish = id => DISHES.find(d => d.id === id);

  let cart = store.get(LS.cart, []);
  let favs = store.get(LS.favs, []);
  let user = store.get(LS.user, null);
  let filter = 'all';
  let query = '';
  let activeDish = null;
  let dishQty = 1;

  /* ---------------- toast ---------------- */
  let toastT;
  const toast = msg => {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('is-on'), 2400);
  };

  /* ---------------- render: categories ---------------- */
  const renderCats = () => {
    $('#catsRow').innerHTML = CATS.map(c => `
      <button class="cat" data-cat="${c.id}" role="tab" aria-selected="false">
        <span class="cat__img"><img src="${c.img}" alt="${c.name}" loading="lazy" width="420" height="280"></span>
        <span>${c.name}</span>
      </button>`).join('');
  };

  /* ---------------- render: chips ---------------- */
  const renderChips = () => {
    const items = [{ id: 'all', name: 'الكل' }, { id: 'favs', name: 'المفضلة ♥' },
      ...CATS.map(c => ({ id: c.id, name: c.name }))];
    $('#chipsRow').innerHTML = items.map(c => `
      <button class="chip${filter === c.id ? ' is-on' : ''}" data-chip="${c.id}" role="tab"
        aria-selected="${filter === c.id}">${c.name}</button>`).join('');
  };

  /* ---------------- render: popular ---------------- */
  const renderPop = () => {
    const list = DISHES.filter(d => d.pop);
    const [first, ...rest] = list;
    $('#popRow').innerHTML = `
      <div class="pop__feature reveal" data-open="${first.id}" role="button" tabindex="0">
        <img src="${first.img}" alt="${first.name}" loading="lazy" width="760" height="570">
        <span class="pop__fb">
          <span>
            <h3>${first.name}</h3>
            <p>${first.desc}</p>
          </span>
          <span class="pop__price">${AR(first.price)} <small>ج.م</small></span>
        </span>
      </div>
      ${rest.map(d => `
        <div class="pop__item reveal" data-open="${d.id}" role="button" tabindex="0">
          <img src="${d.img}" alt="${d.name}" loading="lazy" width="152" height="152">
          <span class="n"><h4>${d.name}</h4><span>${catName(d.cat)} · ★ ${ARd(d.rating)}</span></span>
          <b>${AR(d.price)} <small>ج.م</small></b>
        </div>`).join('')}`;
    observeReveals();
  };

  /* ---------------- render: menu ---------------- */
  const visibleDishes = () => {
    const q = norm(query);
    return DISHES.filter(d => {
      if (filter === 'favs' && !favs.includes(d.id)) return false;
      if (filter !== 'all' && filter !== 'favs' && d.cat !== filter) return false;
      if (!q) return true;
      return norm(d.name).includes(q) || norm(d.desc).includes(q) ||
             norm(d.ing).includes(q) || norm(catName(d.cat)).includes(q);
    });
  };

  const dishCard = d => `
    <article class="dish reveal" data-id="${d.id}">
      <div class="dish__thumb">
        <button class="dish__open" data-open="${d.id}" aria-label="تفاصيل ${d.name}">
          <img src="${d.img}" alt="${d.name}" loading="lazy" width="760" height="570">
        </button>
        <button class="fav${favs.includes(d.id) ? ' is-on' : ''}" data-fav="${d.id}"
          aria-pressed="${favs.includes(d.id)}" aria-label="أضف ${d.name} للمفضلة">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-9.2A4 4 0 0 1 12 8a4 4 0 0 1 7 2.8C19 15.6 12 20 12 20Z"/></svg>
        </button>
      </div>
      <div class="dish__body">
        <div class="dish__top">
          <h3 class="dish__name">${d.name}</h3>
        </div>
        <p class="dish__desc">${d.desc}</p>
        <div class="dish__foot">
          <span class="dish__price">${AR(d.price)} <small>ج.م</small></span>
          <span class="stars"><i>★</i><b>${ARd(d.rating)}</b></span>
          <button class="dish__add" data-add="${d.id}" aria-label="أضف ${d.name} للسلة">+</button>
        </div>
      </div>
    </article>`;

  const renderMenu = () => {
    const list = visibleDishes();
    $('#menuGrid').innerHTML = list.map(dishCard).join('');
    $('#emptyState').hidden = list.length > 0;
    $('#menuCount').textContent = `${AR(list.length)} صنف`;
    observeReveals();
  };

  /* ---------------- cart ---------------- */
  const lineTotal = it => (it.price + it.extras.reduce((s, e) => s + e.p, 0)) * it.qty;
  const subtotal = () => cart.reduce((s, it) => s + lineTotal(it), 0);
  const fee = () => cart.length ? DELIVERY : 0;
  const total = () => subtotal() + fee();
  const count = () => cart.reduce((s, it) => s + it.qty, 0);

  const saveCart = () => { store.set(LS.cart, cart); syncCart(); };

  const syncCart = () => {
    const n = count();
    const b = $('#cartCount');
    b.textContent = AR(n);
    b.hidden = n === 0;
    b.classList.remove('pop');
    void b.offsetWidth;
    if (n) b.classList.add('pop');
    $('#cartTitleCount').textContent = n ? `(${AR(n)} صنف)` : '';
    $('#cartFoot').hidden = n === 0;
    $('#sumSub').textContent = money(subtotal());
    $('#sumFee').textContent = money(fee());
    $('#sumTotal').textContent = money(total());
    renderCartBody();
    renderMenu();
  };

  const renderCartBody = () => {
    const body = $('#cartBody');
    if (!cart.length) {
      body.innerHTML = `<div class="drawer__empty">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8V7a5 5 0 0 1 10 0v1h2.2l1 12.2a2 2 0 0 1-2 2.2H5.8a2 2 0 0 1-2-2.2L4.8 8H7Zm2 0h6V7a3 3 0 0 0-6 0v1Z"/></svg>
        السلة فاضية. اختار حاجة من المنيو.</div>`;
      return;
    }
    body.innerHTML = cart.map(it => `
      <div class="citem">
        <img src="${it.img}" alt="${it.name}" width="128" height="128">
        <div>
          <h4>${it.name}</h4>
          ${it.extras.length ? `<p class="ex">${it.extras.map(e => e.n).join(' · ')}</p>` : ''}
          <div class="citem__row">
            <span class="qty">
              <button data-dec="${it.key}" aria-label="أقل">−</button>
              <output>${AR(it.qty)}</output>
              <button data-inc="${it.key}" aria-label="أكتر">+</button>
            </span>
            <button class="citem__del" data-del="${it.key}">امسح</button>
            <span class="citem__price">${money(lineTotal(it))}</span>
          </div>
        </div>
      </div>`).join('');
  };

  const addToCart = (d, extras = [], qty = 1) => {
    const key = d.id + '|' + extras.map(e => e.n).sort().join(',');
    const found = cart.find(it => it.key === key);
    if (found) found.qty += qty;
    else cart.push({ key, id: d.id, name: d.name, price: d.price, img: d.img, qty, extras });
    saveCart();
    toast(`${d.name} اتضاف للسلة`);
  };

  /* ---------------- dish modal ---------------- */
  const openDish = id => {
    const d = dish(id);
    if (!d) return;
    activeDish = d; dishQty = 1;
    const ex = EXTRAS[d.cat] || [];
    $('#dishImg').src = d.img;
    $('#dishImg').alt = d.name;
    $('#dishCat').textContent = catName(d.cat);
    $('#dishTitle').textContent = d.name;
    $('#dishDesc').textContent = d.desc;
    $('#dishIng').textContent = d.ing;
    $('#dishStars').innerHTML = `<i>★</i><b>${ARd(d.rating)}</b>`;
    $('#dishExtras').innerHTML = ex.length
      ? ex.map((e, i) => `<label><input type="checkbox" data-ex="${i}"><span>${e.n}</span><em>+ ${AR(e.p)}</em></label>`).join('')
      : '';
    $('#dishExtras').parentElement.hidden = !ex.length;
    $('#dishQty').textContent = AR(1);
    updateDishPrice();
    openSheet('#dishModal');
  };

  const updateDishPrice = () => {
    if (!activeDish) return;
    const ex = EXTRAS[activeDish.cat] || [];
    const picked = $$('#dishExtras input:checked').map(i => ex[+i.dataset.ex]);
    const each = activeDish.price + picked.reduce((s, e) => s + e.p, 0);
    $('#dishPrice').textContent = money(each * dishQty);
  };

  /* ---------------- sheets ---------------- */
  const scrim = $('#scrim');
  let openEl = null;

  const lock = on => document.body.classList.toggle('is-locked', on);

  const openSheet = sel => {
    $('#toast').classList.remove('is-on');
    const el = $(sel);
    el.hidden = false;
    scrim.hidden = false;
    requestAnimationFrame(() => scrim.classList.add('is-on'));
    openEl = el;
    lock(true);
    const focusable = el.querySelector('input,textarea,button');
    if (focusable && window.innerWidth > 700) setTimeout(() => focusable.focus({ preventScroll: true }), 60);
  };

  const closeSheet = () => {
    if (!openEl) return;
    openEl.hidden = true;
    openEl = null;
    if (!$('#cartDrawer').classList.contains('is-open')) {
      scrim.classList.remove('is-on');
      setTimeout(() => { if (!openEl) scrim.hidden = true; }, 300);
      lock(false);
    }
  };

  const openCart = () => {
    $('#toast').classList.remove('is-on');
    $('#cartDrawer').classList.add('is-open');
    $('#cartDrawer').setAttribute('aria-hidden', 'false');
    scrim.hidden = false;
    requestAnimationFrame(() => scrim.classList.add('is-on'));
    lock(true);
  };
  const closeCart = () => {
    $('#cartDrawer').classList.remove('is-open');
    $('#cartDrawer').setAttribute('aria-hidden', 'true');
    if (!openEl) {
      scrim.classList.remove('is-on');
      setTimeout(() => { if (!openEl && !$('#cartDrawer').classList.contains('is-open')) scrim.hidden = true; }, 300);
      lock(false);
    }
  };

  /* ---------------- checkout ---------------- */
  const renderCoSum = () => {
    $('#coSum').innerHTML = `
      <div class="sum"><span>الإجمالي الفرعي</span><b>${money(subtotal())}</b></div>
      <div class="sum"><span>التوصيل</span><b>${money(fee())}</b></div>
      <div class="sum sum--total"><span>الإجمالي</span><b>${money(total())}</b></div>`;
  };

  const openCheckout = () => {
    if (!cart.length) { toast('السلة فاضية'); return; }
    $('#checkoutView').hidden = false;
    $('#doneView').hidden = true;
    $('#formErr').hidden = true;
    const f = $('#checkoutForm');
    f.reset();
    if (user) { f.name.value = user.name || ''; f.phone.value = user.phone || ''; }
    $$('.field').forEach(x => x.classList.remove('has-err'));
    renderCoSum();
    closeCart();
    openSheet('#checkoutModal');
  };

  const validPhone = v => /^(?:\+?20|0)?1[0125]\d{8}$/.test(v.replace(/[\s\-()]/g, ''));

  const showErr = (field, msg) => {
    const wrap = field.closest('.field');
    if (wrap) wrap.classList.add('has-err');
    const e = $('#formErr');
    e.textContent = msg; e.hidden = false;
  };

  $('#checkoutForm').addEventListener('submit', ev => {
    ev.preventDefault();
    const f = ev.target;
    $$('.field', f).forEach(x => x.classList.remove('has-err'));
    $('#formErr').hidden = true;
    const name = f.elements.namedItem('name').value.trim();
    const phone = f.elements.namedItem('phone').value.trim();
    const address = f.elements.namedItem('address').value.trim();
    if (name.length < 3) return showErr(f.elements.namedItem('name'), 'اكتب اسمك بالكامل.');
    if (!validPhone(phone)) return showErr(f.elements.namedItem('phone'), 'رقم الموبايل مش مظبوط. اكتبه بالشكل 01xxxxxxxxx.');
    if (address.length < 8) return showErr(f.elements.namedItem('address'), 'اكتب العنوان بالتفصيل: الشارع ورقم العمارة والدور.');

    const pay = f.querySelector('input[name="pay"]:checked').value;
    const orderNo = 'EMB-' + Math.floor(10000 + Math.random() * 89999);
    const lines = cart.map(it => `• ${it.name} × ${it.qty} — ${lineTotal(it)}`);
    const msg = [
      `طلب جديد — ${orderNo}`,
      ...lines,
      `التوصيل: ${fee()} جنيه`,
      `الإجمالي: ${total()} جنيه`,
      `الاسم: ${name}`,
      `الموبايل: ${phone}`,
      `العنوان: ${address}`,
      f.elements.namedItem('notes').value.trim() ? `ملاحظات: ${f.elements.namedItem('notes').value.trim()}` : '',
      pay === 'cod' ? 'الدفع: كاش عند الاستلام' : 'الدفع: هيتفق عليه على واتساب'
    ].filter(Boolean).join('\n');

    $('#orderNo').textContent = orderNo;
    $('#doneSum').innerHTML = `
      <div class="sum"><span>الإجمالي الفرعي</span><b>${money(subtotal())}</b></div>
      <div class="sum"><span>التوصيل</span><b>${money(fee())}</b></div>
      <div class="sum sum--total"><span>الإجمالي</span><b>${money(total())}</b></div>`;
    $('#waOrder').href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

    cart = [];
    store.set(LS.cart, cart);
    syncCart();
    $('#checkoutView').hidden = true;
    $('#doneView').hidden = false;
    $('#checkoutModal .sheet__panel').scrollTop = 0;
  });

  /* ---------------- account ---------------- */
  const renderAccount = () => {
    const on = !!user;
    $('#accForm').hidden = on;
    $('#accDone').hidden = !on;
    $('#accountLabel').textContent = on ? (user.name.split(' ')[0] || 'حسابي') : 'دخول';
    if (on) {
      $('#accName').textContent = user.name;
      $('#accPhone').textContent = user.phone;
    }
  };

  $('#accountForm').addEventListener('submit', ev => {
    ev.preventDefault();
    const f = ev.target;
    const name = f.elements.namedItem('name').value.trim(), phone = f.elements.namedItem('phone').value.trim();
    const e = $('#accErr');
    if (name.length < 3) { e.textContent = 'اكتب اسمك بالكامل.'; e.hidden = false; return; }
    if (!validPhone(phone)) { e.textContent = 'رقم الموبايل مش مظبوط.'; e.hidden = false; return; }
    e.hidden = true;
    user = { name, phone };
    store.set(LS.user, user);
    renderAccount();
    toast('تم تسجيل الدخول');
  });

  $('#accLogout').addEventListener('click', () => {
    user = null;
    store.set(LS.user, null);
    renderAccount();
    closeSheet();
    toast('خرجت من الحساب');
  });

  /* ---------------- events ---------------- */
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-open],[data-add],[data-fav],[data-cat],[data-chip],[data-inc],[data-dec],[data-del],[data-close],[data-cat-link]');
    if (!t) return;

    if (t.dataset.open) return openDish(t.dataset.open);
    if (t.dataset.add) { e.stopPropagation(); return addToCart(dish(t.dataset.add)); }

    if (t.dataset.fav) {
      e.stopPropagation();
      const id = t.dataset.fav;
      const i = favs.indexOf(id);
      if (i > -1) favs.splice(i, 1); else favs.push(id);
      store.set(LS.favs, favs);
      t.classList.toggle('is-on', i === -1);
      t.setAttribute('aria-pressed', String(i === -1));
      t.classList.add('beat');
      setTimeout(() => t.classList.remove('beat'), 460);
      if (filter === 'favs') renderMenu();
      return;
    }

    if (t.dataset.cat) {
      filter = filter === t.dataset.cat ? 'all' : t.dataset.cat;
      renderChips(); renderMenu(); syncCatCards();
      $('#menu').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (t.dataset.chip) {
      filter = t.dataset.chip;
      renderChips(); renderMenu(); syncCatCards();
      return;
    }

    if (t.dataset.inc) { const it = cart.find(x => x.key === t.dataset.inc); if (it) { it.qty++; saveCart(); } return; }
    if (t.dataset.dec) {
      const it = cart.find(x => x.key === t.dataset.dec);
      if (it) { it.qty--; if (it.qty < 1) cart = cart.filter(x => x !== it); saveCart(); }
      return;
    }
    if (t.dataset.del) { cart = cart.filter(x => x.key !== t.dataset.del); saveCart(); return; }
    if (t.hasAttribute('data-close')) { closeSheet(); return; }
    if (t.dataset.catLink) { filter = t.dataset.catLink; renderChips(); renderMenu(); syncCatCards(); return; }
  });

  const syncCatCards = () => {
    $$('.cat').forEach(c => {
      const on = filter === c.dataset.cat;
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-selected', String(on));
    });
  };

  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const t = e.target.closest('[data-open]');
    if (!t || t.tagName === 'BUTTON') return;
    e.preventDefault();
    openDish(t.dataset.open);
  });

  $('#dishModal').addEventListener('change', e => { if (e.target.matches('[data-ex]')) updateDishPrice(); });
  $('#dishModal').addEventListener('click', e => {
    const b = e.target.closest('[data-q]');
    if (!b) return;
    dishQty = Math.max(1, Math.min(20, dishQty + Number(b.dataset.q)));
    $('#dishQty').textContent = AR(dishQty);
    updateDishPrice();
  });
  $('#dishAdd').addEventListener('click', () => {
    if (!activeDish) return;
    const ex = EXTRAS[activeDish.cat] || [];
    const picked = $$('#dishExtras input:checked').map(i => ex[+i.dataset.ex]);
    addToCart(activeDish, picked, dishQty);
    closeSheet();
  });

  $('#cartBtn').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  $('#toCheckout').addEventListener('click', openCheckout);
  $('#doneClose').addEventListener('click', closeSheet);
  $('#accountBtn').addEventListener('click', () => { renderAccount(); openSheet('#accountModal'); });
  $('#addOffer').addEventListener('click', () => addToCart(OFFER));

  scrim.addEventListener('click', () => { closeSheet(); closeCart(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeSheet(); closeCart(); closeMobile(); } });

  /* search */
  const search = $('#search');
  search.addEventListener('input', () => {
    query = search.value;
    $('#searchClear').hidden = !query;
    renderMenu();
  });
  $('#searchClear').addEventListener('click', () => {
    search.value = ''; query = ''; $('#searchClear').hidden = true; renderMenu(); search.focus();
  });

  /* payment radio visual */
  document.addEventListener('change', e => {
    if (e.target.name === 'pay') $$('.pay__opt').forEach(l => l.classList.toggle('is-on', l.contains(e.target)));
  });

  /* mobile menu */
  const mnav = $('#mobileMenu');
  const navToggle = $('#navToggle');
  const closeMobile = () => {
    mnav.classList.remove('is-open');
    mnav.hidden = true;
    navToggle.setAttribute('aria-expanded', 'false');
    lock(false);
  };
  navToggle.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    if (open) return closeMobile();
    mnav.hidden = false;
    requestAnimationFrame(() => mnav.classList.add('is-open'));
    navToggle.setAttribute('aria-expanded', 'true');
    lock(true);
  });
  $$('#mobileMenu a').forEach(a => a.addEventListener('click', closeMobile));

  /* footer category links */
  $$('.foot__col a[data-cat]').forEach(a => a.addEventListener('click', () => {
    filter = a.dataset.cat; renderChips(); renderMenu(); syncCatCards();
  }));

  /* nav scroll state + spy */
  const nav = $('#nav');
  const sections = ['#top', '#menu', '#offer', '#story', '#contact'];
  const onScroll = () => {
    nav.classList.toggle('is-stuck', window.scrollY > 24);
    let cur = '#top';
    sections.forEach(s => {
      const el = $(s);
      if (el && el.getBoundingClientRect().top <= 140) cur = s;
    });
    $$('.nav__links a').forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === cur));
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* reveal */
  let io;
  const observeReveals = () => {
    if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(el => el.classList.add('is-in')); return; }
    if (!io) io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    $$('.reveal:not(.is-in)').forEach(el => io.observe(el));
  };

  /* ---------------- init ---------------- */
  renderCats();
  renderChips();
  renderPop();
  renderMenu();
  renderAccount();
  syncCart();
  onScroll();
  $$('.sec, .offer, .story, .contact, .strip').forEach(el => el.classList.add('reveal'));
  observeReveals();
})();
