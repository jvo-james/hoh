(() => {
  'use strict';
  const button = document.querySelector('#unsubscribeButton');
  const message = document.querySelector('#unsubscribeMessage');
  const params = new URLSearchParams(window.location.search);
  const email = params.get('email') || '';
  const token = params.get('token') || '';
  if (!email || !token) {
    button.disabled = true;
    message.textContent = 'This link is incomplete. Please use the unsubscribe link from a recent House of Hair email.';
    return;
  }
  button.addEventListener('click', async () => {
    button.disabled = true;
    button.textContent = 'Updating your preferences…';
    try {
      const response = await fetch('/api/unsubscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, token })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'We could not update your preferences.');
      message.textContent = `You’re unsubscribed from House of Hair news and offers at ${email}. You’ll still receive essential updates about orders or requests you make.`;
      button.hidden = true;
    } catch (error) {
      message.textContent = error.message;
      button.disabled = false;
      button.textContent = 'Try again';
    }
  });
})();
