document.documentElement.classList.add('js');

// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  toggle.textContent = open ? 'Close' : 'Menu';
});
nav.addEventListener('click', (e) => {
  if (e.target.closest('a') && nav.classList.contains('open')) toggle.click();
});

// Tabs (WAI-ARIA tabs pattern) — works for every [role="tablist"] on the page
document.querySelectorAll('[role="tablist"]').forEach((list) => {
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const select = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      let next;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); select(next); next.focus(); }
    });
  });
});

// Lightbox for plans and gallery images
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const img = lightbox.querySelector('img');
  let opener = null;
  document.querySelectorAll('[data-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => {
      opener = btn;
      img.src = btn.dataset.lightbox;
      img.alt = btn.querySelector('img')?.alt || '';
      lightbox.showModal();
    });
  });
  const close = () => lightbox.close();
  lightbox.querySelector('.lightbox-close').addEventListener('click', close);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
  lightbox.addEventListener('close', () => opener?.focus());
}

// Pre-fill the enquiry from links like "Ask for current pricing"
document.querySelectorAll('[data-enquiry]').forEach((a) => {
  a.addEventListener('click', () => {
    const msg = document.getElementById('f-msg');
    if (msg && !msg.value) msg.value = `I'd like details on ${a.dataset.enquiry}.`;
    const plan = document.getElementById('f-plan');
    if (plan) {
      const key = a.dataset.enquiry.toLowerCase();
      const match = [...plan.options].find((o) => {
        const t = o.text.toLowerCase();
        return (key.includes('3bhk') && t.includes('3bhk')) ||
               (key.includes('4,041') && t.includes('4,041')) ||
               (key.includes('west') && t.includes('west'));
      });
      if (match) plan.value = match.value;
    }
  });
});

// ---------- Enquiry form ----------
// On the live site, enquiries are sent to Netlify Forms (the form tags carry data-netlify="true")
// and appear in the Netlify dashboard, with email notifications if you switch them on.
// When previewing on this computer, Netlify isn't available, so the form opens WhatsApp
// with the enquiry written out instead. Either way, no enquiry is silently lost.
const WHATSAPP_NUMBER = '919591461984';
const IS_LOCAL = ['localhost', '127.0.0.1', '', '[::1]'].includes(location.hostname);

const form = document.getElementById('enquiry');
if (form) {
  const status = form.querySelector('.form-status');
  const submit = form.querySelector('[type="submit"]');
  const label = submit.textContent;
  const val = (id) => document.getElementById(id)?.value.trim() || '';

  const whatsappLink = (data) => {
    const lines = [
      'Hello Urban Properties, please call me back.',
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      data.need && `I want to: ${data.need}`,
      data.plan && `Villa plan: ${data.plan}`,
      data.interest && `Interested in: ${data.interest}`,
      `Best time to call: ${data.time}`,
      data.message && `Note: ${data.message}`
    ].filter(Boolean);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const missing = [];
    ['f-name', 'f-phone'].forEach((id) => {
      const el = document.getElementById(id);
      const bad = !el.value.trim() || (id === 'f-phone' && el.value.replace(/\D/g, '').length < 10);
      el.setAttribute('aria-invalid', bad);
      if (bad) missing.push(id === 'f-name' ? 'your name' : 'a phone number with at least 10 digits');
    });
    if (missing.length) {
      status.className = 'form-status err';
      status.textContent = `Add ${missing.join(' and ')} so we can call you back.`;
      return;
    }

    const data = {
      name: val('f-name'),
      phone: val('f-phone'),
      need: form.querySelector('input[name="need"]:checked')?.value || '',
      plan: val('f-plan'),
      interest: val('f-interest'),
      time: val('f-time'),
      message: val('f-msg')
    };
    const slot = data.time.toLowerCase().startsWith('weekend') ? 'weekend' : data.time.split(',')[0].toLowerCase();

    if (IS_LOCAL || !form.hasAttribute('data-netlify')) {
      window.open(whatsappLink(data), '_blank', 'noopener');
      status.className = 'form-status ok';
      status.textContent = 'WhatsApp has opened with your request written out. Press send there and we\'ll call you back.';
      return;
    }

    submit.disabled = true;
    submit.textContent = 'Sending…';
    status.className = 'form-status';
    status.textContent = '';
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      });
      if (!res.ok) throw new Error(res.status);
      status.className = 'form-status ok';
      status.textContent = `Request sent. We'll call you in the ${slot} slot within one working day.`;
      form.reset();
    } catch {
      status.className = 'form-status err';
      status.innerHTML = `Your request didn't go through. <a href="${whatsappLink(data)}" target="_blank" rel="noopener">Send it on WhatsApp instead</a>, or call us on <a href="tel:+919591461984">+91 95914 61984</a>.`;
    } finally {
      submit.disabled = false;
      submit.textContent = label;
    }
  });
}
