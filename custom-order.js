(() => {
  const form = document.querySelector('[data-custom-form]');
  if (!form) return;
  const submit = form.querySelector('[type="submit"]');
  const fileInput = form.querySelector('input[name="referenceImages"]');
  const preview = document.querySelector('[data-upload-preview]');
  const success = document.querySelector('[data-request-success]');
  const output = document.querySelector('[data-request-output]');
  const cart = () => window.SHOPSEY?.getCart?.() || [];
  const readFiles = () => [...(fileInput?.files || [])].slice(0, 8);
  fileInput?.addEventListener('change', () => {
    if (!preview) return;
    preview.innerHTML = readFiles().map(file => `<span class="upload-file-name">${file.name.replace(/[&<>"']/g, '')}</span>`).join('');
  });
  async function uploadFile(file) {
    const signed = await fetch('/.netlify/functions/cloudinary-signature', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ purpose:'custom-order' }) });
    const config = await signed.json();
    if (!signed.ok) throw new Error(config.error || 'Photo uploads are not available right now.');
    const data = new FormData();
    data.append('file', file);
    data.append('api_key', config.apiKey);
    data.append('timestamp', config.timestamp);
    data.append('folder', config.folder);
    data.append('signature', config.signature);
    const response = await fetch(`https://api.cloudinary.com/v1_1/${config.cloudName}/image/upload`, { method:'POST', body:data });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error?.message || 'A reference photo could not be uploaded.');
    return result.secure_url;
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    submit.disabled = true;
    submit.textContent = 'Sending your request…';
    const originalText = submit.dataset.originalText || 'Send my request';
    submit.dataset.originalText = originalText;
    try {
      const images = [];
      for (const file of readFiles()) images.push(await uploadFile(file));
      const data = new FormData(form);
      const payload = Object.fromEntries(data.entries());
      payload.marketingConsent = data.get('marketingConsent') === 'yes';
      payload.images = images;
      payload.cartItems = cart().map(line => ({ productId:line.id, size:line.size, colour:line.colour, quantity:line.quantity }));
      const response = await fetch('/.netlify/functions/custom-order', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Your request could not be sent. Please try again.');
      form.hidden = true;
      if (success) success.hidden = false;
      if (output) output.value = result.requestNumber || result.id || '';
      success?.scrollIntoView({ behavior:'smooth', block:'start' });
    } catch (error) {
      let message = form.querySelector('[data-custom-error]');
      if (!message) { message = document.createElement('p'); message.dataset.customError = ''; message.setAttribute('role','alert'); form.appendChild(message); }
      message.textContent = error.message || 'Something went wrong. Please try again.';
      submit.disabled = false;
      submit.textContent = originalText;
    }
  });
  document.querySelector('[data-copy-request]')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(output?.value || ''); } catch {}
  });
})();
