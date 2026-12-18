/* Jazz Ears — facts database. Eras, tracks and vocabulary follow a college History of Jazz course taught from Gridley's Jazz Styles.
   People/places/influence facts are standard jazz-history facts; double-check against lectures via Search. */

const ERAS = [
 {id:'origins',wk:3,name:'Origins',yrs:'1800s–1910s',color:'#8d6e63',
  traits:['Roots: African rhythm, work songs, spirituals, blues, brass bands, ragtime','Polyrhythm and call-and-response','Blue notes; ragtime = written, syncopated piano (not improvised)','Mostly pre-jazz: ask "where is the improvisation?"'],
  hear:'Strict, written-sounding piano or folk/field singing; no big solos.'},
 {id:'early',wk:4,name:'Early Jazz',yrs:'1910s–1920s',color:'#d4a017',
  traits:['New Orleans / Dixieland: collective improvisation, all front-line horns at once','Chicago school; stride piano (James P. Johnson, Fats Waller)','Louis Armstrong makes the soloist the star','Stiff-ish two-beat feel, banjo/tuba, acoustic-era sound'],
  hear:'Cornet/clarinet/trombone tangling together; or busy left-hand "stride" piano.'},
 {id:'swing',wk:5,name:'Swing',yrs:'mid-1930s–mid-1940s',color:'#2a9d8f',
  traits:['Big bands (10+): sax, trumpet, trombone sections + rhythm section','Written arrangements + improvised solos; riffs and call-and-response between sections','Smooth four-beat feel, walking bass','Ellington, Basie, Goodman; dance music'],
  hear:'Sections playing tight, written lines behind a soloist; steady 4/4 "chunk-chunk".'},
 {id:'bebop',wk:6,name:'Bebop',yrs:'1940s',color:'#e63946',
  traits:['Small combos, not big bands; listening music, not dance music','Fast tempos, long angular chromatic lines','Heads (theme) → solos over the chord changes → head','Parker, Gillespie, Monk, Bud Powell; Afro-Cuban touches (Manteca)'],
  hear:'Dizzying sax/trumpet unison head, then breathless eighth-note solos.'},
 {id:'cool',wk:7,name:'Cool Jazz',yrs:'late 1940s–1950s',color:'#4a7fb5',
  traits:['Relaxed, lighter tone, less vibrato; "Birth of the Cool" (Miles + Gil Evans)','Arranged, often classical influence, new instruments (French horn, tuba, flute)','West Coast: Mulligan, Brubeck; odd meters (Take Five = 5/4, Blue Rondo = 9/8)'],
  hear:'Soft, composed, spacious — contrapuntal lines, understatement.'},
 {id:'hardbop',wk:8,name:'Hard Bop',yrs:'mid-1950s–1960s',color:'#7b2d8e',
  traits:['Reaction to cool: harder-driving, blues, gospel, soul','Art Blakey, Horace Silver, Clifford Brown–Max Roach, Sonny Rollins','Strong bass/drums, Latin and blues flavours (Señor Blues)','Kind of Blue (1959): modal jazz — scales, not rapid chord changes'],
  hear:'Punchy swing, bluesy "church" phrasing, a hot rhythm section pushing the soloist.'},
 {id:'avant',wk:9,name:'Avant-Garde',yrs:'1960s–1970s',color:'#264653',
  traits:['Free improvisation: free of preset chord progressions, sometimes of key/tempo','Ornette Coleman (Free Jazz, 1960), Coltrane, Cecil Taylor','Drummer is no longer just a timekeeper','Intensity, sound textures and mood over catchy melody'],
  hear:'No obvious chord loop or steady pulse; shrieks, density, collective improv.'},
 {id:'fusion',wk:10,name:'Jazz-Rock Fusion',yrs:'late 1960s–1980s',color:'#f4722b',
  traits:['Electric instruments: electric piano, guitar, bass, synthesizer','Rock/funk backbeat and straight (not swung) eighth notes','Miles Davis Bitches Brew (1970); Weather Report, Herbie Hancock, Mahavishnu','Long grooves over vamps'],
  hear:'Electric keys, wah/fuzz, funky repeating bass line, rock drums.'}
];

// [era, folder, file, title, who (only where certain), note, fuzzy?]
const T = [
 ['origins','WK3 Origins','Hunter\'s Dance.mp3',"Hunter's Dance",'', 'Short folk/rural dance piece — pre-jazz roots.'],
 ['origins','WK3 Origins','Julie Ann Johnson.mp3','Julie Ann Johnson','', 'Early folk/blues-style roots material.'],
 ['origins','WK3 Origins','Maple Leaf Rag SJ.mp3','Maple Leaf Rag (SJ)','Scott Joplin (composer, 1899)','Ragtime: written, syncopated right hand over steady left hand. SJ vs JRM — compare how rigid vs loose the playing is.'],
 ['origins','WK3 Origins','Maple Leaf Rag JRM.mp3','Maple Leaf Rag (JRM)','Jelly Roll Morton','Same tune, jazzier treatment — hear the added looseness.'],
 ['origins','WK3 Origins','Memphis Blues.mp3','Memphis Blues','W. C. Handy (composer, 1912)','Blues form meets dance band.'],
 ['origins','WK3 Origins','Soon One Mornin\' (Death Come A-Creepin\' In My Room).mp3',"Soon One Mornin'",'', 'Spiritual / blues roots; call-and-response vocal.'],
 ['early','WK4 Early Jazz','Dixie Jazz Band One-Step.mp3','Dixie Jazz Band One-Step','Original Dixieland Jazz Band, 1917','First jazz record era (1917): collective improvisation.'],
 ['early','WK4 Early Jazz','Alligator Hop.mp3','Alligator Hop','King Oliver\'s Creole Jazz Band, 1923','Classic New Orleans collective improv; Armstrong is the 2nd cornet.'],
 ['early','WK4 Early Jazz','West End Blues.mp3','West End Blues','Louis Armstrong & his Hot Five, 1928','Famous unaccompanied trumpet cadenza opening; the soloist as star.'],
 ['early','WK4 Early Jazz','Weather Bird.mp3','Weather Bird','Louis Armstrong & Earl Hines, 1928','Trumpet–piano duet: two virtuosos trading ideas.'],
 ['early','WK4 Early Jazz','Reckless Blues.mp3','Reckless Blues','Bessie Smith (with Louis Armstrong), 1925','Classic blues singing with a cornet answering her.'],
 ['early','WK4 Early Jazz','Riverboat Shuffle.mp3','Riverboat Shuffle','Bix Beiderbecke (Chicago school)','Cooler, lyrical cornet tone vs Armstrong\'s heat.'],
 ['early','WK4 Early Jazz','Wolverine Blues.mp3','Wolverine Blues','Jelly Roll Morton','Written sections + improvisation, planned New Orleans style.'],
 ['early','WK4 Early Jazz','Carolina Shout.mp3','Carolina Shout','James P. Johnson','Stride piano: bass note–chord "oom-pah" left hand, flashy right.'],
 ['early','WK4 Early Jazz','Handful Of Keys.mp3','Handful of Keys','Fats Waller','Stride at high speed.'],
 ['early','WK4 Early Jazz','Honky Tonk Train Blues.mp3','Honky Tonk Train Blues','Meade Lux Lewis','Boogie-woogie: repeating left-hand pattern, blues piano.'],
 ['swing','WK5 Swing','Taxi War Dance.mp3','Taxi War Dance','Count Basie, 1939','Riffing sections, Basie\'s sparse piano, light rhythm section.'],
 ['swing','WK5 Swing','Harlem Airshaft.mp3','Harlem Airshaft','Duke Ellington, 1940','Ellington layering: sounds of an airshaft built from sections.'],
 ['swing','WK5 Swing','Jack the Bear.mp3','Jack the Bear','Duke Ellington, 1940','Showcases bassist Jimmy Blanton.'],
 ['swing','WK5 Swing','Black and Tan Fantasy.mp3','Black and Tan Fantasy','Duke Ellington','Growl trumpet/trombone, blues mood.'],
 ['swing','WK5 Swing','Take The A Train.mp3','Take the A Train','Duke Ellington (Billy Strayhorn)','Ellington\'s theme; swing at its most refined.'],
 ['swing','WK5 Swing','I\'ve Got It Bad and That Ain\'t Good.mp3',"I've Got It Bad…",'Duke Ellington (vocal: Ivie Anderson)','Ballad with big-band backing.'],
 ['swing','WK5 Swing','Transbluency.mp3','Transbluency','Duke Ellington, 1946','Wordless vocal as another instrument.'],
 ['swing','WK5 Swing','Flying Home.mp3','Flying Home','Lionel Hampton, 1942','Riffing hit; honking tenor solo (Illinois Jacquet).'],
 ['swing','WK5 Swing','Lester Leaps In.mp3','Lester Leaps In','Count Basie combo (Lester Young), 1939','Young\'s relaxed, floating tenor — a bridge toward bebop and cool.'],
 ['swing','WK5 Swing','Walkin\' and Swingin\'.mp3',"Walkin' and Swingin'",'Andy Kirk\'s Clouds of Joy','Territory band swing; Mary Lou Williams arranging/piano.'],
 ['swing','WK5 Swing','Swing Brother Swing.mp3','Swing Brother Swing','', 'Swing-era dance band.'],
 ['swing','WK5 Swing','Back in Your Own Back Yard.mp3','Back in Your Own Back Yard','', 'Pop standard swung.'],
 ['swing','WK5 Swing','Till Tom Special.mp3','Till Tom Special','', 'Swing-era riff tune.'],
 ['swing','WK5 Swing','Tiger Rag.mp3','Tiger Rag','', 'Early-jazz warhorse — hear how a swing-era treatment differs from Dixieland.'],
 ['bebop','WK6 Be Bop','Parker\'s Mood.mp3',"Parker's Mood",'Charlie Parker, 1948','Slow blues — bebop vocabulary at a ballad tempo.'],
 ['bebop','WK6 Be Bop','Things To Come.mp3','Things to Come','Dizzy Gillespie big band, 1946','Bebop language in a big band.'],
 ['bebop','WK6 Be Bop','Manteca.mp3','Manteca','Dizzy Gillespie (Chano Pozo), 1947','Afro-Cuban jazz: congas + bebop.'],
 ['bebop','WK6 Be Bop','Leap Frog.mp3','Leap Frog','', 'Fast bop tune.'],
 ['bebop','WK6 Be Bop','Get Happy.mp3','Get Happy','', 'Standard played in bop style.'],
 ['bebop','WK6 Be Bop','Index.mp3','Index','', 'Small-combo bop.'],
 ['bebop','WK6 Be Bop','It Never Entered My Mind.mp3','It Never Entered My Mind','', 'Ballad: bop-era harmony, slow tempo.'],
 ['cool','WK7 Cool Jazz','Subconcious Lee.mp3','Subconscious-Lee','Lee Konitz / Lennie Tristano school','Long, even lines; cool, cerebral alto.'],
 ['cool','WK7 Cool Jazz','Boplicity.mp3','Boplicity','Miles Davis nonet (Gil Evans), 1949','Birth of the Cool: French horn, tuba, soft blended arrangement.'],
 ['cool','WK7 Cool Jazz','Walkin\' Shoes.mp3',"Walkin' Shoes",'Gerry Mulligan Quartet','Pianoless quartet; contrapuntal sax + trumpet.'],
 ['cool','WK7 Cool Jazz','Take Five.mp3','Take Five','Dave Brubeck Quartet, 1959','5/4 meter. Count it: 1-2-3-4-5.'],
 ['cool','WK7 Cool Jazz','Blue Rondo A La Turk.mp3','Blue Rondo à la Turk','Dave Brubeck Quartet','9/8 grouped 2+2+2+3, then swings in 4/4.'],
 ['cool','WK7 Cool Jazz','You Don\'t Know What Love Is.mp3',"You Don't Know What Love Is",'', 'Ballad, relaxed.'],
 ['cool','WK7 Cool Jazz','No Figs.mp3','No Figs','', 'Cool-school writing.'],
 ['cool','WK7 Cool Jazz','Improvisation.mp3','Improvisation','', 'Improvisation exercise/demo.'],
 ['hardbop','WK8 Hard Bop','Blue Seven.mp3','Blue Seven','Sonny Rollins, 1956','Thematic improvisation: solo built from motives of the head.'],
 ['hardbop','WK8 Hard Bop','Senor Blues.mp3','Señor Blues','Horace Silver, 1956','Latin-tinged hard bop blues, gospel/soul feel.'],
 ['hardbop','WK8 Hard Bop','Gregory Is Here.mp3','Gregory Is Here','Horace Silver (1960)','Funky, gospel-influenced piano trio+horns.'],
 ['hardbop','WK8 Hard Bop','Get Happy CB.mp3','Get Happy (CB)','Clifford Brown (Brown–Roach)','Brilliant, warm trumpet at fast tempo.'],
 ['hardbop','WK8 Hard Bop','Blue In Green.mp3','Blue in Green','Miles Davis, Kind of Blue (1959)','Modal ballad: Bill Evans harmony.'],
 ['hardbop','WK8 Hard Bop','Mr. Walker.mp3','Mr. Walker','', 'Hard bop swing.'],
 ['hardbop','WK8 Hard Bop','Two Bass Hit.mp3','Two Bass Hit','', 'Bebop-era tune, hard-bop setting.'],
 ['hardbop','WK8 Hard Bop','The Egyptian.mp3','The Egyptian','', 'Long track — listen for soloist order.'],
 ['hardbop','WK8 Hard Bop','Kiss And Run.mp3','Kiss and Run','', 'Hard bop.'],
 ['avant','WK9 Avant-Garde','Dee Dee (Excerpt).mp3','Dee Dee (excerpt)','', 'Free-leaning.'],
 ['avant','WK9 Avant-Garde','Your Lady.mp3','Your Lady','', '1960s modern jazz.'],
 ['avant','WK9 Avant-Garde','Jitney #2.mp3','Jitney #2','', '1960s/70s modern jazz.'],
 ['avant','WK9 Avant-Garde','Solar.mp3','Solar','', 'Check: pulse? chord loop?'],
 ['avant','WK9 Avant-Garde','Prince Of Darkness.mp3','Prince of Darkness','Wayne Shorter (composer)','Miles Davis Quintet-era writing.'],
 ['avant','WK9 Avant-Garde','First Take.mp3','First Take','', 'Longest track; track the intensity arc.'],
 ['avant','WK9 Avant-Garde','Civilization Day.mp3','Civilization Day','', 'Modern jazz.'],
 ['avant','WK9 Avant-Garde','Inconabular.mp3','Inconabular','', 'Short free piece.'],
 ['fusion','WK2 Jazz Definitions - The Big Picture','Miles Runs the Voodoo Down.mp3','Miles Runs the Voodoo Down','Miles Davis, Bitches Brew (1970)','Electric piano, rock-funk groove, long vamp.'],
 ['fusion','WK2 Jazz Definitions - The Big Picture','Birdland.mp3','Birdland','Weather Report (Heavy Weather, 1977)','Synth + electric bass; straight-eighth funk feel.'],
 ['hardbop','WK2 Jazz Definitions - The Big Picture','Flamenco Sketches.mp3','Flamenco Sketches','Miles Davis, Kind of Blue (1959)','Modal: five scales, each improvised on. Genre border: cool/hard bop/modal.','fuzzy']
];

// [term, definition, group, oftenConfused?]
const V = [
 ['Beat','The regular pulse you tap your foot to.','rhythm'],
 ['Tempo','How fast the beat goes.','rhythm'],
 ['Meter','How beats are grouped into measures (e.g. 4/4, 5/4).','rhythm'],
 ['Syncopation','Sounds arranged or stressed in unexpected places — off the expected beat.','rhythm'],
 ['Polyrhythm','Many different rhythms sounding at once.','rhythm'],
 ['Ride rhythm','The timekeeping pattern a jazz drummer plays on the suspended (ride) cymbal.','rhythm'],
 ['Comping','Improvising syncopated chords to support a soloist (pianist/guitarist).','instr'],
 ['Walking bass','Bass playing one note per beat, outlining the chords.','instr'],
 ['Rhythm section','Piano, bass, drums (and often guitar) — not saxophone.','instr'],
 ['Improvisation','Making up music in the moment; strictly, jazz needs it.','core'],
 ['Chord','Three or more notes sounding at the same time.','harmony',true],
 ['Chord progression','A sequence of chords.','harmony'],
 ['Song form','A repeating cycle of chord progressions/sections that organizes a piece (e.g. 12-bar blues, 32-bar AABA).','harmony',true],
 ['32-bar standard form','AABA: two matching A sections, a contrasting bridge (B), then A again.','harmony'],
 ['12-bar blues','Three 4-bar phrases (statement, repeat, answer).','harmony'],
 ['Call and response','One voice/section "calls", another answers — African-rooted.','origins'],
 ['Riff','Short repeated melodic figure, key to swing-band writing.','swing'],
 ['Collective improvisation','Several front-line horns improvising simultaneously (New Orleans style).','early'],
 ['Stride','Piano style: bass note/chord alternating "oom-pah" left hand with ornate right hand.','early'],
 ['Head','The composed theme at start/end of a performance (bebop and later).','bebop'],
 ['Modal jazz','Improvising on scales ("modes") rather than rapidly changing chords (Kind of Blue).','hardbop'],
 ['Free jazz','Improvisation not tied to preset chord progressions (Ornette Coleman, 1960).','avant'],
 ['Fusion','Jazz improvisation + rock/funk rhythms and electric instruments.','fusion']
];

/* People: [name, era, instrument, placeId (home base), born/raised, one-line fact, extra eras?] */
const PEOPLE = [
 ['Scott Joplin','origins','piano','sedalia','Texas / Missouri','Composed "Maple Leaf Rag" (1899), the best-known ragtime piece.'],
 ['W. C. Handy','origins','trumpet / composer','memphis','Alabama / Memphis','Published "Memphis Blues" (1912); called the "Father of the Blues".'],
 ['Buddy Bolden','origins','cornet','neworleans','New Orleans','Legendary early New Orleans cornetist, often called the first jazz musician.'],
 ['Jelly Roll Morton','early','piano / composer','neworleans','New Orleans','Pianist-composer who blended ragtime, blues and written arrangements; led the Red Hot Peppers.'],
 ['King Oliver','early','cornet','chicago','New Orleans → Chicago','Led the Creole Jazz Band (1923), with young Louis Armstrong as second cornet.'],
 ['Louis Armstrong','early','trumpet / vocals','chicago','New Orleans → Chicago → New York','Made the improvised solo the centre of jazz; Hot Five & Hot Seven recordings (1925–28).'],
 ['Bix Beiderbecke','early','cornet','chicago','Davenport, Iowa → Chicago','Chicago-school cornetist with a soft, lyrical tone.'],
 ['Bessie Smith','early','vocals','newyork','Chattanooga → New York','"Empress of the Blues"; recorded with Louis Armstrong in 1925.'],
 ['James P. Johnson','early','piano','newyork','New Jersey → Harlem','Father of stride piano; "Carolina Shout".'],
 ['Fats Waller','early','piano / organ','newyork','Harlem','Stride pianist and entertainer; student of James P. Johnson.'],
 ['Earl Hines','early','piano','chicago','Pittsburgh → Chicago','Pianist with a "trumpet-style" right hand; duets with Armstrong in 1928.'],
 ['Duke Ellington','swing','piano / bandleader','newyork','Washington, D.C. → Harlem','Composer-bandleader; Cotton Club orchestra in the late 1920s; wrote for individual players\' voices.'],
 ['Count Basie','swing','piano / bandleader','kansascity','New Jersey → Kansas City','Riff-based Kansas City swing; sparse piano and a light, driving rhythm section.'],
 ['Benny Goodman','swing','clarinet','chicago','Chicago','"King of Swing"; led popular, racially integrated small groups with Teddy Wilson and Lionel Hampton.'],
 ['Lester Young','swing','tenor sax','kansascity','Mississippi → Kansas City','Relaxed, floating tenor sound that influenced bop and cool jazz.'],
 ['Coleman Hawkins','swing','tenor sax','newyork','St. Joseph, Missouri → New York','Made the tenor sax a jazz solo instrument; "Body and Soul" (1939).'],
 ['Charlie Parker','bebop','alto sax','newyork','Kansas City → New York','Co-founder of bebop; "Bird". Dazzling speed and harmonic invention.'],
 ['Dizzy Gillespie','bebop','trumpet','newyork','Cheraw, S. Carolina → New York','Co-founder of bebop; brought Afro-Cuban rhythm into jazz ("Manteca").'],
 ['Thelonious Monk','bebop','piano','newyork','North Carolina → New York','Angular, percussive piano; house pianist at Minton\'s Playhouse.'],
 ['Bud Powell','bebop','piano','newyork','New York','Defined bebop piano: fast right-hand lines, sparse left hand.'],
 ['Miles Davis','cool','trumpet','newyork','Alton, Illinois → New York','Led "Birth of the Cool" (1949), Kind of Blue (1959) and Bitches Brew (1970): three eras.'],
 ['Gil Evans','cool','arranger','newyork','Toronto-born → New York','Arranger of Birth of the Cool and later Miles Davis orchestral albums.'],
 ['Gerry Mulligan','cool','baritone sax','losangeles','New York → Los Angeles','Led the pianoless quartet that defined West Coast cool.'],
 ['Dave Brubeck','cool','piano','sanfrancisco','Concord, California','Quartet explored odd meters; "Take Five" (5/4).'],
 ['Lee Konitz','cool','alto sax','newyork','Chicago → New York','Cool-school alto saxophonist, Lennie Tristano student.'],
 ['Art Blakey','hardbop','drums','newyork','Pittsburgh → New York','Led the Jazz Messengers, a school for hard bop.'],
 ['Horace Silver','hardbop','piano','newyork','Connecticut → New York','Funky, gospel-tinged hard bop pianist-composer ("Señor Blues").'],
 ['Clifford Brown','hardbop','trumpet','philly','Wilmington, Delaware → Philadelphia','Warm, virtuosic trumpeter; co-led the Brown–Roach Quintet.'],
 ['Max Roach','hardbop','drums','newyork','New York','Bebop drummer; co-led the Brown–Roach Quintet.'],
 ['Sonny Rollins','hardbop','tenor sax','newyork','New York','Master of thematic improvisation ("Blue Seven", Saxophone Colossus 1956).'],
 ['John Coltrane','avant','tenor / soprano sax','philly','North Carolina → Philadelphia → New York','"Giant Steps" (1959), "A Love Supreme" (1965); later explored free playing.'],
 ['Ornette Coleman','avant','alto sax','newyork','Fort Worth, Texas → Los Angeles → New York','Free Jazz (1960) gave the movement its name.'],
 ['Cecil Taylor','avant','piano','newyork','New York','Percussive, dense avant-garde piano.'],
 ['Wayne Shorter','avant','tenor / soprano sax','newyork','Newark, New Jersey','Composer in the Miles Davis Quintet ("Prince of Darkness"); co-founded Weather Report.'],
 ['Herbie Hancock','fusion','keyboards','chicago','Chicago → New York','Miles Davis Quintet pianist; pioneered jazz-funk fusion with electric keyboards.'],
 ['Joe Zawinul','fusion','keyboards','newyork','Vienna → New York','Co-founded Weather Report; "Birdland".'],
 ['Chick Corea','fusion','keyboards','newyork','Massachusetts → New York','Played on Bitches Brew; founded Return to Forever.'],
 ['John McLaughlin','fusion','guitar','newyork','England → New York','Led the Mahavishnu Orchestra; played on Bitches Brew.'],
 ['Billie Holiday','swing','vocals','newyork','Baltimore → Harlem','Singer whose behind-the-beat phrasing made every song personal; recorded with Lester Young.'],
 ['Ella Fitzgerald','swing','vocals','newyork','Virginia → Yonkers → Harlem','"First Lady of Song"; virtuoso scat singer.'],
 ['Art Tatum','swing','piano','newyork','Toledo, Ohio → New York','Piano virtuoso whose speed and harmony astonished other musicians.'],
 ['Dexter Gordon','bebop','tenor sax','losangeles','Los Angeles → New York','One of the first major bebop tenor saxophonists.'],
 ['Stan Getz','cool','tenor sax','newyork','Philadelphia → New York','Light-toned tenor in the Lester Young line; later popularised bossa nova.'],
 ['Bill Evans','hardbop','piano','newyork','New Jersey → New York','Pianist on Kind of Blue; his trio with Scott LaFaro made bass and drums equal partners.']
];

/* Places: [id, name, lat, lon, eras, fact] */
const PLACES = [
 ['sedalia','Sedalia, Missouri',38.70,-93.23,['origins'],'Ragtime centre where Scott Joplin worked; Maple Leaf Rag published here (1899).'],
 ['memphis','Memphis, Tennessee',35.15,-90.05,['origins'],'W. C. Handy\'s blues base; Beale Street.'],
 ['neworleans','New Orleans, Louisiana',29.95,-90.07,['origins','early'],'Birthplace of New Orleans jazz: brass bands, Creole and Black traditions mixing in a port city.'],
 ['chicago','Chicago, Illinois',41.88,-87.63,['early','swing','fusion'],'After 1917 New Orleans players migrated north; King Oliver and Armstrong; "Chicago school"; Benny Goodman\'s home.'],
 ['kansascity','Kansas City, Missouri',39.10,-94.58,['swing','bebop'],'Riff-driven swing, long jam sessions; Basie, Lester Young and young Charlie Parker.'],
 ['newyork','New York City (Harlem, 52nd St.)',40.81,-73.95,['early','swing','bebop','cool','hardbop','avant','fusion'],'Harlem stride and Ellington\'s Cotton Club; Minton\'s Playhouse for bebop (1940s); the centre of modern jazz.'],
 ['philly','Philadelphia, Pennsylvania',39.95,-75.17,['hardbop','avant'],'Hard-bop and Coltrane\'s formative years.'],
 ['losangeles','Los Angeles, California',34.05,-118.24,['cool'],'West Coast cool: Gerry Mulligan Quartet, Chet Baker; also a stop for Ornette Coleman.'],
 ['sanfrancisco','San Francisco Bay Area',37.77,-122.42,['cool'],'Dave Brubeck\'s Bay Area base; college-circuit audiences for cool jazz.']
];

/* Influence: [from, to, how]. `from`/`to` are person names, era ids, or short topic names. */
const INFL = [
 ['Scott Joplin','Jelly Roll Morton','Ragtime syncopation fed Morton\'s early jazz piano.'],
 ['King Oliver','Louis Armstrong','Mentor in New Orleans and Chicago; Armstrong played second cornet in his band.'],
 ['Louis Armstrong','swing','His improvised solos and swinging phrasing set the model for later horn players.'],
 ['James P. Johnson','Fats Waller','Teacher/student: stride piano.'],
 ['Lester Young','cool','Relaxed, light tone anticipated cool jazz saxophone.'],
 ['Charlie Parker','Miles Davis','Davis played in Parker\'s quintet in the late 1940s before leading Birth of the Cool.'],
 ['Dizzy Gillespie','Afro-Cuban jazz','Teamed with conga player Chano Pozo for "Manteca" (1947).'],
 ['Gil Evans','Miles Davis','Arrangements for Birth of the Cool (1949) shaped cool jazz.'],
 ['bebop','hardbop','Hard bop kept bebop\'s speed and harmony but added blues and gospel feeling.'],
 ['Miles Davis','John Coltrane','Coltrane was a member of Miles\' quintet and played on Kind of Blue (1959), which popularised modal jazz.'],
 ['Ornette Coleman','avant','Free Jazz (1960) became the model for improvisation without preset chords.'],
 ['John Coltrane','avant','Late-1960s Coltrane influenced a generation of free players.'],
 ['Miles Davis','fusion','Bitches Brew (1970) opened the fusion era; many sidemen later led their own fusion bands.'],
 ['Miles Davis','Weather Report','Zawinul and Shorter both worked with Miles before co-founding Weather Report.'],
 ['boogie-woogie','rock and roll','Repeating left-hand boogie bass lines fed early rock-and-roll piano.']
];

/* Legacy / "how it shows up in other songs". [topic, fact] */
const LEGACY = [
 ['12-bar blues','The 12-bar blues form underlies countless jazz tunes (e.g. "Parker\'s Mood", "Señor Blues") and early rock and roll.'],
 ['"I Got Rhythm" changes','Bebop players reused the chords of "I Got Rhythm" for many new tunes — a practice called writing a contrafact.'],
 ['Take Five','Its 5/4 groove made odd meters familiar in popular music.'],
 ['Birdland','Weather Report\'s tune was later covered with vocals by The Manhattan Transfer.'],
 ['Kind of Blue','Modal ideas from this album spread through later jazz and rock improvisation.'],
 ['Stride piano','The strong left-hand bass-chord pattern fed later jazz piano and swing rhythm sections.'],
 ['Walking bass','Introduced in swing, still the default bass style in straight-ahead jazz.']
];

/* Era-ordering questions use this order. */
const ERA_ORDER = ERAS.map(e=>e.id);

const ERA = Object.fromEntries(ERAS.map(e=>[e.id,e]));
const PLACE = Object.fromEntries(PLACES.map(p=>[p[0],p]));
/* Artist corrections taken from the textbook listening guides in the lecture PDFs. */
const FIX = {
 'Flying Home':['Ella Fitzgerald, 1945','Scat-singing showcase on the Lionel Hampton band hit.'],
 'Back in Your Own Back Yard':['Billie Holiday with Lester Young, 1938','Holiday\'s relaxed phrasing; Young answers on tenor.'],
 'Tiger Rag':['Art Tatum, 1933','Solo piano virtuosity: stride at blinding speed.'],
 "I've Got It Bad…":['Duke Ellington (Johnny Hodges, alto sax; vocal Ivie Anderson)',null],
 'Leap Frog':['Charlie Parker and Dizzy Gillespie, 1950','Fast bop; alto and trumpet trade short phrases with drummer Buddy Rich.'],
 'Get Happy':['Bud Powell, 1950','Bebop piano trio: racing right-hand lines.'],
 'Index':['Dexter Gordon and Fats Navarro, 1947','Tenor and trumpet bop quintet.'],
 'It Never Entered My Mind':['Stan Getz, 1957','Ballad with a soft, breathy tenor tone.'],
 'Improvisation':['Stan Kenton, featuring Lee Konitz, 1952','Modern big band; includes a passage with no preset melody or chords.'],
 'Gregory Is Here':['Horace Silver and the Brecker Brothers, 1972','Funky, syncopated piano under fluegelhorn and sax.'],
 'Get Happy (CB)':['Clifford Brown, J. J. Johnson, Jimmy Heath, 1953','Three-horn hard bop at a fast tempo.'],
 'Mr. Walker':['Wes Montgomery, 1960','Guitar melody voiced in octaves.'],
 'Two Bass Hit':['Miles Davis Sextet (Cannonball Adderley, John Coltrane), 1958','Alto and tenor solos back to back.'],
 'The Egyptian':['Art Blakey and His Jazz Messengers, 1964','Three horns over Blakey\'s drums; Wayne Shorter, Lee Morgan, Cedar Walton solos.'],
 'Dee Dee (excerpt)':['Ornette Coleman Trio, 1965','Sax, bass and drums — no piano.'],
 'Jitney #2':['Cecil Taylor, 1974','Solo piano: clusters, tremolos, no steady pulse.'],
 'Solar':['Bill Evans, Scott LaFaro, Paul Motian, 1961','Piano trio as a three-way conversation.'],
 'Prince of Darkness':['Miles Davis Quintet (Wayne Shorter), 1967','Loose, shifting accompaniment under trumpet and tenor.'],
 'Riverboat Shuffle':['Bix Beiderbecke and Frankie Trumbauer, 1927',null],
 'West End Blues':['Louis Armstrong and Earl Hines, 1928',null]
};
for(const r of T){const f=FIX[r[3]];if(f){r[4]=f[0];if(f[1])r[5]=f[1]}}
const TRACKS = T.map(([era,folder,file,title,who,note,fz])=>({era,title,who,note,fuzzy:!!fz,id:folder+'/'+file,src:'audio/'+encodeURIComponent(folder)+'/'+encodeURIComponent(file)}));

/* Streaming links: search deep links need no login. */
const linkYT = q => 'https://music.youtube.com/search?q='+encodeURIComponent(q);
const linkSP = q => 'https://open.spotify.com/search/'+encodeURIComponent(q);
const trackQuery = t => (t.title.replace(/\s*\(.*?\)\s*/g,' ').replace('…','').trim()+' '+(t.who||'').split(/[,(]/)[0]).trim();
