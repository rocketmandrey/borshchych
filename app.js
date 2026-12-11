const count = document.querySelector('#cartCount');
const toast = document.querySelector('#toast');
let cart = 0, toastTimer;
document.querySelectorAll('[data-product]').forEach(button => button.addEventListener('click', () => {
  cart += 1; count.textContent = cart;
  toast.textContent = `«${button.dataset.product}» уже в корзине. Сметану тоже.`;
  toast.classList.add('show'); clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}));
document.querySelector('#cartButton').addEventListener('click', () => {
  toast.textContent = cart ? `В корзине ${cart}. Курьер уже нюхает укроп.` : 'Корзина ждёт своего борща.';
  toast.classList.add('show'); clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
});
const layers = [...document.querySelectorAll('[data-depth]')];
window.addEventListener('pointermove', (event) => {
  const x = event.clientX / innerWidth - .5, y = event.clientY / innerHeight - .5;
  layers.forEach(layer => { const d = Number(layer.dataset.depth); layer.style.transform = `translate(${x * d * 95}px, ${y * d * 70}px)`; });
  document.querySelector('.cursor-glow').style.left = `${event.clientX}px`;
  document.querySelector('.cursor-glow').style.top = `${event.clientY}px`;
}, {passive:true});
window.addEventListener('scroll', () => {
  const y = scrollY;
  document.querySelector('.hero-bowl').style.marginTop = `${y * .11}px`;
}, {passive:true});
