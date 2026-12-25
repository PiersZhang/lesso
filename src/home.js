const hero = document.querySelector('.hero');
const slides = [...hero.querySelectorAll('.slide')];
const auto = hero.querySelector('.auto');
let index = 0;
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer;

function schedule() {
  clearTimeout(timer);
  auto.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
  if (!paused) timer = setTimeout(() => {
    if (document.hidden || document.querySelector('dialog[open]') ||
        hero.getBoundingClientRect().bottom < 0 || slides[index].contains(document.activeElement)) {
      schedule();
    } else change(1);
  }, 9500);
}
function change(delta) {
  index = (index + delta + slides.length) % slides.length;
  slides.forEach((s,i) => s.inert = i !== index);
  hero.querySelector('#number').textContent = String(index + 1).padStart(2,'0');
  hero.querySelector('.track div').style.transform = `translateX(${index*100}%)`;
  schedule();
}
hero.querySelector('.prev').onclick = () => change(-1);
hero.querySelector('.next').onclick = () => change(1);
auto.onclick = () => {
  paused = !paused;
  schedule();
};
schedule();

let start;
hero.addEventListener('touchstart', e => start = e.touches[0], {passive:true});
hero.addEventListener('touchend', e => {
  const end = e.changedTouches[0];
  const dx = end.clientX-start.clientX;
  if (Math.abs(dx)>50 && Math.abs(dx)>Math.abs(end.clientY-start.clientY)) change(dx<0 ? 1 : -1);
});

const industries = document.querySelectorAll('.industry button');
const pictures = document.querySelectorAll('.industry-photo img');
industries.forEach(button => {
  button.onclick = () => industries.forEach((item,i) => {
    item.setAttribute('aria-expanded', String(item === button));
    item.nextElementSibling.hidden = pictures[i].hidden = item !== button;
  });
});
const rail = document.querySelector('.rail');
const links = rail.querySelectorAll('a');
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    rail.classList.toggle('dark', !['Home','Sustainability'].includes(entry.target.id));
    for (const link of links) {
      link.setAttribute('aria-current', String(link.hash === '#'+entry.target.id));
    }
  }
}, {rootMargin:'-45% 0px -45% 0px'});
document.querySelectorAll('section').forEach(section => observer.observe(section));
