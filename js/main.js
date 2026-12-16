const PHONE="905367337056";
const COLORS=[{id:"black",hex:"#16110f"},{id:"brown",hex:"#4a2f26"},{id:"camel",hex:"#b08d5b"}];
const VIDEOS=[{n:1,k:"lookbook"},{n:2,k:"lookbook"},{n:3,k:"lookbook"},{n:4,k:"showroom"},{n:5,k:"showroom"},{n:6,k:"showroom"},{n:7,k:"showroom"}];
const T={
ru:{title:"Chiffon Line — женская одежда оптом от производителя",nav1:"Модели",nav2:"Видео",nav3:"Почему мы",nav4:"Как заказать",nav5:"Контакты",navcta:"Связаться",
eyebrow:"Chiffon Line · Турция",h1:"Женская одежда <em>оптом</em><br>напрямую от производителя",
lead:"Изящные модели с кристаллами, качественный трикотаж и воздушные платья. Оптовые заказы отправляем по всему миру.",
cta1:"Написать в WhatsApp",cta2:"Смотреть модели",chip1:"Прямой поставщик",chip2:"Опт от производителя",chip3:"Доставка по всему миру",
seal:"Опт от производителя · Доставка по всему миру · ",
m:["Chiffon Line","Опт от производителя","Прямой поставщик","Доставка по всему миру"],
c_eye:"Хит коллекции",c_h:"Комплект с кристаллами",c_p:"Трикотажный жакет с отделкой из кристаллов и свободные брюки прямого кроя. Три благородных цвета.",c_col:"Цвет",c_cta:"Запросить оптовую цену",c_fine:"Условия опта и наличие уточняйте у менеджера.",
colors:{black:"Чёрный",brown:"Шоколад",camel:"Кэмел"},
v_eye:"Lookbook и шоурум",v_h:"Живые кадры из нашей коллекции",v_p:"Нажмите на видео, чтобы посмотреть со звуком.",vk:{lookbook:"Lookbook",showroom:"Шоурум"},
w_eye:"Почему Chiffon Line",w_h:"Сотрудничество без посредников",
f1h:"Напрямую от производителя",f1:"Работаем без посредников: вы покупаете у самого производителя.",
f2h:"Только опт",f2:"Оптовые продажи для магазинов, бутиков и онлайн-продавцов.",
f3h:"Доставка по всему миру",f3:"Отправляем заказы в Россию, Казахстан и другие страны.",
f4h:"Новинки в Telegram",f4:"Новые модели и актуальные позиции публикуем в нашем канале.",
d_eye:"Как заказать",d_h:"Три простых шага",s1:"Выберите модели в Telegram или Instagram",s2:"Напишите нам и уточните условия опта",s3:"Согласуем заказ и отправим его по вашему адресу",
k_h:"Давайте работать вместе",k_p:"Напишите нам — расскажем об условиях опта и доставке.",foot:"Женская одежда оптом · Доставка по всему миру",
wa:"Здравствуйте! Меня интересует оптовый заказ.",wac:"Здравствуйте! Интересует комплект с кристаллами, цвет: "},
kz:{title:"Chiffon Line — әйелдер киімі көтерме, өндірушіден тікелей",nav1:"Үлгілер",nav2:"Бейне",nav3:"Неге біз",nav4:"Қалай тапсырыс беру",nav5:"Байланыс",navcta:"Байланысу",
eyebrow:"Chiffon Line · Түркия",h1:"Әйелдер киімі <em>көтерме</em><br>өндірушіден тікелей",
lead:"Кристалмен әшекейленген нәзік үлгілер, сапалы трикотаж және жеңіл көйлектер. Көтерме тапсырыстарды бүкіл әлемге жөнелтеміз.",
cta1:"WhatsApp-қа жазу",cta2:"Үлгілерді қарау",chip1:"Тікелей жеткізуші",chip2:"Өндірушіден көтерме",chip3:"Бүкіл әлемге жеткізу",
seal:"Өндірушіден көтерме · Бүкіл әлемге жеткізу · ",
m:["Chiffon Line","Өндірушіден көтерме","Тікелей жеткізуші","Бүкіл әлемге жеткізу"],
c_eye:"Топтаманың хиті",c_h:"Кристалды костюм",c_p:"Кристалдармен безендірілген трикотаж жакет және еркін қиылған шалбар. Үш талғампаз түс.",c_col:"Түсі",c_cta:"Көтерме бағасын сұрау",c_fine:"Көтерме шарттары мен қолда бары туралы менеджерден сұраңыз.",
colors:{black:"Қара",brown:"Шоколад түсті",camel:"Кэмел"},
v_eye:"Lookbook және шоурум",v_h:"Топтамамыздан тірі көріністер",v_p:"Дыбыспен көру үшін бейнені басыңыз.",vk:{lookbook:"Lookbook",showroom:"Шоурум"},
w_eye:"Неге Chiffon Line",w_h:"Делдалсыз ынтымақтастық",
f1h:"Өндірушіден тікелей",f1:"Делдалсыз жұмыс істейміз: тауарды өндірушінің өзінен аласыз.",
f2h:"Тек көтерме",f2:"Дүкендерге, бутиктерге және онлайн сатушыларға арналған көтерме сатылым.",
f3h:"Бүкіл әлемге жеткізу",f3:"Тапсырыстарды Ресейге, Қазақстанға және басқа елдерге жөнелтеміз.",
f4h:"Жаңалықтар Telegram-да",f4:"Жаңа үлгілер мен өзекті позицияларды арнамызда жариялаймыз.",
d_eye:"Қалай тапсырыс беру",d_h:"Үш қарапайым қадам",s1:"Telegram немесе Instagram-нан үлгілерді таңдаңыз",s2:"Бізге жазып, көтерме шарттарын нақтылаңыз",s3:"Тапсырысты келісіп, мекенжайыңызға жөнелтеміз",
k_h:"Бірге жұмыс істейік",k_p:"Бізге жазыңыз — көтерме шарттары мен жеткізу туралы айтып береміз.",foot:"Әйелдер киімі көтерме · Бүкіл әлемге жеткізу",
wa:"Сәлеметсіз бе! Мені көтерме тапсырыс қызықтырады.",wac:"Сәлеметсіз бе! Кристалды костюм қызықтырады, түсі: "},
tr:{title:"Chiffon Line — Üreticiden toptan kadın giyim",nav1:"Modeller",nav2:"Video",nav3:"Neden biz",nav4:"Nasıl sipariş",nav5:"İletişim",navcta:"İletişime geç",
eyebrow:"Chiffon Line · Türkiye",h1:"Kadın giyimde <em>toptan</em><br>doğrudan üreticiden",
lead:"Kristal detaylı zarif modeller, kaliteli triko ve akışkan elbiseler. Toptan siparişleri dünyanın her yerine gönderiyoruz.",
cta1:"WhatsApp'tan yazın",cta2:"Modelleri inceleyin",chip1:"Doğrudan tedarikçi",chip2:"Üreticiden toptan",chip3:"Dünya geneli gönderim",
seal:"Üreticiden toptan · Dünya geneli gönderim · ",
m:["Chiffon Line","Üreticiden toptan","Doğrudan tedarikçi","Dünya geneli gönderim"],
c_eye:"Koleksiyonun yıldızı",c_h:"Kristal işlemeli takım",c_p:"Kristal detaylı triko ceket ve rahat kesim pantolon. Üç zarif renk.",c_col:"Renk",c_cta:"Toptan fiyat isteyin",c_fine:"Toptan koşulları ve stok durumu için bizimle iletişime geçin.",
colors:{black:"Siyah",brown:"Çikolata",camel:"Camel"},
v_eye:"Lookbook ve showroom",v_h:"Koleksiyonumuzdan canlı kareler",v_p:"Sesli izlemek için videoya dokunun.",vk:{lookbook:"Lookbook",showroom:"Showroom"},
w_eye:"Neden Chiffon Line",w_h:"Aracısız iş birliği",
f1h:"Doğrudan üreticiden",f1:"Aracı yok: ürünü doğrudan üreticiden alırsınız.",
f2h:"Sadece toptan",f2:"Mağazalar, butikler ve online satıcılar için toptan satış.",
f3h:"Dünya geneli gönderim",f3:"Siparişleri Rusya, Kazakistan ve diğer ülkelere gönderiyoruz.",
f4h:"Yenilikler Telegram'da",f4:"Yeni modelleri ve güncel ürünleri kanalımızda paylaşıyoruz.",
d_eye:"Nasıl sipariş verilir",d_h:"Üç basit adım",s1:"Telegram veya Instagram'dan modelleri seçin",s2:"Bize yazın, toptan koşullarını öğrenin",s3:"Siparişi onaylayalım, adresinize gönderelim",
k_h:"Birlikte çalışalım",k_p:"Bize yazın; toptan koşulları ve gönderim hakkında bilgi verelim.",foot:"Toptan kadın giyim · Dünya geneli gönderim",
wa:"Merhaba! Toptan sipariş hakkında bilgi almak istiyorum.",wac:"Merhaba! Kristal işlemeli takımla ilgileniyorum, renk: "},
en:{title:"Chiffon Line — women's fashion wholesale, direct from the manufacturer",nav1:"Styles",nav2:"Video",nav3:"Why us",nav4:"How to order",nav5:"Contact",navcta:"Get in touch",
eyebrow:"Chiffon Line · Turkey",h1:"Women's fashion <em>wholesale</em><br>direct from the manufacturer",
lead:"Refined crystal-trimmed pieces, quality knitwear and flowing dresses. Wholesale orders shipped worldwide.",
cta1:"Message us on WhatsApp",cta2:"View the styles",chip1:"Direct supplier",chip2:"Wholesale from the manufacturer",chip3:"Worldwide delivery",
seal:"Wholesale from the manufacturer · Worldwide delivery · ",
m:["Chiffon Line","Wholesale from the manufacturer","Direct supplier","Worldwide delivery"],
c_eye:"Collection highlight",c_h:"The crystal-trimmed set",c_p:"A knit jacket with crystal braiding and relaxed wide-leg trousers. Three refined colours.",c_col:"Colour",c_cta:"Request wholesale prices",c_fine:"Ask our team about wholesale terms and availability.",
colors:{black:"Black",brown:"Chocolate",camel:"Camel"},
v_eye:"Lookbook & showroom",v_h:"Live moments from our collection",v_p:"Tap a video to watch with sound.",vk:{lookbook:"Lookbook",showroom:"Showroom"},
w_eye:"Why Chiffon Line",w_h:"Partnership without middlemen",
f1h:"Straight from the manufacturer",f1:"No middlemen: you buy from the maker itself.",
f2h:"Wholesale only",f2:"Wholesale sales for stores, boutiques and online sellers.",
f3h:"Worldwide delivery",f3:"We ship orders to Russia, Kazakhstan and other countries.",
f4h:"New arrivals on Telegram",f4:"We post new styles and current items in our channel.",
d_eye:"How to order",d_h:"Three simple steps",s1:"Choose styles on Telegram or Instagram",s2:"Message us and ask about wholesale terms",s3:"We confirm the order and ship it to your address",
k_h:"Let's work together",k_p:"Write to us — we'll tell you about wholesale terms and delivery.",foot:"Women's fashion wholesale · Worldwide delivery",
wa:"Hello! I'm interested in a wholesale order.",wac:"Hello! I'm interested in the crystal-trimmed set, colour: "}};
let L=localStorage.l&&T[localStorage.l]?localStorage.l:"ru",col="black";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const wa=t=>"https://wa.me/"+PHONE+"?text="+encodeURIComponent(t);
function render(){
 const t=T[L];document.documentElement.lang=L==="kz"?"kk":L;document.title=t.title;
 $$("[data-i]").forEach(e=>{if(t[e.dataset.i]!==undefined)e.innerHTML=t[e.dataset.i]});
 $$(".lang button").forEach(b=>b.classList.toggle("on",b.dataset.l===L));
 $$("[data-wa]").forEach(a=>a.href=wa(t.wa));
 $("#sealtxt").textContent=t.seal.repeat(2);
 const row=t.m.map(x=>`<span>${x}</span>`).join("");$("#mq").innerHTML=row.repeat(6);
 $("#sw").innerHTML=COLORS.map(c=>`<button class="${c.id===col?"on":""}" data-c="${c.id}" style="background:${c.hex}" aria-label="${t.colors[c.id]}"></button>`).join("");
 $("#thumbs").innerHTML=COLORS.map(c=>`<button class="${c.id===col?"on":""}" data-c="${c.id}" aria-label="${t.colors[c.id]}"><img src="media/photos/${c.id}.jpg" alt=""></button>`).join("");
 $$("#sw button,#thumbs button").forEach(b=>b.onclick=()=>{col=b.dataset.c;pick()});
 $("#rail").innerHTML=VIDEOS.map(v=>`<div class="vcard" data-n="${v.n}"><video src="media/video/v${v.n}.mp4" poster="media/posters/v${v.n}.jpg" muted loop playsinline preload="none"></video><span>${t.vk[v.k]}</span></div>`).join("");
 $$(".vcard").forEach(c=>{c.onclick=()=>openV(c.dataset.n);vio.observe(c)});
 pick();
}
function pick(){
 const t=T[L];$$("#stage img").forEach(i=>i.classList.toggle("on",i.dataset.c===col));
 $$("#sw button,#thumbs button").forEach(b=>b.classList.toggle("on",b.dataset.c===col));
 $("#cname").textContent=t.colors[col];$("#ccta").href=wa(t.wac+t.colors[col]);
}
const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target.querySelector("video");if(e.isIntersecting)v.play().catch(()=>{});else v.pause()}),{threshold:.5});
const modal=$("#modal"),mv=$("#mv");
function openV(n){mv.src="media/video/v"+n+".mp4";modal.classList.add("on");mv.play().catch(()=>{})}
function closeV(){modal.classList.remove("on");mv.pause();mv.removeAttribute("src")}
modal.onclick=e=>{if(e.target!==mv)closeV()};addEventListener("keydown",e=>e.key==="Escape"&&closeV());
$$(".lang button").forEach(b=>b.onclick=()=>{L=b.dataset.l;localStorage.l=L;render()});
$(".arr.l").onclick=()=>$("#rail").scrollBy({left:-520,behavior:"smooth"});$(".arr.r").onclick=()=>$("#rail").scrollBy({left:520,behavior:"smooth"});
$("#y").textContent=new Date().getFullYear();
const nav=$("#nav");addEventListener("scroll",()=>nav.classList.toggle("s",scrollY>40),{passive:true});
render();
$$(".hero-txt>*,.info>*,.feats>div,.steps li,.head,.stage").forEach(e=>e.classList.add("rv"));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
$$(".rv").forEach(e=>io.observe(e));
