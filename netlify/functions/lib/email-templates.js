'use strict';

const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
const money = (value, currency = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency: String(currency).toUpperCase() }).format((Number(value) || 0) / 100);
const lineItems = (items = [], currency = 'USD') => (items || []).map((item) => `
  <tr><td style="padding:12px 0;border-bottom:1px solid #eee3da"><strong>${escape(item.name || item.title)}</strong><br><span style="color:#86766d;font-size:12px">${escape(Object.entries(item.options || {}).map(([k,v]) => `${k}: ${v}`).join(' · '))}</span><br><span style="color:#86766d;font-size:12px">Qty ${Number(item.quantity) || 1}</span></td><td align="right" valign="top" style="padding:12px 0;border-bottom:1px solid #eee3da;white-space:nowrap">${money(item.lineTotalCents ?? ((Number(item.unitPriceCents) || 0) * (Number(item.quantity) || 1)), currency)}</td></tr>`).join('');
const shell = (eyebrow, title, body) => `<!doctype html><html><body style="margin:0;background:#f6f1eb;color:#241d19;font-family:Arial,Helvetica,sans-serif"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 12px"><tr><td align="center"><table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#fffdf9"><tr><td style="padding:35px 34px 28px;background:#211914;color:#fff"><div style="font-size:10px;letter-spacing:2px;color:#d5b45c">HOUSE OF HAIR</div><div style="font-size:10px;letter-spacing:1.5px;color:#e8ddd3;margin-top:5px">PREMIUM HUMAN HAIR</div></td></tr><tr><td style="padding:35px 34px 38px"><div style="font-size:10px;letter-spacing:1.7px;color:#a76e42;font-weight:bold">${eyebrow}</div><h1 style="font-size:30px;line-height:1.15;margin:12px 0 18px;font-weight:600">${title}</h1>${body}</td></tr><tr><td style="padding:20px 34px;background:#211914;color:#d8c8bc;font-size:11px;line-height:1.7">House of Hair · Quality human hair for your next style.<br>This email relates to your House of Hair enquiry or order.</td></tr></table></td></tr></table></body></html>`;
const p = (text) => `<p style="color:#62554d;font-size:14px;line-height:1.7;margin:0 0 14px">${text}</p>`;
const detailsTable = (rows) => `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:20px 0;border-top:1px solid #eee3da">${rows.map(([label,value])=>`<tr><td style="padding:9px 0;color:#8a7a70;font-size:12px;border-bottom:1px solid #eee3da">${escape(label)}</td><td align="right" style="padding:9px 0;color:#241d19;font-size:12px;border-bottom:1px solid #eee3da">${escape(value)}</td></tr>`).join('')}</table>`;
const itemTable = (items,currency) => `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin:20px 0">${lineItems(items,currency)}</table>`;

function renderEmail(type, data = {}) {
  const name = escape(data.customer?.name || data.name || 'there');
  const orderNumber = escape(data.orderNumber || '');
  const currency = data.currency || 'USD';
  if (type === 'purchase_confirmation') {
    const body = p(`Hi ${name}, thank you for shopping with House of Hair. Your payment has been received and your order is now with our team.`)
      + `<div style="padding:15px 18px;background:#f6f1eb;margin:22px 0"><div style="font-size:10px;letter-spacing:1px;color:#9a6b45">ORDER NUMBER</div><strong style="font-size:22px">${orderNumber}</strong></div>`
      + itemTable(data.items,currency)
      + detailsTable([['Subtotal',money(data.subtotalCents,currency)],['Shipping',money(data.shippingAmountCents,currency)],['Total paid',money(data.totalAmountCents,currency)],['Payment status','Paid']])
      + p('We’ll send another update as your order moves through preparation and delivery. Keep your order number somewhere safe.')
      + (data.successUrl ? `<p><a href="${escape(data.successUrl)}" style="color:#8a552f;font-size:13px">View order confirmation</a></p>` : '');
    return { subject:`We’ve received your order ${orderNumber}`, html:shell('ORDER CONFIRMED','Your order is in good hands.',body), text:`Hi ${data.customer?.name || 'there'}, your payment for ${data.orderNumber} has been received. Total: ${money(data.totalAmountCents,currency)}.` };
  }
  if (type === 'admin_new_purchase') {
    const body = p(`A customer has completed payment for ${orderNumber}. The order is saved in the admin dashboard.`)
      + detailsTable([['Customer',data.customer?.name],['Email',data.customer?.email],['Phone',data.customer?.phone],['Order total',money(data.totalAmountCents,currency)],['Placed',data.createdAtText]])
      + itemTable(data.items,currency)
      + `<p><a href="${escape(data.adminUrl || '')}" style="display:inline-block;background:#211914;color:#fff;padding:13px 18px;text-decoration:none">Open admin orders</a></p>`;
    return { subject:`New paid order ${orderNumber}`, html:shell('NEW PURCHASE','A new order has been paid.',body), text:`New paid order ${orderNumber} from ${data.customer?.name || ''}.` };
  }
  if (type === 'custom_order_confirmation') {
    const body = p(`Hi ${name}, we’ve received your custom hair request. Our team will look through the details and get back to you using your preferred contact method.`)
      + `<div style="padding:15px 18px;background:#f6f1eb;margin:22px 0"><div style="font-size:10px;letter-spacing:1px;color:#9a6b45">REQUEST NUMBER</div><strong style="font-size:22px">${escape(data.requestNumber || '')}</strong></div>`
      + detailsTable((data.fields || []).filter((row)=>row[1]).map(([label,value])=>[label,value]))
      + (data.images?.length ? `<p style="font-size:12px;color:#8a7a70">Reference photos received: ${data.images.length}</p>` : '')
      + p('This is a request, not a confirmed purchase. We’ll confirm availability and pricing with you before any payment is due.');
    return { subject:`We’ve received your custom request ${escape(data.requestNumber || '')}`, html:shell('CUSTOM REQUEST RECEIVED','Let’s work out the details.',body), text:`Hi ${data.customer?.name || 'there'}, we received your custom request ${data.requestNumber || ''}. We’ll be in touch.` };
  }
  if (type === 'admin_new_custom_order') {
    const body = p(`A new custom order request has arrived: ${escape(data.requestNumber || '')}.`)
      + detailsTable([['Customer',data.customer?.name],['Email',data.customer?.email],['Phone',data.customer?.phone],['Preferred contact',data.contactPreference],['Received',data.createdAtText]])
      + detailsTable((data.fields || []).filter((row)=>row[1]).map(([label,value])=>[label,value]))
      + (data.images?.length ? `<p style="font-size:12px;color:#8a7a70">Reference images:</p>${data.images.map((url)=>`<p><a href="${escape(url)}" style="color:#8a552f">Open uploaded reference image</a></p>`).join('')}` : '')
      + `<p><a href="${escape(data.adminUrl || '')}" style="display:inline-block;background:#211914;color:#fff;padding:13px 18px;text-decoration:none">Open admin dashboard</a></p>`;
    return { subject:`New custom request ${escape(data.requestNumber || '')}`, html:shell('NEW CUSTOM ORDER','A customer has a request for the team.',body), text:`New custom order request ${data.requestNumber || ''} from ${data.customer?.name || ''}.` };
  }
  if (type === 'payment_expired') {
    const body = p(`Hi ${name}, we noticed the Stripe checkout for your House of Hair order was not completed. Your bag has not been charged.`)
      + `<div style="padding:15px 18px;background:#f6f1eb;margin:22px 0"><div style="font-size:10px;letter-spacing:1px;color:#9a6b45">ORDER NUMBER</div><strong style="font-size:22px">${orderNumber}</strong></div>`
      + p('You can return to the shop whenever you are ready. If you ran into trouble or believe this is a mistake, reply to this email and we’ll help.')
      + (data.shopUrl ? `<p><a href="${escape(data.shopUrl)}" style="color:#8a552f;font-size:13px">Return to House of Hair</a></p>` : '');
    return { subject:`Your checkout for ${orderNumber} wasn’t completed`, html:shell('CHECKOUT NOT COMPLETED','Your order is still waiting.',body), text:`Hi ${data.customer?.name || 'there'}, payment for ${data.orderNumber || 'your order'} was not completed. You have not been charged.` };
  }
  if (type === 'order_status_update') {
    const body = p(`Hi ${name}, there’s an update on your House of Hair order.`)
      + `<div style="padding:18px;background:#f6f1eb;margin:22px 0"><div style="font-size:10px;letter-spacing:1px;color:#9a6b45">ORDER ${orderNumber}</div><strong style="font-size:20px">${escape(data.status || 'Updated')}</strong></div>`
      + p(escape(data.message || 'We’ll keep you updated as your order progresses.'))
      + (data.trackingNumber ? detailsTable([['Tracking number',data.trackingNumber]]) : '')
      + (data.successUrl ? `<p><a href="${escape(data.successUrl)}" style="color:#8a552f">View your order details</a></p>` : '');
    return { subject:`Update on order ${orderNumber}: ${data.status || 'Status changed'}`, html:shell('ORDER UPDATE','A little update from us.',body), text:`Your order ${data.orderNumber || ''} is now ${data.status || 'updated'}.` };
  }
  if (type === 'admin_broadcast') {
    const body = p(`Hi ${name},`)+String(data.body || '').split(/\r?\n/).map((line)=>`<p style="color:#62554d;font-size:14px;line-height:1.7;margin:0 0 12px">${escape(line) || '&nbsp;'}</p>`).join('')+(data.unsubscribeUrl ? `<p style="margin-top:24px;color:#8a7a70;font-size:11px">You’re receiving this because you opted in to House of Hair updates. <a href="${escape(data.unsubscribeUrl)}" style="color:#8a552f">Unsubscribe</a></p>` : '');
    return { subject:data.subject || 'A note from House of Hair', html:shell('A NOTE FROM HOUSE OF HAIR',escape(data.subject || 'A note from us'),body), text:`Hi ${data.name || 'there'},\n\n${data.body || ''}${data.unsubscribeUrl ? `\n\nUnsubscribe: ${data.unsubscribeUrl}` : ''}` };
  }
  return { subject:'A message from House of Hair', html:shell('HOUSE OF HAIR','Thank you for getting in touch.',p('We appreciate you reaching out.')), text:'Thank you for getting in touch with House of Hair.' };
}

module.exports = { renderEmail };
