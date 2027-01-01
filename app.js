/* ===== LOADER ===== */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hidden'), 600);
});

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveNav();
}, { passive: true });

/* ===== HAMBURGER ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ===== ACTIVE NAV ===== */
function updateActiveNav() {
  const sections = ['home','about','projects','process','contact'];
  let current = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
}

/* ===== SCROLL REVEAL ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal, .reveal-right').forEach(el => revealObserver.observe(el));

/* ===== FILTER ===== */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.pcard').forEach(card => {
      const show = filter === 'all' || card.dataset.cat === filter;
      card.classList.toggle('hidden', !show);
    });
  });
});

/* ===== GALLERIES ===== */
const galleries = {
  nike: {
    title: 'Nike Store App',
    imgs: [
      'Figma Design Nike Store/NIKE.png',
      'Figma Design Nike Store/Preview Shoes 1.png',
      'Figma Design Nike Store/Preview Shoes 2.png',
      'Figma Design Nike Store/Preview Shoes 3.png',
      'Figma Design Nike Store/Preview Shoes 4.png'
    ]
  },
  gshock: {
    title: 'G-Shock Store App',
    imgs: [
      'Figma Design Gshock/assets/HomeScreen.png',
      'Figma Design Gshock/assets/LOG IN.png',
      'Figma Design Gshock/assets/SEARCH BAR.png',
      'Figma Design Gshock/assets/TOGGLE MENU.png',
      'Figma Design Gshock/assets/FAVORITE.png',
      'Figma Design Gshock/assets/AddtoCART1.png',
      'Figma Design Gshock/assets/G-SHOCK CART2.png',
      'Figma Design Gshock/assets/G-SHOCK CART3.png',
      'Figma Design Gshock/assets/G-SHOCK CART4.png',
      'Figma Design Gshock/assets/G-SHOCK CART5.png',
      'Figma Design Gshock/assets/G-SHOCK CART6.png',
      'Figma Design Gshock/assets/PAYPAL.png',
      'Figma Design Gshock/assets/COTACT.png',
      'Figma Design Gshock/assets/COTACT (1).png',
      'Figma Design Gshock/assets/COTACT (2).png',
      'Figma Design Gshock/assets/COTACT (3).png',
      'Figma Design Gshock/assets/COTACT (4).png',
      'Figma Design Gshock/assets/COTACT (5).png',
      'Figma Design Gshock/assets/COTACT (6).png'
    ]
  },
  capstone: {
    title: 'Bahay Kubo AR Learning App',
    imgs: [
      'Figma Design Capstone/splash.png',
      'Figma Design Capstone/Loading.png',
      'Figma Design Capstone/Login.png',
      'Figma Design Capstone/Register.png',
      'Figma Design Capstone/AR HOME.png',
      'Figma Design Capstone/Notif.png',
      'Figma Design Capstone/Video Selection.png',
      'Figma Design Capstone/Video 1.png',
      'Figma Design Capstone/Video 2.png',
      'Figma Design Capstone/Video 3.png',
      'Figma Design Capstone/Video 4.png',
      'Figma Design Capstone/Quiz Select.png',
      'Figma Design Capstone/Quiz Select 2.png',
      'Figma Design Capstone/Q1.png',
      'Figma Design Capstone/QUIZ 21.png',
      'Figma Design Capstone/QUIZ 22.png',
      'Figma Design Capstone/QUIZ 23.png',
      'Figma Design Capstone/QUIZ 24.png',
      'Figma Design Capstone/QUIZ 25.png',
      'Figma Design Capstone/QUIZ 26.png',
      'Figma Design Capstone/QUIZ 27.png',
      'Figma Design Capstone/QUIZ 28.png',
      'Figma Design Capstone/QUIZ 29.png',
      'Figma Design Capstone/QUIZ 30.png',
      'Figma Design Capstone/quizdone 1.png'
    ]
  },
  victory: {
    title: 'Victory Liner Booking App',
    imgs: [
      'Figma Design Victory  Booking App/HOMEPAGE.png',
      'Figma Design Victory  Booking App/LOGIN.png',
      'Figma Design Victory  Booking App/BOOKING PLACE.png',
      'Figma Design Victory  Booking App/PASSENGERS COUNT.png',
      'Figma Design Victory  Booking App/MENU BAR.png'
    ]
  },
  urdago: {
    title: 'UrdaGo Ride App',
    imgs: [
      'Figma Design UrdaGo/1. Splash Screen.png',
      'Figma Design UrdaGo/2. Onboarding \u2013 Book a Ride.png',
      'Figma Design UrdaGo/3. Onboarding \u2013 Transparent Fare.png',
      'Figma Design UrdaGo/4. Login Screen.png',
      'Figma Design UrdaGo/5. Passenger Home.png',
      'Figma Design UrdaGo/SS.png'
    ]
  },
  intern: {
    title: 'Pandanchian App',
    imgs: [
      'Figma Design Intern/ON BOARDING.png',
      'Figma Design Intern/ON BOARDING 2.png',
      'Figma Design Intern/ON BOARDING 3.png',
      'Figma Design Intern/LOGIN.png',
      'Figma Design Intern/REGISTER FLOW 2.png',
      'Figma Design Intern/REGISTER FLOW 3.png',
      'Figma Design Intern/REGISTER FLOW  4.png',
      'Figma Design Intern/REGISTER FLOW 8.png',
      'Figma Design Intern/REGISTER CATEGORY.png',
      'Figma Design Intern/REGISTER CATEGORY (1).png',
      'Figma Design Intern/REGISTER CATEGORY (2).png',
      'Figma Design Intern/Done Register.png',
      'Figma Design Intern/HOME SCREEN.png',
      'Figma Design Intern/HOME.png',
      'Figma Design Intern/FEED.png',
      'Figma Design Intern/Board.png',
      'Figma Design Intern/DOCS.png',
      'Figma Design Intern/DOCUMENTS.png',
      'Figma Design Intern/MENU BAR.png',
      'Figma Design Intern/MENU UPLOAD.png',
      'Figma Design Intern/Post Upload.png',
      'Figma Design Intern/TAKE PHOTO.png',
      'Figma Design Intern/UPLOAD VERIFY.png',
      'Figma Design Intern/Component Bot.png',
      'Figma Design Intern/Component Chat  bot.png',
      'Figma Design Intern/MENU BOT SET.png'
    ]
  },
  petpatrol: {
    title: 'PetPatrol App',
    imgs: [
      'Figma Design PetPatrol/\uD83C\uDFE0 Home Screen.png',
      'Figma Design PetPatrol/\uD83C\uDFF7\uFE0F Categories.png',
      'Figma Design PetPatrol/\uD83D\uDCE6 Product Detail.png',
      'Figma Design PetPatrol/\u2764\uFE0F Wishlist.png',
      'Figma Design PetPatrol/\uD83D\uDED2 Cart.png',
      'Figma Design PetPatrol/\uD83D\uDCB3 Checkout.png',
      'Figma Design PetPatrol/\u2705 Order Success.png',
      'Figma Design PetPatrol/\uD83D\uDC64 Profile.png',
      'Figma Design PetPatrol/\uD83D\uDCAC Support.png'
    ]
  },
  burger: {
    title: 'Burger Ordering App',
    imgs: [
      'Figma Design Burger APP/Start Up.png',
      'Figma Design Burger APP/Start Up 2.png',
      'Figma Design Burger APP/Start Up 3.png',
      'Figma Design Burger APP/Menu 1.png',
      'Figma Design Burger APP/Menu 2.png',
      'Figma Design Burger APP/Menu 2 (1).png',
      'Figma Design Burger APP/Menu 3.png',
      'Figma Design Burger APP/ORDER 1.png',
      'Figma Design Burger APP/ORDER 1 (1).png',
      'Figma Design Burger APP/ORDER 2.png',
      'Figma Design Burger APP/ORDER 3.png',
      'Figma Design Burger APP/ORDER 4.png',
      'Figma Design Burger APP/ORDER5.png',
      'Figma Design Burger APP/ORDER 6.png',
      'Figma Design Burger APP/ORDER 7.png',
      'Figma Design Burger APP/ORDER 8.png',
      'Figma Design Burger APP/ORDER 9.png',
      'Figma Design Burger APP/ORDER 10.png',
      'Figma Design Burger APP/ORDER 11.png',
      'Figma Design Burger APP/ORDER 12.png',
      'Figma Design Burger APP/ORDER 13.png',
      'Figma Design Burger APP/PAYMENT.png',
      'Figma Design Burger APP/PAYMENT DONE.png',
      'Figma Design Burger APP/TRACK ORDER.png',
      'Figma Design Burger APP/TRACKER ORDER 2.png'
    ]
  },
  inventra: {
    title: 'Inventra App',
    imgs: [
      'Figma Inventra APP/a1.jpg',
      'Figma Inventra APP/a2.jpg',
      'Figma Inventra APP/a3.jpg',
      'Figma Inventra APP/a4.jpg',
      'Figma Inventra APP/a5.jpg'
    ]
  },
  webui: {
    title: 'Web UI Design Collection',
    imgs: [
      'Figma Design Web Random UI/Web.png',
      'Figma Design Web Random UI/web1.png',
      'Figma Design Web Random UI/web2.png',
      'Figma Design Web Random UI/Burger webpage.png',
      'Figma Design Web Random UI/Burger webpage 1.png',
      'Figma Design Web Random UI/Burger About section.png',
      'Figma Design Web Random UI/Burger About section 1.png',
      'Figma Design Web Random UI/Burger About section 11.png',
      'Figma Design Web Random UI/Frame 2.png',
      'Figma Design Web Random UI/1.png',
      'Figma Design Web Random UI/h1.png',
      'Figma Design Web Random UI/H2.png',
      'Figma Design Web Random UI/H3.png',
      'Figma Design Web Random UI/H4.png',
      'Figma Design Web Random UI/H5.png',
      'Figma Design Web Random UI/H6.png',
      'Figma Design Web Random UI/H7.png',
      'Figma Design Web Random UI/H8.png',
      'Figma Design Web Random UI/H9.png',
      'Figma Design Web Random UI/H10.png',
      'Figma Design Web Random UI/H11.png',
      'Figma Design Web Random UI/H12.png',
      'Figma Design Web Random UI/H13.png',
      'Figma Design Web Random UI/H14.png',
      'Figma Design Web Random UI/H15.png',
      'Figma Design Web Random UI/s1 1.png',
      'Figma Design Web Random UI/s2 1.png',
      'Figma Design Web Random UI/s3 1.png',
      'Figma Design Web Random UI/s4 1.png',
      'Figma Design Web Random UI/s5 1.png',
      'Figma Design Web Random UI/W2 1.png',
      'Figma Design Web Random UI/W3 1.png',
      'Figma Design Web Random UI/w4 1.png',
      'Figma Design Web Random UI/w5 1.png',
      'Figma Design Web Random UI/w6 1.png',
      'Figma Design Web Random UI/b45 1.png',
      'Figma Design Web Random UI/SS3.png',
      'Figma Design Web Random UI/SS4.png',
      'Figma Design Web Random UI/img1.png',
      'Figma Design Web Random UI/hd.png',
      'Figma Design Web Random UI/hd (1).png'
    ]
  }
};

/* ===== LIGHTBOX ===== */
let cur = { key: '', idx: 0 };
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbTitle = document.getElementById('lbTitle');
const lbCounter = document.getElementById('lbCounter');
const lbThumbs = document.getElementById('lbThumbs');

function openGallery(key) {
  cur = { key, idx: 0 };
  buildThumbs();
  renderImg();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function buildThumbs() {
  const g = galleries[cur.key];
  lbThumbs.innerHTML = g.imgs.map((src, i) =>
    `<div class="lb-thumb${i===0?' active':''}" onclick="jumpTo(${i})"><img src="${src}" alt="" loading="lazy"></div>`
  ).join('');
}

function renderImg() {
  const g = galleries[cur.key];
  lbTitle.textContent = g.title;
  lbCounter.textContent = (cur.idx + 1) + ' / ' + g.imgs.length;
  lbImg.classList.add('fading');
  setTimeout(() => {
    lbImg.src = g.imgs[cur.idx];
    lbImg.classList.remove('fading');
  }, 200);
  lbThumbs.querySelectorAll('.lb-thumb').forEach((t, i) => {
    t.classList.toggle('active', i === cur.idx);
  });
  const active = lbThumbs.querySelector('.lb-thumb.active');
  if (active) active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}

function nextImg() {
  cur.idx = (cur.idx + 1) % galleries[cur.key].imgs.length;
  renderImg();
}

function prevImg() {
  cur.idx = (cur.idx - 1 + galleries[cur.key].imgs.length) % galleries[cur.key].imgs.length;
  renderImg();
}

function jumpTo(i) {
  cur.idx = i;
  renderImg();
}

lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'ArrowRight') nextImg();
  if (e.key === 'ArrowLeft') prevImg();
  if (e.key === 'Escape') closeLightbox();
});

/* ===== TOUCH SWIPE ===== */
let touchStartX = 0;
lightbox.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) diff > 0 ? nextImg() : prevImg();
});
