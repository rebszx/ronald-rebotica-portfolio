const badge=document.querySelector('.badge');
badge.onclick=()=>{const f=badge.classList.toggle('flip');badge.setAttribute('aria-pressed',f);badge.setAttribute('aria-label',f?badge.querySelector('.back').innerText:'Flip applicant ID card')};
const box=document.querySelector('.chips'),items=[...document.querySelectorAll('.features li')];
Object.entries({web:'HTML, CSS, JavaScript',node:'Node.js and Express',mysql:'MySQL',role:'Role-based login',valid:'Input validation',pdf:'PDF documents',xls:'Excel exports'}).forEach(([k,n])=>{
const b=document.createElement('button');b.textContent=n;b.setAttribute('aria-pressed','false');box.append(b);
b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';[...box.children].forEach(c=>c.setAttribute('aria-pressed',on&&c===b));
items.forEach(li=>{const m=li.dataset.s.split(' ').includes(k);li.classList.toggle('on',on&&m);li.classList.toggle('off',on&&!m)})}});

