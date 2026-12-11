const $=s=>document.querySelector(s);
const PN=["Kick","Snare","Clap","Hat","Open","Rim","Tom","Cowbell","Bass","Sub","Stab","Lead","Acid","Crash","Sample","Zap"];
const SN=PN.concat(["Pluck","Pad","Perc","Rev Bass","Screech","FM Bell","Supersaw","Reese","Hoover","Rimshot","Kick 808","Kick Click","Snare 808","Snare Tekk","Conga","Shaker","Tambo","Clave","Snap","Riser","Siren","E-Piano","Organ","Strings","Brass","Flute","Marimba","Guitar","Choir","Wobble","Glock","Kalimba"]);
const VT=[1,0.86,1.63,2.17,1.11,2.11,0.35,0.79,0.94,0.35,1.68,1.22,0.67,0.44,1,1.24,0.79,1.02,0.86,0.55,0.84,0.49,0.81,0.65,1.03,1.24,0.38,0.65,0.63,0.51,0.39,0.72,0.69,0.7,2.17,2.5,0.66,0.42,0.71,1.13,0.92,0.38,0.43,0.48,2.48,0.48,0.55,0.43],VP=Array(48).fill(1);VP[0]=.14;

/* Klangkatalog im Stil der Electribe-2-Kategorien (eigene Synthese, keine Korg-Samples) */
const KR=[["Kick 909",200,48,.06,.38,.3,0,"sine"],["Kick Punch",260,55,.04,.28,.5,0,"sine"],["Kick Deep",120,38,.09,.6,.1,0,"sine"],["Kick Sub",90,36,.12,.8,0,0,"sine"],["Kick Short",220,60,.03,.14,.3,0,"sine"],["Kick Long",180,42,.1,.9,.1,0,"sine"],["Kick Dist",300,46,.07,.4,.4,1,"sine"],["Kick Gabber",420,50,.11,.5,.6,1,"sine"],["Kick Tri",240,50,.06,.3,.3,0,"triangle"],["Kick Lo-Fi",160,70,.05,.25,.2,1,"triangle"],["Kick Rave",330,52,.08,.45,.5,1,"sine"],["Kick Thump",140,44,.08,.5,.2,0,"sine"],["Kick Boom",100,34,.15,1.1,0,0,"sine"],["Kick Snap",350,65,.03,.2,.7,0,"sine"]],
SR=[["Snare 909",1800,"highpass",.2,.6,220,110,.1,.5],["Snare Tight",2500,"highpass",.1,.6,260,160,.07,.5],["Snare Fat",1200,"highpass",.28,.6,180,90,.15,.6],["Snare Rim Shot",3000,"bandpass",.08,.5,400,250,.05,.6],["Snare Lo-Fi",1500,"bandpass",.18,.55,200,120,.1,.4],["Snare Crack",4000,"highpass",.12,.7,300,150,.06,.4],["Snare Gate",2000,"highpass",.14,.7,210,100,.14,.6],["Snare Brush",3500,"bandpass",.3,.4,0,0,0,0],["Snare Tom",900,"bandpass",.16,.4,160,90,.2,.7],["Snare Piccolo",3200,"highpass",.1,.6,330,200,.08,.5]],
CLR=[["Clap 909",3,.012,1500,.16,.5],["Clap Tight",3,.008,2000,.09,.5],["Clap Room",5,.016,1200,.3,.45],["Clap Snap",2,.01,2400,.07,.55]],
HHR=[["Hat Closed 2",8000,.03,.3,"highpass"],["Hat Tick",10000,.015,.3,"highpass"],["Hat Pedal",6000,.05,.25,"bandpass"],["Hat Lo-Fi",5000,.05,.3,"bandpass"],["Hat Open 2",7500,.25,.25,"highpass"],["Hat Open Long",6500,.45,.22,"highpass"],["Hat Sizzle",9000,.35,.2,"highpass"],["Hat Half",7000,.12,.25,"highpass"]],
XR=[["Ride","square",[3400,4200,5300,6800],.8,.12,6500,.5,.12],["Crash 2","square",[2900,4100,5600,7300],1.4,.12,5000,1.3,.2],["China","square",[2500,3700,5100,6400],1,.12,4500,.9,.2],["Splash","square",[4500,5800,7200,8500],.5,.1,7000,.45,.2],["Cowbell 2","square",[540,800],.3,.14,0,0,0],["Wood Block","sine",[1700,2600],.05,.4,0,0,0],["Triangle","sine",[3400,5100],.7,.25,0,0,0]],
TMR=[["Tom Low",110,70,.4,.8,.1],["Tom Mid",160,100,.32,.8,.08],["Tom Hi",230,150,.25,.8,.06],["Tom Floor",85,55,.5,.9,.12],["Tom Electro",300,100,.3,.7,.12]],
PCR=[["Bongo Hi",420,1.4,.8,.1,.6],["Bongo Lo",300,1.4,.8,.14,.6],["Timbale",520,2.1,1.5,.22,.5],["Block FM",880,3.1,.8,.06,.6],["Clave 2",2200,1.5,.3,.05,.5],["Agogo",660,2.7,1.2,.35,.4],["Tabla",180,1.6,2,.3,.6],["Steel Drum",440,3.5,1,.5,.4],["Zap FM",1400,1.2,4,.12,.4],["Blip",900,2,3,.06,.4]],
NZR=[["Maracas","highpass",5500,.07,.3],["Shaker Long","bandpass",6500,.16,.3],["Guiro","bandpass",3500,.22,.35],["Noise White","highpass",200,.45,.3],["Noise Pink","lowpass",1800,.55,.5],["Static","bandpass",9000,.3,.25],["Wind","bandpass",900,.8,.35],["Rumble","lowpass",180,.9,.7]],
SYR=[["Bass Saw",["sawtooth"],[0],-2,2400,260,3,.35,.35,0,.4],["Bass Square",["square"],[0],-2,1800,240,3,.35,.3,0,.4],["Bass Detune",["sawtooth","sawtooth"],[-10,10],-2,2000,280,2,.4,.25,0,.4],["Bass Pluck",["triangle","sawtooth"],[0,0],-1,2600,300,2,.18,.3,0,.3],["Bass Growl",["sawtooth","square"],[-18,18],-2,3500,180,8,.5,.22,0,.3],["Bass Sub Sine",["sine"],[0],-2,2000,2000,0,.6,.7,0,0],["Bass Rubber",["square"],[0],-2,1200,120,10,.3,.35,0,.4],["Bass Fat",["sawtooth","sawtooth","square"],[-14,0,14],-2,1600,260,2,.5,.22,0,.5],
["Lead Saw 2",["sawtooth"],[0],0,6000,3500,2,.35,.14,0,0],["Lead Square 2",["square"],[0],0,5000,2500,2,.35,.14,0,0],["Lead Detune",["sawtooth","sawtooth"],[-12,12],0,6000,3000,2,.5,.12,.01,0],["Lead Trance",["sawtooth","sawtooth","sawtooth"],[-20,0,20],0,7000,3500,2,.6,.1,0,0],["Lead Soft",["triangle","sine"],[0,7],0,4000,3000,1,.45,.2,.02,0],
["Pad Warm",["sawtooth","triangle"],[-8,8],-1,1500,900,1,1.4,.12,.25,0],["Pad Glass",["sine","triangle"],[-5,5],0,5000,3000,1,1.5,.14,.3,0],["Pad Dark",["sawtooth","square"],[-12,12],-1,900,500,2,1.6,.1,.3,0],["Pad Wide",["sawtooth","sawtooth","sawtooth"],[-25,0,25],-1,2000,1200,1,1.6,.09,.35,0],
["Stab Short",["sawtooth","square"],[-6,6],0,4000,800,3,.2,.2,0,0],["Stab Rave",["sawtooth","sawtooth"],[-15,15],0,6000,1500,4,.22,.2,0,0],["Arp Pluck",["square"],[0],0,4500,900,3,.18,.2,0,0]],
FMR=[["Clav",3,2.5,.3,.4,0],["Harp",2,1,.9,.35,0],["Vibes",4,.6,1.2,.3,0],["Bell 2",3.5,1.5,1.6,.25,1],["Tubular",2.76,1,2.2,.25,0],["Piano",1,2.2,1.1,.35,0],["Pluck FM",2,3,.25,.4,0]];
const DR=[].concat(KR.map(a=>({k:"K",a})),SR.map(a=>({k:"S",a})),CLR.map(a=>({k:"C",a})),HHR.map(a=>({k:"H",a})),XR.map(a=>({k:"X",a})),TMR.map(a=>({k:"T",a})),PCR.map(a=>({k:"P",a})),NZR.map(a=>({k:"N",a})),SYR.map(a=>({k:"Y",a})),FMR.map(a=>({k:"M",a})));
DR.forEach(d=>SN.push(d.a[0]));for(let i=48;i<SN.length;i++){VT[i]=1;VP[i]=1}
const isBass=s=>[8,9,12,19,23,45].includes(s)||(s>=48&&DR[s-48].a[0].startsWith("Bass")),isPad=s=>[10,17,22,38,39,43,44].includes(s)||(s>=48&&/^(Pad|Stab)/.test(DR[s-48].a[0])),isKick=s=>s==0||s==26||s==27||(s>=48&&DR[s-48].k=="K");
const KEYS=["k","s","c","h","o","r","m","w","b","u","t","l","a","x",null,"z"];
const NOTE=i=>(i>=8&&i<=12)||[16,17,19,20,21,22,23,24].includes(i)||(i>=37&&i<=47)||(i>=48&&"YM".includes(DR[i-48].k)),VN=i=>SN[VO[i]];
const KITS=Object.fromEntries(Object.entries({
"Hard Tekk":{kf:340,kb:44,ks:.1,kd:.42,kx:1,ck:.55,sd:.14,sf:200,ho:.1,bw:"triangle",bd:.24,bc:300,bq:.8,be:2.5,bs:.5,gl:0,dk:.8,dt:.16},
"Tekno":{kf:240,kb:46,ks:.09,kd:.34,kx:.75,ck:.35,sd:.18,sf:180,ho:.18,bw:"triangle",bd:.2,bc:340,bq:1,be:2.5,bs:.45,gl:0,dk:.65,dt:.15},
"Boom Bap":{kf:130,kb:48,kd:.32,kx:0,sd:.22,sf:170,ho:.3,bw:"triangle",bd:.3,gl:0},
"808 Trap":{kf:150,kb:38,kd:.7,kx:.15,sd:.2,sf:190,ho:.35,bw:"sine",bd:.9,gl:1},
"House":{kf:190,kb:50,ks:.08,kd:.3,kx:.3,ck:.2,sd:.16,sf:190,ho:.22,bw:"triangle",bd:.22,bc:420,bq:2,be:3,bs:.4,gl:0,dk:.6,dt:.22,dp:.4},
"Techno":{kf:230,kb:44,ks:.09,kd:.34,kx:.6,ck:.3,sd:.12,sf:195,ho:.14,bw:"sawtooth",bd:.18,bc:260,bq:1.5,be:2.5,bs:.5,gl:0,dk:.7,dt:.18,dp:.3}
}).map(([n,v])=>[n,Object.assign({bc:600,bq:4,be:3,bs:0,ks:.07,ck:0,dk:0,dt:.15,dp:0},v)])),KN=Object.keys(KITS);
const PR=[
{n:"Hardtekk 175",bpm:175,kit:"Hard Tekk",k:"x...x...x...x..x",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"..x.......x.....",b:"..0...0...0...3.",t:"0.......3.....5.",x:"x...............",z:"...............x"},
{n:"Hardtekk Rolling 180",bpm:180,kit:"Hard Tekk",k:"x...x...x...x.xx",c:"....x.......x...",h:"x.xxx.xxx.xxx.xx",o:"..x...x...x...x.",b:".0.0.0.0.0.0.0.0",t:"0.......5.......",z:"...............x"},
{n:"Hardtekk Bounce 178",bpm:178,kit:"Hard Tekk",k:"x...x...x...x...",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"..x...x...x...x.",b:"..0.0...0.3.0...",u:"0...............",x:"x..............."},
{n:"Hardtekk Acid 178",bpm:178,kit:"Hard Tekk",k:"x...x...x...x...",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"..x...x...x...x.",a:"0.0.3.0.0.5.0.7.",x:"x..............."},
{n:"Tekk Kickroll 180",bpm:180,kit:"Hard Tekk",k:"x...x...x.x.xxxx",c:"....x.......x...",h:"..x...x...x...x.",b:"..0...0.........",x:"x...............",z:"...............x"},
{n:"Frenchcore 200",bpm:200,kit:"Hard Tekk",k:"x...x...x...x...",c:"....x.......x...",h:"..x...x...x...x.",u:"0..00..00..00..0",z:"..............x.",x:"x..............."},
{n:"Hardstyle 150",bpm:150,kit:"Hard Tekk",k:"x...x...x...x...",s:"....x.......x...",o:"..x...x...x...x.",u:"..0...0...0...0.",l:"0..0..0..0..0..0",x:"x..............."},
{n:"Gabber 190",bpm:190,kit:"Hard Tekk",k:"x...x...x...x...",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",u:"0...0...0...0...",z:"..............x."},
{n:"Tekno 160",bpm:160,kit:"Tekno",k:"x...x...x...x...",s:"....x.......x..x",r:".x...x...x...x..",h:"x.x.x.x.x.x.x.x.",o:"..x...x...x...x.",b:"0..0.3..0..0.5..",t:"0.......3......."},
{n:"Tribe Tekk 170",bpm:170,kit:"Tekno",k:"x...x...x...x...",s:"....x..x....x...",r:".x...x...x...x..",m:"......x.......x.",h:"x.x.x.x.x.x.x.x.",b:"0..0..3.0..0..5."},
{n:"Acidtekk 150",bpm:150,kit:"Tekno",k:"x...x...x...x...",c:"....x.......x...",h:".x.x.x.x.x.x.x.x",o:"x.......x.......",a:"0.03.0c.0.50.3.7"},
{n:"Rave Stabs 165",bpm:165,kit:"Tekno",k:"x...x...x...x...",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"..x...x...x...x.",b:"..0...0...0...0.",t:"0..0..3..5..7...",l:"..........0.3.5."},
{n:"Breaks Tekk 170",bpm:170,kit:"Tekno",k:"x.....x...x...x.",s:"....x..x.x..x...",h:"x.xxx.xxx.xxx.xx",b:"0.....0...3...5.",x:"x..............."},
{n:"Dub Tekk 155",bpm:155,kit:"Tekno",k:"x...x...x...x...",r:"..x...x...x...x.",o:".......x.......x",u:"0.......3.......",t:"...0.......0...."},
{n:"Minimal Tekk 145",bpm:145,kit:"Tekno",k:"x...x...x...x...",h:"x.xxx.x.x.xxx.x.",w:"...x......x.....",b:".0..0..0.0..0..."},
{n:"Jungle 165",bpm:165,kit:"Tekno",k:"x.........x.....",s:"....x..x.x..x...",h:"x.x.x.x.x.x.x.x.",b:"0.........3....."},
{n:"Boom Bap 90",bpm:90,sw:25,kit:"Boom Bap",k:"x.....x...x.....",s:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"......x.......x.",b:"0.....0...3....."},
{n:"Old School 100",bpm:100,sw:15,kit:"Boom Bap",k:"x..x..x...x.x...",s:"....x.......x...",c:"....x.......x...",w:"..x...x.......x.",h:"x.x.x.x.x.x.x.x."},
{n:"West Coast 95",bpm:95,sw:20,kit:"Boom Bap",k:"x.....x.x.......",s:"....x.......x...",h:"x.x.x.x.x.x.x.x.",b:"0..0..0.....5...",l:"..0.....3.5....."},
{n:"Lo-Fi 80",bpm:80,sw:35,kit:"Boom Bap",k:"x.....x..x......",s:"....x.......x...",h:"x.x.x.x.x.x.x.x.",r:".......x.......x",b:"0.....5...3.....",t:"0.......7......."},
{n:"Boom Bap Swing 85",bpm:85,sw:40,kit:"Boom Bap",k:"x.....x...x...x.",s:"....x.......x...",h:"x.xxx.x.x.xxx.x.",o:"..............x.",b:"0.....0...5....."},
{n:"Trap 140",bpm:140,kit:"808 Trap",k:"x.......x.x.....",s:"........x.......",c:"........x.......",h:"x.x.xxx.x.x.xxxx",o:"......x.........",u:"0.......0.5....."},
{n:"Drill 140",bpm:140,kit:"808 Trap",k:"x.......x..x....",s:"............x...",h:"x.xxx.xxx.xxx.x.",u:"0.....5...0.7..."},
{n:"Cloud Rap 70",bpm:70,sw:10,kit:"808 Trap",k:"x.......x.......",s:"........x.......",c:"........x.......",h:"x.x.x.x.x.x.x.x.",u:"0.......0.....3."},
{n:"Phonk 130",bpm:130,kit:"808 Trap",k:"x..x....x..x....",s:"....x.......x...",w:"x.x.x.x.x.x.x.x.",u:"0..0....3..3...."},
{n:"Grime 140",bpm:140,kit:"808 Trap",k:"x.....x.x.......",s:"....x.......x...",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",u:"0.....0.5......."},
{n:"Bounce 130",bpm:130,kit:"Tekno",k:"x...x..x..x.x...",s:"....x.......x...",h:"x.x.x.x.x.x.x.x.",b:"0..0..0...0.0..."},
{n:"Reggaeton 95",bpm:95,kit:"Boom Bap",k:"x..x..x.x..x..x.",s:"...x..x....x..x.",h:"x.x.x.x.x.x.x.x.",u:"0..0..0.0..0..0."},
{n:"Deep House 120",bpm:120,sw:12,kit:"House",k:"x...x...x...x...",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"..x...x...x...x.",r:"...x......x.....",b:"0...0...5...3...",t:"0..0....3..3...."},
{n:"Classic House 124",bpm:124,kit:"House",k:"x...x...x...x...",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"..x...x...x...x.",b:"0..0..0.0.5.....",t:"0..3..0.5..3..7."},
{n:"Tech House 126",bpm:126,kit:"House",k:"x...x...x...x...",c:"....x.......x...",h:"x.xxx.x.x.xxx.x.",o:"..x...x...x...x.",w:"...x..x...x..x..",r:"..x.....x.x.....",b:"0..0..0.0..0..3."},
{n:"Acid House 125",bpm:125,kit:"House",k:"x...x...x...x...",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"..x...x...x...x.",a:"0.0.c.0.0.3.0.5."},
{n:"Progressive 128",bpm:128,kit:"House",k:"x...x...x...x...",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"..x...x...x...x.",b:"0...0...3...5...",t:"0.......7.......",l:"..........3.5..."},
{n:"Disco House 120",bpm:120,sw:8,kit:"House",k:"x...x...x...x...",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"..x...x...x...x.",b:"0.0.7.5.0.0.7.5.",t:"..3.....5......."},
{n:"Afro House 118",bpm:118,sw:10,kit:"House",k:"x...x...x...x...",h:"x.x.xxx.x.x.xxx.",w:"..x...x...x...x.",m:"...x..x....x..x.",r:"x..x..x...x..x..",b:"0..0.....0..0..."},
{n:"UK Garage 130",bpm:130,sw:30,kit:"House",k:"x.....x...x.....",s:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"..x...x...x...x.",b:"0.....0...3.....",t:"..0.....0.....0."},
{n:"Electro House 128",bpm:128,kit:"House",k:"x...x...x...x...",c:"....x.......x...",h:"..x...x...x...x.",o:"x.x.x.x.x.x.x.x.",l:"0.0.3.5.0.0.7.5.",b:"0..0..0.0..0..0."},
{n:"Techno 132",bpm:132,kit:"Techno",k:"x...x...x...x...",c:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"..x...x...x...x.",r:"...x..x...x..x..",b:"..0...0...0...0."},
{n:"Dub Techno 124",bpm:124,kit:"Techno",k:"x...x...x...x...",c:"........x.......",o:"..x...x...x...x.",r:"..x.....x.......",t:"..0.....0.....3.",b:"0.......0......."},
{n:"Trance 138",bpm:138,kit:"Techno",k:"x...x...x...x...",h:"x.x.x.x.x.x.x.x.",o:"..x...x...x...x.",b:".0.0.0.0.0.0.0.0",l:"0...3...5...7...",x:"x..............."},
{n:"Drum and Bass 174",bpm:174,kit:"Tekno",k:"x.........x.....",s:"....x.......x...",h:"x.x.x.x.x.x.x.x.",o:"......x.......x.",b:"0.........5....."},
{n:"Breakbeat 135",bpm:135,kit:"Tekno",k:"x.....x...x.....",s:"....x.......x..x",h:"x.x.x.x.x.x.x.x.",b:"0.....0...3....."},
{n:"Dubstep 140",bpm:140,kit:"808 Trap",k:"x.........x.....",s:"........x.......",c:"........x.......",h:"x...x...x...x...",b:"0.......5......."},
{n:"Leer",bpm:120,kit:"Boom Bap",clr:1}];
const S={bpm:175,sw:0,vol:80,smp:50,dist:15,main:0,off:0,scale:0,key:0,gv:0,mt:0,ml:60,mp:50,mf:45};
const PD=()=>({pt:0,dc:100,fc:100,rs:1,eg:0,lv:80,pn:0,ft:0,gl:0,at:0,md:0,ms:40,fx:100,ie:0,io:1,tn:50,lw:0,ig:0,sd:0,am:1,ls:16,ga:0,gg:100,cs:0,it:0,sc:0}),PK=["pt","dc","fc","rs","eg","lv","pn","gl","at","md","ms","ie","tn","lw","ig","ls","ga","gg","cs","it","sc"];
const VO=PN.map((_,i)=>i),SL=PN.map(()=>({})),LKEYS=["pt","dc","fc","lv","pn","at"],PP=PN.map(PD),MS=PN.map(()=>({})),G=PN.map(()=>Array(64).fill(-1)),NA=PN.map(()=>Array(64).fill(0)),R={},mem={},XY={x:1,y:0};
let pg=0,chainOn=false,LIB=[],LS=-1,PB=Array(16).fill(null),armed=false,RC=null,XP=null,RECS=[],vt=0,pm="T",fullG=null,es=0,TR=1,KS=[],TN=.5,HD=0,AT=0,GL=0,GF=null,PV=[],KC,mrec=false,bank=0,ac,ws,lp,ks,mv,nb,dl,dsd,filt=[],gn=[],pan=[],IS=[],SD=[],LF=[],LG=[],OUT,DM=1,PM=1,sc=1,K=KITS["Hard Tekk"],kitName="Hard Tekk",curName="",curIdx=-1,mode="T",chord=false,rec=false,hold=false,oct=0,msg="",buf=null,sel=0,P=0,playing=false,step=0,next=0,q=[],muted={},full=null,tm,cur=-1,taps=[];
const val=k=>k=="ty"?VO[P]:mode=="E"&&LKEYS.includes(k)&&SL[P][k]&&SL[P][k][es]!=null?SL[P][k][es]:PK.includes(k)?PP[P][k]:S[k];

/* Audio */

/* Electribe-2-Funktionen: Gate Arp, Chord Set, Scale, Groove */
const GA=[{n:"Off",r:0},{n:"Ratchet 2",r:2,q:[0]},{n:"Ratchet 3",r:3,q:[0]},{n:"Ratchet 4",r:4,q:[0]},{n:"Ratchet 6",r:6,q:[0]},{n:"Ratchet 8",r:8,q:[0]},{n:"Oct 2",r:2,q:[0,12]},{n:"Oct 4",r:4,q:[0,12,0,12]},{n:"Fifth",r:2,q:[0,7]},{n:"Maj Up",r:4,q:[0,4,7,12]},{n:"Min Up",r:4,q:[0,3,7,12]},{n:"Maj Down",r:4,q:[12,7,4,0]},{n:"Up Down",r:6,q:[0,4,7,12,7,4]},{n:"Trip Maj",r:3,q:[0,4,7]},{n:"Trip Min",r:3,q:[0,3,7]},{n:"Pump",r:4,q:[0,0,12,0]},{n:"Trance",r:4,q:[0,7,12,7]},{n:"Rave",r:4,q:[0,3,7,10]},{n:"Dim",r:4,q:[0,3,6,9]},{n:"Sweep 8",r:8,q:[0,4,7,12,16,19,24,19]}];
const CH=[["Off",[0]],["Major",[0,4,7]],["Minor",[0,3,7]],["Sus4",[0,5,7]],["Sus2",[0,2,7]],["Maj7",[0,4,7,11]],["Min7",[0,3,7,10]],["Dom7",[0,4,7,10]],["Dim",[0,3,6]],["Aug",[0,4,8]],["Power",[0,7,12]],["Octave",[0,12]],["Min9",[0,3,7,10,14]],["Add9",[0,4,7,14]]];
const SC=[["Chromatic",[0,1,2,3,4,5,6,7,8,9,10,11]],["Major",[0,2,4,5,7,9,11]],["Minor",[0,2,3,5,7,8,10]],["Dorian",[0,2,3,5,7,9,10]],["Phrygian",[0,1,3,5,7,8,10]],["Lydian",[0,2,4,6,7,9,11]],["Mixolydian",[0,2,4,5,7,9,10]],["Harm Minor",[0,2,3,5,7,8,11]],["Pent Major",[0,2,4,7,9]],["Pent Minor",[0,3,5,7,10]],["Blues",[0,3,5,6,7,10]],["Whole Tone",[0,2,4,6,8,10]],["Hijaz",[0,1,4,5,7,8,10]]];
const GRN=["Straight","Shuffle","MPC Swing","Triplet","Push","Drag","Human","Stumble"],GRV=[Array(16).fill(0),[0,.2,0,.2,0,.2,0,.2,0,.2,0,.2,0,.2,0,.2],[0,.12,0,.18,0,.12,0,.22,0,.12,0,.18,0,.12,0,.25],[0,0,.33,0,0,0,.33,0,0,0,.33,0,0,0,.33,0],[-.08,0,0,0,-.08,0,0,0,-.08,0,0,0,-.08,0,0,0],[.1,0,0,0,.1,0,0,0,.1,0,0,0,.1,0,0,0],[0,.04,-.03,.06,.02,-.04,.05,0,-.02,.05,0,-.05,.03,0,-.04,.06],[0,.1,0,0,.15,0,.1,0,0,.12,0,0,.18,0,.08,0]];
const IFN=["Overdrive","Distortion","Bit Crush","Wave Fold","Compressor","Chorus","Flanger","Phaser","Tremolo","Ring Mod","Low Boost","Hi Boost"],MFN=["Delay","Dub Delay","Reverb","Chorus","Flanger"];
const NM={ga:GA.map(a=>a.n),cs:CH.map(a=>a[0]),it:IFN,mt:MFN,scale:SC.map(a=>a[0]),gv:GRN};
const noteFor=n=>{const sc=SC[S.scale|0][1];return (S.key|0)+sc[n%sc.length]+12*Math.floor(n/sc.length)+oct*12},pos=i=>cur<0?-1:cur%PP[i].ls,mxl=()=>Math.max(...PP.map(o=>o.ls));
const FQ=v=>40*450**(v/100),cb=()=>LIB[LS],entryFor=i=>LIB[PB[i]!=null?PB[i]:LS],songRate=e=>(e.sb>0?S.bpm/e.sb:1)*2**(PP[14].pt/12);
const curve=a=>{const c=new Float32Array(1025),k=a*80;for(let i=0;i<=1024;i++){const x=i/512-1;c[i]=(1+k)*x/(1+k*Math.abs(x))}return c};

/* Insert FX (12 Typen pro Part) und Master FX (5 Typen) */
const IX=[],MX={nodes:[],osc:[],ret:null,sz:-1,t:-1};
const crush=n=>{const c=new Float32Array(2049);for(let i=0;i<2049;i++){c[i]=Math.round((i/1024-1)*n)/n}return c},fold=a=>{const c=new Float32Array(2049);for(let i=0;i<2049;i++){c[i]=Math.sin((i/1024-1)*(1+a*5)*Math.PI/2)}return c};
function ixSync(j){const x=IX[j],o=PP[j],key=o.io?o.it:-1,e=o.ie/200;
 if(key!=x.key){x.nodes.forEach(n=>{try{n.disconnect()}catch(_){}});x.osc.forEach(n=>{try{n.stop()}catch(_){}});x.nodes=[];x.osc=[];x.in.disconnect();x.key=key;const P2=x.p={};
  const mk=n=>(x.nodes.push(n),n),lfo=f=>{const l=ac.createOscillator(),g=mk(ac.createGain());l.frequency.value=f;l.connect(g);l.start();x.osc.push(l);P2.lfo=l;P2.lg=g;return g},I=x.in,O=x.out;
  if(key<0)I.connect(O);
  else if(key<4){const w=mk(ac.createWaveShaper());I.connect(w);w.connect(O);P2.w=w}
  else if(key==4){const c=mk(ac.createDynamicsCompressor());c.ratio.value=8;c.attack.value=.003;c.release.value=.12;I.connect(c);c.connect(O);P2.c=c}
  else if(key==5||key==6){const d=mk(ac.createDelay(.1)),w=mk(ac.createGain()),lg=lfo(key==5?.7:.3);w.gain.value=.7;d.delayTime.value=key==5?.02:.004;I.connect(O);I.connect(d);d.connect(w);w.connect(O);lg.connect(d.delayTime);if(key==6){const fb=mk(ac.createGain());fb.gain.value=.6;d.connect(fb);fb.connect(d)}}
  else if(key==7){const lg=lfo(.4),w=mk(ac.createGain());w.gain.value=.8;let prev=I;for(let k=0;k<4;k++){const a=mk(ac.createBiquadFilter());a.type="allpass";a.frequency.value=700+k*300;a.Q.value=.6;lg.connect(a.frequency);prev.connect(a);prev=a}I.connect(O);prev.connect(w);w.connect(O)}
  else if(key==8){const tg=mk(ac.createGain()),lg=lfo(6);lg.connect(tg.gain);I.connect(tg);tg.connect(O);P2.tg=tg}
  else if(key==9){const rg=mk(ac.createGain()),l=ac.createOscillator();rg.gain.value=0;l.frequency.value=300;l.connect(rg.gain);l.start();x.osc.push(l);P2.lfo=l;I.connect(rg);rg.connect(O)}
  else if(key==10||key==11){const b=mk(ac.createBiquadFilter());b.type=key==10?"lowshelf":"highshelf";b.frequency.value=key==10?120:6000;I.connect(b);b.connect(O);P2.b=b}}
 const P2=x.p;
 if(key==0)P2.w.curve=curve(e*1.333);else if(key==1)P2.w.curve=curve(e*3.33+.2);else if(key==2)P2.w.curve=crush(Math.max(2,Math.round(64*(1-e*.95))));else if(key==3)P2.w.curve=fold(e);
 else if(key==4)P2.c.threshold.value=-6-e*40;else if(key==5)P2.lg.gain.value=e*.008;else if(key==6)P2.lg.gain.value=e*.003;else if(key==7)P2.lg.gain.value=e*1500;
 else if(key==8){P2.lg.gain.value=e*.5;P2.tg.gain.value=1-e*.5}else if(key==9)P2.lfo.frequency.value=60+e*900;else if(key==10)P2.b.gain.value=e*18;else if(key==11)P2.b.gain.value=e*14}
function irBuf(size){const sr=ac.sampleRate,len=Math.floor(sr*(.4+size/100*2.6)),b=ac.createBuffer(2,len,sr);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len)**3}return b}
function mfxBuild(){if(!ac||!MX.ret)return;MX.nodes.forEach(n=>{try{n.disconnect()}catch(_){}});MX.osc.forEach(n=>{try{n.stop()}catch(_){}});MX.nodes=[];MX.osc=[];dsd.disconnect();const mk=n=>(MX.nodes.push(n),n),t=MX.t=S.mt;MX.sz=-1;
 if(t<2){const d=mk(ac.createDelay(2)),fb=mk(ac.createGain());dsd.connect(d);d.connect(MX.ret);if(t==1){const lf=mk(ac.createBiquadFilter());lf.type="lowpass";lf.frequency.value=1200;d.connect(lf);lf.connect(fb)}else d.connect(fb);fb.connect(d);MX.d=d;MX.fb=fb}
 else if(t==2){const c=mk(ac.createConvolver());dsd.connect(c);c.connect(MX.ret);MX.c=c}
 else{const d=mk(ac.createDelay(.1)),lf=ac.createOscillator(),lg=mk(ac.createGain()),fb=mk(ac.createGain());lf.connect(lg);lg.connect(d.delayTime);lf.start();MX.osc.push(lf);dsd.connect(d);d.connect(MX.ret);d.connect(fb);fb.connect(d);d.delayTime.value=t==3?.02:.004;MX.d=d;MX.lf=lf;MX.lg=lg;MX.fb=fb}
 mfxUpd()}
function mfxUpd(){if(!ac||!MX.ret)return;if(MX.t!=S.mt)mfxBuild();MX.ret.gain.value=S.ml/100;const t=MX.t;
 if(t<2){MX.d.delayTime.value=Math.min(1.9,60/S.bpm*(.125+S.mp/100*1.375));MX.fb.gain.value=Math.min(.92,S.mf/100)}
 else if(t==2){if(Math.abs(S.mp-MX.sz)>2){MX.c.buffer=irBuf(S.mp);MX.sz=S.mp}}
 else{MX.lf.frequency.value=.15+S.mp/100*2.5;MX.lg.gain.value=t==3?.008:.003;MX.fb.gain.value=t==3?0:Math.min(.85,S.mf/100*.9)}}
function ap(){if(!ac)return;if(fullG)fullG.gain.value=S.smp/100;mv.gain.value=S.vol/100;ws.curve=curve(S.dist/100);lp.frequency.value=18000;dsd.gain.value=.5;mfxUpd();if(full){const e=cb();if(e)full.playbackRate.value=songRate(e)}}
function pa(i){if(!ac)return;(i==null?PN.map((_,j)=>j):[i]).forEach(j=>{const o=PP[j];filt[j].type=["lowpass","highpass","bandpass"][o.ft];filt[j].frequency.value=FQ(o.fc);filt[j].Q.value=o.rs;gn[j].gain.value=o.lv/100*(1+o.ig/100)*VP[VO[j]];pan[j].pan.value=o.pn/100;ixSync(j);SD[j].gain.value=o.sd?.7:0;LF[j].type=["sine","triangle","square","sawtooth"][o.lw];LG[j].gain.value=o.md*24;LF[j].frequency.value=.05*800**(o.ms/100)})}
function init(){if(ac)return;ac=new(window.AudioContext||window.webkitAudioContext)();
 ac.onstatechange=()=>{if(ac.state=="suspended"||ac.state=="interrupted")ac.resume()};
 ws=ac.createWaveShaper();lp=ac.createBiquadFilter();ks=ac.createWaveShaper();mv=ac.createGain();
 const cp=ac.createDynamicsCompressor();dsd=ac.createGain();MX.ret=ac.createGain();MX.ret.connect(cp);
 ws.connect(lp);lp.connect(cp);cp.connect(mv);mv.connect(ac.destination);
 PN.forEach(()=>{const f=ac.createBiquadFilter(),ix=ac.createGain(),ox=ac.createGain(),kz=ac.createWaveShaper(),g=ac.createGain(),p=ac.createStereoPanner(),sd=ac.createGain(),lf=ac.createOscillator(),lg=ac.createGain();kz.curve=KC;kz.connect(f);KS.push(kz);f.connect(ix);ox.connect(g);g.connect(p);p.connect(ws);p.connect(sd);sd.connect(dsd);lf.connect(lg);lg.connect(f.detune);lf.start();filt.push(f);gn.push(g);pan.push(p);IX.push({in:ix,out:ox,nodes:[],osc:[],key:-2,p:{}});SD.push(sd);LF.push(lf);LG.push(lg)});
 ks.connect(filt[0]);nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 ks.curve=curve(K.kx);pa();ap()}
function fin(s,...n){s.onended=()=>{try{s.disconnect();n.forEach(x=>x.disconnect())}catch(e){}}}
function env(g,t,v,d){v*=TR;if(AT>0){g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(v,t+AT);if(HD)g.gain.setValueAtTime(v,t+AT+HD);g.gain.exponentialRampToValueAtTime(.001,t+AT+HD+d)}else{g.gain.setValueAtTime(v,t);if(HD)g.gain.setValueAtTime(v,t+HD);g.gain.exponentialRampToValueAtTime(.001,t+HD+d)}}
function noise(t,d,type,f,v){d*=DM;const s=ac.createBufferSource();s.buffer=nb;const fl=ac.createBiquadFilter();fl.type=type;fl.frequency.value=f;const g=ac.createGain();env(g,t,v,d);s.connect(fl);fl.connect(g);g.connect(OUT);fin(s,fl,g);s.start(t);s.stop(t+d+AT+HD+.05)}
function osc(type,f,t,d,v,dst,f2,sw){d*=DM;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f*PM,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2*PM,t+(sw||.07));env(g,t,v,d);o.connect(g);g.connect(dst||OUT);fin(o,g);o.start(t);o.stop(t+d+AT+HD+.05)}
function bass(t,n,a){const f=41.2*2**(n/12)*PM,o=ac.createOscillator(),fl=ac.createBiquadFilter(),g=ac.createGain(),c=a?600:K.bc,d=(a?.2:K.bd)*DM,gl=K.gl&&!a;
 o.type=a?"sawtooth":K.bw;const f0=GL>0&&GF!=null?41.2*2**((GF+(a?12:0))/12)*PM:gl?f*2:f;o.frequency.setValueAtTime(f0,t);if(f0!=f)o.frequency.exponentialRampToValueAtTime(f,t+(GL>0?GL:.06));
 fl.Q.value=a?12:K.bq;fl.frequency.setValueAtTime(c*(a?6:K.be),t);fl.frequency.exponentialRampToValueAtTime(c,t+d);
 env(g,t,.6,d+.05);o.connect(fl);fl.connect(g);g.connect(OUT);fin(o,fl,g);o.start(t);o.stop(t+d+AT+HD+.1);if(!a&&K.bs)osc("sine",41.2*2**(n/12),t,K.bd+.05,K.bs)}
function stab(t,n){const f=ac.createBiquadFilter();f.type="lowpass";f.frequency.value=2200;f.connect(OUT);setTimeout(()=>f.disconnect(),1500);[0,3,7].forEach(i=>osc("sawtooth",164.8*2**((n+i)/12),t,.22,.09,f))}
function info(e,i){const b=e.b;if(e.sb>0){const L=15/e.sb,al=e.d&&Math.abs(e.sb-e.d)<.01?e.t0||0:0,o=al+e.off/100*Math.max(0,b.duration-al-16*L);return{st:o+i*L,len:L,rt:S.bpm/e.sb}}const L=b.duration/16;return{st:i*L,len:L,rt:1}}
function chop(i,v,t){const e=entryFor(i);if(!e)return;const a=info(e,v&15),rt=a.rt*PM,s=ac.createBufferSource(),g=ac.createGain(),d=a.len/rt,vv=.9*S.smp/100*TR;s.buffer=e.b;s.playbackRate.value=rt;
 g.gain.setValueAtTime(vv,t);g.gain.setValueAtTime(vv,t+Math.max(0,d-.01));g.gain.linearRampToValueAtTime(0,t+d);s.connect(g);g.connect(OUT);fin(s,g);s.start(t,a.st,a.len)}
function duck(t){PN.forEach((_,j)=>{const a=PP[j].sc/100;if(!a)return;const s=VO[j],o=PP[j],b=o.lv/100*(1+o.ig/100)*VP[s],g=gn[j].gain;g.cancelScheduledValues(t);g.setValueAtTime(b*(1-a),t);g.linearRampToValueAtTime(b,t+K.dt)})}
function synth(t,F,w,det,fc0,fc1,q,d,v,at,sub){d*=DM;at=Math.max(at,AT);const fl=ac.createBiquadFilter(),g=ac.createGain(),dur=at+d,n=w.length+(sub?1:0);fl.type="lowpass";fl.Q.value=q;fl.frequency.setValueAtTime(fc0,t);fl.frequency.exponentialRampToValueAtTime(Math.max(60,fc1),t+dur);
 g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(Math.max(.002,v*TR/Math.sqrt(n)*(sub?1.2:1)),t+at+.004);g.gain.exponentialRampToValueAtTime(.001,t+dur);
 const os=w.map((ty,k)=>{const o=ac.createOscillator();o.type=ty;o.frequency.value=F*PM*2**((det[k]||0)/1200);o.connect(fl);o.start(t);o.stop(t+dur+.05);return o});
 if(sub){const o=ac.createOscillator();o.type="sine";o.frequency.value=F*PM/2;o.connect(fl);o.start(t);o.stop(t+dur+.05);os.push(o)}
 fl.connect(g);g.connect(OUT);fin(os[0],fl,g)}
function dv(i,s,v,t){const d=DR[s-48],a=d.a,f=261.6*2**(v/12);
 switch(d.k){
  case "K":osc(a[7],a[1],t,a[4],.95,a[6]?KS[i]:0,a[2],a[3]);if(a[5])noise(t,.012,"highpass",3500,a[5]);break;
  case "S":noise(t,a[3],a[2],a[1],a[4]);if(a[7])osc("triangle",a[5],t,a[7],a[8],0,a[6]);break;
  case "C":for(let k=0;k<a[1];k++)noise(t+k*a[2],.03,"bandpass",a[3],a[5]);noise(t+a[1]*a[2],a[4],"bandpass",a[3],a[5]*.9);break;
  case "H":noise(t,a[2],a[4],a[1],a[3]);break;
  case "X":a[2].forEach(fr=>osc(a[1],fr,t,a[3],a[4]));if(a[5])noise(t,a[6],"highpass",a[5],a[7]);break;
  case "T":osc("sine",a[1],t,a[3],a[4],0,a[2],a[5]);break;
  case "P":fm(t,a[1],a[2],a[3],a[4],a[5]);break;
  case "N":noise(t,a[3],a[1],a[2],a[4]);break;
  case "Y":synth(t,f*2**a[3],a[1],a[2],a[4],a[5],a[6],a[7],a[8],a[9],a[10]);break;
  case "M":fm(t,f*2**a[5],a[1],a[2],a[3],a[4]);break}}
function voice(i,v,t,st,x){const s=VO[i];TR=VT[s];OUT=filt[i];const o=Object.assign({},PP[i]),L=SL[i];let lk=0;if(st!=null)for(const k in L)if(L[k][st]!=null){o[k]=L[k][st];lk=1}if(x){o.pt+=x.po||0;o.dc*=x.dm||1}DM=o.dc/100;PM=2**(o.pt/12);AT=o.at/100*.25;GL=o.gl/100*.2;GF=PV[i];if(NOTE(s))PV[i]=v;TN=o.tn/100;HD=o.am?0:60/S.bpm/4*.9;
 if(o.eg>0){const F=filt[i].frequency,fq=FQ(o.fc);F.cancelScheduledValues(t);F.setValueAtTime(Math.min(18000,fq*(1+o.eg/20)),t);F.exponentialRampToValueAtTime(fq,t+.25*DM)}
 if(isKick(s))duck(t);LKA(i,o,L,lk,st,t);if(s>=48)dv(i,s,v,t);else if(s==0){osc("sine",K.kf,t,K.kd,.95,KS[i],K.kb,K.ks);if(K.ck)noise(t,.012,"highpass",3500,K.ck)}
 else if(s==1){noise(t,K.sd,"highpass",1800,.6);osc("triangle",K.sf,t,.1,.5,0,.6*K.sf)}
 else if(s==2){[0,.012,.024].forEach(x=>noise(t+x,.03,"bandpass",1500,.5));noise(t+.036,.16,"bandpass",1500,.45)}
 else if(s==3)noise(t,.04,"highpass",7500,.28);
 else if(s==4)noise(t,K.ho,"highpass",7000,.25);
 else if(s==5){osc("square",1700,t,.03,.25);noise(t,.03,"bandpass",3000,.3)}
 else if(s==6)osc("sine",190,t,.28,.8,0,80);
 else if(s==7){osc("square",560,t,.2,.15);osc("square",845,t,.2,.15)}
 else if(s==8)bass(t,v);
 else if(s==9)osc("sine",41.2*2**(v/12),t,K.bd+.4,.8);
 else if(s==10)stab(t,v);
 else if(s==11)osc("square",261.6*2**(v/12),t,.3,.1);
 else if(s==12)bass(t,v+12,1);
 else if(s==13)noise(t,1,"highpass",5000,.3);
 else if(s==14)chop(i,v,t);
 else if(s==15)osc("sawtooth",2200,t,.25,.2,0,70);else voice2(s,v,t)}
function voice2(s,v,t){const f=261.6*2**(v/12);
 if(s==16){osc("triangle",f,t,.25,.35);osc("sine",f*2,t,.1,.15)}
 else if(s==17){[1,-1].forEach(x=>osc("sawtooth",f*2**(x*TN*30/1200),t,.9,.1))}
 else if(s==18){osc("sine",320,t,.08,.6,0,120);noise(t,.04,"bandpass",2500,.3)}
 else if(s==19){const L=60/S.bpm/2,o=ac.createOscillator(),g=ac.createGain();o.type="sawtooth";o.frequency.value=f/4*PM;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.7*TR,t+L);g.gain.linearRampToValueAtTime(0,t+L+.03);o.connect(g);g.connect(OUT);fin(o,g);o.start(t);o.stop(t+L+.05)}
 else if(s==20)[1,1.01].forEach(x=>osc("sawtooth",f*x/2,t,.25,.2,0,f*x));
 else if(s==21){const c=ac.createOscillator(),m=ac.createOscillator(),mg=ac.createGain(),g=ac.createGain(),d=.8*DM,F=f*PM;c.frequency.value=F;m.frequency.value=F*3.5;mg.gain.setValueAtTime(F*2.5,t);mg.gain.exponentialRampToValueAtTime(1,t+d);m.connect(mg);mg.connect(c.frequency);env(g,t,.3,d);c.connect(g);g.connect(OUT);fin(c,g);fin(m,mg);c.start(t);m.start(t);c.stop(t+d+AT+HD+.05);m.stop(t+d+AT+HD+.05)}
 else if(s==22)[-24,-14,-5,0,5,14,24].forEach(x=>osc("sawtooth",f*2**(x*(.5+TN)/1200),t,.5,.05));
 else if(s==23)[.997,1.003].forEach(x=>osc("sawtooth",f/4*x,t,.5,.25));
 else if(s==24)[-1,0,1].forEach(x=>{const k=2**(x*TN*40/1200);osc("sawtooth",f*2*k,t,.5,.1,0,f*k)});
 else if(s==25){osc("triangle",450,t,.05,.6,0,250);noise(t,.06,"bandpass",2000,.5)}else voice3(s,v,t)}
function swp(type,f1,f2,t,L,v){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f1*PM,t);o.frequency.exponentialRampToValueAtTime(f2*PM,t+L);g.gain.setValueAtTime(v*TR,t);g.gain.setValueAtTime(v*TR,t+L*.8);g.gain.linearRampToValueAtTime(0,t+L);o.connect(g);g.connect(OUT);fin(o,g);o.start(t);o.stop(t+L+.05)}
function fm(t,F,r,ix,d,v){const c=ac.createOscillator(),m=ac.createOscillator(),mg=ac.createGain(),g=ac.createGain();d*=DM;F*=PM;c.frequency.value=F;m.frequency.value=F*r;mg.gain.setValueAtTime(F*ix,t);mg.gain.exponentialRampToValueAtTime(1,t+d);m.connect(mg);mg.connect(c.frequency);env(g,t,v,d);c.connect(g);g.connect(OUT);fin(c,g);fin(m,mg);c.start(t);m.start(t);c.stop(t+d+AT+HD+.05);m.stop(t+d+AT+HD+.05)}
function voice3(s,v,t){const f=261.6*2**(v/12),a=AT;
 if(s==26)osc("sine",120,t,.9,.9,0,38);
 else if(s==27){osc("sine",220,t,.12,.9,0,50);noise(t,.01,"highpass",3000,.5)}
 else if(s==28){noise(t,.2,"highpass",1500,.5);osc("triangle",180,t,.14,.6,0,120)}
 else if(s==29){noise(t,.18,"highpass",1200,.9);osc("square",210,t,.08,.5,0,150)}
 else if(s==30){osc("sine",330,t,.18,.8,0,230);osc("sine",660,t,.06,.2)}
 else if(s==31)noise(t,.08,"highpass",6000,.35);
 else if(s==32){noise(t,.12,"highpass",5000,.3);noise(t+.015,.1,"bandpass",9000,.25)}
 else if(s==33){osc("sine",2500,t,.06,.6);osc("sine",1800,t,.04,.3)}
 else if(s==34){noise(t,.04,"bandpass",2200,.6);osc("sine",1500,t,.03,.3,0,900)}
 else if(s==35){const L=60/S.bpm*2,r=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();r.buffer=nb;r.loop=true;fl.type="bandpass";fl.Q.value=2;fl.frequency.setValueAtTime(300,t);fl.frequency.exponentialRampToValueAtTime(7000,t+L);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.5*TR,t+L);g.gain.linearRampToValueAtTime(0,t+L+.03);r.connect(fl);fl.connect(g);g.connect(OUT);fin(r,fl,g);r.start(t);r.stop(t+L+.05)}
 else if(s==36)swp("sawtooth",500,1500,t,.5,.2);
 else if(s==37)fm(t,f,1,1.5,.9,.4);
 else if(s==38)[1,2,3,4,6,8].forEach((h,i)=>osc("sine",f/2*h,t,.6,.14/(1+i*.3)));
 else if(s==39){AT=Math.max(a,.15);[-8,0,8].forEach(c=>osc("sawtooth",f/2*2**(c/1200),t,1.1,.07))}
 else if(s==40){const fl=ac.createBiquadFilter();fl.type="lowpass";fl.frequency.setValueAtTime(400,t);fl.frequency.exponentialRampToValueAtTime(3000,t+.1);fl.frequency.exponentialRampToValueAtTime(900,t+.4);fl.connect(OUT);setTimeout(()=>fl.disconnect(),2000);[0,6].forEach(c=>osc("sawtooth",f/2*2**(c/1200),t,.45,.14,fl))}
 else if(s==41){AT=Math.max(a,.04);osc("sine",f*2,t,.5,.3);noise(t,.3,"bandpass",Math.min(f*4,8000),.05)}
 else if(s==42)fm(t,f,3.97,.5,.35,.45);
 else if(s==43){const fl=ac.createBiquadFilter();fl.type="lowpass";fl.frequency.setValueAtTime(3500,t);fl.frequency.exponentialRampToValueAtTime(500,t+.4);fl.connect(OUT);setTimeout(()=>fl.disconnect(),2000);[1,1.003].forEach(x=>osc("sawtooth",f/2*x,t,.6,.25,fl))}
 else if(s==44){AT=Math.max(a,.1);[700,1150].forEach(fr=>{const b=ac.createBiquadFilter();b.type="bandpass";b.frequency.value=fr;b.Q.value=5;b.connect(OUT);setTimeout(()=>b.disconnect(),2500);[-10,10].forEach(c=>osc("sawtooth",f/2*2**(c/1200),t,1.2,.2,b))})}
 else if(s==45){const o=ac.createOscillator(),fl=ac.createBiquadFilter(),l=ac.createOscillator(),lg=ac.createGain(),g=ac.createGain(),d=.6*DM;o.type="sawtooth";o.frequency.value=f/8*PM;fl.type="lowpass";fl.Q.value=8;fl.frequency.value=400;l.frequency.value=S.bpm/30;lg.gain.value=300;l.connect(lg);lg.connect(fl.frequency);env(g,t,.6,d);o.connect(fl);fl.connect(g);g.connect(OUT);fin(o,fl,g);fin(l,lg);o.start(t);l.start(t);o.stop(t+d+AT+HD+.05);l.stop(t+d+AT+HD+.05)}
 else if(s==46)fm(t,f*4,3.51,1.2,1.2,.18);
 else if(s==47)fm(t,f*2,5.2,.6,.55,.3);
 AT=a}
function LKA(i,o,L,lk,st,t){if(!lk)return;const sd=60/S.bpm/4,B=PP[i];
 if(L.fc&&L.fc[st]!=null){const F=filt[i].frequency;if(!(o.eg>0)){F.cancelScheduledValues(t);F.setValueAtTime(FQ(o.fc),t)}F.setValueAtTime(FQ(B.fc),t+sd*.95)}
 if(L.pn&&L.pn[st]!=null){pan[i].pan.setValueAtTime(o.pn/100,t);pan[i].pan.setValueAtTime(B.pn/100,t+sd*.95)}
 TR*=o.lv/Math.max(1,B.lv)}

function trig(i,v,t,st,sd){const o=PP[i],nt=NOTE(VO[i]),ch=nt&&o.cs>0?CH[o.cs][1]:[0],a=GA[o.ga|0];
 if(!a||!a.r){ch.forEach(c=>voice(i,v+c,t,st));return}
 const len=sd/a.r,x={dm:Math.max(.1,o.gg/100)};for(let k=0;k<a.r;k++){const off=nt?a.q[k%a.q.length]:0;ch.forEach(c=>voice(i,v+c+off,t+k*len,st,x))}}
function chainNext(){let i=curIdx;do{i=(i+1)%PR.length}while(PR[i].clr&&i!=curIdx);loadIdx(i)}
function sched(){while(next<ac.currentTime+.12){if(XP&&next>=XP.end-.001)break;
 if(chainOn&&step>0&&step%mxl()==0){chainNext();step=0}
 const sd=60/S.bpm/4,gi=step%16,t=Math.max(ac.currentTime,next+(step%2?S.sw/100*sd*.66:0)+GRV[S.gv|0][gi]*sd);
 if(gi==0&&armed&&!full)songStart(t);mot(gi);
 for(let i=0;i<16;i++){const s=step%PP[i].ls,v=G[i][s];if(v>=0&&!NA[i][s]&&!muted[i])trig(i,v,t,s,sd)}
 q.push([step,next]);next+=sd;step++}}
function mot(s){PN.forEach((_,i)=>{let c=0;for(const k in MS[i]){const v=MS[i][k][s];if(v!=null){PP[i][k]=v;c=1}}if(c){pa(i);if(i==P)sync()}})}
function start(){init();ac.resume();if(playing)return;playing=true;if(armed){step=0;cur=-1}next=ac.currentTime+.06;tm=setInterval(sched,25);ui()}
function stop(){clearInterval(tm);playing=false;q=[];songStop();ui()}
function leds(){const gp=playing&&cur>=0?cur%PP[P].ls:-1;document.querySelectorAll("#gly i").forEach((d,i)=>d.classList.toggle("o",gp>=0&&gp%16==i));
 document.querySelectorAll(".pd").forEach((b,i)=>b.classList.toggle("h",playing&&cur>=0&&((mode=="T"||mode=="M")?(()=>{const s=cur%PP[i].ls;return G[i][s]>=0&&!muted[i]&&!NA[i][s]})():(mode=="S"||mode=="J"||mode=="E"||mode=="A")?i+pg*16==gp:false)))}
function raf(){if(playing)while(q.length&&q[0][1]<=ac.currentTime){cur=q.shift()[0];leds()}requestAnimationFrame(raf)}

/* Zustand und Anzeige */
function setKit(n){kitName=n;K=KITS[n];KC=curve(K.kx);KS.forEach(k=>k.curve=KC)}
function rot(k,v){const[mn,mx]=R[k];$("#r_"+k).firstChild.style.transform=`rotate(${-135+270*(v-mn)/(mx-mn)}deg)`}
function setV(k,v){const[mn,mx,st]=R[k];v=+Math.min(mx,Math.max(mn,Math.round(v/st)*st)).toFixed(4);if(k=="ty")VO[P]=v;else if(mode=="E"&&LKEYS.includes(k))(SL[P][k]=SL[P][k]||Array(64).fill(null))[es]=v;else if(PK.includes(k))PP[P][k]=v;else S[k]=v;rot(k,v)}
function sync(){Object.keys(R).forEach(k=>rot(k,val(k)))}
function chg(k,v){const old=val(k);setV(k,v);if(mrec&&playing&&cur>=0&&PK.includes(k)&&!["ls","ga","cs","it"].includes(k)&&mode!="E"){(MS[P][k]=MS[P][k]||Array(16).fill(old))[cur%16]=val(k)}msg=R[k][3]+" "+(R[k][2]>=1?val(k):(+val(k)).toFixed(1));if(k=="ty"){msg=SN[VO[P]];if(mode=="V"){clearTimeout(vt);vt=setTimeout(vClose,3500)}}if(k=="off"&&cb())cb().off=S.off;if(NM[k])msg=R[k][3]+" "+NM[k][Math.round(val(k))];if(k=="lw")msg="LFO "+["SIN","TRI","SQR","SAW"][PP[P].lw];
 if(PK.includes(k)||k=="ty")pa(P);else if(k=="main"){const i=Math.round(S.main);if(i!=curIdx)loadIdx(i)}else{ap();if(k=="off")draw()}if(k=="ty"){if(mode=="V")bank=VO[P]>>4;if(ac&&val(k)!=old)voice(P,VO[P]==14?sel:0,ac.currentTime+.01);libUI();lab();mark()}disp()}
function load(p){PP.forEach(o=>Object.assign(o,PD()));MS.forEach((m,i)=>MS[i]={});VO.forEach((_,i)=>VO[i]=i);SL.forEach((_,i)=>SL[i]={});NA.forEach(r=>r.fill(0));KEYS.forEach((key,i)=>{if(!key)return;G[i].fill(-1);for(let s=0;s<16;s++){const ch=(p[key]||"")[s]||".";G[i][s]=ch=="."?-1:(NOTE(i)?parseInt(ch,16):0)}});
 if(p.clr)G[14].fill(-1);setV("bpm",p.bpm);setV("sw",p.sw||0);curName=p.n;setKit(p.kit);PP[0].ie={"Hard Tekk":70,Tekno:40}[p.kit]||0;PP[1].sd=1;PP[10].sd=1;[8,9,12].forEach(j=>PP[j].sc=Math.round(K.dk*100));PP[10].sc=Math.round(K.dp*100)}
function loadIdx(i){bank=i>>4;if(curIdx>=0)mem[curIdx]=JSON.stringify({G,PP,MS,VO,SL,NA,kit:kitName,bpm:S.bpm,sw:S.sw});curIdx=i;
 if(mem[i]){const m=JSON.parse(mem[i]);m.G.forEach((r,j)=>G[j]=r);m.PP.forEach((o,j)=>PP[j]=o);if(m.MS)m.MS.forEach((o,j)=>MS[j]=o);if(m.VO)m.VO.forEach((o,j)=>VO[j]=o);else VO.forEach((_,j)=>VO[j]=j);if(m.SL)m.SL.forEach((o,j)=>SL[j]=o);else SL.forEach((_,j)=>SL[j]={});if(m.NA)m.NA.forEach((o,j)=>NA[j]=o);setV("bpm",m.bpm);setV("sw",m.sw);setKit(m.kit);curName=PR[i].n}else load(PR[i]);
 setV("main",i);pa();sync();ap();libUI();ui()}
function setP(n){P=(n+16)%16;sync()}
const LC=document.createElement("canvas");LC.width=160;LC.height=66;$("#lcd").appendChild(LC);const lx=LC.getContext("2d",{willReadFrequently:true});
function disp(){const col=(getComputedStyle(document.documentElement).getPropertyValue("--lcdt")||"#eee").trim(),F9="bold 9px ui-monospace,Menlo,Consolas,monospace";
 lx.clearRect(0,0,160,66);lx.fillStyle=col;lx.textBaseline="alphabetic";
 const T=(t,x,y,f,a)=>{lx.font=f;lx.textAlign=a||"left";lx.fillText(t,x,y)};
 T((playing?"PLAY":"STOP")+(rec?" REC":"")+(mrec?" MOT":"")+(RC?" AUD":"")+(mode=="E"?" STEP "+(es+1):""),3,9,F9);T(S.bpm.toFixed(1),157,9,F9,"right");
 T((String(curIdx+1).padStart(2,"0")+" "+curName.toUpperCase()).slice(0,28),3,21,F9);
 T(("P"+(P+1)+" "+VN(P).toUpperCase()+(muted[P]?" M":"")).slice(0,14),3,41,"bold 16px ui-monospace,Menlo,Consolas,monospace");
 T("KIT "+KN.map((n,i)=>n==kitName?"["+(i+1)+"]":i+1).join(" "),3,53,F9);
 T(msg.toUpperCase().slice(0,28),3,63,F9);
 const im=lx.getImageData(0,0,160,66),p=im.data;for(let i=3;i<p.length;i+=4)p[i]=p[i]>110?255:0;lx.putImageData(im,0,0)}
function lab(){$("#pads").classList.toggle("snd",mode=="V");const sp=mode=="S"||mode=="E"||mode=="J"||mode=="A";document.querySelectorAll(".pd").forEach((b,i)=>{const ix=i+pg*16;
 b.lastChild.textContent=mode=="T"?VN(i):mode=="M"?VN(i)+(muted[i]?" stumm":""):mode=="K"?(NOTE(VO[P])?"Note "+noteFor(i):VO[P]==14?"Chop "+(i+1):VN(P)):mode=="V"?(SN[i+bank*16]||""):mode=="W"?(PR[i+bank*16]?PR[i+bank*16].n:""):mode=="A"?"Step "+(ix+1)+(NA[P][ix]?" aus":""):"Step "+(ix+1)+(mode=="E"&&LKEYS.some(k=>SL[P][k]&&SL[P][k][ix]!=null)?" *":"");
 b.firstChild.classList.toggle("o",(mode=="T"||mode=="M")?G[i].some(v=>v>=0)&&!muted[i]:mode=="V"?i+bank*16==VO[P]:mode=="W"?i+bank*16==curIdx:mode=="K"?false:G[P][ix]>=0&&!NA[P][ix]);
 b.classList.toggle("sel",(mode=="T"&&i==P)||(mode=="E"&&ix==es));b.classList.toggle("m",((mode=="T"||mode=="M")&&!!muted[i])||(sp&&G[P][ix]>=0&&!!NA[P][ix]))})}
function mark(){document.querySelectorAll("[data-a]").forEach(b=>{const a=b.dataset.a;b.classList.toggle("on",a==mode||(a=="S"&&mode=="E")||(a=="ch"&&chord)||(a=="chn"&&chainOn)||(a=="io"&&!!PP[P].io)||(a=="sd"&&!!PP[P].sd)||(a=="am"&&!!PP[P].am))});
 $("#rc").classList.toggle("on",rec);$("#pl").classList.toggle("on",playing);$("#hold").classList.toggle("on",hold);document.querySelector('[data-a="S"]').textContent=mode=="E"?"Step Edit":"Sequencer";$("#mo").classList.toggle("on",mrec);$("#bk").textContent="Bank "+"ABCDEFGHIJ"[bank];$("#r_ty").classList.toggle("act",mode=="V");document.querySelectorAll("[data-pg]").forEach(b=>b.classList.toggle("on",+b.dataset.pg==pg));
 document.querySelectorAll("[data-k]").forEach(b=>b.classList.toggle("on",KN[b.dataset.k]==kitName));
 document.querySelectorAll("[data-f]").forEach(b=>b.classList.toggle("on",PP[P].ft==b.dataset.f))}
function ui(){lab();disp();mark();leds()}

/* Bedienung */
function hit(n){init();ac.resume();const t=ac.currentTime,r=rec&&playing&&cur>=0,ix=n+pg*16,ps=i=>cur%PP[i].ls;
 if(mode=="T"){setP(n);if(!muted[n])voice(n,VO[n]==14?sel:0,t);if(r)G[n][ps(n)]=VO[n]==14?sel:0}
 else if(mode=="K"){if(NOTE(VO[P])){const b=noteFor(n),cs=PP[P].cs>0?CH[PP[P].cs][1]:chord?CH[1][1]:[0];cs.forEach(c=>voice(P,b+c,t));if(r)G[P][ps(P)]=b}
  else if(VO[P]==14){sel=n;voice(P,n,t);draw();if(r)G[P][ps(P)]=n}else{voice(P,0,t);if(r)G[P][ps(P)]=0}}
 else if(mode=="S"){const v=G[P][ix];if(NOTE(VO[P])){const L=[-1,0,3,5,7,10,12];G[P][ix]=L[(L.indexOf(v)+1)%L.length]}else if(VO[P]==14)G[P][ix]=v==sel?-1:sel;else G[P][ix]=v<0?0:-1}
 else if(mode=="V"){clearTimeout(vt);vt=setTimeout(vClose,3500);if(SN[n+bank*16]){const x=n+bank*16;VO[P]=x;voice(P,x==14?sel:0,t);msg="Sound "+SN[x];pa(P);sync();libUI()}}
 else if(mode=="M"){muted[n]=!muted[n]}
 else if(mode=="E"){es=ix;voice(P,G[P][ix]>=0?G[P][ix]:(VO[P]==14?sel:0),t,ix)}
 else if(mode=="A"){NA[P][ix]=NA[P][ix]?0:1;msg="Step "+(ix+1)+(NA[P][ix]?" aus":" an")}
 else if(mode=="J"){step=ix;cur=ix;q=[]}
 else if(mode=="W"&&PR[n+bank*16])loadIdx(n+bank*16);
 ui()}
function vOpen(){if(mode!="V")pm=mode=="E"?"S":mode;mode="V";bank=VO[P]>>4;clearTimeout(vt);vt=setTimeout(vClose,3500);ui()}
function vClose(){if(mode=="V"){mode=pm;ui()}}
const A={pp:()=>setP(P-1),nx:()=>setP(P+1),er:()=>{if(mode=="E"){for(const k in SL[P])SL[P][k][es]=null}else G[P].fill(-1)},ch:()=>chord=!chord,T:()=>mode="T",io:()=>{PP[P].io=PP[P].io?0:1;pa(P)},sd:()=>{PP[P].sd=PP[P].sd?0:1;pa(P)},am:()=>{PP[P].am=PP[P].am?0:1},sm:()=>{const e=cb();if(!e){msg="Erst Datei laden";return}PB[P]=LS;VO[P]=14;pa(P);msg=e.n.slice(0,12)+" > P"+(P+1);mode="K";libUI()},M:()=>mode="M",A:()=>mode="A",chn:()=>{chainOn=!chainOn;msg="Pattern Chain "+(chainOn?"an":"aus")},S:()=>{mode=mode=="S"?"E":"S"},K:()=>mode="K",J:()=>mode="J",W:()=>{mode="W";bank=Math.min(bank,Math.ceil(PR.length/16)-1)},
 pv:()=>loadIdx((curIdx+PR.length-1)%PR.length),nv:()=>loadIdx((curIdx+1)%PR.length),bk:()=>{const n=Math.ceil((mode=="V"?SN.length:PR.length)/16);bank=(bank+1)%n;if(mode!="V")mode="W"},o1:()=>{oct=Math.min(2,oct+1);msg="Oktave "+oct},o0:()=>{oct=Math.max(-2,oct-1);msg="Oktave "+oct}};
document.addEventListener("click",e=>{const l=e.target.closest("[data-l]");if(l){selLib(+l.dataset.l);return}const pgb=e.target.closest("[data-pg]");if(pgb){pg=+pgb.dataset.pg;ui();return}const rs=e.target.closest("[data-rs]");if(rs){recToLib(+rs.dataset.rs);return}const b=e.target.closest("[data-a],[data-k],[data-f]");if(!b)return;
 if(b.dataset.a=="bk"&&mode=="V"){clearTimeout(vt);vt=setTimeout(vClose,3500)}else clearTimeout(vt);
 if(b.dataset.a){A[b.dataset.a]();sync()}else if(b.dataset.k)setKit(KN[b.dataset.k]);else{PP[P].ft=+b.dataset.f;PP[P].fc=[100,0,50][b.dataset.f];pa(P);sync()}ui()});
$("#pl").onclick=()=>playing?stop():start();
$("#st").onclick=()=>{stop();step=0;cur=-1;ui()};
$("#rc").onclick=()=>{rec=!rec;ui()};
$("#hold").onclick=()=>{hold=!hold;if(!hold&&!xdown)rollOff();ui()};
$("#tap").onclick=()=>{const n=performance.now();taps=taps.filter(t=>n-t<2000);taps.push(n);if(taps.length>1)chg("bpm",60000/((n-taps[0])/(taps.length-1)))};
$("#mo").onclick=()=>{mrec=!mrec;ui()};$("#mc").onclick=()=>{MS[P]={};msg="Motion gelöscht";ui()};
const RZ=[4,8,12,16],RN=["1/16","1/32","1/32T","1/64"],xy=$("#xy"),xd=$("#xd");let xdown=0,rl={t:0,t0:0,tm:0};
xy.insertAdjacentHTML("afterbegin",RN.map((n,i)=>`<u data-z="${i}" style="bottom:${i*25}%"><em>${n}</em></u>`).join(""));
const zone=()=>Math.min(3,Math.floor(XY.y*4));
function xset(x,y){XY.x=Math.min(1,Math.max(0,x));XY.y=Math.min(1,Math.max(0,y));xd.style.left=XY.x*100+"%";xd.style.top=(1-XY.y)*100+"%";const z=zone();xy.querySelectorAll("u").forEach(u=>u.classList.toggle("a",+u.dataset.z==z))}
function rollTick(){const bt=60/S.bpm;while(rl.t<ac.currentTime+.1){const iv=bt/RZ[zone()],po=XY.x*12*Math.min(1,(rl.t-rl.t0)/(bt*2));voice(0,0,rl.t,undefined,{po,dm:Math.min(1,Math.max(.25,iv/(bt/4)))});rl.t+=iv}}
function rollOn(){if(rl.tm)return;init();ac.resume();rl.t=rl.t0=ac.currentTime+.02;rl.tm=setInterval(rollTick,20);rollTick()}
function rollOff(){clearInterval(rl.tm);rl.tm=0}
const xm=(e,f)=>{if(f||e.buttons){const r=xy.getBoundingClientRect();xset((e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height)}};
xy.onpointerdown=e=>{xdown=1;xy.setPointerCapture(e.pointerId);xm(e,1);rollOn()};
xy.onpointermove=xm;xy.onpointerup=xy.onpointercancel=()=>{xdown=0;if(!hold)rollOff()};
/* Oberfläche aufbauen */
const kn=(d,b)=>{R[d[0]]=[d[2],d[3],d[4]||(d[3]-d[2])/1000,d[1]];return `<div class="kw${b?" big":""}"><div class="kn" id="r_${d[0]}"><i></i></div><span>${d[1]}</span></div>`};
const GR=[["Oscillator",["ty","Oscillator",0,SN.length-1,1],[["pt","Pitch",-24,24,0],["gl","Glide",0,200,0],["tn","Edit",0,200,0]]],["Filter",["fc","Cutoff",0,100,0],[["rs","Reso",.5,25,0],["eg","EG Int",0,200,0]]],["Modulation",["lw","LFO Wave",0,3,1],[["md","Depth",0,200,0],["ms","Speed",0,100,0]],"f"],["Amp",["lv","Level",0,150,0],[["pn","Pan",-100,100,0],["at","Attack",0,200,0],["dc","Decay",10,400,0]]],["Insert Fx",["it","FX Type",0,IFN.length-1,1],[["ie","Edit",0,200,0],["ig","Gain",0,200,0],["sc","Duck",0,100,0]],"i"]];
$("#top").innerHTML=[["vol","Volume",0,150,0],["dist","Distortion",0,150,0],["bpm","Tempo",40,260,.1],["sw","Swing",0,75,0]].map(d=>kn(d)).join("");
$("#mid").innerHTML=kn(["main","Pattern",0,PR.length-1,1],1)+`<div class="kr"><button class="bt" data-a="pv">&lt;</button><button class="bt" data-a="nv">&gt;</button></div><div class="kr"><button class="bt" data-a="o1">Oktave +</button><button class="bt" data-a="o0">Oktave –</button></div><button class="bt" data-a="bk" id="bk">Bank A</button><div class="kr k6">${KN.map((_,n)=>`<button class="bt" data-k="${n}">${n+1}</button>`).join("")}</div>`;
$("#grps").innerHTML=GR.map(([n,b,s,f])=>`<div class="g"><h3>${n}</h3>${kn(b,1)}<div class="kr">${s.map(d=>kn(d)).join("")}</div>${f=="i"?`<div class="kr w"><button class="bt" data-a="io">IFX On</button><button class="bt" data-a="sd">MFX Send</button><button class="bt" data-a="am">Amp EG</button></div>`:""}${f=="f"?`<div class="cap">Filter-Typ</div><div class="kr">${["LPF","HPF","BPF"].map((x,i)=>`<button class="bt" data-f="${i}">${x}</button>`).join("")}</div>`:""}</div>`).join("");
$("#so").innerHTML=kn(["smp","Song-Vol",0,150,0])+kn(["off","Start",0,100,0]);
$("#modes").innerHTML=[["&lt; Part","pp"],["Part &gt;","nx"],["Part Erase","er"],["Trigger","T"],["Sequencer","S"],["Keyboard","K"],["Chord","ch"],["Step Jump","J"],["Pattern Set","W"],["Mute","M"],["Sample","sm"]].map(([l,a])=>`<button class="bt" data-a="${a}">${l}</button>`).join("");
$("#e2").innerHTML=`<div class="eg"><div class="cap">Sequencer</div><div class="kr">${[0,1,2,3].map(p=>`<button class="bt" data-pg="${p}">${p*16+1}-${p*16+16}</button>`).join("")}</div><div class="kr"><button class="bt" data-a="A">Active Step</button><button class="bt" data-a="chn">Pattern Chain</button></div></div><div class="eg">${[["ls","Last Step",1,64,1],["ga","Gate Arp",0,GA.length-1,1],["gg","Gate",10,100,0],["cs","Chord Set",0,CH.length-1,1],["scale","Scale",0,SC.length-1,1],["key","Key",0,11,1],["gv","Groove",0,GRN.length-1,1]].map(d=>kn(d)).join("")}</div><div class="eg">${[["mt","Master FX",0,MFN.length-1,1],["ml","MFX Level",0,150,0],["mp","Time Size",0,100,0],["mf","Feedback",0,100,0]].map(d=>kn(d)).join("")}</div>`;
$("#pads").innerHTML=Array.from({length:16},(_,i)=>`<button class="pd" data-n="${i}"><b class="l"></b><span></span></button>`).join("");
$("#pads").onpointerdown=e=>{const b=e.target.closest(".pd");if(b)hit(+b.dataset.n)};
Object.keys(R).forEach(k=>{const[mn,mx]=R[k],e=$("#r_"+k),T=(k=="ty"||k=="main")?560:220;
 e.onpointerdown=ev=>{e.setPointerCapture(ev.pointerId);if(k=="ty")vOpen();const y=ev.clientY,v0=val(k);e.onpointermove=m=>chg(k,v0+(y-m.clientY)/(T*sc)*(mx-mn));e.onpointerup=e.onpointercancel=()=>{e.onpointermove=null}}});

/* Sampler */
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function libUI(){$("#lib").innerHTML=LIB.length?LIB.map((e,i)=>{const ps=PB.map((p,j)=>p===i&&VO[j]==14?j+1:0).filter(Boolean);return `<button class="bt chip${i==LS?" on":""}" data-l="${i}" title="${esc(e.n)}">${i+1} ${esc(e.n)}${ps.length?" > P"+ps.join(","):""}</button>`}).join(""):""}
function fnTxt(){const e=cb();$("#fn").textContent=e?`${e.n} (${e.b.duration.toFixed(1)} s, ${e.sb?e.sb+" BPM":"BPM unbekannt"}). Mit der Taste Sample auf Part ${P+1} legen, dann Keyboard oder Sequencer.`:"Keine Datei geladen. Mehrere Dateien möglich: Datei wählen, Taste Sample drücken, schon liegt sie auf dem gewählten Part."}
function selLib(i){LS=i;const e=LIB[i];if(e){S.off=e.off||0;$("#sb").value=e.sb||""}sync();libUI();draw();fnTxt()}

/* BPM-Erkennung: Onset-Kurve (Kick-Band und Gesamtsignal), Autokorrelation, Feinsuche, Taktraster */
function detectBPM(b){
 const sr=b.sampleRate,c0=b.getChannelData(0),c1=b.numberOfChannels>1?b.getChannelData(1):null,fs=200,hop=Math.round(sr/fs),seg=Math.min(c0.length,Math.floor(sr*150)),st=Math.floor((c0.length-seg)/2),n=Math.floor(seg/hop);
 if(n<fs*6)return{bpm:0,t0:0};
 const E=new Float32Array(n),Lw=new Float32Array(n),a=Math.min(.5,2*Math.PI*150/sr);let y=0;
 for(let h=0;h<n;h++){let q=0,l=0;const o=st+h*hop;for(let j=0;j<hop;j++){let x=c0[o+j];if(c1)x=(x+c1[o+j])*.5;y+=a*(x-y);q+=x*x;l+=y*y}E[h]=Math.log(1e-3+Math.sqrt(q/hop));Lw[h]=Math.log(1e-3+Math.sqrt(l/hop))}
 const f=new Float32Array(n);for(let h=1;h<n;h++)f[h]=Math.max(0,E[h]-E[h-1])+Math.max(0,Lw[h]-Lw[h-1]);
 const pre=new Float64Array(n+1);for(let h=0;h<n;h++)pre[h+1]=pre[h]+f[h];
 const w=fs>>1,o=new Float32Array(n);for(let h=0;h<n;h++){const lo=Math.max(0,h-w),hi=Math.min(n,h+w+1);o[h]=Math.max(0,f[h]-(pre[hi]-pre[lo])/(hi-lo))}
 const cache=new Map(),A=l=>{l=Math.round(l);if(l<1||l>=n)return 0;let v=cache.get(l);if(v==null){v=0;for(let i=0;i+l<n;i++)v+=o[i]*o[i+l];v/=n-l;cache.set(l,v)}return v},
 Ai=x=>{const l=Math.floor(x),r=x-l;return A(l)*(1-r)+A(l+1)*r};
 let best=0,c=0;for(let bpm=70;bpm<=200;bpm+=.5){const L=60*fs/bpm,sc=(Ai(L)+.5*Ai(2*L)+.5*Ai(L/2))*Math.exp(-.5*(Math.log2(bpm/130)/.7)**2);if(sc>best){best=sc;c=bpm}}
 if(!c)return{bpm:0,t0:0};
 let fb=c;best=0;for(let bpm=c-1.5;bpm<=c+1.5;bpm+=.05){const L=60*fs/bpm,sc=Ai(L)+Ai(2*L)+Ai(4*L)+Ai(8*L)+Ai(16*L)+Ai(32*L);if(sc>best){best=sc;fb=bpm}}
 const r=Math.round(fb);fb=Math.abs(fb-r)<.45?r:Math.round(fb*10)/10;
 const g=new Float32Array(n);for(let h=1;h<n;h++)g[h]=Math.max(0,Lw[h]-Lw[h-1]);const Lb=60*fs/fb;let bp=0,bs=-1;for(let p=0;p<Lb;p++){let sc=0;for(let k=0;;k++){const i=Math.round(p+k*Lb);if(i>=n)break;sc+=g[i]}if(sc>bs){bs=sc;bp=p}}
 return{bpm:fb,t0:((st+bp*hop)/sr)%(60/fb)}}

function addLib(name,b,sb,t0){LIB.push({n:name,b,sb:sb||0,d:sb||0,t0:t0||0,off:0});if(PB[14]==null)PB[14]=LIB.length-1;selLib(LIB.length-1)}
$("#sb").oninput=e=>{const l=cb();if(l){l.sb=+e.target.value||0;draw();fnTxt()}};
$("#f").onchange=async ev=>{const fs=[...ev.target.files];ev.target.value="";if(!fs.length)return;init();ac.resume();let bad=[];
 for(const f of fs){$("#fn").textContent="Lade "+f.name+" …";await new Promise(r=>setTimeout(r,20));
  try{const b=await ac.decodeAudioData(await f.arrayBuffer());$("#fn").textContent="Analysiere Tempo: "+f.name+" …";await new Promise(r=>setTimeout(r,20));let d={bpm:0,t0:0};try{d=detectBPM(b)}catch(x){}addLib(f.name.replace(/\.[^.]+$/,""),b,d.bpm,d.t0)}
  catch(x){bad.push(f.name)}}
 if(bad.length)$("#fn").textContent="Nicht lesbar: "+bad.join(", ")+". Dein Browser kennt dieses Format nicht, probiere MP3, WAV, OGG, FLAC oder M4A."};
$("#bdet").onclick=()=>{const e=cb();if(!e)return;const d=detectBPM(e.b);e.sb=d.bpm;e.d=d.bpm;e.t0=d.t0;$("#sb").value=e.sb||"";draw();fnTxt()};
const sbSet=f=>{const e=cb();if(!e||!e.sb)return;e.sb=Math.round(f(e.sb)*10)/10;$("#sb").value=e.sb;draw();fnTxt()};
$("#bh").onclick=()=>sbSet(x=>x/2);$("#bx").onclick=()=>sbSet(x=>x*2);
$("#bset").onclick=()=>{const e=cb();if(e&&e.sb){chg("bpm",e.sb);ui()}};

/* Ganzer Song: wird nur scharf gestellt und startet mit Play (im Takt, bei Schritt 1) */
function sUI(){const b=$("#fl");b.classList.toggle("on",armed||!!full);b.textContent=full?"Song läuft":armed?(playing?"Song startet im nächsten Takt":"Song bereit: startet mit Play"):"Ganzer Song"}
function songStart(t){const e=cb();if(!e)return;songStop();const s=ac.createBufferSource();s.buffer=e.b;s.playbackRate.value=songRate(e);fullG=ac.createGain();fullG.gain.value=S.smp/100;s.connect(fullG);fullG.connect(ws);
 s.onended=()=>{if(full==s){full=null;fullG=null;if(!s.k)armed=false;sUI()}};const al=e.d&&e.sb>0&&Math.abs(e.sb-e.d)<.01?e.t0||0:0;s.start(t,al);full=s;sUI()}
function songStop(){if(full){full.k=1;try{full.stop()}catch(x){}full=null;fullG=null}sUI()}
$("#fl").onclick=()=>{if(!cb())return;init();ac.resume();if(armed||full){armed=false;songStop()}else armed=true;sUI()};

/* Aufnahme und Export (WAV, 16 Bit Stereo) */
function recStart(loop){init();ac.resume();if(RC)return;const sp=ac.createScriptProcessor(4096,2,2),z=ac.createGain();z.gain.value=0;mv.connect(sp);sp.connect(z);z.connect(ac.destination);RC={sp,z,ch:[],n:0,sr:ac.sampleRate,loop:!!loop,bpm:S.bpm};
 sp.onaudioprocess=e=>{const a=e.inputBuffer,l=a.getChannelData(0),r=a.numberOfChannels>1?a.getChannelData(1):l,o=new Int16Array(l.length*2);for(let i=0;i<l.length;i++){o[2*i]=Math.max(-1,Math.min(1,l[i]))*32767;o[2*i+1]=Math.max(-1,Math.min(1,r[i]))*32767}RC.ch.push(o);RC.n+=l.length};rUI()}
async function recStop(){if(!RC)return;const r=RC;RC=null;r.sp.onaudioprocess=null;try{mv.disconnect(r.sp);r.sp.disconnect();r.z.disconnect()}catch(x){}
 const n=r.n,sr=r.sr,len=44+n*4,ab=new ArrayBuffer(len),v=new DataView(ab),W=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};
 W(0,"RIFF");v.setUint32(4,len-8,true);W(8,"WAVE");W(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,2,true);v.setUint32(24,sr,true);v.setUint32(28,sr*4,true);v.setUint16(32,4,true);v.setUint16(34,16,true);W(36,"data");v.setUint32(40,n*4,true);
 let p=44;r.ch.forEach(c=>{new Int16Array(ab,p,c.length).set(c);p+=c.length*2});
 let b=null;try{b=await ac.decodeAudioData(ab.slice(0))}catch(x){}
 const nm="e3lab-"+(r.loop?"loop-":"rec-")+new Date().toISOString().slice(0,19).replace(/[-:]/g,"").replace("T","-")+".wav";
 RECS.push({nm,url:URL.createObjectURL(new Blob([ab],{type:"audio/wav"})),dur:n/sr,b,bpm:r.loop?r.bpm:0});rUI();dlUI()}
function rUI(){const b=$("#ar");b.classList.toggle("on",!!RC);b.textContent=RC?"■ Stopp "+(RC.n/RC.sr).toFixed(1)+" s":"● Aufnahme";disp()}
function dlUI(){$("#dl").innerHTML=RECS.slice(-4).map((r,i)=>{const k=RECS.length-Math.min(4,RECS.length)+i;return `<span><a href="${r.url}" download="${r.nm}">↓ ${r.nm} (${r.dur.toFixed(1)} s)</a> ${r.b?`<button class="bt" data-rs="${k}">Als Sample</button>`:""}</span>`}).join("")}
function recToLib(i){const r=RECS[i];if(r&&r.b){addLib(r.nm.replace(/\.wav$/,""),r.b,r.bpm,0);ui()}}
setInterval(()=>{if(RC)rUI()},250);
$("#ar").onclick=()=>{if(XP)return;RC?recStop():recStart(false)};
$("#ex").onclick=()=>{if(RC||XP)return;init();ac.resume();const bars=Math.max(1,Math.min(64,+$("#bars").value||4));stop();step=0;cur=-1;recStart(true);start();XP={end:next+bars*16*60/S.bpm/4,s:0,fin:0};
 const xt=setInterval(()=>{if(!XP){clearInterval(xt);return}if(!XP.s&&ac.currentTime>=XP.end){stop();XP.s=1;XP.fin=ac.currentTime+1.5}else if(XP.s&&ac.currentTime>=XP.fin){XP=null;clearInterval(xt);recStop()}},40)};

function draw(){const c=$("#wv"),k=(devicePixelRatio||1)*sc,W=c.clientWidth,H=c.clientHeight;c.width=W*k;c.height=H*k;const e=cb();
 const x=c.getContext("2d");x.scale(k,k);const fg=getComputedStyle(document.documentElement).getPropertyValue("--lcdt").trim()||"#eee";x.fillStyle=fg;
 if(!e){x.font="11px ui-monospace,monospace";x.fillText("WELLENFORM",10,H/2);return}
 const buf=e.b,d=buf.getChannelData(0),n=Math.max(1,Math.floor(d.length/W)),stp=Math.max(1,n>>6);
 for(let i=0;i<W;i++){let m=0;for(let j=0;j<n;j+=stp)m=Math.max(m,Math.abs(d[i*n+j]||0));x.fillRect(i,H/2-m*H/2,1,Math.max(1,m*H))}
 for(let i=0;i<16;i++){const a=info(e,i),px=a.st/buf.duration*W,w=a.len/buf.duration*W;
  if(i==sel){x.globalAlpha=.3;x.fillRect(px,0,w,H)}x.globalAlpha=.6;x.fillRect(px,0,1,H)}x.globalAlpha=1}
function fit(){sc=Math.min((innerWidth-16)/1180,1.8);$("#bd").style.transform=`scale(${sc})`;$("#fit").style.height=$("#bd").offsetHeight*sc+"px"}
onresize=()=>{fit();draw()};
$("#gly").innerHTML="<i></i>".repeat(16);xset(0,0);loadIdx(0);fit();draw();fnTxt();sUI();raf();
