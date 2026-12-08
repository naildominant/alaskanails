const TELEGRAM = 'Pyaniy_mir';

// Русский берётся прямо из index.html, здесь только переводы и служебные строки.
const T = {
  ru: { title: 'ALASKAnails: маникюр в Алмалыке', hello: 'Здравствуйте! Хочу записаться.', mService: 'Услуга', mWhen: 'Когда удобно', mColor: 'Цвет', mShape: 'Форма', mLength: 'Длина', l1: 'Короткая', l2: 'Средняя', l3: 'Длинная' },
  uz: {
    title: 'ALASKAnails: Olmaliqda manikyur', hello: 'Assalomu alaykum! Yozilmoqchiman.', mService: 'Xizmat', mWhen: 'Qulay vaqt',
    skip: 'Asosiy qismga o‘tish', draft: 'Qoralama. Punktirli joylar materiallarni kutmoqda.', menu: 'Menyu', language: 'Til',
    nServices: 'Xizmatlar', nWorks: 'Ishlar', nReviews: 'Sharhlar', nContacts: 'Aloqa',
    h1: 'Olmaliqda manikyur', lead: 'Sakkiz yillik tajriba, puxta ish va steril asboblar.', book: 'Telegram orqali yozilish', nailsAlt: 'Alyaska tog‘lari tasvirlangan beshta tirnoq',
    nServicesFull: 'Xizmatlar va narxlar', s1: 'Manikyur', s2: 'Qoplamali manikyur', s3: 'Tirnoq uzaytirish', s4: 'Tirnoq dizayni', price: 'narx',
    promo: 'Aksiyalar', promoTodo: 'Bu yerda aksiya bo‘ladi: shartlari va muddati', photo: 'ish fotosi', sample: 'namuna, foto emas', portrait: 'usta fotosi',
    master: 'Usta Anastasiya', masterText: 'Sakkiz yildan beri manikyur qilaman. Har bir mijozga alohida yondashaman.',
    f1: 'Sifat va puxtalik', f2: 'Sterillik va xavfsizlik', f3: 'Halol narxlar', review: 'Mijoz sharhi',
    bookTitle: 'Xizmatni tanlang va menga yozing', map: 'Olmaliq. Manzil aniqlangach, xarita qo‘shiladi',
    fService: 'Xizmat', fWhen: 'Sizga qachon qulay', fWhenEx: 'Masalan, juma kuni 15:00 dan keyin', send: 'Telegramni ochish', note: 'Xabar tayyor bo‘ladi, faqat yuborish qoladi.',
    tryTitle: 'Manikyurni sinab ko‘ring', tryText: 'Rang va shaklni tanlang, ular tirnoqlarda paydo bo‘ladi.', tryBook: 'Shu variant bilan yozilish', tryNote: 'Ekrandagi rang taxminiy, aniq rangni joyida tanlaymiz.', mColor: 'Rang',
    c1: 'To‘q ko‘k', c2: 'Po‘lat rang', c3: 'Muz rang', c4: 'Sutrang', c5: 'Nyud', c6: 'Olcha rang', tryOwn: 'O‘z qo‘lingizda sinab ko‘ring', tryPriv: 'O‘zingiz yubormaguningizcha foto telefoningizda qoladi.', tryFail: 'Yuklanmadi. Internetni tekshirib, yana urinib ko‘ring.', mLength: 'Uzunligi', l1: 'Kalta', l2: 'O‘rta', l3: 'Uzun', mShape: 'Shakli', n1: 'Bodom', n2: 'Oval', n3: 'Kvadrat', n4: 'Yumshoq kvadrat', n5: 'Balerina', n6: 'Stilet', mSkin: 'Teri rangi', k1: 'Oq', k2: 'Bej', k3: 'Zaytun', k4: 'Bug‘doyrang', k5: 'To‘q',
    years: 'yillik tajriba', st1: 'Xizmat va rangni tanlang', st2: 'Tayyor xabarni yuboring', st3: 'Kun va vaqtni kelishamiz', msgTitle: 'Sizning xabaringiz', nShades: 'Ranglar', nMaster: 'Usta', faqTitle: 'Savol-javob', sum: 'so‘m', city: 'Olmaliq', up: 'Yuqoriga'
  },
  en: {
    title: 'ALASKAnails: manicure in Almalyk', hello: 'Hello! I would like to book.', mService: 'Service', mWhen: 'Preferred time',
    skip: 'Skip to content', draft: 'Draft. Dashed areas are waiting for materials.', menu: 'Menu', language: 'Language',
    nServices: 'Services', nWorks: 'Work', nReviews: 'Reviews', nContacts: 'Contacts',
    h1: 'Manicure in Almalyk', lead: 'Eight years of experience, careful work and sterile tools.', book: 'Book on Telegram', nailsAlt: 'Five nails painted with an Alaskan mountain landscape',
    nServicesFull: 'Services and prices', s1: 'Manicure', s2: 'Manicure with polish', s3: 'Nail extensions', s4: 'Nail design', price: 'price',
    promo: 'Offers', promoTodo: 'An offer will go here: terms and dates', photo: 'work photo', sample: 'sample, not a photo', portrait: 'photo of the nail artist',
    master: 'Anastasia, nail artist', masterText: 'I have been doing manicures for eight years, with a personal approach to every client.',
    f1: 'Quality and precision', f2: 'Sterile and safe', f3: 'Fair prices', review: 'Client review',
    bookTitle: 'Choose a service and message me', map: 'Almalyk. The map will be added with the address',
    fService: 'Service', fWhen: 'When suits you', fWhenEx: 'For example, Friday after 3 pm', send: 'Open Telegram', note: 'Your message will be ready, just press send.',
    tryTitle: 'Try your manicure', tryText: 'Choose a shade and a shape to see them on the nails.', tryBook: 'Book this look', tryNote: 'The colour on screen is approximate, we will match the exact shade in person.', mColor: 'Colour',
    c1: 'Navy', c2: 'Steel blue', c3: 'Ice blue', c4: 'Milky white', c5: 'Nude', c6: 'Cherry', tryOwn: 'Try it on your hand', tryPriv: 'The photo stays on your phone until you send it.', tryFail: 'Could not load. Check your connection and try again.', mLength: 'Length', l1: 'Short', l2: 'Medium', l3: 'Long', mShape: 'Shape', n1: 'Almond', n2: 'Oval', n3: 'Square', n4: 'Soft square', n5: 'Ballerina', n6: 'Stiletto', mSkin: 'Skin tone', k1: 'Fair', k2: 'Beige', k3: 'Olive', k4: 'Tan', k5: 'Deep',
    years: 'years of experience', st1: 'Choose a service and a colour', st2: 'Send the ready-made message', st3: 'We agree on a day and time', msgTitle: 'Your message', nShades: 'Colours', nMaster: 'Artist', faqTitle: 'Questions', sum: 'UZS', city: 'Almalyk', up: 'Back to top'
  }
};

for (const [l, t] of Object.entries({"ru":{"q0":"Как записаться?","a0":"Выберите услугу и цвет, нажмите «Записаться» и отправьте готовое сообщение в Telegram. День и время согласуем в переписке.","q1":"Сколько держится покрытие?","a1":"Обычно две-три недели. Срок зависит от ногтей и от того, как вы за ними ухаживаете.","q2":"Инструменты стерильные?","a2":"Да. Стерильность и безопасность для меня обязательны.","q3":"Можно показать свой вариант дизайна?","a3":"Да, пришлите фото в Telegram. Обсудим, как сделать похоже именно на ваших ногтях.","q4":"Как перенести запись?","a4":"Напишите мне в Telegram, и подберём другое время. Чем раньше, тем проще."},"uz":{"q0":"Qanday yozilish mumkin?","a0":"Xizmat va rangni tanlang, yozilish tugmasini bosing va tayyor xabarni Telegramga yuboring. Kun va vaqtni yozishmada kelishamiz.","q1":"Qoplama qancha turadi?","a1":"Odatda ikki-uch hafta. Muddat tirnoqlaringizga va parvarishga bog‘liq.","q2":"Asboblar sterilmi?","a2":"Ha. Sterillik va xavfsizlik men uchun majburiy.","q3":"O‘z dizaynimni ko‘rsatsam bo‘ladimi?","a3":"Ha, Telegramga foto yuboring. Uni tirnoqlaringizda qanday qilishni kelishamiz.","q4":"Yozuvni qanday ko‘chirsa bo‘ladi?","a4":"Menga Telegramda yozing, boshqa vaqt tanlaymiz. Qancha erta yozsangiz, shuncha oson."},"en":{"q0":"How do I book?","a0":"Choose a service and a colour, tap the booking button and send the ready-made message on Telegram. We will agree on a day and time in the chat.","q1":"How long does the polish last?","a1":"Usually two to three weeks. It depends on your nails and how you care for them.","q2":"Are the tools sterile?","a2":"Yes. Sterility and safety are a must for me.","q3":"Can I bring my own design idea?","a3":"Yes, send a photo on Telegram. We will discuss how to make it work on your nails.","q4":"How do I move my appointment?","a4":"Message me on Telegram and we will find another time. The earlier, the easier."}})) Object.assign(T[l], t);
const all = s => [...document.querySelectorAll(s)];
const targets = [
  ['i18n', (el, v) => v === undefined ? el.textContent : (el.textContent = v)],
  ['i18nLabel', (el, v) => v === undefined ? el.getAttribute('aria-label') : el.setAttribute('aria-label', v)],
  ['i18nPlaceholder', (el, v) => v === undefined ? el.placeholder : (el.placeholder = v)]
];
const attr = k => '[data-' + k.replace(/[A-Z]/g, c => '-' + c.toLowerCase()) + ']';

for (const [k, io] of targets) for (const el of all(attr(k))) T.ru[el.dataset[k]] ??= io(el);

let lang = 'ru';
function setLang(next) {
  lang = T[next] ? next : 'ru';
  document.documentElement.lang = lang;
  document.title = T[lang].title;
  for (const [k, io] of targets) for (const el of all(attr(k))) io(el, T[lang][el.dataset[k]] ?? T.ru[el.dataset[k]]);
  for (const b of all('[data-lang]')) b.setAttribute('aria-pressed', b.dataset.lang === lang);
  for (const a of all('.js-tg')) a.href = tg(T[lang].hello);
  sync();
}
// Цвет и форма попадают в сообщение, только если их выбрали сами.
let shade = '', form = '', len = '';
const lengthLine = k => k ? `\n${T[lang].mLength}: ${T[lang][k]}` : '';
function setLength(k) { len = k; sync(); }
const shapeLine = k => k ? `\n${T[lang].mShape}: ${T[lang][k]}` : '';
const colorLine = k => k ? `\n${T[lang].mColor}: ${T[lang][k]}` : '';
function message() {
  const f = document.getElementById('form').elements, t = T[lang], when = f.when.value.trim();
  return `${t.hello}\n${t.mService}: ${f.service.value}${colorLine(shade)}${shapeLine(form)}${lengthLine(len)}${when ? `\n${t.mWhen}: ${when}` : ''}`;
}
function sync() {
  const box = document.getElementById('msg'), on = document.querySelector('[name=shade]:checked'), sh = document.querySelector('[name=form]:checked');
  if (box) box.textContent = message();
  for (const a of all('.js-shade')) a.href = tg(T[lang].hello + colorLine(on?.value) + shapeLine(sh?.value) + lengthLine(len));
}
for (const r of all('[name=shade]')) r.addEventListener('change', () => { shade = r.value; sync(); });
for (const r of all('[name=form]')) r.addEventListener('change', () => { form = r.value; sync(); });
document.getElementById('form').addEventListener('input', () => sync());
const tg = text => `https://t.me/${TELEGRAM}?text=${encodeURIComponent(text)}`;

for (const b of all('[data-lang]')) b.onclick = () => {
  setLang(b.dataset.lang);
  try { localStorage.setItem('lang', lang); } catch {}
};
let saved;
try { saved = localStorage.getItem('lang'); } catch {}
setLang(new URLSearchParams(location.search).get('lang') || saved || 'ru');

document.getElementById('form').onsubmit = e => {
  e.preventDefault();
  window.open(tg(message()), '_blank', 'noopener');
};

// Нижняя кнопка на телефоне: после первого экрана и до формы записи.
const sticky = document.querySelector('.sticky'), seen = new Set();
const io = new IntersectionObserver(es => {
  for (const e of es) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
  sticky.classList.toggle('on', seen.size === 0);
});
io.observe(document.querySelector('.hero'));
io.observe(document.querySelector('.contacts'));
for (const el of all('.shades, .foot')) io.observe(el);

;
(() => {
  const btn = document.querySelector('.burger'), menu = document.querySelector('.menu');
  const set = open => {
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
  };
  btn.onclick = () => set(btn.getAttribute('aria-expanded') !== 'true');
  menu.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { set(false); btn.focus(); } });
  matchMedia('(min-width:801px)').addEventListener('change', () => set(false));
})();

;
// Примерка цвета и меню, которое прячется при прокрутке вниз.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const section = document.querySelector('.shades');
  const coats = [...document.querySelectorAll('.coat')], brushes = [...document.querySelectorAll('.brush')];
  let now;
  const sweep = () => { if (!still) brushes.forEach((b, n) => b.animate([{ transform: 'translateY(300px)' }, { transform: 'none' }], { duration: 650, delay: n * 80, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'backwards' })); };
  const paint = c => {
    section.style.setProperty('--shade', c);
    const first = !now;
    brushes.forEach((b, n) => {
      b.getAnimations().forEach(a => a.cancel());
      coats[n].setAttribute('fill', now || c);
      b.setAttribute('fill', c);
    });
    if (!first) sweep(); // лак ложится от основания ногтя к кончику
    now = c;
  };
  for (const r of document.querySelectorAll('[name=shade]')) {
    r.addEventListener('change', () => paint(r.dataset.c));
    if (r.checked) paint(r.dataset.c);
  }

  // Примерка на своей руке: всё тяжёлое грузится только по нажатию.
  const own = document.querySelector('.try-own');
  own?.addEventListener('click', async () => {
    const fail = document.querySelector('.own-fail'), get = (tag, set) => new Promise((ok, no) => { const el = document.createElement(tag); Object.assign(el, set, { onload: ok, onerror: () => { el.remove(); no(); } }); document.head.append(el); });
    fail.hidden = true;
    try {
      if (!window.openTryon) { own.disabled = true; await get('link', { rel: 'stylesheet', href: own.dataset.css }); await get('script', { src: own.dataset.js }); }
      own.disabled = false; own.focus(); window.openTryon(own.dataset);
    } catch { own.disabled = false; fail.hidden = false; }
  });

  // Форма ногтей: меняются контуры и блики, лак ложится заново.
  let form = 0;
  for (const r of document.querySelectorAll('[name=form]')) r.addEventListener('change', async () => {
    const my = ++form, pre = new Image();
    pre.src = r.dataset.gloss;
    try { await pre.decode(); } catch { return; }
    if (my !== form) return;
    r.dataset.d.split('|').forEach((d, n) => document.querySelectorAll('.hand .nail')[n].setAttribute('d', d));
    document.querySelector('.hand .gloss').setAttribute('href', r.dataset.gloss);
    const ease = { duration: 350, easing: 'ease-out' };
    if (!still) document.querySelectorAll('.hand .coat, .hand .brush, .hand .gloss').forEach(el => el.animate([{ opacity: .35 }, { opacity: 1 }], ease));
  });

  // Тон кожи: новая рука плавно проявляется поверх прежней.
  let turn = 0;
  for (const r of document.querySelectorAll('[name=skin]')) r.addEventListener('change', async () => {
    const my = ++turn, src = r.dataset.img, pre = new Image();
    pre.src = src;
    try { await pre.decode(); } catch { return; }
    if (my !== turn) return;
    const olds = [...document.querySelectorAll('.hand .skin')], top = olds.at(-1), fresh = top.cloneNode();
    fresh.setAttribute('href', src);
    top.after(fresh);
    if (!still) await fresh.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease-out' }).finished;
    olds.forEach(o => o.remove());
  });

  const top = document.querySelector('.top');
  let last = scrollY;
  const onScroll = () => {
    if (document.body.classList.contains('menu-open')) return;
    const y = scrollY, d = y - last;
    top.classList.toggle('stuck', y > innerHeight * .8);
    if (Math.abs(d) < 6) return;
    // На телефоне шапка не закрывает закреплённую руку
    const r = document.querySelector('.stage')?.getBoundingClientRect();
    const pinned = r && innerWidth <= 800 && r.top < 60 && r.bottom > 0;
    top.classList.toggle('away', d > 0 || !!pinned);
    last = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  top.addEventListener('focusin', () => top.classList.remove('away'));
  onScroll();
})();

;
// Анимации «Журнала» и «Тёмного». Без GSAP или при «уменьшить движение» страница просто статична.
(() => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  // На слабом телефоне анимация пропускает кадры, но не растягивается по времени.
  gsap.ticker.lagSmoothing(0);
  const $ = gsap.utils.toArray;
  const q = s => document.querySelector(s);
  const enter = (el, from, extra = {}) => gsap.from(el, { duration: .9, ease: 'power3.out', ...from, scrollTrigger: { trigger: el, start: 'top 88%', once: true, ...extra } });

  const journal = () => {
    const blades = $('.blade');
    // Веер раскрывается при загрузке.
    const mast = q('.mast');
    if (!mast.children.length) mast.innerHTML = [...mast.textContent].map(l => `<span>${l}</span>`).join('');
    // Обложка собирается: ногти вылетают веером, буквы встают на места.
    // Готовим её заранее на паузе: в момент удара остаётся только запустить.
    const wait = document.documentElement.classList.contains('intro');
    const show = gsap.timeline({ paused: wait });
    show.from('.fan', { yPercent: 22, duration: 1.5, ease: 'power3.out' }, 0);
    blades.forEach((b, n) => show.from(b.parentNode, { rotation: 0, scale: .5, duration: 1.5, ease: 'back.out(1.25)' }, Math.abs(n - 2) * .09));
    show.from('.mast span', { yPercent: 130, rotation: n => (n - 2.5) * 14, opacity: 0, duration: 1.2, stagger: { each: .07, from: 'center' }, ease: 'back.out(1.5)' }, .15)
      .from('.cover h1, .cover .lead, .cover .btn', { y: 60, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', clearProps: 'all' }, .55)
      .from('.top', { y: -70, opacity: 0, duration: .9, ease: 'power3.out', clearProps: 'all' }, .6);
    if (wait) addEventListener('intro:open', () => show.play(), { once: true });
    blades.forEach((b, n) => {
      const a = (n - 2) * 12.5; // тот же угол, что в build.mjs
      // Прокрутка: веер расходится, средний ноготь остаётся.
      b.dataset.out = a * 2.2;
    });

    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', pin: true, pinSpacing: false, scrub: .4 } });
    tl.to('.cover', { autoAlpha: 0, y: -40, duration: .3 }, 0)
      .to('.mast', { scale: 1.12, duration: 1 }, 0);
    blades.forEach(b => tl.to(b, { rotation: +b.dataset.out, duration: .8 }, 0));
    // Следующий раздел наезжает на обложку, его край выгибается кончиком ногтя.
    tl.to('.tip', { scaleY: 1, duration: .5 }, 0);

    // Веер слегка поворачивается за курсором.
    let off;
    if (matchMedia('(hover:hover)').matches) {
      const turn = gsap.quickTo('.fan', 'rotation', { duration: .8, ease: 'power3.out' });
      const move = e => turn((e.clientX / innerWidth - .5) * 5);
      const hero = q('.hero');
      hero.addEventListener('pointermove', move);
      off = () => hero.removeEventListener('pointermove', move);
    }

    // Работы: стопка раскладывается по местам.
    const first = q('.grid .p1');
    const mid = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
    if (first) gsap.from('.grid .ph', { x: (n, el) => innerWidth / 2 - mid(el)[0], y: (n, el) => mid(first)[1] - mid(el)[1], rotation: n => (n - 2) * 7, scale: .7, duration: 1.3, stagger: .06, ease: 'power3.inOut', scrollTrigger: { trigger: '.grid', start: 'top 75%', once: true } });

    $('.portrait').forEach(el => gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
    if (q('.prices i')) gsap.from('.prices i', { scaleX: 0, transformOrigin: 'left', duration: 1.1, stagger: .12, ease: 'power2.inOut', scrollTrigger: { trigger: '.prices', start: 'top 80%', once: true } });
    return off;
  };

  const dark = () => {
    gsap.from('.cover > *', { y: 40, autoAlpha: 0, duration: .9, stagger: .1, ease: 'power3.out' });
    // Горы двигаются с разной скоростью, дальние медленнее.
    const hero = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
    gsap.to('.far', { y: 90, ease: 'none', scrollTrigger: hero });
    gsap.to('.cover', { y: 160, ease: 'none', scrollTrigger: hero });
    gsap.to('.sky', { yPercent: 18, ease: 'none', scrollTrigger: hero });

    // Строки цен загораются по очереди.
    $('.prices li').forEach(li => gsap.fromTo(li.querySelector('span'), { color: '#6f8bab' }, { color: '#ffffff', ease: 'none', scrollTrigger: { trigger: li, start: 'top 85%', end: 'top 55%', scrub: true } }));
    // Ногти поднимаются веером.
    gsap.from('.grid .ph', { yPercent: 55, rotation: n => (n - 2) * 9, transformOrigin: '50% 100%', ease: 'none', stagger: .06, scrollTrigger: { trigger: '.grid', start: 'top bottom', end: 'top 35%', scrub: .8 } });
    gsap.fromTo('.portrait', { clipPath: 'inset(18% 22% 18% 22% round 50%)' }, { clipPath: 'inset(0% 0% 0% 0% round 6%)', ease: 'none', scrollTrigger: { trigger: '.portrait', start: 'top 95%', end: 'top 35%', scrub: .6 } });
    gsap.from('.facts li', { x: -30, autoAlpha: 0, duration: .7, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.facts', start: 'top 88%', once: true } });
  };

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const off = document.body.classList.contains('journal') ? journal() : dark();
    $('h2').forEach(el => gsap.fromTo(el, { clipPath: 'inset(0% 0% 100% 0%)', y: 40 }, { clipPath: 'inset(0% -5% -25% -5%)', y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
    enter('.big', { y: 30, autoAlpha: 0 });
    gsap.from('.word span', { yPercent: 100, stagger: .06, ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top bottom', end: 'bottom bottom', scrub: .5 } });
    gsap.from('.hand', { yPercent: 22, ease: 'none', scrollTrigger: { trigger: '.shades', start: 'top bottom', end: 'top 15%', scrub: .5 } });
    return off;
  });

  const refresh = () => ScrollTrigger.refresh();
  document.fonts.ready.then(refresh);
  // Пересчёт прокрутки после того, как обложка собралась, чтобы не было рывка.
  addEventListener('intro:end', () => setTimeout(refresh, 1000));
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', refresh));
})();

;
// Заставка: кит плывёт, бьёт хвостом по воде, из брызг собирается сайт.
// Небо прозрачное: под заставкой фон обложки. Класс intro на <html> ставит скрипт в <head> (site.mjs).
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('intro')) return;
  const HIT = 3.3, END = HIT + 1.6, TAU = Math.PI * 2;
  const cv = document.createElement('canvas'), g = cv.getContext('2d');
  cv.className = 'intro-sea';
  cv.setAttribute('aria-hidden', 'true');
  document.body.append(cv);

  let W, H, L, F, CX, WL, path, sky, deep, veil, D = 1, quality = 1, hills, ox = 0, oy = 0;
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const inOut = x => x * x * (3 - 2 * x), out3 = x => 1 - (1 - x) ** 3, in3 = x => x ** 3;
  const lerp = (a, b, x) => a + (b - a) * x;
  // Одинаковые «случайные» числа в каждом кадре.
  const rnd = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

  const base = () => g.setTransform(D, 0, 0, D, ox * D, oy * D);
  // Готовые картинки капель и пены: штамповать их намного быстрее, чем рисовать заново каждую.
  const sprite = (n, paint) => { const c = document.createElement('canvas'); c.width = c.height = n; const q = c.getContext('2d'); q.scale(n / 2, n / 2); q.translate(1, 1); paint(q); return c; };
  const radial = (q, stops, x = 0, y = 0, r0 = 0) => { const c = q.createRadialGradient(x, y, r0, 0, 0, 1); stops.forEach(([a, v]) => c.addColorStop(a, v)); q.fillStyle = c; q.beginPath(); q.arc(0, 0, 1, 0, TAU); q.fill(); };
  const dot = c => sprite(32, q => { q.fillStyle = c; q.beginPath(); q.arc(0, 0, .95, 0, TAU); q.fill(); });
  const FAN = ['#fff', '#8db4d8', '#fff', '#5f8fbd', '#cfe1f0'].map(dot), JET = ['#ffffff', '#9fc1df', '#e6f0f8', '#78a5cd'].map(dot), WHITE = FAN[0];
  const PUFF = sprite(128, q => radial(q, [[0, '#ffffff'], [1, '#ebf4fb00']]));
  const FOAM = sprite(128, q => radial(q, [[0, '#ffffff'], [.2, '#ffffff'], [1, '#ffffff00']]));
  const FLASH = sprite(256, q => radial(q, [[0, '#ffffff'], [.45, '#f0f7fcbf'], [1, '#e1ecf500']]));
  const LENS = sprite(96, q => radial(q, [[0, '#fff'], [.3, '#dcebf680'], [.85, '#8fb5d855'], [1, '#ffffffb0']], -.3, -.35, .05));
  const stamp = (img, x, y, rx, ry, a) => { const c = Math.cos(a) * D, n = Math.sin(a) * D; g.setTransform(c, n, -n, c, (x + ox) * D, (y + oy) * D); g.drawImage(img, -rx, -ry, rx * 2, ry * 2); };

  const size = () => {
    W = cv.clientWidth; H = cv.clientHeight;
    // Чёткость ограничена: на больших и плотных экранах холст иначе слишком тяжёлый.
    D = Math.min(devicePixelRatio || 1, 1.5, Math.max(.7, Math.sqrt(1.2e6 / (W * H)))) * quality;
    cv.width = Math.round(W * D); cv.height = Math.round(H * D); base();
    L = Math.min(W * .95, H * .85, 720); F = Math.min(W * .37, H * .27, 260); CX = W / 2; WL = H * .6;
    deep = g.createLinearGradient(0, -40, 0, H * .5);
    [[0, '#8fb2d0'], [.25, '#4f7ba6'], [.65, '#1f4672'], [1, '#0b1d38']].forEach(([a, c]) => deep.addColorStop(a, c));
    veil = g.createLinearGradient(0, -20, 0, H * .45);
    [[0, '#6c98bf8c'], [.35, '#2f5d8fb0'], [1, '#0b1d38f2']].forEach(([a, c]) => veil.addColorStop(a, c));
    sky = g.createLinearGradient(0, -H * .3, 0, 0);
    sky.addColorStop(0, '#9db6cc'); sky.addColorStop(1, '#d5e1eb');
    // Путь кита: плывёт под водой, показывает спину, ныряет. Точки через равные отрезки.
    const hump = CX - L * .25, y = x => { const u = (x - hump) / L; return L * (.15 - .165 * Math.exp(-((u / .5) ** 2)) + (u > 0 ? .75 * u ** 1.7 : 0)); };
    path = []; let x = hump - L * 2.6, acc = 0, px = x, py = y(x);
    const from = x;
    for (; x < hump + L * 2; x += 2) { acc += Math.hypot(x - px, y(x) - py); px = x; py = y(x); while (path.length <= acc / 4) path.push([x, py]); }
    path.start = Math.max(0, (-W * .02 - from) / 4);
    path.stop = path.findIndex(p => p[0] > hump + L * .34) + L / 4;
    // Горы не меняются: рисуем один раз.
    const hh = Math.ceil(H * .26) + 32; hills = document.createElement('canvas'); hills.width = Math.round(W * D); hills.height = Math.round(hh * D); hills.h = hh;
    const c = hills.getContext('2d'); c.setTransform(D, 0, 0, D, 0, (hh - 32) * D); peaks(c);
  };

  const wave = (x, t, a = 1, f = 1) => {
    let y = a * (Math.sin(x * .0075 * f + t * 1.7) * 7 + Math.sin(x * .017 * f - t * 2.1) * 3.5);
    if (t > HIT) { const k = t - HIT, d = Math.abs(x - CX); y -= 46 * Math.exp(-k * 1.5) * Math.sin(Math.max(0, k * 13 - d * .019)) * Math.exp(-d / W); }
    return y;
  };
  // Контур волны: сложной фигурой рисуем только узкую полосу у гребня, ниже простой прямоугольник. Так в разы легче.
  // Стык стоит ровно на пикселе, чтобы не было видно шва. Градиенты воды считаются от её уровня.
  const shape = (t, a, f) => {
    const st = Math.max(10, W / 110), p = new Path2D(), line = new Path2D(); let low = 0, x = -40;
    for (let k = 0; x <= W + 40 + st; x += st, k++) { const y = wave(x, t, a, f); low = Math.max(low, y); if (k) line.lineTo(x, y); else line.moveTo(x, y); }
    low = Math.ceil((low + 2) * D) / D;
    p.addPath(line); p.lineTo(W + 100, low); p.lineTo(-40, low); p.closePath(); return [p, line, low];
  };
  const water = ([p, line, low], lv, fill, stroke) => { if (lv > H + 60) return; g.save(); g.translate(0, lv); g.fillStyle = fill; g.fill(p); if (lv + low < H + 20) g.fillRect(-40, low, W + 140, H + 80 - lv - low); if (stroke) { g.strokeStyle = stroke; g.lineWidth = 1.6; g.stroke(line); } g.restore(); };

  const peaks = g => {
    for (const [seed, h, step, c] of [[3, H * .24, 96, sky], [40, H * .13, 74, '#7f9dba']]) {
      for (let k = 0, x = -60; x < W + 120; k++, x += step * (.6 + .7 * rnd(seed + k + 9))) {
        const ph = h * (.45 + .55 * rnd(seed + k * 3)), pw = ph * (.75 + .5 * rnd(seed + k + 70)), tip = [x, -ph], j = (rnd(seed + k + 5) - .5) * pw * .3;
        g.beginPath(); g.moveTo(x - pw, 30); g.lineTo(x - pw * .5, -ph * .4); g.lineTo(x - pw * .4, -ph * .52); g.lineTo(...tip); g.lineTo(x + pw * .34, -ph * .6); g.lineTo(x + pw * .5, -ph * .5); g.lineTo(x + pw, 30); g.fillStyle = c; g.fill();
        // Снег на освещённом склоне
        g.beginPath(); g.moveTo(...tip); g.lineTo(x - pw * .4, -ph * .52); g.lineTo(x - pw * .22, -ph * .6); g.lineTo(x - pw * .16, -ph * .42); g.lineTo(x + j * .4, -ph * .62); g.lineTo(x + pw * .05, -ph * .5); g.closePath(); g.fillStyle = '#f4f8fbd9'; g.fill();
      }
    }
  };

  // Гладкая кривая через точки.
  const smooth = (p, move) => {
    if (move) g.moveTo(...p[0]); else g.lineTo(...p[0]);
    for (let k = 1; k < p.length - 1; k++) g.quadraticCurveTo(p[k][0], p[k][1], (p[k][0] + p[k + 1][0]) / 2, (p[k][1] + p[k + 1][1]) / 2);
    g.lineTo(...p.at(-1));
  };
  const prof = (tab, s) => { let k = 1; while (k < tab.length - 1 && tab[k][0] < s) k++; const [a, x] = tab[k - 1], [b, y] = tab[k]; return lerp(x, y, inOut(cl((s - a) / (b - a)))); };
  const TOP = [[0, .008], [.05, .03], [.16, .052], [.34, .078], [.5, .076], [.66, .052], [.82, .026], [.95, .012], [1, .01]];
  const BOT = [[0, .012], [.04, .046], [.14, .084], [.3, .104], [.46, .086], [.64, .05], [.82, .022], [.95, .011], [1, .01]];

  const whale = (t, lv) => {
    const q = seg(t, 0, 2.25); if (q >= 1) return;
    const head = lerp(path.start, path.stop, q * .75 + .25 * inOut(q));
    const at = s => { const [x, y] = path[Math.round(cl(head - s * L / 4, 0, path.length - 1))]; return [x, lv + y + L * .035 * s * s * Math.sin(t * 5.5 - s * 4)]; };
    const N = 44, mid = [], up = [], dn = [], belly = [];
    for (let k = 0; k <= N; k++) {
      const s = k / N, [x, y] = at(s), [ax, ay] = at(Math.max(0, s - .02)), [bx, by] = at(Math.min(1, s + .02));
      const l = Math.hypot(ax - bx, ay - by) || 1, tx = (ax - bx) / l, ty = (ay - by) / l, a = prof(TOP, s) * L, b = prof(BOT, s) * L;
      mid.push([x, y, tx, ty]); up.push([x + ty * a, y - tx * a]); dn.push([x - ty * b, y + tx * b]);
      const m = lerp(.25, 1, cl(s / .64)) * b; belly.push([x - ty * m, y + tx * m]);
    }
    const loc = (s, f, d) => { const [x, y, tx, ty] = mid[Math.round(s * N)]; return [x + tx * f * L - ty * d * L, y + ty * f * L + tx * d * L]; };
    const limb = (pts, c) => { g.beginPath(); g.moveTo(...pts[0]); for (let k = 1; k < pts.length; k += 2) g.quadraticCurveTo(...pts[k], ...pts[k + 1]); g.closePath(); g.fillStyle = c; g.fill(); };
    const flap = Math.sin(t * 3.2) * .05;
    // Дальний плавник и хвост
    limb([loc(.27, 0, .06), loc(.36, 0, .17), loc(.46, 0, .2 + flap), loc(.33, 0, .15), loc(.33, 0, .07)], '#0a1a30');
    const fl = Math.sin(t * 5.5 - 4) * .03;
    limb([loc(1, .03, 0), loc(1, -.04, -.02 - fl), loc(1, -.13, -.075 - fl), loc(1, -.09, -.015), loc(1, -.07, .004), loc(1, -.09, .02), loc(1, -.14, .05 - fl), loc(1, -.04, .03), loc(1, .03, .01)], '#10263f');
    // Тело
    const body = () => { g.beginPath(); smooth(up, true); smooth([...dn].reverse()); g.closePath(); };
    const [hx, hy] = mid[14], grd = g.createLinearGradient(hx, hy - L * .09, hx, hy + L * .1);
    grd.addColorStop(0, '#2c5078'); grd.addColorStop(.35, '#173253'); grd.addColorStop(1, '#0f2340');
    body(); g.fillStyle = grd; g.fill();
    g.save(); body(); g.clip();
    g.beginPath(); smooth(belly.slice(0, 29), true); smooth(dn.slice(0, 29).reverse()); g.closePath(); g.fillStyle = '#b9cee0'; g.fill();
    g.strokeStyle = '#6d8fb0'; g.lineWidth = Math.max(.8, L * .0022);
    for (let k = 1; k < 5; k++) { g.beginPath(); smooth(belly.slice(1, 24).map((p, n) => [lerp(p[0], dn[n + 1][0], k / 5), lerp(p[1], dn[n + 1][1], k / 5)]), true); g.stroke(); }
    g.beginPath(); smooth(up.slice(1, 40).map((p, n) => [lerp(p[0], mid[n + 1][0], .12), lerp(p[1], mid[n + 1][1], .12)]), true); g.strokeStyle = '#9fc2e055'; g.lineWidth = L * .008; g.stroke();
    g.restore();
    // Спинной плавник, глаз, ближний плавник
    limb([loc(.59, 0, -.052), loc(.64, 0, -.066), loc(.68, 0, -.07), loc(.675, 0, -.055), loc(.7, 0, -.035)], '#1d3b5f');
    const [ex, ey] = loc(.15, 0, .022); g.beginPath(); g.arc(ex, ey, L * .0065, 0, TAU); g.fillStyle = '#e8f1f8'; g.fill(); g.beginPath(); g.arc(ex + L * .001, ey, L * .0045, 0, TAU); g.fillStyle = '#081425'; g.fill();
    limb([loc(.25, 0, .05), loc(.3, 0, .2), loc(.46, 0, .27 + flap * 1.4), loc(.36, 0, .17), loc(.34, 0, .06)], '#21426a');
  };

  // Фонтан над спиной
  const blow = (t, lv) => {
    const k = t - .95; if (k < 0 || k > 1.3) return;
    for (let n = 0; n < 34; n++) {
      const q = k - rnd(n) * .3; if (q < 0) continue;
      const sp = (.55 + rnd(n + 90) * .45) * L * .75, x = CX - L * .2 + (rnd(n + 200) - .5) * L * .22 * q * 1.6 + L * .08 * q, y = lv - L * .07 - sp * q + L * .55 * q * q;
      const r = L * (.005 + .02 * q * rnd(n + 300)); g.globalAlpha = .5 * cl(1 - q / .95); g.drawImage(WHITE, x - r, y - r, r * 2, r * 2);
    }
    g.globalAlpha = 1;
  };

  // Хвост: h — высота над водой, k — разворот лопастей (1 вверх, минус — вниз), w — ширина
  const fluke = (x, y, k, w, rot) => {
    const P = (px, py) => [px * F * w, -(py > -.2 ? -.2 + (py + .2) * k : py) * F];
    g.save(); g.translate(x, y); g.rotate(rot);
    const half = m => {
      const c = (...a) => g.bezierCurveTo(...P(a[0] * m, a[1]), ...P(a[2] * m, a[3]), ...P(a[4] * m, a[5]));
      g.moveTo(...P(0, .12)); c(.07, .24, .28, .24, .47, .31); c(.66, .39, .86, .54, 1.04, .5); c(.96, .24, .64, .04, .36, -.06); c(.2, -.12, .1, -.26, .105, -.5); c(.12, -.85, .17, -1.15, .27, -1.7); g.lineTo(...P(0, -1.7)); g.closePath();
    };
    g.beginPath(); half(1); half(-1);
    const gr = g.createLinearGradient(0, -F * .5, 0, F * 1.6); gr.addColorStop(0, '#3a628c'); gr.addColorStop(.4, '#183557'); gr.addColorStop(.75, '#10294a'); gr.addColorStop(1, '#10294a00');
    g.fillStyle = gr; g.fill('nonzero');
    g.save(); g.clip();
    // Светлые пятна и прожилки горбатого кита
    for (const m of [-1, 1]) {
      g.beginPath(); g.moveTo(...P(.2 * m, .08)); g.bezierCurveTo(...P(.45 * m, .22), ...P(.7 * m, .3), ...P(.9 * m, .42)); g.bezierCurveTo(...P(.72 * m, .2), ...P(.5 * m, .06), ...P(.2 * m, .08)); g.fillStyle = '#c9dbe9b0'; g.fill();
      g.lineWidth = F * .008; g.strokeStyle = '#8fb0cc80';
      for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(...P((.1 + n * .03) * m, -.1 + n * .03)); g.quadraticCurveTo(...P((.3 + n * .06) * m, .06 + n * .03), ...P((.45 + n * .13) * m, .24 + n * .06)); g.stroke(); }
    }
    g.restore();
    g.restore();
  };

  const foam = (x, y, r, a) => { if (a <= 0) return; g.globalAlpha = a; g.drawImage(FOAM, x - r, y - r * .16, r * 2, r * .32); g.globalAlpha = 1; };

  const splash = (t, lv) => {
    const k = t - HIT; if (k < 0) return;
    const G = H * 1.75, n0 = W < 700 ? 80 : 140, J = W < 700 ? 12 : 16, M = 18;
    // Веер брызг
    for (let n = 0; n < n0; n++) {
      const a = -Math.PI * (.06 + .88 * rnd(n)), sp = H * (.25 + 1.15 * rnd(n + 700) ** 1.4), q = k - rnd(n + 50) * .1; if (q < 0) continue;
      const x = CX + (rnd(n + 30) - .5) * F * 1.8 + Math.cos(a) * sp * .85 * q, y = WL + Math.sin(a) * sp * q + G * q * q / 2, life = cl(1.25 - q / 1.5) * cl((END - t) / .35);
      if (life <= 0 || y < -60 || x < -60 || x > W + 60 || y > lv + 40 && q > .3) continue;
      const r = 1.5 + rnd(n + 400) ** 3 * F * .05, vx = Math.cos(a) * sp * .85, vy = Math.sin(a) * sp + G * q, l = Math.hypot(vx, vy);
      g.globalAlpha = life * .95;
      stamp(FAN[n % 5], x, y, r * (1 + l / H * .5), r, Math.atan2(vy, vx));
    }
    // Струи: цепочки капель по дуге, у воды крупные, к концу мелкие
    if (k < 1.2) for (let j = 0; j < J; j++) {
      const a = -Math.PI * (.14 + .72 * ((j + rnd(j + 500)) / J)), top = H * (.75 + .6 * rnd(j + 520)), x0 = CX + Math.cos(a) * F * .9, img = JET[j % 4];
      for (let m = 0; m < M; m++) {
        const u = .12 + .88 * (m + rnd(j * 36 + m) * .9) / M, vx = Math.cos(a) * top * u * .75, vy = Math.sin(a) * top * u;
        const x = x0 + vx * k + (rnd(j + m * 7) - .5) * F * (.06 + .3 * k), y = WL + vy * k + G * k * k / 2; if (y > lv + 12 || y < -40 || x < -40 || x > W + 40) continue;
        const r = F * (.038 * (1 - u) + .007) * (.6 + .8 * rnd(m + j * 3)) * cl(1.3 - k);
        g.globalAlpha = .92 * cl((1.2 - k) / .4); if (r <= 0) continue;
        stamp(img, x, y, r * 1.7, r, Math.atan2(vy + G * k, vx));
      }
    }
    base(); g.globalAlpha = 1;
    // Водяная стена от удара
    for (let n = 0; n < 10; n++) {
      const a = -Math.PI * (.1 + .8 * (n / 9)), q = k * (.7 + rnd(n + 5) * .5), sp = H * (.75 + .5 * rnd(n + 9));
      const x = CX + Math.cos(a) * (F * .5 + sp * .8 * q), y = WL + Math.sin(a) * sp * q + G * .5 * q * q, r = F * (.16 + .75 * q);
      const al = .6 * cl(1 - q / .8); if (al <= 0) continue;
      g.globalAlpha = al; g.drawImage(PUFF, x - r, y - r, r * 2, r * 2);
    }
    // Белая вспышка брызг
    const fa = .7 * cl(k / .1) * cl(1 - (k - .12) / .7);
    if (fa > 0) { const r = Math.hypot(W, H) * (.18 + .75 * out3(cl(k / .55))); g.save(); g.globalAlpha = fa; g.beginPath(); g.rect(-20, -20, W + 40, lv + 30); g.clip(); g.drawImage(FLASH, CX - r, WL - r, r * 2, r * 2); g.restore(); foam(CX, lv + 8, r * .7, fa); }
    // Крупные капли летят в зрителя
    for (let n = 0; n < 9; n++) {
      const q = k - .05 - rnd(n + 61) * .15; if (q < 0 || q > 1.2) continue;
      const a = TAU * rnd(n + 71), d = out3(cl(q / 1.2)) * Math.hypot(W, H) * .55 * (.5 + rnd(n + 81)), x = CX + Math.cos(a) * d, y = WL - H * .1 + Math.sin(a) * d * .7 + H * .25 * q * q, r = 4 + F * .13 * rnd(n + 91) * q;
      g.globalAlpha = .75 * cl((1.2 - q) / .5);
      g.drawImage(LENS, x - r, y - r, r * 2, r * 2);
    }
    g.globalAlpha = 1;
  };

  const draw = t => {
    ox = oy = 0; base(); g.clearRect(0, 0, W, H);
    const k = t - HIT, drain = inOut(seg(k, .2, 1.5)), lv = Math.round((WL + drain * (H - WL + 130)) * D) / D;
    if (k > 0 && k < .45) { const s = 7 * (1 - k / .45) ** 2; ox = Math.round(Math.sin(k * 42) * s * .5 * D) / D; oy = Math.round(Math.cos(k * 36) * s * D) / D; base(); }
    const fade = cl(1 - k * 1.6); if (fade > 0) { g.globalAlpha = fade; g.drawImage(hills, 0, lv - hills.h + 32, W, hills.h); g.globalAlpha = 1; }
    const main = shape(t, 1, 1);
    water(shape(t * .8 + 2, .8, 1.3), lv - Math.round(12 * D) / D, '#9dbad3', null);
    water(main, lv, deep, '#ffffff80');
    whale(t, lv);
    const bx = CX + F * .05;
    // Хвост встаёт из воды и бьёт
    if (t > 1.95 && k < .16) {
      const up = out3(seg(t, 1.95, 2.8)), hit = in3(seg(t, 2.9, HIT)), sink = in3(seg(k, .02, .5));
      const h = lerp(-.75, 1.02, up) - 1.0 * hit - sink * 1.4;
      fluke(bx, lv - h * F, lerp(lerp(.55, 1, up) + .12 * seg(t, 2.75, 2.95), -.5, hit), lerp(lerp(.8, 1, up), 1.22, hit), Math.sin(t * 2.4) * .06 * (1 - hit));
      // Капли стекают с хвоста
      for (let n = 0; n < 34; n++) {
        const q = t - 2.15 - rnd(n + 11) * .75; if (q < 0 || k > 0) continue;
        const s = (rnd(n + 21) - .5) * 1.7, y0 = lv - F * (h + .1 + Math.abs(s) * .25) + F * .25, y = y0 + H * .9 * q * q; if (y > lv) continue;
        const ry = 2 + q * 8; g.globalAlpha = .8; g.drawImage(WHITE, bx + s * F - 1.3, y - ry, 2.6, ry * 2);
      }
      g.globalAlpha = 1;
    }
    water(main, lv, veil, '#ffffffa0');
    if (t > 2 && k < .3) foam(bx, lv + 4, F * (.35 + .4 * seg(t, 2, 2.6)), .9 * seg(t, 2, 2.3));
    if (t < 2.2) foam(CX - L * .25, lv + 4, L * .42, .22 * seg(t, .55, 1.1) * (1 - seg(t, 1.8, 2.2)));
    blow(t, lv);
    water(shape(t * 1.2 + 5, 1.3, .8), lv + Math.round(H * .13 * D) / D, '#0f2a4c8c', '#ffffff30');
    water(shape(t * 1.4 + 9, 1.5, .6), lv + Math.round(H * .25 * D) / D, '#0b1d3880', null);
    splash(t, lv);
  };

  let T = 0, last, opened = false, over = false, raf, seen = 0, slow = 0;
  const open = () => { if (opened) return; opened = true; cv.style.pointerEvents = 'none'; root.classList.remove('intro'); dispatchEvent(new Event('intro:open')); };
  const end = () => { if (over) return; over = true; cancelAnimationFrame(raf); open(); cv.remove(); EV.forEach(e => removeEventListener(e, skip)); dispatchEvent(new Event('intro:end')); };
  // Любое касание, клавиша или прокрутка: сразу к удару.
  const skip = () => { if (T < HIT) T = HIT; };
  const EV = ['pointerdown', 'keydown', 'wheel', 'touchmove'];
  const loop = now => {
    // После заминки анимация продолжается с того же места, а не прыгает вперёд.
    const dt = last === undefined ? 0 : Math.max(0, now - last); last = now; T += Math.min(dt, 34) / 1000;
    // Если устройство не успевает, один раз снижаем чёткость, пока кит ещё плывёт.
    if (quality === 1 && T > .2 && T < 2 && dt < 250) { seen++; if (dt > 22) slow++; if (seen === 24 && slow > 9) { quality = .65; size(); } }
    if (T > HIT + .3) open();
    if (T >= END) return end();
    draw(T); raf = requestAnimationFrame(loop);
  };
  size(); draw(0);
  // На телефоне высота меняется, когда прячется адресная строка: холст из-за этого не пересоздаём.
  addEventListener('resize', () => { if (!opened && (cv.clientWidth !== W || Math.abs(cv.clientHeight - H) > 140)) size(); });
  EV.forEach(e => addEventListener(e, skip, { passive: true }));
  scrollTo(0, 0);
  setTimeout(end, 11000); // страховка, если кадры не идут
  // Картинки обложки готовим заранее, чтобы их появление не тормозило брызги. Ждём недолго.
  const pics = [...document.querySelectorAll('.blade')].map(e => e.decode().catch(() => {}));
  Promise.race([Promise.all([document.fonts.ready, ...pics]), new Promise(ok => setTimeout(ok, 900))]).then(() => { raf = requestAnimationFrame(loop); });
})();
