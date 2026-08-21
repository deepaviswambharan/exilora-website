// Exilora Technologies — shared site behaviour

document.addEventListener('DOMContentLoaded', () => {

  /* Mobile nav toggle */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  /* Scroll reveal */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* Contact / enquiry form — no backend, so we hand off to mailto */
  const form = document.querySelector('#enquiry-form');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const status = form.querySelector('.form-status');
      const data = new FormData(form);
      const name = data.get('name') || '';
      const email = data.get('email') || '';
      const company = data.get('company') || '';
      const service = data.get('service') || '';
      const message = data.get('message') || '';

      if (!name || !email || !message) {
        if (status) { status.textContent = 'Please fill in your name, email, and message.'; status.className = 'form-status err'; }
        return;
      }

      const subject = encodeURIComponent(`Business Enquiry from ${name}${company ? ' — ' + company : ''}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nService of interest: ${service}\n\nMessage:\n${message}`
      );
      window.location.href = `mailto:deepa@exilora.in?subject=${subject}&body=${body}`;

      if (status) { status.textContent = 'Opening your email client to send this enquiry…'; status.className = 'form-status ok'; }
      form.reset();
    });
  }
});
