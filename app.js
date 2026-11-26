/* Pod2Pod store logic: products, cart, favorites, product pages, forms, routing + products.json loader */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const D={fa:{gt:'تأیید سن',gp:'این وب‌سایت ممکن است شامل اطلاعات مربوط به کالاهای دارای محدودیت سنی باشد. برای ادامه، تأیید کنید که به سن قانونی محل اقامت خود رسیده‌اید. این تأیید به‌تنهایی جایگزین احراز هویت یا الزامات قانونی نیست.',gok:'تأیید و ورود',gno:'خروج',gs:'نسخه نمایشی — خرید واقعی و پرداخت فعال نیست.',n1:'خانه',n2:'دسته‌بندی‌ها',n3:'محصولات',n4:'درباره ما',cart:'سبد',pill:'هویت تازه، تجربه‌ای متفاوت',h1a:'دنیای Pod2Pod',h1b:'در یک نگاه',lead:'به فروشگاه Pod2Pod خوش آمدید. دسته‌بندی‌ها را مرور کنید و اطلاعات محصولات را در یک تجربه ساده، منظم و مدرن ببینید.',b1:'مشاهده محصولات',b2:'دسته‌بندی‌ها',s1:'دسته‌بندی اصلی',s2:'محصول نمایشی',s3:'دو زبان',hint:'بکشید و بچرخانید',f1:'آبی یخی',f2:'توت‌فرنگی',f3:'انگور',f4:'نعنا',ch:'دسته‌بندی محصولات',cs:'مسیر موردنظرت را برای مرور کاتالوگ انتخاب کن',all:'همه محصولات ←',c1:'پاد یک‌بارمصرف',c1d:'کاتالوگ محصولات یک‌بارمصرف',c2:'سالت و جویس',c2d:'اطلاعات و مشخصات مایعات',c3:'پاد سیستم',c3d:'دستگاه‌ها و سیستم‌های پاد',c4:'ویپ',c4d:'کاتالوگ دستگاه‌های ویپ',ph:'محصولات منتخب',ps:'اطلاعات نمونه برای نمایش رابط فروشگاه',o1:'مرتب‌سازی پیش‌فرض',o2:'ارزان‌ترین',o3:'گران‌ترین',o4:'همه دسته‌ها',ah:'Pod2Pod؛ تجربه‌ای منظم برای مرور محصولات',ap:'این نسخه، پیش‌نمایش فرانت‌اند فروشگاه است. اتصال به موجودی، حساب کاربری، ارسال و پرداخت واقعی پس از راه‌اندازی بک‌اند انجام می‌شود.',ab:'ارتباط با ما',fd:'فروشگاه آنلاین Pod2Pod — نسخه نمایشی رابط کاربری.',fq:'دسترسی سریع',fh:'راهنما',f5:'تماس با ما',f6:'قوانین و مقررات',rights:'تمامی حقوق محفوظ است.',search:'جستجو در محصولات...',add:'افزودن به سبد',cur:'تومان',n:' محصول نمایشی',none:'محصولی پیدا نشد.',demo:'نسخه نمایشی؛ این بخش پس از راه‌اندازی بک‌اند فعال می‌شود.',added:'به سبد اضافه شد'},
en:{gt:'Age verification',gp:'This website may contain information about age-restricted products. To continue, confirm that you have reached the legal age in your place of residence. This confirmation does not replace identity verification or legal requirements.',gok:'Confirm and enter',gno:'Exit',gs:'Demo version — real purchases and payments are not active.',n1:'Home',n2:'Categories',n3:'Products',n4:'About',cart:'Cart',pill:'A fresh identity, a different experience',h1a:'The world of Pod2Pod',h1b:'at a glance',lead:'Welcome to Pod2Pod. Browse the categories and explore product information in a simple, organized and modern experience.',b1:'View products',b2:'Categories',s1:'Main categories',s2:'Demo products',s3:'Two languages',hint:'Drag to rotate',f1:'Ice blue',f2:'Strawberry',f3:'Grape',f4:'Mint',ch:'Product categories',cs:'Pick a path to browse the catalog',all:'All products →',c1:'Disposable pods',c1d:'Catalog of disposable products',c2:'Salt & juice',c2d:'E-liquid info and specs',c3:'Pod systems',c3d:'Pod devices and systems',c4:'Vape',c4d:'Catalog of vape devices',ph:'Featured products',ps:'Sample data to preview the store interface',o1:'Default sorting',o2:'Cheapest',o3:'Most expensive',o4:'All categories',ah:'Pod2Pod: an organized way to browse products',ap:'This is a front-end preview of the store. Real inventory, accounts, shipping and payments will be connected once the back end is set up.',ab:'Contact us',fd:'Pod2Pod online store — UI demo version.',fq:'Quick links',fh:'Help',f5:'Contact us',f6:'Terms & conditions',rights:'All rights reserved.',search:'Search products...',add:'Add to cart',cur:'Toman',n:' demo products',none:'No products found.',demo:'Demo version; this feature goes live after the back end is set up.',added:'Added to cart'}};

Object.assign(D.fa,{ttl:'Pod2Pod | فروشگاه تخصصی',cartT:'سبد خرید',favT:'علاقه‌مندی‌ها',empC:'سبد خرید شما خالی است.',empF:'هنوز محصولی را نشان نکرده‌اید.',sub:'جمع کل',shipNote:'هزینه ارسال و مالیات در مرحله تسویه حساب محاسبه می‌شود (نسخه نمایشی).',checkout:'تسویه حساب',cont:'ادامه خرید',rm:'حذف',flv:'طعم',qty:'تعداد',viewCart:'مشاهده سبد',favAdd:'به علاقه‌مندی‌ها اضافه شد',favRm:'از علاقه‌مندی‌ها حذف شد',view:'مشاهده محصول',sku:'کد محصول',stat:'وضعیت',statV:'نمونه نمایشی',catL:'دسته‌بندی',note:'مشخصات نهایی پس از تأیید تأمین‌کننده اعلام می‌شود.',related:'محصولات مشابه',specs:'مشخصات',ckn:'نام و نام خانوادگی',ckp:'شماره تماس',cka:'آدرس',place:'ثبت سفارش نمایشی',err:'لطفاً همه فیلدها را درست پر کنید.',ordT:'سفارش نمایشی ثبت شد',ordP:'این یک نسخه نمایشی است؛ پرداخت انجام نشد و سفارشی ارسال نمی‌شود.',ordC:'کد پیگیری',close:'بستن',login:'ورود / ثبت‌نام',lid:'ایمیل یا شماره موبایل',lpw:'رمز عبور',enter:'ورود',hello:'سلام',out:'خروج از حساب',lnote:'نسخه نمایشی؛ اطلاعات فقط در مرورگر شما می‌ماند.',lin:'وارد شدید',lout:'از حساب خارج شدید',cmsg:'پیام شما',send:'ارسال پیام',sent:'پیام ثبت شد (نمایشی).',t1:'خرید و استفاده از محصولات این فروشگاه فقط برای افراد در سن قانونی محل اقامت مجاز است.',t2:'این نسخه نمایشی است؛ قیمت‌ها و مشخصات محصولات داده آزمایشی هستند و خرید واقعی انجام نمی‌شود.',t3:'مشخصات نهایی هر محصول پس از تأیید تأمین‌کننده اعلام می‌شود.',t4:'اطلاعات سبد خرید و علاقه‌مندی‌ها فقط در مرورگر شما ذخیره می‌شود.',t5:'این متن نمونه است و پیش از راه‌اندازی واقعی باید با متن حقوقی نهایی جایگزین شود.'});
Object.assign(D.en,{ttl:'Pod2Pod | Specialty store',cartT:'Shopping cart',favT:'Favorites',empC:'Your cart is empty.',empF:'You have not saved any products yet.',sub:'Total',shipNote:'Shipping and tax are calculated at checkout (demo).',checkout:'Checkout',cont:'Continue shopping',rm:'Remove',flv:'Flavor',qty:'Quantity',viewCart:'View cart',favAdd:'Saved to favorites',favRm:'Removed from favorites',view:'View product',sku:'SKU',stat:'Status',statV:'Demo sample',catL:'Category',note:'Final specifications will be announced after supplier confirmation.',related:'Related products',specs:'Details',ckn:'Full name',ckp:'Phone number',cka:'Address',place:'Place demo order',err:'Please fill in all fields correctly.',ordT:'Demo order placed',ordP:'This is a demo; no payment was taken and nothing will be shipped.',ordC:'Tracking code',close:'Close',login:'Sign in / Sign up',lid:'Email or mobile number',lpw:'Password',enter:'Sign in',hello:'Hello',out:'Sign out',lnote:'Demo; information stays in your browser only.',lin:'Signed in',lout:'Signed out',cmsg:'Your message',send:'Send message',sent:'Message recorded (demo).',t1:'Buying and using products from this store is only for people of legal age in their place of residence.',t2:'This is a demo version; prices and specs are test data and no real purchase is made.',t3:'Final specifications of each product are announced after supplier confirmation.',t4:'Cart and favorites are stored in your browser only.',t5:'This is sample text and must be replaced with final legal text before a real launch.'});

Object.assign(D.fa,{ttl:'Pod2Pod | فروشگاه تخصصی',cartT:'سبد خرید',favT:'علاقه‌مندی‌ها',empC:'سبد خرید شما خالی است.',empF:'هنوز محصولی را نشان نکرده‌اید.',sub:'جمع کل',shipNote:'هزینه ارسال و مالیات در مرحله تسویه حساب محاسبه می‌شود (نسخه نمایشی).',checkout:'تسویه حساب',cont:'ادامه خرید',rm:'حذف',flv:'طعم',qty:'تعداد',viewCart:'مشاهده سبد',favAdd:'به علاقه‌مندی‌ها اضافه شد',favRm:'از علاقه‌مندی‌ها حذف شد',view:'مشاهده محصول',sku:'کد محصول',stat:'وضعیت',statV:'نمونه نمایشی',catL:'دسته‌بندی',note:'مشخصات نهایی پس از تأیید تأمین‌کننده اعلام می‌شود.',related:'محصولات مشابه',specs:'مشخصات',ckn:'نام و نام خانوادگی',ckp:'شماره تماس',cka:'آدرس',place:'ثبت سفارش نمایشی',err:'لطفاً همه فیلدها را درست پر کنید.',ordT:'سفارش نمایشی ثبت شد',ordP:'این یک نسخه نمایشی است؛ پرداخت انجام نشد و سفارشی ارسال نمی‌شود.',ordC:'کد پیگیری',close:'بستن',login:'ورود / ثبت‌نام',lid:'ایمیل یا شماره موبایل',lpw:'رمز عبور',enter:'ورود',hello:'سلام',out:'خروج از حساب',lnote:'نسخه نمایشی؛ اطلاعات فقط در مرورگر شما می‌ماند.',lin:'وارد شدید',lout:'از حساب خارج شدید',cmsg:'پیام شما',send:'ارسال پیام',sent:'پیام ثبت شد (نمایشی).',t1:'خرید و استفاده از محصولات این فروشگاه فقط برای افراد در سن قانونی محل اقامت مجاز است.',t2:'این نسخه نمایشی است؛ قیمت‌ها و مشخصات محصولات داده آزمایشی هستند و خرید واقعی انجام نمی‌شود.',t3:'مشخصات نهایی هر محصول پس از تأیید تأمین‌کننده اعلام می‌شود.',t4:'اطلاعات سبد خرید و علاقه‌مندی‌ها فقط در مرورگر شما ذخیره می‌شود.',t5:'این متن نمونه است و پیش از راه‌اندازی واقعی باید با متن حقوقی نهایی جایگزین شود.',cfgWarn:'مشکل در products.json (در صورت نیاز، نسخه پشتیبان داخل سایت نمایش داده می‌شود):'});
Object.assign(D.en,{ttl:'Pod2Pod | Specialty store',cartT:'Shopping cart',favT:'Favorites',empC:'Your cart is empty.',empF:'You have not saved any products yet.',sub:'Total',shipNote:'Shipping and tax are calculated at checkout (demo).',checkout:'Checkout',cont:'Continue shopping',rm:'Remove',flv:'Flavor',qty:'Quantity',viewCart:'View cart',favAdd:'Saved to favorites',favRm:'Removed from favorites',view:'View product',sku:'SKU',stat:'Status',statV:'Demo sample',catL:'Category',note:'Final specifications will be announced after supplier confirmation.',related:'Related products',specs:'Details',ckn:'Full name',ckp:'Phone number',cka:'Address',place:'Place demo order',err:'Please fill in all fields correctly.',ordT:'Demo order placed',ordP:'This is a demo; no payment was taken and nothing will be shipped.',ordC:'Tracking code',close:'Close',login:'Sign in / Sign up',lid:'Email or mobile number',lpw:'Password',enter:'Sign in',hello:'Hello',out:'Sign out',lnote:'Demo; information stays in your browser only.',lin:'Signed in',lout:'Signed out',cmsg:'Your message',send:'Send message',sent:'Message recorded (demo).',t1:'Buying and using products from this store is only for people of legal age in their place of residence.',t2:'This is a demo version; prices and specs are test data and no real purchase is made.',t3:'Final specifications of each product are announced after supplier confirmation.',t4:'Cart and favorites are stored in your browser only.',t5:'This is sample text and must be replaced with final legal text before a real launch.',cfgWarn:'Problem in products.json (the built-in backup is used if needed):'});

// ---------- global helpers (also used by the 3D script) ----------
function hex2hsl(h){const n=parseInt(h.slice(1),16),r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let s=0,hh=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);hh=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;hh*=60;}return[hh,s,l];}
function hsl2hex(h,s,l){h=((h%360)+360)%360;const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))));};return '#'+[f(0),f(8),f(4)].map(x=>x.toString(16).padStart(2,'0')).join('');}
// one color is enough: the rest of a flavor's theme is derived (each part can be overridden with "theme")
window.p2pTheme=function(f){const t=f.theme||{},c=hex2hsl(f.color);
  return{a2:t.a2||hsl2hex(c[0]+16,c[1]*.9,c[2]*.42),bg:t.bg||hsl2hex(c[0],.55,.06),bg2:t.bg2||hsl2hex(c[0],.6,.17),hue:t.logoHue!=null?t.logoHue:Math.round(c[0]-195)};};
// image names: write just "logo.png" in products.json and upload it into the img/ folder
window.p2pImg=function(n){return !n?'':(/[\/:]/.test(n)?n:'img/'+n);};
window.p2pImgErr=function(el){const par=el.parentElement;
  if(par&&par.classList.contains('mt')){par.classList.remove('has');el.replaceWith(Object.assign(document.createElement('b'),{textContent:'P2P'}));}
  else{const t=document.createElement('div');t.className='tile';t.innerHTML='<b>P2P</b>';el.replaceWith(t);}};

window.__initSite=function(CFG){
const FLV=CFG.flavors,CATS=CFG.categories,P=CFG.products,IMG=CFG.images||{};
const FM={},CM={},PM={};FLV.forEach(f=>FM[f.id]=f);CATS.forEach(c=>CM[c.id]=c);P.forEach(p=>PM[p.id]=p);
const ls={g(k){try{return localStorage.getItem(k);}catch(e){return null;}},s(k,v){try{localStorage.setItem(k,v);}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dg=s=>s.replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));
let lang=ls.g('p2p_lang')==='en'?'en':'fa',curId=FLV[0].id,cart=[],favs=new Set(),user=ls.g('p2p_user')||'',curP='',pq=1,dmode=null,modalOn=false,lastF=null;
try{cart=JSON.parse(ls.g('p2p_cart')||'[]').filter(x=>PM[x.id]&&FM[x.f]&&x.q>0);}catch(e){}
try{JSON.parse(ls.g('p2p_fav')||'[]').forEach(id=>PM[id]&&favs.add(id));}catch(e){}
const nf=()=>lang=='fa'?'fa-IR':'en-US';
const money=n=>n.toLocaleString(nf())+' '+D[lang].cur;
const pn=p=>p[lang].name,pd=p=>p[lang].desc,cn=id=>CM[id][lang],fnm=id=>FM[id][lang];
const flavorFor=p=>p.flavors.includes(curId)?curId:p.flavors[0];
const imgOf=(p,fid)=>(p.flavorImages&&p.flavorImages[fid])||p.image||'';
const body=document.body,ov=$('#ov'),M=$('#modal'),MB=$('#mb'),DR=$('#drawer'),gate=$('#gate');
const save=()=>{ls.s('p2p_cart',JSON.stringify(cart));ls.s('p2p_fav',JSON.stringify([...favs]));};
function toast(m,act){const t=$('#toast');t.innerHTML=esc(m)+(act?' <button class="tb" data-open="cart">'+esc(act)+'</button>':'');t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),act?3400:2200);}

// ---------- pictures (product photo if provided, otherwise the P2P tile) ----------
function pic(p,fid,cls){const f=imgOf(p,fid);
  return f?`<img class="pimg ${cls||''}" src="${esc(p2pImg(f))}" alt="${esc(pn(p))}" loading="lazy" onerror="p2pImgErr(this)">`:`<div class="tile"><b>P2P</b></div>`;}
function mini(p,fid,extra){const f=imgOf(p,fid);
  return f?`<a class="mt has" href="#/p/${p.id}" data-close aria-label="${esc(pn(p))}"><img src="${esc(p2pImg(f))}" alt="" onerror="p2pImgErr(this)"></a>`:`<a class="mt" href="#/p/${p.id}" data-close aria-label="${esc(pn(p))}"><b>P2P</b></a>`;}

// ---------- dynamic UI built from products.json ----------
function renderFlavors(){$('#fl').innerHTML=FLV.map(f=>`<button style="--d:${f.color}" data-id="${f.id}" data-c="${f.color}" aria-pressed="${f.id===curId}"><span></span><i>${esc(f[lang])}</i></button>`).join('');}
function renderCats(){
  $('#cats').innerHTML=CATS.map(c=>`<button class="cat" data-cat="${c.id}"><span class="ic">${esc(c.icon||'◆')}</span><h3>${esc(c[lang])}</h3><p>${esc(c[lang+'Desc']||'')}</p></button>`).join('');
  const sel=$('#cat'),v=sel.value;sel.innerHTML=`<option value="all">${D[lang].o4}</option>`+CATS.map(c=>`<option value="${c.id}">${esc(c[lang])}</option>`).join('');
  sel.value=[...sel.options].some(o=>o.value==v)?v:'all';
  $('#st1').textContent=CATS.length.toLocaleString(nf(),{minimumIntegerDigits:2});$('#st2').textContent=P.length.toLocaleString(nf(),{minimumIntegerDigits:2});
}
function banner(){const l=CFG._issues||[],b=$('#cfgbar');if(!l.length){b.hidden=true;return;}
  b.hidden=false;b.innerHTML=`<div><b>${D[lang].cfgWarn}</b><ul dir="ltr">${l.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul></div><button class="ib" data-cfgx aria-label="Close">✕</button>`;}

// ---------- product cards / grid ----------
function card(p){
  const d=D[lang],f=favs.has(p.id),fid=flavorFor(p);
  return `<article class="card"><div class="thumb"><button class="fav${f?' on':''}" data-f="${p.id}" aria-label="${d.favT}" aria-pressed="${f}">${f?'♥':'♡'}</button><a class="tl" href="#/p/${p.id}" aria-label="${esc(pn(p))}">${pic(p,fid)}</a></div><div class="body"><small>${esc(cn(p.cat))}</small><h3><a href="#/p/${p.id}">${esc(pn(p))}</a></h3><p>${esc(pd(p))}</p><div class="price">${money(p.price)}</div><div class="row"><button class="add" data-a="${p.id}">${d.add}</button><button class="q" data-p="${p.id}" aria-label="${d.view}">⌕</button></div></div></article>`;
}
function render(){
  const d=D[lang],q=$('#q').value.trim().toLowerCase(),c=$('#cat').value,s=$('#sort').value;
  let l=P.filter(p=>(c=='all'||p.cat==c)&&(!q||(pn(p)+pd(p)).toLowerCase().includes(q)));
  if(s=='asc')l.sort((a,b)=>a.price-b.price);if(s=='desc')l.sort((a,b)=>b.price-a.price);
  $('#cnt').textContent=l.length.toLocaleString(nf())+d.n;
  $('#grid').innerHTML=l.length?l.map(card).join(''):`<div class="empty">${d.none}</div>`;
}
function badges(){
  const n=cart.reduce((a,l)=>a+l.q,0),cn_=$('#cn');
  cn_.textContent=n.toLocaleString(nf());cn_.classList.remove('pop');void cn_.offsetWidth;cn_.classList.add('pop');
  $('#fc').textContent=favs.size.toLocaleString(nf());$('#fc').hidden=!favs.size;
  $('#userb').classList.toggle('on',!!user);
}

// ---------- cart / favorites ----------
function addCart(id,fid,q){
  const l=cart.find(x=>x.id==id&&x.f==fid);
  if(l)l.q=Math.min(10,l.q+q);else cart.push({id:id,f:fid,q:Math.min(10,q)});
  save();badges();if(dmode=='cart')renderCart();
  toast(pn(PM[id])+' — '+D[lang].added,D[lang].viewCart);
}
function toggleFav(id){
  favs.has(id)?favs.delete(id):favs.add(id);save();badges();render();
  if(!$('#pv').hidden)renderProduct();if(dmode=='fav')renderFav();
  toast(favs.has(id)?D[lang].favAdd:D[lang].favRm);
}
function renderCart(){
  const d=D[lang];$('#dt').textContent=d.cartT;
  if(!cart.length){$('#dl').innerHTML=`<div class="emp"><p>${d.empC}</p><button class="btn p" data-close data-go="products">${d.b1}</button></div>`;$('#df').innerHTML='';return;}
  let tot=0;
  $('#dl').innerHTML=cart.map((l,i)=>{const p=PM[l.id],f=FM[l.f];tot+=p.price*l.q;
    return `<div class="li" style="--accent:${f.color}">${mini(p,l.f)}<div><a class="ln" href="#/p/${p.id}" data-close>${esc(pn(p))}</a><div class="lm"><i style="background:${f.color}"></i>${esc(f[lang])}</div><div class="lm">${money(p.price)}</div><div class="st"><button data-inc="${i}" data-by="-1" aria-label="−">−</button><span>${l.q.toLocaleString(nf())}</span><button data-inc="${i}" data-by="1" aria-label="+">+</button></div></div><div class="lr"><button class="x" data-rm="${i}" aria-label="${d.rm}">✕</button><b>${money(p.price*l.q)}</b></div></div>`;}).join('');
  $('#df').innerHTML=`<div class="tot"><span>${d.sub}</span><b>${money(tot)}</b></div><p class="note">${d.shipNote}</p><button class="btn p w" data-checkout>${d.checkout}</button><button class="btn w" data-close>${d.cont}</button>`;
}
function renderFav(){
  const d=D[lang];$('#dt').textContent=d.favT;$('#df').innerHTML='';
  if(!favs.size){$('#dl').innerHTML=`<div class="emp"><p>${d.empF}</p><button class="btn p" data-close data-go="products">${d.b1}</button></div>`;return;}
  $('#dl').innerHTML=[...favs].map(id=>{const p=PM[id];
    return `<div class="li">${mini(p,flavorFor(p))}<div><a class="ln" href="#/p/${p.id}" data-close>${esc(pn(p))}</a><div class="lm">${esc(cn(p.cat))}</div><div class="lm">${money(p.price)}</div><button class="btn sm" data-a="${p.id}">${d.add}</button></div><div class="lr"><button class="x" data-f="${p.id}" aria-label="${d.rm}">✕</button></div></div>`;}).join('');
}

// ---------- drawer / modal plumbing ----------
function sync(){ov.classList.toggle('on',!!dmode||modalOn);if(dmode||modalOn)body.classList.add('lock');else if(gate.hidden)body.classList.remove('lock');}
function focusIn(el){setTimeout(()=>{const f=el.querySelector('input,textarea,button,a[href]');f&&f.focus();},60);}
function openDrawer(m){if(!dmode&&!modalOn)lastF=document.activeElement;closeModal(true);dmode=m;m=='cart'?renderCart():renderFav();DR.classList.add('on');sync();focusIn(DR);}
function closeDrawer(){dmode=null;DR.classList.remove('on');sync();}
function openModal(h){if(!dmode&&!modalOn)lastF=document.activeElement;closeDrawer();MB.innerHTML=h;modalOn=true;M.classList.add('on');sync();focusIn(MB);}
function closeModal(quiet){modalOn=false;M.classList.remove('on');if(!quiet)sync();}
function closeAll(){closeDrawer();closeModal();$('nav').classList.remove('open');$('#menub').setAttribute('aria-expanded','false');if(lastF&&lastF.focus){try{lastF.focus();}catch(e){}}}
const mh=t=>`<div class="mh"><h3>${t}</h3><button class="ib" data-close aria-label="${D[lang].close}">✕</button></div>`;
function loginHTML(){const d=D[lang];
  if(user)return mh(d.login)+`<p class="lead2">${d.hello} <b>${esc(user)}</b></p><p class="note">${d.lnote}</p><button class="btn w" data-logout>${d.out}</button>`;
  return mh(d.login)+`<form id="lgf" novalidate><label class="fld"><span>${d.lid}</span><input name="i" autocomplete="username"></label><label class="fld"><span>${d.lpw}</span><input name="p" type="password" autocomplete="current-password"></label><p class="err" id="er"></p><button class="btn p w" type="submit">${d.enter}</button><p class="note">${d.lnote}</p></form>`;}
function contactHTML(){const d=D[lang];
  return mh(d.ab)+`<form id="ctf" novalidate><label class="fld"><span>${d.ckn}</span><input name="n" autocomplete="name"></label><label class="fld"><span>${d.cmsg}</span><textarea name="m" rows="4"></textarea></label><p class="err" id="er"></p><button class="btn p w" type="submit">${d.send}</button></form>`;}
function termsHTML(){const d=D[lang];
  return mh(d.f6)+`<ul class="terms"><li>${d.t1}</li><li>${d.t2}</li><li>${d.t3}</li><li>${d.t4}</li><li>${d.t5}</li></ul>`;}
function checkoutHTML(){const d=D[lang];let tot=0;
  const rows=cart.map(l=>{const p=PM[l.id];tot+=p.price*l.q;return `<div class="sr"><span>${esc(pn(p))} (${esc(fnm(l.f))}) × ${l.q.toLocaleString(nf())}</span><span>${money(p.price*l.q)}</span></div>`;}).join('');
  return mh(d.checkout)+`<div class="sum">${rows}<div class="sr tot"><span>${d.sub}</span><b>${money(tot)}</b></div></div><form id="ckf" novalidate><label class="fld"><span>${d.ckn}</span><input name="n" autocomplete="name"></label><label class="fld"><span>${d.ckp}</span><input name="p" inputmode="tel" autocomplete="tel"></label><label class="fld"><span>${d.cka}</span><textarea name="a" rows="3" autocomplete="street-address"></textarea></label><p class="err" id="er"></p><button class="btn p w" type="submit">${d.place}</button><p class="note">${d.shipNote}</p></form>`;}
function openPanel(k){
  if(k=='cart'||k=='fav')return openDrawer(k);
  openModal(k=='login'?loginHTML():k=='contact'?contactHTML():termsHTML());
}

// ---------- product page ----------
function renderProduct(){
  const p=PM[curP];if(!p)return;const d=D[lang],f=favs.has(p.id),c=cn(p.cat);
  const rel=P.filter(x=>x.id!==p.id).sort((a,b)=>(b.cat===p.cat)-(a.cat===p.cat)).slice(0,4);
  $('#pv').innerHTML=`<div class="pv"><nav class="crumb" aria-label="breadcrumb"><a href="#home">${d.n1}</a> / <a href="#products" data-cat="${p.cat}">${esc(c)}</a> / <b>${esc(pn(p))}</b></nav>
  <div class="pvg"><div class="pvs"><button class="fav${f?' on':''}" data-f="${p.id}" aria-label="${d.favT}" aria-pressed="${f}">${f?'♥':'♡'}</button>${pic(p,curId,'big')}</div>
  <div class="pvi"><small class="cl">${esc(c)}</small><h1>${esc(pn(p))}</h1><div class="price big">${money(p.price)}</div><p class="pd">${esc(pd(p))}</p>
  <div class="lab">${d.flv}: <b>${esc(fnm(curId))}</b></div><div class="chips">${p.flavors.map(id=>`<button class="chip" style="--d:${FM[id].color}" data-fl="${id}" aria-pressed="${id==curId}"><span></span>${esc(fnm(id))}</button>`).join('')}</div>
  <div class="lab">${d.qty}</div><div class="buy"><div class="st big"><button data-pq="-1" aria-label="−">−</button><span id="pqv">${pq.toLocaleString(nf())}</span><button data-pq="1" aria-label="+">+</button></div><button class="add" data-a="${p.id}" data-pv>${d.add}</button></div>
  <div class="spec"><div><span>${d.catL}</span><b>${esc(c)}</b></div><div><span>${d.sku}</span><b>P2P-${esc(p.id)}</b></div><div><span>${d.flv}</span><b>${esc(fnm(curId))}</b></div><div><span>${d.stat}</span><b>${d.statV}</b></div></div><p class="note">${d.note}</p></div></div>
  <h2 class="rh">${d.related}</h2><div class="grid">${rel.map(card).join('')}</div></div>`;
  document.title=pn(p)+' | Pod2Pod';
}
function route(){
  const m=location.hash.match(/^#\/p\/([A-Za-z0-9_-]+)$/),pv=$('#pv'),home=$('#home');
  if(m&&PM[m[1]]){
    curP=m[1];pq=1;home.hidden=true;pv.hidden=false;
    const p=PM[curP];if(!p.flavors.includes(curId)&&window.setFlavor)window.setFlavor(p.flavors[0]);
    renderProduct();window.scrollTo({top:0,behavior:'instant'});
  }else{
    const was=!pv.hidden;pv.hidden=true;home.hidden=false;document.title=D[lang].ttl;
    if(was||m){const id=location.hash.slice(1);requestAnimationFrame(()=>{const el=id&&!m&&document.getElementById(id);el?el.scrollIntoView():window.scrollTo({top:0,behavior:'instant'});});}
  }
}
addEventListener('hashchange',()=>{closeAll();route();});

// ---------- language / theme ----------
function setLang(l){
  lang=l;ls.s('p2p_lang',l);const d=D[l],h=document.documentElement;h.lang=l;h.dir=l=='fa'?'rtl':'ltr';
  $$('[data-t]').forEach(e=>e.textContent=d[e.dataset.t]);
  $('#q').placeholder=d.search;$('#langb').textContent=l=='fa'?'EN':'FA';
  renderFlavors();renderCats();banner();
  const on=$('#fl [aria-pressed=true] i');if(on)$('#fn').textContent=on.textContent;
  document.title=$('#pv').hidden?d.ttl:document.title;
  badges();render();if(!$('#pv').hidden)renderProduct();
  if(dmode)(dmode=='cart'?renderCart:renderFav)();
}
$('#langb').onclick=()=>setLang(lang=='fa'?'en':'fa');
$('#themeb').onclick=()=>{const h=document.documentElement;h.dataset.theme=h.dataset.theme=='light'?'':'light';ls.s('p2p_theme',h.dataset.theme||'dark');};
if(ls.g('p2p_theme')==='light')document.documentElement.dataset.theme='light';
['q','sort','cat'].forEach(i=>$('#'+i).addEventListener('input',render));

// fallback for flavor switching when WebGL / the 3D script is unavailable
window.__fallbackFlavor=function(){
  window.setFlavor=function(id){const f=FM[id];if(!f)return;const t=window.p2pTheme(f),r=document.documentElement.style;
    r.setProperty('--accent',f.color);r.setProperty('--acc2',t.a2);r.setProperty('--fbg',t.bg);r.setProperty('--fbg2',t.bg2);
    $$('#fl button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.id===id));
    const b=$('#fl [aria-pressed=true] i');if(b)$('#fn').textContent=b.textContent;
    document.dispatchEvent(new CustomEvent('p2p:flavor',{detail:id}));};
  $('#fl').addEventListener('click',e=>{const b=e.target.closest('button');if(b)window.setFlavor(b.dataset.id);});
  window.setFlavor(curId);
};
document.addEventListener('p2p:flavor',e=>{curId=e.detail;render();if(!$('#pv').hidden)renderProduct();});

// ---------- one delegated click handler ----------
document.addEventListener('click',e=>{
  const t=e.target,c=s=>t.closest(s);let x;
  if(x=c('[data-open]')){e.preventDefault();openPanel(x.dataset.open);return;}
  if(x=c('[data-cfgx]')){$('#cfgbar').hidden=true;return;}
  if(x=c('[data-logout]')){user='';ls.s('p2p_user','');badges();closeAll();toast(D[lang].lout);return;}
  if(x=c('[data-checkout]')){if(cart.length)openModal(checkoutHTML());return;}
  if(x=c('[data-a]')){const p=PM[x.dataset.a];addCart(p.id,flavorFor(p),x.hasAttribute('data-pv')?pq:1);return;}
  if(x=c('[data-f]')){toggleFav(x.dataset.f);return;}
  if(x=c('[data-p]')){location.hash='#/p/'+x.dataset.p;return;}
  if(x=c('[data-inc]')){const i=+x.dataset.inc,l=cart[i];if(l){l.q=Math.min(10,l.q+ +x.dataset.by);if(l.q<1)cart.splice(i,1);save();badges();renderCart();}return;}
  if(x=c('[data-rm]')){cart.splice(+x.dataset.rm,1);save();badges();renderCart();return;}
  if(x=c('[data-pq]')){pq=Math.max(1,Math.min(10,pq+ +x.dataset.pq));$('#pqv').textContent=pq.toLocaleString(nf());return;}
  if(x=c('[data-fl]')){window.setFlavor&&window.setFlavor(x.dataset.fl);return;}
  if(x=c('[data-cat]')){e.preventDefault();$('#cat').value=x.dataset.cat;render();if(location.hash!=='#products')location.hash='#products';else $('#products').scrollIntoView();return;}
  if(x=c('[data-close]')){const go=x.dataset.go;closeAll();if(go){e.preventDefault();location.hash='#'+go;}return;}
  if(t===ov||t===M){closeAll();return;}
  if(x=c('#menub')){const n=$('nav'),o=n.classList.toggle('open');x.setAttribute('aria-expanded',o);return;}
  if(c('nav a'))$('nav').classList.remove('open');
  if(c('#top')){window.scrollTo({top:0,behavior:'smooth'});}
});

// ---------- forms ----------
document.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target,d=D[lang],v=n=>(f.elements[n]?f.elements[n].value:'').trim(),er=$('#er');
  const bad=()=>{if(er)er.textContent=d.err;};
  if(f.id=='ckf'){
    if(v('n').length<3||!/^[\d+\s-]{10,}$/.test(dg(v('p')))||v('a').length<8)return bad();
    const code='P2P-'+Math.random().toString(36).slice(2,8).toUpperCase();
    cart=[];save();badges();
    openModal(mh(d.ordT)+`<p class="lead2">${d.ordC}: <b dir="ltr">${code}</b></p><p class="note">${d.ordP}</p><button class="btn p w" data-close>${d.close}</button>`);
  }else if(f.id=='lgf'){
    if(v('i').length<3||v('p').length<4)return bad();
    user=v('i');ls.s('p2p_user',user);badges();closeAll();toast(d.lin);
  }else if(f.id=='ctf'){
    if(v('n').length<2||v('m').length<5)return bad();
    closeAll();toast(d.sent);
  }
});

// ---------- age gate ----------
function openSite(){gate.hidden=true;sync();}
try{if(sessionStorage.getItem('p2p_age')==='1')gate.hidden=true;}catch(e){}
if(gate.hidden)body.classList.remove('lock');
$('#ok').onclick=()=>{try{sessionStorage.setItem('p2p_age','1');}catch(e){}openSite();};
$('#no').onclick=()=>{location.href='https://www.google.com';};
if(!gate.hidden)$('#ok').focus();

// ---------- keyboard, scroll helpers ----------
document.addEventListener('keydown',e=>{
  const open=dmode||modalOn;
  if(e.key=='Escape'&&open){closeAll();return;}
  if(e.key=='Tab'&&open){
    const box=modalOn?MB:DR,f=[...box.querySelectorAll('button,a[href],input,textarea,select')].filter(z=>!z.disabled&&z.offsetParent!==null);
    if(!f.length)return;const a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}
    else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}
  }
});
addEventListener('scroll',()=>$('#top').classList.toggle('on',scrollY>700),{passive:true});
if('IntersectionObserver' in window){
  new IntersectionObserver(e=>{window.__off=!e[0].isIntersecting;}).observe($('#stage'));
  const secs=[['home',$('.hero')],['categories',$('#categories')],['products',$('#products')],['about',$('#about')]];
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const id=secs.find(s=>s[1]===en.target)[0];$$('header nav a').forEach(a=>a.classList.toggle('act',a.getAttribute('href')=='#'+id));}),{rootMargin:'-40% 0px -55% 0px'});
  secs.forEach(s=>s[1]&&io.observe(s[1]));
}
document.addEventListener('visibilitychange',()=>{window.__off=document.hidden;});

// ---------- small icon slot: header / gate / footer / favicon ----------
if(IMG.icon){const im=new Image();im.onload=()=>{
  $$('.logo i').forEach(i=>{i.classList.add('img');i.innerHTML='<img src="'+esc(p2pImg(IMG.icon))+'" alt="">';});
  const fv=$('link[rel=icon]');if(fv)fv.href=p2pImg(IMG.icon);};im.src=p2pImg(IMG.icon);}

setLang(lang);route();
window.__routeNow=route;
};
})();

(function(){
const HEX=/^#[0-9a-f]{6}$/i,ID=/^[A-Za-z0-9_-]+$/;
function check(c){
  const errs=[],warns=[],seen={};c=c&&typeof c==='object'?c:{};
  const flavors=(Array.isArray(c.flavors)?c.flavors:[]).filter((f,i)=>{
    if(!f||!ID.test(f.id||'')||!HEX.test(f.color||'')){warns.push('flavors #'+(i+1)+' skipped: needs an "id" (letters/digits) and a 6-digit "color" like #22b8ff');return false;}
    if(seen['f'+f.id]){warns.push('flavor id "'+f.id+'" is duplicated; the later one was skipped');return false;}seen['f'+f.id]=1;return true;
  }).map(f=>Object.assign({},f,{fa:f.fa||f.en||f.id,en:f.en||f.fa||f.id}));
  const cats=(Array.isArray(c.categories)?c.categories:[]).filter((x,i)=>{
    if(!x||!ID.test(x.id||'')){warns.push('categories #'+(i+1)+' skipped: needs an "id"');return false;}
    if(seen['c'+x.id]){warns.push('category id "'+x.id+'" is duplicated; the later one was skipped');return false;}seen['c'+x.id]=1;return true;
  }).map(x=>Object.assign({faDesc:'',enDesc:''},x,{fa:x.fa||x.en||x.id,en:x.en||x.fa||x.id}));
  const fids=flavors.map(f=>f.id),cids=cats.map(x=>x.id);
  const products=(Array.isArray(c.products)?c.products:[]).filter((p,i)=>{
    if(!p||!ID.test(p.id||'')){warns.push('products #'+(i+1)+' skipped: missing or invalid "id"');return false;}
    if(seen['p'+p.id]){warns.push('product id "'+p.id+'" is duplicated; the later one was skipped');return false;}
    if(cids.indexOf(p.cat)<0){warns.push('product "'+p.id+'" skipped: unknown category "'+p.cat+'"');return false;}
    if(typeof p.price!=='number'||!(p.price>=0)){warns.push('product "'+p.id+'" skipped: "price" must be a number like 890000');return false;}
    if(!((p.fa&&p.fa.name)||(p.en&&p.en.name))){warns.push('product "'+p.id+'" skipped: needs fa.name or en.name');return false;}
    seen['p'+p.id]=1;return true;
  }).map(p=>{
    const a=p.fa||{},b=p.en||{};
    let fl=(Array.isArray(p.flavors)?p.flavors:[]).filter(id=>{if(fids.indexOf(id)>=0)return true;warns.push('product "'+p.id+'": unknown flavor "'+id+'" ignored');return false;});
    if(!fl.length)fl=fids.slice();
    return Object.assign({},p,{flavors:fl,fa:{name:a.name||b.name,desc:a.desc||b.desc||''},en:{name:b.name||a.name,desc:b.desc||a.desc||''}});
  });
  if(!flavors.length)errs.push('no valid flavors found');
  if(!cats.length)errs.push('no valid categories found');
  if(!products.length)errs.push('no valid products found');
  return{errs:errs,warns:warns,cfg:{flavors:flavors,categories:cats,products:products,images:c.images&&typeof c.images==='object'?c.images:{}}};
}
async function load(){
  const issues=[];let c=null;
  try{
    const r=await fetch('products.json',{cache:'no-cache'});
    if(r.ok){const txt=await r.text();try{c=JSON.parse(txt);}catch(e){issues.push('products.json has a syntax error: '+e.message);}}
  }catch(e){}
  let v=c?check(c):null;
  if(v&&!v.errs.length){v.warns.forEach(w=>issues.push(w));}
  else{if(v)v.errs.forEach(w=>issues.push(w));if(c||issues.length)issues.push('Showing the built-in backup copy instead.');v=check(JSON.parse(document.getElementById('cfg').textContent));}
  v.cfg._issues=issues;return v.cfg;
}
load().then(function(cfg){
  window.__initSite(cfg);
  try{window.__initHero(cfg);}catch(e){console.error(e);}
  if(!window.setFlavor)window.__fallbackFlavor();
  window.__routeNow();
});
})();
