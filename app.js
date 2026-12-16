/* ============ EDIT ME ============ */
// Start screen, shown every time the page opens.
const INTRO = {
  text: "Hello! Welcome to the Room, a digital representation of me. Recently I’ve been thinking about how we can assign meaning to an object, or how seemingly arbitrary things can tell a person’s story when placed together. I’ve crafted this room with the intention of telling my story. The goal of the room is for you to explore: click around the room until you find something interesting: there are eight notable interactions. Not everything you click on will have meaning, but most are intentionally placed there and will tell you something about me. Enjoy!",
  cta: "Enter",
};

// Records on the shelves by the couch, left to right, top to bottom. Click one to put it on the record player.
// t = album, a = artist.
const ALBUMS = [
  {src:"albums/01.jpg",t:"Myth",a:"Beach House"},{src:"albums/02.jpg",t:"Charm",a:"Clairo"},{src:"albums/03.jpg",t:"Immunity",a:"Clairo"},{src:"albums/04.jpg",t:"Women in Music Pt. III",a:"HAIM"},
  {src:"albums/05.jpg",t:"NFR",a:"Lana Del Rey"},{src:"albums/06.jpg",t:"Pure Heroine",a:"Lorde"},{src:"albums/07.jpg",t:"Imaginal Disk",a:"Magdalena Bay"},{src:"albums/08.jpg",t:"Superclean Vol. II",a:"The Marías"},
  {src:"albums/09.jpg",t:"Submarine",a:"The Marías"},{src:"albums/10.jpg",t:"Bloodless",a:"Samia"},{src:"albums/11.jpg",t:"Shelly 2",a:"Shelly"},{src:"albums/12.jpg",t:"Nocturne",a:"Wasia Project"},
];

// How the record covers are drawn: "ascii" (made from the images above) or "lines" (hand-drawn line versions).
const COVER_STYLE = "ascii";
const ASCII_COLS = 48;   // characters across each cover: more = more detail, smaller letters

// Camera on the shelf: press ▶ (play) on its back to flip through these. Missing files show a placeholder.
const CAMERA_PHOTOS = ["camera/01.jpg","camera/02.jpg","camera/03.jpg","camera/04.jpg","camera/05.jpg"];

// Photos, drawn as ASCII (hovering sends ripples out from the pointer). c = caption shown on hover. The number matches the photo's file name; a missing file shows a numbered placeholder.
// z:"back" (default) hangs on the wall behind objects; z:"front" sits in front of objects (desk).
const PHOTOS = [
  {x:2440,y:200,w:260,h:166,src:"photos/01.jpg",c:"My friend and I in Dolores Park in SF"},           // 01 dining wall (skis lean in front of it)
  {x:2958,y:110,w:220,h:145,src:"photos/02.jpg",c:"Me and friends"},           // couch gallery wall
  {x:3196,y:110,w:128,h:164,src:"photos/03.jpg",c:"2026 trip to Switzerland"},
  {x:3290,y:292,w:78,h:104,src:"photos/04.jpg",c:"An old memory"},
  {x:3122,y:292,w:150,h:104,src:"photos/05.jpg",c:"The presidio"},
  {x:3342,y:110,w:200,h:156,src:"photos/06.jpg",c:"My favorite beach at home"},
  {x:4648,y:116,w:140,h:108,src:"photos/07.jpg",c:"Spot I ski every year"},           // above desk shelf (books stand in front)
  {x:4806,y:120,w:130,h:100,src:"photos/08.jpg",c:"My dog at the beach"},
  {x:5215,y:150,w:168,h:240,src:"photos/09.jpg",c:"My friend on our trip to NYC"},
  {x:5396,y:226,w:160,h:120,src:"photos/10.jpg",c:"My favorite gallery in London, the White Cube"},
  {x:5062,y:416,w:90,h:64,src:"photos/desk.jpg",c:"Me and my family",z:"front"}, // framed photo standing on the desk
];

// Window. Curtains start open; clicking anywhere on the window closes/opens them and the next open shows the next view:
// london -> lake tahoe -> san francisco -> boston -> (repeat). `start` = index of the first view.
const WINDOWS = [
  {x:4156,y:126,w:368,h:318,start:0},   // desk window
];

// Clickable objects. t = name, d = description, hint = what clicking does (shown underneath).
// Leave out d for a title with no description.
const HOTSPOTS = [
  {x:328,y:396,w:96,h:62,t:"kettle",d:"I’ve grown up drinking tea but it always reminds me of my grandmother’s house"},
  {x:960,y:395,w:100,h:65,t:"pot on the stove",d:"I love to cook!"},
  {x:428,y:362,w:124,h:94,t:"sink",act:"water"},
  {x:632,y:386,w:116,h:70,t:"fruit bowl",d:"Some fruit that I like.",hint:"Click to see up close.",act:"bowl"},
  {x:1386,y:346,w:50,h:36,t:"camera",d:"My favorite way to take photos",hint:"Click to pick it up.",act:"camera"},
  {x:1930,y:394,w:66,h:70,t:"flowers",act:"petal"},
  {x:2265,y:240,w:170,h:380,t:"fig tree",act:"fig"},
  {x:2455,y:250,w:160,h:370,t:"skis",d:"Skiing is one of my favorite activities, and has been a part of my life since I was young",act:"skis"},
  {x:3606,y:414,w:140,h:56,t:"record player",d:"Pick a record from the shelves.",hint:"Click here to stop.",act:"turntable"},
  {x:4700,y:432,w:58,h:48,t:"calendar",d:"A gift from family"},
  {x:5026,y:426,w:36,h:54,t:"coffee",d:"From my favorite coffee shop to go to with friends"},
  {x:4592,y:330,w:70,h:150,t:"bamboo",d:"Have always had bamboo in the house, and have kept that tradition ever since I moved away from home",act:"bamboo"},
  {x:4245,y:590,w:190,h:50,t:"dog bed"},
  {x:5536,y:462,w:66,h:158,t:"tennis racket",d:"One of my hobbies"},
  {x:5496,y:588,w:40,h:32,t:"tennis balls",act:"balls"},
];

/* ================================== */

const W=6000,H=800,FLOOR=620;
const world=document.getElementById('world');
let s='';
const R=(x,y,w,h,c='o',rx=0)=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
const L=(a,b,c2,d,c='n')=>`<line class="${c}" x1="${a}" y1="${b}" x2="${c2}" y2="${d}"/>`;
const C=(x,y,r,c='o')=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
const P=(d,c='n')=>`<path class="${c}" d="${d}"/>`;
const T=(x,y,t)=>`<text class="tx" x="${x}" y="${y}">${t}</text>`;
const G=(cls,ox,oy,inner,extra='')=>`<g class="${cls}" style="transform-origin:${ox}px ${oy}px;${extra}">${inner}</g>`;
const E=(x,y,rx,ry,c='o')=>`<ellipse class="${c}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
const leaf=(x,y,dx,h)=>P(`M${x} ${y} q${dx} ${-h*.6} ${dx*.2} ${-h} q${-dx*.2+10} ${h*.5} ${-dx*.2+5} ${h} z`,'o');

/* ---------- kettle cycle: quiet -> steam builds -> short shake at the end -> quiet, 12s loop ---------- */
(function(){
  let css='@keyframes kshake{';
  for(let i=0;i<=200;i++){const p=i/2;let tf='translate(0px,0px) rotate(0deg)';
    if(p>=72&&p<=84){const sg=i%2?1:-1,amp=Math.min(1,(p-72)/2,(84-p)/2);tf=`translate(${(sg*.9*amp).toFixed(2)}px,0px) rotate(${(sg*.9*amp).toFixed(2)}deg)`}
    css+=`${p}%{transform:${tf}}`}
  css+='}.kettle{animation:kshake 12s linear infinite}';
  [0,.33,.66].forEach((ph,k)=>{css+=`@keyframes ks${k}{`;
    for(let p=0;p<=100;p+=1){let o=0,ty=0,wx=0;
      if(p>=25&&p<=88){const env=Math.min(1,(p-25)/22,(88-p)/5),u=(((p-25)/11)+ph)%1;o=env*Math.sin(Math.PI*u)*.9;ty=-u*46;wx=Math.sin(u*6.3+ph*9)*4}
      css+=`${p}%{opacity:${o.toFixed(2)};transform:translate(${(334+k*3+wx).toFixed(1)}px,${(424+ty).toFixed(1)}px)}`}
    css+=`}.ks${k}{opacity:0;animation:ks${k} 12s linear infinite}`});
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
})();

/* ---------- fruit (shared by the kitchen bowl and the zoomed view) ---------- */
function fruit(k,sm){
  const D=sm?'o':'dt';
  if(k==='banana')return P('M-95 -20 C-80 50 30 70 100 -30 L112 -26 C108 40 20 100 -40 88 C-90 78 -108 20 -95 -20Z','o')+P('M-84 -6 C-55 52 40 56 98 -26')+R(-108,-40,16,22,'o',3)+L(-100,-34,-100,-24)+C(108,-28,4,'s')+P('M-70 20 C-40 62 30 64 80 -6');
  if(k==='pear')return P('M0 -60 C14 -60 22 -44 26 -24 C34 -4 48 14 46 42 C44 70 22 78 0 78 C-22 78 -44 70 -46 42 C-48 14 -34 -4 -26 -24 C-22 -44 -14 -60 0 -60Z','o')+P('M0 -60 q2 -18 14 -26')+P('M14 -86 q16 -8 26 2 q-14 8 -26 -2z','o')+P('M20 -14 C32 6 38 26 32 54')+(sm?'':C(-14,20,2,'s')+C(-22,44,2,'s')+C(-6,52,2,'s')+C(8,30,2,'s'));
  if(k==='kiwi')return E(0,0,46,34,D)+P('M-24 -6 q24 -14 48 0')+P('M-30 12 q30 14 60 0');
  let s='';
  if(!sm){for(let i=0;i<16;i++){const an=i/16*Math.PI*2;s+=P(`M${Math.cos(an)*14} ${Math.sin(an)*11} L${Math.cos(an)*30} ${Math.sin(an)*26}`);s+=E(Math.cos(an+.2)*23,Math.sin(an+.2)*19,2.4,1.4,'s')}}
  return C(0,0,42,'o')+C(0,0,34,'n')+s+E(0,0,12,9,'o');
}
const BOWL_BACK=sm=>E(500,430,230,40,sm?'o':'dt');
const BOWL_FRONT=()=>P('M270 430 C300 560 400 585 500 585 C600 585 700 560 730 430 A230 40 0 0 1 270 430z','o')+P('M450 585 h100 l8 16 h-116z','o');
const KFRUITS=[   // kitchen bowl: low in the bowl so only the tops peek out
  {k:'banana',x:480,y:392,r:-8},{k:'banana',x:525,y:372,r:14,s:-1},
  {k:'pear',x:350,y:432,r:-25},{k:'pear',x:655,y:430,r:25},
  {k:'kiwi',x:410,y:420,r:-8},{k:'kiwi',x:500,y:432,r:10},{k:'kiwihalf',x:585,y:424,r:0},
];
const TFRUITS=[   // top-down view
  {k:'banana',x:480,y:300,r:-14},{k:'banana',x:520,y:405,r:10,s:-1},
  {k:'pear',x:395,y:350,r:-20},{k:'pear',x:620,y:345,r:200},
  {k:'kiwi',x:470,y:352,r:10},{k:'kiwi',x:565,y:305,r:-30},{k:'kiwi',x:425,y:435,r:20},{k:'kiwihalf',x:595,y:425,r:0},
];
const pearTop=()=>P('M-62 0 C-62 -32 -34 -46 -2 -42 C28 -38 46 -20 74 -11 C82 -8 82 8 74 11 C46 20 28 38 -2 42 C-34 46 -62 32 -62 0Z','o')+P('M80 0 q14 -2 24 -14')+C(-54,0,3,'s')+P('M-30 -26 C-8 -32 12 -26 30 -14')+C(8,26,2,'s')+C(30,18,2,'s');
const BOWL_TOP=C(500,350,250,'o')+C(500,350,226,'n')+C(500,350,214,'dt')+P('M290 235 A240 240 0 0 1 425 130');
const fTf=f=>`translate(${f.x} ${f.y}) rotate(${f.r}) scale(${f.s||1} 1)`;

// ruler + floor
s+=L(0,FLOOR,W,FLOOR);

// ---- KITCHEN
s+=R(140,230,170,390)+L(140,360,310,360)+L(285,260,285,330)+L(285,385,285,470);
s+=R(330,170,550,160)+L(513,170,513,330)+L(697,170,697,330)+C(500,300,3,'s')+C(526,300,3,'s')+C(684,300,3,'s')+C(710,300,3,'s');
s+=R(310,470,590,150)+L(457,470,457,620)+L(605,470,605,620)+L(752,470,752,620);
[440,590,740].forEach(x=>s+=C(x,500,3,'s'));
s+=R(300,455,610,15,'s');
s+=R(430,445,120,10,'ck')+P('M490 445 v-55 q0-22 22-22 h28')+L(540,368,540,380);
s+=`<g id="water">`+L(538.5,382,538.5,444,'n wt')+L(541.5,382,541.5,444,'n wt wt2')+P('M529 443 q4 -6 8 0','n spl')+P('M543 443 q4 -6 8 0','n spl spl2')+`</g>`;
s+=G('kettle',374,455,P('M354 437 L336 424 L332 431 L352 448Z','o')+P('M350 455 q-6-40 24-45 q30 5 24 45z','o')+P('M398 425 q22 0 22 20')+L(374,410,374,402)+C(374,400,3,'s'));
s+=[0,1,2].map(i=>G('ks ks'+i,0,0,P('M0 0 q-6-9 0-18 q6-9 0-18','n'),`transform:translate(${334+i*3}px,424px)`)).join('');
s+=P('M840 455 l8 -28 h34 l8 28z','dt')+G('sw',865,427,leaf(865,427,-40,70)+leaf(865,427,40,60)+leaf(865,427,5,85));
s+=R(900,470,200,150)+R(920,510,160,90,'ck')+L(900,490,1100,490)+C(930,480,3,'s')+C(1070,480,3,'s');
s+=R(950,400,90,55)+L(945,410,1045,410)+P('M1040 425 h22')+G('steam',990,385,P('M980 385 q-8-14 0-26 q8-14 0-26','n')+P('M1005 385 q-8-14 0-26 q8-14 0-26','n'));
// fruit bowl on the counter
s+=`<g class="bowl" transform="translate(570 310.8) scale(.24)">${BOWL_BACK(1)}${KFRUITS.map(f=>`<g transform="${fTf(f)}">${fruit(f.k,1)}</g>`).join('')}${BOWL_FRONT()}</g>`;

// ---- SHELVES (between kitchen and dining)
[200,290,380,470].forEach(y=>s+=R(1310,y,180,7,'s'));
s+=R(1328,156,13,44)+R(1341,148,15,52)+R(1356,162,12,38)+P('M1370 200 l20 -40 l11 5 l-18 35z','o');           // books
s+=R(1442,186,26,14,'dt')+G('sw',1455,186,leaf(1455,186,-24,42)+leaf(1455,186,22,36)+leaf(1455,186,3,50));        // little plant
s+=R(1332,268,22,22)+P('M1354 273 q9 0 9 8 q0 8 -9 8')+R(1374,268,22,22)+P('M1396 273 q9 0 9 8 q0 8 -9 8');       // mugs
s+=R(1428,284,48,6,'o',2)+R(1431,278,42,6,'o',2)+R(1434,272,36,6,'o',2);                                         // plates
s+=`<g class="k68" transform="translate(1388 380) scale(.68) translate(-1836 -500)">`+R(1836,462,64,38,'o',6)+R(1856,454,24,8,'o',2)+C(1868,482,13)+C(1868,482,5,'s')+R(1886,466,8,5,'s')+P('M1838 470 q-18 34 0 62')+`</g>`; // camera
s+=R(1330,350,10,30,'dt',4)+R(1446,370,32,10)+R(1450,362,26,8);                                                  // vase, coasters
s+=R(1326,458,62,12)+R(1330,448,54,10)+R(1328,440,58,8)+R(1438,444,18,26,'o',2)+L(1447,444,1447,438);            // book stack, candle

// ---- DINING
s+=G('swing',1980,0,L(1980,0,1980,335)+P('M1925 380 q55-70 110 0z','dt')+L(1925,380,2035,380));
s+=R(1800,500,360,12,'s')+L(1850,512,1850,620)+L(2110,512,2110,620)+L(1850,570,2110,570);
// flowers in a vase on the table
{let fi=0;const fl=(cx,cy,r)=>{let f='';for(let i=0;i<6;i++){const a=i/6*Math.PI*2;f+=`<circle class="o pt" data-f="${fi}" cx="${(cx+Math.cos(a)*r*.75).toFixed(1)}" cy="${(cy+Math.sin(a)*r*.75).toFixed(1)}" r="${(r*.5).toFixed(1)}"/>`}fi++;return f+C(cx,cy,r*.36,'dt')};
 s+=G('sw',1961,464,P('M1959 464 q-4-24 -17 -42')+P('M1961 464 q1-30 3-56')+P('M1963 464 q6-22 20-38')+P('M1950 446 q-10-2 -14-12 q10 0 14 12z','o')+P('M1966 440 q10-4 13-14 q-10 2 -13 14z','o')+fl(1942,420,8)+fl(1964,406,8)+fl(1983,424,7),'--a:1.2deg');
 s+=P('M1951 500 q-7-16 2-28 v-8 h16 v8 q9 12 2 28z','o');}
// fiddle-leaf fig in a floor pot
{let li=0;const lf=(x,y,a,l)=>{const w=l*.36;return `<g class="lf" style="transform-origin:${x}px ${y}px;animation-delay:${(li++%5)*.05}s"><g transform="translate(${x} ${y}) rotate(${a})">`+P(`M0 0 C${w*.4} ${-l*.12} ${w*.7} ${-l*.3} ${w*.6} ${-l*.46} C${w*.55} ${-l*.58} ${w} ${-l*.7} ${w*.85} ${-l*.88} C${w*.7} ${-l*1.02} ${w*.15} ${-l*1.02} 0 ${-l*.96} C${-w*.15} ${-l*1.02} ${-w*.7} ${-l*1.02} ${-w*.85} ${-l*.88} C${-w} ${-l*.7} ${-w*.55} ${-l*.58} ${-w*.6} ${-l*.46} C${-w*.7} ${-l*.3} ${-w*.4} ${-l*.12} 0 0Z`,'o')+L(0,-2,0,-l*.86)+`</g></g>`};
 let b=P('M2346 554 C2343 500 2350 440 2343 380 C2339 340 2347 300 2344 272')+P('M2343 404 C2326 384 2311 362 2302 336')+P('M2345 352 C2364 334 2380 316 2389 294');
 [[2342,384,-62,54],[2347,412,62,52],[2343,444,-104,48],[2347,474,108,46],
  [2302,338,-24,56],[2303,344,-72,52],[2312,358,-112,48],[2389,296,22,56],[2391,302,68,52],[2378,316,112,48],
  [2340,288,-42,58],[2348,288,38,58],[2338,304,-80,52],[2350,304,78,52],[2344,274,-4,62]].forEach(q=>b+=lf(...q));
 s+=`<g id="fig">${G('sw',2346,554,G('stk',2346,554,b),'--a:.7deg')}</g>`;
 s+=P('M2312 620 l7-62 h54 l7 62z','dt')+R(2315,552,62,8,'o',2);}
// skis + poles leaning in front of the wall photo
{const ski=(bx,tx,ty)=>{const f=.45,px=bx+(tx-bx)*f,py=620-(620-ty)*f;return P(`M${bx-5} 620 L${tx-5} ${ty+12} Q${tx-3} ${ty} ${tx+11} ${ty-7} Q${tx+4} ${ty+5} ${tx+5} ${ty+12} L${bx+5} 620Z`,'o')+R(px-8,py-7,16,12,'o',2)};
 s+=`<g id="skis">`+G('ski1',2478,620,ski(2478,2523,262))+G('ski2',2496,620,ski(2496,2541,262))+`</g>`+L(2572,620,2594,372)+L(2584,620,2606,374)+R(2591,356,6,18,'o',3)+R(2603,358,6,18,'o',3)+C(2573.3,606,5)+C(2585.3,606,5);}
s+=R(2060,478,22,22)+R(2090,482,18,18);
s+=R(1695,440,12,100)+R(1695,540,95,10,'s')+L(1700,550,1700,620)+L(1780,550,1780,620);
s+=R(2255,440,12,100)+R(2170,540,95,10,'s')+L(2180,550,2180,620)+L(2260,550,2260,620);
s+=P('M2620 620 l10-70 h50 l10 70z','dt')+G('sw sw2',2655,550,leaf(2655,550,-50,110)+leaf(2655,550,50,100)+leaf(2655,550,5,140)+leaf(2655,550,-20,90));

// ---- COUCH
s+=R(2900,628,900,12,'dt');
s+=R(3000,420,500,150,'o',40)+R(2980,520,540,70,'o',20)+R(2940,470,70,120,'o',30)+R(3490,470,70,120,'o',30);
s+=L(3170,440,3170,520)+L(3340,440,3340,520)+L(2990,590,2990,620)+L(3510,590,3510,620);
s+=R(3590,468,170,10,'s')+L(3604,478,3604,620)+L(3746,478,3746,620)+R(3598,578,154,6,'s');
// record player (spins and the arm drops when a record plays)
s+=`<g id="tt">`+R(3606,446,138,22,'o',3)+R(3612,468,10,3,'s')+R(3728,468,10,3,'s')+C(3622,457,3,'s')+`<circle id="ttled" class="o" cx="3634" cy="457" r="2.5"/>`
  +E(3668,444,50,7,'o')+E(3668,442,46,6,'s')+E(3668,441.5,34,4.3,'n gv')+E(3668,442,11,2.2,'o')+`<ellipse id="ttdot" cx="3668" cy="442" rx="2.2" ry="1" fill="#f5f2ec"/>`
  +C(3728,440,6)+`<g id="tarm" style="transform-origin:3728px 436px">`+P('M3728 436 L3700 434 L3690 436','n')+R(3683,433,9,5,'s',1)+`</g>`
  +`<g class="notes"><text class="tx nt">♪</text><text class="tx nt">♫</text><text class="tx nt">♪</text></g></g>`;
// picture ledges for records (covers face forward; the records themselves are HTML so they can be clicked)
[294,394,494].forEach(y=>s+=R(3790,y,310,6,'s')+R(3790,y-8,310,8,'o',1));
// tennis racket, upside down against the wall by the exit door, + balls
s+=`<g class="k66" transform="translate(5568 470.2) rotate(177) scale(.66)">`+P('M-6 -84 L-1 -84 L-9 -123 L-21 -127Z','o')+P('M6 -84 L1 -84 L9 -123 L21 -127Z','o')+`<polygon class="o" points="-4,-86 4,-86 5.5,-3 -5.5,-3"/>`+R(-7,-6,14,6,'o',2)+[-14,-22,-30,-38,-46,-54,-62,-70,-78].map(y=>L(-4.5,y,4.5,y-5)).join('')+E(0,-172,41,55,'o')+E(0,-172,36,50,'gd')+P('M-15 -124 Q0 -113 15 -124')+`</g>`;

// ---- DESK
s+=R(4150,120,380,330,'n')+R(4130,450,420,12,'s');
s+=R(4640,250,500,8,'s');
[[4660,40,16],[4678,50,14],[4694,34,18],[4714,46,14]].forEach(b=>s+=R(b[0],250-b[1],b[2],b[1],'o'));
s+=R(4760,230,26,20)+G('sw',4901,238,leaf(4901,238,-20,40))+R(4890,236,22,14,'dt')+C(5050,236,14)+C(5086,236,14,'dt');
s+=R(4600,480,560,14,'s')+R(4620,494,12,126)+R(4980,494,150,126)+L(4980,536,5130,536)+L(4980,578,5130,578);
s+=C(5055,515,3,'s')+C(5055,557,3,'s')+C(5055,599,3,'s');
s+=R(4780,330,240,140,'o',6)+R(4794,344,212,112,'ck')+L(4900,470,4900,480)+L(4860,480,4940,480);
s+=R(4810,472,150,8,'o')+`<g id="idlecur">`+G('blink',0,0,R(4806,356,6,10,'s'))+`</g>`+P('M5147 456 L5158 480');
s+=R(4650,470,44,10,'s')+L(4672,470,4722,360)+L(4722,360,4782,385)+P('M4772 380 l24-8 l6 18 l-24 8z','o');
// to-go coffee cup (the logo on it is filled in as ascii once logo.png loads)
s+=P('M5031 444 L5034.5 480 H5053.5 L5057 444Z','o')+`<g id="cuplogo"></g>`
  +P('M5031.5 437 q0 -6 6 -6 h13 q6 0 6 6Z','o')+R(5029,437,30,7,'o',2)+E(5050,433.5,2.2,.9,'s')
  +G('steam msteam',5044,426,P('M5040 428 q-4-7 0-14 q4-7 0-14')+P('M5049 428 q-4-7 0-14 q4-7 0-14'));
// flip calendar on the desk (shows today's date)
s+=P('M4700 480 h52 q2 0 2 -3 v-1 q0 -2 -3 -2 h-32 q-6 0 -6 -6 v-24 h-11 v30 q0 3 -2 3 h0 q-2 0 -2 3z','s')
  +C(4709,443,7,'s')+P('M4705 443 a4 4 0 0 1 8 0 M4706.5 443 a2.5 2.5 0 0 1 5 0','n cring')
  +P('M4713 436 H4752 q6 0 6 6 v10 H4713z','o')+L(4735,436,4735,452)+L(4735,444,4758,444)
  +`<text id="calD" class="cal" x="4724" y="450.5" font-size="14" font-weight="700" text-anchor="middle">1</text>`
  +`<text id="calM" class="cal" x="4746.5" y="442" font-size="5.5" text-anchor="middle">JAN</text>`
  +`<text id="calW" class="cal" x="4746.5" y="450.5" font-size="6.5" font-weight="700" text-anchor="middle">MON</text>`;
// lucky bamboo on the desk: click to rustle
{let b='',k=0;const bl=(x,y,dx,dy)=>G('lf',x,y,P(`M${x} ${y} q${dx*.6} ${-dy*.2} ${dx} ${-dy} q${-dx*.7} ${dy*.1} ${-dx} ${dy}z`,'o'),`animation-delay:${(k++%4)*.06}s`);
 [[4619,450,372],[4627,450,350],[4635,450,384]].forEach(([sx,y0,top])=>{b+=L(sx,y0,sx,top);for(let y=y0-18;y>top+6;y-=19)b+=L(sx-3,y,sx+3,y)});
 b+=bl(4619,378,-24,20)+bl(4619,386,-21,5)+bl(4627,356,18,22)+bl(4627,362,-16,20)+bl(4627,370,20,4)+bl(4635,390,22,13)+bl(4635,396,19,-3);
 s+=`<g id="bam">${G('stk',4627,450,b)}</g>`+R(4609,450,36,30,'dt',4);}
s+=R(4540,540,110,12,'s')+R(4528,420,14,130,'o',6)+L(4595,552,4595,610)+L(4555,612,4635,612);
{const ball=(bx,by)=>C(bx,by,7.3)+P(`M${bx-6.6} ${by-3} q6.6 6 13.2 0`);s+=ball(5508,612.7)+ball(5523,612.7)+`<g id="tball" style="transform-origin:5515.5px 600.4px">${ball(5515.5,600.4)}</g>`;}
s+=R(5600,200,160,420,'o')+R(5620,225,120,170,'n')+C(5735,420,4,'s')+T(5612,190,'EXIT');

world.innerHTML=`<div id="floor"></div><div id="back"></div>
<svg id="scene" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<style>.o{fill:#f5f2ec;stroke:#1b1b1b;stroke-width:1.5;stroke-linejoin:round}.s{fill:#1b1b1b;stroke:#1b1b1b;stroke-width:1.5}.n{fill:none;stroke:#1b1b1b;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}.dt{fill:url(#dot);stroke:#1b1b1b;stroke-width:1.5}.ck{fill:url(#chk);stroke:#1b1b1b;stroke-width:1.5}.h{fill:url(#hat);stroke:#1b1b1b;stroke-width:1.5}</style>
<defs>
<pattern id="dot" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#1b1b1b"/></pattern>
<pattern id="chk" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#1b1b1b"/><rect x="2" y="2" width="2" height="2" fill="#1b1b1b"/></pattern>
<pattern id="hat" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#1b1b1b" stroke-width="1.2"/></pattern>
<pattern id="wdot" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#f5f2ec"/></pattern>
<pattern id="grid" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0H5M0 0V5" stroke="#1b1b1b" stroke-width=".6" fill="none"/></pattern>
</defs>${s}</svg><div id="front"></div>`;
const back=document.getElementById('back'),front=document.getElementById('front');

/* ---------- dithering ---------- */
function bayer(n){let m=[[0]];while(m.length<n){const s=m.length,nm=[];for(let y=0;y<2*s;y++){nm.push([]);for(let x=0;x<2*s;x++)nm[y].push(m[y%s][x%s]*4+[[0,2],[3,1]][Math.floor(y/s)][Math.floor(x/s)])}m=nm}return m.flat().map(v=>(v+.5)/(n*n))}
const BAY=bayer(4),BAY8=bayer(8);
function dither(cv,w,h,cell,fn,n=4){
  const gw=Math.ceil(w/cell),gh=Math.ceil(h/cell),B=n===8?BAY8:BAY,m=n-1;
  cv.width=gw*cell;cv.height=gh*cell;
  const g=cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);g.fillStyle='#1b1b1b';
  for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){
    if(fn(i/gw,j/gh,i,j)<B[(j&m)*n+(i&m)])g.fillRect(i*cell,j*cell,cell-1,cell-1);
  }
}
const hash=(x,y,sd)=>{let n=Math.sin(x*127.1+y*311.7+sd*74.7)*43758.5453;return n-Math.floor(n)};
function vnoise(x,y,sd){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  const a=hash(xi,yi,sd),b=hash(xi+1,yi,sd),c=hash(xi,yi+1,sd),d=hash(xi+1,yi+1,sd);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const fbm=(x,y,sd)=>{let t=0,a=.5;for(let o=0;o<4;o++){t+=a*vnoise(x,y,sd);x*=2;y*=2;a/=2}return t};
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
function imgFn(img,w,h,cell){const gw=Math.ceil(w/cell),gh=Math.ceil(h/cell),c=document.createElement('canvas');c.width=gw;c.height=gh;
  const g=c.getContext('2d'),k=Math.max(gw/img.width,gh/img.height),dw=img.width*k,dh=img.height*k;g.drawImage(img,(gw-dw)/2,(gh-dh)/2,dw,dh);
  const d=g.getImageData(0,0,gw,gh).data;return(u,v,i,j)=>{const o=(j*gw+i)*4,l=(.3*d[o]+.59*d[o+1]+.11*d[o+2])/255;return Math.min(1,Math.max(0,(l-.5)*1.25+.5))}}

/* ---------- window views (procedural, dithered) ---------- */
const gr=b=>{const v=Math.round(Math.min(1,Math.max(0,b))*255);return `rgb(${v},${v},${v})`};
const poly=(g,pts,b)=>{g.fillStyle=typeof b==='string'?b:gr(b);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()};
const rct=(g,x,y,w,h,b)=>{g.fillStyle=gr(b);g.fillRect(x,y,w,h)};
function fillSky(g,w,h,t,top,bot,cl,sd){
  const im=g.createImageData(w,h),d=im.data;
  for(let y=0;y<h;y++){const v=y/h,base=top+(bot-top)*Math.pow(v,.8);
    for(let x=0;x<w;x++){const c=sm(.42,.68,fbm(x/w*3*(w/h)+t,v*3+.5,sd)),k=(y*w+x)*4,B=Math.min(1,base+cl*c)*255;d[k]=d[k+1]=d[k+2]=B;d[k+3]=255}}
  g.putImageData(im,0,0);
}
function shimmer(g,w,h,t,y0,sd,b,n=40){
  for(let i=0;i<n;i++){const yy=y0+hash(i,5,sd)*(h-y0),xx=((hash(i,6,sd)*w+t*60*(.5+hash(i,7,sd)))%(w+20))-10;rct(g,xx,yy,5+hash(i,8,sd)*12,1,b)}
}
// building with vertical gradient and lit windows
function bld(g,x,y,bw,bh,b,sd,lit){
  const gd=g.createLinearGradient(0,y,0,y+bh);gd.addColorStop(0,gr(b+.1));gd.addColorStop(1,gr(b-.05));g.fillStyle=gd;g.fillRect(x,y,bw,bh);
  if(bw>6&&lit>0){g.fillStyle=gr(Math.min(1,b+.42));for(let yy=Math.floor(y)+3;yy<y+bh-2;yy+=4)for(let xx=Math.floor(x)+2;xx<x+bw-1;xx+=3)if(hash(xx,yy,sd)<lit)g.fillRect(xx,yy,1,2)}
}
// mirror everything above the waterline into the water, then wash it out
function reflect(g,w,h,by,a){const hh=h-by;g.save();g.translate(0,by);g.scale(1,-1);g.drawImage(g.canvas,0,by-hh,w,hh,0,-hh,w,hh);g.restore();
  g.fillStyle=`rgba(255,255,255,${a})`;g.fillRect(0,by,w,hh)}
const skyline=(g,w,h,by,sd,hz)=>{
  for(let i=0;i<28;i++){const bh=(.07+.16*hash(i,3,sd))*h;bld(g,hash(i,2,sd)*w,by-bh,(.04+.06*hash(i,1,sd))*h,bh,.74,sd+i,.08)}
  for(let i=0;i<20;i++){const bh=(.1+.2*hash(i,13,sd))*h*hz;bld(g,hash(i,12,sd)*w,by-bh,(.05+.07*hash(i,11,sd))*h,bh,.52,sd+i+30,.3)}
};
function vLondon(g,w,h,t,sd){
  fillSky(g,w,h,t,.5,.96,.12,sd);const by=.84*h;skyline(g,w,h,by,sd,1);
  const sx=.16*w,hb=.065*h,st=.05*h;                                   // the shard
  poly(g,[[sx-hb,by],[sx,st],[sx,by]],.28);poly(g,[[sx,st],[sx+hb,by],[sx,by]],.5);
  g.strokeStyle=gr(.78);g.lineWidth=1;for(let k=1;k<8;k++){const yy=st+(by-st)*k/8,hf=hb*k/8;g.beginPath();g.moveTo(sx-hf,yy);g.lineTo(sx+hf,yy);g.stroke()}
  rct(g,sx,st-.035*h,1,.035*h,.25);
  const gx=.5*w;                                                        // the gherkin
  g.save();g.beginPath();g.moveTo(gx,.24*h);g.bezierCurveTo(gx+.05*h,.28*h,gx+.13*h,.44*h,gx+.1*h,.62*h);g.bezierCurveTo(gx+.09*h,.75*h,gx+.05*h,.82*h,gx+.04*h,by);g.lineTo(gx-.04*h,by);
  g.bezierCurveTo(gx-.05*h,.82*h,gx-.09*h,.75*h,gx-.1*h,.62*h);g.bezierCurveTo(gx-.13*h,.44*h,gx-.05*h,.28*h,gx,.24*h);g.closePath();
  const gd=g.createLinearGradient(gx-.1*h,0,gx+.1*h,0);gd.addColorStop(0,gr(.12));gd.addColorStop(.55,gr(.28));gd.addColorStop(1,gr(.55));g.fillStyle=gd;g.fill();g.clip();
  g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=1;for(let k=-9;k<11;k++){const x0=gx+k*.028*h;g.beginPath();g.moveTo(x0,.23*h);g.lineTo(x0+.5*h,by);g.moveTo(x0,.23*h);g.lineTo(x0-.5*h,by);g.stroke()}
  g.strokeStyle='rgba(0,0,0,.35)';for(let y=.26*h;y<by;y+=.045*h){g.beginPath();g.moveTo(gx-.2*h,y);g.lineTo(gx+.2*h,y);g.stroke()}
  g.restore();rct(g,gx-1,.2*h,2,.045*h,.25);
  const wx=.84*w;poly(g,[[wx-.055*h,by],[wx-.09*h,.58*h],[wx-.1*h,.46*h],[wx+.1*h,.46*h],[wx+.09*h,.58*h],[wx+.055*h,by]],.3);bld(g,wx-.08*h,.47*h,.16*h,.02*h,.5,sd,0); // walkie talkie
  const cx=.33*w;poly(g,[[cx-.05*h,by],[cx-.05*h,.34*h],[cx+.05*h,.2*h],[cx+.05*h,by]],.32);                         // cheesegrater
  g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=1;for(let k=0;k<5;k++){g.beginPath();g.moveTo(cx-.05*h,by);g.lineTo(cx+.05*h,.22*h+k*.1*h);g.stroke()}
  const tx=.68*w;bld(g,tx-.05*h,.5*h,.1*h,by-.5*h,.3,sd,.35);bld(g,tx-.035*h,.4*h,.07*h,.1*h,.3,sd,.3);rct(g,tx-.02*h,.34*h,.04*h,.06*h,.3);rct(g,tx,.28*h,1,.06*h,.3); // tower 42
  g.strokeStyle=gr(.35);g.lineWidth=1;const kx=.95*w;g.beginPath();g.moveTo(kx,by);g.lineTo(kx,.3*h);g.lineTo(kx-.12*h,.3*h);g.moveTo(kx,.3*h);g.lineTo(kx+.05*h,.3*h);g.stroke(); // crane
  reflect(g,w,h,by,.5);shimmer(g,w,h,t,by,sd,.95);shimmer(g,w,h,t+3,by,sd+2,.4,12);
}
function ridge(g,w,h,sd,baseY,amp,freq,b,snowFrom){
  for(let x=0;x<w;x++){const n=fbm(x*freq,0,sd),pk=1-Math.abs(2*n-1),y=baseY-amp*pk;
    rct(g,x,y,1,h-y,b);if(snowFrom!==undefined&&pk>snowFrom)rct(g,x,y,1,Math.min(amp*.6,(pk-snowFrom)*amp*2.2),.95)}
}
function pine(g,x,by,th,b){
  const tiers=5;for(let i=0;i<tiers;i++){const ty=by-th+i*th*.17,hw=th*.07*(i+1.6);
    poly(g,[[x,ty],[x-hw,ty+th*.28],[x+hw,ty+th*.28]],b);poly(g,[[x,ty],[x-hw*.55,ty+th*.15],[x+hw*.55,ty+th*.15]],Math.min(1,b+.5))}
  rct(g,x-1,by-th*.1,2,th*.1,b);
}
function vWoods(g,w,h,t,sd){
  fillSky(g,w,h,t,.28,.72,.2,sd);
  const im=g.getImageData(0,0,w,h),d=im.data;
  [{base:.56,amp:.4,f:4,b:.3,hz:.3},{base:.7,amp:.3,f:6.5,b:.2,hz:.18},{base:.82,amp:.16,f:10,b:.12,hz:.06}].forEach((l,li)=>{
    for(let x=0;x<w;x++){const n=fbm(x/w*l.f,li*3,sd+li*3),pk=1-Math.abs(2*n-1),ry=(l.base-l.amp*pk)*h;
      for(let y=Math.max(0,Math.floor(ry));y<h;y++){const dp=(y-ry)/(h-ry+1);
        let b=l.b*(.7+.6*fbm(x*.16,y*.12,sd+li));
        b+=(1-b)*l.hz*(.3+.7*sm(0,1,dp));                                    // haze
        const snowDepth=(pk-.5)*l.amp*h*2.6*(.5+fbm(x*.2,y*.15,sd+9));
        if(pk>.5&&y-ry<snowDepth)b=.97-.1*fbm(x*.25,y*.25,sd);
        const k=(y*w+x)*4;d[k]=d[k+1]=d[k+2]=b*255}}});
  g.putImageData(im,0,0);
  const gnd=g.createLinearGradient(0,.84*h,0,h);gnd.addColorStop(0,'rgba(255,255,255,.0)');gnd.addColorStop(.25,'rgba(250,250,250,1)');gnd.addColorStop(1,'rgba(235,235,235,1)');
  g.fillStyle=gnd;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=2)g.lineTo(x,.88*h+Math.sin(x*.07+sd)*.012*h+fbm(x*.03,3,sd)*.04*h);g.lineTo(w,h);g.fill();
  const tr=[];for(let i=0;i<26;i++)tr.push([hash(i,1,sd)*w,(.12+.34*hash(i,2,sd)*hash(i,2,sd))*h,hash(i,6,sd)]);tr.sort((p,q)=>p[1]-q[1]);
  tr.forEach(p=>pine(g,p[0],.88*h+p[1]*.28,p[1],.3-(p[1]/h)*.4+.12));
  for(let i=0;i<60;i++){const fx=(hash(i,3,1)*w+Math.sin(t*20+i)*3+w)%w,fy=(hash(i,4,1)*h+t*600*(.5+hash(i,5,1)))%h,sz=i%3?1:2;rct(g,fx,fy,sz,sz,1)}
}
function vSF(g,w,h,t,sd){
  fillSky(g,w,h,t,.66,.98,.08,sd);const wy=.76*h;
  g.fillStyle=gr(.55);g.beginPath();g.ellipse(.46*w,wy-.02*h,.05*h,.03*h,0,Math.PI,0);g.fill();                 // alcatraz
  const hl=g.createLinearGradient(0,.4*h,0,wy);hl.addColorStop(0,gr(.45));hl.addColorStop(1,gr(.2));
  g.fillStyle=hl;g.beginPath();g.moveTo(.55*w,wy);for(let x=.55*w;x<=w;x+=2)g.lineTo(x,wy-(.1+.28*sm(.55*w,w,x))*h*(.7+.3*fbm(x*.05,0,sd)));g.lineTo(w,wy);g.fill();
  const wg=g.createLinearGradient(0,wy,0,h);wg.addColorStop(0,gr(.82));wg.addColorStop(1,gr(.35));g.fillStyle=wg;g.fillRect(0,wy,w,h-wy);
  shimmer(g,w,h,t,wy,sd,.9,60);shimmer(g,w,h,t+2,wy,sd+1,.15,30);
  const x1=.3*w,x2=.74*w,top=.15*h,deck=.58*h,lw=.02*h,gap=.07*h;
  [x1,x2].forEach(tx=>{
    poly(g,[[tx-gap/2-lw*1.5,wy],[tx-gap/2-lw*.7,top],[tx-gap/2,top],[tx-gap/2,wy]],.16);poly(g,[[tx+gap/2+lw*1.5,wy],[tx+gap/2+lw*.7,top],[tx+gap/2,top],[tx+gap/2,wy]],.16);
    [.2,.3,.42,.55].forEach(f=>rct(g,tx-gap/2-lw,f*h,gap+2*lw,.012*h+1,.16));
    g.strokeStyle=gr(.2);g.lineWidth=1;g.beginPath();[[.2,.3],[.3,.42],[.42,.55]].forEach(([a,b])=>{g.moveTo(tx-gap/2,a*h);g.lineTo(tx+gap/2,b*h);g.moveTo(tx+gap/2,a*h);g.lineTo(tx-gap/2,b*h)});g.stroke()});
  rct(g,0,deck,w,.016*h+1,.18);rct(g,0,deck+.016*h,w,1,.45);
  const cy=x=>x<x1?.5*h+(top-.5*h)*Math.pow(x/x1,2):x>x2?.5*h+(top-.5*h)*Math.pow((w-x)/(w-x2),2):top+4*(.52*h-top)*((x-x1)/(x2-x1))*(1-(x-x1)/(x2-x1));
  g.strokeStyle=gr(.4);g.lineWidth=1;for(let x=3;x<w;x+=4){if(Math.abs(x-x1)<gap||Math.abs(x-x2)<gap)continue;g.beginPath();g.moveTo(x,cy(x));g.lineTo(x,deck);g.stroke()}
  g.strokeStyle=gr(.14);g.lineWidth=1.8;g.beginPath();g.moveTo(0,cy(0));for(let x=2;x<=w;x+=2)g.lineTo(x,cy(x));g.stroke();
  const fg=g.createLinearGradient(0,wy-.15*h,0,wy+.02*h);fg.addColorStop(0,'rgba(255,255,255,0)');fg.addColorStop(1,'rgba(255,255,255,.75)');g.fillStyle=fg;g.fillRect(0,wy-.15*h,w,.17*h);
  g.fillStyle='rgba(255,255,255,.6)';for(let k=0;k<4;k++){g.beginPath();g.ellipse(((k*.3*w+t*40*(.6+k*.2))%(1.3*w))-.1*w,(.2+k*.05)*h,.25*w,.045*h,0,0,7);g.fill()}
}
function vBoston(g,w,h,t,sd){
  fillSky(g,w,h,t,.5,.96,.12,sd);const by=.8*h;skyline(g,w,h,by,sd,.8);
  const sx=.14*w;bld(g,sx-.07*h,by-.16*h,.14*h,.16*h,.4,sd,.3);g.fillStyle=gr(.35);g.beginPath();g.arc(sx,by-.16*h,.045*h,Math.PI,0);g.fill();rct(g,sx-.008*h,by-.23*h,.016*h,.03*h,.3);rct(g,sx-.04*h,by-.19*h,.02*h,.02*h,.7); // state house
  const hx=.4*w,hg=g.createLinearGradient(hx-.07*h,0,hx+.07*h,0);hg.addColorStop(0,gr(.72));hg.addColorStop(.7,gr(.92));hg.addColorStop(1,gr(.55));        // hancock
  poly(g,[[hx-.07*h,by],[hx-.07*h,.3*h],[hx+.07*h,.26*h],[hx+.07*h,by]],hg);rct(g,hx+.06*h,.26*h,.012*h+1,by-.26*h,.2);rct(g,hx-.07*h,.3*h,.14*h,1,.45);
  const px=.58*w;bld(g,px-.045*h,.3*h,.09*h,by-.3*h,.2,sd,.18);bld(g,px-.03*h,.22*h,.06*h,.08*h,.2,sd,.1);poly(g,[[px-.012*h,.22*h],[px,.1*h],[px+.012*h,.22*h]],.2);rct(g,px,.05*h,1,.06*h,.2); // pru
  for(let x=0;x<w;x+=5){g.fillStyle=gr(.2+.1*hash(x,1,sd));g.beginPath();g.arc(x,by-.008*h,.018*h+hash(x,2,sd)*.012*h,Math.PI,0);g.fill()}                    // esplanade trees
  const zx=.88*w,zt=.28*h,dk=.72*h;rct(g,.7*w,dk,.3*w+1,.012*h+1,.2);poly(g,[[zx-.03*h,by],[zx,zt],[zx+.03*h,by]],.2);                                                  // zakim bridge
  g.strokeStyle=gr(.4);g.lineWidth=1;for(let k=1;k<=7;k++)for(const sg of[-1,1]){g.beginPath();g.moveTo(zx,zt+k*.02*h);g.lineTo(zx+sg*(k*.055*h+.04*h),dk);g.stroke()}
  reflect(g,w,h,by,.45);shimmer(g,w,h,t,by,sd,.95);
  for(let i=0;i<4;i++){const bx=((hash(i,1,sd)*w+t*25*(.6+.3*(i%2)))%(w+30))-15,by2=by+(.25+.5*hash(i,2,sd))*(h-by);
    rct(g,bx-4,by2,9,2,.15);poly(g,[[bx,by2],[bx,by2-9],[bx+6,by2]],.99);poly(g,[[bx-1,by2],[bx-1,by2-6],[bx-5,by2]],.96)}
}
const VIEWS=[{n:'London',d:'2025-2026, my favorite city',f:vLondon},{n:'Lake Tahoe',d:'Feel equally at home in nature',f:vWoods},{n:'San Francisco',d:'Home',f:vSF},{n:'Boston',d:'Where I am now',f:vBoston}];

const restart=(el,c)=>{el.classList.remove(c);void el.getBoundingClientRect();el.classList.add(c)};
const cap=document.getElementById('cap'),capB=cap.querySelector('b'),capS=cap.querySelector('span'),capH=cap.querySelector('i');
const showCap=(t,d,hint='')=>{capB.textContent=t||'';capB.style.display=t?'':'none';capS.textContent=d||'';capS.style.display=d?'':'none';capH.textContent=hint;capH.style.display=hint?'':'none';cap.classList.add('show')};

/* discoveries: the meaningful interactions (not small effects like water or rustling leaves) */
const DISCOVERIES={dog:'the dog',window:'the curtains',bamboo:'the bamboo',camera:'the camera',skis:'the skis',records:'the records',computer:'the computer',balls:'the tennis ball'};
const found=new Set(),foundEl=document.getElementById('found');
function discover(k){if(found.has(k)||!DISCOVERIES[k])return;found.add(k);
  foundEl.querySelector('b').textContent=`${found.size} / ${Object.keys(DISCOVERIES).length}`;
  foundEl.querySelector('span').textContent='found '+DISCOVERIES[k];restart(foundEl,'pop')}
foundEl.querySelector('b').textContent=`0 / ${Object.keys(DISCOVERIES).length}`;
let dragged=0;
const views=[];
function drawWin(w,t){
  const cell=3,gw=Math.ceil(w.w/cell),gh=Math.ceil(w.h/cell);
  if(!w.lo){w.lo=document.createElement('canvas');w.lo.width=gw;w.lo.height=gh;w.g=w.lo.getContext('2d',{willReadFrequently:true})}
  VIEWS[w.cur].f(w.g,gw,gh,t,w.seed);
  const px=w.g.getImageData(0,0,gw,gh).data;
  dither(w.cv,w.w,w.h,cell,(u,v,i,j)=>px[(j*gw+i)*4]/255,8);
}
WINDOWS.forEach((w,n)=>{
  w.cur=w.start||0;w.open=true;w.seed=3+n*6;
  const d=document.createElement('div');d.className='win';
  Object.assign(d.style,{left:w.x+'px',top:w.y+'px',width:w.w+'px',height:w.h+'px',overflow:'hidden'});
  const cv=document.createElement('canvas');cv.className='view';cv.style.width='100%';cv.style.height='100%';d.appendChild(cv);
  d.style.pointerEvents='none';back.appendChild(d);w.cv=cv;views.push(w);drawWin(w,0);
  const pad=26,top=w.y-pad,hh=w.h+pad+50,pw=w.w/2+pad+2,mk=(c,x)=>{const e=document.createElement('div');e.className='curtain '+c;
    Object.assign(e.style,{left:x+'px',top:top+'px',width:pw+'px',height:hh+'px'});back.appendChild(e);return e};
  const rod=document.createElement('div');rod.className='rod';Object.assign(rod.style,{left:(w.x-pad-8)+'px',top:(w.y-32)+'px',width:(w.w+2*pad+16)+'px'});back.appendChild(rod);
  const L_=mk('L',w.x-pad),R_=mk('R',w.x+w.w/2-2);
  const hit=document.createElement('div');hit.className='winhit';
  Object.assign(hit.style,{left:(w.x-pad-8)+'px',top:(w.y-34)+'px',width:(w.w+2*pad+16)+'px',height:(w.h+84)+'px'});back.appendChild(hit);
  const label=()=>w.open?showCap(VIEWS[w.cur].n,VIEWS[w.cur].d,'Click anywhere on the window to draw the curtains.'):showCap('','','Click to open the curtains: a new view every time.');
  hit.onmouseenter=label;hit.onmouseleave=()=>cap.classList.remove('show');
  hit.onclick=ev=>{ev.stopPropagation();if(dragged>6)return;
    discover('window');
    if(w.open){w.open=false;L_.classList.add('c');R_.classList.add('c')}
    else{w.cur=(w.cur+1)%VIEWS.length;drawWin(w,tt);w.open=true;L_.classList.remove('c');R_.classList.remove('c')}
    label()};
});

/* photos */
PHOTOS.forEach((p,n)=>{
  const f=document.createElement('div');f.className='frame';
  Object.assign(f.style,{left:p.x+'px',top:p.y+'px',width:p.w+'px',height:p.h+'px'});
  f.innerHTML='<div class="in"><canvas></canvas></div>';
  const cv=f.querySelector('canvas'),iw=p.w-16,ih=p.h-16,cell=3;let ac=null;
  const placeholder=()=>{dither(cv,iw,ih,cell,(u,v)=>.25+.6*sm(.3,.8,fbm(u*3+n*7,v*3,n)));
    if(p.h>100){const l=document.createElement('div');l.className='ph';l.textContent=String(n+1).padStart(2,'0');f.querySelector('.in').appendChild(l)}};
  const probe=new Image();
  probe.onload=()=>{f.classList.add('ascii');ac=asciiArt(probe,cv,iw,ih,iw,PHOTO_TONE)};   // one character per pixel
  f.addEventListener('mouseenter',e=>{ac&&ac.start(e);if(p.c)showCap('photo',p.c)});f.addEventListener('mousemove',e=>ac&&ac.move(e));f.addEventListener('mouseleave',()=>{ac&&ac.stop();cap.classList.remove('show')});
  probe.onerror=placeholder;probe.src=p.src;
  (p.z==='front'?front:back).appendChild(f);
});

/* line-drawn covers (100x100), in the room's style; the real cover shows on hover */
const tx=(x,y,t,sz,ex='')=>`<text x="${x}" y="${y}" font-size="${sz}" ${ex}>${t}</text>`;
const COVERS=[
  // 01 white dots receding on black
  ()=>{let d=R(0,0,100,100,'k');for(let j=0;j<15;j++){const v=j/14,y=100*(1-Math.pow(1-v,1.45))+2,r=2.7*(1-v*.62),dx=9.5*(1-v*.55);
     for(let x=-dx+(j%2)*dx/2+v*6;x<104;x+=dx)d+=C(x.toFixed(1),y.toFixed(1),r.toFixed(2),'wf')}return d},
  // 02 lying on a couch, hand in hair, title in the corner
  ()=>P('M0 72 Q50 66 100 74 L100 100 L0 100Z','dt')+P('M0 87 Q50 81 100 89')+R(0,30,18,44,'dt')
    +P('M58 80 C66 72 84 70 92 78 C97 85 97 95 95 100 L60 100Z','o')
    +P('M30 34 C34 17 58 15 67 30 C73 42 70 57 62 65 C58 58 50 56 44 61 C40 50 32 44 30 34Z','h')
    +P('M44 58 C46 50 58 48 62 56 C66 66 62 76 54 78 C48 78 44 70 44 58Z','o')+C(50,61,1,'s')+C(57.5,60,1,'s')+P('M51 70 q3 1.5 5 0')
    +P('M14 100 C16 80 18 56 26 38 C28 32 35 30 37 35 C35 45 29 64 27 100Z','o')+P('M26 38 q4 -6 10 -3')
    +`<g transform="rotate(-16 80 14)">${tx(64,12,'clairo',7.5,'font-style="italic"')}${tx(70,20,'charm',7.5,'font-style="italic"')}</g>`,
  // 03 white tee against a wall, gilt frame behind
  ()=>R(52,0,7,90,'n')+L(55.5,0,55.5,90)
    +P('M0 0 H30 C32 12 30 28 37 40 C30 43 14 41 0 45Z','h')+P('M0 6 C8 4 14 10 14 20 C14 28 8 32 0 32Z','o')+L(5,13,10,13)+P('M4 25 q3 1 5 0')+C(15,25,1.6,'s')
    +P('M0 46 C10 40 22 40 31 42 C39 44 45 48 51 55 L59 70 L49 74 L45 70 L45 100 L0 100Z','o')+P('M8 44 Q18 50 27 43')+E(18,65,8,5,'dt')
    +P('M47 73 C49 83 51 92 51 100 L63 100 C63 90 61 80 58 70Z','o')+L(53,86,57,86)+L(53,89,57,89)+L(53,92,57,92)
    +tx(61,12,'Immunity',7),
  // 04 deli counter: sign, hanging salami, three in aprons
  ()=>L(0,6,100,3)+L(0,14,100,10)+[10,36,60,88].map(x=>P(`M${x-4} 0 h8 l-1.5 9 h-5z`,'o')).join('')
    +[...Array(16)].map((_,i)=>R(4+i*6,38,4,12+(i*7)%9,'s',2)).join('')
    +R(3,21,31,15,'o')+tx(18.5,27.5,'WOMEN IN MUSIC',3.3,'text-anchor="middle" letter-spacing="0"')+tx(18.5,33.5,'Pt. III',4.6,'text-anchor="middle"')
    +R(73,21,15,12,'o')+tx(80.5,31,'69',7,'text-anchor="middle"')
    +[[36,'h'],[52,'s'],[67,'s']].map(([x,hc],i)=>P(`M${x-6} ${50+i} C${x-6} ${42+i} ${x+6} ${42+i} ${x+6} ${50+i} L${x+7} ${62+i} H${x-7}Z`,hc)
       +C(x,51+i,4.4,'o')+P(`M${x-8} 76 L${x-7} ${62+i} Q${x} ${58+i} ${x+7} ${62+i} L${x+8} 76Z`,'o')+R(x-4,63+i,8,9,'o')).join('')
    +P('M0 66 L100 79 L100 100 L0 100Z','o')+P('M0 78 L100 91 L100 100 L0 100Z','dt')+L(14,72,44,76)+L(56,79,80,82),
  // 05 on a boat: comic burst, flag, sea
  ()=>{let pts='';for(let i=0;i<20;i++){const a=i/20*Math.PI*2,r=i%2?8:16;pts+=`${(20+Math.cos(a)*r*1.25).toFixed(1)},${(15+Math.sin(a)*r).toFixed(1)} `}
    return P('M0 30 q20 -4 40 0 M50 20 q20 -4 46 0 M0 50 q14 -3 30 0','n')+R(0,80,100,20,'dt')+L(0,80,100,80)
     +L(11,38,11,100)+R(12,58,17,22,'o')+[62,66,70,74,78].map(y=>L(12,y,29,y)).join('')+R(12,58,8,9,'dt')
     +P('M54 40 C60 36 76 36 82 42 L86 100 L50 100Z','s')+P('M74 40 L80 2 L87 3 L82 44Z','s')
     +C(62,28,7,'o')+P('M55 25 C55 16 69 15 70 25 C66 21 60 21 55 25Z','s')
     +P('M30 64 C34 56 50 54 56 62 L58 100 L28 100Z','h')+C(40,46,6,'o')+P('M34 44 C34 36 46 35 47 43 C44 40 38 40 34 44Z','s')
     +P('M52 66 L70 70 L70 73 L51 71Z','o')
     +`<polygon class="o" points="${pts}"/>`+tx(20,17.5,'NFR!',7,'text-anchor="middle" font-weight="700"')
     +`<g transform="rotate(-80 92 92)">${tx(92,96,'LDR',8,'font-weight="700"')}</g>`},
  // 06 type on black
  ()=>R(0,0,100,100,'k')+tx(50,30,'LORDE',10.5,'class="tw" text-anchor="middle" letter-spacing="3"')
    +tx(50,66,'PURE',10.5,'class="tw" text-anchor="middle" letter-spacing="3"')+tx(50,80,'HEROINE',10.5,'class="tw" text-anchor="middle" letter-spacing="3"'),
  // 07 looking up at a hand reaching down from the sky
  ()=>[0,1,2,3,4,5].map(i=>{const a=Math.PI*(.55+i*.16);return L(74,16,(74+Math.cos(a)*40).toFixed(1),(16+Math.sin(a)*40).toFixed(1))}).join('')
    +P('M62 84 q4 -6 10 -2 q6 -4 11 2 q6 0 6 6 h-27z','o')
    +P('M33 30 C20 40 10 60 3 82 C12 75 20 73 27 77 C25 62 29 48 37 40Z','s')
    +P('M40 76 L38 90 C30 92 20 96 16 100 H84 C76 96 64 92 58 90 L56 74','o')
    +P('M36 38 C46 30 60 34 62 46 C64 58 60 72 50 76 C42 78 36 70 34 60 C32 52 32 44 36 38Z','o')
    +C(44,48,1.3,'s')+C(54,47,1.3,'s')+E(49,66,3.2,1.6,'s')+P('M34 40 C38 30 52 28 60 34 C52 32 42 34 36 42Z','s')
    +P('M79 8 L97 -3 L104 6 L87 19Z','s')+E(76,15,11,6,'s')+[0,1,2,3].map(i=>P(`M${68+i*4} ${17+i*1.5} q-5 6 -9 ${12-i}`,'n')).join(''),
  // 08 night garden, sign in lights, couch by the pool
  ()=>R(0,0,100,64,'k')+R(0,30,100,34,'wd')+tx(50,22,'The Marías',12,'class="tw" text-anchor="middle" font-style="italic"')
    +P('M12 56 C12 49 18 47 22 51 L78 51 C82 47 88 49 88 56 L88 70 L12 70Z','h')+L(22,58,78,58)+L(40,58,40,70)+L(60,58,60,70)
    +P('M24 52 C32 46 58 46 74 50 C66 53 40 54 24 52Z','o')+C(22,54,3,'s')+R(16,70,3,4,'s')+R(81,70,3,4,'s')
    +R(0,74,100,12,'o')+R(0,86,100,14,'dt')+P('M6 92 q6 -3 12 0 q6 3 12 0 M50 95 q6 -3 12 0 q6 3 12 0')+tx(4,83,'SUPERCLEAN VOL. II',3.8),
  // 09 underwater, crouched, hair drifting
  ()=>R(0,0,100,100,'dt')+E(50,92,40,8,'o')
    +P('M38 32 C44 18 60 10 80 12 C70 16 64 20 60 24 C70 22 80 24 88 30 C76 30 66 32 56 38 C52 40 48 40 46 38Z','s')+C(42,37,6,'o')
    +P('M43 42 C54 44 60 54 60 66 C60 74 54 78 46 78 C40 74 38 60 40 50Z','s')
    +P('M46 76 C50 84 58 87 63 82 L65 74','o')+P('M42 48 C37 58 40 66 49 70','o'),
  // 10 night, a figure lit by a flash
  ()=>R(0,0,100,100,'k')+L(30,6,33,60,'w')+L(37,10,39,52,'w')
    +P('M64 58 C64 50 74 50 74 58 C74 64 70 67 69 67 C67 67 64 64 64 58Z','w')+P('M63 56 C60 64 58 72 60 78 M75 56 C78 64 80 70 78 76','w')
    +P('M62 70 C58 76 56 86 58 96 M72 70 C76 78 78 88 76 96 M60 82 q8 4 16 0','w'),
  // 11 four instant photos
  ()=>[[2,2,'s'],[52,2,'h'],[2,52,'s'],[52,52,'s']].map(([x,y,hc])=>R(x,y,46,46,'o')+R(x+4,y+4,38,36,'dt')
     +P(`M${x+8} ${y+40} C${x+10} ${y+30} ${x+34} ${y+30} ${x+38} ${y+40}Z`,'o')+P(`M${x+14} ${y+18} C${x+14} ${y+8} ${x+32} ${y+8} ${x+32} ${y+18} L${x+32} ${y+24} H${x+14}Z`,hc)
     +C(x+23,y+21,7,'o')+C(x+20.5,y+20,.9,'s')+C(x+25.5,y+20,.9,'s')).join(''),
  // 12 two lilies on black
  ()=>{const lily=(cx,cy,dn)=>[-50,-20,10,40,70,-80].map(a=>`<path class="wo" transform="translate(${cx} ${cy}) rotate(${a+(dn?180:0)})" d="M0 0 C-4 -6 -4 -14 0 -20 C4 -14 4 -6 0 0Z"/>`).join('')+C(cx,cy,2,'wf');
    return R(0,0,100,100,'k')+L(48,0,48,100,'w')+P('M48 8 q10 -4 14 -12 M48 86 q-12 2 -16 12','w')+lily(48,34,true)+lily(48,70,false)},
];

/* ascii covers: sample the image into a character grid, stretch contrast, map darkness to character density */
// light -> dark: ink characters on paper, then (for the darkest tones) paper characters cut out of solid ink cells.
// Each step lists glyphs of about the same weight, so the hover shimmer swaps symbols without changing the picture.
const RAMP=[[" "],[".","`","'"],[":",",",";"],["-","~","_"],["=","+"],["+","x","="],["*","x","^"],["%","&"],["#","8"],["@","B","&"]].map(c=>[c,0])
  .concat([["%","&"],["*","x"],["=","+"],[":",";"],[".","'"],[" "]].map(c=>[c,1]));
const asciiCover=(img,cv,size,cols=ASCII_COLS)=>asciiArt(img,cv,size,size,cols);
const PHOTO_TONE={eq:.7,sharp:.4,gamma:.8};   // photos: tones spread evenly and lifted, so people and scenes read clearly
// Any image as ASCII in a w x h box (cropped to fill it). Returns {start,move,stop} for the hover ripples.
function asciiArt(img,cv,w,h,cols=ASCII_COLS,o={}){
  const sharp=o.sharp??.8,eq=o.eq??0,gam=o.gamma??1,nl=o.inv===false?10:RAMP.length;   // eq: spread tones evenly (photos); inv:false = glyphs only, no solid cells
  const k=3,W=Math.round(w*k),Hh=Math.round(h*k),cw=W/cols,fs=cw/.6,rows=Math.floor(Hh/fs);   // monospace glyphs are ~0.6em wide
  const ss=4,sc=document.createElement('canvas');sc.width=cols*ss;sc.height=rows*ss;const sg=sc.getContext('2d');   // supersample, then average per cell
  const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height,ar=W/(rows*fs),cwI=Math.min(iw,ih*ar),chI=cwI/ar;
  sg.drawImage(img,(iw-cwI)/2,(ih-chI)/2,cwI,chI,0,0,sc.width,sc.height);
  const d=sg.getImageData(0,0,sc.width,sc.height).data,L=new Float32Array(cols*rows);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){let t=0;for(let y=0;y<ss;y++)for(let x=0;x<ss;x++){const o=((j*ss+y)*sc.width+i*ss+x)*4;t+=.3*d[o]+.59*d[o+1]+.11*d[o+2]}L[j*cols+i]=t/(ss*ss)}
  const S=new Float32Array(L.length);   // unsharp mask so edges and lettering survive
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){let t=0,n=0;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){const a=i+x,b=j+y;if(a>=0&&b>=0&&a<cols&&b<rows){t+=L[b*cols+a];n++}}
    S[j*cols+i]=L[j*cols+i]+sharp*(L[j*cols+i]-t/n)}
  const so=[...S].sort((a,b)=>a-b),lo=so[Math.floor(so.length*.03)],hi=so[Math.floor(so.length*.97)];
  const lev=new Uint8Array(cols*rows),alt=new Uint8Array(cols*rows);   // darkness step and glyph choice per cell
  const rank=c=>{let a=0,b=so.length;while(a<b){const m=(a+b)>>1;if(so[m]<S[c])a=m+1;else b=m}return a/so.length};
  for(let c=0;c<lev.length;c++){let v=Math.min(1,Math.max(0,(S[c]-lo)/Math.max(1,hi-lo)));if(eq)v=(1-eq)*v+eq*rank(c);v=Math.pow(v,gam);lev[c]=Math.min(nl-1,Math.floor((1-v)*nl))}
  cv.width=W;cv.height=Hh;const g=cv.getContext('2d'),yo=(Hh-rows*fs)/2;
  g.font=`700 ${fs.toFixed(2)}px ui-monospace,"SF Mono",Menlo,Consolas,monospace`;g.textBaseline='top';
  // Hover: ripples spread out from the pointer, flipping the tone of the glyphs they pass over.
  const M=Math.max(W,Hh),SPD=.75*M,LIFE=1.1,BW=.035*M,HALO=.06*M,drops=[];let px=-1e4,py=-1e4,on=false;
  const draw=(now=0)=>{g.fillStyle='#f5f2ec';g.fillRect(0,0,W,Hh);const live=drops.length||on;
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const c=j*cols+i;let l=lev[c];
      if(live){const cx=(i+.5)*cw,cy=yo+(j+.5)*fs;let amp=0;
        for(const d of drops){const age=(now-d.t)/1000,r=age*SPD,k=(Math.hypot(cx-d.x,cy-d.y)-r)/BW;if(k>-3&&k<3)amp+=Math.exp(-k*k)*(1-age/LIFE)*.8}
        if(on){const k=Math.hypot(cx-px,cy-py)/HALO;if(k<3)amp+=.3*Math.exp(-k*k)}
        if(amp>.1){const dl=Math.round(Math.min(1,amp)*2);l=l<nl/2?Math.min(nl-1,l+dl):Math.max(0,l-dl);if(Math.random()<amp*.4)alt[c]=Math.floor(Math.random()*3)}}   // light cells darken, dark cells lighten
      const [set,inv]=RAMP[l],ch=set[alt[c]%set.length],x=i*cw,y=yo+j*fs;
      if(inv){g.fillStyle='#1b1b1b';g.fillRect(x,y,cw+.6,fs+.6);g.fillStyle='#f5f2ec'}else g.fillStyle='#1b1b1b';
      if(ch!==' ')g.fillText(ch,x,y)}};
  draw();
  let raf=0,last=0,lastDrop=0,dx=-1e4,dy=-1e4;
  const at=e=>{const r=cv.getBoundingClientRect();px=(e.clientX-r.left)/r.width*W;py=(e.clientY-r.top)/r.height*Hh};
  const drop=now=>{drops.push({x:px,y:py,t:now});if(drops.length>8)drops.shift();lastDrop=now;dx=px;dy=py};
  const loop=now=>{while(drops.length&&(now-drops[0].t)/1000>LIFE)drops.shift();
    if(on&&now-lastDrop>180&&Math.hypot(px-dx,py-dy)>.1*M)drop(now);   // moving the pointer keeps sending ripples
    if(now-last>40){last=now;draw(now)}
    if(on||drops.length)raf=requestAnimationFrame(loop);else{raf=0;alt.fill(0);draw()}};
  const kick=()=>{if(!raf)raf=requestAnimationFrame(loop)};
  return{start(e){on=true;if(e)at(e);drop(performance.now());kick()},move(e){at(e)},stop(){on=false;kick()}};
}

/* records on the ledges */
const albumEls=ALBUMS.map((a,n)=>{
  const f=document.createElement('div');f.className='album';const sz=66,x0=3800+(n%4)*76,y0=[294,394,494][Math.floor(n/4)]-sz;
  Object.assign(f.style,{left:x0+'px',top:y0+'px',width:sz+'px',height:sz+'px'});
  if(COVER_STYLE==='ascii'){f.innerHTML='<canvas class="cv"></canvas>';const cv=f.querySelector('canvas'),im=new Image();let ac=null;
    im.onload=()=>{ac=asciiCover(im,cv,sz-3)};im.onerror=()=>cv.replaceWith(Object.assign(document.createElement('div'),{className:'cv'}));im.src=a.src;
    f.addEventListener('mouseenter',e=>ac&&ac.start(e));f.addEventListener('mousemove',e=>ac&&ac.move(e));f.addEventListener('mouseleave',()=>ac&&ac.stop())}
  else{f.innerHTML=`<svg class="cv" viewBox="0 0 100 100">${(COVERS[n]||(()=>R(0,0,100,100,'dt')))()}</svg><img alt="">`;const im=f.querySelector('img');
    im.onerror=()=>im.remove();im.src=a.src}
  f.onmouseenter=()=>showCap(a.t,a.a,music.cur()===n?'Playing. Click to stop.':'Click to play it on the record player.');
  f.onmouseleave=()=>cap.classList.remove('show');
  f.onclick=e=>{e.stopPropagation();if(dragged>6)return;music.cur()===n?music.stop():(music.play(n),discover('records'));f.onmouseenter()};
  back.appendChild(f);return f});

/* record player: clicking a record sets it spinning (no sound) */
const music=(()=>{
  let cur=-1,last=0,raf=0,ang=0;
  const tt=document.getElementById('tt'),dot=document.getElementById('ttdot');
  function spin(){ang+=.06;dot.setAttribute('cx',(3668+Math.cos(ang)*26).toFixed(1));dot.setAttribute('cy',(442+Math.sin(ang)*3.4).toFixed(1));raf=requestAnimationFrame(spin)}
  function stop(){if(cur<0)return;albumEls[cur].classList.remove('on');cur=-1;cancelAnimationFrame(raf);tt.classList.remove('playing')}
  function play(n){stop();cur=last=n;albumEls[n].classList.add('on');tt.classList.add('playing');spin()}
  return{play,stop,cur:()=>cur,last:()=>last};
})();
/* coffee cup logo: logo.png cropped to the mark, then drawn as a fine character grid on the cup */
{const im=new Image();im.onload=()=>{
   const iw=im.naturalWidth,ih=im.naturalHeight,src=document.createElement('canvas');src.width=iw;src.height=ih;const sg=src.getContext('2d');
   sg.fillStyle='#fff';sg.fillRect(0,0,iw,ih);sg.drawImage(im,0,0);const sd=sg.getImageData(0,0,iw,ih).data;
   let x0=iw,y0=ih,x1=0,y1=0;for(let y=0;y<ih;y++)for(let x=0;x<iw;x++){const o=(y*iw+x)*4;if(.3*sd[o]+.59*sd[o+1]+.11*sd[o+2]<215){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}}
   const side=Math.max(x1-x0,y1-y0)+4,cx=(x0+x1)/2,cy=(y0+y1)/2;
   const cols=22,size=20,k=6,W=size*k,cw=W/cols,fs=cw/.6,rows=Math.floor(W/fs),ss=6;
   const c=document.createElement('canvas');c.width=cols*ss;c.height=rows*ss;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);
   g.drawImage(src,cx-side/2,cy-side/2,side,side,0,0,c.width,c.height);const d=g.getImageData(0,0,c.width,c.height).data;
   const ink=[];for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){let t=0;for(let y=0;y<ss;y++)for(let x=0;x<ss;x++){const o=((j*ss+y)*c.width+i*ss+x)*4;t+=1-(.3*d[o]+.59*d[o+1]+.11*d[o+2])/255}ink.push(t/(ss*ss))}
   const mx=Math.max(...ink)||1,R_=" .:-=+*%#@",out=document.createElement('canvas');out.width=out.height=W;const og=out.getContext('2d');
   og.font=`800 ${fs.toFixed(2)}px ui-monospace,"SF Mono",Menlo,monospace`;og.textBaseline='top';og.fillStyle='#1b1b1b';const yo=(W-rows*fs)/2;
   for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const v=Math.min(1,ink[j*cols+i]/mx*1.3);const ch=R_[Math.round(Math.pow(v,.75)*9)];if(ch!==' ')og.fillText(ch,i*cw,yo+j*fs)}
   document.getElementById('cuplogo').innerHTML=`<image href="${out.toDataURL()}" x="${5044.5-size/2}" y="451" width="${size}" height="${size}"/>`};im.src='logo.png'}

/* desk calendar: today's date */
{const cd=()=>{const d=new Date();document.getElementById('calD').textContent=d.getDate();
   document.getElementById('calM').textContent=d.toLocaleString('en',{month:'short'}).toUpperCase();
   document.getElementById('calW').textContent=d.toLocaleString('en',{weekday:'short'}).toUpperCase()};cd();setInterval(cd,60000)}

/* computer: click the screen to type; Enter "sends" the message (it floats away) and you start again */
const term=document.createElement('div');term.id='term';
Object.assign(term.style,{left:'4794px',top:'344px',width:'212px',height:'112px'});
term.innerHTML='<div class="tl"><span class="pr">&gt;</span> <span class="tt"></span><span class="ca"></span><span class="ph">type a message, press enter</span></div><input type="text" maxlength="160" aria-label="Type a message" autocomplete="off" spellcheck="false">';
front.appendChild(term);
const tIn=term.querySelector('input'),tTx=term.querySelector('.tt'),tLine=term.querySelector('.tl');
const typing=()=>document.activeElement===tIn;
term.onmouseenter=()=>showCap('screen','Click to type a message.');term.onmouseleave=()=>cap.classList.remove('show');
term.onclick=e=>{e.stopPropagation();if(dragged>6)return;discover('computer');tIn.focus()};
const idle=document.getElementById('idlecur');
tIn.onfocus=()=>{term.classList.add('on');idle.style.display='none'};tIn.onblur=()=>{term.classList.remove('on');idle.style.display=''};
tIn.oninput=()=>{tTx.textContent=tIn.value;term.classList.toggle('has',!!tIn.value)};
tIn.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')tIn.blur();
  if(e.key==='Enter'&&tIn.value.trim()){const g=tLine.cloneNode(true);g.classList.add('sent');g.querySelector('.ca')?.remove();term.appendChild(g);
    g.addEventListener('animationend',()=>g.remove());tIn.value='';tIn.oninput()}};

/* hotspots */
HOTSPOTS.forEach(h=>{
  const d=document.createElement('div');d.className='hot';
  Object.assign(d.style,{left:h.x+'px',top:h.y+'px',width:h.w+'px',height:h.h+'px'});
  const on=()=>{if(h.t||h.d)showCap(h.t,h.d,h.hint);d.classList.add('on')};
  const off=()=>{cap.classList.remove('show');d.classList.remove('on')};
  d.onmouseenter=on;d.onmouseleave=off;d.onclick=e=>{e.stopPropagation();if(dragged>6)return;on();if(ACTS[h.act])ACTS[h.act](e,h,d)};
  world.appendChild(d);
});
document.addEventListener('click',()=>cap.classList.remove('show'));
const sceneSvg=document.getElementById('scene');
const ACTS={
  bowl:()=>openZoom(),
  camera:()=>openCam(),
  turntable:()=>{discover('records');music.cur()>=0?music.stop():music.play(music.last())},
  bamboo:()=>{discover('bamboo');restart(document.getElementById('bam'),'rustle')},
  fig:()=>restart(document.getElementById('fig'),'rustle'),
  skis:()=>{discover('skis');restart(document.getElementById('skis'),'cross')},
  water:(()=>{let t=0;return()=>{const w=document.getElementById('water');w.classList.add('on');clearTimeout(t);t=setTimeout(()=>w.classList.remove('on'),4000)}})(),
  balls:(()=>{let busy=0;return()=>{discover('balls');if(busy)return;busy=1;const b=document.getElementById('tball');   // top ball rolls off the stack, away, and back
    const k=(dx,dy,r,o,e='ease-in-out')=>({transform:`translate(${dx}px,${dy}px) rotate(${r}deg)`,offset:o,easing:e});
    b.animate([k(0,0,0,0,'ease-in'),k(-9,2.5,-70,.08,'linear'),k(-14.6,12.3,-120,.14,'ease-out'),k(-150,12.3,-1180,.5),k(-150,12.3,-1180,.62),k(-14.6,12.3,-120,.9,'ease-in'),k(-9,2.5,-70,.95,'ease-out'),k(0,0,0,1)],{duration:5200}).onfinish=()=>busy=0}})(),
  petal:(e,h,d)=>{   // a petal falls from the flower nearest the click and settles on the table
    const r=d.getBoundingClientRect(),wx=h.x+(e.clientX-r.left)/r.width*h.w,wy=h.y+(e.clientY-r.top)/r.height*h.h;
    const ps=[...sceneSvg.querySelectorAll('.pt')].filter(p=>!p.classList.contains('gone'));if(!ps.length)return;
    const d2=p=>(p.cx.baseVal.value-wx)**2+(p.cy.baseVal.value-wy)**2;const p=ps.sort((a,b)=>d2(a)-d2(b))[0];
    const cx=p.cx.baseVal.value,cy=p.cy.baseVal.value,pr=p.r.baseVal.value,f=p.cloneNode();p.classList.add('gone');
    f.classList.add('fall');f.style.transformOrigin=`${cx}px ${cy}px`;sceneSvg.appendChild(f);
    const dx=(Math.random()-.5)*50,dy=500-pr*.55-cy,sw=Math.random()<.5?-1:1,T=(x,y,sx,sy,o)=>({transform:`translate(${x}px,${y}px) scale(${sx},${sy})`,offset:o});
    f.animate([T(0,0,1,1,0),T(dx*.3+sw*10,dy*.3,.8,1,.3),T(dx*.6-sw*10,dy*.65,1,.7,.6),T(dx,dy,1.1,.55,1)],{duration:1800,easing:'ease-in',fill:'forwards'})
     .onfinish=()=>setTimeout(()=>{f.animate([{opacity:1},{opacity:0}],{duration:900,fill:'forwards'}).onfinish=()=>{f.remove();p.classList.remove('gone')}},6000)},
};

/* ---------- dog (yellow lab): walks between the kitchen, the rug and its bed, then naps ---------- */
(function(){
  // local coords: facing right, paws on y=0; ~2.3px per cm, so about 55cm at the shoulder
  const head=closed=>P('M54 -150 C56 -166 76 -170 88 -162 C94 -158 96 -154 100 -152 L118 -150 C124 -149 126 -142 124 -136 C122 -130 116 -128 108 -128 C98 -126 88 -128 80 -132 C66 -134 56 -140 54 -150Z','o')
    +P('M66 -158 C58 -156 55 -146 57 -132 C59 -127 64 -127 67 -132 C72 -141 74 -151 72 -158Z','o')
    +E(122,-145,4.5,3.6,'s')+P('M110 -134 q-8 3 -15 -1')
    +(closed?`<path class="n ec" d="M84 -155 q5 4 10 0"/><circle class="s eo" cx="89" cy="-155" r="2.4"/>`:C(89,-155,2.4,'s'));
  const hind=(lx,c)=>`<g class="${c}">`+P(`M${lx-9} -94 C${lx-12} -60 ${lx} -44 ${lx-2} -26 L${lx-4} -7 Q${lx-5} 0 ${lx+3} 0 L${lx+9} 0 Q${lx+14} 0 ${lx+9} -7 L${lx+7} -28 C${lx+10} -46 ${lx+12} -62 ${lx+10} -94 Q${lx} -102 ${lx-9} -94Z`,'o')+`</g>`;
  const fore=(lx,c)=>`<g class="${c}">`+P(`M${lx-7} -82 L${lx-6} -8 Q${lx-7} 0 ${lx+1} 0 L${lx+9} 0 Q${lx+14} 0 ${lx+8} -8 L${lx+7} -82Z`,'o')+`</g>`;
  const stand=hind(-46,'l0')+fore(46,'l1')+hind(-55,'l2')+fore(32,'l3')
    +`<g class="tail">`+P('M-64 -106 C-86 -104 -100 -92 -110 -76 C-108 -72 -104 -72 -102 -75 C-94 -88 -82 -96 -64 -96Z','o')+`</g>`
    +P('M-66 -100 C-60 -114 -30 -114 0 -112 C18 -111 30 -116 40 -122 C50 -132 56 -142 64 -148 L84 -136 C76 -120 66 -100 60 -84 C58 -70 44 -64 26 -66 C6 -70 -22 -70 -40 -72 C-58 -72 -70 -84 -66 -100Z','o')
    +P('M-34 -74 C-30 -92 -44 -106 -62 -100')+P('M45 -134 L79 -126 L77 -119 L42 -127Z','s')+C(64,-117,3.5)
    +`<g class="hd">${head(false)}</g>`;
  const paw=(x0,x1,y)=>P(`M${x0+6} ${y-7} H${x1} a7 7 0 0 1 0 14 H${x0+6} a6 7 0 0 1 0 -14z`,'o');
  const lie=P('M-74 -12 C-96 -12 -112 -8 -120 -2 C-118 2 -113 2 -108 0 C-98 -3 -86 -4 -74 -4Z','o')+paw(56,108,-12)
    +`<g class="lb">`+P('M-78 -4 C-86 -28 -66 -56 -30 -56 C0 -57 26 -56 42 -48 C56 -40 60 -22 56 -8 C54 -3 50 0 44 0 L-72 0 C-76 0 -78 -2 -78 -4Z','o')
    +P('M-24 -2 C-16 -18 -24 -40 -46 -43 C-62 -44 -72 -32 -70 -18')+paw(-30,-8,-7)+`</g>`+paw(44,102,-7)
    +`<g class="lhd"><g transform="translate(-8 112)">${head(true)}</g></g>`;
  const BED=[4340,629];
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.id='dogs';
  ['width','height'].forEach((k,i)=>svg.setAttribute(k,[W,H][i]));svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  svg.innerHTML=R(BED[0]-118,592,236,44,'o',22)+E(BED[0],616,100,12,'dt')
    +`<g id="dog"><g class="fl"><rect class="hit" x="-124" y="-174" width="252" height="180" fill="transparent"/>`
    +`<g class="pose ps">${stand}</g><g class="pose pl" style="opacity:0">${lie}</g></g>`
    +`<g class="zz" style="opacity:0"><text class="tx">z</text><text class="tx">z</text><text class="tx">z</text></g><g class="wp"><text class="tx woof">woof</text></g></g>`
    +R(BED[0]-122,614,244,24,'o',12);
  world.appendChild(svg);
  const dog=svg.querySelector('#dog'),fl=dog.querySelector('.fl'),ps=dog.querySelector('.ps'),pl=dog.querySelector('.pl'),
    legs=[0,1,2,3].map(i=>dog.querySelector('.l'+i)),tail=dog.querySelector('.tail'),hd=dog.querySelector('.hd'),
    lb=dog.querySelector('.lb'),lhd=dog.querySelector('.lhd'),ec=dog.querySelector('.ec'),eo=dog.querySelector('.eo'),zz=dog.querySelector('.zz');
  const LX=[-46,46,-55,32],LY=[-92,-80,-92,-80],woof=dog.querySelector('.woof'),wp=dog.querySelector('.wp');
  const SPOTS=[{x:760,y:634},{x:3250,y:636},{x:BED[0],y:BED[1]+3}];   // kitchen, rug, bed
  const rnd=(a,b)=>a+Math.random()*(b-a);
  let dx=1180,dy=634,face=-1,st='walk',cur=0,tgt=SPOTS[0],tmr=0,ph=0,t=0,prev=0;
  const hm=/dog=(\d)/.exec(location.hash);if(hm){cur=+hm[1]%3;tgt=SPOTS[cur];dx=tgt.x;dy=tgt.y;st='sleep';tmr=rnd(35,70)}
  const lying=()=>st==='rest'||st==='sleep'||st==='wake';
  const wake=()=>{if(st==='sleep'||st==='rest'){st='wake';tmr=1.3}};
  const label=()=>showCap('dog',st==='sleep'?'Asleep. Click to wake.':st==='walk'?'On the move.':'Awake.');
  dog.onmouseenter=label;dog.onmouseleave=()=>cap.classList.remove('show');
  dog.onclick=e=>{e.stopPropagation();if(dragged>6)return;discover('dog');
    wp.setAttribute('transform',lying()?`translate(${face*118} -62)`:`translate(${face*132} -170)`);woof.setAttribute('text-anchor',face>0?'start':'end');restart(woof,'go');
    wake();label()};
  function step(now){
    const dt=Math.min(.05,(now-(prev||now))/1000);prev=now;t+=dt;
    if(st==='walk'){
      const vx=x/sc,vis=dx>vx-200&&dx<vx+innerWidth/sc+200,sp=vis?140:420,dir=Math.sign(tgt.x-dx)||1;
      face=dir;dx+=dir*sp*dt;ph+=sp*dt*.055;dy+=(tgt.y-dy)*Math.min(1,dt*1.5);
      if((tgt.x-dx)*dir<=0){dx=tgt.x;st='sniff';tmr=1}
    }else if((tmr-=dt)<=0){
      if(st==='sniff'){st='rest';tmr=2.2}
      else if(st==='rest'){st='sleep';tmr=rnd(35,70)}
      else if(st==='sleep')wake();
      else if(st==='wake'){st='up';tmr=.5}
      else if(st==='up'){let n;do n=Math.floor(Math.random()*3);while(n===cur);cur=n;tgt=SPOTS[n];st='walk'}
    }
    const walking=st==='walk',a=walking?Math.sin(ph)*15:0;
    legs.forEach((g,i)=>g.setAttribute('transform',`rotate(${(i===0||i===3)?a:-a} ${LX[i]} ${LY[i]})`));
    ps.setAttribute('transform',`translate(0 ${walking?(-Math.abs(Math.cos(ph))*2.2).toFixed(2):0})`);
    tail.setAttribute('transform',`rotate(${(Math.sin(t*(walking?9:6))*(st==='sniff'||st==='up'||walking?12:0)).toFixed(1)} -64 -101)`);
    hd.setAttribute('transform',st==='sniff'?'rotate(24 60 -128)':'');
    const asleep=st==='sleep';
    ps.style.opacity=lying()?0:1;pl.style.opacity=lying()?1:0;
    lb.setAttribute('transform',`scale(1 ${asleep?(1+.035*Math.sin(t*1.7)).toFixed(4):1})`);
    lhd.setAttribute('transform',asleep?'':'translate(0 -12) rotate(-6 50 -30)');
    ec.style.display=asleep?'':'none';eo.style.display=asleep?'none':'';
    zz.style.opacity=asleep?1:0;zz.setAttribute('transform',`translate(${face*112} -66)`);
    fl.setAttribute('transform',`scale(${face} 1)`);
    dog.setAttribute('transform',`translate(${dx.toFixed(1)} ${dy.toFixed(1)})`);
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
})();


/* ---------- zoomed fruit bowl (top-down) ---------- */
const NS='http://www.w3.org/2000/svg',zoom=document.getElementById('zoom'),zs=document.getElementById('zsvg');
zs.setAttribute('viewBox','0 0 1000 700');
zs.innerHTML=`<circle cx="520" cy="372" r="250" fill="url(#dot)"/>${BOWL_TOP}<g id="zf"></g>`;
const zf=zs.querySelector('#zf');
const ZS=1.15;
const place=o=>{const k=1+.09*o.lift;o.g.setAttribute('transform',`translate(${o.x} ${o.y}) rotate(${o.r+o.lean}) scale(${o.s*ZS*k} ${ZS*k})`)};
const clampO=(o,bounce)=>{const cx=Math.min(950,Math.max(50,o.x)),cy=Math.min(650,Math.max(50,o.y));
  if(bounce){if(cx!==o.x)o.vx*=-.5;if(cy!==o.y)o.vy*=-.5}o.x=cx;o.y=cy};
const FR=TFRUITS.map(f=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','fr');g.innerHTML=f.k==='pear'?pearTop():fruit(f.k,false);g.style.cursor='grab';zf.appendChild(g);
  const o={g,x:f.x,y:f.y,r:f.r,rt:f.r,s:f.s||1,vx:0,vy:0,lean:0,lv:0,lift:0,liftv:0};place(o);g.__o=o;return o});
const zpt=e=>{const p=zs.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(zs.getScreenCTM().inverse())};
let hold=null,zraf=0;
function zstep(){
  FR.forEach(o=>{const held=hold&&hold.o===o;
    if(held)o.vx*=.85,o.vy*=.85;else{o.x+=o.vx;o.y+=o.vy;o.vx*=.93;o.vy*=.93;clampO(o,true)}
    const tgt=held?Math.max(-16,Math.min(16,o.vx*1.4)):0;                 // sway with movement, then wobble back to rest
    o.lv+=(tgt-o.lean)*.18;o.lv*=.72;o.lean+=o.lv;
    o.liftv+=((held?1:0)-o.lift)*.25;o.liftv*=.6;o.lift+=o.liftv;           // little pick-up pop
    o.r+=(o.rt-o.r)*.2;place(o)});
  zraf=requestAnimationFrame(zstep);
}
let zDownOnFruit=false;
zs.addEventListener('click',e=>{if(zDownOnFruit)return;const p=zpt(e);if(Math.hypot(p.x-500,p.y-350)>250)closeZoom()});
zs.addEventListener('pointerdown',e=>{const g=e.target.closest('.fr');zDownOnFruit=!!g;if(!g)return;const o=g.__o,p=zpt(e);
  hold={o,dx:o.x-p.x,dy:o.y-p.y};o.vx=o.vy=0;zf.appendChild(g);g.style.cursor='grabbing';zs.setPointerCapture(e.pointerId)});
zs.addEventListener('pointermove',e=>{if(!hold)return;const p=zpt(e),o=hold.o,nx=p.x+hold.dx,ny=p.y+hold.dy;
  o.vx=o.vx*.5+(nx-o.x)*.5;o.vy=o.vy*.5+(ny-o.y)*.5;o.x=nx;o.y=ny;clampO(o)});
const release=()=>{if(!hold)return;hold.o.g.style.cursor='grab';hold=null};
zs.addEventListener('pointerup',release);zs.addEventListener('pointercancel',release);
zs.addEventListener('dblclick',e=>{const g=e.target.closest('.fr');if(!g)return;g.__o.rt+=40});
const openZoom=()=>{zoom.classList.add('on');cap.classList.remove('show');if(!zraf)zstep()};
const closeZoom=()=>{zoom.classList.remove('on');cancelAnimationFrame(zraf);zraf=0};
document.getElementById('zclose').onclick=closeZoom;
addEventListener('keydown',e=>{if(e.key==='Escape'){closeZoom();closeCam()}});
const zoomOn=()=>zoom.classList.contains('on');

/* ---------- camera close-up: a digital camera back; ▶ flips through CAMERA_PHOTOS (shown as ASCII) ---------- */
const cam=document.getElementById('cam'),cs=document.getElementById('csvg');
cs.setAttribute('viewBox','0 0 1000 640');
{const btn=(k,x,y,w,h,lab)=>`<g class="cb" data-k="${k}"><rect class="o bt" x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}"/><text class="cl" x="${x+w/2}" y="${y+h/2+4.5}">${lab}</text></g>`;
 const arr=(k,cx,cy,rot)=>`<g class="cb" data-k="${k}"><circle class="ht" cx="${cx}" cy="${cy}" r="30"/><path class="s bt ar" d="M-9 5 L0 -7 L9 5Z" transform="translate(${cx} ${cy}) rotate(${rot})"/></g>`;
 cs.innerHTML=`<g id="camg">
  <rect class="o" x="76" y="172" width="18" height="44" rx="5"/><rect class="o" x="906" y="172" width="18" height="44" rx="5"/>
  <g class="cb" data-k="power"><rect class="o bt" x="460" y="96" width="56" height="16" rx="6"/></g>
  <g class="cb" data-k="dial"><rect class="o bt" x="556" y="84" width="104" height="28" rx="4"/>${[0,1,2,3,4,5,6,7,8].map(i=>L(568+i*10,90,568+i*10,106)).join('')}</g>
  <g class="cb" data-k="shutter"><rect class="o bt" x="700" y="90" width="96" height="22" rx="8"/><rect class="o bt" x="716" y="78" width="64" height="14" rx="7"/></g>
  <rect class="o" x="90" y="108" width="820" height="446" rx="44"/>
  <rect class="dt" x="872" y="150" width="20" height="360" rx="10"/>
  <rect class="o" x="128" y="156" width="508" height="368" rx="16"/>
  <rect id="cscr" class="s" x="148" y="174" width="468" height="332" rx="5"/>
  <clipPath id="cclip"><rect x="148" y="174" width="468" height="332" rx="5"/></clipPath>
  <image id="cimg" x="148" y="174" width="468" height="332" preserveAspectRatio="xMidYMid slice" clip-path="url(#cclip)" style="display:none"/>
  <path d="M176 196 l60 0 M176 206 l30 0" stroke="#f5f2ec" stroke-width="1.5" opacity=".3" stroke-linecap="round"/>
  <g id="chud" style="display:none"><rect x="160" y="186" width="120" height="26" rx="3" fill="#1b1b1b" opacity=".75"/><text id="ccnt" class="cl" x="220" y="204" fill="#f5f2ec">01 / 05</text></g>
  <circle id="cled" class="o" cx="852" cy="132" r="5"/>
  ${btn('menu',672,170,84,38,'MENU')}${btn('disp',774,170,84,38,'DISP')}
  <circle class="o" cx="765" cy="326" r="92"/>
  ${arr('up',765,262,0)}${arr('right',829,326,90)}${arr('down',765,390,180)}${arr('left',701,326,270)}
  <g class="cb" data-k="ok"><circle class="o bt" cx="765" cy="326" r="36"/><text class="cl" x="765" y="331">OK</text></g>
  ${btn('play',672,446,84,38,'▶')}${btn('del',774,446,84,38,'DEL')}
 </g>`;}
const cimg=cs.querySelector('#cimg'),cscr=cs.querySelector('#cscr'),chud=cs.querySelector('#chud'),ccnt=cs.querySelector('#ccnt'),cled=cs.querySelector('#cled');
const camSrc=CAMERA_PHOTOS.map((src,n)=>{const o={src:null};const ph=()=>{const cv=document.createElement('canvas');
    dither(cv,468,332,3,(u,v)=>.2+.65*sm(.3,.8,fbm(u*3+n*5,v*2.4,n+11)));const g=cv.getContext('2d');g.globalCompositeOperation='destination-over';g.fillStyle='#f5f2ec';g.fillRect(0,0,cv.width,cv.height);g.globalCompositeOperation='source-over';g.fillRect(14,cv.height-34,40,22);
    g.fillStyle='#1b1b1b';g.font='12px ui-monospace,Menlo,monospace';g.fillText(String(n+1).padStart(2,'0'),22,cv.height-18);o.src=cv.toDataURL()};
  const im=new Image();im.onload=()=>{const cv=document.createElement('canvas');/* close-up screen is big: finer grid, softer tones */asciiArt(im,cv,468,332,340,{eq:.5,sharp:.6,gamma:.9});o.src=cv.toDataURL()};im.onerror=ph;im.src=src;return o});
let camPlay=false,camI=0;
const camShow=()=>{cs.querySelectorAll('.cb').forEach(g=>g.classList.toggle('off',!camLive(g.dataset.k)));chud.style.display=cimg.style.display=camPlay&&camSrc.length?'':'none';cled.setAttribute('class',camPlay?'s':'o');
  if(!camPlay||!camSrc.length)return;const c=camSrc[camI];cimg.setAttribute('href',c.src||'');
  ccnt.textContent=`${String(camI+1).padStart(2,'0')} / ${String(camSrc.length).padStart(2,'0')}`};
const camLive=k=>k==='play'||(camPlay&&(k==='left'||k==='right'));   // only ▶, and the side arrows once a photo is showing, do anything
const camPress=k=>{if(!camLive(k))return;const g=cs.querySelector(`.cb[data-k="${k}"]`);if(g){g.classList.add('pr');setTimeout(()=>g.classList.remove('pr'),140)}
  if(k==='play'){camPlay=!camPlay;camShow()}
  else if(camPlay&&(k==='right'||k==='left')){camI=(camI+(k==='right'?1:-1)+camSrc.length)%camSrc.length;camShow()}};
cs.addEventListener('pointerdown',e=>{const g=e.target.closest('.cb');if(g)camPress(g.dataset.k)});
camShow();
cam.addEventListener('click',e=>{if(!e.target.closest('#camg'))closeCam()});
const camOn=()=>cam.classList.contains('on');
const openCam=()=>{discover('camera');cam.classList.add('on');cap.classList.remove('show')};
const closeCam=()=>{cam.classList.remove('on');camPlay=false;camShow()};
document.getElementById('cclose').onclick=e=>{e.stopPropagation();closeCam()};
addEventListener('keydown',e=>{if(!camOn())return;if(e.key==='ArrowRight')camPress('right');if(e.key==='ArrowLeft')camPress('left');if(e.key==='Enter'||e.key===' ')camPress('play')});

/* ---------- start screen ---------- */
const intro=document.getElementById('intro');
intro.querySelector('p').textContent=INTRO.text;intro.querySelector('button').textContent=INTRO.cta+' →';
const introOn=()=>!intro.classList.contains('off');
const enter=()=>{intro.classList.add('off')};
intro.querySelector('button').onclick=e=>{e.stopPropagation();enter()};
addEventListener('keydown',e=>{if(introOn()&&e.key==='Enter')enter()});
const blocked=()=>zoomOn()||camOn()||introOn();

/* scrolling */
const title=document.getElementById('title');
let sc=1,x=0,target=0,max=0;
function size(){sc=innerHeight/H;max=Math.max(0,W*sc-innerWidth);target=Math.min(target,max)}
addEventListener('resize',size);size();
if(/zoom/.test(location.hash))openZoom();
const hv=/v=(\d)/.exec(location.hash);if(hv)WINDOWS.forEach(w=>{w.cur=+hv[1];drawWin(w,0)});
const hx=/x=(\d+)/.exec(location.hash);if(hx){x=target=Math.min(max,+hx[1]*sc)}
addEventListener('wheel',e=>{e.preventDefault();if(blocked())return;target=Math.min(max,Math.max(0,target+(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)))},{passive:false});
addEventListener('keydown',e=>{const k=e.key;if(blocked()||typing())return;
  if(k==='ArrowRight'||k===' ')target+=innerWidth*.4;if(k==='ArrowLeft')target-=innerWidth*.4;
  target=Math.min(max,Math.max(0,target))});
let drag=null;
addEventListener('pointerdown',e=>{if(blocked())return;dragged=0;drag={x:e.clientX,t:target};document.body.classList.add('drag')});
addEventListener('pointermove',e=>{if(drag){dragged=Math.max(dragged,Math.abs(e.clientX-drag.x));target=Math.min(max,Math.max(0,drag.t-(e.clientX-drag.x)))}});
addEventListener('pointerup',()=>{drag=null;document.body.classList.remove('drag')});

const air=document.getElementById('air');
let last=0,tt=0;
function frame(now){
  x+=(target-x)*.1;if(Math.abs(target-x)<.05)x=target;
    world.style.transform=`translate3d(${-x}px,0,0) scale(${sc})`;
  air.style.backgroundPosition=`${-x*.4}px 0`;
  title.style.opacity=Math.max(0,1-x/300);
  const wx=x/sc;
  if(now-last>120){last=now;tt+=.004;
    views.forEach(w=>{if(w.x+w.w>wx&&w.x<wx+innerWidth/sc)drawWin(w,tt)})}
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

if(/anim=(\d+)/.test(location.hash)){const T=+/anim=(\d+)/.exec(location.hash)[1];setTimeout(()=>document.getAnimations().forEach(an=>{an.pause();an.currentTime=T}),300)}
