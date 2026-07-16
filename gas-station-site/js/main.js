/* Ridgeline Fuel & Go — shared behavior */

document.addEventListener('DOMContentLoaded', function () {
  /* Mobile nav toggle */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var isOpen = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Highlight today's row in every hours table on the page */
  var dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var today = dayNames[new Date().getDay()];
  document.querySelectorAll('.hours-table tr[data-day]').forEach(function (row) {
    if (row.getAttribute('data-day') === today) {
      row.classList.add('today');
    }
  });

  /* Footer year */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Contact form: placeholder client-side handling (swap action for real endpoint) */
  var form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.querySelector('.form-status');
      var required = form.querySelectorAll('[required]');
      var valid = true;
      required.forEach(function (field) {
        if (!field.value.trim()) valid = false;
      });
      if (!valid) {
        status.textContent = 'Please fill in all required fields before sending.';
        status.style.color = '#b3261e';
        return;
      }
      /* Replace this block with a real submit to Formspree / Netlify Forms / your API */
      status.textContent = 'Thanks — your message has been received. We will get back to you shortly.';
      status.style.color = '#1a1a1a';
      form.reset();
    });
  }
});
