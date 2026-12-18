/* Listening guides: timed cues per course track.
   Timings come from the textbook listening guides in the lecture PDFs (via OCR); wording is condensed.
   Only cues that were legible are kept, so guides are partial. Instruments use ids from INSTRUMENTS in stage.js. */
const GUIDES = {
 'WK2 Jazz Definitions - The Big Picture/Birdland.mp3': {by:'Weather Report',year:1977,ins:['synth','epiano','ebass','tenor','soprano','drums','vocal'],cues:[
  ['0:00','First theme: bass notes on the Arp synthesizer, played three times'],['0:20','Second theme, four times: bass-guitar overtones, piano harmonising'],
  ['0:43','Third theme: piano, tenor sax and Oberheim synthesizer'],['0:56','Interlude'],['1:03','Fourth theme: synthesizer and piano in unison, four times'],
  ['1:32','Fifth theme: tenor sax in its upper register with synthesizer'],['1:46','Bass guitar plays alone'],['2:00','Main theme begins; it is repeated six times, building each time'],
  ['2:38','Bass guitar, voice, synthesizer and high-hat over one sustained chord'],['2:49','Synthesizer plays a new theme three times in the bass register'],
  ['3:08','Eight descending chords, played seven times'],['3:29','Cool-down passage'],['3:48','Synth repeats the first theme under the bass guitar melody'],
  ['4:00','Third theme returns, loud, like a big band'],['4:24','Main theme: sax, piano and synthesizer with bass-guitar decorations'],['4:49','Voice joins the repeating theme']]},
 'WK4 Early Jazz/Dixie Jazz Band One-Step.mp3': {by:'Original Dixieland Jazz Band',year:1917,ins:['cornet','clarinet','trombone','piano','drums'],cues:[
  ['0:00','First theme'],['0:07','First theme repeats with a different ending'],['0:15','Second theme'],['0:30','First and second themes repeat'],
  ['1:16','Third theme'],['1:48','Third theme repeats'],['2:03','Third theme again'],['2:18','Third theme, different ending']]},
 'WK4 Early Jazz/Alligator Hop.mp3': {by:"King Oliver's Creole Jazz Band",year:1923,ins:['cornet','clarinet','trombone','piano','banjo','drums'],cues:[
  ['0:00','Trombone slides up into the downbeat'],['0:05','A-section (16 bars)'],['0:21','Two cornets in harmony while clarinet weaves an obbligato'],
  ['0:34','Clarinet plays a descending arpeggio'],['0:38','Two cornets and clarinet in harmony'],['0:45','Break: clarinet'],['0:51','Break: clarinet, ascending arpeggio'],
  ['1:08','Break: clarinet'],['1:13','A-section (16 bars)'],['1:26','Clarinet descending arpeggio'],['1:36','Break: piano'],['1:39','Sax solo resumes; drummer on woodblock'],
  ['1:42','Piano solo break, double-time, ended by a cymbal crash'],['1:47','B-section (16 bars)'],['1:59','Break: slap-tongued saxophone'],
  ['2:04','Cornet lead-in with a flutter/growl tone'],['2:10','Descending smear by growling trombone'],['2:16','Break: two cornets and trombone in harmony']]},
 'WK4 Early Jazz/West End Blues.mp3': {by:'Louis Armstrong and Earl Hines',year:1928,ins:['trumpet','clarinet','trombone','piano','banjo','drums','vocal'],cues:[
  ['0:00','Introduction: Armstrong\'s unaccompanied trumpet'],['0:13','Full band plays a chord'],['0:16','First chorus: a slow 12-bar blues'],['0:50','Second chorus'],['2:00','Fourth chorus']]},
 'WK4 Early Jazz/Riverboat Shuffle.mp3': {by:'Bix Beiderbecke and Frankie Trumbauer',year:1927,ins:['cornet','clarinet','trombone','alto','piano','guitar','drums'],cues:[
  ['0:00','Introduction (4 bars)'],['0:05','New band figure, answered by guitar, then a cymbal crash'],['0:22','Cornet leads while clarinet and saxophone embellish'],
  ['0:32','Cornet, clarinet and saxophone weave lines around each other'],['0:38','Break filled by a piano flourish'],['0:41','Band returns'],['0:56','Break lets the cornet begin its solo'],
  ['1:00','Bix Beiderbecke cornet solo'],['1:36','Low trombone answers the band figure'],['1:44','Collective improvisation'],['1:48','Ensemble plays the opening phrases, answered by cymbal'],
  ['2:26','Break: horns in harmony'],['2:31','Break: cornet improvises'],['2:36','Break: comic ("hokum") saxophone'],['2:47','Collective improvisation'],
  ['2:55','Cornet rips up to a high note'],['2:57','Whole band improvises collectively, Beiderbecke leading']]},
 'WK4 Early Jazz/Reckless Blues.mp3': {by:'Bessie Smith and Louis Armstrong',year:1925,ins:['vocal','cornet','organ'],cues:[
  ['0:00','Introduction'],['0:14','Smith begins singing'],['0:57','Smith sings a new chorus'],['1:31','Improvised cornet fill'],['2:41','Cornet gets fancy, double-timing its line']]},
 'WK5 Swing/Taxi War Dance.mp3': {by:'Count Basie and Lester Young',year:1939,ins:['trumpet','trombone','tenor','piano','guitar','bass','drums'],cues:[
  ['0:17','Boogie-woogie piano figure returns'],['0:45','Trumpets punctuate in unison with piano'],['0:46','Second chorus: Dicky Wells trombone solo'],
  ['1:23','Trombones call, trumpets respond'],['1:27','Buddy Tate tenor sax solo'],['1:32','Trombones call, trumpets respond'],['1:55','Buddy Tate tenor sax solo continues'],
  ['2:36','Basie solo break'],['2:38','Lester Young solo break'],['2:42','Sticks on snare drum alone'],['2:47','High-hat cymbals "chick" shut']]},
 'WK5 Swing/Harlem Airshaft.mp3': {by:'Duke Ellington big band',year:1940,ins:['trumpet','trombone','clarinet','alto','tenor','baritone','piano','guitar','bass','drums'],cues:[
  ['0:16','Saxophones play a simple unison melody; muted trumpets repeat a background figure'],['1:35','Trombones carry the melody'],
  ['1:55','Trumpets join trombones on a sustained tone while the clarinet improvises'],['2:05','Same formula as the first A-section; listen for Barney Bigard\'s blue notes on clarinet'],
  ['2:43','Brass call and saxophones answer repeatedly, clarinet improvising throughout']]},
 'WK5 Swing/Back in Your Own Back Yard.mp3': {by:'Billie Holiday with Lester Young',year:1938,ins:['vocal','trumpet','tenor','piano','guitar','bass','drums'],cues:[
  ['0:12','Vocal chorus (A-A-B-A)'],['1:47','Cup-muted trumpet and tenor sax play a preset figure together'],['2:02','Second A-section']]},
 'WK5 Swing/Flying Home.mp3': {by:'Ella Fitzgerald',year:1945,ins:['vocal','trumpet','trombone','piano','guitar','bass','drums'],cues:[
  ['0:02','Band stops; Fitzgerald scat-sings over the drummer\'s timekeeping'],['0:29','Fitzgerald begins the tune'],['1:05','She sings the same note 12 times, syncopated'],
  ['2:20','She descends step by step, each stop answered by the band'],['2:24','Loud band chord ends the piece']]},
 'WK5 Swing/Tiger Rag.mp3': {by:'Art Tatum',year:1933,ins:['piano'],cues:[
  ['0:00','Introduction'],['0:39','Chorded right-hand melody over stride left hand'],['0:50','Third theme'],['1:00','Break: Tatum shows off his left hand'],
  ['1:24','Second half of the theme'],['1:30','Improvisation builds to a frenzy'],['1:33','Third theme repeats'],['1:42','Break, then more right-hand improvisation'],
  ['1:48','Theme ends with a 3-note riff played seven times'],['1:53','Third theme repeats again'],['2:10','The 3-note riff returns to close']]},
 "WK5 Swing/Walkin' and Swingin'.mp3": {by:'Andy Kirk and His Twelve Clouds of Joy (Mary Lou Williams)',year:1936,ins:['trumpet','trombone','alto','tenor','piano','guitar','bass','drums'],cues:[
  ['0:11','Saxophones play the theme as brass punctuate'],['0:22','Brass lead; saxes respond'],['0:33','Saxophones play the theme again'],
  ['0:46','One trumpet and three saxophones play a boppish line'],['1:51','Dick Wilson tenor saxophone solo'],['2:45','Brass riff calls, saxes answer']]},
 "WK6 Be Bop/Parker's Mood.mp3": {by:'Charlie Parker',year:1948,ins:['alto','piano','bass','drums'],cues:[
  ['0:00','Alto sax introduction over a sustained piano chord'],['0:05','Piano finishes the intro; bass walks, drummer on ride cymbal'],['0:16','First chorus: Parker\'s melody poses a question, then an answer'],
  ['0:37','Parker plays a very ornate line'],['1:29','Piano solo: light and delicate'],['2:46','Parker restates the introductory phrase'],['2:51','Piano concludes, leaving the piece unresolved']]},
 'WK6 Be Bop/Leap Frog.mp3': {by:'Charlie Parker and Dizzy Gillespie',year:1950,ins:['alto','trumpet','piano','bass','drums'],cues:[
  ['0:00','Introduction by drummer Buddy Rich'],['0:04','First chorus: Charlie Parker alto sax solo'],['0:27','Second chorus: Dizzy Gillespie trumpet solo'],
  ['0:51','Third chorus: Parker and Gillespie trade four-measure phrases'],['1:14','Fourth chorus: trading continues'],['1:38','Fifth chorus: trading with Buddy Rich drum solos']]},
 'WK6 Be Bop/Get Happy.mp3': {by:'Bud Powell',year:1950,ins:['piano','bass','drums'],cues:[
  ['0:00','Introduction'],['0:06','First strain of the "Get Happy" melody'],['0:13','Second strain'],['0:19','Bridge'],['1:57','Bridge (during improvisation)'],
  ['2:28','Return to the melody'],['2:34','Final phrase repeated, transposed up'],['2:40','Syncopated chords'],['2:47','Slows down'],['2:48','Ascending arpeggio to finish']]},
 'WK6 Be Bop/Index.mp3': {by:'Dexter Gordon and Fats Navarro',year:1947,ins:['trumpet','tenor','piano','bass','drums'],cues:[
  ['0:00','Trumpet and tenor sax play the theme; piano comping, bass walking'],['0:17','Theme repeats'],['0:34','Dexter Gordon tenor sax solo, much in the style of Lester Young'],
  ['0:53','Saxophone continues'],['1:29','Saxophone continues'],['2:17','Navarro picks an odd note, in the style of Gillespie'],['2:25','Navarro improvises bluesy licks'],['2:43','Theme statement']]},
 'WK7 Cool Jazz/Improvisation.mp3': {by:'Stan Kenton, featuring Lee Konitz',year:1952,ins:['trumpet','trombone','alto','tenor','baritone','guitar','bass','drums'],cues:[
  ['0:23','Written trombone solo, slurred and high; saxophones accompany'],['1:14','Muted trumpets and trombones create a slow rocking motion; texture thickens'],
  ['1:44','Saxophones call'],['1:47','Trombones respond'],['1:53','Trumpets in 5-part harmony'],['2:37','Trombone enters with its own improvisation'],
  ['3:08','Extremely loud, full-band staccato chords shatter the calm'],['3:15','Sustained note on bowed bass'],['3:17','Guitar chording'],['5:00','Guitar stops'],
  ['5:14','Bass trombone begins slurred tones'],['5:24','Three trombones join in a slow line'],['5:35','Triangle rings'],['5:46','Extremely loud band chord'],
  ['5:59','Bombastic, marching full-band chords'],['6:10','High, loud trumpets'],['6:19','Brass play short emphatic notes to end']]},
 'WK8 Hard Bop/The Egyptian.mp3': {by:'Art Blakey and His Jazz Messengers',year:1964,ins:['trumpet','trombone','tenor','piano','bass','drums'],cues:[
  ['0:35','A-section of the theme'],['0:56','Bridge'],['0:59','Horns state the second phrase of the bridge, answered by Blakey'],['1:19','A-section repeats'],
  ['3:23','Solo introduced by a press-roll on snare drum'],['4:28','Wayne Shorter (tenor) plays staccato figures'],['4:59','Trumpet and trombone back-up figures'],
  ['5:13','Lee Morgan trumpet solo, using the upper register'],['6:29','Morgan works one motif seven times, building tension'],['6:53','Morgan answers himself with pinched tones'],
  ['7:03','Fifth chorus: Cedar Walton piano solo'],['7:24','Walton plays around a Middle Eastern scale'],['8:06','Walton repeats a funky line'],['8:51','Sixth chorus: theme returns']]},
 'WK8 Hard Bop/Gregory Is Here.mp3': {by:'Horace Silver and the Brecker Brothers',year:1972,ins:['trumpet','tenor','piano','bass','drums'],cues:[
  ['0:00','Fluegelhorn and saxophone in unison; piano repeats syncopated chords'],['0:14','Fluegelhorn continues the melody; sax and piano play a countermelody'],
  ['1:46','Saxophone improvises swinging melodic figures'],['2:44','Fluegelhorn solo begins, relaxed'],['3:08','Fluegelhorn double-time figures'],['3:48','Double-timing'],['4:03','Piano solo']]},
 'WK8 Hard Bop/Two Bass Hit.mp3': {by:'Miles Davis Sextet: Cannonball Adderley and John Coltrane',year:1958,ins:['trumpet','alto','tenor','piano','bass','drums'],cues:[
  ['0:00','Introduction'],['0:14','B-section'],['0:21','A-section with variations'],['0:28','C-section'],['0:36','D-section'],['1:18','Solo: 3rd chorus'],['1:29','4th chorus'],
  ['2:23','Second soloist: 1st chorus'],['2:33','2nd chorus'],['2:43','3rd chorus'],['3:14','6th chorus'],['3:37','8th chorus'],['4:22','12th chorus'],
  ['4:32','Philly Joe Jones drum solo'],['4:39','Horns play the melody'],['4:57','Drum solo']]},
 'WK8 Hard Bop/Blue In Green.mp3': {by:'Miles Davis and Bill Evans',year:1959,ins:['trumpet','tenor','piano','bass','drums'],cues:[
  ['0:00','Bill Evans plays gently on piano; bass sounds one note per chord'],['0:17','First chorus'],['1:43','Third chorus'],['2:04','Fourth chorus'],['2:25','Fifth chorus'],
  ['2:47','Sixth chorus'],['3:17','Eighth chorus'],['3:27','Ninth chorus'],['4:09','Tenth chorus'],['4:49','Eleventh chorus'],['4:54','Drummer brushes the snare, then drops out; bass drops out'],
  ['5:01','Bass returns, bowing instead of plucking'],['5:04','Twelfth chorus'],['5:16','Conclusion']]},
 'WK8 Hard Bop/Get Happy CB.mp3': {by:'Clifford Brown, J. J. Johnson, Jimmy Heath',year:1953,ins:['trumpet','trombone','tenor','piano','bass','drums'],cues:[
  ['0:04','Melody played by horns in harmony; snare drum fills the pauses'],['0:33','J. J. Johnson trombone solo'],['2:27','Clifford Brown trumpet solo'],['2:54','Trumpet solo continues'],
  ['3:51','Piano solo continues'],['4:19','Melody returns'],['4:40','Final A-section'],['4:48','Drums play a tie-it-up figure']]},
 'WK8 Hard Bop/Mr. Walker.mp3': {by:'Wes Montgomery',year:1960,ins:['guitar','piano','bass','drums'],cues:[
  ['0:00','Guitar, voiced in octaves, with bass'],['0:08','Drummer enters; piano echoes the guitar phrase'],['0:30','Bridge: new theme by guitar, piano and bass'],
  ['0:58','Montgomery improvises a guitar solo'],['2:54','Improvised piano line, voiced in octaves'],['3:05','Octave-voiced piano lines'],['3:24','Bridge'],
  ['4:16','Guitar repeats one syncopated staccato chord while piano improvises'],['4:22','Fade-out as piano improvises']]},
 'WK9 Avant-Garde/Jitney #2.mp3': {by:'Cecil Taylor (solo piano)',year:1974,ins:['piano'],cues:[
  ['0:26','Opening idea again, followed by chords'],['0:31','Rapid broken chords paraphrase the opening idea'],['0:48','Repeated broken chords, trembling (tremolo)'],
  ['0:57','Switches to single notes and offers a new idea'],['1:15','Develops the new idea'],['1:23','Intensity increases'],['1:26','Notes scattered all over the keyboard'],
  ['1:33','Tremolos all over the keyboard'],['2:04','A new idea'],['2:05','Very rapid sprinkling of notes'],['2:13','Cascades of notes in different keys'],
  ['2:27','Bass register answers the treble idea'],['2:43','Intensity builds toward the last climax'],['3:10','Quick trills exchanged between registers'],
  ['3:15','High clusters answer bass figures'],['3:17','A string of pounded tone clusters, ending low'],['3:21','Ends abruptly by restating the opening idea']]},
 'WK9 Avant-Garde/Solar.mp3': {by:'Bill Evans, Scott LaFaro and Paul Motian',year:1961,ins:['piano','bass','drums'],cues:[
  ['0:00','First chorus'],['0:15','Second chorus'],['1:09','Sixth chorus'],['1:36','Eighth chorus: scale-like lines spill into the next chorus'],['1:47','Ninth chorus'],
  ['2:13','Eleventh chorus'],['2:25','Twelfth chorus: LaFaro repeats one bass note ("pedals") for 16 beats'],['3:01','Obvious piano–bass conversation as Evans gets denser'],
  ['3:15','Sixteenth chorus'],['3:48','Piano comping chords deliberately delayed against the beat'],['4:04','Twentieth chorus'],['5:46','LaFaro plays a five-note pattern five times against the meter'],
  ['6:43','Thirty-third chorus: drummer Paul Motian trades choruses with Evans'],['8:05','Fortieth chorus: Evans restates the melody'],['8:30','Ending vamp over two repeating chords'],
  ['8:44','Fade-out with unaccompanied bass repeating a 7-note figure']]},
 'WK9 Avant-Garde/Prince Of Darkness.mp3': {by:'Miles Davis Quintet (Wayne Shorter)',year:1967,ins:['trumpet','tenor','piano','bass','drums'],cues:[
  ['0:00','Theme statement'],['0:23','Trumpet goes higher'],['0:34','Davis solo begins, paraphrasing the tune'],['0:49','Second chorus of Davis solo'],['1:04','Third chorus of Davis solo'],
  ['1:13','High, descending bass line in the pauses of the trumpet solo'],['1:21','Drummer plays small tom-tom'],['1:30','High-hat closing on every other beat, plus rim shots'],
  ['2:05','Seventh chorus of Davis solo'],['2:18','Davis ends by quoting the theme\'s opening phrase'],['2:21','Wayne Shorter saxophone solo starts'],['2:26','Double-stop on bass'],
  ['2:35','Second chorus of sax solo'],['3:04','Fourth chorus of sax solo'],['3:34','Sixth chorus: flurries of notes'],['3:48','Theme returns: trumpet and sax in unison'],
  ['4:04','Herbie Hancock piano solo opens with sustained tones'],['4:18','Second piano chorus: Hancock paraphrases the theme'],['4:34','Third piano chorus'],
  ['4:39','A new idea, repeated four times, moving down each time'],['5:11','A new idea played six times'],['5:31','Theme returns'],['6:21','Bass replies; open high-hat rings']]}
};

/* How each era changed from the one before, and its typical band (instrument ids from stage.js). */
const ERA_BAND = {
 origins:{ins:['piano','banjo','vocal','cornet','tuba','drums'],change:'Before jazz: separate streams. Ragtime is written piano music; blues and work songs are vocal; brass bands march. Little improvisation yet.'},
 early:{ins:['cornet','clarinet','trombone','piano','banjo','tuba','drums'],change:'The streams merge. A front line of cornet, clarinet and trombone improvises together over banjo, tuba and drums. Louis Armstrong then pulls the soloist out in front.'},
 swing:{ins:['trumpet','trombone','alto','tenor','baritone','clarinet','piano','guitar','bass','drums','vocal'],change:'Bands grow to 10+ players in sections. String bass replaces tuba and guitar replaces banjo, so the beat smooths into an even four. Written arrangements frame the solos.'},
 bebop:{ins:['alto','trumpet','piano','bass','drums'],change:'The big band shrinks to a quintet. Tempos jump, harmony gets denser, and the drummer moves timekeeping to the ride cymbal. Music for listening, not dancing.'},
 cool:{ins:['trumpet','alto','baritone','frenchhorn','tuba','trombone','piano','bass','drums'],change:'Same modern harmony, lower temperature: softer tone, less vibrato, careful arrangements, and unusual colours like French horn and tuba. Odd meters appear.'},
 hardbop:{ins:['trumpet','tenor','trombone','piano','bass','drums','guitar'],change:'A swing back toward heat: blues and gospel feeling, heavier drums, funky piano. By 1959 modal jazz replaces fast chord changes with scales.'},
 avant:{ins:['alto','tenor','soprano','trumpet','piano','bass','drums'],change:'Rules loosen. Solos no longer need preset chords; pulse and key can dissolve. Piano is often left out, and bass and drums act as equal voices.'},
 fusion:{ins:['epiano','synth','eguitar','ebass','drums','soprano','trumpet','congas'],change:'Jazz plugs in. Electric piano, synthesizer, electric bass and guitar join; swing rhythm gives way to rock and funk beats over long vamps.'}
};
