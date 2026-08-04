document.getElementById('year').textContent = new Date().getFullYear();

const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

const trackForm = document.getElementById('trackForm');
const trackInput = document.getElementById('trackInput');
const trackResult = document.getElementById('trackResult');

const STAGES = [
  'Picked up at origin depot',
  'In transit — left regional hub',
  'Arrived at destination depot',
  'Out for delivery',
  'Delivered'
];

trackForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = trackInput.value.trim().toUpperCase();
  const pattern = /^ST-\d{6}$/;

  if (!pattern.test(value)) {
    trackResult.textContent = 'Enter a valid consignment number, e.g. ST-284915.';
    trackResult.style.color = '#E27878';
    return;
  }

  const digits = value.replace('ST-', '');
  const checksum = digits.split('').reduce((sum, d) => sum + Number(d), 0);
  const stage = STAGES[checksum % STAGES.length];

  trackResult.style.color = '';
  trackResult.textContent = `${value} — ${stage}.`;
});

const quoteForm = document.getElementById('quoteForm');
const formNote = document.getElementById('formNote');

quoteForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = quoteForm.elements['name'].value.trim();
  formNote.textContent = `Thanks${name ? ', ' + name.split(' ')[0] : ''} — the dispatch desk will call within one business day.`;
  quoteForm.reset();
});
