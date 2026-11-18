'use strict';
const $ = (selector) => document.querySelector(selector);

const menuButton = $('#menuButton');
const mobileNav = $('#mobileNav');
const portraitStage = $('#portraitStage');
const portraitFrame = $('#portraitFrame');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let motionEnabled = !reducedMotion.matches;
function updateMotion(){document.body.classList.toggle('no-motion',!motionEnabled)}updateMotion();
menuButton.addEventListener('click',()=>{const isOpen=mobileNav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(isOpen));menuButton.setAttribute('aria-label',isOpen?'Close menu':'Open menu')});
mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobileNav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}));
const revealObserver = new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}})},{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
const sections=document.querySelectorAll('main section[id]');const navLinks=document.querySelectorAll('.desktop-nav a');const navObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))}})},{rootMargin:'-35% 0px -55% 0px'});sections.forEach(section=>navObserver.observe(section));
let raf=0;document.addEventListener('pointermove',event=>{if(!motionEnabled||event.pointerType==='touch')return;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const glow=$('.cursor-light');glow.style.left=event.clientX+'px';glow.style.top=event.clientY+'px';const r=portraitStage.getBoundingClientRect();if(event.clientX>=r.left-150&&event.clientX<=r.right+150&&event.clientY>=r.top&&event.clientY<=r.bottom){const dx=(event.clientX-r.left)/r.width-.5;const dy=(event.clientY-r.top)/r.height-.5;portraitFrame.style.setProperty('--px',(dx*13).toFixed(1)+'px');portraitFrame.style.setProperty('--py',(dy*9).toFixed(1)+'px');portraitFrame.style.setProperty('--ry',(dx*3).toFixed(1)+'deg')}})});
document.querySelectorAll('.tilt-card').forEach(card=>{card.addEventListener('pointermove',e=>{if(!motionEnabled||window.innerWidth<800||e.pointerType==='touch')return;const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(1000px) rotateY(${x*5}deg) rotateX(${-y*5}deg) translateY(-3px)`});card.addEventListener('pointerleave',()=>{card.style.transform=''})});
$('#year').textContent=new Date().getFullYear();

// Dismiss the mobile menu with Escape or when clicking outside it.
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobileNav.classList.contains('open')){mobileNav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open menu');menuButton.focus()}});
document.addEventListener('click',e=>{if(mobileNav.classList.contains('open')&&!mobileNav.contains(e.target)&&!menuButton.contains(e.target)){mobileNav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open menu')}});

// Project category filtering
document.querySelectorAll('.filter-button').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter-button').forEach(b=>{b.classList.toggle('selected',b===button);b.setAttribute('aria-pressed',String(b===button))});const category=button.dataset.filter;document.querySelectorAll('.gallery-card').forEach(card=>{card.hidden=category!=='All'&&card.dataset.category!==category})}));
