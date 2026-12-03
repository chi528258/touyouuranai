(() => {
"use strict";
const STEMS=["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"];
const BRANCHES=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
const STEM_ELEMENT=["木","木","火","火","土","土","金","金","水","水"];
const BRANCH_ELEMENT=["水","土","木","木","土","火","火","土","金","金","土","水"];
const YIN_YANG=["陽","陰","陽","陰","陽","陰","陽","陰","陽","陰"];
const HIDDEN=[
 [{s:9,from:1}], // 子 癸
 [{s:9,from:1,to:9},{s:7,from:10,to:12},{s:5,from:13}], // 丑
 [{s:4,from:1,to:7},{s:2,from:8,to:14},{s:0,from:15}], // 寅
 [{s:1,from:1}], // 卯
 [{s:1,from:1,to:9},{s:9,from:10,to:12},{s:4,from:13}], // 辰
 [{s:4,from:1,to:5},{s:6,from:6,to:14},{s:2,from:15}], // 巳
 [{s:5,from:1,to:19},{s:3,from:20}], // 午
 [{s:3,from:1,to:9},{s:1,from:10,to:12},{s:5,from:13}], // 未
 [{s:4,from:1,to:10},{s:8,from:11,to:13},{s:6,from:14}], // 申
 [{s:7,from:1}], // 酉
 [{s:7,from:1,to:9},{s:3,from:10,to:12},{s:4,from:13}], // 戌
 [{s:0,from:1,to:12},{s:8,from:13}] // 亥
];
const STAR_NAMES=["貫索星","石門星","鳳閣星","調舒星","禄存星","司禄星","車騎星","牽牛星","龍高星","玉堂星"];
const PERSONALITY={
  "貫索星": "中央に貫索星がある場合\n強い意志と忍耐力が魅力のマイペース型。あなたの性格は、正直で一本気、頑固で意志が強い努力家です。あくまでもマイペース人間ですから、他人の命令に従うことを嫌います。それが親であっても、会社の上司であっても素直に従う人ではありません。しかし、攻撃や反発はしません。ただ「ハイハイ」とうなずくだけで、自分の思い通りに進めていくタイプです。",
  "石門星": "中央に石門星がある場合\n人付き合いのよさがトラブルを招きやすいです。あなたは誰とでも仲よくしようとします。たとえ嫌いな人がいても、嫌な顔をしないで付き合うことができるのがこの星の特徴です。仲がよくて、まわりとは対等に付き合います。",
  "鳳閣星": "中央に鳳閣星がある場合\n柔軟で大らかですが、粘り強さに欠ける自然児。\nこの星の本質は、自然体で、中庸を保つ冷静な心です。物事を判断する場合でも、どちらかに偏ったり、情に流されたりすることはありません。あくまでも公平な判断、評価をする人です。嫌いだから冷たく扱うとか、身内だから手加減するというようなことはしません。",
  "調舒星": "中央に調舒星がある場合\n鋭い感性と強烈な個性を持つ、涙もろい人情家。\n強烈な個性を持っているあなたは、平凡な生き方はできません。個性が強いということは、考え方も人間関係も偏ったものになり、感情の起伏が激しくなります。たとえば人を好きになると、その人しか見えなくなります。",
  "禄存星": "ボランティア・スピリットにあふれる世話好きタイプと言ってよいでしょう。身内と他人を区別することなく、すべての人に平等に愛を注ぐことができる人です。その根底にあるものは、周囲の者すべてを惹きつけたい、自分の存在を認めてほしい、みんなに好かれたい、愛されたいと願う気持ちが強いためです。異性に対して親切で優しくなる傾向があります。",
  "司禄星": "中央に司禄星がある場合\n家庭的だが用心深い倹約家。その日その日を堅実に積み重ねていくタイプ。広大なロマンを抱くのではなく、今日一日を精一杯生きることがモットー。安定志向を基本に無理をせず、怠けずコツコツと努力する人です。この星の本質は、蓄積と準備ですから、仕事、才能、信用、人間関係すべてにおいてよさが出てくるのに時間がかかります。",
  "車騎星": "中央に車騎星がある場合\n一本気で逆境に強い行動派。考えるより行動を起こすほうが先といった、行き当たりばったりの人生です。しかも危険な方向、または割の合わない方向に動くという本能があります。この星には、誰もが嫌がる仕事をするという一種犠牲的な要素が含まれています。たとえ自分にとって無駄であっても、誰かが助かるのであればという正義感みたいなものが働くからです。",
  "牽牛星": "常識や世間体を第一に考える人ですから、ハメを外すようなことはめったにありません。きちんとした生き方を実践する優等生タイプと言ってもよいでしょう。エリート意識が強く、感情をコントロールする自制心と柔軟性を持っています。そのことからこの星を「官僚星」と言い、人気、地位などに縁が深いと言われます。",
  "龍高星": "中央に龍高星がある場合\n自由な発想と旺盛なチャレンジ精神の持ち主。\nあなたは自由な旅人。誰にも束縛されず、どんな形式や制約にも、常識や体制の枠にもはまらず、いつも夢やロマンを抱いて黙々と自分の道を進む人です。",
  "玉堂星": "中央に玉堂星がある場合\n他人と身内を区別する時があります。\nかけ離れた環境で育った人とは馴染まない人です。自分の育った環境の壁を越えられるかどうかが試練になる。\n本質は習得本能です。学問の世界で一つのことを継続して研究できる場があれば満足する人です。研究探究の星です。"
};
const ANIMAL_IMAGES={
"貫索星":"tiger.png","石門星":"deer.png","鳳閣星":"phoenix.png","調舒星":"fox.png","禄存星":"bear.png",
"司禄星":"rabbit.png","車騎星":"horse.png","牽牛星":"crane.png","龍高星":"dragon.png","玉堂星":"owl.png"
};
// Meeus-style apparent solar longitude, adequate for day-based seasonal-boundary selection.
function sunLongitude(jd){
 const T=(jd-2451545.0)/36525;
 const L0=(280.46646+T*(36000.76983+T*0.0003032))%360;
 const M=(357.52911+T*(35999.05029-0.0001537*T))%360;
 const Mr=M*Math.PI/180;
 const C=(1.914602-T*(0.004817+0.000014*T))*Math.sin(Mr)+(0.019993-0.000101*T)*Math.sin(2*Mr)+0.000289*Math.sin(3*Mr);
 const omega=(125.04-1934.136*T)*Math.PI/180;
 let lon=L0+C-0.00569-0.00478*Math.sin(omega);
 return (lon%360+360)%360;
}
function jdFromDateUTC(y,m,d){return Date.UTC(y,m-1,d)/86400000+2440587.5;}
function solarTermJstDate(y,target){
 const start=jdFromDateUTC(y,1,1), end=jdFromDateUTC(y+1,1,1);
 let prevJ=start, prevL=sunLongitude(start), prevU=prevL;
 for(let j=start+0.25;j<=end+0.1;j+=0.25){
   const raw=sunLongitude(j); let u=raw;
   while(u<prevU-180)u+=360;
   while(u>prevU+180)u-=360;
   const t=target; let tt=t;
   while(tt<prevU)tt+=360;
   if(prevU<=tt && u>=tt){
     let lo=prevJ,hi=j;
     for(let k=0;k<35;k++){
       const mid=(lo+hi)/2, ml=sunLongitude(mid);
       let mu=ml; while(mu<prevU-180)mu+=360; while(mu>prevU+180)mu-=360;
       if(mu<tt)lo=mid;else hi=mid;
     }
     const jd=(lo+hi)/2;
     const utcMs=(jd-2440587.5)*86400000;
     const jst=new Date(utcMs+9*3600000);
     return new Date(Date.UTC(jst.getUTCFullYear(),jst.getUTCMonth(),jst.getUTCDate()));
   }
   prevJ=j;prevU=u;
 }
 throw new Error("節入り日の計算に失敗しました");
}
const JIEQI_TARGETS=[315,345,15,45,75,105,135,165,195,225,255,285];
const JIEQI_BRANCH=[2,3,4,5,6,7,8,9,10,11,0,1];
function getTerms(y){
 return JIEQI_TARGETS.map((t,i)=>{
   return {date:solarTermJstDate(y,t),branch:JIEQI_BRANCH[i]};
 }).sort((a,b)=>a.date-b.date);
}
function dateOnly(y,m,d){return new Date(Date.UTC(y,m-1,d));}
function diffDays(a,b){return Math.floor((a.getTime()-b.getTime())/86400000);}
function latestTerm(y,m,d){
 let terms=[];
 for(let yy=y-1;yy<=y+1;yy++)terms=terms.concat(getTerms(yy));
 const birth=dateOnly(y,m,d);
 return terms.filter(t=>t.date<=birth).sort((a,b)=>b.date-a.date)[0];
}
function sexagenaryIndexForDate(y,m,d){const base=dateOnly(1900,1,1);return ((diffDays(dateOnly(y,m,d),base)+10)%60+60)%60;}
function ganzhi(index){return {stem:index%10,branch:index%12,idx:index};}
function yearPillar(y,m,d){
 const birth=dateOnly(y,m,d), lichun=solarTermJstDate(y,315);
 const useYear=birth<lichun?y-1:y;
 const idx=((useYear-4)%60+60)%60;
 return ganzhi(idx);
}
function monthPillar(y,m,d,yearP){
 const term=latestTerm(y,m,d), b=term.branch;
 const yearStem=yearP.stem;
 const firstByYearStem=[2,4,6,8,0][yearStem%5];
 const monthOffset=(b-2+12)%12;
 const stem=(firstByYearStem+monthOffset)%10;
 let idx=0; while(idx<60 && (idx%10!==stem || idx%12!==b))idx++;
 return ganzhi(idx);
}
function hiddenStem(branch,daysFromTerm){
 const dayNo=daysFromTerm+1;
 const row=HIDDEN[branch];
 let item=row.find(x=>dayNo>=x.from && (x.to===undefined || dayNo<=x.to));
 if(!item)item=row[row.length-1];
 return item.s;
}
function elementRelation(dayStem,otherStem){
 const a=STEM_ELEMENT[dayStem], b=STEM_ELEMENT[otherStem];
 const generates={木:"火",火:"土",土:"金",金:"水",水:"木"};
 const controls={木:"土",土:"水",水:"火",火:"金",金:"木"};
 const samePol=YIN_YANG[dayStem]===YIN_YANG[otherStem];
 if(a===b)return samePol?0:1;
 if(generates[a]===b)return samePol?2:3;
 if(controls[a]===b)return samePol?4:5;
 if(controls[b]===a)return samePol?6:7;
 if(generates[b]===a)return samePol?8:9;
}
const PHASES=["長生","沐浴","冠帯","建禄","帝旺","衰","病","死","墓","絶","胎","養"];
const PHASE_START={
 0:11,1:6,2:2,3:9,4:2,5:9,6:5,7:0,8:8,9:3
};
const PHASE_FORWARD={0:true,1:false,2:true,3:false,4:true,5:false,6:true,7:false,8:true,9:false};
function twelvePhase(dayStem,branch){
 let start=PHASE_START[dayStem],forward=PHASE_FORWARD[dayStem];
 let step=forward?(branch-start+12)%12:(start-branch+12)%12;
 return PHASES[step];
}
function calculate(y,m,d){
 const birth=dateOnly(y,m,d), yp=yearPillar(y,m,d), mp=monthPillar(y,m,d,yp);
 const di=sexagenaryIndexForDate(y,m,d), dp=ganzhi(di);
 const term=latestTerm(y,m,d), elapsed=diffDays(birth,term.date);
 const pillars=[
  {label:"年柱",p:yp,hidden:hiddenStem(yp.branch,elapsed)},
  {label:"月柱",p:mp,hidden:hiddenStem(mp.branch,elapsed)},
  {label:"日柱",p:dp,hidden:hiddenStem(dp.branch,elapsed)}
 ];
 const day=dp.stem;
 const stars={
  head:elementRelation(day,yp.stem),
  belly:elementRelation(day,mp.stem),
  chest:elementRelation(day,pillars[1].hidden),
  rightHand:elementRelation(day,pillars[2].hidden),
  leftHand:elementRelation(day,pillars[0].hidden)
 };
 const phases={
  shoulder:twelvePhase(day,yp.branch),
  leftFoot:twelvePhase(day,mp.branch),
  rightFoot:twelvePhase(day,dp.branch)
 };
 const yin=0, counts={陽:0,陰:0}, elements={木:0,火:0,土:0,金:0,水:0};
 pillars.forEach(x=>{
  counts[YIN_YANG[x.p.stem]]++; counts[YIN_YANG[x.hidden]]++;
  counts[["陽","陰"][x.p.branch%2===0?0:1]]++;
  elements[STEM_ELEMENT[x.p.stem]]++;elements[BRANCH_ELEMENT[x.p.branch]]++;elements[STEM_ELEMENT[x.hidden]]++;
 });
 const center=stars.chest;
 return {pillars,stars,phases,center,counts,elements,elapsed,term};
}
const $=id=>document.getElementById(id);
function render(result,y,m,d){
 $("resultDate").textContent=`${y}年${m}月${d}日`;
 $("pillars").innerHTML=result.pillars.map(x=>`
  <div class="pillar">
   <div class="pillar-label">${x.label}</div>
   <div class="pillar-ganzhi">${STEMS[x.p.stem]}${BRANCHES[x.p.branch]}</div>
   <div class="pillar-parts">天干：<b>${STEMS[x.p.stem]}</b><br>地支：<b>${BRANCHES[x.p.branch]}</b><br>蔵干：<b>${STEMS[x.hidden]}</b></div>
  </div>`).join("");
 const cells=[
  {pos:"初年期｜左肩",star:result.phases.shoulder,kind:"minor"},
  {pos:"頭",star:STAR_NAMES[result.stars.head],kind:"major"},
  {pos:"左手",star:STAR_NAMES[result.stars.leftHand],kind:"major"},
  {pos:"右手",star:STAR_NAMES[result.stars.rightHand],kind:"major"},
  {pos:"中心星｜胸",star:STAR_NAMES[result.center],kind:"major"},
  {pos:"晩年期｜右足",star:result.phases.rightFoot,kind:"minor"},
  {pos:"中年期｜左足",star:result.phases.leftFoot,kind:"minor"},
  {pos:"腹",star:STAR_NAMES[result.stars.belly],kind:"major"},
  {pos:"",star:"",kind:"blank"}
 ];
 $("humanChart").innerHTML=cells.map(c=>c.kind==="blank"?'<div class="cell blank" aria-hidden="true"></div>':`
  <div class="cell"><div class="cell-position">${c.pos}</div><div class="cell-star">${c.star}</div><div class="cell-kind">${c.kind==="major"?"十大主星":"十二大従星"}</div></div>`).join("");
 $("yinYang").innerHTML=["陽","陰"].map(k=>`<div class="count-card"><div class="count-label">${k}</div><div class="count-value">${result.counts[k]}個</div></div>`).join("");
 const eNames=["木","火","土","金","水"], eDesc=["木性","火性","土性","金性","水性"];
 $("fiveElements").innerHTML=eNames.map((k,i)=>`<div class="element-card"><div class="element-symbol">${k}</div><div class="element-name">${eDesc[i]}</div><div class="element-count">${result.elements[k]}個</div></div>`).join("");
 const centerName=STAR_NAMES[result.center];
 $("centerStarName").textContent=centerName;
 $("centerStarText").textContent=PERSONALITY[centerName]||"この中心星の性格文は登録されていません。";
 const animal=$("centerStarAnimal");
 animal.src="images/"+ANIMAL_IMAGES[centerName];
 animal.alt=centerName+"の動物イラスト";
 $("results").hidden=false;
}
function run(){
 const val=$("birth").value; $("error").textContent="";
 if(!val){$("error").textContent="生年月日を入力してください。";return;}
 const [y,m,d]=val.split("-").map(Number);
 if(y<1900||y>2100){$("error").textContent="鑑定できるのは1900年〜2100年です。";return;}
 try{const r=calculate(y,m,d);render(r,y,m,d);$("results").scrollIntoView({behavior:"smooth",block:"start"});}
 catch(e){console.error(e);$("error").textContent="計算中にエラーが発生しました。日付を確認して、もう一度お試しください。";}
}
$("calcBtn").addEventListener("click",run);
$("birth").addEventListener("keydown",e=>{if(e.key==="Enter")run();});
$("printBtn").addEventListener("click",()=>{
 document.body.classList.add("print-personality-only");
 window.print();
});
window.addEventListener("afterprint",()=>document.body.classList.remove("print-personality-only"));
// Initial example calculation
run();
})();
