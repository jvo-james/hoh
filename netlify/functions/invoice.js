'use strict';
const PDFDocument = require('pdfkit');
const { db, stripe } = require('./lib/shared');

function pdfBuffer(order) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 52, info: { Title: `House of Hair invoice ${order.orderNumber}`, Author: 'House of Hair' } });
    const chunks = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
    const format = (cents) => new Intl.NumberFormat('en-US', { style: 'currency', currency: (order.currency || 'usd').toUpperCase() }).format((Number(cents) || 0) / 100);
    doc.rect(0, 0, 595, 130).fill('#211914');
    doc.fillColor('#d5b45c').fontSize(10).text('HOUSE OF HAIR', 52, 46, { characterSpacing: 2 });
    doc.fillColor('#ffffff').fontSize(9).text('PREMIUM HUMAN HAIR', 52, 65, { characterSpacing: 1.2 });
    doc.fillColor('#ffffff').fontSize(23).text('INVOICE', 420, 45, { align: 'right' });
    doc.fillColor('#d9ccc2').fontSize(9).text(order.orderNumber, 360, 77, { width: 183, align: 'right' });
    doc.fillColor('#211914').fontSize(10).text('BILLED TO', 52, 160);
    doc.fillColor('#52453e').fontSize(10).text(order.customer?.name || '', 52, 178);
    doc.text(order.customer?.email || '', 52, 194);
    doc.text(order.customer?.phone || '', 52, 210);
    doc.fillColor('#211914').fontSize(10).text('ORDER DETAILS', 355, 160);
    const rawOrderDate = order.paidAt || order.createdAt || null;
    const orderDate = rawOrderDate && typeof rawOrderDate.toDate === 'function'
      ? rawOrderDate.toDate()
      : (rawOrderDate ? new Date(rawOrderDate) : new Date());
    const dateLabel = Number.isNaN(orderDate.getTime()) ? 'Date unavailable' : orderDate.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' });
    doc.fillColor('#52453e').fontSize(9).text(`Date: ${dateLabel}`, 355, 178, { width: 188 });
    doc.text(`Payment: ${order.paymentStatus === 'paid' ? 'Paid via Stripe' : 'Pending'}`, 355, 194, { width: 188 });
    doc.text(`Status: ${order.status || 'Processing'}`, 355, 210, { width: 188 });
    doc.moveTo(52, 250).lineTo(543, 250).stroke('#e8ddd3');
    doc.fillColor('#8a6b55').fontSize(8).text('ITEM', 52, 266);
    doc.text('SELECTION', 240, 266);
    doc.text('QTY', 430, 266, { width: 35, align: 'right' });
    doc.text('TOTAL', 475, 266, { width: 68, align: 'right' });
    let y = 287;
    const drawItemsHeading = (continued = false) => {
      doc.fillColor('#8a6b55').fontSize(8).text(continued ? 'ITEM (CONTINUED)' : 'ITEM', 52, y);
      doc.text('SELECTION', 240, y);
      doc.text('QTY', 430, y, { width: 35, align: 'right' });
      doc.text('TOTAL', 475, y, { width: 68, align: 'right' });
      y += 21;
    };
    (order.items || []).forEach((item, index) => {
      const options = Object.entries(item.options || {}).map(([key, value]) => `${key}: ${value}`).join(' · ') || 'Standard selection';
      const optionHeight = doc.heightOfString(options, { width: 180, fontSize: 8 });
      const rowHeight = Math.max(36, optionHeight + 18);
      if (y + rowHeight > 690) {
        doc.addPage();
        y = 62;
        doc.fillColor('#211914').fontSize(13).text(`INVOICE ${order.orderNumber} · CONTINUED`, 52, y);
        y += 35;
        drawItemsHeading(true);
      }
      doc.fillColor('#211914').fontSize(9).text(item.name || 'Hair product', 52, y, { width: 174 });
      doc.fillColor('#75665d').fontSize(8).text(options, 240, y, { width: 180 });
      doc.fillColor('#211914').fontSize(9).text(String(item.quantity || 1), 430, y, { width: 35, align: 'right' });
      doc.text(format(item.lineTotalCents ?? ((item.unitPriceCents || 0) * (item.quantity || 1))), 475, y, { width: 68, align: 'right' });
      y += rowHeight;
      doc.moveTo(52, y - 8).lineTo(543, y - 8).stroke('#f0e8e1');
    });
    y += 18;
    if (y + 105 > 710) {
      doc.addPage();
      y = 70;
    }
    doc.fillColor('#75665d').fontSize(9).text('Subtotal', 355, y, { width: 100 });
    doc.fillColor('#211914').text(format(order.subtotalCents), 455, y, { width: 88, align: 'right' });
    y += 18;
    doc.fillColor('#75665d').text('Shipping', 355, y, { width: 100 });
    doc.fillColor('#211914').text(format(order.shippingAmountCents), 455, y, { width: 88, align: 'right' });
    y += 20;
    doc.moveTo(355, y).lineTo(543, y).stroke('#e8ddd3');
    y += 13;
    doc.fillColor('#211914').fontSize(12).text('TOTAL PAID', 355, y, { width: 100 });
    doc.fontSize(15).text(format(order.totalAmountCents), 455, y - 2, { width: 88, align: 'right' });
    doc.fillColor('#8a7a70').fontSize(8).text('Thank you for choosing House of Hair. Please keep this invoice for your records.', 52, 785, { width: 491, align: 'center' });
    doc.end();
  });
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'GET') return { statusCode: 405, headers: { Allow: 'GET' }, body: 'Method not allowed.' };
  try {
    const sessionId = event.queryStringParameters?.session_id;
    if (!sessionId) return { statusCode: 400, body: 'Missing session ID.' };
    const session = await stripe().checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== 'paid' || !session.metadata?.orderId) return { statusCode: 403, body: 'Payment has not been confirmed.' };
    const snapshot = await db().collection('orders').doc(session.metadata.orderId).get();
    if (!snapshot.exists) return { statusCode: 404, body: 'Order not found.' };
    const savedOrder = snapshot.data();
    const invoiceOrder = { ...savedOrder, paymentStatus: 'paid', paidAt: savedOrder.paidAt || new Date(session.created * 1000) };
    const pdf = await pdfBuffer(invoiceOrder);
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${invoiceOrder.orderNumber || 'house-of-hair-invoice'}.pdf"`,
        'Cache-Control': 'no-store'
      },
      isBase64Encoded: true,
      body: pdf.toString('base64')
    };
  } catch (error) {
    console.error('Invoice generation error:', error);
    return { statusCode: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' }, body: 'Could not generate the invoice yet.' };
  }
};
