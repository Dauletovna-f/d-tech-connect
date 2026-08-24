const phoneNumber = '77076163826';

const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
menuButton?.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  menuButton.classList.toggle('open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
});
mobileMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  menuButton?.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const calcForm = document.querySelector('#calculator-form');
const calcService = document.querySelector('#calc-service');
const calcPoints = document.querySelector('#calc-points');
const calcObject = document.querySelector('#calc-object');
const calcResult = document.querySelector('#calc-result p');

function refreshCalculator() {
  const service = calcService.value;
  const points = calcPoints.value;
  const object = calcObject.value;
  if (service && points && object) {
    calcResult.textContent = `Вы выбрали: ${service.toLowerCase()}, ${points} ${Number(points) === 1 ? 'точка' : 'точек'}, ${object.toLowerCase()}. Для точной стоимости отправьте заявку специалисту.`;
  } else {
    calcResult.textContent = 'Выберите услугу, количество точек и тип объекта.';
  }
}
[calcService, calcPoints, calcObject].forEach((field) => field?.addEventListener('input', refreshCalculator));
calcForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!calcForm.checkValidity()) {
    calcForm.reportValidity();
    return;
  }
  const leadService = document.querySelector('#lead-form select[name="service"]');
  const leadPoints = document.querySelector('#lead-form input[name="points"]');
  const serviceMap = {
    'Локальная сеть': 'Локальная сеть / Wi-Fi',
    'Wi-Fi': 'Локальная сеть / Wi-Fi',
    'Домофон': 'Домофон / контроль доступа',
    'Контроль доступа': 'Домофон / контроль доступа'
  };
  if (leadService) leadService.value = serviceMap[calcService.value] || calcService.value;
  if (leadPoints) leadPoints.value = calcPoints.value;
  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

const leadForm = document.querySelector('#lead-form');
const fields = document.querySelector('#form-fields');
const success = document.querySelector('#form-success');
leadForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!leadForm.checkValidity()) {
    leadForm.reportValidity();
    return;
  }
  const data = new FormData(leadForm);
  const message = [
    'Здравствуйте! Хочу получить расчёт от D-Tech Connect.',
    `Имя: ${data.get('name')}`,
    `Телефон: ${data.get('phone')}`,
    `Что нужно: ${data.get('service')}`,
    data.get('points') ? `Количество точек: ${data.get('points')}` : '',
    data.get('comment') ? `Комментарий: ${data.get('comment')}` : ''
  ].filter(Boolean).join('\n');
  window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  fields.hidden = true;
  success.hidden = false;
});
document.querySelector('#new-request')?.addEventListener('click', () => {
  leadForm.reset();
  success.hidden = true;
  fields.hidden = false;
});
