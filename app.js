'use strict';
const $=s=>document.querySelector(s), each=(s,f)=>document.querySelectorAll(s).forEach(f);
const {version,apkUrl,sha256,releasesPage}=KAMPIVA_RELEASE;
each('.version',e=>e.textContent=version);
each('.apk',e=>{e.href=apkUrl;e.addEventListener('click',()=>{
 if(/Android/i.test(navigator.userAgent)) $('#guide').showModal();
})});
each('.scan',e=>e.onclick=()=>$('#phone').showModal());
$('.help').onclick=()=>$('#guide').showModal();
$('#guide a').onclick=()=>$('#guide').close();
each('dialog',d=>d.addEventListener('click',e=>{
if(e.target===d && (e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right||e.clientY<d.getBoundingClientRect().top||e.clientY>d.getBoundingClientRect().bottom)) d.close()}));
function menu(open){$('#menu').setAttribute('aria-expanded',String(open));$('#nav').classList.toggle('open',open)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
$('header').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
$('#releases').href=releasesPage;
$('#hash').textContent=sha256;
$('#copy').onclick=async()=>{
 try {await navigator.clipboard.writeText(sha256);$('#copy').textContent='Kopyalandı ✓'}
 catch {getSelection().selectAllChildren($('#hash'));$('#copy').textContent='Seçildi · Elle kopyala'}
 setTimeout(()=>$('#copy').textContent='Özeti kopyala',2500);
};
const drop=$('#drop'),out=$('#result');
let job=0;
async function check(file){
 if(!file)return;
 const id=++job;
 out.className='';
 if(!/\.apk$/i.test(file.name)||file.size>200*1024*1024){out.textContent='200 MB veya daha küçük bir .apk dosyası seç.';return}
 if(!window.crypto?.subtle){out.textContent='Doğrulama için sayfayı HTTPS üzerinden aç.';return}
 out.textContent='SHA-256 hesaplanıyor…';
 try{
 const bytes=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
 if(id!==job)return;
 const value=Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
 const ok=value===sha256.toLowerCase();
 out.className=ok?'ok':'bad';
 out.textContent=ok?'✓ SHA-256 eşleşti. Dosya Kampiva '+version+' ile aynı.':'SHA-256 eşleşmedi. Bu dosyayı kurma. GitHub üzerinden doğru sürümü indir.';
 }catch{if(id===job)out.textContent='Dosya okunamadı. Tekrar seç.'}
}
$('#file').onchange=e=>{check(e.target.files[0]);e.target.value=''};
drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')};
drop.ondragleave=()=>drop.classList.remove('over');
drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');check(e.dataTransfer.files[0])};
$('.waves').innerHTML=Array.from({length:54},(_,i)=>'<path d="M-20 '+(185+i*7)+' C260 '+(275+i*2)+' 310 '+(810-i*3)+' 755 '+(640+i*4)+' S1200 '+(305+i*7)+' 1460 '+(245+i*3)+'"/>').join('');
const topics=[
 ['bugun','Bugün ve sınav takvimi','Sıradaki dersin saatini, sınıfını ve günün planını gör. Yaklaşan vizelere ve finallere sınav takviminden ulaş.'],
 ['program','Haftalık program','OBS’deki derslerini bir kez gir. Ders çakışmalarını ve iki ders arasındaki boşlukları haftalık programında gör.'],
 ['devam','Devamsızlık takibi','Her dersin devam oranını ayrı belirle. Kalan hakkını saat cinsinden gör, bir sonraki oturuma katılmazsan nasıl değişeceğini kontrol et.'],
 ['dersler','Dersler ve notlar','Dönem ortalamanı ve tahmini AGNO’nu takip et. Hangi dersteki not artışının ortalamana daha fazla katkı sağlayacağını gör.'],
 ['agno','AGNO simülatörü','Harf notlarını değiştirerek farklı senaryoları dene. Kayıtlı notların olduğu gibi kalır.'],
 ['odak','Bilgi kartları ve OLED odak modu','Bilgi kartlarıyla tekrar yap. Çalışacağın dersi ve süreyi seç, OLED moduyla sayaca odaklan.']
];
const gallery=$('#gallery');
let current=0;
function slide(index){
 current=(index+topics.length)%topics.length;
 const [key,name]=topics[current];
 $('#slideName').textContent=name;
 $('#full').src='assets/'+key+'.webp';
 $('#full').alt='Kampiva · '+name;
 $('#position').textContent=(current+1)+' / '+topics.length;
}
$('#prev').onclick=()=>slide(current-1);
$('#next').onclick=()=>slide(current+1);
gallery.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft')slide(current-1);
 if(e.key==='ArrowRight')slide(current+1);
});
function render(el,key){
 const index=topics.findIndex(t=>t[0]===key);
 el.className='device';
 el.setAttribute('aria-label',topics[index][1]+' ekranını büyüt');
 el.innerHTML='<span class="glass"><img alt="" src="assets/'+key+'.webp" width="975" height="2110"></span>';
 el.onclick=()=>{slide(index);gallery.showModal()};
}
$('#enlarge').onclick=()=>$('#preview').click();
each('[data-screen]',el=>render(el,el.dataset.screen));
topics.forEach(([key,name,desc],i)=>{
 const block=document.createElement('div');
 block.innerHTML='<button aria-expanded="false" aria-controls="topic'+i+'">'+name+'</button><p hidden id="topic'+i+'">'+desc+'</p>';
 $('#list').append(block);
 block.firstChild.onclick=()=>{
 each('#list button',b=>{b.setAttribute('aria-expanded',String(b===block.firstChild));b.nextSibling.hidden=b!==block.firstChild});
 render($('#preview'),key);
 };
});
$('#list button').click();
