(()=>{
'use strict';
const menu=document.querySelector('#menuButton'), nav=document.querySelector('#mobileMenu');
function closeMenu(){if(!menu||!nav)return;menu.setAttribute('aria-expanded','false');nav.classList.remove('open');nav.inert=true;}
menu?.addEventListener('click',()=>{if(menu.getAttribute('aria-expanded')==='true')closeMenu();else{menu.setAttribute('aria-expanded','true');nav.classList.add('open');nav.inert=false;}});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const filter=document.querySelector('#projectFilter');filter?.addEventListener('change',()=>{let n=0;document.querySelectorAll('.project-filter').forEach(x=>{x.hidden=filter.value!=='All Projects'&&x.dataset.category!==filter.value;if(!x.hidden)n++});document.querySelector('#filterStatus').textContent=n ? n+' projects shown' : 'No published showcases in this category yet.';});
const search=document.querySelector('#blogSearch');search?.addEventListener('input',()=>{let count=0;document.querySelectorAll('.blog-item').forEach(x=>{x.hidden=!x.textContent.toLowerCase().includes(search.value.trim().toLowerCase());if(!x.hidden)count++;});const status=document.querySelector('#blogStatus');if(status)status.textContent=count?count+' articles found':'No matching articles. Try a different search.';});
const packages=[{name:'Starter',price:'Custom quote',features:'Focused landing page or small creative scope; 1 revision round; estimated 1–2 weeks.'},{name:'Professional',price:'Custom quote',features:'Multi-page website or broader creative scope; 2 revision rounds; estimated 2–4 weeks.'},{name:'Premium',price:'Custom quote',features:'Custom solution and launch support; 3 revision rounds; estimated 4–8 weeks.'}];
const pricing=document.querySelector('#pricingCards');function renderPricing(items){if(!pricing)return;pricing.replaceChildren();for(const item of items){const a=document.createElement('article');a.className='new-card';a.insertAdjacentHTML('beforeend','<span class="service-icon vx-card-icon" aria-hidden="true"><svg class="vx-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" focusable="false"><circle cx="12" cy="9" r="6"/><path d="m8 14-2 7 6-3 6 3-2-7"/></svg></span>');for(const [tag,val] of [['h3',item.name],['p',item.price],['p',item.features]]){const el=document.createElement(tag);el.textContent=val;a.append(el)}const link=document.createElement('a');link.href='contact.html';link.className='button button-lime vx-action';link.textContent='Get Started';link.insertAdjacentHTML('beforeend','<svg class="vx-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>');a.append(link);pricing.append(a)}}if(pricing && window.VELTRIXS_PRICING_ENDPOINT)fetch(window.VELTRIXS_PRICING_ENDPOINT).then(r=>{if(!r.ok)throw Error();return r.json()}).then(renderPricing).catch(()=>{});
document.querySelectorAll('form[data-inquiry]').forEach(form=>{const endpoint=window.VELTRIXS_FORM_ACTION?.trim();const submit=form.querySelector('button[type=submit]');if(submit)submit.disabled=false;if(endpoint&&/^https:\/\//i.test(endpoint))form.action=endpoint;form.addEventListener('submit',e=>{const status=form.querySelector('[role=status]');if(!endpoint||!/^https:\/\//i.test(endpoint)){e.preventDefault();status.textContent='Online inquiries are not configured yet. Please email hello@veltrixs.tech or contact us on WhatsApp.';return;}if(form.elements.website.value){e.preventDefault();return;}window.gtag?.('event','inquiry_submit_attempt');});});
if(menu&&nav){nav.inert=true;}
// Scroll reveals: progressive enhancement, one-time entrances, no external library.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealSelector = 'main .section-pad > .container > :not(.new-grid):not(noscript):not(script):not(style), main .section-pad .new-card, .site-footer .new-grid > div';
let revealObserver;
function registerScrollReveals(scope = document) {
  if (!revealObserver || motionPreference.matches) return;
  scope.querySelectorAll(revealSelector).forEach(el => {
    if (el.classList.contains('scroll-reveal')) return;
    if (!el.getClientRects().length && !el.hidden) return;
    const rect = el.getBoundingClientRect();
    const grid = el.parentElement;
    const index = grid?.classList.contains('new-grid') ? Array.from(grid.children).indexOf(el) : 0;
    el.style.setProperty('--scroll-delay', `${Math.min(Math.max(index, 0), 4) * 65}ms`);
    if (rect.bottom <= 0 && !el.hidden) return;
    el.classList.add('scroll-reveal');
    revealObserver.observe(el);
  });
}
if ('IntersectionObserver' in window) {
  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0 });
  registerScrollReveals();
  if (pricing && 'MutationObserver' in window) {
    new MutationObserver(() => registerScrollReveals(pricing)).observe(pricing, { childList: true });
  }
  document.addEventListener('focusin', e => {
    const el = e.target.closest('.scroll-reveal');
    if (el) { el.classList.add('is-visible'); revealObserver.unobserve(el); }
  });
  motionPreference.addEventListener?.('change', e => {
    if (e.matches) {
      revealObserver.disconnect();
      document.querySelectorAll('.scroll-reveal').forEach(el => el.classList.add('is-visible'));
    } else registerScrollReveals();
  });
}

document.addEventListener('click',e=>{const a=e.target.closest('a.button,a.whatsapp-float');if(a)window.gtag?.('event','cta_click',{link_url:a.href})});

const header=document.querySelector('#siteHeader');function updateHeader(){header?.classList.toggle('scrolled',window.scrollY>12)}window.addEventListener('scroll',updateHeader,{passive:true});updateHeader();nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));matchMedia('(min-width:1001px)').addEventListener('change',e=>{if(e.matches)closeMenu()});

})();
