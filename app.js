const $=s=>document.querySelector(s);
const PN=["Kick","Snare","Clap","Hat","Open","Rim","Tom","Cowbell","Bass","Sub","Stab","Lead","Acid","Crash","Sample","Zap"];
const SN=PN.concat(["Pluck","Pad","Perc","Rev Bass","Screech","FM Bell","Supersaw","Reese","Hoover","Rimshot","Kick 808","Kick Click","Snare 808","Snare Tekk","Conga","Shaker","Tambo","Clave","Snap","Riser","Siren","E-Piano","Organ","Strings","Brass","Flute","Marimba","Guitar","Choir","Wobble","Glock","Kalimba","Kick 909","Kick Hard","Kick Sub","Snare 909","Side Stick","Clap 909","Hat 909","Open 909","Ride","Tom Lo","Tom Hi","Maracas","Whistle","Cabasa","Bongo","Timbale","Pluck Bass","Fat Bass","Sub Long","FM Bass","Square Lead","Sync Lead","PWM Pad","Vowel Ah","Bell Pad","Arp Pluck","Rave Piano","Squelch","Laser","Impact","Sweep Down","Vinyl"]);
const VT=[1,0.86,1.63,2.17,1.11,2.11,0.35,0.79,0.94,0.35,1.68,1.22,0.67,0.44,1,1.24,0.79,1.02,0.86,0.55,0.84,0.49,0.81,0.65,1.03,1.24,0.38,0.65,0.63,0.51,0.39,0.72,0.69,0.7,2.17,2.5,0.66,0.42,0.71,1.13,0.92,0.38,0.43,0.48,2.48,0.48,0.55,0.43].concat(Array(32).fill(1)),VP=Array(80).fill(1);VP[0]=.14;
const KEYS=["k","s","c","h","o","r","m","w","b","u","t","l","a","x",null,"z"];
const FAM=[["Kick",56,[0,26,27,48,49,50]],["Snare",58,[1,28,29,51,52,25]],["Clap",16,[2,53]],["HiHat",42,[3,54,4,55]],["Cymbal",14,[13,56]],["Tom",16,[6,57,58]],["Perc",55,[5,7,18,30,31,32,33,34,59,60,61,62,63]],["Voice",16,[44,71]],["Synth FX",18,[15,35,36,76,77,78,79]],["Synth Hit",18,[10,74,73,16]],["Inst Hit",16,[37,42,43,47,46]],["Synth",55,[8,9,11,12,19,20,22,23,24,45,64,65,66,67,68,69,70,75]],["Instrument",28,[17,21,38,39,40,41,72]],["Audio In",1,[14]]],OT=[],LO=[],VTF=[0.46,0.96,1.54,0.95,0.58,0.47,1.09,2.03,0.51,1.25,0.62,0.67,1.26,1];
FAM.forEach(([n,c,lg],f)=>{for(let j=0;j<c;j++){const e={n:n+" "+String(j+1).padStart(2,"0"),f,j};if(j<lg.length){e.lg=lg[j];LO[e.lg]=OT.length}OT.push(e)}});
const NOTE=o=>[7,9,10,11,12].includes(OT[o].f),VN=i=>OT[VO[i]].n,hr=(j,k)=>((((j+1)*2654435761+k*40503+k*k*977)>>>0)%1000)/1000;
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
const S={bpm:175,sw:0,vol:80,smp:50,dist:0,main:0,off:0,fa:45,fb:45,fl:50};
const PD=()=>({pt:0,dc:100,fc:100,rs:1,eg:0,lv:80,pn:0,ft:0,gl:0,at:0,md:0,ms:40,fx:100,ie:0,io:1,tn:50,lw:0,ig:0,sd:0,am:1,it:0,mu:0}),PK=["pt","dc","fc","rs","eg","lv","pn","gl","at","md","ms","ie","tn","lw","ig"];
const VO=PN.map((_,i)=>LO[i]),SL=PN.map(()=>({})),LKEYS=["pt","dc","fc","lv","pn","at"],PP=PN.map(PD),MS=PN.map(()=>({})),G=PN.map(()=>Array(64).fill(-1)),R={},mem={},XY={x:1,y:0};
let CP=0,pgi=0,LEN=16,BI=2,queued=null,ct=0,scl=0,kk=0,GA=0,mtOn=false,fxT=0,clip=null,ga,mt,mtb,LIB=[],LS=-1,PB=Array(16).fill(null),armed=false,RC=null,XP=null,RECS=[],vt=0,pm="T",fullG=null,es=0,TR=1,KS=[],TN=.5,HD=0,AT=0,GL=0,GF=null,PV=[],KC,mrec=false,bank=0,ac,ws,lp,ks,mv,nb,dl,dsd,filt=[],gn=[],pan=[],IS=[],SD=[],LF=[],LG=[],OUT,DM=1,PM=1,sc=1,K=KITS["Hard Tekk"],kitName="Hard Tekk",curName="",curIdx=-1,mode="T",chord=false,rec=false,hold=false,oct=0,msg="",buf=null,sel=0,P=0,playing=false,step=0,next=0,q=[],muted={},full=null,tm,cur=-1,taps=[];
const val=k=>k=="ty"?VO[P]:mode=="E"&&LKEYS.includes(k)&&SL[P][k]&&SL[P][k][es]!=null?SL[P][k][es]:PK.includes(k)?PP[P][k]:S[k];

const BEATS=[["1/8",2],["1/8T",4/3],["1/16",1],["1/16T",2/3],["1/32",.5]],STD=()=>60/S.bpm/4*BEATS[BI][1];
const SCALES=[["Chrom",null],["Dur",[0,2,4,5,7,9,11]],["Moll",[0,2,3,5,7,8,10]],["Dorisch",[0,2,3,5,7,9,10]],["Phrygisch",[0,1,3,5,7,8,10]],["Penta Moll",[0,3,5,7,10]],["Penta Dur",[0,2,4,7,9]],["Harm Moll",[0,2,3,5,7,8,11]],["Blues",[0,3,5,6,7,10]]],NN=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
const kbNote=n=>{const d=SCALES[scl][1];return(d?Math.floor(n/d.length)*12+d[n%d.length]:n)+kk+oct*12},nName=n=>NN[((n%12)+12)%12]+(Math.floor(n/12)+3);
const CHORDS=[["Dur",[0,4,7]],["Moll",[0,3,7]],["Sus4",[0,5,7]],["Maj7",[0,4,7,11]],["Moll7",[0,3,7,10]],["Power",[0,7,12]],["Oktave",[0,12]]];
const FXN=["Delay","Reverb","Chorus","Flanger","Decimator"],GAN=["Aus","1/16","1/32","Triole","Offbeat","Stutter","Trance"];
const GP=[null,[[1,0]],[[1,0,1,0]],[[1,0,1]],[[0],[1],[0],[1]],[[1,1,0,0],[1,0,0,0],[1,1,0,0],[1,0,1,0]],[[1],[0],[1],[1]]];
const solo={},aud=i=>!muted[i]&&(!Object.values(solo).some(Boolean)||!!solo[i]);
function ifx(t,a){const c=new Float32Array(1025),lv=Math.max(2,Math.round(64-a*.31));for(let i=0;i<=1024;i++){const x=i/512-1;c[i]=t==1?Math.round(x*lv)/lv:t==2?Math.sin(x*(1+a/22)*Math.PI/2):(1+a/150*80)*x/(1+a/150*80*Math.abs(x))}return c}
let FXP={};
function fxBuild(cp,fb){const o0=ac.createGain();dsd.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(o0);o0.connect(cp);
 const cv=ac.createConvolver(),L=Math.floor(ac.sampleRate*2.4),ib=ac.createBuffer(2,L,ac.sampleRate);for(let c=0;c<2;c++){const d=ib.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3)}cv.buffer=ib;
 const rlp=ac.createBiquadFilter(),o1=ac.createGain();rlp.type="lowpass";dsd.connect(rlp);rlp.connect(cv);cv.connect(o1);o1.connect(cp);
 const o2=ac.createGain(),cl=ac.createOscillator(),cg=ac.createGain();cl.connect(cg);cl.start();[.018,.026].forEach(dt=>{const d=ac.createDelay(.1);d.delayTime.value=dt;dsd.connect(d);cg.connect(d.delayTime);d.connect(o2)});o2.connect(cp);
 const o3=ac.createGain(),fd=ac.createDelay(.05),ff=ac.createGain(),fl=ac.createOscillator(),fg=ac.createGain();fd.delayTime.value=.004;dsd.connect(fd);fd.connect(ff);ff.connect(fd);fd.connect(o3);o3.connect(cp);fl.connect(fg);fg.connect(fd.delayTime);fl.start();
 const o4=ac.createGain(),dws=ac.createWaveShaper();dsd.connect(dws);dws.connect(o4);o4.connect(cp);
 FXP={o:[o0,o1,o2,o3,o4],fb,rlp,cl,cg,fl,fg,ff,dws}}
function fxApply(){if(!FXP.o)return;const a=S.fa/100,b=S.fb/100;FXP.o.forEach((g,i)=>g.gain.value=i==fxT?1:0);dsd.gain.value=S.fl/100;
 dl.delayTime.value=Math.min(1.9,60/S.bpm*(.125+a*1.375));FXP.fb.gain.value=b*.9;FXP.rlp.frequency.value=600*20**a;
 FXP.cl.frequency.value=.1+a*4;FXP.cg.gain.value=b*.008;FXP.fl.frequency.value=.05+a*2;FXP.fg.gain.value=b*.003;FXP.ff.gain.value=.3+b*.55;
 const n=2**Math.max(2,Math.round(12-b*10)),c=new Float32Array(1025);for(let i=0;i<=1024;i++){const x=i/512-1;c[i]=Math.round(x*n/2)/(n/2)}FXP.dws.curve=c}
function gateStep(t,sd,s){const sl=GP[GA][s%GP[GA].length],n=sl.length;sl.forEach((o,j)=>ga.gain.setTargetAtTime(o?1:.0001,t+j*sd/n,.004))}
const snapP=()=>JSON.stringify({G,PP,MS,VO,SL,LEN,BI,kit:kitName,bpm:S.bpm,sw:S.sw});
function wr(){if(curIdx<0)return;mem[curIdx]=snapP();try{localStorage.setItem("e3mem",JSON.stringify(mem));msg="Gespeichert"}catch(e){msg="Speichern nicht möglich"}}
function rst(){const i=curIdx;delete mem[i];curIdx=-1;try{const o=JSON.parse(localStorage.getItem("e3mem")||"{}");delete o[i];localStorage.setItem("e3mem",JSON.stringify(o))}catch(e){}loadIdx(i);msg="Pattern Reset"}
function rnd(){const s=VO[P],nt=NOTE(s),dg=SCALES[scl][1]||[0,3,5,7,10];for(let i=0;i<16;i++){const p=i%4==0?.55:i%2==0?.35:.2;G[P][i]=Math.random()<p?(nt?dg[Math.floor(Math.random()*dg.length)]+(Math.random()<.2?12:0)+kk:s==408?Math.floor(Math.random()*16):0):-1}msg="Zufall"}

/* Audio */
const FQ=v=>40*450**(v/100),cb=()=>LIB[LS],entryFor=i=>LIB[PB[i]!=null?PB[i]:LS],songRate=e=>(e.sb>0?S.bpm/e.sb:1)*2**(PP[14].pt/12);
const curve=a=>{const c=new Float32Array(1025),k=a*80;for(let i=0;i<=1024;i++){const x=i/512-1;c[i]=(1+k)*x/(1+k*Math.abs(x))}return c};
function ap(){if(!ac)return;if(fullG)fullG.gain.value=S.smp/100;mv.gain.value=S.vol/100;ws.curve=curve(S.dist/100);lp.frequency.value=18000;fxApply();if(full){const e=cb();if(e)full.playbackRate.value=songRate(e)}}
function pa(i){if(!ac)return;(i==null?PN.map((_,j)=>j):[i]).forEach(j=>{const o=PP[j];filt[j].type=["lowpass","highpass","bandpass"][o.ft];filt[j].frequency.value=FQ(o.fc);filt[j].Q.value=o.rs;gn[j].gain.value=o.lv/100*(1+o.ig/100)*VPo(j);pan[j].pan.value=o.pn/100;IS[j].curve=o.io?ifx(o.it,o.ie):null;SD[j].gain.value=o.sd?.7:0;LF[j].type=["sine","triangle","square","sawtooth"][o.lw];LG[j].gain.value=o.md*24;LF[j].frequency.value=.05*800**(o.ms/100)})}
function init(){if(ac)return;ac=new(window.AudioContext||window.webkitAudioContext)();
 ac.onstatechange=()=>{if(ac.state=="suspended"||ac.state=="interrupted")ac.resume()};
 ws=ac.createWaveShaper();lp=ac.createBiquadFilter();ks=ac.createWaveShaper();mv=ac.createGain();
 const cp=ac.createDynamicsCompressor(),fb=ac.createGain();dl=ac.createDelay(2);dsd=ac.createGain();fb.gain.value=.45;
 ga=ac.createGain();mt=ac.createAnalyser();mt.fftSize=1024;mtb=new Float32Array(1024);ws.connect(lp);lp.connect(ga);ga.connect(cp);cp.connect(mv);mv.connect(ac.destination);mv.connect(mt);fxBuild(cp,fb);
 PN.forEach(()=>{const f=ac.createBiquadFilter(),ish=ac.createWaveShaper(),kz=ac.createWaveShaper(),g=ac.createGain(),p=ac.createStereoPanner(),sd=ac.createGain(),lf=ac.createOscillator(),lg=ac.createGain();kz.curve=KC;kz.connect(f);KS.push(kz);f.connect(ish);ish.connect(g);g.connect(p);p.connect(ws);p.connect(sd);sd.connect(dsd);lf.connect(lg);lg.connect(f.detune);lf.start();filt.push(f);gn.push(g);pan.push(p);IS.push(ish);SD.push(sd);LF.push(lf);LG.push(lg)});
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
const VPo=j=>{const e=OT[VO[j]];return e.lg!=null?VP[e.lg]:1};
const DB=[8,9,12,19,23,45,64,65,66,67,75],DP=[10,17,22,38,39,43,44,70,71,72,74];
function duck(t){if(!K.dk&&!K.dp)return;PN.forEach((_,j)=>{const oe=OT[VO[j]],s=oe.lg,a=(DB.includes(s)||(s==null&&oe.f==11))?K.dk:(DP.includes(s)||(s==null&&oe.f==12))?K.dp:0;if(!a)return;const o=PP[j],b=o.lv/100*(1+o.ig/100)*VPo(j),g=gn[j].gain;g.cancelScheduledValues(t);g.setValueAtTime(b*(1-a),t);g.linearRampToValueAtTime(b,t+K.dt)})}
function voice(i,v,t,st,x){if(PP[i].mu&&NOTE(VO[i])){voiceBody(i,v,t,st,x,-14);voiceBody(i,v,t,st,x,14)}else voiceBody(i,v,t,st,x,0)}
function voiceBody(i,v,t,st,x,dt){const oe=OT[VO[i]],s=oe.lg!=null?oe.lg:-1;CP=i;TR=(s>=0?VT[s]:VTF[oe.f])*(dt?.7:1);OUT=filt[i];const o=Object.assign({},PP[i]),L=SL[i];let lk=0;if(st!=null)for(const k in L)if(L[k][st]!=null){o[k]=L[k][st];lk=1}if(x){o.pt+=x.po||0;o.dc*=x.dm||1}DM=o.dc/100;PM=2**(o.pt/12+dt/1200);AT=o.at/100*.25;GL=o.gl/100*.2;GF=PV[i];if(NOTE(VO[i]))PV[i]=v;TN=o.tn/100;HD=o.am?0:STD()*.9;
 if(o.eg>0){const F=filt[i].frequency,fq=FQ(o.fc);F.cancelScheduledValues(t);F.setValueAtTime(Math.min(18000,fq*(1+o.eg/20)),t);F.exponentialRampToValueAtTime(fq,t+.25*DM)}
 if(s<0){LKA(i,o,L,lk,st,t);if(oe.f==0)duck(t);par(oe,v,t);return}if(s==0||s==26||s==27||(s>=48&&s<=50))duck(t);LKA(i,o,L,lk,st,t);if(s==0){osc("sine",K.kf,t,K.kd,.95,KS[i],K.kb,K.ks);if(K.ck)noise(t,.012,"highpass",3500,K.ck)}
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
 else if(s==47)fm(t,f*2,5.2,.6,.55,.3);else if(s>=48)voice4(s,v,t,f);
 AT=a}
function par(e,v,t){const j=e.j,f=e.f,fq=261.6*2**(v/12),a=hr(j,1),b=hr(j,2),c=hr(j,3),d=hr(j,4),tn=.7+TN*.6;
 if(f==0){osc("sine",(110+a*230)*tn,t,.14+d*.5,.95,j%4>=2?KS[CP]:0,34+b*26,.025+c*.06);if(j%3==0)noise(t,.01,"highpass",3000,.45)}
 else if(f==1){noise(t,.07+c*.2,"highpass",900+b*2300,.5);osc("triangle",(150+a*140)*tn,t,.05+d*.1,.45,0,90+a*50);if(j%5==0)[0,.012].forEach(x=>noise(t+x,.02,"bandpass",1500,.3))}
 else if(f==2){const n=3+j%3;for(let i=0;i<n;i++)noise(t+i*(.006+a*.012),.025,"bandpass",1000+b*900,.45);noise(t+n*.012,.1+c*.25,"bandpass",1000+b*900,.4)}
 else if(f==3){const L=j<20?.025+a*.05:j<36?.15+a*.35:.08;noise(t,L,"highpass",6500+b*3500,.3);if(j%2)osc("square",5200+c*2500,t,L,.04)}
 else if(f==4){const L=j<8?.7+a*1.1:.5+a*.7;if(j>=8)[3500,4600,5800,7400].forEach(q=>osc("square",q*(.8+b*.4),t,L,.04));noise(t,L,"highpass",5000+b*3000,.25)}
 else if(f==5){const f0=(90+a*220)*tn;osc("sine",f0,t,.2+b*.4,.85,0,f0*.6,.08+c*.08)}
 else if(f==6){const k=j%6,g=a;if(k==0)osc("sine",200+g*250,t,.15,.8,0,150+g*150,.05);else if(k==1)osc("sine",350+g*350,t,.1,.7,0,260+g*200,.04);else if(k==2)osc("sine",800+g*1600,t,.05+b*.05,.6);else if(k==3){osc("square",500+g*400,t,.2,.12);osc("square",(500+g*400)*1.5,t,.2,.12)}else if(k==4)noise(t,.05+b*.06,"bandpass",5000+g*4000,.35);else{noise(t,.03,"bandpass",1800+g*2500,.6);osc("sine",1200+g*800,t,.025,.2)}}
 else if(f==7){const V=[[800,1200],[400,2000],[300,2300],[500,900],[300,800],[600,1100],[450,1750],[350,1000]][j%8],o2=j>>3;AT=Math.max(AT,.04);V.forEach(fr=>{const bq=ac.createBiquadFilter();bq.type="bandpass";bq.frequency.value=fr;bq.Q.value=6;bq.connect(OUT);setTimeout(()=>bq.disconnect(),2500);[-8,8].forEach(c2=>osc("sawtooth",fq/2*(o2?2:1)*2**(c2/1200),t,.5+c*.3,.15,bq))})}
 else if(f==8){const k=j%6,L=60/S.bpm*(.5+a*1.5);if(k<2){const r=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();r.buffer=nb;r.loop=true;fl.type="bandpass";fl.Q.value=2;fl.frequency.setValueAtTime(k?7000:250,t);fl.frequency.exponentialRampToValueAtTime(k?250:7000,t+L);if(k){g.gain.setValueAtTime(.5*TR,t);g.gain.linearRampToValueAtTime(0,t+L)}else{g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.5*TR,t+L);g.gain.linearRampToValueAtTime(0,t+L+.03)}r.connect(fl);fl.connect(g);g.connect(OUT);fin(r,fl,g);r.start(t);r.stop(t+L+.05)}else if(k==2)osc("sawtooth",2000+a*2500,t,.3,.2,0,150+b*200,.25);else if(k==3){noise(t,.6+a*.6,"lowpass",600+b*600,.7);osc("sine",90,t,1+a,.9,0,28,.4)}else if(k==4)osc("sine",500+a*600,t,.6,.2,0,1400+b*800,.4);else noise(t,.3+a*.5,"bandpass",800+b*3000,.4)}
 else if(f==9){const ch=[[0],[0,7],[0,4,7],[0,3,7],[0,5,7],[0,12],[0,7,12],[0,4,7,11],[0,3,7,10]][j%9],fl=ac.createBiquadFilter();fl.type="lowpass";fl.frequency.setValueAtTime(900+b*3000,t);fl.frequency.exponentialRampToValueAtTime(300+a*400,t+.25);fl.connect(OUT);setTimeout(()=>fl.disconnect(),1500);ch.forEach(i2=>osc(j%2?"square":"sawtooth",fq/2*2**(i2/12),t,.12+d*.3,.09,fl))}
 else if(f==10)fm(t,fq,[1,2,3,3.5,4,5.2][j%6],.4+a*1.6,.15+b*.6,.35);
 else if(f==11){const w=["sine","triangle","sawtooth","square"][j%4],k=Math.floor(j/4)%11,F=fq/4,dd=.3+a*.5;
  if(k==0)osc(w,F,t,dd,.5);else if(k==1)[-9,9].forEach(c2=>osc(w,F*2**(c2/1200),t,dd,.3));else if(k==2){osc(w,F,t,dd,.4);osc("sine",F/2,t,dd,.4)}else if(k==3){osc(w,F,t,dd,.35);osc(w,F*1.5,t,dd,.2)}else if(k==4){osc(w,F,t,dd,.3);osc(w,F*2,t,dd,.3)}else if(k==5){osc("square",F,t,dd,.2);osc("square",F*1.006,t,dd,.2)}else if(k==6){const fl=ac.createBiquadFilter();fl.type="lowpass";fl.frequency.setValueAtTime(2500,t);fl.frequency.exponentialRampToValueAtTime(250,t+.2);fl.connect(OUT);setTimeout(()=>fl.disconnect(),1500);osc("sawtooth",F,t,.25,.5,fl)}else if(k==7)[.997,1.003].forEach(x=>osc("sawtooth",F*x,t,dd,.3));else if(k==8)bass(t,v+12,1);else if(k==9)[-20,-10,0,10,20].forEach(c2=>osc("sawtooth",F*2**(c2/1200),t,dd,.15));else fm(t,F,1,2.2,dd,.5)}
 else if(f==12){const k=j%4;if(k==0)[1,2,3,4,6,8].forEach((h,i2)=>osc("sine",fq/2*h,t,.5+a*.4,.14/(1+i2*.3)));else if(k==1){const fl=ac.createBiquadFilter();fl.type="lowpass";fl.frequency.setValueAtTime(3500,t);fl.frequency.exponentialRampToValueAtTime(500,t+.4);fl.connect(OUT);setTimeout(()=>fl.disconnect(),2000);[1,1.003].forEach(x=>osc("sawtooth",fq/2*x,t,.5+a*.3,.25,fl))}else if(k==2)fm(t,fq*2,2+b*3,.6,.8+a,.2);else{AT=Math.max(AT,.15);[-7,7].forEach(c2=>osc("square",fq*2**(c2/1200),t,1+a*.5,.07))}}}
function voice4(s,v,t,f){
 if(s==48){osc("sine",170,t,.3,.9,0,46,.05);noise(t,.012,"highpass",2500,.4)}
 else if(s==49){osc("sine",320,t,.2,.9,0,40,.035);osc("square",900,t,.012,.4,0,200,.01);noise(t,.01,"highpass",3000,.5)}
 else if(s==50)osc("sine",75,t,1.2,.9,0,34,.2);
 else if(s==51){noise(t,.17,"highpass",1500,.55);osc("triangle",230,t,.1,.5,0,170)}
 else if(s==52){noise(t,.03,"bandpass",2600,.6);osc("triangle",420,t,.025,.5,0,300)}
 else if(s==53){[0,.011,.022,.033].forEach(x=>noise(t+x,.025,"bandpass",1300,.45));noise(t+.045,.28,"bandpass",1300,.4)}
 else if(s==54){noise(t,.05,"highpass",8000,.3);osc("square",5400,t,.03,.05);osc("square",7100,t,.03,.05)}
 else if(s==55){noise(t,.35,"highpass",7500,.28);osc("square",5400,t,.3,.04);osc("square",8100,t,.3,.04)}
 else if(s==56){[3500,4600,5800,7400].forEach(q=>osc("square",q,t,.9,.04));noise(t,.5,"highpass",9000,.12)}
 else if(s==57)osc("sine",120,t,.4,.85,0,70,.12);
 else if(s==58)osc("sine",230,t,.3,.8,0,150,.1);
 else if(s==59)noise(t,.035,"bandpass",9000,.35);
 else if(s==60)osc("sine",2600,t,.3,.25,0,3100,.25);
 else if(s==61){noise(t,.06,"highpass",7000,.3);noise(t+.02,.05,"bandpass",6000,.2)}
 else if(s==62){osc("sine",420,t,.12,.7,0,300,.04);osc("sine",640,t,.05,.2)}
 else if(s==63){osc("triangle",820,t,.25,.5,0,700,.05);noise(t,.02,"bandpass",3000,.2)}
 else if(s==64){osc("triangle",f/4,t,.25,.5);osc("sine",f/8,t,.3,.4)}
 else if(s==65){[.994,1.006].forEach(x=>osc("sawtooth",f/4*x,t,.45,.28));osc("sine",f/8,t,.5,.5)}
 else if(s==66)osc("sine",f/2,t,1.1,.9,0,f/4,.08);
 else if(s==67)fm(t,f/4,1,2.2,.35,.55);
 else if(s==68){osc("square",f,t,.35,.14);osc("square",f*1.006,t,.35,.1)}
 else if(s==69)osc("sawtooth",f*2,t,.3,.14,0,f,.12);
 else if(s==70){AT=Math.max(AT,.18);[-7,7].forEach(c=>{osc("square",f*2**(c/1200),t,1.3,.06);osc("square",f/2*2**(-c/1200),t,1.3,.05)})}
 else if(s==71){AT=Math.max(AT,.05);[800,1150].forEach(fr=>{const b=ac.createBiquadFilter();b.type="bandpass";b.frequency.value=fr;b.Q.value=6;b.connect(OUT);setTimeout(()=>b.disconnect(),2500);[-8,8].forEach(c=>osc("sawtooth",f/2*2**(c/1200),t,.7,.18,b))})}
 else if(s==72){AT=Math.max(AT,.08);fm(t,f*2,2,.8,1.8,.2)}
 else if(s==73){osc("sawtooth",f,t,.14,.16);osc("triangle",f*2,t,.1,.12)}
 else if(s==74){[0,12].forEach(i=>osc("square",f*2**(i/12),t,.3,.08));osc("sawtooth",f,t,.25,.1)}
 else if(s==75){const o=ac.createOscillator(),fl=ac.createBiquadFilter(),g=ac.createGain(),d=.45*DM;o.type="sawtooth";o.frequency.value=f/4*PM;fl.type="lowpass";fl.Q.value=16;fl.frequency.setValueAtTime(3500,t);fl.frequency.exponentialRampToValueAtTime(200,t+d);env(g,t,.5,d);o.connect(fl);fl.connect(g);g.connect(OUT);fin(o,fl,g);o.start(t);o.stop(t+d+AT+HD+.05)}
 else if(s==76)osc("sawtooth",3200,t,.3,.2,0,200,.25);
 else if(s==77){noise(t,.9,"lowpass",900,.7);osc("sine",90,t,1.4,.9,0,28,.5)}
 else if(s==78){const L=60/S.bpm*2,r=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();r.buffer=nb;r.loop=true;fl.type="bandpass";fl.Q.value=2;fl.frequency.setValueAtTime(7000,t);fl.frequency.exponentialRampToValueAtTime(250,t+L);g.gain.setValueAtTime(.5*TR,t);g.gain.linearRampToValueAtTime(0,t+L);r.connect(fl);fl.connect(g);g.connect(OUT);fin(r,fl,g);r.start(t);r.stop(t+L+.05)}
 else if(s==79){for(let i=0;i<14;i++)noise(t+Math.random()*.6,.004+Math.random()*.01,"highpass",3000+Math.random()*4000,.15+Math.random()*.2)}}
function LKA(i,o,L,lk,st,t){if(!lk)return;const sd=STD(),B=PP[i];
 if(L.fc&&L.fc[st]!=null){const F=filt[i].frequency;if(!(o.eg>0)){F.cancelScheduledValues(t);F.setValueAtTime(FQ(o.fc),t)}F.setValueAtTime(FQ(B.fc),t+sd*.95)}
 if(L.pn&&L.pn[st]!=null){pan[i].pan.setValueAtTime(o.pn/100,t);pan[i].pan.setValueAtTime(B.pn/100,t+sd*.95)}
 TR*=o.lv/Math.max(1,B.lv)}

function sched(){while(next<ac.currentTime+.12){if(XP&&next>=XP.end-.001)break;if(step==0&&queued!=null){const qi=queued;queued=null;loadIdx(qi)}const sd=STD(),t=next+(step%2?S.sw/100*sd*.66:0);
 if(step==0&&armed&&!full)songStart(t);mot(step);if(GA)gateStep(t,sd,step);for(let i=0;i<16;i++){const v=G[i][step];if(v>=0&&aud(i))voice(i,v,t,step)}q.push([step,next]);next+=sd;step=(step+1)%LEN}}
function mot(s){PN.forEach((_,i)=>{let c=0;for(const k in MS[i]){const v=MS[i][k][s];if(v!=null){PP[i][k]=v;c=1}}if(c){pa(i);if(i==P)sync()}})}
function start(){init();ac.resume();if(playing)return;playing=true;if(armed){step=0;cur=-1}next=ac.currentTime+.06;tm=setInterval(sched,25);ui()}
function stop(){clearInterval(tm);playing=false;q=[];songStop();if(ga){ga.gain.cancelScheduledValues(0);ga.gain.setValueAtTime(1,ac.currentTime)}ui()}
function leds(){if(!mtOn)document.querySelectorAll("#gly i").forEach((d,i)=>d.classList.toggle("o",playing&&cur>>4==pgi&&i==cur%16));document.querySelectorAll(".pd").forEach((b,i)=>b.classList.toggle("h",playing&&((mode=="T"||mode=="M")?G[i][cur]>=0&&aud(i):(mode=="S"||mode=="J"||mode=="E")?i+pgi*16==cur:false)))}
function raf(){if(playing)while(q.length&&q[0][1]<=ac.currentTime){cur=q.shift()[0];leds()}if(mtOn&&mt){mt.getFloatTimeDomainData(mtb);let m=0;for(let i=0;i<mtb.length;i++){const a=Math.abs(mtb[i]);if(a>m)m=a}const n=Math.round(Math.min(1,m*1.2)*16);document.querySelectorAll("#gly i").forEach((d,i)=>d.classList.toggle("o",i<n))}requestAnimationFrame(raf)}

/* Zustand und Anzeige */
function setKit(n){kitName=n;K=KITS[n];KC=curve(K.kx);KS.forEach(k=>k.curve=KC)}
function rot(k,v){const[mn,mx]=R[k];$("#r_"+k).firstChild.style.transform=`rotate(${-135+270*(v-mn)/(mx-mn)}deg)`}
function setV(k,v){const[mn,mx,st]=R[k];v=+Math.min(mx,Math.max(mn,Math.round(v/st)*st)).toFixed(4);if(k=="ty")VO[P]=v;else if(mode=="E"&&LKEYS.includes(k))(SL[P][k]=SL[P][k]||Array(64).fill(null))[es]=v;else if(PK.includes(k))PP[P][k]=v;else S[k]=v;rot(k,v)}
function sync(){Object.keys(R).forEach(k=>rot(k,val(k)))}
function chg(k,v){const old=val(k);setV(k,v);if(rec&&playing&&cur>=0&&PK.includes(k)&&mode!="E"){(MS[P][k]=MS[P][k]||Array(64).fill(old))[cur]=val(k)}msg=R[k][3]+" "+(R[k][2]>=1?val(k):(+val(k)).toFixed(1));if(k=="ty"){msg=OT[VO[P]].n;if(mode=="V"){clearTimeout(vt);vt=setTimeout(vClose,3500)}}if(k=="off"&&cb())cb().off=S.off;if(k=="lw")msg="LFO "+["SIN","TRI","SQR","SAW"][PP[P].lw];
 if(PK.includes(k)||k=="ty")pa(P);else if(k=="main"){const i=Math.round(S.main);if(i!=curIdx)loadIdx(i)}else{ap();if(k=="off")draw()}if(k=="ty"){if(mode=="V")bank=VO[P]>>4;if(ac&&val(k)!=old)voice(P,VO[P]==408?sel:0,ac.currentTime+.01);libUI();lab();mark()}disp()}
function load(p){LEN=p.len||16;BI=p.bi==null?2:p.bi;PP.forEach(o=>Object.assign(o,PD()));MS.forEach((m,i)=>MS[i]={});VO.forEach((_,i)=>VO[i]=LO[i]);SL.forEach((_,i)=>SL[i]={});KEYS.forEach((key,i)=>{if(!key)return;G[i].fill(-1);for(let s=0;s<16;s++){const ch=(p[key]||"")[s]||".";G[i][s]=ch=="."?-1:(NOTE(VO[i])?parseInt(ch,16):0)}});
 if(p.clr)G[14].fill(-1);setV("bpm",p.bpm);setV("sw",p.sw||0);curName=p.n;setKit(p.kit);PP[0].ie={"Hard Tekk":70,Tekno:40}[p.kit]||0;PP[1].sd=1;PP[10].sd=1}
function loadIdx(i){if(mode=="W")pgi=i>>4;else pgi=0;if(curIdx>=0)mem[curIdx]=snapP();curIdx=i;
 if(mem[i]){const m=JSON.parse(mem[i]);m.G.forEach((r,j)=>G[j]=r.concat(Array(64-r.length).fill(-1)));m.PP.forEach((o,j)=>PP[j]=o);if(m.MS)m.MS.forEach((o,j)=>MS[j]=o);if(m.VO)m.VO.forEach((o,j)=>VO[j]=o);else VO.forEach((_,j)=>VO[j]=LO[j]);if(m.SL)m.SL.forEach((o,j)=>SL[j]=o);else SL.forEach((_,j)=>SL[j]={});setV("bpm",m.bpm);setV("sw",m.sw);setKit(m.kit);LEN=m.LEN||16;BI=m.BI==null?2:m.BI;curName=PR[i].n}else load(PR[i]);
 setV("main",i);pa();sync();ap();libUI();ui()}
function setP(n){P=(n+16)%16;sync()}
const LC=document.createElement("canvas");LC.width=160;LC.height=66;$("#lcd").appendChild(LC);const lx=LC.getContext("2d",{willReadFrequently:true});
function disp(){const col=(getComputedStyle(document.documentElement).getPropertyValue("--lcdt")||"#eee").trim(),F9="bold 9px ui-monospace,Menlo,Consolas,monospace";
 lx.clearRect(0,0,160,66);lx.fillStyle=col;lx.textBaseline="alphabetic";
 const T=(t,x,y,f,a)=>{lx.font=f;lx.textAlign=a||"left";lx.fillText(t,x,y)};
 T((playing?"PLAY":"STOP")+(rec?" REC":"")+(mrec?" MOT":"")+(RC?" AUD":"")+(mode=="E"?" STEP "+(es+1):"")+(LEN<16?" L"+LEN:"")+(GA?" GATE":"")+(queued!=null?" >"+(queued+1):""),3,9,F9);T(S.bpm.toFixed(1),157,9,F9,"right");
 T((String(curIdx+1).padStart(2,"0")+" "+curName.toUpperCase()).slice(0,28),3,21,F9);
 T(("P"+(P+1)+" "+VN(P).toUpperCase()+(muted[P]?" M":"")).slice(0,14),3,41,"bold 16px ui-monospace,Menlo,Consolas,monospace");
 T("LEN "+LEN+"  BEAT "+BEATS[BI][0]+"  SEITE "+(pgi+1),3,53,F9);
 T(msg.toUpperCase().slice(0,28),3,63,F9);
 const im=lx.getImageData(0,0,160,66),p=im.data;for(let i=3;i<p.length;i+=4)p[i]=p[i]>110?255:0;lx.putImageData(im,0,0)}
function lab(){$("#pads").classList.toggle("snd",mode=="V");document.querySelectorAll(".pd").forEach((b,i)=>{
 b.lastChild.textContent=mode=="T"?VN(i):mode=="M"?VN(i)+(muted[i]?" stumm":""):mode=="O"?VN(i)+(solo[i]?" solo":""):mode=="L"?"Länge "+(i+1+pgi*16):mode=="C"?nName(kbNote(i)):mode=="K"?(NOTE(VO[P])?nName(kbNote(i)):VO[P]==408?"Chop "+(i+1):VN(P)):mode=="V"?(OT[i+bank*16]?OT[i+bank*16].n:""):mode=="W"?(PR[i+pgi*16]?PR[i+pgi*16].n:"Init"):"Step "+(i+1+pgi*16)+(mode=="E"&&LKEYS.some(k=>SL[P][k]&&SL[P][k][i+pgi*16]!=null)?" *":"");
 b.firstChild.classList.toggle("o",(mode=="T"||mode=="M")?G[i].some(v=>v>=0)&&aud(i):mode=="O"?!!solo[i]:mode=="L"?i+pgi*16<LEN:mode=="V"?i+bank*16==VO[P]:mode=="W"?i+pgi*16==curIdx:(mode=="K"||mode=="C")?false:G[P][i+pgi*16]>=0);
 b.classList.toggle("sel",(mode=="T"&&i==P)||(mode=="E"&&i+pgi*16==es)||(mode=="W"&&queued==i+pgi*16)||(mode=="L"&&i+pgi*16==LEN-1));b.classList.toggle("m",((mode=="T"||mode=="M")&&!!muted[i])||((mode=="S"||mode=="E"||mode=="J")&&i+pgi*16>=LEN))})}
function mark(){document.querySelectorAll("[data-a]").forEach(b=>{const a=b.dataset.a;b.classList.toggle("on",a==mode||(a=="S"&&mode=="E")||(a=="ch"&&chord)||(a=="io"&&!!PP[P].io)||(a=="sd"&&!!PP[P].sd)||(a=="am"&&!!PP[P].am)||(a=="mt"&&mtOn)||(a=="mu"&&!!PP[P].mu))});
 $("#rc").classList.toggle("on",rec);$("#pl").classList.toggle("on",playing);$("#hold").classList.toggle("on",hold);document.querySelector('[data-a="S"]').textContent=mode=="E"?"Step Edit":"Sequencer";$("#bk").textContent="Seite "+(bank+1);document.querySelectorAll("[data-p]").forEach(b=>b.classList.toggle("on",+b.dataset.p==pgi));$("#r_ty").classList.toggle("act",mode=="V");$("#fxb").textContent=FXN[fxT];$("#btb").textContent="Beat "+BEATS[BI][0];$("#scb").textContent="Skala "+SCALES[scl][0];$("#kyb").textContent="Key "+NN[kk];document.querySelector('[data-a="L"]').textContent="Länge "+LEN;document.querySelector('[data-a="it"]').textContent=["Drive","Crush","Fold"][PP[P].it|0];
 document.querySelectorAll("[data-k]").forEach(b=>b.classList.toggle("on",KN[b.dataset.k]==kitName));
 document.querySelectorAll("[data-f]").forEach(b=>b.classList.toggle("on",PP[P].ft==b.dataset.f))}
function ui(){lab();disp();mark();leds()}

/* Bedienung */
function hit(n){init();ac.resume();const t=ac.currentTime,r=rec&&playing&&cur>=0,ns=n+pgi*16;
 if(mode=="T"){setP(n);if(aud(n))voice(n,VO[n]==408?sel:0,t);if(r)G[n][cur]=VO[n]==408?sel:0}
 else if(mode=="K"){if(NOTE(VO[P])){const b=kbNote(n);(chord?CHORDS[ct][1]:[0]).forEach(c=>voice(P,b+c,t));if(r)G[P][cur]=b}
  else if(VO[P]==408){sel=n;voice(P,n,t);draw();if(r)G[P][cur]=n}else{voice(P,0,t);if(r)G[P][cur]=0}}
 else if(mode=="S"){const v=G[P][ns];if(NOTE(VO[P])){const L=[-1,0,3,5,7,10,12];G[P][ns]=L[(L.indexOf(v)+1)%L.length]}else if(VO[P]==408)G[P][ns]=v==sel?-1:sel;else G[P][ns]=v<0?0:-1}
 else if(mode=="V"){clearTimeout(vt);vt=setTimeout(vClose,3500);if(OT[n+bank*16]){const x=n+bank*16;VO[P]=x;voice(P,x==408?sel:0,t);msg="Sound "+OT[x].n;pa(P);sync();libUI()}}
 else if(mode=="M"){muted[n]=!muted[n]}
 else if(mode=="O"){solo[n]=!solo[n]}
 else if(mode=="L"){LEN=ns+1;msg="Länge "+LEN}
 else if(mode=="E"){es=ns;voice(P,G[P][ns]>=0?G[P][ns]:(VO[P]==408?sel:0),t,ns)}
 else if(mode=="J"){step=ns;cur=ns;q=[]}
 else if(mode=="C"){if(NOTE(VO[P]))[0,2,4].forEach(d=>voice(P,kbNote(n+d),t));else voice(P,VO[P]==408?n:0,t)}
 else if(mode=="W"&&PR[ns]){const ix=ns;if(playing){queued=ix;msg="Next "+PR[ix].n}else loadIdx(ix)}
 ui()}
function vOpen(){if(mode!="V")pm=mode=="E"?"S":mode;mode="V";bank=VO[P]>>4;clearTimeout(vt);vt=setTimeout(vClose,3500);ui()}
function vClose(){if(mode=="V"){mode=pm;ui()}}
const A={pp:()=>setP(P-1),nx:()=>setP(P+1),er:()=>{if(mode=="E"){for(const k in SL[P])SL[P][k][es]=null}else{G[P].fill(-1);MS[P]={}}},ch:()=>{if(!chord)chord=true;else{ct++;if(ct>=CHORDS.length){ct=0;chord=false}}},C:()=>{mode="C"},O:()=>{mode="O"},L:()=>{mode="L"},bt:()=>{BI=(BI+1)%BEATS.length;msg="Beat "+BEATS[BI][0]},ga:()=>{GA=(GA+1)%GAN.length;msg="Gate "+GAN[GA];if(!GA&&ga){ga.gain.cancelScheduledValues(0);ga.gain.setValueAtTime(1,ac?ac.currentTime:0)}},fx:()=>{fxT=(fxT+1)%FXN.length;msg="MFX "+FXN[fxT];ap()},sc:()=>{scl=(scl+1)%SCALES.length;msg="Skala "+SCALES[scl][0]},ky:()=>{kk=(kk+1)%12;msg="Key "+NN[kk]},cp:()=>{clip=JSON.stringify({g:G[P],pp:PP[P],vo:VO[P],ms:MS[P],sl:SL[P]});msg="Part kopiert"},ps:()=>{if(!clip){msg="Nichts kopiert";return}const c=JSON.parse(clip);G[P]=c.g;Object.assign(PP[P],c.pp);VO[P]=c.vo;MS[P]=c.ms;SL[P]=c.sl;pa(P);msg="Part eingefügt"},rn:()=>rnd(),wr:()=>wr(),rs:()=>rst(),mt:()=>{mtOn=!mtOn;if(!mtOn)leds()},it:()=>{PP[P].it=((PP[P].it|0)+1)%3;pa(P)},mu:()=>{PP[P].mu=PP[P].mu?0:1},T:()=>mode="T",io:()=>{PP[P].io=PP[P].io?0:1;pa(P)},sd:()=>{PP[P].sd=PP[P].sd?0:1;pa(P)},am:()=>{PP[P].am=PP[P].am?0:1},sm:()=>{const e=cb();if(!e){msg="Erst Datei laden";return}PB[P]=LS;VO[P]=408;pa(P);msg=e.n.slice(0,12)+" > P"+(P+1);mode="K";libUI()},M:()=>mode="M",S:()=>{mode=mode=="S"?"E":"S"},K:()=>mode="K",J:()=>mode="J",W:()=>{mode="W";bank=Math.min(bank,Math.ceil(PR.length/16)-1)},
 pv:()=>loadIdx((curIdx+PR.length-1)%PR.length),nv:()=>loadIdx((curIdx+1)%PR.length),bk:()=>{const n=Math.ceil((mode=="V"?OT.length:PR.length)/16);bank=(bank+1)%n;if(mode!="V")mode="W"},o1:()=>{oct=Math.min(2,oct+1);msg="Oktave "+oct},o0:()=>{oct=Math.max(-2,oct-1);msg="Oktave "+oct}};
document.addEventListener("click",e=>{const l=e.target.closest("[data-l]");if(l){selLib(+l.dataset.l);return}const pgb=e.target.closest("[data-p]");if(pgb){pgi=+pgb.dataset.p;ui();return}const rs=e.target.closest("[data-rs]");if(rs){recToLib(+rs.dataset.rs);return}const b=e.target.closest("[data-a],[data-k],[data-f]");if(!b)return;
 if(b.dataset.a=="bk"&&mode=="V"){clearTimeout(vt);vt=setTimeout(vClose,3500)}else clearTimeout(vt);
 if(b.dataset.a){A[b.dataset.a]();sync()}else if(b.dataset.k)setKit(KN[b.dataset.k]);else{PP[P].ft=+b.dataset.f;PP[P].fc=[100,0,50][b.dataset.f];pa(P);sync()}ui()});
$("#pl").onclick=()=>playing?stop():start();
$("#st").onclick=()=>{stop();step=0;cur=-1;ui()};
$("#rc").onclick=()=>{rec=!rec;ui()};
$("#hold").onclick=()=>{hold=!hold;if(!hold&&!xdown)rollOff();ui()};
$("#tap").onclick=()=>{const n=performance.now();taps=taps.filter(t=>n-t<2000);taps.push(n);if(taps.length>1)chg("bpm",60000/((n-taps[0])/(taps.length-1)))};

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
const GR=[["Oscillator",["ty","Oscillator",0,OT.length-1,1],[["pt","Pitch",-24,24,0],["gl","Glide",0,200,0],["tn","Edit",0,200,0]],"o"],["Filter",["fc","Cutoff",0,100,0],[["rs","Reso",.5,25,0],["eg","EG Int",0,200,0]],"f"],["Modulation",["lw","LFO Wave",0,3,1],[["md","Depth",0,200,0],["ms","Speed",0,100,0]]],["Amp",["lv","Level",0,150,0],[["pn","Pan",-100,100,0],["at","Attack",0,200,0],["dc","Decay",10,400,0]]],["Insert Fx",["ie","Drive",0,200,0],[["ig","Edit",0,200,0]],"i"]];
$("#top").innerHTML=[["vol","Volume",0,150,0],["bpm","Tempo",40,260,.1],["sw","Swing",0,75,0]].map(d=>kn(d)).join("");
$("#mid").innerHTML=kn(["main","Pattern",0,PR.length-1,1],1)+`<div class="kr"><button class="bt" data-a="pv">&lt;</button><button class="bt" data-a="nv">&gt;</button></div><div class="kr"><button class="bt" data-a="o1">Oktave +</button><button class="bt" data-a="o0">Oktave –</button></div><button class="bt" data-a="bk" id="bk">Bank A</button>`;
$("#grps").innerHTML=GR.map(([n,b,s,f])=>`<div class="g"><h3>${n}</h3>${kn(b,1)}<div class="kr">${s.map(d=>kn(d)).join("")}</div>${f=="i"?`<div class="kr w"><button class="bt" data-a="io">IFX On</button><button class="bt" data-a="it">Drive</button><button class="bt" data-a="sd">MFX Send</button><button class="bt" data-a="am">Amp EG</button></div>`:""}${f=="f"?`<div class="cap">Filter-Typ</div><div class="kr">${["LPF","HPF","BPF"].map((x,i)=>`<button class="bt" data-f="${i}">${x}</button>`).join("")}</div>`:""}</div>`).join("");
$("#so").innerHTML=kn(["smp","Song-Vol",0,150,0])+kn(["off","Start",0,100,0]);
$("#fxs").innerHTML=`<div class="fg"><h3>Master FX</h3><div class="kr"><button class="bt" data-a="fx" id="fxb">Delay</button>${kn(["fa","Time",0,100,0])}${kn(["fb","Depth",0,100,0])}${kn(["fl","Level",0,100,0])}</div></div><div class="fg"><h3>Pattern</h3><div class="kr"><button class="bt" data-a="bt" id="btb">Beat</button><button class="bt" data-a="L">Länge</button><button class="bt" data-a="mt">Meter</button></div></div><div class="fg"><h3>Keyboard</h3><div class="kr"><button class="bt" data-a="sc" id="scb">Skala</button><button class="bt" data-a="ky" id="kyb">Key</button></div></div><div class="fg"><h3>Speicher</h3><div class="kr"><button class="bt" data-a="wr">Write</button></div></div>`;
$("#modes").innerHTML=[["&lt; Part","pp"],["Part &gt;","nx"],["Part Mute","M"],["Part Erase","er"],["Trigger","T"],["Sequencer","S"],["Keyboard","K"],["Chord","C"],["Step Jump","J"],["Pattern Set","W"]].map(([l,a])=>`<button class="bt" data-a="${a}">${l}</button>`).join("");
$("#pg").innerHTML=[0,1,2,3].map(n=>`<button class="bt" data-p="${n}">${n+1}</button>`).join("");
$("#pads").innerHTML=Array.from({length:16},(_,i)=>`<button class="pd" data-n="${i}"><b class="l"></b><span></span></button>`).join("");
$("#pads").onpointerdown=e=>{const b=e.target.closest(".pd");if(b)hit(+b.dataset.n)};
Object.keys(R).forEach(k=>{const[mn,mx]=R[k],e=$("#r_"+k),T=(k=="ty"||k=="main")?360:220;
 e.onpointerdown=ev=>{e.setPointerCapture(ev.pointerId);if(k=="ty")vOpen();const y=ev.clientY,v0=val(k);e.onpointermove=m=>chg(k,v0+(y-m.clientY)/(T*sc)*(mx-mn));e.onpointerup=e.onpointercancel=()=>{e.onpointermove=null}}});

/* Sampler */
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function libUI(){$("#lib").innerHTML=LIB.length?LIB.map((e,i)=>{const ps=PB.map((p,j)=>p===i&&VO[j]==408?j+1:0).filter(Boolean);return `<button class="bt chip${i==LS?" on":""}" data-l="${i}" title="${esc(e.n)}">${i+1} ${esc(e.n)}${ps.length?" > P"+ps.join(","):""}</button>`}).join(""):""}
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
$("#ex").onclick=()=>{if(RC||XP)return;init();ac.resume();const bars=Math.max(1,Math.min(64,+$("#bars").value||4));stop();step=0;cur=-1;recStart(true);start();XP={end:next+bars*LEN*STD(),s:0,fin:0};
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
try{Object.assign(mem,JSON.parse(localStorage.getItem("e3mem")||"{}"))}catch(e){}
$("#gly").innerHTML="<i></i>".repeat(16);xset(0,0);loadIdx(0);fit();draw();fnTxt();sUI();raf();
