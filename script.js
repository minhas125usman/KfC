(() => {
  // HERO SLIDER
  const slidesEl = document.getElementById('slides');
  const slides = slidesEl.children;
  const total = slides.length;
  let idx = 0;

  const prev = document.getElementById('prev');
  const next = document.getElementById('next');

  function go(i){
    idx = (i + total) % total;
    slidesEl.style.transform = `translateX(-${idx*100}%)`;
  }
  prev.addEventListener('click', ()=> go(idx-1));
  next.addEventListener('click', ()=> go(idx+1));

  // autoplay
  let timer = setInterval(()=> go(idx+1), 6000);
  [prev,next].forEach(el => el.addEventListener('click', ()=> {
    clearInterval(timer);
    timer = setInterval(()=> go(idx+1), 6000);
  }));

  // horizontal scroll with wheel for carousels
  function wireScroll(el){
    if(!el) return;
    el.addEventListener('wheel', (e) => {
      if(Math.abs(e.deltaY) < 1) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY + e.deltaX;
    });
  }
  wireScroll(document.getElementById('catRow'));
  wireScroll(document.getElementById('bestCards'));

  // mobile menu placeholder (toggle class for future expansion)
  document.getElementById('menuToggle').addEventListener('click', () => {
    alert('Mobile menu — implement your nav here');
  });

  // add-to-cart simple counter (local, not persistent)
  const cartCountEl = document.getElementById('cartCount');
  let cartCount = 0;
  document.querySelectorAll('.btn.add').forEach(btn => {
    btn.addEventListener('click', (e) => {
      cartCount++;
      cartCountEl.textContent = cartCount;
      // small visual feedback
      btn.classList.add('added');
      setTimeout(()=> btn.classList.remove('added'), 400);
    });
  });

  // CARD DETAIL PREVIEW: when clicking the card image show details in detailBox
  const detailBox = document.getElementById('detailBox');
  const detailImg = document.getElementById('detailImg');
  const detailTitle = document.getElementById('detailTitle');
  const detailPrice = document.getElementById('detailPrice');
  const detailDesc = document.getElementById('detailDesc');
  const detailAdd = document.getElementById('detailAdd');
  const detailClose = document.getElementById('detailClose');

  function openDetail(card){
    const img = card.querySelector('.food-img img').src;
    const title = card.querySelector('h3').textContent;
    const price = card.querySelector('.price-badge').textContent;
    const desc = card.getAttribute('data-desc') || 'Tasty item from our menu.';

    detailImg.src = img;
    detailTitle.textContent = title;
    detailPrice.textContent = price;
    detailDesc.textContent = desc;
    detailBox.setAttribute('aria-hidden','false');

    // attach add handler
    detailAdd.onclick = () => {
      cartCount++;
      cartCountEl.textContent = cartCount;
      detailBox.setAttribute('aria-hidden','true');
    }
  }

  document.querySelectorAll('.card').forEach(card => {
    // click image or title opens detail
    card.querySelector('.food-img').addEventListener('click', ()=> openDetail(card));
    card.querySelector('h3').addEventListener('click', ()=> openDetail(card));
  });

  detailClose.addEventListener('click', ()=> detailBox.setAttribute('aria-hidden','true'));

  // categories active state
  document.querySelectorAll('.cat').forEach(cat => {
    cat.addEventListener('click', ()=>{
      document.querySelectorAll('.cat').forEach(c=>c.classList.remove('active'));
      cat.classList.add('active');
      // you could filter cards here based on category using dataset
    });
  });

})();
