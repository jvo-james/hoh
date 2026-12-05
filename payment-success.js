(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g,(ch)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const money = (cents,currency='USD') => new Intl.NumberFormat('en-US',{style:'currency',currency:String(currency).toUpperCase()}).format((Number(cents)||0)/100);
  const params = new URLSearchParams(window.location.search);
  const sessionId = params.get('session_id');
  document.querySelectorAll('[data-year]').forEach((node)=>node.textContent=new Date().getFullYear());

  async function init() {
    if (!sessionId) throw new Error('There is no Stripe payment session in this link.');
    const response = await fetch(`/api/order-status?session_id=${encodeURIComponent(sessionId)}`,{headers:{Accept:'application/json'}});
    const data = await response.json();
    if (!response.ok || !data.paid || !data.order) throw new Error(data.error || 'Payment has not been confirmed yet.');
    const order = data.order;
    $('#paymentLoading').hidden = true;
    $('#paymentError').hidden = true;
    $('#paymentConfirmed').hidden = false;
    $('#successOrderNumber').textContent = order.orderNumber || '—';
    $('#successOrderDate').textContent = order.createdAt ? new Intl.DateTimeFormat(undefined,{dateStyle:'long',timeStyle:'short'}).format(new Date(order.createdAt)) : '';
    $('#successSubtotal').textContent = money(order.subtotalCents,order.currency);
    $('#successShipping').textContent = money(order.shippingAmountCents,order.currency);
    $('#successTotal').textContent = money(order.totalAmountCents,order.currency);
    $('#successCustomerName').textContent = order.customer?.name || '';
    $('#successCustomerEmail').textContent = order.customer?.email || '';
    $('#successOrderStatus').textContent = order.status || 'Processing';
    $('#successItems').innerHTML = (order.items||[]).map((item)=>{
      const image=item.image||'images/logo.webp';
      const options=Object.entries(item.options||{}).map(([key,value])=>`${key}: ${value}`).join(' · ');
      return `<article class="payment-success-item"><img src="${escapeHtml(image)}" alt="${escapeHtml(item.name||'Product')}"><div><strong>${escapeHtml(item.name||'Product')}</strong><span>${escapeHtml(options||'Standard selection')}</span><span>Qty ${Number(item.quantity)||1}</span></div><b>${escapeHtml(money(item.lineTotalCents,order.currency))}</b></article>`;
    }).join('');
    $('#invoiceDownload').href = `/api/invoice?session_id=${encodeURIComponent(sessionId)}`;
    try { localStorage.removeItem('houseOfHairCartV1'); } catch (_) { /* private browsing */ }
    // Update social links from the public storefront settings endpoint.
    try {
      const settings = await fetch('/api/store-data').then((r)=>r.json());
      const values = settings.socials || {};
      document.querySelectorAll('[data-footer-social] [data-social]').forEach((link)=>{
        const key=link.dataset.social;const raw=String(values[key]||'').trim();if(!raw){link.hidden=true;return;}
        const clean=raw.replace(/^@/,'');
        const url=/^https?:\/\//i.test(raw)?raw:key==='instagram'?`https://instagram.com/${clean}`:key==='snapchat'?`https://snapchat.com/add/${clean}`:key==='tiktok'?`https://tiktok.com/@${clean}`:`https://wa.me/${raw.replace(/\D/g,'')}`;
        link.href=url;link.hidden=false;
      });
    } catch (_) { /* footer can remain without social links */ }
  }
  init().catch((error)=>{
    $('#paymentLoading').hidden=true;
    $('#paymentError').hidden=false;
    $('#paymentErrorMessage').textContent=error.message;
  });
})();
