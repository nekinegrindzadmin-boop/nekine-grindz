(function () {
  const MENU_ITEMS = [
    { id: 'm1', category: 'musubi', tag: 'Signature', name: 'Classic Spam Musubi', price: 4.50, desc: 'Seared Spam glazed in scratch sweet shoyu over warm seasoned rice, wrapped in crisp nori.' },
    { id: 'm2', category: 'musubi', tag: 'Loaded', name: 'Spam & Egg Musubi', price: 5.50, desc: 'Our classic glazed Spam stacked with a fluffy folded egg layer and furikake.' },
    { id: 'm3', category: 'musubi', tag: 'Spicy', name: 'Spicy Mayo Musubi', price: 5.00, desc: 'Grilled Spam finished with house sriracha aioli and toasted sesame seeds.' },
    { id: 'p1', category: 'plates', tag: 'Fan Favorite', name: 'Kalua Pork Plate', price: 15.00, desc: 'Slow-roasted smoky pulled pork with tender cabbage, two scoops of rice, and classic mac salad.' },
    { id: 'p2', category: 'plates', tag: 'Scratch Sauce', name: 'Teriyaki Chicken Plate', price: 15.00, desc: 'Char-grilled marinated chicken thighs glazed in scratch teriyaki, served with rice and mac salad.' },
    { id: 'p3', category: 'plates', tag: 'Crispy', name: 'Chicken Katsu Plate', price: 16.00, desc: 'Panko-crusted crispy chicken cutlet sliced thick with house katsu sauce, two scoops rice, and mac salad.' },
    { id: 's1', category: 'sides', tag: 'House Made', name: 'Hawaiian Mac Salad', price: 4.00, desc: 'Creamy, peppery island-style macaroni salad chilled to perfection.' },
    { id: 's2', category: 'sides', tag: 'Refreshing', name: 'POG Island Cooler', price: 3.50, desc: 'Ice-cold passionfruit, orange, and guava juice blend.' },
    { id: 's3', category: 'sides', tag: 'Snack', name: 'Furikake Kettle Chips', price: 3.00, desc: 'Crunchy sea salt chips tossed with savory seaweed and toasted sesame.' }
  ];

  const SCHEDULE_STOPS = [
    { type: 'weekday', day: 'Wednesday', time: '11:00 AM - 2:30 PM', spot: 'Public Square Lunch Pop-Up', city: 'Watertown, NY', note: 'Full musubi and plate lunch lineup.' },
    { type: 'weekday', day: 'Friday', time: '4:00 PM - 8:00 PM', spot: 'Local Brewery Evening Service', city: 'Watertown / Sackets Harbor', note: 'Hot plates, musubi packs, and vinyl stickers.' },
    { type: 'weekend', day: 'Saturday', time: '12:00 PM - 6:00 PM', spot: 'Weekend Community Market', city: 'Jefferson County, NY', note: 'Rotating island specials while supplies last.' }
  ];

  const MERCH_ITEMS = [
    { id: 'st1', name: 'Watertown to Kona Sticker', price: 4.00, desc: '3-inch weatherproof kiss-cut vinyl.' },
    { id: 'st2', name: 'Atompunk Trailer Die-Cut', price: 4.00, desc: 'Retro-futuristic food trailer badge.' },
    { id: 'st3', name: 'MRE Musubi Sticker', price: 4.00, desc: 'Field-ready Spam musubi mashup graphic.' },
    { id: 'st4', name: 'Full 4-Pack Sticker Bundle', price: 12.00, desc: 'Includes all core NEKine Grindz designs.' }
  ];

  const TIER_RATES = {
    musubi: { name: 'Musubi & Snack Bar', rate: 12 },
    plate: { name: 'Classic Plate Lunch (2 Entrees)', rate: 18 },
    luau: { name: 'Full Island Spread (3 Entrees + Musubi)', rate: 24 }
  };

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('btn-mobile-menu');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileNav.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
    });
    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Menu page
  const menuGrid = document.getElementById('menu-grid');
  const menuFilters = document.getElementById('menu-filters');
  if (menuGrid) {
    let activeCategory = 'all';
    function renderMenu() {
      const items = activeCategory === 'all' ? MENU_ITEMS : MENU_ITEMS.filter(i => i.category === activeCategory);
      menuGrid.innerHTML = items.map(item => `
        <article class="nb-box p-6 flex flex-col justify-between gap-4">
          <div class="space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="nb-tag bg-[#E6C556] text-[#231F20]">${item.tag}</span>
              <span class="font-title text-xl text-[#DD6F3E]">$${item.price.toFixed(2)}</span>
            </div>
            <h2 class="font-title text-2xl text-[#231F20]">${item.name}</h2>
            <p class="text-sm text-[#231F20]/85">${item.desc}</p>
          </div>
          <div class="flex items-center justify-between pt-2 border-t-2 border-[#231F20]/15">
            <span class="text-xs font-extrabold uppercase text-[#231F20]/70">Made to order</span>
            <button type="button" disabled aria-disabled="true" class="nb-btn nb-btn-soon px-3.5 py-1.5 text-xs" title="Online ordering coming soon">
              <i data-lucide="clock" class="w-3.5 h-3.5"></i>
              <span>Coming Soon</span>
            </button>
          </div>
        </article>`).join('');
      if (window.lucide) lucide.createIcons();
    }

    if (menuFilters) {
      menuFilters.addEventListener('click', (e) => {
        const btn = e.target.closest('.menu-filter');
        if (!btn) return;
        activeCategory = btn.getAttribute('data-cat');
        document.querySelectorAll('.menu-filter').forEach(b => b.classList.toggle('nb-filter-active', b === btn));
        renderMenu();
      });
    }
    renderMenu();
  }

  // Schedule page
  const scheduleGrid = document.getElementById('schedule-grid');
  if (scheduleGrid) {
    let activeSchedule = 'all';
    function renderSchedule() {
      const list = activeSchedule === 'all' ? SCHEDULE_STOPS : SCHEDULE_STOPS.filter(s => s.type === activeSchedule);
      scheduleGrid.innerHTML = list.map(stop => `
        <article class="nb-box p-6 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="nb-tag bg-[#DD6F3E] text-[#FEF2D8]">${stop.day}</span>
            <span class="text-xs font-extrabold">${stop.time}</span>
          </div>
          <h2 class="font-title text-2xl text-[#231F20]">${stop.spot}</h2>
          <p class="text-xs font-extrabold uppercase tracking-wider text-[#DD6F3E]">${stop.city}</p>
          <p class="text-sm text-[#231F20]/85">${stop.note}</p>
        </article>`).join('');
    }

    document.querySelectorAll('.sched-filter').forEach(btn => {
      btn.addEventListener('click', () => {
        activeSchedule = btn.getAttribute('data-sched');
        document.querySelectorAll('.sched-filter').forEach(b => b.classList.toggle('nb-filter-active', b === btn));
        renderSchedule();
      });
    });
    renderSchedule();
  }

  // Catering page
  const guestSlider = document.getElementById('guest-slider');
  const guestCountLabel = document.getElementById('guest-count-label');
  const cateringEstimate = document.getElementById('catering-estimate');
  const hiddenGuests = document.getElementById('cat-guests-hidden');
  const hiddenTier = document.getElementById('cat-tier-hidden');
  const hiddenEstimate = document.getElementById('cat-estimate-hidden');
  const hiddenSubject = document.getElementById('cat-subject');
  let activeTier = 'plate';

  function updateCateringEstimate() {
    if (!guestSlider || !guestCountLabel || !cateringEstimate) return;
    const guests = Number(guestSlider.value);
    const tier = TIER_RATES[activeTier];
    const estimateText = '$' + (guests * tier.rate).toLocaleString();
    guestCountLabel.textContent = guests + ' Guests';
    cateringEstimate.textContent = estimateText;
    if (hiddenGuests) hiddenGuests.value = guests + ' Guests';
    if (hiddenTier) hiddenTier.value = tier.name + ' ($' + tier.rate + ' / guest)';
    if (hiddenEstimate) hiddenEstimate.value = estimateText;
  }

  if (guestSlider && guestCountLabel && cateringEstimate) {
    guestSlider.addEventListener('input', updateCateringEstimate);
    document.querySelectorAll('.tier-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTier = btn.getAttribute('data-tier');
        document.querySelectorAll('.tier-btn').forEach(b => {
          const act = b === btn;
          b.classList.toggle('nb-btn-yellow', act);
          b.classList.toggle('nb-btn-cream', !act);
        });
        updateCateringEstimate();
      });
    });
    updateCateringEstimate();
  }

  const cateringForm = document.getElementById('catering-form');
  const cateringStatus = document.getElementById('catering-status');
  const submitCateringBtn = document.getElementById('btn-submit-catering');
  const submitCateringLabel = document.getElementById('btn-submit-catering-label');

  function showCateringStatus(message, isError) {
    if (!cateringStatus) return;
    cateringStatus.textContent = message;
    cateringStatus.classList.remove('hidden', 'nb-status-success', 'nb-status-error');
    cateringStatus.classList.add(isError ? 'nb-status-error' : 'nb-status-success');
  }

  if (cateringForm) {
    cateringForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      updateCateringEstimate();

      const nameInput = document.getElementById('cat-name');
      const dateInput = document.getElementById('cat-date');
      if (hiddenSubject) {
        const senderName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'New Inquiry';
        const eventDate = dateInput && dateInput.value ? ' - ' + dateInput.value : '';
        hiddenSubject.value = 'NEKine Grindz Catering Request: ' + senderName + eventDate;
      }

      if (submitCateringBtn) submitCateringBtn.disabled = true;
      if (submitCateringLabel) submitCateringLabel.textContent = 'Sending Request...';

      try {
        const response = await fetch(cateringForm.action, {
          method: 'POST',
          body: new FormData(cateringForm),
          headers: { Accept: 'application/json' }
        });

        if (response.ok) {
          showCateringStatus('Mahalo! Your catering request has been sent. We will follow up by email soon.', false);
          cateringForm.reset();
          updateCateringEstimate();
        } else {
          let errorText = 'Could not send your request right now. Please try again or email nekinegrindz.admin@gmail.com directly.';
          try {
            const data = await response.json();
            if (data && Array.isArray(data.errors) && data.errors.length > 0) {
              errorText = data.errors.map(err => err.message).join(' ');
            }
          } catch (_) {
            // Ignore non-JSON error responses
          }
          showCateringStatus(errorText, true);
        }
      } catch (_) {
        showCateringStatus('Network error while sending. Please check your connection or email nekinegrindz.admin@gmail.com directly.', true);
      } finally {
        if (submitCateringBtn) submitCateringBtn.disabled = false;
        if (submitCateringLabel) submitCateringLabel.textContent = 'Send Catering Request';
      }
    });
  }

  // Stickers & Merch page
  const merchGrid = document.getElementById('merch-grid');
  if (merchGrid) {
    merchGrid.innerHTML = MERCH_ITEMS.map(item => `
      <div class="nb-box p-4 flex flex-col justify-between gap-3">
        <div>
          <div class="flex items-center justify-between gap-2">
            <h2 class="font-extrabold text-sm text-[#231F20]">${item.name}</h2>
            <span class="font-title text-lg text-[#DD6F3E]">$${item.price.toFixed(2)}</span>
          </div>
          <p class="text-xs text-[#231F20]/80 mt-1">${item.desc}</p>
        </div>
        <button type="button" disabled aria-disabled="true" class="nb-btn nb-btn-soon px-3 py-1.5 text-xs self-start" title="Online merch drops coming soon">
          <i data-lucide="clock" class="w-3.5 h-3.5"></i>
          <span>Coming Soon</span>
        </button>
      </div>`).join('');
  }

  if (window.lucide) {
    lucide.createIcons();
  }
})();
