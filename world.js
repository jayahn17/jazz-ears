/* Jazz around the world: one playlist per country, grouped into regional clusters.
   The United States cluster is built from the course tracks (one playlist per era) in app.js.
   Track picks are well-known recordings chosen for this app, not from the course. [title, artist] */
const WORLD = [
 {cluster:'Latin America & Caribbean', lists:[
  {id:'brazil', flag:'🇧🇷', country:'Brazil', name:'Brazil — Bossa Nova & Samba Jazz', note:'Late-1950s Rio: samba rhythm slowed and softened, then carried worldwide by Stan Getz\'s collaborations.', tracks:[
   ['The Girl from Ipanema','Stan Getz & João Gilberto'],['Chega de Saudade','João Gilberto'],['Desafinado','Stan Getz & Charlie Byrd'],['Corcovado (Quiet Nights of Quiet Stars)','Stan Getz & João Gilberto'],
   ['Wave','Antônio Carlos Jobim'],['Mas Que Nada','Sérgio Mendes & Brasil \'66'],['Água de Beber','Astrud Gilberto']]},
  {id:'cuba', flag:'🇨🇺', country:'Cuba', name:'Cuba — Afro-Cuban Jazz', note:'Clave rhythm and hand drums meet big-band and bebop harmony, from 1940s New York–Havana exchanges onward.', tracks:[
   ['Tanga','Machito'],['Manteca','Dizzy Gillespie'],['Afro Blue','Mongo Santamaría'],['Bacalao con Pan','Irakere'],['Mambo Influenciado','Chucho Valdés'],['Lágrimas Negras','Bebo Valdés & Diego el Cigala']]},
  {id:'argentina', flag:'🇦🇷', country:'Argentina', name:'Argentina — Tango Meets Jazz', note:'Astor Piazzolla\'s nuevo tango borrowed jazz harmony and improvisation; Gato Barbieri took Latin American themes into free and fusion jazz.', tracks:[
   ['Libertango','Astor Piazzolla'],['Adiós Nonino','Astor Piazzolla'],['Oblivion','Astor Piazzolla'],['Europa (Earth\'s Cry Heaven\'s Smile)','Gato Barbieri'],['Last Tango in Paris','Gato Barbieri']]}
 ]},
 {cluster:'Europe', lists:[
  {id:'france', flag:'🇫🇷', country:'France', name:'France — Gypsy Jazz & Paris', note:'Django Reinhardt created a string-driven European jazz in 1930s Paris; the city later became a second home for American players.', tracks:[
   ['Minor Swing','Django Reinhardt & Stéphane Grappelli'],['Nuages','Django Reinhardt'],['Djangology','Django Reinhardt'],['Générique (Ascenseur pour l\'échafaud)','Miles Davis'],
   ['Looking Up','Michel Petrucciani'],['Tango pour Claude','Richard Galliano']]},
  {id:'uk', flag:'🇬🇧', country:'United Kingdom', name:'United Kingdom — From Tubby Hayes to New London', note:'A strong hard-bop scene in the 1960s, and since the 2010s a London movement mixing jazz with grime, Afrobeat and Caribbean music.', tracks:[
   ['Down in the Village','Tubby Hayes'],['Extrapolation','John McLaughlin'],['Strings of Light','Yussef Kamaal'],['My Queen Is Harriet Tubman','Sons of Kemet'],
   ['You Can\'t Steal My Joy','Ezra Collective'],['Pace','Nubya Garcia'],['Keep On','Alfa Mist']]},
  {id:'nordic', flag:'🇳🇴', country:'Norway & Sweden', name:'Norway & Sweden — The Nordic Sound', note:'Spacious, folk-tinged and slow-moving; closely tied to the ECM label from the 1970s.', tracks:[
   ['Witchi-Tai-To','Jan Garbarek Bobo Stenson Quartet'],['My Song','Keith Jarrett'],['Khmer','Nils Petter Molvær'],['From Gagarin\'s Point of View','Esbjörn Svensson Trio'],
   ['Seven Days of Falling','Esbjörn Svensson Trio'],['Tears Transforming','Tord Gustavsen Trio']]},
  {id:'poland', flag:'🇵🇱', country:'Poland', name:'Poland — Komeda and After', note:'Jazz was a voice of independence in postwar Poland; Krzysztof Komeda\'s 1965 album Astigmatic defined a European modern jazz.', tracks:[
   ['Astigmatic','Krzysztof Komeda'],['Kattorna','Krzysztof Komeda'],['Sleep Safe and Warm (Rosemary\'s Baby)','Krzysztof Komeda'],['Soul of Things, Var. I','Tomasz Stańko Quartet'],['Suspended Night Variation I','Tomasz Stańko Quartet']]}
 ]},
 {cluster:'Africa', lists:[
  {id:'southafrica', flag:'🇿🇦', country:'South Africa', name:'South Africa — Cape Jazz & Township', note:'Marabi and church harmony meet bebop; under apartheid many of its best players worked in exile.', tracks:[
   ['Mannenberg','Abdullah Ibrahim'],['Grazing in the Grass','Hugh Masekela'],['Stimela (Coal Train)','Hugh Masekela'],['Scullery Department','The Jazz Epistles'],
   ['Yakhal\' Inkomo','Winston Mankunku Ngozi'],['Celebration','Bheki Mseleku']]},
  {id:'ethiopia', flag:'🇪🇹', country:'Ethiopia', name:'Ethiopia — Ethio-Jazz', note:'Mulatu Astatke fused Ethiopian five-note scales with Latin jazz and funk in late-1960s Addis Ababa.', tracks:[
   ['Yèkèrmo Sèw','Mulatu Astatke'],['Tezeta (Nostalgia)','Mulatu Astatke'],['Yègellé Tezeta','Mulatu Astatke'],['Tche Belew','Hailu Mergia & The Walias'],['Shellela','Getatchew Mekurya']]}
 ]},
 {cluster:'Asia', lists:[
  {id:'japan', flag:'🇯🇵', country:'Japan', name:'Japan — Kissaten to City Fusion', note:'A deep listening culture of jazz cafés produced world-class hard bop pianists in the 1970s and a polished fusion scene.', tracks:[
   ['Scenery','Ryo Fukui'],['Early Summer','Ryo Fukui'],['Midnight Sugar','Tsuyoshi Yamamoto Trio'],['Long Yellow Road','Toshiko Akiyoshi'],
   ['California Shower','Sadao Watanabe'],['Romance','Hiroshi Suzuki'],['Asayake','Casiopea']]}
 ]}
];
