// Each tab is a real link so a trip can be bookmarked or opened in a new window.
(() => {
  const requested = params.get('trip');
  const plan = Object.hasOwn(options,requested) || requested==='compare' ? requested : 'custom';
  const active = document.querySelector('[data-plan="'+plan+'"]');
  active.setAttribute('aria-current','page');
  function tabLinks(source) {
    all('[data-season]').forEach(a=>{
      const u=new URL(source);
      u.hash='';
      u.searchParams.set('trip','chamonix');
      if(a.dataset.season==='june')u.searchParams.set('season','june');
      else u.searchParams.delete('season');
      a.href=u.href;
    });
    all('[data-plan]').forEach(a => {
      const u = new URL(source);
      u.hash = '';
      const next = a.dataset.plan;
      if (next==='custom') u.searchParams.delete('trip');
      else u.searchParams.set('trip',next);
      a.href = u.href;
    });
  }
  if(plan==='custom'){
    const refresh=()=>tabLinks(tripLink());
    refresh();
    form.addEventListener('input',refresh);
    form.addEventListener('change',refresh);
    form.addEventListener('reset',()=>setTimeout(refresh,0));
    return;
  }

  const amount=(x,currency)=>currency==='USD'?'US$'+x.toLocaleString('en-US'):money(x);
  const link=(label,url)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+icon('arrow-up-right')+'</a>';
  const trip=options[plan];
  const june=options.chamonix.festival;
  const festival=trip?.festival;
  const compare=!trip;
  const {n:count,total}=customBudget();
  const customCost=money(total/count);
  const customTotal=money(total);
  const withTransfer=params.get('transfer')!=='no';
  // Keep the per-person fare, group estimate and comparison on the same pricing tier.
  function quote(id,n,withBags){
    const offer=options[id];
    let rate=offer.rate, note='';
    if(id==='guided'){
      if(n<4)note='The guided trip requires at least four people.';
      else if(n<6)rate=5500;
    }else if(id==='comfort'){
      if(n<2)note='The self-guided trip requires at least two people.';
      else if(withBags && n>6)note='Ask the operator for the seven-person bag transfer price.';
      else rate=withBags?({5:1315,6:1280}[n]||1355):1120;
    }else if(id==='chamonix'){
      if(offer.festival)return {each:'By quote',total:'Quote needed',note:'For '+n+' '+(n===1?'hiker':'hikers')+', request '+roomsFor(n)+'. Budget for those rooms for eight nights in Annecy and two in Chamonix, in addition to the private tour.'};
      return {each:money(rate),total:money(rate*n),note:money(rate)+' each × '+n+' '+(n===1?'hiker':'hikers')+' on a shared departure. '+(n%2?'Confirm room sharing or a single supplement. ':'')+'Extras excluded.'};
    }else if(n===1)note='Ask for the solo price including supplements.';
    const prefix=id==='hotels'?'From ':'';
    const format=value=>prefix+amount(value,offer.currency);
    if(note)return {each:'Ask operator',total:n===1 && ['hotels','classic'].includes(id)?'Solo quote needed':'Check group size',note};
    return {each:format(rate),total:format(rate*n),note:format(rate)+' each × '+n+' hikers. Before extras and any single-room charges.'};
  }
  const partyChoices=Array.from({length:7},(_,i)=>'<option '+(i+1===count?'selected':'')+'>'+(i+1)+'</option>').join('');
  const main=$('main');
  const share=$('header .share');
  const print=$('#print');
  const title=compare?'Compare all six trips':trip.title;
  const region=compare?'The Alps':trip.region || 'Dolomites';
  document.title=title+' · '+region;
  document.body.classList.add('alternative');
  $('header .brand').lastChild.textContent=region;
  $('footer .brand').textContent='Trip options ↑';
  const top=$('.tripbar');
  $('header').id='trip-header';
  top.id='top';
  $('#links').innerHTML=compare?'<a href="#itinerary">All routes</a><a href="#budget">Cost notes</a>':
    '<a href="#itinerary">Itinerary</a><a href="#lodges">Lodging</a><a href="#logistics">Getting around</a><a href="#budget">Budget</a>';
  const intro=compare?'Compare the time on foot, the rooms at night and what each fare covers.':trip.summary;
  main.innerHTML=`
    <section class="hero compact">
      <img id="scenery" src="assets/${compare?'braies':trip.photo}.webp" alt="${compare?'Lago di Braies':trip.caption}">
      <div class="wrap intro">
        <div class="kicker">${compare?'Italy & France · 2027':trip.subtitle}</div>
        <h1>${title}</h1><p>${intro}</p>
        ${plan==='chamonix'?`<div class="seasons" role="group" aria-label="Choose Chamonix dates">
          <a data-season="june" ${june?'aria-current="page"':''}>June · Annecy festival</a>
          <a data-season="september" ${june?'':'aria-current="page"'}>Sept · Group hike</a>
        </div>`:''}
      </div>
    </section>`;
  const summaryFacts=trip?[
    ['calendar-days','Duration',(trip.duration || trip.stages.length)+' days'],
    ['footprints','Hiking',trip.walking+' days'],
    ['route',festival?'Sample route':'Distance',trip.distance],
    ['trending-up',festival?'Est. ascent':'Ascent',trip.climb],
    ['wallet',festival?'Private tour':'Per person','<span id="fare"></span>']
  ]:[];
  function tabHref(id){return $('[data-plan="'+id+'"]').href}
  tabLinks(location.href);

  if(compare){
    const base={label:'Custom trek',provider:'Independent',walking:5,distance:'~60 km',sleep:'4 hut nights · request en suite',bags:val('bags')?'Quote entered':'Quote needed',style:'Self-guided'};
    const entries=Object.entries({custom:base,...options}).map(([id,t])=>{
      const q=id==='custom'?{each:customCost,total:customTotal}:quote(id,count,withTransfer);
      const bags=id==='comfort'?(withTransfer?'Daily transfer':'Carry your gear'):t.bags;
      return [id,{...t,...q,bags}];
    });
    main.insertAdjacentHTML('beforeend',`
      <section id="itinerary" class="section wrap">
        <div class="kicker">Side by side</div><div class="heading"><h2>Which route fits?</h2></div>
        <p class="lead">In the Dolomites, the custom trek has five walks and the village hotels trip has three. ${june?'The June plan pairs the Annecy festival with five proposed private walks.':'The September Chamonix trip includes five guided walks and daily tastings.'}
          <a data-season="${june?'september':'june'}">${june?'See the September group hike':'Combine the hike with Annecy in June'}</a>.</p>
        <div class="party-summary">
          <label>Hikers<select id="compare-party">${partyChoices}</select></label>
          <p>Plan for <b>${roomsFor(count)}</b>. Confirm dates, bed layouts and availability for the full group. Solo or single-room charges may apply.</p>
        </div>
        <div class="comparison">
          <div class="titles"><small>Trip</small><small>Walking days</small><small>Accommodation</small><small>Luggage</small><small>Per person</small><small>For ${count} ${count===1?"hiker":"hikers"}</small></div>
          ${entries.map(([id,t])=>`
            <a href="${tabHref(id)}">
              <span><strong>${t.label} ${icon('arrow-up-right')}</strong><small>${t.provider}</small></span>
              <span><b>${t.walking} of ${t.duration || t.stages?.length || 5} days</b><small>${t.distance}</small></span>
              <span>${t.sleep}<small>${t.style}</small></span>
              <span><small class="mobile-heading">Luggage</small>${t.bags}</span>
              <span><small class="mobile-heading">Per person</small><b>${t.each}</b>${id==='custom'?'<small>Estimate</small>':''}</span>
              <span class="group-price"><small class="mobile-heading">For ${count} ${count===1?'hiker':'hikers'}</small><b>${t.total}</b>${id==='custom'?'<small>Estimate</small>':''}</span>
            </a>`).join('')}
        </div>
        <div id="budget">
          <h3>Compare the same costs</h3>
          <p>The custom estimate reflects your calculator settings. It includes meals, transfers at the start and finish and a lift allowance. Bag transfers and guiding only count if you add a quote. All totals use the selected party size. Package fares assume shared rooms and exclude extra charges. The village hotels fare is a starting rate.</p>
          <p>${june?options.chamonix.pricing:'Chamonix includes meals from the first lunch through the last, tastings and luggage transfers. Allow extra for a night before the walk, travel to Chamonix, drinks, booking fees and insurance. A shared departure needs four participants in total.'}</p>
          <p>With four hikers, Altitude Montblanc costs €5,420 with daily luggage delivery or €4,480 if everyone carries their own gear. Customwalks charges €5,500 each for four or five and €5,200 for six or more. UTracks starts at US$1,890 for twin share and Alpinehikers lists US$4,590. Currencies are shown as published. Check dates before relying on a fare.</p>
          <div class="actions">${Object.values(options).map(t=>link(t.provider,t.url)).join('')}</div>
        </div>
      </section>`);
    tabLinks(location.href);
    $('#compare-party').onchange=e=>{
      const u=new URL(location.href);
      u.searchParams.set('group',e.target.value);
      u.hash='itinerary';
      location.assign(u);
    };
  }else{
    const calendar=rows=>`<ol class="calendar">${rows.map(([date,title,body,links=[]])=>`
      <li><span>${date}</span><div><h3>${title}</h3><p>${body}</p>
      ${links.length?`<div class="actions">${links.map(([label,url])=>link(label,url)).join('')}</div>`:''}</div></li>`).join('')}</ol>`;
    const hasDescent=trip.stages.every(stage=>stage[6]?.down);
    const stages=trip.stages.map(([name,km,up,hrs,bed,note,stop],i)=>`
      <details id="day-${i+1}" class="stage">
        <summary>
          <span class="number">${festival?'Jun '+(21+i):'Day '+String(i+1).padStart(2,'0')}</span>
          <span class="stage-title">${name}${stop?'<small>'+stop.cheese+'</small>':''}</span>
          <span class="figures">${km?`<span>${km} km</span><span>+${up} m</span><span>${hasDescent?'−'+stop.down+' m':hrs+' h'}</span>`:'Travel day'}</span>
          ${icon('chevron-down')}
        </summary>
        <div class="stage-body">
          <p>${note}</p>
          ${stop?`<div class="actions">${link(stop.farm,stop.url)}${link('Map · '+stop.place,'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(stop.place+', France'))}</div>`:''}
          <div class="bedline">${icon('bed-double')}${bed}</div>
        </div>
      </details>`).join('');
    main.insertAdjacentHTML('beforeend',`
      <div class="stats"><div class="wrap">${summaryFacts.map(([ic,k,v],i)=>{
        const tag=i===4?'a':'div';
        return '<'+tag+(i===4?' href="#budget"':'')+'>'+icon(ic)+'<div><small>'+k+'</small>'+v+'</div></'+tag+'>';
      }).join('')}</div></div>
      <section id="itinerary" class="section wrap">
        <div class="kicker">${trip.style} · ${trip.walking} walking days</div>
        <div class="heading"><h2>Day by day</h2></div>
        <p class="lead">${trip.dates}</p>
        ${festival?`${calendar(trip.before)}
          <div class="kicker">June 21–25 · Proposed route</div>
          <h2>Five days of cheese walks</h2>
          <p class="lead">${trip.hikeStart}</p>`:''}
        <p class="group-note" id="operator-rooms"></p>
        <div class="stage-head"><button id="expand">Expand all days</button><span>Distance &nbsp; / &nbsp; Ascent &nbsp; / &nbsp; ${hasDescent?'Descent':'Walking time'}</span></div>
        <div id="stages">${stages}</div>
        ${festival?calendar(trip.after):''}
        <p class="fine">${trip.difficulty || 'Approximate moving times and climbs. Ranges cover different route choices. The operator’s final route notes and local conditions determine each day’s walk.'}</p>
        <div class="actions">${link('Full hiking itinerary · '+trip.provider,trip.url)}${trip.links.map(([t,url])=>link(t,url)).join('')}</div>
      </section>
      <div class="tint"><div class="section wrap columns">
        <section id="lodges"><div class="kicker">After the walk</div><h3>Lodging & meals</h3><p>${trip.lodging}</p><p>${trip.meals}</p></section>
        <section id="logistics"><div class="kicker">On the move</div><h3>Bags & transfers</h3><p>${trip.baggage}</p><p>${trip.travel}</p></section>
      </div></div>
      <section id="budget"><div class="wrap section">
        <div class="kicker">${festival?'Private tour request':'Operator pricing · '+trip.currency}</div>
        <div class="columns">
          <div><h2>Trip cost</h2><p>${trip.pricing}</p><p>${trip.extras}</p><div class="actions">
            ${festival?'<button id="inquiry">'+icon('copy')+'Copy inquiry</button>':''}
            ${link(festival?'Contact Chamonix Guides':'Check dates & fares',trip.booking || trip.url)}</div></div>
          <div class="receipt"><small>${festival?'Your June group':'Base fare for your group'}</small>
            <label>Hikers<select id="party">${partyChoices}</select></label>
            ${plan==='comfort'?'<label><span>Daily bag transfer</span><input type="checkbox" id="transfer" '+(withTransfer?'checked':'')+'></label>':''}
            <output id="estimate" aria-live="polite"></output><p id="basis"></p>
            <button class="share">${icon('share')}Share trip</button>
          </div>
        </div>
      </div></section>`);
    $('.receipt .share').onclick=share.onclick;
    if(festival)$('#inquiry').onclick=()=>{
      const n=+$('#party').value;
      copy(`Hello, could you quote a private Tour of AOC Cheeses for ${n} ${n===1?'hiker':'hikers'} from June 21 to 25, 2027? We plan to arrive from Annecy on June 20 and stay in Chamonix again on June 25. Please confirm the meeting time, availability of an English-speaking guide, four hotel nights (${roomsFor(n)}), meals, tastings, luggage and transfers. Could we visit Cordon on Monday and the Chèvrerie des Thoules on Tuesday? Are all five visits possible then, and what lower walk could replace Lac de Mya if there is still snow? Please include the total price, exclusions, insurance requirements and cancellation terms. Thank you!`,'June inquiry');
    };
    const stagesList=all('.stage');
    const expand=$('#expand');
    const expanded=()=>stagesList.every(el=>el.open);
    stagesList.forEach(d=>d.ontoggle=()=>expand.textContent=expanded()?'Collapse all days':'Expand all days');
    expand.onclick=()=>{const show=!expanded();stagesList.forEach(d=>d.open=show)};
    function selectStage(){
      const d=stagesList.find(el=>'#'+el.id===location.hash);
      if(d){d.open=true;d.scrollIntoView()}
    }
    if(!location.hash.startsWith('#day-'))stagesList[0].open=true;
    addEventListener('hashchange',selectStage);
    addEventListener('load',selectStage);
    let before=[];
    addEventListener('beforeprint',()=>{before=stagesList.map(el=>el.open);stagesList.forEach(el=>el.open=true)});
    addEventListener('afterprint',()=>stagesList.forEach((el,i)=>el.open=before[i]));
    function price(sync){
      const n=+$('#party').value,withBags=$('#transfer')?.checked;
      const fare=quote(plan,n,withBags);
      $('#estimate').textContent=fare.total;
      $('#basis').textContent=fare.note;
      $('#fare').textContent=fare.each;
      $('#operator-rooms').textContent=festival?'For '+n+' '+(n===1?'hiker':'hikers')+', ask for '+roomsFor(n)+'. Copy a tailored inquiry in the budget section.':
        plan==='chamonix' && n%2?
        'The fare assumes shared rooms. Ask about matching an unpaired hiker with a roommate or the cost of a single room.':
        n===1?'Ask about a single room and solo pricing.':
        'For '+n+' hikers, request '+roomsFor(n)+' at every stop. Confirm availability and bed layouts before paying a deposit.';
      if(sync){
        const u=new URL(location.href);
        u.searchParams.set('group',n);
        if(plan==='comfort'){
          if(withBags)u.searchParams.delete('transfer');
          else u.searchParams.set('transfer','no');
        }
        history.replaceState(null,'',u);
        tabLinks(u);
      }
    }
    $('#party').onchange=()=>price(true);
    if($('#transfer'))$('#transfer').onchange=()=>price(true);
    price(false);
  }
  $('.heading').append(print);
  const switcher=document.createElement('a');
  switcher.href='#top';
  switcher.className='out backtop';
  switcher.textContent='↑ All trip options';
  $('main').append(switcher);
})();
