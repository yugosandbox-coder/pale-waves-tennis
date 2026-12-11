/* PALE WAVES TENNIS — コレクション（将来構想の8つを軽く入れたもの、2026-12-10・中身は暫定）
   ずかん（装備図鑑）・使った回数（熟練度）・タイトル（称号）・チャレンジ（実績）・おきにいり・カラー・トロフィー。（勝利演出は 2026-12-11 ユーザー指示で削除）
   ・試合中は何もしない（毎フレームの処理なし）。試合が終わったとき（PW.reward）に1回だけ記録する。
   ・通信には何も足さない（オンラインの送る量は変わらない）。保存はこの端末だけ（localStorage "pwMetaV1"）。
   ・ゲームの数値（能力・ルール）には影響しない。見た目と記録だけ。
   ・文字はゲームの漢字フォント（PWKanji）にある字と かな だけで書く。 */
(()=>{'use strict';
const KEY='pwMetaV1',D=window.PW_DATA,$=id=>document.getElementById(id);
const blank=()=>({v:3,n:0,w:0,on:0,onw:0,sh:0,pts:0,streak:0,best:0,sa:0,va:0,ga:0,px:[0,0,0,0,0],cw:{},use:{c:{},r:{}},fav:{c:[],r:[]},ach:{},tt:[],art:'r',pose:0,ua:[0]});
let M=blank(),MIG=0;try{const t=JSON.parse(localStorage.getItem(KEY));if(t&&(t.v===1||t.v===2||t.v===3)){M={...blank(),...t,px:Array.isArray(t.px)?t.px.slice(0,5).concat([0,0,0,0,0]).slice(0,5):[0,0,0,0,0],cw:{...(t.cw||{})},use:{c:{},r:{},...(t.use||{})},fav:{c:[],r:[],...(t.fav||{})},ach:{...(t.ach||{})},tt:Array.isArray(t.tt)?t.tt.slice(0,3):[]};
 /* 第3版（2026-12-11）：段を5段にそろえ、タイトルの名前を変えたので、クリアの記録は今の数から付け直す（そのときはコインなし） */
 if(t.v!==3){MIG=1;M.v=3;M.ach={};M.tt=[];delete M.title;for(const k of['dw','tbw','pf','dv'])delete M[k]}}}catch{}
const save=()=>{try{M.ua=ARTS.map((_,i)=>i).filter(artOK);localStorage.setItem(KEY,JSON.stringify(M))}catch{}}/* ua：開いたタイトル画面の絵（index.html がタイトル画面で使う） */;
const owned=()=>{try{const s=JSON.parse(localStorage.getItem('pwEquipmentV1'))||{};return{c:s.c||['コモン'],r:s.r||['ラケット']}}catch{return{c:['コモン'],r:['ラケット']}}};
const icon=(n,k)=>(window.__pwIcon||(p=>p))(`equipment-icons/${k}/${encodeURIComponent(n)}.png`);
/* 使った回数 → 星0〜5（暫定：1・3・7・15・30試合） */
const STEP=[1,3,7,15,30],stars=n=>STEP.filter(x=>(n|0)>=x).length;
const star=(on)=>`<svg viewBox="0 0 10 10" class="pmS${on?' on':''}"><path d="M5 .6 6.3 3.6 9.5 3.8 7 5.9 7.9 9.2 5 7.4 2.1 9.2 3 5.9.5 3.8 3.7 3.6Z"/></svg>`;
const heart=(on)=>`<svg viewBox="0 0 10 10" class="pmH${on?' on':''}"><path d="M5 9 1.2 5.2A2.3 2.3 0 0 1 5 2.4a2.3 2.3 0 0 1 3.8 2.8Z"/></svg>`;
/* チャレンジ（実績）。2026-12-10 ユーザー指示で種類を作り直し。数は暫定。
   1つの種類に段階（1・10・50…）があり、段階をこえるたびにクリア。クリアするとタイトル（称号）が手に入る。 */
const all=k=>(k==='c'?D.costumes:D.rackets).length;
const maxUse=()=>Math.max(0,...Object.values(M.use.c),...Object.values(M.use.r));
/* ランク（2026-12-11 ユーザー指定）：アイアン・ブロンズ・シルバー・ゴールド・プラチナ。タイトルの名前の前には付けず、字の色と前のバッジの色で分ける。色は色見本から（暫定） */
const RANK=[['アイアン','#5C5C75'],['ブロンズ','#FF5F1F'],['シルバー','#F0F0F7'],['ゴールド','#FFB300'],['プラチナ','#B0F7FF']];
const COIN=2/*段をクリアするたびのコイン（2026-12-11 ユーザー指定）*/;
const AX=['操作技術','攻撃能力','守備能力','試合関与','戦術理解'];
/* セット：コスチュームの順に、合うラケットと組にする。ラケットを持てないコスチューム（ガンタンク）は それ1つで そろう（2026-12-10 ユーザー指示） */
const SETS=()=>D.costumes.map(c=>c.canEquipRacket===false?[c.name,null]:[c.name,(D.rackets.find(r=>r.matchingCostume===c.name)||{}).name]).filter(([c,r])=>r!==undefined);
/* コスチュームで勝つ のタイトル（2026-12-11 ユーザー指定） */
const GACHI={'雷獣の鎧':'ガチの雷獣','イヌワシのアーマー':'ガチのイヌワシ','キツネの毛皮':'ガチのキツネ'};
/* [番号, 分類, 名前, 説明(目標), タイトル, 今の数, 段階]。段の数は 2026-12-11 ユーザーの調整（2回目）を反映。2026-12-11 ユーザーの組み替えを反映（名前のない ダブルスの勝ち・タイブレークの勝ち・パーフェクト・ダイブ は削除）。段は5段（1段のものはプラチナだけ）。数は暫定 */
const SER=()=>[
 ['n','試合','試合の数',g=>`試合を ${g}回 する`,'試合数',()=>M.n,[10,25,50,100,300]],
 ['w','試合','勝った数',g=>`試合に ${g}回 勝つ`,'勝利数',()=>M.w,[1,10,30,100,300]],
 ['on','試合','オンラインの試合',g=>`オンラインで ${g}回 試合をする`,'ONLINEプレイヤー',()=>M.on,[1,10,50,100,300]],
 ['onw','試合','オンラインの勝ち',g=>`オンラインで ${g}回 勝つ`,'プロランカー',()=>M.onw,[5,10,20,50,150]],
 ['off','試合','オフラインの試合',g=>`CPU と ${g}回 試合をする`,'ローカルプレイヤー',()=>Math.max(0,M.n-M.on),[1,10,50,100,300]],
 ['offw','試合','オフラインの勝ち',g=>`CPU に ${g}回 勝つ`,'うちべんけい',()=>Math.max(0,M.w-M.onw),[5,10,30,100,300]],
 ['best','試合','連勝',g=>`${g}回 続けて 勝つ`,'バランスブレイカー',()=>M.best,[2,3,5,7,10]],
 ['sa','エース','サービスエース',g=>`サービスエースを ${g}本 とる`,'スーパーサーバー',()=>M.sa,[5,10,50,100,300]],
 ['va','エース','ボレー・スマッシュエース',g=>`ボレーか スマッシュで エースを ${g}本 とる`,'ネットプレイヤー',()=>M.va,[5,10,50,100,300]],
 ['ga','エース','ショットエース',g=>`ストロークで エースを ${g}本 とる`,'ストローカー',()=>M.ga,[5,10,50,100,300]],
 ...AX.map((a,i)=>['p'+i,'評価',a+'の合計',g=>`試合後の評価の「${a}」を 合わせて ${g}点`,a,()=>Math.round(M.px[i]),[100,500,1000,2000,5000]]),
 ['cc','装備','コスチューム コンプリート',()=>`コスチュームを ぜんぶ（${all('c')}）あつめる`,'コスチュームマニア',()=>owned().c.length,[all('c')]],
 ['cr','装備','ラケット コンプリート',()=>`ラケットを ぜんぶ（${all('r')}）あつめる`,'ラケットマニア',()=>owned().r.length,[all('r')]],
 ['ms','装備','使いこむ',g=>`1つの装備を ${g}試合 使う`,'ギアマイスター',()=>maxUse(),[30]],
 ...SETS().map(([c,r])=>['set:'+c,'セット',r?c+' ＋ '+r:c,()=>r?`${c} と ${r} を そろえる`:`${c} を てにいれる`,c,()=>{const o=owned();return +(o.c.includes(c)&&(!r||o.r.includes(r)))},[1],r?[c,r]:[c]]),
 ...D.costumes.map(c=>['cw:'+c.name,'コスチュームで勝つ',c.name,g=>`${c.name} で ${g}回 勝つ`,GACHI[c.name]||'ガチの'+c.name,()=>M.cw[c.name]|0,[5,10,20,50,100],[c.name]]),
].map(([id,grp,name,desc,title,val,th,need])=>({id,grp,name,desc,title,val,th,need}));
let SERC=null;const series=()=>SERC||(SERC=SER());
/* 段階ごとのチャレンジ（タイトル・クリアの記録に使う） */
const ACH=[];for(const z of series())z.th.forEach((g,i)=>{const rk=5-z.th.length+i;ACH.push({id:z.id+':'+i,z,i,rk,goal:g,name:z.name+(z.th.length>1?' '+g:''),title:z.title,col:RANK[rk][1],prog:()=>[z.val(),g]})});
const byId=id=>ACH.find(a=>a.id===id);
/* バッジ（ランクの色の六角形） */
const badge=c=>`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1 14 4.5v7L8 15 2 11.5v-7Z" fill="${c}" stroke="#0D0D14" stroke-width="1.4"/><path d="M8 4.5 11 6.3v3.4L8 11.5 5 9.7V6.3Z" fill="#0D0D14" opacity=".35"/></svg>`;
const esc=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m]);
/* キャラ欄に出すタイトル（ids は自分の選択、またはほかの人から届いたもの。知らない番号は出さない） */
const titleHtml=(ids,cls)=>{const L=(Array.isArray(ids)?ids:[]).slice(0,3).map(byId).filter(Boolean);return L.length?`<div class="${cls||'pmTt'}">${L.map(a=>`<div style="color:${a.col}">${badge(a.col)}<span>${esc(a.title)}</span></div>`).join('')}</div>`:''};
/* タイトル画面の絵（2026-12-11 ユーザー指定）：写っている装備のセットをすべてそろえると開く。0 ははじめから */
const ARTS=[['テニスプレイヤー',[]],['アニマルズ',['キツネの毛皮','イヌワシのアーマー']],['重機',['ガンタンク']],['メタルズ',['パワードアーマー','スペースシャトル','ゼンマイ仕掛け','ブラウン管']],['一狩り行こうぜ',['ソリッドアーマー','雷獣の鎧']]];
const artOK=i=>ARTS[i][1].every(c=>M.ach['set:'+c+':0']);
/* 入場ポーズ（開始演出と結果画面）。評価5つ・コンプリート2つのプラチナで手に入る。関節の角度は撮影台本 tools/title-scenes/scpose.js と同じ（形は暫定） */
const POSES=[
 ['ふつう',null,null],
 ['ラケットを手の上でくるっと回す','p0',{ryAdd:.5,sL:[-1.1,0,.35],eL:[1.5,0],hL:[0,0,1.4],sR:[0,0,.2],eR:[.3,0],head:[.15,-.25,0],pL:[0,0,.12],pR:[0,0,.12]}],
 ['ラケットを相手に向ける','p1',{ryAdd:.7,sL:[-1.55,0,.05],eL:[.05,0],sR:[.3,0,.3],eR:[.6,0],pL:[-.35,0,.25],pR:[.3,0,.2],kL:.3,head:[-.1,0,0]}],
 ['ひくく かまえる','p2',{sL:[-.7,0,.35],eL:[1.1,0],sR:[-.7,0,.35],eR:[1.1,0],pL:[-.7,0,.35],pR:[-.7,0,.35],kL:1.1,kR:1.1,aL:-.4,aR:-.4,head:[-.3,0,0]}],
 ['手を大きく振る','p3',{sR:[0,0,2.5],eR:[.5,0],sL:[0,0,2.5],eL:[.5,0],head:[0,0,.2],pL:[0,0,.2],pR:[0,0,.2]}],
 ['うでを くむ','p4',{sR:[-.5,0,.05],eR:[2.1,1.3],sL:[-.5,0,.05],eL:[2.1,1.3],head:[.1,.3,0],pL:[0,0,.15],pR:[0,0,.15]}],
 ['その場でくるっと回る','cc',{ryAdd:1.2,sR:[0,0,1.45],eR:[.2,0],sL:[0,0,1.45],eL:[.2,0],pR:[-.5,0,.1],kR:1.2,pL:[0,0,.05]}],
 ['ラケットを高く上げる','cr',{sL:[-2.9,0,.15],eL:[.1,0],sR:[0,0,.25],eR:[.3,0],head:[-.35,0,0],pL:[0,0,.15],pR:[0,0,.15]}],
];
const poseOK=i=>!i||(()=>{const z=series().find(x=>x.id===POSES[i][1]);return !!z&&!!M.ach[z.id+':'+(z.th.length-1)]})();
const myPose=()=>{const i=M.pose|0;return i>0&&i<POSES.length&&poseOK(i)?i:0};
const myTitles=()=>M.tt.filter(id=>M.ach[id]&&byId(id)).slice(0,3);
const tier=z=>z.th.filter((g,i)=>M.ach[z.id+':'+i]).length;
/* 持っていない装備の名前は ずかん と同じく ？？？ にする */
const hid=z=>{if(!z.need)return false;const o=owned();return !z.need.every(n=>o.c.includes(n)||o.r.includes(n))};
/* トロフィー（銅・銀・金・白金）。数は暫定 */
const TRO=[['勝った数',()=>M.w,[1,10,30,100]],['オンラインで勝った数',()=>M.onw,[1,5,20,50]],['試合の数',()=>M.n,[5,25,75,200]],['とった点',()=>M.pts,[10,100,500,2000]]];
const TC=['#C98B5A','#C9CCD6','#FCEE0A','#B0F7FF'],TN_=['ブロンズ','シルバー','ゴールド','プラチナ'];
const cup=(c,on)=>`<svg viewBox="0 0 24 24" class="pmT${on?'':' off'}"><path fill="${on?c:'#2E2E40'}" d="M6 2h12v3h3v3a5 5 0 0 1-5 5h-.3A5 5 0 0 1 13 15.6V18h3v2H8v-2h3v-2.4A5 5 0 0 1 8.3 13H8a5 5 0 0 1-5-5V5h3Zm0 5H5v1a3 3 0 0 0 1.3 2.5Zm12 0v3.5A3 3 0 0 0 19 8V7Z"/><rect x="6" y="20" width="12" height="2" fill="${on?c:'#2E2E40'}"/></svg>`;
/* タイトルを手に入れたときの知らせ（2026-12-11 ユーザー指示）：画面の左上から出てきて、そのまま下へ流れて消える。いくつもあるときは1つずつ順番に（重ならない） */
const Q=[];let qBusy=false;
const banner=a=>{Q.push(a);if(!qBusy)nextBanner()};
function nextBanner(){const a=Q.shift();if(!a){qBusy=false;return}qBusy=true;const d=document.createElement('div');d.className='pmBan';d.style.setProperty('--rc',a.col);
 d.innerHTML=`${badge(a.col)}<div><small>タイトル GET!　<b>+${COIN} COIN</b></small><strong>${esc(a.title)}</strong><em>${hid(a.z)?'？？？':esc(a.name)}</em></div>`;
 const T=Q.length>3?1.8:Q.length>1?2.5:3.3/*待ちが多いときは少し速く*/;d.style.animationDuration=T+'s';document.body.append(d);setTimeout(()=>{d.remove();nextBanner()},T*1000)}
const toast=t=>{const d=document.createElement('div');d.className='pmToast';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),3600)};
/* silent：記録の付け直し（知らせ・コインなし） */
function check(silent){const got=[];for(const a of ACH){if(M.ach[a.id])continue;const [c,m]=a.prog();if(c>=m){M.ach[a.id]=Date.now();got.push(a)}}
 if(got.length&&!silent){try{window.PW&&PW.addCoins&&PW.addCoins(COIN*got.length)}catch{}got.forEach(banner)}return got}
/* 試合の終わり：PW.reward（オフライン・オンラインとも1試合に1回、観戦は呼ばれない）に合わせて記録 */
function matchEnd(win){try{const T=window.__TN,s=T&&T._t&&T._t.st;if(!s||!s.P)return;const me=s.P[0],opp=1-me.team,on=!!T.ol;
 M.n++;if(win){M.w++;M.streak++;M.best=Math.max(M.best,M.streak)}else M.streak=0;
 if(on){M.on++;win&&M.onw++}
 const c=me.eq&&me.eq.c&&me.eq.c.name,r=me.eq&&me.eq.r&&me.eq.r.name;c&&(M.use.c[c]=(M.use.c[c]|0)+1);r&&(M.use.r[r]=(M.use.r[r]|0)+1);win&&c&&(M.cw[c]=(M.cw[c]|0)+1);
 M.pts+=me.pwPoints|0;
 try{const d=window.PWReview&&PWReview.debugStats&&PWReview.debugStats(),i=d&&d.P?d.P.indexOf(me):-1;if(i>=0){M.sh+=d.stats[i][1][4].sum|0}}catch{}
 PEND={at:Date.now(),slot:on?me.slot:null};takeAx();
 check(false);save()}catch(e){console.warn('PALE WAVES meta',e)}}
/* 五角形の評価：結果画面に出た自分の値を合計に足す（1試合1回。オンラインはホストが送った結果から自分の枠を探す） */
let PEND=null,LASTR=null;
function takeAx(){if(!PEND||!LASTR)return;if(LASTR.at<PEND.at-20000){LASTR=null;return}if(LASTR.at>PEND.at+180000){PEND=null;return}const d=LASTR.d,P=Array.isArray(d&&d.P)?d.P:[];const e=PEND.slot!=null?P.find(p=>p&&p.sl===PEND.slot):P.find(p=>p&&p.hm);PEND=null;LASTR=null;if(!e||!Array.isArray(e.ax))return;e.ax.slice(0,5).forEach((v,i)=>{M.px[i]+=Math.max(0,Math.min(100,+v||0))});check(false);save()}
const hookR=()=>{const R=window.PWReview;if(!R)return!1;R.onResultShown=d=>{LASTR={at:Date.now(),d};takeAx()};return!0};
if(!hookR()){const t=setInterval(()=>{hookR()&&clearInterval(t)},200)}
/* エース（game.js が呼ぶ。自分が最後に打った球で点が決まったとき）：s サービス・v ボレーかスマッシュ・g それ以外のショット */
function ace(k){k==='s'?M.sa++:k==='v'?M.va++:M.ga++;save()}
const hook=()=>{if(!window.PW||PW.__meta)return!!(window.PW&&PW.__meta);const R=PW.reward.bind(PW);PW.reward=w=>{R(w);matchEnd(!!w)};PW.__meta=1;return!0};
if(!hook()){const t=setInterval(()=>{hook()&&clearInterval(t)},200)}
/* おきにいり：装備の選択画面で先に並べる（equipment.js が使う） */
const order=(list,tab)=>{const f=M.fav[tab]||[];return list.slice().sort((a,b)=>(f.includes(b.name)?1:0)-(f.includes(a.name)?1:0))};
/* ---- 画面 ---- */
const css=`#pmBag[hidden],#pmBagM[hidden]{display:none!important}#pwHome:not(.pwResult *){display:none!important}/*装備・コインは「持ち物」にまとめた（2026-12-11）*/
#pmBagM{position:fixed;z-index:90;background:rgba(13,13,20,.92);border:2px solid rgba(240,240,247,.4);padding:8px;display:flex;flex-direction:column;gap:6px;min-width:150px;color:#F0F0F7;font-family:"RoadStar","PWKanji",system-ui,sans-serif}#pmBagM b{font-size:18px;color:#FCEE0A;text-align:center;padding:2px 0 4px;border-bottom:1px solid rgba(240,240,247,.25)}#pmBagM button{background:#1C1C28;color:#F0F0F7;border:2px solid rgba(240,240,247,.4);padding:8px 10px;font:inherit;text-align:left;cursor:pointer}
#pmPanel{position:fixed;inset:0;z-index:100000;background:#0D0D14;color:#F0F0F7;display:flex;flex-direction:column;padding:8px max(14px,env(safe-area-inset-right,0px)) 8px max(14px,env(safe-area-inset-left,0px));font-size:14px}#pmPanel[hidden]{display:none!important}
#pmPanel header{display:flex;gap:6px;align-items:center;flex-wrap:wrap;border-bottom:1px solid rgba(240,240,247,.2);padding-bottom:6px}#pmPanel header b{margin-right:auto;font-size:16px}
#pmPanel button{background:#1C1C28;color:#F0F0F7;border:2px solid rgba(240,240,247,.4);padding:5px 9px;font:inherit;border-radius:0}#pmPanel button.on{background:#F0F0F7;color:#0D0D14}#pmPanel button.go{background:#00F0FF;color:#0D0D14;border-color:#00F0FF}
#pmBody{flex:1;overflow:auto;padding-top:8px}.pmGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:6px}
.pmCard{background:#1C1C28;border:1px solid rgba(240,240,247,.2);padding:5px;text-align:center;position:relative}.pmCard img{width:64px;height:64px;object-fit:contain;display:block;margin:0 auto}.pmCard.no img{filter:brightness(0);opacity:.55}.pmCard .nm{font-size:12px;min-height:2.4em}.pmCard.sel{outline:2px solid #FCEE0A}
.pmS{width:11px;height:11px;fill:#2E2E40}.pmS.on{fill:#FCEE0A}.pmH{width:16px;height:16px;fill:#2E2E40;stroke:#9C9CB5;stroke-width:.6}.pmH.on{fill:#FF00FF;stroke:#FF00FF}.pmCard .fav{position:absolute;top:2px;right:2px;background:none!important;border:0!important;padding:2px!important}
.pmDet{background:#1C1C28;border:1px solid rgba(240,240,247,.2);padding:8px;margin-bottom:8px;display:flex;gap:10px;align-items:center}.pmDet img{width:72px;height:72px;object-fit:contain}.pmBar{display:inline-flex;gap:2px;vertical-align:middle}.pmBar i{width:8px;height:8px;background:#2E2E40}.pmBar i.on{background:#FCEE0A}
.pmRow{display:flex;gap:10px;align-items:center;background:#1C1C28;border:1px solid rgba(240,240,247,.2);padding:6px 8px;margin-bottom:5px}.pmRow.got{border-color:#FCEE0A}.pmRow .t{margin-left:auto;color:#9C9CB5;font-size:12px;text-align:right}.pmProg{height:5px;background:#2E2E40;margin-top:3px}.pmProg i{display:block;height:100%;background:#00F0FF}
.pmT{width:38px;height:38px}.pmT.off{opacity:.6}.pmTro{display:grid;grid-template-columns:auto repeat(4,1fr);gap:6px;align-items:center}.pmTro div{text-align:center;font-size:11px;color:#9C9CB5}
.pmBan{position:fixed;left:calc(env(safe-area-inset-left,0px) + 10px);top:calc(env(safe-area-inset-top,0px) + 54px);z-index:100003;display:flex;align-items:center;gap:8px;min-width:210px;max-width:min(78vw,320px);background:rgba(13,13,20,.94);border:2px solid var(--rc);border-left-width:6px;padding:7px 12px 7px 9px;color:#F0F0F7;font-family:"RoadStar","PWKanji",system-ui,sans-serif;pointer-events:none;box-shadow:0 4px 0 #0008;animation:pmBan 3.3s linear forwards}.pmBan svg{width:30px;height:30px;flex:none}.pmBan small{display:block;font-size:11px;color:#9C9CB5}.pmBan small b{color:#FCEE0A}.pmBan strong{display:block;font-size:17px;color:var(--rc);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 2px 0 #000}.pmBan em{display:block;font-style:normal;font-size:11px;color:#9C9CB5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@keyframes pmBan{0%{transform:translate(-115%,0);opacity:0}9%{transform:translate(0,0);opacity:1}80%{transform:translate(0,46px);opacity:1}100%{transform:translate(0,70px);opacity:0}}
.pmTtl{display:flex;flex-wrap:wrap;gap:6px}.pmTtl button{display:flex;align-items:center;gap:5px;font-family:"RoadStar","PWKanji",system-ui!important}.pmTtl button svg{width:15px;height:15px}.pmTtl button.on{outline:2px solid #FCEE0A;background:#2E2E40!important;color:inherit!important}.pmTtl button i{font-style:normal;color:#FCEE0A;font-size:11px}
.pmTt{display:flex;flex-direction:column;align-items:flex-end;gap:2px}.pmTt div{display:flex;align-items:center;gap:4px;transform:rotate(-6deg);font-family:"RoadStar","PWKanji",system-ui;text-shadow:-1px -1px 0 #0D0D14,1px -1px 0 #0D0D14,-1px 1px 0 #0D0D14,1px 1px 0 #0D0D14,0 2px 0 #0D0D14}.pmTt svg{width:14px;height:14px}
.pmArt{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px}.pmArt button{padding:4px!important;text-align:left}.pmArt span{display:block;aspect-ratio:16/9;background:#2E2E40 center/cover no-repeat;margin-bottom:4px}.pmArt .no span{filter:brightness(0);opacity:.6}.pmArt button.on{outline:3px solid #FCEE0A}.pmArt small{display:block;color:#9C9CB5;font-size:11px}
.pmPose{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.pmPose button{padding:4px!important}.pmPose img{width:100%;aspect-ratio:3/4;object-fit:contain;display:block;background:#1C1C28}.pmPose .no img{filter:brightness(0) invert(1);opacity:.18}.pmPose button.on{outline:3px solid #FCEE0A}.pmPose small{display:block;color:#9C9CB5;font-size:11px}
.pmToast{position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:100002;background:#FCEE0A;color:#0D0D14;padding:8px 14px;font-weight:bold;animation:pmIn .3s ease-out;pointer-events:none;white-space:nowrap;max-width:94vw;overflow:hidden;text-overflow:ellipsis}@keyframes pmIn{from{transform:translate(-50%,-30px);opacity:0}}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const btn=document.createElement('button');btn.id='pmBag';btn.type='button';btn.textContent='持ち物';btn.hidden=true;
const bag=document.createElement('div');bag.id='pmBagM';bag.hidden=true;
const panel=document.createElement('section');panel.id='pmPanel';panel.hidden=true;
/* 「持ち物」ボタン（2026-12-11 ユーザー指示）：左上の 設定・FULL SCREEN の横。押すと コイン・装備・コレクション。これまでの「装備 / COIN」（#pwHome）が出る場面でだけ出す */
const coins=()=>{try{return PW.coins|0}catch{return 0}};
const bagClose=()=>{bag.hidden=true};
const bagOpen=()=>{const r=btn.getBoundingClientRect();bag.style.left=Math.round(r.left)+'px';bag.style.top=Math.round(r.bottom+6)+'px';bag.innerHTML=`<b>${coins()} COIN</b><button type="button" data-b="e">装備</button><button type="button" data-b="c">コレクション</button>`;bag.hidden=false;
 bag.querySelector('[data-b=e]').onclick=()=>{bagClose();try{PW.open()}catch{}};bag.querySelector('[data-b=c]').onclick=()=>{bagClose();open()}};
btn.onclick=e=>{e.stopPropagation();bag.hidden?bagOpen():bagClose()};
document.addEventListener('pointerdown',e=>{if(!bag.hidden&&!bag.contains(e.target)&&e.target!==btn)bagClose()},true);
const look=()=>{const m=$('menuBtn');if(!m)return;const c=getComputedStyle(m);for(const k of['height','borderRadius','background','border','color','fontSize','fontFamily','fontWeight','padding','boxShadow'])btn.style[k]=c[k];btn.style.minWidth='0';btn.style.cursor='pointer';btn.style.whiteSpace='nowrap'};
const mount=()=>{if(!document.body)return setTimeout(mount,50);const row=$('hudRow'),fs=$('fsBtn');if(!row||!fs)return setTimeout(mount,100);fs.after(btn);document.body.append(bag,panel);
 let ck=0;const sync=()=>{const h=$('pwHome');btn.hidden=!h||h.hidden||!panel.hidden;if(btn.hidden)bagClose();else{look();clearTimeout(ck);ck=setTimeout(()=>{if(check(false).length)save()},400)/*ガチャで装備がそろったときなど*/}};
 const wait=()=>{const h=$('pwHome');if(!h)return setTimeout(wait,200);new MutationObserver(sync).observe(h,{attributes:true,attributeFilter:['hidden'],childList:true});addEventListener('resize',sync);sync()};wait()};mount();
let tab='z',zk='c',zsel=null;
/* タイトル画面の絵（index.html の #titleScreen / #titleScreen.t1〜t4 の背景）を小さく見せる */
const AB={};const artBg=i=>{if(AB[i])return AB[i];const sel=i?'#titleScreen.t'+i:'#titleScreen';try{for(const sh of document.styleSheets){let R;try{R=sh.cssRules}catch{continue}for(const r of R)if(r.selectorText===sel&&r.style&&r.style.backgroundImage&&r.style.backgroundImage!=='none')return AB[i]=r.style.backgroundImage.replace(/"/g,"'")}}catch{}return AB[i]='none'};
function open(){check(false);save();panel.hidden=false;btn.hidden=true;bagClose();try{window.PW&&(PW.paused=true)}catch{}render()}
function close(){panel.hidden=true;try{window.PW&&(PW.paused=false)}catch{}const h=$('pwHome');btn.hidden=!h||h.hidden}
function render(){const T=[['z','ずかん'],['c','チャレンジ'],['t','トロフィー'],['s','タイトル'],['a','タイトル画面'],['p','ポーズ']];
 let h=`<header><b>コレクション</b>${T.map(([k,n])=>`<button data-tab="${k}" class="${tab===k?'on':''}">${n}</button>`).join('')}<button data-x>とじる</button></header><div id="pmBody">`;
 if(tab==='z'){const O=owned(),list=zk==='c'?D.costumes:D.rackets,kk=zk==='c'?'コスチューム':'ラケット',have=O[zk],sel=list.find(x=>x.name===zsel&&have.includes(x.name));
  h+=`<div style="margin-bottom:6px;display:flex;gap:6px;align-items:center"><button data-zk="c" class="${zk==='c'?'on':''}">コスチューム ${O.c.length}/${D.costumes.length}</button><button data-zk="r" class="${zk==='r'?'on':''}">ラケット ${O.r.length}/${D.rackets.length}</button><span style="color:#9C9CB5;font-size:12px">星＝使った試合の数（1・3・7・15・30）</span></div>`;
  if(sel){const n=M.use[zk][sel.name]|0;h+=`<div class="pmDet"><img src="${icon(sel.name,kk)}" alt=""><div><b>${sel.name}</b>　<span style="color:#9C9CB5">${sel.type||''}</span><br>${zk==='c'?['リーチ','パワー','スピード','コントロール'].map(a=>`${a} <span class="pmBar">${Array.from({length:10},(_,i)=>`<i class="${i<sel.levels[a]?'on':''}"></i>`).join('')}</span>`).join('<br>'):`${sel.bonus} +${sel.amount||1}${sel.matchingCostume?`　${sel.matchingCostume} と くむと さらに ${sel.matchingBonus} +1`:''}`}<br>使った試合 ${n}　${Array.from({length:5},(_,i)=>star(i<stars(n))).join('')}</div></div>`}
  h+=`<div class="pmGrid">${list.map(x=>{const got=have.includes(x.name),n=M.use[zk][x.name]|0,fav=(M.fav[zk]||[]).includes(x.name);return `<div class="pmCard${got?'':' no'}${zsel===x.name?' sel':''}" data-z="${x.name}">${got?`<button class="fav" data-fav="${x.name}" aria-label="おきにいり">${heart(fav)}</button>`:''}<img src="${icon(x.name,kk)}" alt=""><div class="nm">${got?x.name:'？？？'}</div><div>${Array.from({length:5},(_,i)=>star(i<stars(n))).join('')}</div></div>`}).join('')}</div>`}
 else if(tab==='c'){const Z=series(),n=ACH.filter(a=>M.ach[a.id]).length;let g0='';h+=`<div style="margin-bottom:6px;color:#9C9CB5">${n} / ${ACH.length}　段階をこえるたびにクリア。クリアするとタイトルと ${COIN} COIN が手に入ります。色は アイアン・ブロンズ・シルバー・ゴールド・プラチナ</div>`;
  for(const z of Z){if(z.grp!==g0){g0=z.grp;h+=`<div style="margin:8px 0 4px;color:#FCEE0A;font-weight:bold">${g0}</div>`}
   const v=z.val(),k=tier(z),done=k>=z.th.length,goal=done?z.th[z.th.length-1]:z.th[k],prev=k?z.th[k-1]:0,pc=done?100:Math.round(Math.max(0,Math.min(1,(v-prev)/Math.max(1,goal-prev)))*100),hd=hid(z),last=k?ACH.find(a=>a.id===z.id+':'+(k-1)):null;
   h+=`<div class="pmRow${done?' got':''}"><div style="flex:1"><b>${hd?'？？？':z.name}</b>　<span style="color:#9C9CB5">${hd?'？？？':z.desc(goal)}</span>${z.th.length>1?`　<span class="pmBar">${z.th.map((_,i)=>`<i style="${i<k?'background:'+RANK[5-z.th.length+i][1]:''}"></i>`).join('')}</span>`:''}<div class="pmProg"><i style="width:${pc}%"></i></div></div><div class="t">${done?'クリア':Math.min(v,goal)+' / '+goal}<br>${last?`<span style="color:${last.col}">${badge(last.col).replace('<svg','<svg style="width:11px;height:11px;vertical-align:-1px"')} ${esc(last.title)}</span>`:'タイトル ？？？'}${(()=>{const sp=POSES.findIndex(x=>x[1]===z.id),ar=ARTS.findIndex(x=>x[1].includes(z.id.slice(4)));return sp>0?`<br>プラチナで ポーズ「${POSES[sp][0]}」`:z.id.startsWith('set:')&&ar>0?`<br>タイトル画面「${ARTS[ar][0]}」に使う`:''})()}</div></div>`}}
 else if(tab==='t'){h+=`<div class="pmTro"><span></span>${TN_.map(t=>`<div>${t}</div>`).join('')}${TRO.map(([nm,f,th])=>{const v=f();return `<span>${nm}<br><small style="color:#9C9CB5">${v}</small></span>${th.map((x,i)=>`<div>${cup(TC[i],v>=x)}<br>${x}</div>`).join('')}`}).join('')}</div>
  <div class="pmRow" style="margin-top:10px"><div>試合 ${M.n}　勝ち ${M.w}　負け ${M.n-M.w}　オンライン ${M.onw} / ${M.on}　いちばん長い連勝 ${M.best}</div></div>`}
 else if(tab==='s'){const got=ACH.filter(a=>M.ach[a.id]),sel=myTitles();
  h+=`<div class="pmDet" style="justify-content:space-between"><div><b>タイトル</b>（3つまで）<br><span style="color:#9C9CB5;font-size:12px">試合ロビーのキャラ欄の右下に、選んだ順に ならびます（オンラインでは ほかの人にも見えます）。もう一度押すと外れます</span></div>${titleHtml(sel)||'<span style="color:#9C9CB5">なし</span>'}</div>`;
  h+=got.length?`<div class="pmTtl">${got.map(a=>{const k=sel.indexOf(a.id);return `<button data-tt="${a.id}" class="${k>=0?'on':''}" style="color:${a.col}">${badge(a.col)}${esc(a.title)}${k>=0?`<i>${k+1}</i>`:''}</button>`}).join('')}</div>`:`<div style="color:#9C9CB5">まだありません。チャレンジ をクリアすると手に入ります</div>`}
 else if(tab==='a'){const U=ARTS.map((_,i)=>i).filter(artOK);
  h+=`<div style="margin-bottom:6px;color:#9C9CB5">タイトル画面。うつっている装備のセットを ぜんぶ そろえると開きます。「ランダム」は開いたものの中から毎回えらびます</div><div class="pmArt"><button data-art="r" class="${M.art==='r'?'on':''}"><span style="display:grid;place-items:center;font-size:28px">？</span>ランダム<small>開いた ${U.length}こ から</small></button>${ARTS.map(([n,need],i)=>{const ok=artOK(i);return `<button data-art="${i}" class="${ok?'':'no'}${M.art===i?' on':''}" ${ok?'':'disabled'}><span style="background-image:${artBg(i)}"></span>${ok?n:'？？？'}<small>${i?need.map(c=>hid({need:[c]})?'？？？':c).join('・')+' のセット':'はじめから'}</small></button>`}).join('')}</div>`}
 else{h+=`<div style="margin-bottom:6px;color:#9C9CB5">入場ポーズ。試合の開始と結果の画面で、このポーズになります（オンラインでは ほかの人にも見えます）</div><div class="pmPose">${POSES.map(([n,id],i)=>{const ok=poseOK(i),z=id&&series().find(x=>x.id===id);return `<button data-pose="${i}" class="${ok?'':'no'}${myPose()===i?' on':''}" ${ok?'':'disabled'}><img data-pv="${i}" alt="">${ok?n:'？？？'}<small>${z?z.name+' の プラチナ':'はじめから'}</small></button>`}).join('')}</div>`}
 panel.innerHTML=h+'</div>';
 panel.querySelector('[data-x]').onclick=close;panel.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render()});
 panel.querySelectorAll('[data-zk]').forEach(b=>b.onclick=()=>{zk=b.dataset.zk;zsel=null;render()});
 panel.querySelectorAll('[data-z]').forEach(b=>b.onclick=e=>{if(e.target.closest('[data-fav]'))return;zsel=b.dataset.z;render()});
 panel.querySelectorAll('[data-fav]').forEach(b=>b.onclick=()=>{const f=M.fav[zk]=M.fav[zk]||[],n=b.dataset.fav,i=f.indexOf(n);i<0?f.push(n):f.splice(i,1);save();render()});
 panel.querySelectorAll('[data-tt]').forEach(b=>b.onclick=()=>{const id=b.dataset.tt,L=myTitles(),k=L.indexOf(id);k>=0?L.splice(k,1):L.length<3?L.push(id):(L.shift(),L.push(id));M.tt=L;save();render()});
 panel.querySelectorAll('[data-art]').forEach(b=>b.onclick=()=>{const v=b.dataset.art;M.art=v==='r'?'r':+v;save();render()});
 panel.querySelectorAll('[data-pose]').forEach(b=>b.onclick=()=>{M.pose=+b.dataset.pose;save();render()});
 {const ims=[...panel.querySelectorAll('[data-pv]')],e=window.PW&&PW.selected&&PW.selected();const nx=()=>{const im=ims.shift();if(!im||!panel.contains(im))return;try{const i=+im.dataset.pv,lh=!!(window.__TN&&__TN.eqP&&(__TN.eqP()||{}).lh);PWModels.preview(im,e,lh,null,'',true,POSES[i][2])}catch(er){console.warn(er)}requestAnimationFrame(nx)};e&&window.PWModels&&requestAnimationFrame(nx)}
 }
window.PWMeta={open,close,order,get data(){return M},matchEnd,ace,reset(){M=blank();save()},ACH,series,check,titleHtml,myTitles,myPose,poseOf:i=>POSES[i|0]&&POSES[i|0][2]||null,POSES,ARTS,RANK,COIN,banner};
if(MIG){check(true);save()}
})();
