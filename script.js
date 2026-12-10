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

// ---------- Landmark projects menu ----------
// To add a project, add one line here. It appears in the menu on every page.
// "page" is the project's own page (copy prados.html to make a new one).
const PROJECTS = [
  { name: 'Project Prados', location: 'Hennur Road, North Bengaluru', page: 'prados.html' }
];

const dropBtn = document.querySelector('.nav-drop');
const dropMenu = document.getElementById('projects-menu');
if (dropBtn && dropMenu) {
  // Pages served from the site root (like the 404 page) need root-relative links.
  const root = document.querySelector('.brand')?.getAttribute('href') === '/' ? '/' : '';
  const here = location.pathname.split('/').pop() || 'index.html';
  dropMenu.innerHTML = PROJECTS.map((p) =>
    `<li><a href="${root}${p.page}"${p.page === here ? ' aria-current="page"' : ''}>` +
    `<span class="dm-name">${p.name}</span><span class="dm-loc">${p.location}</span></a></li>`
  ).join('');

  const setOpen = (open) => {
    dropBtn.setAttribute('aria-expanded', open);
    dropMenu.hidden = !open;
  };
  dropBtn.addEventListener('click', () => setOpen(dropBtn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-group')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !dropMenu.hidden) { setOpen(false); dropBtn.focus(); }
  });
  dropBtn.parentElement.addEventListener('focusout', (e) => {
    if (!dropBtn.parentElement.contains(e.relatedTarget)) setOpen(false);
  });
}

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

// Links like "Tell us about your property" pick the matching option in the healthcare form
document.querySelectorAll('[data-role]').forEach((a) => {
  a.addEventListener('click', () => {
    const radio = [...document.querySelectorAll('input[name="need"]')].find((r) => r.value === a.dataset.role);
    if (radio) radio.checked = true;
  });
});

// ---------- HubSpot forms ----------
// Each enquiry form on the site can be replaced by a HubSpot form, so every enquiry becomes a
// contact in HubSpot. To switch one on, create the form in HubSpot (Marketing > Forms), open
// Share > Embed code, and copy its data-form-id into the matching line below.
// "region" is the data-region value in that same embed code (for example na1, na2 or eu1).
// A form whose id is left empty keeps the site's own form.
const HUBSPOT = {
  portalId: '248324764',
  region: 'na2',
  forms: {
    'call-back': 'ed120b3a-b6c4-4811-bf83-04f5755dc053',        // homepage: "Tell us what you need"
    'prados-enquiry': 'ed120b3a-b6c4-4811-bf83-04f5755dc053',   // Prados page: "Book a site visit or ask for prices"
    'project-interest': '',  // Prados page: "Be first to hear about our next landmark project"
    'healthcare-enquiry': ''  // Healthcare page: "Planning a hospital, clinic or diagnostic centre?" (use a separate HubSpot form with Organisation and Format fields)
  }
};

(() => {
  const targets = [...document.querySelectorAll('form[name]')]
    .filter((form) => HUBSPOT.forms[form.getAttribute('name')]);
  if (!targets.length) return;

  const frames = targets.map((form) => {
    const frame = document.createElement('div');
    frame.className = 'hs-form-frame hs-embed' + (form.classList.contains('interest-form') ? ' hs-embed-dark' : '');
    frame.dataset.region = HUBSPOT.region;
    frame.dataset.formId = HUBSPOT.forms[form.getAttribute('name')];
    frame.dataset.portalId = HUBSPOT.portalId;
    form.before(frame);
    form.hidden = true;
    return { form, frame };
  });

  // If HubSpot can't load (offline, or blocked by an ad blocker), bring back the site's own
  // form so the visitor can still reach us. Its enquiries go to Netlify or WhatsApp instead.
  const fallBack = () => frames.forEach(({ form, frame }) => {
    if (frame.querySelector('iframe')) return;
    frame.remove();
    form.hidden = false;
  });

  const host = HUBSPOT.region === 'na1' ? 'js.hsforms.net' : `js-${HUBSPOT.region}.hsforms.net`;
  const s = document.createElement('script');
  s.src = `https://${host}/forms/embed/${HUBSPOT.portalId}.js`;
  s.defer = true;
  s.onerror = fallBack;
  document.head.append(s);
  setTimeout(fallBack, 10000);
})();

// ---------- Enquiry forms ----------
// On the live site, enquiries are sent to Netlify Forms (the form tags carry data-netlify="true")
// and appear in the Netlify dashboard, with email notifications if you switch them on.
// When previewing on this computer, Netlify isn't available, so the form opens WhatsApp
// with the enquiry written out instead. Either way, no enquiry is silently lost.
// Fields are read by their name attribute, so a page can have more than one form.
const WHATSAPP_NUMBER = '919591461984';
const IS_LOCAL = ['localhost', '127.0.0.1', '', '[::1]'].includes(location.hostname);

document.querySelectorAll('form[data-netlify]').forEach((form) => {
  const status = form.querySelector('.form-status');
  const submit = form.querySelector('[type="submit"]');
  const label = submit.textContent;
  const field = (name) => form.elements[name];
  const val = (name) => {
    const el = field(name);
    if (!el) return '';
    return (el instanceof RadioNodeList ? el.value : el.value || '').trim();
  };
  const isInterest = form.getAttribute('name') === 'project-interest';
  const isHealth = form.getAttribute('name') === 'healthcare-enquiry';

  const whatsappLink = (data) => {
    const lines = [
      isInterest
        ? 'Hello Urban Properties, please tell me about your next landmark project.'
        : isHealth
          ? 'Hello Urban Properties, I have a healthcare real estate requirement.'
          : 'Hello Urban Properties, please call me back.',
      `Name: ${data.name}`,
      data.organisation && `Organisation: ${data.organisation}`,
      `Phone: ${data.phone}`,
      data.email && `Email: ${data.email}`,
      data.need && (isHealth ? `I am: ${data.need}` : `I want to: ${data.need}`),
      data.format && `Format: ${data.format}`,
      data.area && `Area or size: ${data.area}`,
      data.plan && `Villa plan: ${data.plan}`,
      data.interest && `Interested in: ${data.interest}`,
      data.time && `Best time to call: ${data.time}`,
      data.message && `Note: ${data.message}`
    ].filter(Boolean);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const missing = [];
    ['name', 'phone'].forEach((name) => {
      const el = field(name);
      const bad = !el.value.trim() || (name === 'phone' && el.value.replace(/\D/g, '').length < 10);
      el.setAttribute('aria-invalid', bad);
      if (bad) missing.push(name === 'name' ? 'your name' : 'a phone number with at least 10 digits');
    });
    if (missing.length) {
      status.className = 'form-status err';
      status.textContent = `Add ${missing.join(' and ')} so we can call you back.`;
      return;
    }

    const data = {
      name: val('name'),
      organisation: val('organisation'),
      phone: val('phone'),
      email: val('email'),
      format: val('format'),
      area: val('area'),
      need: val('need'),
      plan: val('plan'),
      interest: val('interest'),
      time: val('time'),
      message: val('message')
    };
    const slot = data.time.toLowerCase().startsWith('weekend') ? 'weekend' : data.time.split(',')[0].toLowerCase();
    const sentMessage = isInterest
      ? "You're registered. We'll call you as soon as our next landmark project is ready to show."
      : isHealth
        ? "Requirement sent. We'll come back within two working days with a first view of the catchment."
        : `Request sent. We'll call you in the ${slot} slot within one working day.`;

    if (IS_LOCAL) {
      window.open(whatsappLink(data), '_blank', 'noopener');
      status.className = 'form-status ok';
      status.textContent = 'WhatsApp has opened with your details written out. Press send there and we\'ll be in touch.';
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
      status.textContent = sentMessage;
      form.reset();
    } catch {
      status.className = 'form-status err';
      status.innerHTML = `Your details didn't go through. <a href="${whatsappLink(data)}" target="_blank" rel="noopener">Send them on WhatsApp instead</a>, or call us on <a href="tel:+919591461984">+91 95914 61984</a>.`;
    } finally {
      submit.disabled = false;
      submit.textContent = label;
    }
  });
});
