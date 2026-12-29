// Published sample itineraries. Stage format: route, km, meters up, hours, overnight, walking notes.
const options = {
  comfort: {
    label: 'Comfort huts', title: 'Heart of the Dolomites', subtitle: 'Comfort · Altitude Montblanc',
    provider: 'Altitude Montblanc', url: tour, photo: 'morning', caption: 'Lago di Braies',
    summary: 'Walk around Tre Cime, then spend four nights exploring the Sennes and Fanes plateaus. Choose daily luggage delivery if you want to walk with daypacks. Bathrooms are shared on three nights.',
    walking: 7, distance: '88–101 km', climb: '4,350–6,200 m', style: 'Self-guided', currency: 'EUR', rate: 1355,
    sleep: '6 hut nights · 3 en suite', bags: 'Optional daily transfer',
    lodging: 'Six nights in rooms for two. Confirm both rooms at each refuge for a party of four. Three nights have a private bathroom and three have shared facilities. Linen is provided. Bring a towel and allow for shower tokens. Water restrictions can affect showers.',
    meals: 'Breakfast and dinner at each refuge. Buy lunch along the trail, order a picnic the night before or add five packed lunches for €80 per person.',
    baggage: 'Daily luggage transfer is optional. With it, take a daypack on the trail and use one soft bag up to 8 kg per person. Without it, carry everything from refuge to refuge.',
    travel: 'Start and finish in Cortina d’Ampezzo. Allow for the first bus to Auronzo, the bus to Lake Braies and transport back to Cortina. Confirm the last connections before choosing the longer finish.',
    dates: 'Saturday and Monday starts from June 19 to September 11, 2027. Two-person minimum. Confirm the actual huts and rooms before booking.',
    pricing: 'Without luggage transfer, €1,120 each. With transfer, €1,355 each for 2–4 people, €1,315 for five or €1,280 for six. Optional day 8 to walk into Cortina costs €150 each without bags or €210 with bags.',
    extras: 'Allow for lunches, drinks, shower tokens and local transport. Route notes, maps, digital navigation and tourist tax are included.',
    links: [['Lake access','https://www.prags.bz/en'],['Fanes trails','https://www.rifugiofanes.com/en/?Itemid=169']],
    stages: [
      ['Tre Cime circuit','9','350','3½','Rifugio Auronzo','Take the bus from Cortina to Auronzo. Circle the three towers past Rifugio Locatelli and return to the hut for dinner.'],
      ['Landro Valley to Prato Piazza','20','1,050','7½–8','Prato Piazza refuge','Descend below the north face of Tre Cime, then climb toward Strudelkopf and Passo Specie. The main trail crosses a 50 m exposed section with a cable. Ask about the Val Specie alternative. The day includes 1,350 m of descent.'],
      ['Lake Braies to the Sennes plateau','11','900','5','Sennes or Fodara','Ride to the lake and leave the water behind on a rocky climb to the Riciogogn pass. Descend into the pastures and unpack for two nights.'],
      ['Lago Gran de Foses & Biella','13–17','500–1,000','5–7','Sennes or Fodara','Head across the plateau to the lake and break at Biella. The longer route adds Croda del Becco, a summit with exposed sections. Skip that extension for a shorter return.'],
      ['Pederü to the Fanes plateau','10–16','600–1,250','4–7½','Fanes plateau refuge','Descend to Pederü and climb past glacial debris into Fanes. Stop at Lé Vërt on the short route, or add an out-and-back to the Bechei Dessora pass.'],
      ['Ju dla Crusc & Medesc','14','800','5½','Fanes plateau refuge','Bring a picnic for a circuit of the western plateau. Walk to the two passes and return past Lake Parom.'],
      ['Col de Locia or Forcela de Lech','11–14','150–850','4–6','Finish in Cortina','Take the lower Col de Locia exit or the steeper pass down to Lake Lagazuoi and on toward Valparola. Return by bus. An optional eighth day replaces the ride with a further 17 km hike.']
    ]
  },
  guided: {
    label:'Guided traverse', title:'Dolomites Grand Traverse', subtitle:'Comfy · Customwalks',
    provider:'Customwalks', url: custom, photo:'fodara',caption:'Fodara Vedla',
    summary:'Seven walks with a guide, six nights in mountain lodges and a final night in wine country. This route includes both Fodara Vedla and Fanes, with a duffel delivered to each hut.',
    walking:7, distance:'80–88 km', climb:'5,265–5,695 m', style:'Guided', currency:'EUR', rate:5200,
    sleep:'6 hut nights + 1 hotel',bags:'8 kg duffel included',
    lodging:'Two nights each at Ra Stua, Fodara Vedla and Fanes. The operator specifies private bathrooms unless it tells you otherwise before signup. End at the four-star Hotel Canon d’Oro or similar in Conegliano.',
    meals:'Seven breakfasts and seven dinners. The operator’s summary and day notes differ on lunches. Budget for hut lunches and confirm the picnic count before booking.',
    baggage:'A 4×4 moves one duffel of up to 8 kg per person to each lodge. Your main case stays with the driver until day 7. Carry your own layers, water and lunch on the trail.',
    travel:'Arrive in Treviso the night before pickup. The van leaves at 8:30 am on day 1. The Lagazuoi lift and transfer from Falzarego to Conegliano are included. Arrange onward travel after breakfast on day 8.',
    dates:'Private groups only in 2027. The listed June 23 departure is sold out. The operator recommends booking a year ahead. Request dates before arranging flights.',
    pricing:'€5,500 each for four or five participants, €5,200 each for six or more, sharing a room. Single supplement €800. A party of four meets the private departure minimum and travels with one guide. The listed €500 deposit is nonrefundable and counts toward the fare.',
    extras:'Allow for Treviso the night before, any uncovered lunches, drinks and onward travel. The guided price requires a group of at least four.',
    links:[['Ra Stua rooms','https://www.rifugiomalgarastua.it/en/le-camere/'],['Fodara Vedla','https://www.fodara.it/en'],['Fanes rooms','https://www.rifugiofanes.com/en/rooms']],
    stages:[
      ['Treviso to Ra Stua via the waterfalls','5.7–13.3','408–838','2¼–5½','Ra Stua','Meet the driver in Treviso. Hike from the Cortina area along the Rio Fanes, passing cascades and larch woods. The short option takes about 2 hours 10 minutes.'],
      ['Foses plateau & Rifugio Biella','15.1','760','5½','Ra Stua','Start in the Boite Valley and climb to an open basin beneath Croda Rossa. Break at Biella before descending through Val Salatan to the lodge.'],
      ['Ra Stua to Fodara Vedla','10','835','4½','Fodara Vedla','Arrive at Fodara in time for a morning stop, then leave on a high loop overlooking Cortina. Look for chamois before returning for dinner.'],
      ['Col de Sennes & the high pastures','15.1','709','5½','Fodara Vedla','Pass Munt de Sennes and climb to Passo Sennes. Cross Forcella de Riciogogn, descend for lunch on the Sennes terrace and walk back to Fodara.'],
      ['Fodara to Fanes via Lavarella','10.5','700','3½','Rifugio Fanes','Head down to Pederü, then climb onto the Fanes plateau. Stop for lunch at Lavarella. An optional 2–3 hour outing to Passo di Sant’Antonio adds to the listed stage.'],
      ['Fanes ridge & ibex walk','11.6','760','4½','Rifugio Fanes','Follow the guide into quieter ibex habitat and carry a picnic to the ridge. Return for a tasting of regional wines. Wildlife sightings vary.'],
      ['Lagazuoi to Conegliano','12.3','1,093','5½','Conegliano','Climb past rock spires, descend the switchbacks toward Lago di Lagazuoi and climb again to the 2,752 m terrace. Ride the lift down and transfer by van for about 2½ hours.'],
      ['Departure from Conegliano','','','','Trip ends','After breakfast, continue by rail toward Venice or arrange an airport transfer.']
    ]
  },
  hotels: {
    label:'Village hotels',title:'Highlights of the Dolomites in Comfort',subtitle:'Village hotels · UTracks',
    provider:'UTracks',url:'https://www.utracks.com/Italy/Alpine-Hiking/Highlights-of-the-Dolomites-in-Comfort', photo:'lagazuoi',caption:'View from Lagazuoi',
    summary:'Three full days on foot between Cortina and Alta Badia, with a private bathroom every night. Lifts can shorten the climbs, leaving time for lunch at a mountain hut.',
    walking:3, distance:'37–44 km',climb:'1,243–2,767 m',style:'Self-guided',currency:'USD',rate:1890,
    sleep:'4 en-suite hotel nights',bags:'Hotel transfers included',
    lodging:'Four nights in three- and four-star hotels with en-suite rooms. The day notes list Cortina, San Cassiano, Colfosco and a return to Cortina. The San Cassiano stop describes an indoor pool and sauna. Confirm hotel assignments and the final transfer when booking.',
    meals:'Four breakfasts and one dinner are included. Allow for three evening meals, all lunches and drinks. Consider a pastry stop at Scotoni or Pralongià.',
    baggage:'The operator transfers luggage between hotels. Carry a daypack and check the bag allowance for each traveler and morning collection times when you receive the hotel list.',
    travel:'Start in Cortina and take a local bus to begin the first hike. The afternoon transfer from Arabba back to Cortina on day 4 is included. Other local buses and cable cars cost extra.',
    dates:'The operator lists daily starts June 14–July 14 and August 14–September 10. Confirm your year, exact date and seasonal price under trip code JD5.',
    pricing:'US$1,890 per person is the advertised starting price for two sharing. The listed single-room supplements run US$380–520 and solo-traveler supplements US$660–800. Ask which applies to your party.',
    extras:'Allow for city taxes, most meals beyond breakfast, trail buses and lifts, plus your travel to and from Cortina. Digital maps and a support hotline are included.',
    links:[['Lagazuoi lift','https://lagazuoi.it/EN/Information-Prices-and-useful-information-page20-Seasonal-opening-dates-timetable-and-prices-of-the-Lagazuoi-cable-car'],['Cortina Express','https://www.cortinaexpress.it/en/']],
    stages:[
      ['Arrive in Cortina','','','','Cortina d’Ampezzo','Settle in, download the route maps and confirm tomorrow’s bus and the first bag pickup. No scheduled walk.'],
      ['Cortina to San Cassiano','10.4–16.4','75–1,024','4–7','San Cassiano','Bus to the trail. The high option crosses below the Tofane toward Forcella Lagazuoi and wartime remains, then drops past the lake to Scotoni. The cable car option saves most of the ascent. Allow for about 1,104 m of descent.'],
      ['Pralongià ridge to Colfosco','14.9','715','6½','Colfosco','Cross pastures and larch woods to Pralongià, then continue to Col Alt for views of the Sella. Walk or ride down toward Corvara and finish with a gentle climb to Colfosco. Dinner is included.'],
      ['Colfosco to Arabba','11.8–12.3','453–1,028','4¾–6½','Cortina d’Ampezzo','Climb to Rifugio Franz Kostner on the high route, or follow lanes to Campolongo Pass before descending to Arabba. Take the included afternoon transfer to Cortina.'],
      ['Breakfast and departure','','','','Trip ends','Leave after breakfast or add a night if you want a separate outing to Tre Cime.']
    ]
  },
  classic: {
    label:'Classic traverse',title:'Classic Dolomites Traverse',subtitle:'Self-guided · Alpinehikers',
    provider:'Alpinehikers',url:'https://alpinehikers.com/tours/self-guided/classic-dolomites-traverse/',photo:'lagazuoi',caption:'View from Lagazuoi',
    summary:'Nine walking days from Val Gardena to Alta Badia. Spend two consecutive nights high in the mountains, then explore Seceda, the Sella and Lagazuoi from village hotels.',
    walking:9,distance:'~120 km',climb:'~7,260 m',style:'Self-guided',currency:'USD',rate:4590,
    sleep:'8 hotel + 2 hut nights',bags:'Between villages only',
    lodging:'Six three-star hotel nights and two four-star nights, plus private rooms at Schlernhaus and either Plattkofel or Molignon. Expect a more rustic stay at Schlernhaus. Verify the bathrooms at both huts. San Cassiano is the four-star finish.',
    meals:'All breakfasts and eight dinners are included. Allow for lunches at trailside inns and two independent dinners. Ask which evenings are free when your hotel list arrives.',
    baggage:'The operator moves bags between villages. Pack overnight essentials for the two consecutive hut nights. Ask whether a single vehicle can take the whole party and all luggage, and where the bags will rejoin you in Selva.',
    travel:'Private transfers from Bolzano to Ortisei and from San Cassiano to Venice are included. Route notes, topographic maps, GPS tracks and phone support are provided. Confirm costs for local transport and lifts.',
    dates:'June 5–July 20 or August 29–October 10, 2027. Ask which high trails and lifts are available if traveling near either end of the season.',
    pricing:'US$4,590 per person. The operator also lists US$1,450 for a single room. Confirm how that charge applies to the hut nights and to anyone traveling alone.',
    extras:'Allow for lunches, two dinners, upgrades and optional activities. Distances and climbs use rounded metric conversions of the published mile and foot figures. Totals use the Kostner option on day 8.',
    links:[['Tour dates & room details','https://alpinehikers.com/tours/self-guided/classic-dolomites-traverse/'],['Lagazuoi terrace','https://lagazuoi.it/EN/Discover-Services-page23-Lagazuoi-refuge']],
    stages:[
      ['Bolzano to Ortisei','','','','Ortisei','Meet the driver in Bolzano. Allow about 45 minutes to reach Ortisei and choose a local restaurant for dinner.'],
      ['Brogles hut from Ortisei','12.9','360','5–6','Ortisei','Walk the high meadows for views toward the Odle spires and the broad Schlern massif. Return to the same hotel.'],
      ['Alpe di Siusi to Schlernhaus','14.5','814','5–7','Schlernhaus','Take the gondola to Alpe di Siusi and cross open pasture. Stop at a mountain inn before the steep final climb to the historic hut.'],
      ['Schlernhaus to the second hut','12.9','500','5–7','Plattkofel or Molignon','Traverse the meadows with views of the Catinaccio peaks. Break for lunch at Tierser before reaching your second mountain lodge.'],
      ['Around Sassolungo to Selva','11.3','619','5–7','Selva','Choose a rugged climb toward Toni Demetz hut with a gondola and bus connection, or stay in the meadows and use the Ciampinoi lift into Selva.'],
      ['Seceda & Piera Longia','14.5','1,097','6–8','Selva','Walk into Puez-Odle Nature Park and have lunch beneath the peaks. A lift can shorten the 1,097 m descent.'],
      ['Vallunga to Corvara','16.1','963','7–9','Corvara','Follow Vallunga into rocky country around Rifugio Puez and Gardena Pass. A bus or lift to the pass shortens the crossing into Alta Badia.'],
      ['Kostner hut or Piz Boé','8–16.1','969–1,646','4–9','Corvara','The Kostner route takes 4–6 hours with a lift-assisted descent. Piz Boé is a separate 7–9 hour option with steep, exposed terrain and about 1,646 m of descent.'],
      ['Pralongià to San Cassiano','12.9','683','5–6','San Cassiano','Cross the grassy ridge between villages and stop at a mountain restaurant. The optional Setsas summit detour adds about three hours.'],
      ['Lagazuoi & wartime paths','16.9','1,253','6–8','San Cassiano','Climb the valley toward Lagazuoi and its wartime remains. A bus to Passo Falzarego and a cable car offer a shorter day. Return by bus for the last evening.'],
      ['Transfer to Venice','','','','Trip ends','After breakfast, take the included private taxi from San Cassiano to Venice. Confirm your drop-off point and timing before booking onward travel.']
    ]
  }
};
