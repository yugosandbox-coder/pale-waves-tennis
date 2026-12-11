/* PWT v40: arm-led follow-through, restrained trunk, stable grip; volley finish before recovery. Local +Z is opponent, +X is anatomical right before root reflection. All angles radians. */
const PWForm=(()=>{
 const neutral={lean:.045,roll:0,hgt:0,bend:.06,yaw:0,hNod:0,hTilt:0,aLs:-.42,aLo:.14,aLe:.92,aLd:0,aLx:1,aRs:-.42,aRo:.18,aRe:1.02,aRd:.15,aRx:1,lLs:-.16,lLo:.14,lLk:.28,lLb:0,lRs:-.16,lRo:.14,lRk:.28,lRb:0};
 const pose=o=>({...neutral,...o});
 const clip=(name,hit,rows)=>({name,base:'time',len:rows.at(-1)[0],hit,keys:rows.map(([t,c])=>({t,c:pose(c)}))});
 const A=(s,o,e,d=0)=>({aRs:s,aRo:o,aRe:e,aRd:d});
 const B=(s,o,e,d=0)=>({aLs:s,aLo:o,aLe:e,aLd:d});
 const axes={},forms={};
 function add(key,name,hit,rows){forms[key]=clip(name,hit,rows.map(([t,c])=>[t,c]));axes[key]=rows.map(r=>r[2]);}
 const ready=[.2,.9,.28];
 // The game-style motion is compact; hips and feet do not perform extra steps or jumps.
 add('fore','フォア',.15,[
 [0,{yaw:-.98,lean:.12,...A(.30,.54,.76,.16),...B(-.88,.12,.65),lLk:.39,lRk:.48,lLs:-.20,lRs:-.30},[.65,.28,-.70]],
 [.065,{yaw:-.76,...A(.04,.65,.55,.12),...B(-.78,.20,.80),lRk:.44},[.89,-.29,-.32]],
 [.15,{yaw:-.16,...A(-.64,.68,.30,.12),...B(-.58,.25,.9)},[.86,-.29,.27]],
 [.25,{yaw:.44,...A(-1.08,-.56,.76,.69),...B(-.20,.32,.68),lLk:.36,lRk:.23},[-.72,.35,.58]],
 [.34,{yaw:.57,...A(-1.20,-.98,1.10,1.02),...B(-.20,.29,.72),lLk:.32,lRk:.19},[-.89,.30,-.25]],
 [.43,{yaw:.32,...A(-.88,-.64,1.10,.64)},[-.56,.69,.29]],
 [.56,{},ready]]);
 add('back','バック',.15,[
 [0,{yaw:1.78,lean:.10,...A(.22,-.80,1.24,.55),...B(-.65,.05,.60),lLk:.48,lRk:.37,lLs:-.30,lRs:-.20},[-.65,.18,-.68]],
 [.065,{yaw:1.72,...A(.12,-.48,1.27,.22),...B(-.58,.18,.73),lLk:.45},[-.40,.16,.88]],
 [.15,{yaw:1.64,...A(.30,-.12,1.34,-.10),...B(-.48,.36,.7)},[.24,.185,1.13]],
 [.25,{yaw:.92,...A(-1.05,.68,.58,.34),...B(-.32,.48,.65),lRk:.36,lLk:.23},[.65,.37,.66]],
 [.34,{yaw:.18,...A(-1.23,1.03,.90,.50),...B(-.23,.38,.76),lRk:.30,lLk:.19},[.88,.31,-.25]],
 [.43,{yaw:.05,...A(-.89,.72,1.04,.32)},[.58,.65,.28]],
 [.56,{},ready]]);
 // Middle volley: short set, sharp rebound, quick return; high volley: chest lift and a longer arm finish.
 function volley(key,name,back,high){const sg=back?-1:1,prep=back?.46:-.32,at=back?.34:-.08;
 if(high){
 add(key,name,.10,[[0,{yaw:prep,lean:-.19,roll:sg*.08,hNod:-.10,...A(-1.30,back?-.76:.47,1.04,back?.70:.12),...B(-.65,.32,.85)},[sg*.65,.65,-.12]],
 [.10,{yaw:at,lean:-.07,roll:sg*.04,hNod:-.08,...A(-1.58,back?-.87:.63,.49,back?.38:.08),...B(-.46,.34,.75),lLk:.33,lRk:.32},[sg*.80,.36,.22]],
 [.17,{yaw:back?.12:.12,lean:-.11,...A(-1.77,back?-.46:.16,.28,back?.38:.19),...B(-.39,.30,.82)},[sg*.58,.40,.70]],
 [.24,{yaw:back?-.08:.22,lean:-.03,...A(-1.40,back?.02:-.38,.58,back?.42:.46),...B(-.35,.28,.88)},[-sg*.30,.44,.85]],
 [.35,{},ready]]);
 }else{
 add(key,name,.10,[[0,{yaw:back?1.72:prep*.65,roll:-.06,lRk:.32,lLk:.40,...A(back?.06:-.57,back?.36:.42,back?1.346:1.12,back?.06:.12),...B(-.52,.28,.9)},back?[-.40,.38,.93]:[sg*.65,.32,-.12]],
 [.065,{yaw:back?1.67:at*.85,roll:-.10,lRk:.30,lLk:.45,...A(back?.16:-.66,back?-.02:.50,back?1.347:.90,back?.075:.10),...B(-.48,.32,.82)},back?[-.15,.25,.69]:[sg*.88,.08,.05]],
 [.10,{yaw:back?1.60:at,roll:-.13,...A(back?.255:-.79,back?-.325:.63,back?1.348:.52,back?.09:.08),...B(-.46,.34,.75),lLk:.43,lRk:.30},back?[.034,.125,.394]:[sg*.96,-.13,.22]],
 [.145,{yaw:back?1.45:.02,roll:-.14,lRk:.28,lLk:.44,...A(back?-.03:-1.04,back?-.12:.34,back?1.10:.38,back?.10:.22),...B(-.42,.30,.82)},[sg*.82,.23,.52]],
 [.22,{yaw:back?1.12:.08,roll:-.11,lRk:.30,lLk:.40,...A(back?-.45:-1.28,back?.15:-.05,back?.78:.40,back?.16:.15),...B(-.35,.28,.88)},[sg*.52,.65,.32]],
 [.275,{yaw:back?.65:.05,roll:-.05,lRk:.30,lLk:.34,...A(back?-.65:-1.12,back?.25:-.10,back?.87:.60,back?.22:.15),...B(-.35,.28,.88)},[sg*.52,.28,.72]],
 [.35,{},ready]]);
 }}
 volley('foreVolley','フォアボレー',false,false);volley('backVolley','バックボレー',true,false);volley('foreHigh','フォアハイボレー',false,true);volley('backHigh','バックハイボレー',true,true);
 add('serve','サーブ',.24,[[0,{yaw:-.84,...A(-.3,.45,.95,.12),...B(-.8,.08,.55),lLk:.35,lRk:.35},[.5,.8,-.3]],
 [.14,{yaw:-.78,lean:-.10,...A(-1.72,.42,1.30,.14),...B(-2.45,.12,.16),lLk:.46,lRk:.43,hNod:-.18},[.18,.65,-.74]],
 [.24,{yaw:-.12,...A(-2.72,.12,.20,.05),...B(-.65,.3,.92),hgt:.10,hNod:-.10,lLk:.16,lRk:.18},[.10,.96,.26]],
 [.30,{yaw:.16,lean:.14,...A(-1.95,.10,.22,.10),...B(-.42,.28,.83),lLk:.24,lRk:.26},[.04,.12,.99]],
 [.34,{yaw:.32,lean:.20,...A(-1.30,-.12,.34,.25),...B(-.27,.25,.75),lLk:.34,lRk:.36},[-.69,-.61,.38]],
 [.45,{yaw:.43,lean:.13,...A(.02,-.40,.78,.43),...B(-.25,.2,.75),lLk:.30,lRk:.39},[-.55,-.70,-.15]],
 [.60,{yaw:.26},ready],[.68,{},ready]]);
 function smash(key,name,back){const sg=back?-1:1;add(key,name,.30,[[0,{yaw:back?.91:-.83,...A(-1.30,back?-.52:.48,1.25,back?.65:.16),...B(-1.25,.22,.55),lLk:.38,lRk:.38},[sg*.42,.7,-.48]],
 [.16,{yaw:back?.89:-.77,lean:-.09,...A(-1.85,back?-.60:.40,1.30,back?.6:.18),...B(-1.65,.18,.4),hNod:-.19},[sg*.30,.6,-.7]],
 [.30,{yaw:back?.32:-.06,...A(-2.59,back?-.56:.32,.25,back?.32:.1),...B(-.7,.34,.8),hgt:.09,lLk:.16,lRk:.18,hNod:-.1},[sg*.39,.90,.18]],
 [.41,{yaw:back?-.16:.43,...A(back?-1.26:-.93,back?.56:-.57,back?.54:.42,back?.32:.72),...B(-.3,.23,.82),lean:back?.16:.23},[back?.57:-.67,-.35,.60]],
 [.52,{yaw:back?-.40:.55,...A(back?-.53:.40,back?.87:-.88,back?.88:.64,back?.30:.82),lean:.10},[back?.77:-.77,-.54,-.12]],
 [.69,{},ready]]);}
 smash('foreSmash','フォアスマッシュ',false);smash('backSmash','バックスマッシュ',true);
 // Recovery is one-sided: plant the outside foot, hop with the other leg trailing, then settle.
 function auto(key,name,back){
 const sg=back?-1:1,legs=(k,other)=>({lRk:k,lRs:-.17,lLk:other,lLs:.20,lLo:.10});
 // Grip-side foot supports both. Fore chest and back spine face opponent; shoulders transverse at contact.
 add(key,name,.12,[[0,{yaw:back?2.82:-.28,...A(back?-.15:-.28,.50,.70,.10),lLk:.48,lRk:.40},[.73,.44,back?.20:.12]],
 [.12,{yaw:back?Math.PI:0,lean:0,roll:-.20,hgt:.172,...A(back?.32:-.68,.80,.19,.08),...B(-.3,.54,.6),...legs(.36,.73)},[.92,.08,back?-.30:.30]],
 [.25,{yaw:back?Math.PI:0,lean:.10,roll:-.22,...A(back?1.04:-.82,back?.62:.32,back?.20:.55,back?.10:.32),...B(-.32,.60,.65),...legs(.20,.98),hgt:.215},[.64,.48,back?-.28:.28]],
 [.36,{yaw:back?Math.PI:.02,lean:.08,roll:-.17,...A(back?.86:-.62,back?.42:.30,.72,.26),...B(-.36,.52,.65),...legs(.49,.78),hgt:.121},[.40,.79,back?-.30:.30]],
 [.47,{yaw:back?2.46:.04,lean:.08,roll:-.09,...A(back?.42:-.48,.18,.9,.17),...legs(.18,.87),hgt:.138},[.35,.86,back?-.28:.28]],
 [.61,{yaw:back?1.08:0,roll:-.04,...legs(.32,.37)},ready],[.85,{},ready]]);}
 auto('foreAuto','フォア飛び込みふらつき',false);auto('backAuto','バック飛び込みふらつき',true);
 // Manual dives: lateral fall, hit while tilted, then land and get up.
 // The right-handed forehand falls to world -X in the demo; backhand to +X.
 function dive(key,name,back){const sg=back?1:-1;add(key,name,.26,[
 [0,{yaw:0,lean:.06,roll:sg*.08,...A(-.48,back?-.50:.46,.88,back?.48:.12),...B(-.42,.32,.75),lLk:.52,lRk:.50},[back?-.68:.75,.34,-.25]],
 [.12,{yaw:0,lean:.08,roll:sg*.44,...A(back?-.90:-1.10,back?-.85:.70,back?.18:.28,back?.35:.28),...B(-.70,.51,.64),lLs:.03,lRs:.08,lLk:.35,lRk:.40},[back?-.82:.88,.20,.25]],
 [.26,{yaw:0,lean:.07,roll:sg*.88,...A(back?-1.60:-1.50,back?-1.03:.60,back?.12:.04,back?.28:.10),...B(-.88,.65,.62),lLs:.08,lRs:.10,lLk:.24,lRk:.28},back?[-.85,.12,.52]:[.68,.65,.45]],
 [.34,{yaw:0,lean:.05,roll:sg*1.15,...A(back?-2.00:-1.80,back?-.70:.20,back?.14:.10,back?.06:.31),...B(-1.05,.64,.66),lLs:.13,lRs:.16,lLk:.27,lRk:.30},[back?-.65:.65,.12,.74]],
 [.38,back?{"lean":0.04225905455491255,"roll":1.2785149879706093,"hgt":0,"bend":0.06,"yaw":0,"hNod":0,"hTilt":0,"aLs":-0.8431658172833085,"aLo":0.2991787434813708,"aLe":0.5026825411275117,"aLd":0.04646519487612978,"aLx":1,"aRs":-1.956666,"aRo":-0.628584,"aRe":0.486476,"aRd":0.09251,"aRx":1,"lLs":0.11535301385005527,"lLo":0.14,"lLk":0.26319859288640357,"lLb":0,"lRs":0.029842780935041318,"lRo":0.11195855907406205,"lRk":0.2916578893296053,"lRb":0}:{"lean":0.04225905455491255,"roll":-1.2785149879706093,"hgt":0,"bend":0.06,"yaw":0,"hNod":0,"hTilt":0,"aLs":-1.2714768726185057,"aLo":0.5922932435138826,"aLe":0.6821107172117824,"aLd":-0.030411242863645223,"aLx":1,"aRs":-1.921785,"aRo":-0.080645,"aRe":0.272548,"aRd":0.28898,"aRx":1,"lLs":0.010848703816893197,"lLo":0.12028127810650888,"lLk":0.2632271279016841,"lLb":0,"lRs":0.1434526973145198,"lRo":0.14,"lRk":0.2952374484686911,"lRb":0},ready],
 [.41,back?{"lean":0.03687801547564862,"roll":1.3741106053709602,"hgt":0,"bend":0.06,"yaw":0,"hNod":0,"hTilt":0,"aLs":-0.6233995298133821,"aLo":-0.03213351706872983,"aLe":0.3437079198907602,"aLd":0.09026465452890302,"aLx":1,"aRs":-1.887365,"aRo":-0.597854,"aRe":0.82222,"aRd":0.140291,"aRx":1,"lLs":0.0956381429221666,"lLo":0.14,"lLk":0.25321607191624945,"lLb":0,"lRs":-0.10392654119253521,"lRo":0.08453536185707786,"lRk":0.2812614155666818,"lRb":0}:{"lean":0.03687801547564862,"roll":-1.3741106053709602,"hgt":0,"bend":0.06,"yaw":0,"hNod":0,"hTilt":0,"aLs":-1.4677045912608102,"aLo":0.5469623149749658,"aLe":0.6994364223941738,"aLd":-0.059860212562585335,"aLx":1,"aRs":-2.11345,"aRo":-0.41647,"aRe":0.552623,"aRd":0.255847,"aRx":1,"lLs":-0.11106245653163396,"lLo":0.10098568639053257,"lLk":0.2532726445152481,"lLb":0,"lRs":0.12078436549840693,"lRo":0.14,"lRk":0.2883581338188439,"lRb":0},ready],
 [.44,back?{"lean":0.03257689056505624,"roll":1.4604980817998567,"hgt":0,"bend":0.06,"yaw":0,"hNod":0,"hTilt":0,"aLs":-0.4035453963196565,"aLo":-0.3448345633656285,"aLe":0.20907256648676764,"aLd":0.15320030561154827,"aLx":1,"aRs":-1.811101,"aRo":-0.53716,"aRe":1.138698,"aRd":0.184533,"aRx":1,"lLs":0.07516873658885492,"lLo":0.14,"lLk":0.24397541452630211,"lLb":0,"lRs":-0.22809407958905004,"lRo":0.059683952142532026,"lRk":0.27195927563560696,"lRb":0}:{"lean":0.03257689056505624,"roll":-1.4604980817998567,"hgt":0,"bend":0.06,"yaw":0,"hNod":0,"hTilt":0,"aLs":-1.6655311431172377,"aLo":0.5029215748748294,"aLe":0.712840353729111,"aLd":-0.09067957929644321,"aLx":1,"aRs":-2.17764,"aRo":-0.506981,"aRe":0.710699,"aRd":0.22034,"aRx":1,"lLs":-0.2242001398010274,"lLo":0.08366420118343196,"lLk":0.244055530268548,"lLb":0,"lRs":0.09735682749203459,"lRo":0.14,"lRk":0.2820093504129007,"lRb":0},ready],
 [.47,{yaw:0,lean:.03,roll:sg*1.53,...A(back?-1.75:-1.31,back?-.40:-.48,back?.32:.49,back?.20:.19),...B(-1.18,.65,.74),lLs:.06,lRs:.08,lLk:.24,lRk:.28,...(back?{"aRs":-1.75,"aRo":-0.40192,"aRe":1.36003,"aRd":0.204,"aLs":-0.23339,"aLo":-0.56378,"aLe":0.1523,"aLd":0.24559,"lLs":0.06,"lRs":-0.30613,"lLk":0.23991,"lRk":0.26793,"lLo":0.14,"lRo":0.04465}:{"aRs":-2.09773,"aRo":-0.6197,"aRe":0.77982,"aRd":0.19372,"aLs":-1.84316,"aLo":0.4687,"aLe":0.71822,"aLd":-0.11898,"lLs":-0.29556,"lRs":0.0804,"lLk":0.24,"lRk":0.27922,"lLo":0.07357,"lRo":0.14})},[back?-.48:.48,.20,.80]],
 [.5,back?{"lean":0.030787172011661805,"roll":1.538134110787172,"hgt":0,"bend":0.06,"yaw":0,"hNod":0,"hTilt":0,"aLs":-0.1996659766763848,"aLo":-0.4901122448979592,"aLe":0.3354470393586006,"aLd":0.4360995466472303,"aLx":1,"aRs":-1.799916,"aRo":-0.029111,"aRe":1.403097,"aRd":0.017811,"aRx":1,"lLs":0.06,"lLo":0.14,"lLk":0.24471888629737615,"lLb":0,"lRs":-0.24218283527696793,"lRo":0.0588284110787172,"lRk":0.2783141457725947,"lRb":0}:{"lean":0.030787172011661805,"roll":-1.538134110787172,"hgt":0,"bend":0.06,"yaw":0,"hNod":0,"hTilt":0,"aLs":-2.0038336851311955,"aLo":0.4661275218658892,"aLe":0.5718738775510204,"aLd":-0.14285101749271137,"aLx":1,"aRs":-2.050971,"aRo":-0.479183,"aRe":0.992443,"aRd":0.190465,"aRx":1,"lLs":-0.2372956924198251,"lLo":0.08508324344023321,"lLk":0.24431399999999998,"lLb":0,"lRs":0.08204912536443149,"lRo":0.14,"lRk":0.2875362186588921,"lRb":0},ready],
 [.52,back?{"lean":0.03364431486880467,"roll":1.5397667638483965,"hgt":0,"bend":0.06,"yaw":0,"hNod":0,"hTilt":0,"aLs":-0.1928969970845481,"aLo":-0.4044101020408163,"aLe":0.5381863301749271,"aLd":0.6004593476676385,"aLx":1,"aRs":-1.827052,"aRo":0.34901,"aRe":1.194439,"aRd":-0.1618,"aRx":1,"lLs":0.06,"lLo":0.14,"lLk":0.258230029154519,"lLb":0,"lRs":-0.17118184037900874,"lRo":0.075553972303207,"lRk":0.2966003498542274,"lRb":0}:{"lean":0.03364431486880467,"roll":-1.5397667638483965,"hgt":0,"bend":0.06,"yaw":0,"hNod":0,"hTilt":0,"aLs":-2.08566221574344,"aLo":0.46591690962099125,"aLe":0.44224244897959175,"aLd":-0.1573924562682216,"aLx":1,"aRs":-1.873952,"aRo":-0.309815,"aRe":1.137764,"aRd":0.190198,"aRx":1,"lLs":-0.17320112609329444,"lLo":0.09846367711370262,"lLk":0.25681714285714285,"lLb":0,"lRs":0.08375932944606414,"lRo":0.14,"lRk":0.30303445335276974,"lRb":0},ready],
 [.54,{yaw:0,lean:.04,roll:sg*1.54,...A(-.90,.55,.85,.15),...B(-.82,.45,.90),lLs:.06,lRs:.10,lLk:.35,lRk:.40,...(back?{"aRs":-1.69236,"aRo":0.54916,"aRe":1.12977,"aRd":-0.27964,"aLs":-0.19193,"aLo":-0.34013,"aLe":0.66964,"aLd":0.73704,"lLs":0.06,"lRs":-0.12529,"lLk":0.28911,"lRk":0.32924,"lLo":0.14,"lRo":0.0886}:{"aRs":-1.7687,"aRo":-0.16999,"aRe":1.23772,"aRd":0.18719,"aLs":-2.11843,"aLo":0.46354,"aLe":0.3811,"aLd":-0.17163,"lLs":-0.13313,"lRs":0.08459,"lLk":0.28529,"lRk":0.33356,"lLo":0.10847,"lRo":0.14})},ready],
 [.63,{yaw:0,lean:.10,roll:sg*1.48,...A(-.84,.55,.92,.15),...B(-.62,.30,.70),lLs:-.22,lRs:-.18,lLk:1.15,lRk:.92,...(back?{"aRs":-1.36517,"aRo":0.96367,"aRe":1.0618,"aRd":-0.24899,"aLs":-0.58072,"aLo":-0.2511,"aLe":0.60839,"aLd":1.09532,"lLs":-0.06776,"lRs":-0.1487,"lLk":0.68102,"lRk":0.59849,"lLo":0.14,"lRo":0.11259}:{"aRs":-1.46017,"aRo":0.1748,"aRe":1.28778,"aRd":0.12798,"aLs":-1.44163,"aLo":0.35973,"aLe":0.87488,"aLd":-0.23348,"lLs":-0.17217,"lRs":-0.03473,"lLk":0.67867,"lRk":0.59968,"lLo":0.12198,"lRo":0.14011})},ready],
 [.72,{yaw:0,lean:.20,roll:sg*1.13,...A(-.72,.44,1.02,.15),...B(-.35,.23,.45),lLs:-.70,lRs:-.62,lLk:1.55,lRk:1.40,...(back?{"aRs":-1.07677,"aRo":0.72593,"aRe":1.04556,"aRd":-0.06497,"aLs":-0.66044,"aLo":-0.22644,"aLe":0.34163,"aLd":0.78314,"lLs":-0.35989,"lRs":-0.50496,"lLk":1.07129,"lRk":0.96379,"lLo":0.13932,"lRo":0.12132}:{"aRs":-1.12512,"aRo":0.29559,"aRe":1.1663,"aRd":0.13796,"aLs":-1.23883,"aLo":-0.09456,"aLe":0.26067,"aLd":-0.07268,"lLs":-0.41265,"lRs":-0.37566,"lLk":1.07068,"lRk":1.00797,"lLo":0.12405,"lRo":0.16715})},ready],
 [.83,{yaw:0,lean:.27,roll:sg*.53,...A(-.55,.26,1.08,.15),...B(-.40,.20,.65),lLs:-.70,lRs:-.60,lLk:1.36,lRk:1.20,...(back?{"aRs":-0.83848,"aRo":0.51162,"aRe":1.06766,"aRd":0.03686,"aLs":-0.42717,"aLo":0.13673,"aLe":0.25452,"aLd":0.4033,"lLs":-0.3787,"lRs":-0.54795,"lLk":1.25681,"lRk":1.21166,"lLo":0.14869,"lRo":0.19435}:{"aRs":-0.85852,"aRo":0.28022,"aRe":1.12419,"aRd":0.14505,"aLs":-0.53297,"aLo":-0.37066,"aLe":0.03416,"aLd":-0.02959,"lLs":-0.47212,"lRs":-0.479,"lLk":1.20824,"lRk":1.43532,"lLo":0.12938,"lRo":0.16315})},ready],
 [.94,{yaw:0,lean:.14,roll:sg*.13,...A(-.45,.20,1.04,.15),...B(-.44,.18,.85),lLs:-.38,lRs:-.32,lLk:.72,lRk:.62,...(back?{"aRs":-0.66128,"aRo":0.36788,"aRe":1.05129,"aRd":0.08764,"aLs":-0.36385,"aLo":0.16653,"aLe":0.75181,"aLd":0.21672,"lLs":-0.3818,"lRs":-0.44839,"lLk":1.01081,"lRk":0.93982,"lLo":0.16447,"lRo":0.16125}:{"aRs":-0.67446,"aRo":0.2436,"aRe":1.08715,"aRd":0.14756,"aLs":-0.4106,"aLo":-0.10391,"aLe":0.50706,"aLd":-0.02669,"lLs":-0.49831,"lRs":-0.41131,"lLk":0.97001,"lRk":1.06622,"lLo":0.10171,"lRo":0.15439})},ready],
 [1.05,{},ready]]);}
 dive('foreDive','フォアダイビング',false);dive('backDive','バックダイビング',true);
 const mirror=c=>{const r={...c,yaw:-c.yaw,roll:-c.roll,hTilt:-c.hTilt};for(const k of ['s','o','e','d','x']){r['aL'+k]=c['aR'+k];r['aR'+k]=c['aL'+k];}for(const k of ['s','o','k','b']){r['lL'+k]=c['lR'+k];r['lR'+k]=c['lL'+k];}return r};
 const armFinish={fore:.43,back:.43,foreVolley:.275,backVolley:.275,foreHigh:.24,backHigh:.24,foreSmash:.52,backSmash:.52,serve:.60,foreAuto:.61,backAuto:.61,foreDive:.80,backDive:.80};
 // Recovery keyframes: lower arc of the grip arm, fitted offline against the existing model. No changes to hit or finish poses.
 const recoveryArms={"fore":[[0.44625,{"aRs":-0.742223,"aRo":-0.565043,"aRe":1.1984589,"aRd":0.704107}],[0.4625,{"aRs":-0.46532,"aRo":-0.3146195,"aRe":1.4249044,"aRd":0.7538914}],[0.47875,{"aRs":-0.2166251,"aRo":-0.0826985,"aRe":1.5449318,"aRd":0.6662119}],[0.495,{"aRs":-0.0887452,"aRo":0.029755,"aRe":1.5028141,"aRd":0.4926991}],[0.51125,{"aRs":-0.1103822,"aRo":0.0783014,"aRe":1.3670975,"aRd":0.3272134}],[0.5275,{"aRs":-0.2245251,"aRo":0.126119,"aRe":1.2125178,"aRd":0.2169064}],[0.54375,{"aRs":-0.3541935,"aRo":0.1666459,"aRe":1.0814359,"aRd":0.1624075}]],"back":[[0.44625,{"aRs":-0.8103031,"aRo":0.6761975,"aRe":1.0524821,"aRd":0.2906251}],[0.4625,{"aRs":-0.6671792,"aRo":0.6036309,"aRe":1.0432151,"aRd":0.2774724}],[0.47875,{"aRs":-0.5959579,"aRo":0.4675421,"aRe":0.9349817,"aRd":0.2792408}],[0.495,{"aRs":-0.5942765,"aRo":0.3240097,"aRe":0.7856273,"aRd":0.2654576}],[0.51125,{"aRs":-0.5802816,"aRo":0.2354344,"aRe":0.7348855,"aRd":0.2357704}],[0.5275,{"aRs":-0.5147882,"aRo":0.2029051,"aRe":0.8295759,"aRd":0.2025861}],[0.54375,{"aRs":-0.4470232,"aRo":0.1911228,"aRe":0.9614474,"aRd":0.1708486}]],"foreVolley":[[0.284375,{"aRs":-1.0636094,"aRo":-0.0777172,"aRe":0.6137442,"aRd":0.14887}],[0.29375,{"aRs":-0.9533219,"aRo":-0.0475149,"aRe":0.6190125,"aRd":0.1520968}],[0.303125,{"aRs":-0.8667082,"aRo":-0.0217302,"aRe":0.5737199,"aRd":0.1577772}],[0.3125,{"aRs":-0.7945506,"aRo":0.0040048,"aRe":0.5457688,"aRd":0.1630081}],[0.321875,{"aRs":-0.6872076,"aRo":0.0452566,"aRe":0.6297317,"aRd":0.1668531}],[0.33125,{"aRs":-0.5572844,"aRo":0.1028137,"aRe":0.8007085,"aRd":0.1651511}],[0.340625,{"aRs":-0.4572791,"aRo":0.1560228,"aRe":0.9567964,"aRd":0.1553748}]],"backVolley":[[0.284375,{"aRs":-0.7834278,"aRo":0.1316783,"aRe":0.6580882,"aRd":0.2531964}],[0.29375,{"aRs":-0.851273,"aRo":0.0387469,"aRe":0.457014,"aRd":0.2550573}],[0.303125,{"aRs":-0.8704117,"aRo":-0.0146944,"aRe":0.3184074,"aRd":0.2386149}],[0.3125,{"aRs":-0.8057704,"aRo":-0.0130836,"aRe":0.3444055,"aRd":0.226493}],[0.321875,{"aRs":-0.6579767,"aRo":0.0412509,"aRe":0.5520646,"aRd":0.2207644}],[0.33125,{"aRs":-0.5178707,"aRo":0.1140177,"aRe":0.7956696,"aRd":0.1996359}],[0.340625,{"aRs":-0.4387617,"aRo":0.1662018,"aRe":0.9644525,"aRd":0.1662804}]],"foreHigh":[[0.25375,{"aRs":-1.1287838,"aRo":-0.3032162,"aRe":0.8906567,"aRd":0.467517}],[0.2675,{"aRs":-0.7597347,"aRo":-0.1582178,"aRe":1.193014,"aRd":0.4770964}],[0.28125,{"aRs":-0.4732773,"aRo":-0.025854,"aRe":1.3118686,"aRd":0.4318276}],[0.295,{"aRs":-0.3381828,"aRo":0.0419664,"aRe":1.2578172,"aRd":0.3475234}],[0.30875,{"aRs":-0.3268692,"aRo":0.0822607,"aRe":1.1424032,"aRd":0.2660152}],[0.3225,{"aRs":-0.3649383,"aRo":0.1249081,"aRe":1.0586061,"aRd":0.2035146}],[0.33625,{"aRs":-0.404365,"aRo":0.1635742,"aRe":1.0243733,"aRd":0.1634294}]],"backHigh":[[0.25375,{"aRs":-1.1685178,"aRo":0.111281,"aRe":0.8545366,"aRd":0.3997213}],[0.2675,{"aRs":-0.870873,"aRo":0.1987554,"aRe":1.0589088,"aRd":0.3747171}],[0.28125,{"aRs":-0.6543903,"aRo":0.2233611,"aRe":1.083415,"aRd":0.3500403}],[0.295,{"aRs":-0.5626947,"aRo":0.1888354,"aRe":0.9788847,"aRd":0.3161912}],[0.30875,{"aRs":-0.5341274,"aRo":0.1556494,"aRe":0.8855632,"aRd":0.2675629}],[0.3225,{"aRs":-0.496396,"aRo":0.1557796,"aRe":0.896841,"aRd":0.21614}],[0.33625,{"aRs":-0.4479264,"aRo":0.1721944,"aRe":0.972201,"aRd":0.1729461}]],"serve":[[0.61,{"aRs":-0.4875334,"aRo":0.1269268,"aRe":0.8932269,"aRd":0.1783499}],[0.62,{"aRs":-0.6085431,"aRo":0.0538253,"aRe":0.6194637,"aRd":0.1913481}],[0.63,{"aRs":-0.7892311,"aRo":-0.0137875,"aRe":0.2621577,"aRd":0.1762113}],[0.64,{"aRs":-0.837666,"aRo":-0.0247708,"aRe":0.1524545,"aRd":0.1656735}],[0.65,{"aRs":-0.760708,"aRo":0.0072088,"aRe":0.295751,"aRd":0.1718569}],[0.66,{"aRs":-0.5605752,"aRo":0.0894691,"aRe":0.6734513,"aRd":0.1780055}],[0.67,{"aRs":-0.4489115,"aRo":0.1568302,"aRe":0.9319952,"aRd":0.1609207}]],"foreSmash":[[0.54125,{"aRs":0.4212522,"aRo":-0.7913479,"aRe":0.7351847,"aRd":0.7988112}],[0.5625,{"aRs":0.4936555,"aRo":-0.547005,"aRe":0.997258,"aRd":0.7532543}],[0.58375,{"aRs":0.5213319,"aRo":-0.2901862,"aRe":1.2387854,"aRd":0.6271156}],[0.605,{"aRs":0.4852945,"aRo":-0.0895218,"aRe":1.4004833,"aRd":0.4433046}],[0.62625,{"aRs":0.3435159,"aRo":0.0398484,"aRe":1.4471432,"aRd":0.2567621}],[0.6475,{"aRs":0.0693903,"aRo":0.1333068,"aRe":1.3499746,"aRd":0.1484191}],[0.66875,{"aRs":-0.2490933,"aRo":0.180723,"aRe":1.1527374,"aRd":0.133594}]],"backSmash":[[0.54125,{"aRs":-0.5365542,"aRo":0.7931186,"aRe":0.8197725,"aRd":0.2929429}],[0.5625,{"aRs":-0.4968831,"aRo":0.6744758,"aRe":0.7620578,"aRd":0.2948985}],[0.58375,{"aRs":-0.4866793,"aRo":0.5200476,"aRe":0.6786186,"aRd":0.2910309}],[0.605,{"aRs":-0.4820049,"aRo":0.3866989,"aRe":0.6436943,"aRd":0.2725212}],[0.62625,{"aRs":-0.4458648,"aRo":0.3050466,"aRe":0.7299099,"aRd":0.2448934}],[0.6475,{"aRs":-0.4113406,"aRo":0.2520391,"aRe":0.8761666,"aRd":0.209966}],[0.66875,{"aRs":-0.41214,"aRo":0.2063104,"aRe":0.984136,"aRd":0.1761065}]],"foreAuto":[[0.64,{"aRs":-0.4419186,"aRo":0.1766343,"aRe":0.9550049,"aRd":0.1499257}],[0.67,{"aRs":-0.496703,"aRo":0.1509121,"aRe":0.8153408,"aRd":0.1601393}],[0.7,{"aRs":-0.5665782,"aRo":0.117794,"aRe":0.6615945,"aRd":0.1680816}],[0.73,{"aRs":-0.5990612,"aRo":0.1002904,"aRe":0.5950782,"aRd":0.1709737}],[0.76,{"aRs":-0.5595331,"aRo":0.1112291,"aRe":0.675208,"aRd":0.1714864}],[0.79,{"aRs":-0.4884289,"aRo":0.1407567,"aRe":0.8335496,"aRd":0.1666505}],[0.82,{"aRs":-0.4369413,"aRo":0.1682195,"aRe":0.9683094,"aRd":0.1563958}]],"backAuto":[[0.64,{"aRs":-0.4318319,"aRo":0.1603993,"aRe":0.9819603,"aRd":0.1640085}],[0.67,{"aRs":-0.4761763,"aRo":0.1267117,"aRe":0.8608798,"aRd":0.1788334}],[0.7,{"aRs":-0.5382776,"aRo":0.0932646,"aRe":0.7164648,"aRd":0.1848456}],[0.73,{"aRs":-0.5730729,"aRo":0.0807137,"aRe":0.6431786,"aRd":0.18356}],[0.76,{"aRs":-0.5451945,"aRo":0.0989746,"aRe":0.702907,"aRd":0.1796293}],[0.79,{"aRs":-0.4841322,"aRo":0.1357509,"aRe":0.8429793,"aRd":0.1702896}],[0.82,{"aRs":-0.4368267,"aRo":0.1680182,"aRe":0.9685592,"aRd":0.1564662}]],"foreDive":[[0.83125,{"aRs":-1.2617952,"aRo":0.0567011,"aRe":0.0627394,"aRd":0.1246662}],[0.8625,{"aRs":-1.202798,"aRo":0.0320732,"aRe":0.0256404,"aRd":0.1288633}],[0.89375,{"aRs":-1.1239543,"aRo":0.0183761,"aRe":0.0219551,"aRd":0.1315571}],[0.925,{"aRs":-1.0622602,"aRo":0.0114674,"aRe":0.026713,"aRd":0.1357722}],[0.95625,{"aRs":-1.0208408,"aRo":0.0117548,"aRe":0.0538611,"aRd":0.1423273}],[0.9875,{"aRs":-0.7379302,"aRo":0.0717626,"aRe":0.4850777,"aRd":0.1627757}],[1.01875,{"aRs":-0.4402732,"aRo":0.1673695,"aRe":0.9578472,"aRd":0.1538742}]],"backDive":[[0.83125,{"aRs":-1.2617757,"aRo":0.0567187,"aRe":0.0627692,"aRd":0.124886}],[0.8625,{"aRs":-1.2027853,"aRo":0.0320342,"aRe":0.0256483,"aRd":0.1262099}],[0.89375,{"aRs":-1.1239055,"aRo":0.0184241,"aRe":0.0220329,"aRd":0.1337768}],[0.925,{"aRs":-1.0622183,"aRo":0.0114849,"aRe":0.0267747,"aRd":0.136058}],[0.95625,{"aRs":-1.0208381,"aRo":0.0117699,"aRe":0.0538671,"aRd":0.1425879}],[0.9875,{"aRs":-0.7379647,"aRo":0.0721406,"aRe":0.4851164,"aRd":0.1638446}],[1.01875,{"aRs":-0.4403473,"aRo":0.167852,"aRe":0.9578521,"aRd":0.1544958}]]};
 const motions={},hit={};for(const [key,m] of Object.entries(forms))for(const lr of ['R','L']){const id='pw_'+key+lr;motions[id]={name:m.name+' '+lr,base:'time',len:m.len,keys:m.keys.map(k=>({t:k.t,c:lr==='L'?mirror(k.c):{...k.c}}))};hit[id]=m.hit;}
 const heights={low:.85,high:1.25}; // provisional animation-only boundaries, meters; no effect on legal contact.
 function select(kind,bh,lh,y){const side=bh?'back':'fore',key=kind==='serve'?'serve':kind==='manual'?side+'Dive':kind==='auto'?side+'Auto':kind==='smash'?side+'Smash':kind==='volley'?(y<heights.low?side:y>heights.high?side+'High':side+'Volley'):side;return 'pw_'+key+(lh?'L':'R');}
 function sampleKeys(m,t){if(!m)return null;t=Math.max(0,Math.min(m.len,t));const ks=m.keys,i=ks.findIndex(k=>k.t>=t);if(i<=0)return {...ks[0].c};const a=ks[i-1],b=ks[i],p=ks[i-2]||{t:a.t-1,c:a.c},n=ks[i+1]||{t:b.t+1,c:b.c},dt=b.t-a.t,u=(t-a.t)/dt,u2=u*u,u3=u2*u;return Object.fromEntries(Object.keys(a.c).map(k=>{const d=b.c[k]-a.c[k],limit=x=>d*x<=0?0:Math.abs(x)>3*Math.abs(d)?3*d:x,m1=limit((b.c[k]-p.c[k])/(b.t-p.t)*dt),m2=limit((n.c[k]-a.c[k])/(n.t-a.t)*dt);return [k,(2*u3-3*u2+1)*a.c[k]+(u3-2*u2+u)*m1+(-2*u3+3*u2)*b.c[k]+(u3-u2)*m2];}));}

 // Keep all pre-finish interpolation identical. After finish only the grip-side arm takes the low arc.
 const recoveryKeys={};
 for(const [key,rows] of Object.entries(recoveryArms))for(const lr of ['R','L']){
  const id='pw_'+key+lr,m=motions[id],f=armFinish[key],orig=sampleKeys(m,f),last=sampleKeys(m,m.len);
  const extra=rows.map(([t,a])=>{const p=sampleKeys(m,t);for(const k of ['s','o','e','d'])p['a'+lr+k]=a['aR'+k];return {t,c:p};});
  recoveryKeys[id]={len:m.len,keys:[{t:f,c:orig},...extra,{t:m.len,c:last}]};
 }
 function sample(id,t){const m=motions[id];if(!m)return null;const p=sampleKeys(m,t),f=armFinish[id.slice(3,-1)];
  if(t>f&&recoveryKeys[id]&&!id.includes("Dive")){const q=sampleKeys(recoveryKeys[id],t),lr=id.at(-1);for(const k of ['s','o','e','d'])p['a'+lr+k]=q['a'+lr+k];}return p;
 }
 // Racket direction and face are defined in the same reflected body coordinates as the arm rig.
 function racket(id,t){const lr=id.at(-1),key=id.slice(3,-1),m=forms[key],ks=axes[key];if(!m||!ks)return null;let i=m.keys.findIndex(k=>k.t>=t);if(i<0)i=m.keys.length-1;let a=Math.max(0,i-1),u=i===a?0:Math.max(0,Math.min(1,(t-m.keys[a].t)/(m.keys[i].t-m.keys[a].t)));u=u*u*(3-2*u);const d=ks[a].map((x,j)=>x+(ks[i][j]-x)*u);if(lr==='L')d[0]*=-1;const l=Math.hypot(...d);return d.map(x=>x/l);}
 // No independent wrist twist: the racket face follows the arm and the fixed grip.
 function faceRoll(id,t){return 0;}
 function racketQuaternion(THREE,id,t,shoulder){const d=racket(id,t);if(!d)return null;const y=new THREE.Vector3(...d).negate(),z=new THREE.Vector3(0,0,1);z.addScaledVector(y,-z.dot(y));if(z.lengthSq()<.01){z.set(0,1,0);z.addScaledVector(y,-z.dot(y));}z.normalize();const x=new THREE.Vector3().crossVectors(y,z).normalize();const q=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),faceRoll(id,t)));return shoulder.clone().invert().multiply(q);}
 // During the strike finish the grip is transported by the forearm. The only
 // extra rotation is a hinge in the plane of the forearm and racket shaft:
 // no rotation about the forearm or racket shaft, no independently aimed face.

 // Visual-only clock: don't show a landed manual dive while the return window is still open.
 function advance(f,dt,dv,adv){
  if(!f)return;
  if(f.awaitContact){
   const h=hit[f.id],wait=adv===1?Math.max(0,Math.min(dt,(dv||0)-.30)):0;
   f.t=Math.min(h-.012,f.t+wait*f.rate);
   dt-=wait;dv=(dv||0)-wait;
   if(dt<=1e-9&&dv>.30)return;
   f.awaitContact=false;f.rate=(f.e-f.t)/Math.max(.001,dv);
  }
  f.t+=dt*f.rate;
 }
 const smooth=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
 function landingTwist(id,t){if(!id.includes("Dive"))return 0;const sign=(id.includes("back")?1:-1)*(id.endsWith("L")?-1:1),k=[[.34,0],[.47,1.35],[.54,1.52],[.63,1.48],[.72,1.2],[.83,.55],[.94,.10],[1.05,0]];if(t<=k[0][0]||t>=k.at(-1)[0])return 0;let i=k.findIndex(x=>x[0]>=t),a=k[i-1],b=k[i],u=smooth((t-a[0])/(b[0]-a[0]));return sign*(a[1]+(b[1]-a[1])*u);}
 function contactGrip(THREE,id){
  const p=sample(id,hit[id]),lr=id.at(-1),sg=lr==='R'?1:-1;
  // Manual dive: retain the v39 local hand/racket grip exactly. Arm extension must not re-aim the wrist.
  if(id.includes("Dive")){const g=id.includes("back")?[-.90,-1.02,.28,.28]:[-1.00,.65,.28,.10];for(const [i,k] of ['s','o','e','d'].entries())p['a'+lr+k]=g[i];}
  const a=new THREE.Quaternion().setFromEuler(new THREE.Euler(p['a'+lr+'s'],0,sg*(p['a'+lr+'o']+.12),'XYZ'));
  const e=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),-sg*p['a'+lr+'d']).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),-p['a'+lr+'e']));
  return e.invert().multiply(racketQuaternion(THREE,id,hit[id],a));
 }
 function wristHinge(THREE,grip,amount){
  const forward=new THREE.Vector3(0,-1,0),shaft=forward.clone().applyQuaternion(grip);
  const axis=new THREE.Vector3().crossVectors(shaft,forward);
  if(axis.lengthSq()<1e-12)return grip.clone();
  // Positive amount straightens the wrist; do not pass the straight position.
  const angle=Math.max(-.25,Math.min(shaft.angleTo(forward),amount));
  return new THREE.Quaternion().setFromAxisAngle(axis.normalize(),angle).multiply(grip);
 }
 function gripQuaternion(THREE,id,t,shoulder,elbow){
  const base=racketQuaternion(THREE,id,t,shoulder),key=id.slice(3,-1),finish=armFinish[key],h=hit[id];
  if(!base||!elbow||finish==null)return base;
  if(key.endsWith("Dive"))return elbow.clone().multiply(contactGrip(THREE,id));
  if(t<=h)return base;
  const fixed=contactGrip(THREE,id);
  const u=smooth((t-h)/(finish-h)),bent=wristHinge(THREE,fixed,.14*u);
  // Keep the final hinge angle throughout the recovery. The arm transports the whole hand/racket.
  return elbow.clone().multiply(bent);
 }
 // Match existing trail colours; the burst remains fixed at impact and is not a new shot mechanic.
 function impactStyle(type,charge=0){const spec={drive:[0xe0115f,8,.26,.50,.35],flat:[0x9233ff,6,.20,.52,0],slice:[0x6fd8ff,7,.25,.47,-.72],lob:[0xffd23f,6,.28,.44,.20],drop:[0xffffff,5,.22,.32,0],smash:[0xa64dff,10,.30,.74,.12]}[type]||[0xffffff,6,.23,.40,0];const k=charge>=.99?1.25:1;return {type,color:spec[0],rays:spec[1],life:spec[2],size:spec[3]*k,twist:spec[4]};}
 function impactFrame(style,age){const u=Math.max(0,Math.min(1,age/style.life)),fade=(1-u)**2;return {u,radius:style.size*(.24+.94*u),core:style.size*(.32+.25*u),ring:.95*fade,flash:Math.max(0,1-u*5),ray:.9*fade,streak:style.size*(.38+.45*u)};}
 return {landingTwist,advance,impactStyle,impactFrame,v:3,revision:41,forms,motions,hit,heights,select,sample,mirror,racket,faceRoll,racketQuaternion,gripQuaternion,contactGrip,wristHinge,armFinish};
})();
