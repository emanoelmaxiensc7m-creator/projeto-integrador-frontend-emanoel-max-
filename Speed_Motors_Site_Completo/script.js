const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];

const menuButton = $('.menu-toggle');
const nav = $('#main-nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  menuButton.textContent = open ? '×' : '☰';
});
$$('#main-nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded','false');
  menuButton.textContent='☰';
}));

// Tabs de filtro da garagem
$$('.filter-tab').forEach(tab => tab.addEventListener('click', () => {
  $$('.filter-tab').forEach(item => {
    item.classList.toggle('active', item === tab);
    item.setAttribute('aria-selected', String(item === tab));
  });
  $$('.car-card').forEach(card => {
    const visible = tab.dataset.filter === 'todos' || card.dataset.category === tab.dataset.filter;
    card.hidden = !visible;
  });
}));

const carData = {
  ferrari: {brand:'FERRARI',title:'488 GTB',text:'Uma combinação de linhas agressivas, motor V8 biturbo e resposta esportiva. O modelo representa a tradição italiana de transformar engenharia em emoção.',specs:['V8 biturbo','Design italiano','Performance esportiva']},
  lambo: {brand:'LAMBORGHINI',title:'HURACÁN',text:'Proporções marcantes e personalidade de pista. O Huracán reúne o drama visual característico da marca com uma experiência de condução intensa.',specs:['Motor V10','Tração esportiva','Visual marcante']},
  porsche: {brand:'PORSCHE',title:'911 CARRERA',text:'Um clássico moderno, reconhecido pela silhueta e pela precisão. O 911 segue evoluindo sem abandonar a identidade que o tornou um ícone.',specs:['Motor boxer','Ícone automotivo','Precisão alemã']}
};
const modal=$('#car-modal');
$$('.details-button').forEach(button => button.addEventListener('click', () => {
  const car=carData[button.dataset.car];
  $('#modal-brand').textContent=car.brand;
  $('#modal-title').textContent=car.title;
  $('#modal-text').textContent=car.text;
  $('#modal-specs').innerHTML=car.specs.map(spec=>`<span>${spec}</span>`).join('');
  modal.showModal();
}));
$('.modal-close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',event=>{if(event.target===modal)modal.close()});
$('.modal-contact').addEventListener('click',()=>modal.close());

const toast=$('#toast');
let toastTimer;
function showToast(message){
  toast.textContent=message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove('show'),3800);
}
$('#contact-form').addEventListener('submit',event=>{
  event.preventDefault();
  if(!event.currentTarget.reportValidity()) return;
  const name=$('#nome').value.trim().split(/\s+/)[0];
  const model=$('#carro').value;
  showToast(`Obrigado, ${name}! Sua demonstração foi registrada para ${model}.`);
  event.currentTarget.reset();
});
$('#contact-form').addEventListener('reset',()=>showToast('Formulário limpo. Pronto para uma nova volta!'));

const backTop=$('#back-top');
window.addEventListener('scroll',()=>backTop.classList.toggle('visible',window.scrollY>450),{passive:true});
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

// Destaca a seção atualmente visível no menu
const sections=$$('main section[id]');
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      $$('.nav-link').forEach(link=>link.classList.toggle('active',link.hash===`#${entry.target.id}`));
    }
  });
},{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(section=>observer.observe(section));
