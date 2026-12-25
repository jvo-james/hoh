(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const state = { products: [], orders: [], customers: [], customOrders: [], socials: {}, activeOrder: null, editingProduct: null, imageUploads: [] };
  const statuses = ['Awaiting payment','Processing','Preparing order','Ready to ship','Shipped','Out for delivery','Delivered','On hold','Cancelled'];
  let toastTimer;

  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[character]));
  const money = (cents, currency = 'USD') => new Intl.NumberFormat('en-US', { style:'currency', currency:String(currency).toUpperCase(), maximumFractionDigits:2 }).format((Number(cents) || 0) / 100);
  const dateTime = (value) => {
    if (!value) return '—';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    return new Intl.DateTimeFormat(undefined, { dateStyle:'medium', timeStyle:'short' }).format(date);
  };
  const dateOnly = (value) => {
    if (!value) return '—';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? String(value) : new Intl.DateTimeFormat(undefined,{dateStyle:'medium'}).format(date);
  };
  const primaryImage = (product) => {
    const image = product?.images?.[0];
    return typeof image === 'string' ? image : image?.url || 'images/logo.webp';
  };
  const statusClass = (status) => status === 'Delivered' ? 'is-paid' : ['On hold','Cancelled','Payment setup failed','Payment expired'].includes(status) ? 'is-alert' : '';
  const statusPill = (status) => `<span class="admin-status-pill ${statusClass(status)}">${escapeHtml(status || 'Unknown')}</span>`;

  function toast(message) {
    const node = $('#globalToast');
    if (!node) return;
    node.textContent = message;
    node.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('is-visible'), 3200);
  }

  async function api(path, options = {}) {
    const response = await fetch(path, { credentials:'same-origin', ...options, headers:{ ...(options.body && !(options.body instanceof FormData) ? {'Content-Type':'application/json'} : {}), ...(options.headers || {}) } });
    let payload = {};
    try { payload = await response.json(); } catch (_) { /* handled below */ }
    if (!response.ok) {
      if (response.status === 401) showLogin();
      throw new Error(payload.error || 'Something went wrong. Please try again.');
    }
    return payload;
  }

  function showLogin() {
    $('#loginView').hidden = false;
    $('#appView').hidden = true;
  }

  function showApp(user) {
    $('#loginView').hidden = true;
    $('#appView').hidden = false;
    const initials = String(user?.name || user?.email || 'H').split(/[\s@.]+/).filter(Boolean).slice(0,2).map((part) => part[0].toUpperCase()).join('') || 'H';
    $('#adminInitials').textContent = initials;
  }

  async function checkSession() {
    try {
      const session = await api('/api/admin-auth');
      if (!session.authenticated) { showLogin(); return false; }
      showApp(session.user);
      await refreshDashboard();
      return true;
    } catch (error) { showLogin(); return false; }
  }

  async function refreshDashboard() {
    const data = await api('/api/admin-data');
    state.products = data.products || [];
    state.orders = data.orders || [];
    state.customers = data.customers || [];
    state.customOrders = data.customOrders || [];
    state.socials = data.socials || {};
    renderAll();
  }

  function setActiveTab(tab) {
    $$('.admin-nav [data-tab]').forEach((button) => button.classList.toggle('is-active', button.dataset.tab === tab));
    $$('.admin-view').forEach((view) => view.classList.toggle('is-active', view.dataset.view === tab));
    const button = $(`.admin-nav [data-tab="${tab}"]`);
    $('#pageHeading').textContent = button?.querySelector('span')?.textContent || 'Overview';
    window.scrollTo({ top:0, behavior:'smooth' });
  }

  function renderAll() {
    $('#navOrdersCount').textContent = state.orders.filter((order) => !['Delivered','Cancelled'].includes(order.status)).length;
    renderOverview();
    renderOrders();
    renderCustomOrders();
    renderProducts();
    renderCustomers();
    renderSocials();
  }

  function renderOverview() {
    const paid = state.orders.filter((order) => order.paymentStatus === 'paid');
    const revenue = paid.reduce((sum, order) => sum + (Number(order.totalAmountCents) || 0), 0);
    $('#statSales').textContent = money(revenue);
    $('#statOrders').textContent = paid.length;
    $('#statFulfilment').textContent = state.orders.filter((order) => ['Processing','Preparing order','Ready to ship','Shipped','Out for delivery'].includes(order.status)).length;
    $('#statCustomers').textContent = state.customers.length;
    $('#statOrdersNote').textContent = `${state.orders.length} orders recorded`;
    $('#statSalesNote').textContent = 'Confirmed Stripe payments';

    const now = new Date();
    const months = [];
    for (let i=5;i>=0;i-=1) {
      const d = new Date(now.getFullYear(), now.getMonth()-i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
      const amount = paid.filter((order) => {
        const orderDate = new Date(order.paidAt || order.createdAt || 0);
        return !Number.isNaN(orderDate.getTime()) && orderDate.getFullYear() === d.getFullYear() && orderDate.getMonth() === d.getMonth();
      }).reduce((sum, order) => sum + (Number(order.totalAmountCents) || 0), 0);
      months.push({ label:d.toLocaleDateString(undefined,{month:'short'}), amount, key });
    }
    const max = Math.max(1,...months.map((month) => month.amount));
    $('#salesChart').innerHTML = months.map((month) => `<div class="sales-month"><span class="sales-month-value">${month.amount ? escapeHtml(money(month.amount).replace('.00','')) : '—'}</span><div class="sales-month-track"><div class="sales-month-bar" style="height:${Math.max(month.amount ? 5 : 0, month.amount / max * 100)}%"></div></div><span class="sales-month-label">${month.label}</span></div>`).join('');

    const pulse = [
      ['Awaiting payment',state.orders.filter((o)=>o.status === 'Awaiting payment').length],
      ['Being prepared',state.orders.filter((o)=>['Processing','Preparing order','Ready to ship'].includes(o.status)).length],
      ['On the way',state.orders.filter((o)=>['Shipped','Out for delivery'].includes(o.status)).length],
      ['Delivered',state.orders.filter((o)=>o.status === 'Delivered').length]
    ];
    $('#orderPulse').innerHTML = pulse.map(([label,count]) => `<div class="order-pulse-row"><span>${label}</span><strong>${count}</strong></div>`).join('');
    const recent = [...state.orders].sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0)).slice(0,6);
    $('#recentOrdersBody').innerHTML = recent.length ? recent.map(orderRow).join('') : '<tr><td colspan="7" class="admin-empty">No orders yet.</td></tr>';
  }

  function orderRow(order) {
    return `<tr data-open-order="${escapeHtml(order.id)}"><td><span class="table-primary">${escapeHtml(order.orderNumber || '—')}</span><span class="table-secondary">${escapeHtml(order.paymentStatus || 'unpaid')}</span></td><td><span class="table-primary">${escapeHtml(order.customer?.name || 'Customer')}</span><span class="table-secondary">${escapeHtml(order.customer?.email || '')}</span></td><td>${escapeHtml(dateTime(order.createdAt))}</td><td>${(order.items || []).reduce((n,item)=>n+(Number(item.quantity)||1),0)} item(s)</td><td><span class="table-primary">${escapeHtml(money(order.totalAmountCents,order.currency||'USD'))}</span></td><td>${statusPill(order.status)}</td><td><button class="admin-open-row" type="button" data-open-order="${escapeHtml(order.id)}" aria-label="Open order"><i class="fa-solid fa-arrow-up-right-from-square"></i></button></td></tr>`;
  }

  function renderOrders() {
    const search = ($('#orderSearch')?.value || '').toLowerCase().trim();
    const filter = $('#orderFilter')?.value || 'all';
    const rows = [...state.orders].filter((order) => {
      const target = `${order.orderNumber} ${order.customer?.name} ${order.customer?.email} ${order.customer?.phone}`.toLowerCase();
      return (!search || target.includes(search)) && (filter === 'all' || order.status === filter);
    }).sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0));
    $('#ordersBody').innerHTML = rows.map(orderRow).join('');
    $('#ordersEmpty').hidden = rows.length > 0;
  }

  function orderItemsMarkup(items = []) {
    return items.map((item) => {
      const image = item.image || 'images/logo.webp';
      const options = Object.entries(item.options || {}).map(([key,value])=>`${key}: ${value}`).join(' · ');
      return `<div class="admin-order-item"><img src="${escapeHtml(image)}" alt="${escapeHtml(item.name || 'Product')}" loading="lazy"><div><strong>${escapeHtml(item.name || 'Product')}</strong><p>${escapeHtml(options || 'Standard selection')}</p><p>Product ID: ${escapeHtml(item.productId || '—')}</p><p>Unit price: ${escapeHtml(money(item.unitPriceCents))} · Quantity: ${Number(item.quantity)||1}</p></div><b>${escapeHtml(money(item.lineTotalCents))}</b></div>`;
    }).join('') || '<p class="admin-empty">No product lines were saved on this order.</p>';
  }

  function detailField(label, value, full = false) {
    return `<div class="admin-detail-field ${full?'full':''}"><small>${escapeHtml(label)}</small><strong>${escapeHtml(value || '—')}</strong></div>`;
  }

  function openOrder(orderId) {
    const order = state.orders.find((item) => item.id === orderId);
    if (!order) return;
    state.activeOrder = order;
    $('#drawerOrderNumber').textContent = order.orderNumber || 'Order details';
    const address = order.address || {};
    const history = (order.statusHistory || []).slice().reverse().map((entry)=>`<div class="admin-history-entry"><div><strong>${escapeHtml(entry.status || 'Update')}</strong><br>${escapeHtml(dateTime(entry.at))}${entry.note ? `<br>${escapeHtml(entry.note)}` : ''}</div></div>`).join('');
    $('#orderDrawerBody').innerHTML = `
      <div class="admin-drawer-summary"><div><span>Order total</span><strong>${escapeHtml(money(order.totalAmountCents,order.currency||'USD'))}</strong></div><div><span>Payment</span><strong>${escapeHtml(order.paymentStatus || 'unpaid')}</strong></div><div><span>Current stage</span><strong>${escapeHtml(order.status || '—')}</strong></div></div>
      <section class="admin-detail-section"><h3>Order timeline</h3><div class="admin-detail-grid">${detailField('Order number',order.orderNumber)}${detailField('Date and time placed',dateTime(order.createdAt))}${detailField('Payment received',dateTime(order.paidAt))}${detailField('Last status update',dateTime(order.statusUpdatedAt))}${detailField('Payment method',order.paymentMethod || 'Stripe Checkout')}${detailField('Card',order.cardDetails ? `${order.cardDetails.brand || 'Card'} ending ${order.cardDetails.last4 || '—'}` : 'Not available')}${detailField('Currency',(order.currency||'usd').toUpperCase())}</div></section>
      <section class="admin-detail-section"><h3>Customer details</h3><div class="admin-detail-grid">${detailField('Full name',order.customer?.name)}${detailField('Email address',order.customer?.email)}${detailField('Phone number',order.customer?.phone)}${detailField('Customer record',order.customer?.email ? 'Saved in customer list' : 'Not linked')}</div></section>
      <section class="admin-detail-section"><h3>Delivery address & preferences</h3><div class="admin-detail-grid">${detailField('Street address',[address.address1,address.address2].filter(Boolean).join(', '),true)}${detailField('City',address.city)}${detailField('State / region',address.state)}${detailField('Postal code',address.postalCode)}${detailField('Country',address.country)}${detailField('Shipping preference',address.shippingPreference)}${detailField('Delivery notes',address.deliveryNotes,true)}${detailField('Customer order notes',order.orderNotes,true)}</div></section>
      <section class="admin-detail-section"><h3>Every item in this order</h3>${orderItemsMarkup(order.items)}</section>
      <section class="admin-detail-section"><h3>Payment breakdown</h3><div class="admin-detail-grid">${detailField('Product subtotal',money(order.subtotalCents,order.currency||'USD'))}${detailField('Shipping',money(order.shippingAmountCents,order.currency||'USD'))}${detailField('Total',money(order.totalAmountCents,order.currency||'USD'))}${detailField('Stripe payment intent',order.stripePaymentIntentId)}${detailField('Stripe customer ID',order.stripeCustomerId)}${detailField('Stripe checkout session',order.stripeSessionId,true)}${detailField('Stripe billing name',order.stripeBillingDetails?.name)}${detailField('Stripe billing email',order.stripeBillingDetails?.email)}${detailField('Stripe billing phone',order.stripeBillingDetails?.phone)}${detailField('Stripe billing address',order.stripeBillingDetails?.address ? [order.stripeBillingDetails.address.line1,order.stripeBillingDetails.address.line2,order.stripeBillingDetails.address.city,order.stripeBillingDetails.address.state,order.stripeBillingDetails.address.postal_code,order.stripeBillingDetails.address.country].filter(Boolean).join(', ') : 'Not available',true)}</div></section>
      <section class="admin-detail-section"><h3>Update order status</h3><form class="admin-status-editor" id="orderStatusForm"><label class="admin-field"><span>New status</span><select name="status">${statuses.map((status)=>`<option ${status===order.status?'selected':''}>${status}</option>`).join('')}</select></label><label class="admin-field"><span>Tracking number (optional)</span><input name="trackingNumber" value="${escapeHtml(order.trackingNumber || '')}" placeholder="Courier tracking reference"></label><button class="admin-primary-button" type="submit">Save status & email customer <i class="fa-solid fa-paper-plane"></i></button><p class="admin-detail-field full" style="margin:0;color:var(--admin-muted);font-size:9px">The customer receives an email when the status changes.</p></form></section>
      <section class="admin-detail-section"><h3>Status history</h3><div class="admin-history-list">${history || '<span class="admin-detail-field">No status history recorded.</span>'}</div></section>`;
    $('#orderStatusForm').addEventListener('submit', updateOrderStatus);
    openDrawer();
  }

  async function updateOrderStatus(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const result = await api('/api/admin-orders', { method:'PATCH', body:JSON.stringify({ orderId:state.activeOrder.id, status:data.get('status'), trackingNumber:data.get('trackingNumber') }) });
      const index = state.orders.findIndex((order)=>order.id===state.activeOrder.id);
      if (index >= 0) state.orders[index] = { ...state.orders[index], ...result.order };
      state.activeOrder = state.orders[index];
      renderAll();
      openOrder(state.activeOrder.id);
      toast(result.emailSent === false ? 'Status saved, but the customer email could not be sent. Check Resend settings and function logs.' : result.emailSent === true ? 'Status saved and customer email sent.' : 'Order details saved.');
    } catch (error) { toast(error.message); }
    finally { button.disabled = false; }
  }

  function openDrawer() {
    $('#drawerScrim').classList.add('is-open');
    $('#orderDrawer').classList.add('is-open');
    $('#orderDrawer').setAttribute('aria-hidden','false');
  }
  function closeDrawer() {
    $('#drawerScrim').classList.remove('is-open');
    $('#orderDrawer').classList.remove('is-open');
    $('#orderDrawer').setAttribute('aria-hidden','true');
  }

  function renderCustomOrders() {
    const search = ($('#customSearch')?.value || '').toLowerCase().trim();
    const requests = state.customOrders.filter((request)=>`${request.requestNumber} ${request.customer?.name} ${request.customer?.email}`.toLowerCase().includes(search));
    $('#customOrdersGrid').innerHTML = requests.map((request)=>{
      const firstImage = request.images?.[0] || 'images/logo.webp';
      const summary = [request.productType,request.texture,request.length,request.colour].filter(Boolean).join(' · ') || 'Details to discuss';
      return `<article class="admin-custom-card" data-open-custom="${escapeHtml(request.id)}"><img src="${escapeHtml(firstImage)}" alt="Custom request reference"><div class="admin-custom-card-copy"><small>${escapeHtml(request.requestNumber || 'CUSTOM REQUEST')} · ${escapeHtml(dateOnly(request.createdAt))}</small><strong>${escapeHtml(request.customer?.name || 'Customer')}</strong><span>${escapeHtml(summary)}</span><span>${escapeHtml(request.customer?.email || '')}</span></div></article>`;
    }).join('');
    $('#customEmpty').hidden = requests.length > 0;
  }

  function openCustomOrder(id) {
    const request = state.customOrders.find((item)=>item.id===id);
    if (!request) return;
    $('#drawerOrderNumber').textContent = request.requestNumber || 'Custom request';
    const fields = [
      ['What they are looking for',request.productType],['Texture',request.texture],['Length',request.length],['Colour',request.colour],['Lace size',request.lace],['Density',request.density],['Hair type',request.hairType],['Quantity',request.quantity],['Budget',request.budget],['Needed by',request.neededBy],['Preferred contact',request.contactPreference],['Extra details',request.details]
    ];
    const photos = (request.images || []).map((url)=>`<a href="${escapeHtml(url)}" target="_blank" rel="noopener"><img src="${escapeHtml(url)}" alt="Customer reference photo" style="width:100%;max-height:240px;object-fit:cover"></a>`).join('');
    const cartItems = (request.cartItems || []).map((item)=>`<div class="admin-order-item"><img src="${escapeHtml(item.image || 'images/logo.webp')}" alt="${escapeHtml(item.title || 'Product')}"><div><strong>${escapeHtml(item.title || item.id || 'Product')}</strong><p>${escapeHtml(Object.entries(item.options || {}).map(([key,value])=>`${key}: ${value}`).join(' · ') || 'Standard selection')}</p><p>Quantity: ${Number(item.quantity)||1}</p></div></div>`).join('');
    $('#orderDrawerBody').innerHTML = `
      <div class="admin-drawer-summary"><div><span>Request received</span><strong>${escapeHtml(dateOnly(request.createdAt))}</strong></div><div><span>Status</span><strong>${escapeHtml(request.status || 'New request')}</strong></div><div><span>Quantity</span><strong>${Number(request.quantity)||1}</strong></div></div>
      <section class="admin-detail-section"><h3>Customer details</h3><div class="admin-detail-grid">${detailField('Name',request.customer?.name)}${detailField('Email',request.customer?.email)}${detailField('Phone / WhatsApp',request.customer?.phone)}${detailField('Preferred contact',request.contactPreference)}</div></section>
      <section class="admin-detail-section"><h3>What the customer asked for</h3><div class="admin-detail-grid">${fields.map(([label,value])=>detailField(label,value,true)).join('')}</div></section>
      <section class="admin-detail-section"><h3>Items already in their bag</h3>${cartItems || '<p class="admin-empty">No shop items were attached to this request.</p>'}</section>
      <section class="admin-detail-section"><h3>Reference photos (${(request.images||[]).length})</h3><div class="admin-detail-grid">${photos || '<span class="admin-detail-field">No reference photos were added.</span>'}</div></section>
      <section class="admin-detail-section"><h3>Request received</h3>${detailField('Date and time',dateTime(request.createdAt))}${detailField('Request number',request.requestNumber)}</section>`;
    openDrawer();
  }

  function renderProducts() {
    const search = ($('#productSearch')?.value || '').toLowerCase().trim();
    const products = state.products.filter((product)=>`${product.name} ${product.category} ${product.id}`.toLowerCase().includes(search));
    $('#productCountLabel').textContent = `${state.products.length} product${state.products.length===1?'':'s'}`;
    $('#productsGrid').innerHTML = products.map((product)=>`<article class="admin-product-card" data-edit-product="${escapeHtml(product.id)}">${product.isActive===false?'<span class="admin-product-inactive">Hidden</span>':''}<span class="admin-product-card-price">${escapeHtml(money(Math.round((Number(product.price)||0)*100)))}</span><img src="${escapeHtml(primaryImage(product))}" alt="${escapeHtml(product.name)}" loading="lazy"><div class="admin-product-card-copy"><small>${escapeHtml(product.category || 'Product')}</small><h3>${escapeHtml(product.name)}</h3><p>${escapeHtml(product.meta || product.subtitle || 'Edit product details')}</p></div></article>`).join('');
  }

  function renderCustomers() {
    const search = ($('#customerSearch')?.value || '').toLowerCase().trim();
    const customers = state.customers.filter((customer)=>`${customer.name} ${customer.email} ${customer.phone}`.toLowerCase().includes(search));
    $('#customerCountLabel').textContent = `${state.customers.length} customer${state.customers.length===1?'':'s'}`;
    $('#customersBody').innerHTML = customers.map((customer)=>{
      const orderCount = state.orders.filter((order)=>String(order.customer?.email||'').toLowerCase()===String(customer.email||'').toLowerCase()).length;
      return `<tr><td><span class="table-primary">${escapeHtml(customer.name || 'Customer')}</span><span class="table-secondary">${escapeHtml(customer.email)}</span></td><td>${escapeHtml(customer.phone || '—')}</td><td>${orderCount}</td><td>${customer.marketingOptIn === true ? '<span class="admin-consent-pill">Opted in</span>' : '<span class="table-secondary">Not opted in</span>'}</td><td>${escapeHtml(dateOnly(customer.lastSeenAt || customer.lastOrderAt))}</td></tr>`;
    }).join('') || '<tr><td colspan="5" class="admin-empty">No customers match that search.</td></tr>';
    $('#emailCustomer').innerHTML = state.customers.filter((customer)=>customer.marketingOptIn === true).map((customer)=>`<option value="${escapeHtml(customer.email)}">${escapeHtml(customer.name || customer.email)} — ${escapeHtml(customer.email)}</option>`).join('') || '<option value="">No opted-in customers yet</option>'; 
    updateEmailAudienceNote();
  }

  function renderSocials() {
    $('#socialInstagram').value = state.socials.instagram || '';
    $('#socialSnapchat').value = state.socials.snapchat || '';
    $('#socialTiktok').value = state.socials.tiktok || '';
    $('#socialWhatsapp').value = state.socials.whatsapp || '';
  }

  function updateEmailAudienceNote() {
    const audience = $('#emailAudience').value;
    const optedInCount = state.customers.filter((customer)=>customer.marketingOptIn === true).length;
    const note = audience === 'delivered' ? 'Only opted-in customers with a delivered order will receive this message.'
      : audience === 'status' ? 'Only opted-in customers with an order in the selected stage will receive this message.'
      : audience === 'single' ? 'Choose one customer who has opted in to updates.'
      : `Your message will go to ${optedInCount} opted-in customer${optedInCount===1?'':'s'}. Order-related emails are unaffected.`;
    $('#emailAudienceNote').textContent = note;
    $('#stageAudienceField').hidden = audience !== 'status';
    $('#singleAudienceField').hidden = audience !== 'single';
  }

  function openProductModal() {
    $('#productModalBackdrop').classList.add('is-open');
    $('#productModal').classList.add('is-open');
    $('#productModal').setAttribute('aria-hidden','false');
    document.body.classList.add('admin-modal-open');
  }
  function closeProductModal() {
    $('#productModalBackdrop').classList.remove('is-open');
    $('#productModal').classList.remove('is-open');
    $('#productModal').setAttribute('aria-hidden','true');
    document.body.classList.remove('admin-modal-open');
  }

  function emptyProduct() {
    return { id:'', name:'', category:'Wigs', categories:['wigs'], price:0, priceLabel:'', badge:'', meta:'', subtitle:'', description:'', what:'', hairOnly:'', care:'', images:[], options:[], specifications:{}, isActive:true };
  }

  function openProductEditor(product) {
    state.editingProduct = JSON.parse(JSON.stringify(product || emptyProduct()));
    const p = state.editingProduct;
    $('#productModalTitle').textContent = product ? `Edit ${product.name}` : 'Add a product';
    $('#productOriginalId').value = product?.id || '';
    $('#productName').value = p.name || '';
    $('#productId').value = p.id || '';
    $('#productCategory').value = p.category || '';
    $('#productCategories').value = (p.categories || []).join(', ');
    $('#productPrice').value = Number(p.price || 0);
    $('#productPriceLabel').value = p.priceLabel || '';
    $('#productBadge').value = p.badge || '';
    $('#productMeta').value = p.meta || '';
    $('#productSubtitle').value = p.subtitle || '';
    $('#productDescription').value = p.description || '';
    $('#productWhat').value = p.what || '';
    $('#productHairOnly').value = p.hairOnly || '';
    $('#productCare').value = p.care || '';
    $('#productActive').checked = p.isActive !== false;
    $('#deleteProductButton').hidden = !product;
    renderSpecRows(p.specifications || {});
    renderOptionRows(p.options || []);
    renderProductImages();
    openProductModal();
  }

  function renderSpecRows(specifications) {
    const container = $('#specRows');
    container.innerHTML = Object.entries(specifications || {}).map(([key,value])=>specRowMarkup(key,value)).join('');
  }
  function specRowMarkup(key = '', value = '') {
    return `<div class="admin-dynamic-row"><input aria-label="Specification name" placeholder="e.g. Length" value="${escapeHtml(key)}" data-spec-key><input aria-label="Specification value" placeholder="e.g. 26 inch" value="${escapeHtml(value)}" data-spec-value><button type="button" class="admin-remove-row" data-remove-row aria-label="Remove detail"><i class="fa-solid fa-xmark"></i></button></div>`;
  }
  function renderOptionRows(options) {
    $('#optionRows').innerHTML = (options || []).map((option,index)=>optionRowMarkup(option,index)).join('');
  }
  function optionRowMarkup(option = {}, index = 0) {
    return `<div class="admin-option-row" data-option-row><div class="admin-option-row-head"><strong>Option group ${index+1}</strong><button type="button" class="admin-remove-row" data-remove-row aria-label="Remove option group"><i class="fa-solid fa-xmark"></i></button></div><div class="admin-option-fields"><label class="admin-field"><span>Option name</span><input data-option-label value="${escapeHtml(option.label || '')}" placeholder="Length"></label><label class="admin-field"><span>Helper text</span><input data-option-hint value="${escapeHtml(option.hint || '')}" placeholder="Choose your length"></label><label class="admin-field"><span>Selected by default</span><input data-option-selected value="${escapeHtml(option.selected || '')}" placeholder="24 inch"></label><label class="admin-field option-values-field"><span>Choices (separate with commas)</span><input data-option-values value="${escapeHtml((option.values || []).join(', '))}" placeholder="16 inch, 18 inch, 20 inch"></label></div></div>`;
  }

  function renderProductImages() {
    const images = state.editingProduct?.images || [];
    $('#productImageGrid').innerHTML = images.map((image,index)=>{
      const url = typeof image === 'string' ? image : image.url;
      const alt = typeof image === 'string' ? state.editingProduct.name : image.alt || state.editingProduct.name;
      const isVideo = /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url || '');
      const media = isVideo ? `<video src="${escapeHtml(url)}" muted autoplay loop playsinline></video>` : `<img src="${escapeHtml(url)}" alt="${escapeHtml(alt)}">`;
      return `<div class="admin-image-tile">${media}<span class="admin-image-index">${index===0?'COVER':`PHOTO ${index+1}`}</span><button type="button" data-remove-image="${index}" aria-label="Remove media"><i class="fa-solid fa-xmark"></i></button>${index>0?`<button type="button" class="admin-image-cover" data-make-cover="${index}">Make cover</button>`:''}</div>`;
    }).join('') || '<div class="admin-empty">No media yet. Upload images or paste a URL.</div>';
  }

  function readEditorProduct() {
    const originalId = $('#productOriginalId').value;
    const name = $('#productName').value.trim();
    const id = $('#productId').value.trim().toLowerCase().replace(/\s+/g,'-');
    const specifications = {};
    $$('#specRows [data-spec-key]').forEach((keyInput)=>{
      const key = keyInput.value.trim();
      const value = keyInput.parentElement.querySelector('[data-spec-value]').value.trim();
      if (key && value) specifications[key] = value;
    });
    const options = $$('#optionRows [data-option-row]').map((row)=>({
      label:row.querySelector('[data-option-label]').value.trim(),
      hint:row.querySelector('[data-option-hint]').value.trim(),
      selected:row.querySelector('[data-option-selected]').value.trim(),
      values:row.querySelector('[data-option-values]').value.split(',').map((value)=>value.trim()).filter(Boolean)
    })).filter((option)=>option.label && option.values.length);
    return {
      ...state.editingProduct,
      id,name,
      category:$('#productCategory').value.trim() || 'Wigs',
      categories:$('#productCategories').value.split(',').map((value)=>value.trim().toLowerCase()).filter(Boolean),
      price:Number($('#productPrice').value),
      priceLabel:$('#productPriceLabel').value.trim() || `From $${$('#productPrice').value}`,
      badge:$('#productBadge').value.trim(),meta:$('#productMeta').value.trim(),subtitle:$('#productSubtitle').value.trim(),
      description:$('#productDescription').value.trim(),what:$('#productWhat').value.trim(),hairOnly:$('#productHairOnly').value.trim(),care:$('#productCare').value.trim(),
      specifications,options,images:state.editingProduct.images || [],isActive:$('#productActive').checked,
      ...(originalId ? { originalId } : {})
    };
  }

  async function uploadProductMedia(files) {
    const fileList = [...files].slice(0,12);
    for (const file of fileList) {
      if (file.size > 40 * 1024 * 1024) { toast(`${file.name} is larger than 40 MB.`); continue; }
      const signature = await api('/api/cloudinary-signature',{ method:'POST', body:JSON.stringify({purpose:'product'}) });
      const form = new FormData();
      form.append('file',file);form.append('api_key',signature.apiKey);form.append('timestamp',signature.timestamp);form.append('folder',signature.folder);form.append('signature',signature.signature);
      const upload = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(signature.cloudName)}/auto/upload`,{method:'POST',body:form});
      const uploaded = await upload.json();
      if (!upload.ok || !uploaded.secure_url) throw new Error(uploaded.error?.message || `Could not upload ${file.name}.`);
      state.editingProduct.images.push({ url:uploaded.secure_url, alt:state.editingProduct.name || file.name, publicId:uploaded.public_id, resourceType:uploaded.resource_type });
      renderProductImages();
    }
  }

  async function saveProduct(event) {
    event.preventDefault();
    const product = readEditorProduct();
    if (!product.name || !product.id || !Number.isFinite(product.price) || product.price < 0) { toast('Add a name, valid product ID and price first.'); return; }
    const button = $('#saveProductButton');button.disabled = true;
    try {
      const originalId = product.originalId;
      if (originalId && originalId !== product.id && state.products.some((item)=>item.id === product.id)) {
        throw new Error('That product ID is already in use. Choose a different ID.');
      }
      delete product.originalId;
      await api('/api/admin-products',{method:'POST',body:JSON.stringify({product})});
      if (originalId && originalId !== product.id) await api(`/api/admin-products?id=${encodeURIComponent(originalId)}`,{method:'DELETE'});
      closeProductModal();await refreshDashboard();toast('Product saved to the live catalogue.');
    } catch (error) { toast(error.message); }
    finally { button.disabled = false; }
  }

  async function deleteProduct() {
    const id = $('#productOriginalId').value;
    if (!id || !window.confirm('Remove this product from the shop? Existing orders will remain saved.')) return;
    try { await api(`/api/admin-products?id=${encodeURIComponent(id)}`,{method:'DELETE'});closeProductModal();await refreshDashboard();toast('Product removed from the shop.'); }
    catch (error) { toast(error.message); }
  }

  async function sendBroadcast(event) {
    event.preventDefault();
    const audience = $('#emailAudience').value;
    const button = $('#sendEmailButton');
    const payload = { audience, subject:$('#emailSubject').value.trim(), body:$('#emailBody').value.trim() };
    if (audience === 'status') payload.status = $('#emailStage').value;
    if (audience === 'single') payload.email = $('#emailCustomer').value;
    button.disabled = true;button.textContent = 'Sending…';
    try {
      const result = await api('/api/admin-email',{method:'POST',body:JSON.stringify(payload)});
      toast(`Email sent to ${result.sent} customer${result.sent===1?'':'s'}${result.failed?`; ${result.failed} failed`:''}.`);
      if (!result.failed) { $('#emailSubject').value='';$('#emailBody').value=''; }
    } catch (error) { toast(error.message); }
    finally { button.disabled=false;button.innerHTML='Send email <i class="fa-solid fa-paper-plane"></i>'; }
  }

  async function saveSocials(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const socials = Object.fromEntries(['instagram','snapchat','tiktok','whatsapp'].map((key)=>[key,String(form.get(key)||'').trim()]));
    const button = event.currentTarget.querySelector('button[type="submit"]');button.disabled=true;
    try { await api('/api/admin-settings',{method:'PUT',body:JSON.stringify(socials)});state.socials=socials;toast('Social links saved. The website footer is updated.'); }
    catch (error) { toast(error.message); }
    finally { button.disabled=false; }
  }

  function bindEvents() {
    $('#loginForm').addEventListener('submit',async(event)=>{
      event.preventDefault();const data=new FormData(event.currentTarget);const button=event.currentTarget.querySelector('button');button.disabled=true;$('#loginError').hidden=true;
      try { const result=await api('/api/admin-auth',{method:'POST',body:JSON.stringify({email:data.get('email'),password:data.get('password')})});showApp(result.user);await refreshDashboard(); }
      catch(error){$('#loginError').textContent=error.message;$('#loginError').hidden=false;}
      finally{button.disabled=false;}
    });
    $('#logoutButton').addEventListener('click',async()=>{try{await api('/api/admin-auth',{method:'DELETE'});}catch(_){}showLogin();});
    $$('.admin-nav [data-tab]').forEach((button)=>button.addEventListener('click',()=>setActiveTab(button.dataset.tab)));
    $$('[data-jump]').forEach((button)=>button.addEventListener('click',()=>setActiveTab(button.dataset.jump)));
    $('#refreshDashboard').addEventListener('click',()=>refreshDashboard().then(()=>toast('Dashboard refreshed.')).catch((error)=>toast(error.message)));
    $('#orderSearch').addEventListener('input',renderOrders);$('#orderFilter').addEventListener('change',renderOrders);
    $('#customSearch').addEventListener('input',renderCustomOrders);$('#productSearch').addEventListener('input',renderProducts);$('#customerSearch').addEventListener('input',renderCustomers);
    $('#ordersBody').addEventListener('click',(event)=>{const row=event.target.closest('[data-open-order]');if(row)openOrder(row.dataset.openOrder);});
    $('#recentOrdersBody').addEventListener('click',(event)=>{const row=event.target.closest('[data-open-order]');if(row)openOrder(row.dataset.openOrder);});
    $('#customOrdersGrid').addEventListener('click',(event)=>{const card=event.target.closest('[data-open-custom]');if(card)openCustomOrder(card.dataset.openCustom);});
    $('#productsGrid').addEventListener('click',(event)=>{const card=event.target.closest('[data-edit-product]');if(card){const product=state.products.find((item)=>item.id===card.dataset.editProduct);if(product)openProductEditor(product);}});
    $('#drawerScrim').addEventListener('click',closeDrawer);$$('[data-close-drawer]').forEach((button)=>button.addEventListener('click',closeDrawer));
    $('#addProductButton').addEventListener('click',()=>openProductEditor(null));$('#closeProductModal').addEventListener('click',closeProductModal);$('#cancelProductEdit').addEventListener('click',closeProductModal);$('#productModalBackdrop').addEventListener('click',closeProductModal);
    $('#productForm').addEventListener('submit',saveProduct);$('#deleteProductButton').addEventListener('click',deleteProduct);
    $('#addSpecButton').addEventListener('click',()=>$('#specRows').insertAdjacentHTML('beforeend',specRowMarkup()));
    $('#addOptionButton').addEventListener('click',()=>$('#optionRows').insertAdjacentHTML('beforeend',optionRowMarkup({},$$('#optionRows [data-option-row]').length)));
    $('#specRows').addEventListener('click',removeDynamicRow);$('#optionRows').addEventListener('click',removeDynamicRow);
    $('#productName').addEventListener('input',()=>{if(!$('#productOriginalId').value){$('#productId').value=$('#productName').value.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}});
    $('#productImageGrid').addEventListener('click',(event)=>{
      const remove=event.target.closest('[data-remove-image]');const cover=event.target.closest('[data-make-cover]');
      if(remove){state.editingProduct.images.splice(Number(remove.dataset.removeImage),1);renderProductImages();}
      if(cover){const index=Number(cover.dataset.makeCover);const [image]=state.editingProduct.images.splice(index,1);state.editingProduct.images.unshift(image);renderProductImages();}
    });
    $('#productImageUpload').addEventListener('change',async(event)=>{const files=event.target.files;if(!files.length)return;const input=event.target;input.disabled=true;try{await uploadProductMedia(files);}catch(error){toast(error.message);}finally{input.disabled=false;input.value='';}});
    $('#addImageUrl').addEventListener('click',()=>{const url=$('#productImageUrl').value.trim();if(!/^https?:\/\//i.test(url)){toast('Enter a full https image or video URL.');return;}state.editingProduct.images.push({url,alt:state.editingProduct.name});$('#productImageUrl').value='';renderProductImages();});
    $('#emailAudience').addEventListener('change',updateEmailAudienceNote);$('#broadcastForm').addEventListener('submit',sendBroadcast);$('#socialForm').addEventListener('submit',saveSocials);
    document.addEventListener('keydown',(event)=>{if(event.key==='Escape'){closeDrawer();closeProductModal();}});
  }

  function removeDynamicRow(event) {
    const button=event.target.closest('[data-remove-row]');if(button)button.closest('.admin-dynamic-row,.admin-option-row')?.remove();
  }

  bindEvents();
  checkSession().catch((error)=>{console.error(error);showLogin();});
})();
