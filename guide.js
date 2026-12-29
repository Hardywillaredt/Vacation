const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const icon = id => '<svg aria-hidden="true" class="icon"><use href="assets/icons.svg#'+id+'"/></svg>';
all('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const tour = 'https://www.altitude-montblanc.com/en/hikes/heart-of-the-dolomites-comfort-self-guided';
const custom = 'https://www.customwalks.com/tours/hiking-tours/dolomites-grand-traverse-comfy-version';
const hikes = [
 {to:'Lago di Braies to Fodara Vedla',place:'Fodara Vedla',image:'lake',caption:'The shore of Lago di Braies',km:'12',up:'910',hours:'5–6',grade:'Moderate to challenging',
 stops:[
 ['Morning · Lakeshore to pass','Aim to start around 8 am. Follow the western shore of Lago di Braies. Beyond the lake, the path steepens through mountain pines and boulders. Use the fixed cables on the short rocky steps before Forcella Sora Forno (2,388 m).'],
 ['Lunch · Rifugio Biella','From the small chapel at the pass, drop to the hut beneath the great sloping face of Croda del Becco. Stop here for lunch and a view across the plateau.'],
 ['Afternoon · Sennes meadows','The grade eases as you cross open pasture via Rifugio Sennes. Walk down into the little hamlet of Fodara Vedla. Check in for two nights and take a stroll to the chapel before dinner at 7 pm.']],
 links:[['First pass & route map','https://cortina.dolomiti.org/en/escursioni/alta-via-n-1-stage-1-en/'],['Full stage · Day 1','https://altavia-1.com/tours/alta-via-1'],['Lake access','https://www.prags.bz/en']]},
 {to:'Sennes plateau & Lago Gran de Foses',place:'Fodara Vedla',image:'sennes',caption:'The open Sennes plateau',km:'13',up:'500',hours:'5–6',grade:'Moderate',
 stops:[
 ['Morning · Across the plateau','Leave your overnight kit at Fodara. After breakfast, walk back toward Sennes, then head into the basin of Lago Gran de Foses. Look for the shepherd’s hut and listen for marmots in the grass.'],
 ['Lunch · Beneath Croda del Becco','Follow the lakeside trail and climb over rocky ground to Rifugio Biella. Stop for a hot lunch or bring a picnic. The standard loop skips the exposed summit extension.'],
 ['Afternoon · Back to Fodara','Cross the rolling plateau back to the lodge. Some paths repeat day 1. For a shorter outing, turn around at Sennes after lunch. Confirm tomorrow’s bag arrangements over dinner.']],
 links:[['Sennes lake route','https://www.sennes.com/en/hiking/index.php'],['Fodara loop · Day 4',tour],['Landscape & trail photos','https://www.guidedolomiti.com/en/hikes-and-trekking/foses-biella-sennes-fodara-ra-stua/']]},
 {to:'Fodara Vedla to Fanes',place:'Fanes',image:'lavarella',caption:'On the approach to Lavarella',km:'9–10',up:'550–650',hours:'3½–4',grade:'Moderate',
 stops:[
 ['Morning · Switchbacks to Pederü','Descend about 435 m on the winding track to Pederü. Poles help on the steep bends. Pause for coffee or strudel and check the luggage handoff if arranged.'],
 ['Lunch · Lé Vërt and Lavarella','Climb out of the valley among pale rocks and mountain pines to the pastures of Fanes. Detour to the green lake, Lé Vërt, and stop at Rifugio Lavarella for lunch. The hut brews its own beer.'],
 ['Afternoon · Settle in at Fanes','It’s about 15 minutes from Lavarella to Rifugio Fanes. Check in from 2 pm, confirm dinner and order a packed lunch for tomorrow. Spend the rest of the afternoon by the streams or on the terrace.']],
 links:[['Route · Day 2','https://altavia-1.com/tours/alta-via-1'],['Hut traverse · Day 5',custom],['Lavarella brewery','https://lavarella.it/it/microbirrificio']]},
 {to:'Ju dla Crusc & the Fanes plateau',place:'Fanes',image:'stream',caption:'Streams and pasture near Rifugio Fanes',km:'14',up:'800',hours:'5½–6',grade:'Moderate to challenging',
 stops:[
 ['Morning · Limestone country','Take a picnic and a daypack. Walk west across the high pastures as grass gives way to pale limestone. Climb toward Ju dla Crusc (2,612 m) for sweeping views across Alta Badia.'],
 ['Midday · The high passes','Stay on the Fanes side of the ridge. Continue toward the Medesc pass on the plateau circuit, avoiding the technical descent to Santa Croce. If visibility or energy is fading, turn back along the approach.'],
 ['Afternoon · Lake Parom','Return toward Fanes by Lake Parom. Check the next day’s weather, cable car hours and pickup point with the hut team. Arrange an early breakfast and a packed lunch.']],
 links:[['Plateau circuit · Day 6',tour],['Fanes area trail maps','https://www.rifugiofanes.com/images/pdf/escursioni-en.pdf'],['Hut trail notes','https://www.rifugiofanes.com/en/?Itemid=169']]},
 {to:'Fanes to Lagazuoi',place:'Cortina d’Ampezzo · extra night',image:'lagazuoi',caption:'The view from Rifugio Lagazuoi',km:'12',up:'1,000–1,100',hours:'5½–7',grade:'Challenging',
 stops:[
 ['Early start · Passo di Limo','Leave time for two climbs and check the last downhill cable car first. Cross Passo di Limo by its lake, then walk into the broad Gran Fanes valley. Choose your exit before climbing toward Forcella del Lago.'],
 ['Midday · Forcella del Lago','The notch at about 2,486 m frames the lake far below. The steep, loose switchbacks down the gully are the most demanding footing of the trip. Pause for a picnic near Lago di Lagazuoi.'],
 ['Afternoon · Lagazuoi terrace','Climb through bare limestone and remnants of First World War defenses. Aim to reach the terrace at 2,752 m at least an hour before the last lift. Ride down to Passo Falzarego for a prearranged transfer to Cortina.'],
 ['Lower option · Capanna Alpina','For a gentler finish of roughly four hours, stay on trail 11 through Gran Fanes to Col de Locia and descend to Capanna Alpina. This avoids the gully and final climb. Change the pickup location and replace the lift and taxi amounts in the budget.']],
 links:[['Lagazuoi walk · Day 7',custom],['Descent photos · Day 3','https://inafarawayland.com/alta-via-one-guide-part-two/'],['Lower exit · reverse direction','https://www.moonhoneytravel.com/capanna-alpina-rifugio-fanes-lavarella-hike-dolomites-italy/']]}
];
hikes.forEach((d,i)=>{
 const num='0'+(i+1);
 $('#days').insertAdjacentHTML('beforeend','<button aria-controls="walk'+num+'"><img src="assets/'+d.image+'.webp" alt=""><span><small>Day '+num+'</small>'+d.to+'</span></button>');
 $('#hikes').insertAdjacentHTML('beforeend','<article id="walk'+num+'"><figure><img src="assets/'+d.image+'.webp" alt="'+d.caption+'"><figcaption>'+icon('map-pin')+d.caption+'</figcaption></figure><small>Day '+num+' &nbsp; / &nbsp; '+d.grade+'</small><h3>'+d.to+'</h3><div class="facts">'+[["route",d.km+" km"],["trending-up",d.up+" m gain"],["clock-3",d.hours+" hrs"]].map(([ic,s])=>'<span>'+icon(ic)+s+'</span>').join('')+'</div><ol>'+d.stops.map(([t,s])=>'<li><b>'+t+'</b><p>'+s+'</p></li>').join('')+'</ol><p class="sleep">'+icon('bed-double')+' Overnight at '+d.place+'</p><div class="actions">'+d.links.map(([t,u])=>'<a href="'+u+'">'+t+'</a>').join('')+'</div></article>');
});
function showDay(index){
 all('#days button').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index));
 all('#hikes article').forEach((el,i)=>el.hidden=i!==index);
}
const dayIndex=()=>Number(location.hash.match(/^#day-([1-5])$/)?.[1]||1)-1;
showDay(dayIndex());
function centerDay(){
 const el=$('#days [aria-pressed=true]');
 $('#days').scrollLeft=el.offsetLeft-$('#days').offsetLeft-12;
}
all('#days button').forEach((b,i)=>b.onclick=()=>{
 showDay(i);history.replaceState(null,'','#day-'+(i+1));centerDay();
 if ($('#days').getBoundingClientRect().top<0)$('#days').scrollIntoView({block:'start'});
});
function deepLink(){if($('#days') && location.hash.startsWith('#day-')){showDay(dayIndex());centerDay();$('#days').scrollIntoView()}}
window.addEventListener('load',deepLink);window.addEventListener('hashchange',deepLink);
const scenes=[['braies','Lago di Braies'],['sennes','Sennes plateau'],['lagazuoi','View from Lagazuoi'],['morning','Lago di Braies']];
let scene=0;
function change(step){scene=(scene+step+scenes.length)%scenes.length;
 const [file,name]=scenes[scene];$('#scenery').src='assets/'+file+'.webp';$('#scenery').alt=name;$('#location').textContent=name}
$('#prev').onclick=()=>change(-1);$('#next').onclick=()=>change(1);
$('#print').onclick=()=>window.print();
function menu(open){$('#links').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').innerHTML=icon(open?'x':'menu')}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'));
$('#links').onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const rows=[
 ['fodara','Fodara Vedla','Per person per night · 2 nights with meals',140,2],
 ['fanes','Fanes','Per person per night · 2 nights with meals',160,2],
 ['food','Lunches, water & snacks','Per person per day · 5 days',34,5],
 ['lift','Cable car down','Per person · check summer price',30,1],
 ['start','Cortina to the lake','Per vehicle · published fare',240,0],
 ['finish','Pass to Cortina','Per vehicle · based on outbound fare',160,0],
 ['bags','Bag transfers','Group total · enter your quote to include',0,0],
 ['guide','Guide or planning fee','Group total · optional',0,0]];
const form=$('#costs'),field=id=>form.elements.namedItem(id),params=new URLSearchParams(location.search);
if(/^[1-7]$/.test(params.get('group')))field('group').value=params.get('group');
const taxi=()=>+field('group').value>2?[240,160]:[200,130];
rows.forEach(([key,label,desc,price],i)=>{
 $('#fields').insertAdjacentHTML('beforeend','<label><span>'+label+'<span class="desc">'+desc+'</span></span><span class="money">€ <input type="number" min="0" max="99999" step="any" inputmode="decimal" name="'+key+'" value="'+price+'"></span></label>');
 const given=params.get(key);
 if(given!==null && /^\d{1,5}(\.\d{1,2})?$/.test(given))field(key).value=given;
 else if(i===4||i===5)field(key).value=taxi()[i-4];
});
const money=v=>v.toLocaleString('en-IE',{style:'currency',currency:'EUR',minimumFractionDigits:0,maximumFractionDigits:2});
const val=key=>Math.round(Math.min(99999,Math.max(0,Number(field(key).value)||0))*100)/100;
const defaultGroup=form.querySelector('[name=group] [selected]').value;
function roomsFor(n){
 if(n===1)return 'one single room';
 if(n===4)return 'two private rooms for two';
 return (n===2?'one room for two':Math.floor(n/2)+' rooms for two')+(n%2?' and one single':'');
}
function customBudget(){
 const n=+field('group').value;
 const parts=rows.map(([key,,,,multiplier])=>val(key)*(multiplier?n*multiplier:1));
 return {n,parts,total:parts.reduce((a,b)=>a+b,0)};
}
function update(){
 const {n,parts,total}=customBudget();
 all('[data-rooms]').forEach(el=>el.textContent=roomsFor(n));
 $('#vehicle').textContent=n>2?'One minivan seats 3–7 and has a listed fare of €240 to the lake and €160 for the pass route.':'The car for 1–2 people has a listed fare of €200 to the lake and €130 for the pass route.';
 all('[data-pp]').forEach(el=>el.textContent=money(total/n));
 $('#items').innerHTML=[['Lodging & half-board',parts[0]+parts[1]],['Food on the trail',parts[2]],['Lift & vehicles',parts[3]+parts[4]+parts[5]],['Bags & guide',parts[6]+parts[7]]].map(([s,v])=>'<div>'+s+'<span>'+money(v/n)+'</span></div>').join('');
 $('#total').textContent=n+(n===1?' hiker':' hikers')+' · '+money(total)+' total';
 $('#excluded').textContent=(parts[6]?'Bag quote included. ':'Bag transfers excluded. ')+(parts[7]?'Guide or planning fee included.':'Self-guided.');
}
form.oninput=e=>{if(e.target.name==='group'){[field('start').value,field('finish').value]=taxi()}update()};
form.onchange=e=>{if(e.target.type==='number')e.target.value=val(e.target.name);update()};
form.onreset=()=>setTimeout(update,0);form.onsubmit=e=>e.preventDefault();update();
function tripLink(){
 if(document.body.classList.contains('alternative'))return location.href;
 const u=new URL(location.href);u.search='';u.hash=location.hash.startsWith('#day-')?location.hash:'';
 if(field('group').value!==defaultGroup)u.searchParams.set('group',field('group').value);
 if(params.get('transfer')==='no')u.searchParams.set('transfer','no');
 if(params.get('season')==='june')u.searchParams.set('season','june');
 rows.forEach(([key,,,price],i)=>{if(val(key)!==([4,5].includes(i)?taxi()[i-4]:price))u.searchParams.set(key,val(key))});
 return u.href;
}
let timer;
async function copy(content,title){
 try{await navigator.clipboard.writeText(content);$('#toast').textContent=title+' copied';clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',3000)}
 catch{ $('#copytitle').textContent=title;$('#copybox textarea').value=content;if(!$('#copybox').open)$('#copybox').showModal();$('#copybox textarea').select()}
}
$('#copyagain').onclick=()=>{const el=$('#copybox textarea');el.select();if(document.execCommand('copy'))$('#copybox').close()};
all('.share').forEach(b=>b.onclick=async()=>{
 const url=tripLink();
 if(navigator.share && matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:document.title,url});return}catch(e){if(e.name==='AbortError')return}}
 copy(url,'Trip link');
});
$('#request').onclick=()=>copy('Hello, we are planning a five-day trek for '+field('group').value+' people starting [date]. Could you quote for one small overnight bag per person from Cortina to Rifugio Fodara Vedla on day 1, on to Rifugio Fanes via Pederü on day 3, and back to our Cortina hotel on day 5? Please confirm which legs you can cover, hut Jeep arrangements, weight limits, handoff times, who is responsible for each transfer and the total including taxes. Please quote a vehicle for our entire party to Lago di Braies and back from Passo Falzarego separately. Thank you!','Transfer inquiry');
$('#credits').innerHTML='<p>Photos from Wikimedia Commons, resized and converted to WebP. Each retains its linked license.</p>'+[
 ["Lac_d'arvoin.JPG",'historicair','3.0'],
 ['Boathouse_on_a_mountain_lake_(Unsplash).jpg','Luca Bravo','CC0'],['Dolomiti_riflesse_nel_lago_di_Braies.jpg','Edoardo Dusina','4.0'],['Lago_di_Braies,_riflessi.jpg','Daniele Bonaldo','4.0'],['Fodara-03.jpg','Fischer.H','4.0'],['Rifugio_Fanes.jpg','Llorenzi','3.0'],['Alpe_di_Sennes.jpg','Llorenzi','3.0'],['Rifugio_Fanes_-_panoramio.jpg','holger mohaupt','3.0'],['Verso_il_rifugio_Lavarella.jpg','Yreen','4.0'],['Panorama_dal_rifugio_Lagazuoi.jpg','Stefo2212','4.0']
].map(([file,author,v])=>'<p><a href="https://commons.wikimedia.org/wiki/File:'+file+'">'+file.split('.')[0].replaceAll('_',' ')+'</a> · '+author+' · <a href="https://creativecommons.org/'+(v==='CC0'?'publicdomain/zero/1.0/':'licenses/by-sa/'+v+'/')+'">'+(v==='CC0'?v:'CC BY-SA '+v)+'</a></p>').join('')+'<p>Fonts and icons · <a href="assets/dm-sans-LICENSE.txt">DM Sans</a> · <a href="assets/source-serif-4-LICENSE.txt">Source Serif 4</a> · <a href="assets/icons-LICENSE.txt">Lucide</a></p>';
all('a[href^="https://"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});
all('.actions a,.out[href]').forEach(a=>a.insertAdjacentHTML('beforeend',icon('arrow-up-right')));


const list = document.createElement('div');
list.className='paperlist';
hikes.forEach((d,i)=>{
 const step=document.createElement('button');
 step.className='nextDay';
 step.innerHTML=(i===4?'Explore the lodges':'Next hike · Day '+(i+2))+icon('arrow-right');
 step.onclick=()=>{
   if(i===4){location.hash='lodges';return}
   all('#days button')[i+1].click();
   $('#days').scrollIntoView({block:'start'});
   all('#days button')[i+1].focus({preventScroll:true});
 };
 all('#hikes article')[i].append(step);
 list.insertAdjacentHTML('beforeend','<div><b>0'+(i+1)+' &nbsp; '+d.to+'</b><span>'+d.km+' km</span><span>+'+d.up+' m</span><span>'+d.hours+' h</span></div>');
});
$('.planner').before(list);
