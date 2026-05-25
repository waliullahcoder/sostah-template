const qs=s=>document.querySelector(s), qsa=s=>document.querySelectorAll(s);
let cart=Number(localStorage.getItem('sostahCart')||0);
function updateCart(){qsa('[data-cart-count]').forEach(e=>e.textContent=cart);localStorage.setItem('sostahCart',cart)}
updateCart();
qsa('[data-add]').forEach(btn=>btn.onclick=()=>{cart++;updateCart();btn.textContent='Added ✓';setTimeout(()=>btn.textContent='Add to Cart',900)});
qsa('[data-plus]').forEach(b=>b.onclick=()=>{let n=qs('#qty');n.textContent=+n.textContent+1});
qsa('[data-minus]').forEach(b=>b.onclick=()=>{let n=qs('#qty');n.textContent=Math.max(1,+n.textContent-1)});
qsa('[data-thumb]').forEach(img=>img.onclick=()=>{qs('#mainImg').src=img.src});
qsa('[data-tab]').forEach(btn=>btn.onclick=()=>{qsa('[data-tab]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');qs('#tabBody').textContent=btn.dataset.tab});
