// Lead tracking for Google Analytics 4.
// Sends an event when a visitor submits a quote/contact form, taps the phone
// number, or clicks the email address. These events are marked as key events
// in GA4 so leads can be tied back to the page and traffic source.
(function () {
  function send(name, params) {
    if (typeof gtag !== 'function') return;
    params = params || {};
    params.page_path = location.pathname;
    params.transport_type = 'beacon';
    gtag('event', name, params);
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href') || '';
    if (href.indexOf('tel:') === 0) {
      send('phone_click', { link_text: (link.textContent || '').trim().slice(0, 50) });
    } else if (href.indexOf('mailto:') === 0) {
      send('email_click', { link_text: (link.textContent || '').trim().slice(0, 50) });
    }
  }, true);

  // Quote and contact forms (Formspree). The free-resources download form
  // (#gate-form) already sends its own resource_download event, so skip it.
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || form.id === 'gate-form') return;
    var action = form.getAttribute('action') || '';
    if (action.indexOf('formspree.io') === -1) return;
    var loc = form.querySelector('input[name="form_location"]');
    send('generate_lead', { form_location: loc ? loc.value : document.title });
  }, true);
})();
