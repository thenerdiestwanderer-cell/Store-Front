'use strict';

const $ = selector => document.querySelector(selector);
const page = $('#page');
const homeTitle = document.title;
const categories = Object.entries(collections).filter(([, c]) => c.image);
const byId = new Map(products.map(product => [product.id, product]));
const money = cents => '$' + (cents / 100).toFixed(2);
const heading = 'font-heading text-5xl text-pretty max-md:text-3xl md:text-4xl leading-tight tracking-tight text-balance';
const button = 'button-primary inline-flex items-center justify-center h-11 px-6 rounded-button';

function escapeHTML(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function collectionList(active) {
  return `<ul class="collection-list">${categories.map(([id, c]) => `
    <li class="m-0"><a class="no-underline text-on-surface" href="#/collections/${id}" ${active === id ? 'aria-current="page"' : ''}>
      <span><img src="${c.image}" alt="" loading="lazy" width="400" height="400"></span>
      ${escapeHTML(c.title)}
    </a></li>`).join('')}</ul>`;
}

function breadcrumbs(title, isShop = false) {
  return `<nav aria-label="Breadcrumb" class="py-1 flex flex-wrap items-center gap-2 text-xs md:text-sm">
    <a href="#/" class="text-on-surface-secondary hover:underline">Home</a> /
    ${isShop ? '' : '<a href="#/collections/all" class="text-on-surface-secondary hover:underline">Shop All</a> /'}
    ${escapeHTML(title)}
  </nav>`;
}

function price(product) {
  const {price, regularPrice} = product;
  if (regularPrice <= price) return money(price);
  const discount = Math.round(100 * (1 - price / regularPrice));
  return `<span class="text-sale">${money(price)}</span>
    <s class="text-compare text-sm">${money(regularPrice)}</s>
    <span class="text-sale text-sm">(-${discount}%)</span>`;
}

function soldOut(product) {
  return product.available ? '' : '<span class="sold-out">Sold out</span>';
}

function card(product) {
  const [front, back] = product.images;
  return `<li>
    <a class="product-card group" href="#/products/${product.handle}">
      <div class="relative bg-white">
        ${soldOut(product)}
        <img src="${front.file}" alt="${escapeHTML(front.alt)}" loading="lazy" width="1200" height="1200">
        <img src="${back.file}" alt="" loading="lazy" width="1200" height="1200">
      </div>
      <div class="flex flex-col gap-1 px-0.5">
        <h3 class="text-sm font-semibold leading-snug group-hover:underline underline-offset-2">${escapeHTML(product.title)}</h3>
        <div class="inline-flex items-baseline gap-2 flex-wrap text-sm leading-relaxed font-medium">${price(product)}</div>
      </div>
    </a>
  </li>`;
}

function searchProducts(query) {
  const terms = query.toLowerCase().trim().split(/\s+/);
  return products.filter(p => {
    const names = categories.filter(([, c]) => c.products.includes(p.id)).map(([, c]) => c.title);
    const text = [p.title, ...names, ...p.description].join(' ').toLowerCase();
    return terms.every(term => text.includes(term));
  });
}

function suggestions(input) {
  const box = input.closest('.header-search, #search-panel').querySelector('.suggestions');
  const query = input.value.trim().toLowerCase();
  const matches = categories.filter(([, c]) => c.title.toLowerCase().includes(query)).slice(0, 4);
  const links = matches.map(([id, c]) => `<a class="text-on-surface no-underline" href="#/collections/${id}">${escapeHTML(c.title)}</a>`);
  if (query) {
    links.push(...searchProducts(query).slice(0, 6).map(p =>
      `<a class="text-on-surface no-underline" href="#/products/${p.handle}">${escapeHTML(p.title)}</a>`));
  }
  box.innerHTML = links.join('') || '<p class="p-3">No matching tags</p>';
  box.hidden = false;
}

const sorts = {
  'Featured': null,
  'Best selling': (a, b) => a.bestSelling - b.bestSelling,
  'Alphabetically, A-Z': (a, b) => a.title.localeCompare(b.title, 'en'),
  'Alphabetically, Z-A': (a, b) => b.title.localeCompare(a.title, 'en'),
  'Price, low to high': (a, b) => a.price - b.price,
  'Price, high to low': (a, b) => b.price - a.price,
  'Date, old to new': (a, b) => a.created.localeCompare(b.created),
  'Date, new to old': (a, b) => b.created.localeCompare(a.created)
};

function collectionIntro(collection) {
  if (!collection?.description) return '';
  // The catalog contains the store's own formatted paragraphs and headings.
  const intro = collection.description.split('</p>')[0].slice(3);
  return `<p class="summary-text">${intro}</p>
    <details class="group max-w-3xl">
      <summary class="inline-flex cursor-pointer text-sm md:text-base font-semibold underline underline-offset-4">
        <span class="group-open:hidden">Read more</span><span class="hidden group-open:inline">Show less</span>
      </summary>
      <div class="richtext mb-3 text-sm md:text-base leading-relaxed text-on-surface-secondary">${collection.description}</div>
    </details>`;
}

function renderListing(path, params) {
  const id = path.split('/')[2];
  const tags = path === '/pages/bag-tags';
  const search = path === '/search';
  const query = params.get('q') || '';
  const collection = path.startsWith('/collections/') ? collections[id] : null;
  const title = tags ? 'Bag Tags' : search ? 'Search' : collection?.title || 'Shop All';
  const items = search ? searchProducts(query) : collection ? collection.products.map(key => byId.get(key)) : [...products];
  const order = params.get('sort') || (collection || search ? 'Featured' : 'Alphabetically, A-Z');
  if (Object.hasOwn(sorts, order) && sorts[order]) items.sort(sorts[order]);

  const filter = $('#filters form');
  const fields = filter.elements;
  for (const key of ['in', 'out']) fields[key].checked = params.has(key);
  for (const key of ['min', 'max']) fields[key].value = params.get(key) || '';
  const filtered = items.filter(p => {
    if (fields.in.checked !== fields.out.checked && p.available !== fields.in.checked) return false;
    return p.price >= Number(fields.min.value) * 100 && (!fields.max.value || p.price <= Number(fields.max.value) * 100);
  });
  const perPage = tags ? products.length : 48;
  const pages = Math.ceil(filtered.length / perPage);
  const current = Math.max(1, Math.min(pages, parseInt(params.get('page'), 10) || 1));
  const cards = filtered.slice((current - 1) * perPage, current * perPage).map(card);
  const pagination = Array.from({length: pages}, (_, index) => {
    const next = new URLSearchParams(params);
    next.set('page', index + 1);
    return `<a href="#${path}?${escapeHTML(next.toString())}" aria-label="Page ${index+1}" ${index+1 === current ? 'aria-current="page"' : ''}>${index+1}</a>`;
  });

  page.innerHTML = `<section class="max-w-page mx-auto px-margin pt-6 md:pt-8 pb-12 ${tags ? 'lg:pt-10' : ''}">
    ${tags || search ? '' : `<div class="mb-4">${breadcrumbs(title, id === 'all')}</div>`}
    <div class="intro flex flex-col gap-2 md:gap-3 border-b border-on-surface/15 pb-5 md:pb-6">
      <h1 class="${heading}">${escapeHTML(title)}</h1>
      ${tags ? '<p class="text-sm md:text-base text-on-surface-secondary">Clip-on luggage and bag ID tags with personality. Pick a collection or browse every design below.</p>' : collectionIntro(collection)}
      ${search ? `<form role="search">
        <input aria-label="Search tags" type="search" name="q" placeholder="Search bag tags" value="${escapeHTML(query)}">
        <button class="${button}">Search</button></form>` : ''}
    </div>
    ${search ? '' : `<div class="pt-5 md:pt-6 pb-4 md:pb-5">
      <h2 class="collection-heading mb-3">Shop by collection</h2>${collectionList(id)}
    </div>`}
    ${tags ? '<h2 class="collection-heading mb-4 border-t border-on-surface/15 pt-5 md:pt-6">All bag tags</h2>' : `
      <div class="toolbar flex flex-wrap items-center justify-between gap-4 mb-6 ${search ? 'mt-6' : ''}">
        <button data-open="filters" class="button-outline h-11 px-4 rounded-button text-xs md:text-sm font-bold uppercase tracking-[0.12em]">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M3 7h11m4 0h3M3 17h4m4 0h10"/><circle cx="16" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>
          </svg> Filter
        </button>
        <span class="${filtered.length === items.length && !search ? 'sr-only' : 'text-sm'}" role="status">${filtered.length} products</span>
        <label class="flex items-center gap-2 whitespace-nowrap text-sm text-on-surface-secondary">Sort by
          <select id="sort" class="font-medium border border-border rounded-input bg-surface px-3 py-2 text-on-surface">
            ${Object.keys(sorts).map(key => `<option ${key === order ? 'selected' : ''}>${key}</option>`).join('')}
          </select>
        </label>
      </div>`}
    ${cards.length ? `<ul class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-2 gap-y-6 md:gap-x-4 md:gap-y-8 mb-8" id="product-grid">${cards.join('')}</ul>` :
      '<p class="py-12 text-center">No matching products. <a class="underline" href="#/collections/all">Shop all tags</a></p>'}
    ${pages > 1 ? `<nav class="pagination" aria-label="Pages">${pagination.join('')}</nav>` : ''}
  </section>`;

  function update() {
    params.delete('page');
    location.hash = path + '?' + params;
    $('#filters').close();
  }
  if (!tags) {
    $('#sort').onchange = event => {
      params.set('sort', event.target.value);
      update();
    };
    filter.onsubmit = event => {
      event.preventDefault();
      const values = new FormData(filter);
      for (const key of ['in', 'out', 'min', 'max']) {
        const value = values.get(key);
        if (value) params.set(key, value);
        else params.delete(key);
      }
      update();
    };
  }
}

function renderProduct(product) {
  page.innerHTML = `<section class="max-w-page mx-auto px-margin pb-4">
    <div class="pt-6 pb-4 md:pt-8 md:pb-6">${breadcrumbs(product.title)}</div>
    <div class="grid grid-cols-1 product-grid gap-6 md:gap-12 mb-16">
      <div class="relative min-w-0">
        ${soldOut(product)}
        <div class="gallery">${product.images.map(im => `
          <button data-open="zoom" aria-label="View image: ${escapeHTML(im.alt)}">
            <img src="${im.file}" alt="${escapeHTML(im.alt)}">
          </button>`).join('')}
        </div>
      </div>
      ${$('#product-info').innerHTML}
    </div>
  </section>`;
  $('[data-title]').textContent = product.title;
  $('[data-price]').innerHTML = price(product);
  $('[data-description]').innerHTML = product.description.map(p => `<p>${escapeHTML(p)}</p>`).join('') +
    `<ul>${features[product.features].map(f => `<li>${escapeHTML(f)}</li>`).join('')}</ul>`;
  $('#check-product').href = '#/pages/contact?tag=' + encodeURIComponent(product.id);
  const add = $('#add-to-bag');
  add.textContent = 'Save to bag';
  const quantity = $('#quantity');
  for (const step of page.querySelectorAll('[data-step]')) {
    step.onclick = () => quantity.stepUp(Number(step.dataset.step));
  }
  add.onclick = () => {
    if (!quantity.reportValidity()) return;
    setQuantity(product, (bag[product.id] || 0) + quantity.valueAsNumber);
    $('#bag').showModal();
  };
}

// The bag is a saved list. It does not reserve inventory or submit orders.
const storageKey = 'wander-essentials-bag';
const bag = {};
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  for (const product of products) {
    const qty = saved?.[product.id];
    if (Number.isInteger(qty) && qty > 0 && qty <= 99) bag[product.id] = qty;
  }
} catch { /* Storage can be disabled when opening the file directly. */ }

function setQuantity(product, quantity) {
  if (quantity > 0) bag[product.id] = Math.min(99, quantity);
  else delete bag[product.id];
  try { localStorage.setItem(storageKey, JSON.stringify(bag)); } catch { /* In-memory cart. */ }
  renderBag();
}

function renderBag() {
  const items = Object.entries(bag).map(([id, qty]) => ({p: byId.get(id), qty}));
  const count = items.reduce((n, item) => n + item.qty, 0);
  $('#bag-count').hidden = !count;
  $('#bag-count').textContent = count;
  $('[data-open="bag"]').setAttribute('aria-label', `Bag (${count} items)`);
  const subtotal = items.reduce((sum, {p, qty}) => sum + p.price * qty, 0);
  $('#bag-contents').innerHTML = count ? items.map(({p, qty}) => `
    <div class="bag-item">
      <img src="${p.images[0].file}" alt="" width="82" height="82">
      <div>
        <a class="font-bold" href="#/products/${p.handle}">${escapeHTML(p.title)}</a>
        <p>${money(p.price * qty)}</p>
        <div class="quantity">
          <button data-adjust="-1" data-id="${p.id}" aria-label="Decrease quantity">−</button>
          ${qty}
          <button data-adjust="1" data-id="${p.id}" aria-label="Increase quantity">+</button>
          <button data-adjust="0" data-id="${p.id}" class="underline">Remove</button>
        </div>
      </div>
    </div>`).join('') + `
    <p class="my-6 font-bold">Subtotal ${money(subtotal)}</p>
    <p class="mb-4 text-sm">Saved on this device for reference. Orders and payments are off.</p>
    <a href="#/pages/contact?bag=1" class="${button} w-full">Ask about these tags</a>` :
    `<div class="text-center py-12"><p class="mb-6">Your bag is empty.</p>
      <a class="${button}" href="#/collections/all">Continue shopping</a></div>`;
}

const toggle = $('#shop-toggle');
const dropdown = $('.nav-has-dropdown');
function openShop(open) {
  dropdown.toggleAttribute('data-open', open);
  dropdown.toggleAttribute('data-suppress-hover', !open && dropdown.matches(':hover'));
  toggle.setAttribute('aria-expanded', open);
}
dropdown.onmouseleave = () => dropdown.removeAttribute('data-suppress-hover');
toggle.onclick = () => openShop(!dropdown.hasAttribute('data-open'));
dropdown.onfocusout = event => {
  if (!dropdown.contains(event.relatedTarget)) openShop(false);
};

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (dropdown.hasAttribute('data-open')) toggle.focus();
  openShop(false);
  $('#suggestions').hidden = true;
});

document.addEventListener('click', event => {
  const target = event.target;
  const link = target.closest('a');
  const opener = target.closest('button[data-open]');
  if (!target.closest('.header-search') || link) $('#suggestions').hidden = true;
  if (!dropdown.contains(target) || link) openShop(false);
  if (link || target.closest('[data-close]') || target.matches('#zoom img')) {
    $('dialog[open]')?.close();
  }
  if (target.matches('dialog')) {
    const rect = target.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) target.close();
  }
  if (opener) {
    const dialog = document.getElementById(opener.dataset.open);
    if (dialog.id === 'zoom') {
      const image = opener.querySelector('img');
      $('#zoom img').src = image.src;
      $('#zoom img').alt = image.alt;
    }
    dialog.showModal();
  }
  const adjust = target.closest('[data-adjust]');
  if (adjust) {
    const {id, adjust: change} = adjust.dataset;
    setQuantity(byId.get(id), change === '0' ? 0 : bag[id] + Number(change));
  }
  if (link?.matches('.skip')) {
    event.preventDefault();
    $('#main-content').focus();
  }
  if (link && link.hash === location.hash && link.getAttribute('href').startsWith('#/')) {
    window.scrollTo(0, 0);
  }
});

for (const input of document.querySelectorAll('.header-search input, #search-panel input')) {
  input.oninput = input.onfocus = () => suggestions(input);
}
$('.header-search').onfocusout = event => {
  if (!$('.header-search').contains(event.relatedTarget)) $('#suggestions').hidden = true;
};
document.addEventListener('submit', event => {
  if (event.target.id === 'contact_form') {
    event.preventDefault();
    const data = new FormData(event.target);
    const draft = [data.get('body'), '', data.get('name'), data.get('email'), data.get('phone')].join('\n').trim();
    $('#draft-text').value = draft;
    $('#open-email').href = 'mailto:' + $('#contact-address').textContent +
      '?subject=Wander%20Essentials%20inquiry&body=' + encodeURIComponent(draft);
    $('#email-draft').hidden = false;
    $('#draft-text').focus();
    return;
  }
  if (event.target.getAttribute('role') !== 'search') return;
  event.preventDefault();
  const query = event.target.elements.q.value.trim();
  $('#suggestions').hidden = true;
  $('#search-panel').close();
  location.hash = '/search?q=' + encodeURIComponent(query);
});

// Hash routes work from a local file as well as a subdirectory on a web host.
function render() {
  const [path, query] = (location.hash.slice(1) || '/').split('?');
  const params = new URLSearchParams(query);
  const template = [...document.querySelectorAll('[data-page]')].find(t => t.dataset.page === path);
  const product = products.find(p => path === '/products/' + p.handle);
  $('#home').hidden = path !== '/';
  page.hidden = path === '/';
  page.replaceChildren();
  $('dialog[open]')?.close();
  if (template) {
    page.append(template.content.cloneNode(true));
    if (path === '/pages/contact') {
      const tag = byId.get(params.get('tag'));
      const items = params.has('bag') ? Object.entries(bag).map(([id, qty]) => qty + ' × ' + byId.get(id).title) : [];
      if (tag) items.push(tag.title);
      if (items.length) $('#contact-message').value = "I'd like to ask about the following:\n" + items.join('\n');
      $('#contact_form').oninput = () => { $('#email-draft').hidden = true; };
    }
  } else if (product) {
    renderProduct(product);
  } else if (['/pages/bag-tags', '/collections/all', '/search'].includes(path) ||
             Object.keys(collections).some(id => path === '/collections/' + id)) {
    renderListing(path, params);
  } else if (path !== '/') {
    page.innerHTML = '<div class="max-w-page mx-auto px-margin py-12"><h1 class="font-heading text-3xl">Page not found</h1><a href="#/" class="underline">Back to the shop</a></div>';
  }
  document.title = path === '/' ? homeTitle : page.querySelector('h1').textContent + ' – Wander Essentials';
  if (path === '/pages/bags' && params.has('shop')) $('#bags-products').scrollIntoView();
  else window.scrollTo(0, 0);
}

for (const menu of document.querySelectorAll('[data-collection-links]')) {
  menu.innerHTML = categories.map(([id, c]) => `<a class="text-on-surface no-underline" href="#/collections/${id}">${escapeHTML(c.title)}</a>`).join('');
}
$('[data-collection-list]').innerHTML = collectionList();
$('#best-sellers').innerHTML = [...products].sort(sorts['Best selling']).slice(0, 4).map(card).join('');
renderBag();
render();
window.addEventListener('hashchange', render);
