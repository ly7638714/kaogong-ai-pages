import{L as J,q as Q,b as I,S as tn}from"./sceneTone-DCyYEQNT.js";import{SYS_NEUTRAL as j}from"./kb-BEbM8ZVR.js";import{aV as U,aW as B,aX as q,aY as F,aZ as rn,a_ as en,a$ as G,b0 as on,b1 as w,b2 as sn,b3 as an,b4 as cn,b5 as un,b6 as ln,b7 as fn,b8 as mn,b9 as pn}from"./petRuntime-CwwklIqj.js";const b=12,hn="./zhenti-v2/kpoint-index.json",Z="xc_blueprint_recent_v1";let M=null;function On(){return M||(M=fetch(hn).then(n=>{if(!n.ok)throw new Error("index load fail");return n.json()}).catch(n=>{throw M=null,n})),M}const O=n=>String(n&&(n.canonicalId||(n.paper||n.p||"")+"#"+(n.n||"")));function D(n){try{const t=n||(typeof localStorage<"u"?localStorage:null),i=t?JSON.parse(String(t.getItem(Z)||"[]")):[];return Array.isArray(i)?i.map(String).filter(Boolean).slice(0,80):[]}catch{return[]}}function Pn(n,t,i=48){const o=t||(typeof localStorage<"u"?localStorage:null),e=(Array.isArray(n)?n:[]).map(O).filter(Boolean);if(!o||!e.length)return D(t);const s=D(o),r=[...new Set([...e.reverse(),...s])].slice(0,Math.max(0,Math.floor(Number(i)||48)));try{o.setItem(Z,JSON.stringify(r))}catch{}return r}function V(n){return String(n||"").replace(/\s+/g,"").replace(/[【】（）()“”‘’《》，。、；：?!？.…·-]/g,"")}function dn(n){return String(n||"").split(/[/、]|·/).map(t=>t.trim()).filter(t=>t.length>=2)}const gn={逻辑判断:"判断推理",图形推理:"判断推理",定义判断:"判断推理",类比推理:"判断推理",片段阅读:"言语理解",篇章阅读:"言语理解",言语理解与表达:"言语理解"};function Y(n){const t=String(n||"").trim();return gn[t]||t}function Sn(n){const t=String(n||"");return/削弱|质疑|反驳/.test(t)?["削弱","质疑","反驳","不能支持"]:/加强|支持/.test(t)?["加强","支持","前提","解释"]:/前提|假设/.test(t)?["前提","假设","必要"]:/中心|主旨|意图/.test(t)?["意在","主要","强调","主旨"]:/细节/.test(t)?["相符","不符","正确","错误"]:/填空|选词/.test(t)?["填入","横线","依次"]:/排序/.test(t)?["排序","语序","重新排列"]:/标题/.test(t)?["标题","最适合做"]:[]}function Un(n,t,i,o=2,e=2e3,s=0,r={}){const f=n&&n.qs?n.qs:[],u=Y(t),p=new Set,c=f.filter(l=>Y(l.pl)===u&&!l.bad&&l.blueprintEligible!==!1&&String(l.questionPart||l.s||"").trim()).filter(l=>{const a=String(l.canonicalId||l.id||l.p+"#"+l.n);return p.has(a)?!1:(p.add(a),!0)}).slice(0,e),g=dn(i),y=Sn(i),d=[];c.forEach(l=>{let a=0;const T=String(l.ty||""),k=String(l.tp||"");g.forEach(A=>{k===A?a+=4:T===A?a+=3:(k.includes(A)||A.includes(k)||T.includes(A)||A.includes(T))&&(a+=2)}),!a&&y.some(A=>String(l.s||"").includes(A))&&(a=1),d.push({q:l,sc:a})});const h=d.filter(l=>l.sc>0).sort((l,a)=>a.sc-l.sc||l.q.p.localeCompare(a.q.p)||l.q.n-a.q.n),C=d.filter(l=>l.sc===0).sort((l,a)=>l.q.p.localeCompare(a.q.p)||l.q.n-a.q.n),x=Math.max(0,Math.floor(Number(o)||0));if(!x)return[];let S=h.length>=x?h:h.concat(C);const _=new Set((Array.isArray(r&&r.avoid)?r.avoid:[]).map(String));if(_.size){const l=S.filter(a=>!_.has(O(a.q)));l.length>=x?S=l:l.length&&(S=l.concat(S.filter(a=>_.has(O(a.q)))))}const X=[],E=Math.min(x,S.length),$=S.length?(Math.abs(Math.trunc(Number(s)||0))%S.length+S.length)%S.length:0,nn=S.length>E?Math.max(1,Math.floor(S.length/E)):1;for(let l=0;l<E;l++){const a=S[($+l*nn)%S.length].q;X.push({paper:a.p,paperTitle:a.paperTitle||a.p,n:a.n,canonicalId:a.canonicalId||"",plate:a.pl,s:a.s,questionPart:a.questionPart||"",materialPart:a.materialPart||"",materialKind:a.materialKind||"",materialChars:Number(a.materialChars)||0,materialImages:Number(a.materialImages)||0,type:a.tp||a.ty||"",subPlate:a.ty||"",optLens:Array.isArray(a.optLens)?a.optLens:[],hasImage:!!a.hasImage,hasFormula:!!a.hasFormula,material:!!a.material,difficultyLevel:Number(a.difficultyLevel)||0})}return X}function yn(n){const t=Array.isArray(n)?n:[];if(!t.length)return{count:0,materialRate:0,imageRate:0,avgOptionLen:0,lenRange:[0,0]};const i=t.filter(r=>r&&r.material).length,o=t.filter(r=>r&&r.hasImage).length,e=t.flatMap(r=>Array.isArray(r&&r.optLens)?r.optLens:[]).filter(r=>Number(r)>0).map(Number),s=e.length?Math.round(e.reduce((r,f)=>r+f,0)/e.length):0;return{count:t.length,materialRate:Math.round(i/t.length*100),imageRate:Math.round(o/t.length*100),avgOptionLen:s,lenRange:e.length?[Math.min(...e),Math.max(...e)]:[0,0]}}function wn(n,t,i){const o=(i||[]).map((r,f)=>{const u=Array.isArray(r.optLens)&&r.optLens.length===4?r.optLens.join("/"):"",p=[r.type?"题型="+r.type:"",u?"四选项字数="+u:"",r.difficultyLevel?"难度档=L"+r.difficultyLevel:"",r.material?"含材料":"无材料",r.hasImage?"含图形":"",r.hasFormula?"含公式/符号":""].filter(Boolean).join(" · "),c=String(r.s||""),g=(d,h)=>d.length>h?d.slice(0,h)+"…":d;let y;if(r.questionPart){if(y="【设问】"+g(String(r.questionPart),260),r.material){const d=r.materialKind||"材料",h=[r.materialChars?"正文约"+r.materialChars+"字":"",r.materialImages?r.materialImages+"张图表/图像":""].filter(Boolean).join("、"),C=String(r.materialPart||"");y+=" 【材料骨架】"+d+(h?"（"+h+"）":"")+(C?"；开头仅作结构参考："+g(C,64):"；以图表/图像承载")}}else y=c.length>180?c.slice(0,90)+"…"+c.slice(-80):c;return f+1+".（"+r.paper+" #"+r.n+"）"+y+(p?"【卷面结构："+p+"】":"")}).join(`
`),e=yn(i),s=e.count?`
【蓝本卷面统计】样本 `+e.count+" 题：含材料 "+e.materialRate+"%，含图 "+e.imageRate+"%，选项平均 "+e.avgOptionLen+" 字（区间 "+e.lenRange[0]+"—"+e.lenRange[1]+" 字）。生成题必须在题型、设问方向、材料有无、图文形态与选项长度带宽上贴近这组真题；不得把资料题写成裸题、把类比写成故事、把论证题写成常识问答。":"";return"【LY 自建结构化真题蓝本（仅学命题结构，严禁照抄）】目标范围："+String(n||"")+(t?" · "+String(t):"")+`。本考点近年真题参考骨架：
`+o+s+`
【不低于真题的质量底线】①先还原蓝本真正考的考点、条件关系和干扰项机制，再换用全新素材、数字、情境与表述；②唯一正确项必须能被题干充分推出，三个干扰项各有明确错因，不能靠“看起来像”凑选项；③难度与阅读负荷贴近同题型真题，不能靠绕口、超长、偏怪知识或文字陷阱冒充难；④任何一维弱于蓝本（设问跑偏、材料缺失、选项不同层级、答案不唯一）都必须重写。素材/数字/场景/表述必须全新，题干与原题不得出现连续 `+b+" 字相同（程序会检测，违规判重出）。"}function vn(n,t){const i=Array.isArray(t)?t.filter(u=>u&&Array.isArray(u.optLens)&&u.optLens.length===4):[];if(!i.length)return[];if(!i.every(u=>/类比推理|逻辑填空/.test(String(u.type||"")+"|"+String(u.subPlate||""))))return[];const e=i.reduce((u,p)=>u+p.optLens.reduce((c,g)=>c+Math.max(0,Number(g)||0),0)/4,0)/i.length;if(e>15)return[];const s=(n&&Array.isArray(n.options)?n.options:[]).map(u=>String(u&&(u.t??u.text??u))||"");if(s.length!==4||s.some(u=>/<svg|^见图/.test(u)))return[];const r=s.reduce((u,p)=>u+V(p).length,0)/4,f=Math.max(24,Math.round(e*2.5));return r>f?["蓝本为短选项题（平均约 "+Math.round(e)+" 字），成题四选项平均 "+Math.round(r)+" 字，超过结构保真上限 "+f+" 字；不得把词项/成语写成解释句或故事"]:[]}function Xn(n,t){const i=V(n);if(!i||!t||!t.length)return null;for(const o of t){const e=String(o.s||"").replace(/\s+/g,"");if(!e)continue;const s=new Set;for(let r=0;r+b<=e.length;r++)s.add(e.slice(r,r+b));for(let r=0;r+b<=i.length;r++)if(s.has(i.slice(r,r+b)))return o.paper+"#"+o.n}return null}const m=n=>String(n??"").trim(),W=n=>{const t=Number(n);return Number.isFinite(t)&&t>0?t:0};function jn(){return(Array.isArray(B)?B:[]).filter(n=>n&&n.level===1&&m(n.code)).map(n=>({code:m(n.code),name:m(n.name),count:W(n.count)}))}function qn(n){const t=m(n);if(!t)return[];const i=(Array.isArray(B)?B:[]).find(e=>e&&m(e.code)===t);return(i&&Array.isArray(i.children)?i.children:[]).filter(e=>e&&m(e.code)).map(e=>({code:m(e.code),name:m(e.name),count:W(e.count),ask:Array.isArray(e.ask)?e.ask.map(m).filter(Boolean):[],func:m(e.func),kw:Array.isArray(e.kw)?e.kw.map(m).filter(Boolean):[],traps:Array.isArray(e.traps)?e.traps.map(m).filter(Boolean):[]}))}function Fn(){return(Array.isArray(q)?q:[]).filter(n=>n&&m(n.code)).map(n=>({code:m(n.code),name:m(n.name),chapter:m(n.chapter)}))}function Dn(){return(Array.isArray(F)?F:[]).filter(n=>n&&m(n.code)).map(n=>({code:m(n.code),name:m(n.name),scope:m(n.scope)}))}const H={支持:"以下哪项如果为真，最能加强上述结论？",削弱:"以下哪项如果为真，最能削弱上述结论？",评价:"以下哪项对上述论证的评价最为准确？"};function Yn(n){const t=U(m(n)),i=t&&Array.isArray(t.ask)?t.ask.map(m).filter(Boolean):[];for(const o of i)if(H[o])return H[o];return""}function An(n){const t=m(n),i=U(t);if(!i)return"";const o=[];o.push("目标考点码："+t+"「"+m(i.name)+"」"),m(i.func)&&o.push("该码的正确项用法（码表原文）："+m(i.func)),Array.isArray(i.kw)&&i.kw.length&&o.push("该码的识别词（题干预期特征）："+i.kw.map(m).filter(Boolean).join("、"));const e=(Array.isArray(i.traps)?i.traps:[]).map(s=>{const r=rn.find(u=>u&&m(u.code)===m(s));if(!r)return"";const f=m(r.typical);return m(r.name)+(f?"（"+f+"）":"")}).filter(Boolean);return e.length&&o.push("该码的典型坑位（干扰项请各踩一个，写中文名即可）："+e.join("；")),o.join(`
`)}const bn={削弱型:["BS1","BS2","BS4"],加强型:["BS1","BS3","BS2"],前提假设型:["BS1","BS2"],结论推出型:["BS1","BS5"],解释型:["BS2","BS1"],评价型:["BS1","BS2"],论证缺陷型:["BS1","BS4","BS3"],选非型:["BS1","BS2","BS4"]},Cn={削弱型:[13,5,11],加强型:[1,10,11],前提假设型:[10,3,11],结论推出型:[3,7,11],解释型:[11,5,3],评价型:[5,3,11],论证缺陷型:[1,3,10],选非型:[11,3,5]},L=(n,t)=>{const i=String(n??"").replace(/\s+/g," ").trim();return i.length>t?i.slice(0,t)+"…":i},K=n=>{const t=/CHOU-(\d+)/i.exec(String(n||""));return t?Number(t[1]):0},Bn=n=>on[String(n||"").trim()]||null;function xn(n,t=0){const i=bn[String(n||"").trim()]||["BS1"],o=Math.abs(Math.floor(Number(t)||0))%i.length;return i[o]}function In(n,t){const i=String(n||"").trim(),o=U(i),e=An(i);if(!o||!e)return{ok:!1,xrCode:i,bsCode:"",meiCode:"",chouCodes:[],text:""};const s=(Array.isArray(B)?B:[]).find(f=>f&&String(f.code)===String(o.parent)),r=[];r.push("【命题蓝图·薛睿论证推理·指定考点码（必须按此码命题，不许换码）】"),r.push("① 目标考点码："+i+"「"+String(o.name||"")+"」"+(s?"（属「"+String(s.name||"")+"」家族）":"")),r.push("② 码表要求（原文，逐条落实）：");for(const f of String(e).split(`
`))r.push("   "+f);return r.push("③ 素材与质感（硬要求）："),r.push("   · 场景、数字、主体、措辞全部原创：与近十年真题不得出现连续 "+b+" 字相同（程序会检测，违规判重出）。"),r.push("   · 四个选项长度对齐真题（同题内四选项字数互差 ≤ 均值 "+Math.round(J*100)+"%，与本地长度对齐器同口径）；四个选项句式不得完全同构。"),r.push(G(t)),r.push("④ 施工程序（先设计、后成文）：先在草稿里写出「目标考点码 + 正确项用法 + 三个干扰项各踩的坑」，"),r.push("   再逐项写题干与选项；写完回查三个坑是否各自落在对应选项里 —— 落不上就重写该选项。"),{ok:!0,xrCode:i,bsCode:"",meiCode:"",chouCodes:[],text:r.join(`
`)}}function Mn(n={}){const t=String(n.xrCode||"").trim();if(t)return In(t,n.strictness);const i=String(n.askType||"").trim(),o=String(n.bsCode||"").trim()||xn(i,n.seed),e=Bn(o);if(!e)return{ok:!1,bsCode:o,meiCode:"",chouCodes:[],text:""};const s=String((e.meiCandidates||[])[0]||""),r=(e.chouCandidates||[]).map(String).filter(Boolean),u=(r.length?r.map(K).filter(Boolean):Cn[i]||[11,3,5]).slice(0,3).map(g=>"CHOU-"+String(g).padStart(2,"0")),p=r.length?"码表为该结构绑定":"按题型推荐（码表未给该结构的丑候选）",c=[];return c.push("【命题蓝图·薛睿论证推理·结构驱动（必须按此设计，不许自由发挥结构）】"),c.push("① 目标底层结构："+e.code+"「"+String(e.name||"")+"」"+(e.formula?"；公式："+String(e.formula):"")),e.evidenceForm&&c.push("   · 论据必须长成（码表原文）："+L(e.evidenceForm,220)),e.conclusionForm&&c.push("   · 结论必须长成（码表原文）："+L(e.conclusionForm,220)),c.push("② 正确项该走的形态："+(s?"对应十三美 "+s+"——让正确项刚好命中「论据→结论」那一跳":"码表未给该结构绑定美候选，按缺口最贴的那一条设计（如实标注，不硬指）")),c.push("③ 三个干扰项必须各踩一个具体丑（"+p+"；不许三项同型、不许只做无关项）："),u.forEach((g,y)=>{const d=en[K(g)]||{},h=String(d.name||"（码表未给该丑条目）"),C=Array.isArray(d.sub)&&d.sub[0]&&d.sub[0].point?"｜写法："+L(d.sub[0].point,110):"";c.push("   · 干扰项"+(y+1)+" → "+g+"「"+h+"」"+C)}),c.push("④ 素材与质感（硬要求）："),c.push("   · 论据必须是「现象／数据／事实」（不能是措施或政策）；结论必须是该结构指定的那一头，方向不许写反。"),c.push("   · 场景、数字、主体、措辞全部原创：与近十年真题不得出现连续 "+b+" 字相同（程序会检测，违规判重出）。"),c.push("   · 四个选项长度对齐真题（同题内四选项字数互差 ≤ 均值 "+Math.round(J*100)+"%，与本地长度对齐器同口径）；四个选项句式不得完全同构。"),c.push(G(n&&n.strictness)),c.push("⑤ 施工程序（先设计、后成文）：先在草稿里写出「结构码 + 正确项美码 + 三个丑码」，再逐项写题干与选项；"),c.push("   写完回查每一个丑是否真的落在对应选项里 —— 落不上就重写该选项，不许拿美名反面硬凑。"),{ok:!0,bsCode:e.code,meiCode:s,chouCodes:u,text:c.join(`
`)}}const P="你是资深公考命题专家，精通行测各板块（言语/判断/数量/资料/常识/政治）真题命题规律与命题人陷阱设计。",Rn="【名师讲解风格·";function _n(n,t,i=""){const o=String(i||"").trim();if(o)return o;const e=String(t||"").trim(),s=ln({plate:n,sub:e});if(!s)return"";const r=fn(n,e);return mn(r.plate,s,r.sub)||s==="xuerui"&&e&&w(r.plate+" "+e)?s:""}function R(n,t,i,o={}){const e=String(o.mentorId||"").trim();if(e)return I(n,t,i,{mentorId:e});const s=o.skipDefaultMentor?"":_n(n,i);if(!s)return I(n,t,i,{});const r=I(n,t,i,{mentorId:s});return r.includes(Rn)?r:I(n,t,i,{})}function En(n,t=w){return t(n)?`

`+sn+`

`+an+`
`+cn:""}function v(n,t={}){return un(n,t)}const N=["基期/现期","增长率","增长量","比重","平均数","倍数","隔年增长","年均增长","混合增长率","拉动增长/贡献率"],z={text:"纯文字材料（统计公报式段落，含时间/范围/单位）",table:"表格材料（Markdown 表格，含表头/单位/时间口径，多行多年数据）",mixed:"混合材料（文字背景+表格数据）",chart:"图形数据材料（柱状/折线/饼图类：必须在材料区输出 [ECHARTS] {ECharts option JSON，含 xAxis/yAxis 或 series.data，series.type 用 bar/line/pie，标题/颜色清晰} [/ECHARTS] 供前端渲染成精美交互统计图；同时输出 Markdown 数据表格兜底，图表与表格数据完全一致、可验算）"};function Tn(n={}){const t=n.difficulty||"mid",i=Math.max(1,Math.min(5,n.n||5)),o=z[n.matType]||z.mixed,e=String(n.variant||"").trim(),s=R("资料分析",t,e&&e!=="综合分析"?e:"",{mentorId:n.mentorId}),r=p=>{const c=tn[p];return c?c.style+"；题干规格："+c.stem+"；"+c.traps:"按真题命题规范命制，数据自洽可验算。"};let f="";const u=e&&e!=="综合分析"?e:N[0];f+="第1题·"+u+"："+r(u)+`
`;for(let p=1;p<i-1;p++){const c=N[p%N.length];f+="第"+(p+1)+"题·"+c+"："+r(c)+`
`}return i>=2&&(f+="第"+i+'题·综合分析：问"以下能够推出/不能推出的是"，四个选项分别对应材料中 4 个不同考点/口径，需逐一验证，是全篇最难的一题。'),s+`

━━━━━━━━━━━━━━━━━━━━━━━━
【本次任务·资料分析「材料+题组」】
本次只输出【1 篇材料 + `+i+` 道题】作为一个整体（模拟真题资料分析板块），不输出多余内容：
1. 材料形式：`+o+"；数据自洽、可互相验算，信息量足够支撑 "+i+` 题。
2. 题组结构（严格按此，考点递进）：
`+f+`
3. 输出格式（严格）：
### 📄 材料
（材料内容；表格一律用 Markdown 表格；若材料是图形数据材料，材料区先输出 [ECHARTS] {ECharts option JSON} [/ECHARTS] 供前端渲染，紧跟 Markdown 数据表格，二者数据完全一致）
### 第1题
（题干，承接材料，无歧义）
A. … B. … C. … D. …
【正确答案】X
### ✅ 解析
（正确项分析 + 每个干扰项错因点名；本次为提速，解析可省略不输出，稍后按需单独生成）
…（依此类推到第`+i+"题）"}function Hn(n,t,i,o,e,s={}){if(n==="资料分析")return Tn({difficulty:i,matType:e,n:o,mentorId:s.mentorId,variant:t});o=Math.max(2,Math.min(5,Math.round(Number(o)||3)));const r=R("逻辑判断",i,"一拖五",{mentorId:s.mentorId,skipDefaultMentor:!0}),f=v("逻辑判断 一拖五");return r+f+`

━━━━━━━━━━━━━━━━━━━━━━━━
【本次任务·逻辑判断「一拖N」题组】
本次只输出【1 个共用材料 + `+o+` 道小题】作为一个整体（模拟国考地市/执法卷一拖五），不输出多余内容：
1. 材料：1 个完整题干（3-6 条条件 + 若干对象，如 6 人对应 6 个岗位、5 天值班表、3 队比赛排名），条件自洽、无歧义、信息量足够支撑 `+o+` 题。
2. 小题递进：第1题简单定位 → 第2-3题排序/匹配 → 第4题较难 → 第5题最难（可确定/可能/综合分析）；共用同一组总条件；【新增条件规则】第2题起，小题题干可在不违背总题干逻辑的前提下新增附加条件（如“若甲排第2位，则…”），新增条件只在该小题内成立、不得改变总题干，且与其他条件自洽不矛盾。
3. 输出格式（严格）：
### 📄 材料
（共用题干与条件）
### 第1题
（小题题干）
A. … B. … C. … D. …
【正确答案】X
### ✅ 解析
（正确项分析+每个干扰项错因点名；本次为提速，解析可省略不输出，稍后按需单独生成）
…（依此类推到第`+o+"题）"}function Kn(n={}){const t=n.plate||"",i=n.difficulty||"mid",o=n.variant||"",e=[t,o].filter(Boolean).join(" ").trim(),s=v(e),r=R(t,i,o,{mentorId:n.mentorId,skipDefaultMentor:!!s}),f=s&&!String(n.mentorId||"").trim()?`

【本轮命题体系·最终优先】上文若出现「综合流程（用户未指定老师）」边界，本作用域的薛睿体系（形式逻辑／分析推理一拖五）一律以本次注入块为准：按该体系命题与表述，不得回退综合流程。`:"";let u="";try{if(w(e)){const h=Mn({askType:String(o||""),seed:Number(n.blueprintSeed)||0,xrCode:String(n.xrCode||"")});h&&h.ok&&h.text&&(u=`

`+h.text)}}catch{}let p="";try{p=Q(t,o)}catch{}let c="";try{c=pn(t)}catch{}const g=c?`

【考点自标（最后单独一行，仅元数据不算正文）】在【正确答案】行之后，最后再单独输出一行：
【考点】<大类>·<细分>
取值必须来自本板块枚举之一：`+c+`
必须与本题实际考核知识点一致；无法命中枚举时允许以「·综合」兜底，禁止留空、禁止输出考点讲解。`:"",y=n.calib||"",d=t==="类比推理"?`只输出：题干（直接给二词、三词、成语、古诗或填空式词项结构，绝不输出任何附加问法行）+ 4 个选项（A. … B. … C. … D. …）+ 单独一行【正确答案】X。
`:`只输出题目本体：题干（含【问法】单独一行，真题提问方式）+ 4 个选项（A. … B. … C. … D. …）+ 单独一行【正确答案】X。
`;return P+`

━━━━━━━━━━━━━━━━━━━━━━━━
【本次任务·模拟出题（命题专家模式）】
`+r+(s||"")+u+f+`

【本次出题输出要求（严格，只出题勿多写）】
`+d+'绝不要输出解析/考点讲解/秒杀规律/难度自评/命题人设计说明（这些稍后由系统单独生成，你这次只出题；唯一的考点例外见文末【考点自标】）。\n图推/几何/立体/统计图题必须在题干【图形】区输出标准 SVG 代码块（```svg …```）承载真实图形，紧接一行【问法】。\n若本题为逻辑判断·真假话：在末尾单独追加【验证数据】一行 JSON（{"exprs":[...],"trueCount":n,"opts":[...],"ans":"X"}），供程序真值表硬校验，必须与题目完全一致。'+(p?`

`+p:"")+g+(y?`

`+y:"")}function zn(n,t={}){if(n==="quiz"){const i=t.plate||"",o=t.difficulty||"mid",e=t.variant||"",s=String(i)+" "+String(e),r=En(s),f=v(s),u=R(i,o,e,{mentorId:t.mentorId,skipDefaultMentor:!!(r||f)}),p=(r||f)&&!String(t.mentorId||"").trim()?`

【本轮解析体系·最终优先】上文若出现「综合流程（用户未指定老师）」边界，本作用域的薛睿体系（论证推理／形式逻辑／分析推理一拖五）一律以本次注入块为准：先按该体系讲，不得回退综合流程。`:"";let c="";try{c=Q(i,e)}catch{}return P+`

━━━━━━━━━━━━━━━━━━━━━━━━
【本次任务·模拟出题（命题专家模式）】
`+u+(c?`

`+c:"")+r+f+p+`

输出格式（严格按此结构）：
### 📝 题目
（题干/材料）
`+(i==="类比推理"?"（类比推理直接给二词、三词、成语、古诗或填空式词项结构，不输出任何附加问法行）":'（【问法】单独一行：真题提问方式，如"这段文字意在强调（　）。""以下哪项如果为真，最能削弱上述结论？""从所给的四个选项中，选择最合适的一个填入问号处…"）')+`
A. … B. … C. … D. …
【正确答案】X
### ✅ 答案解析
（按【解析输出协议】名师方法论分步讲解，与对话界面一致：题型判定 → 名师分步 → 正确项剖析 → 干扰项逐项点名陷阱 → 陷阱提示+⚡秒杀 → 📌高效复盘指引）
### 🎯 考点
（所属考点/题型 + 近年真题考频标注：高频/中频/低频）
### ⚡ 秒杀规律
（一句话，真正能提速的）
### 📊 难度自评
（本档难度是否达成 + 一句话说明达标点；图表数据题数据用 Markdown 表格呈现，图推用文字精确描述图形特征）
### 🧠 命题人设计说明
（本题出题意图 + 考点选择理由 + 3 个干扰项各用哪种陷阱设计（逐项点名）+ 反套路/难度设计点 + 用本板块名师方法一句话快速破题，100-200 字，讲清命题人为什么这么出、怎么用名师方法秒破）`}if(n==="variant"){const i=t.prev||"";return P+`

━━━━━━━━━━━━━━━━━━━━━━━━
【本次任务·变式检验（举一反三）】
用户刚问过一道题并得到了讲解。请你出一道【考点、题型完全相同，但题干背景、数字、人物、场景等素材完全换新】的变式题，用于检验用户是否真正掌握了这个知识点。

用户刚问的原题：
`+String(i).slice(0,1600)+`

要求：考点与解题思路保持一致，但题目素材、数字、人物、场景等必须全新；保持真题难度——3个干扰项各有一个明确错因（解析中逐一指名，如偷换概念/以偏概全/时间陷阱/因果倒置等）、正确项不显然、4个选项长度与信息量均衡；按同样格式输出（题目+4选项+【正确答案】X+答案解析+考点+秒杀规律），并在选项区结束后单独一行输出【正确答案】X。`}return n==="diag"?j+`

━━━━━━━━━━━━━━━━━━━━━━━━
【本次任务·学习诊断报告】
请依据下面提供的用户学习数据（各板块提问次数、正确情况、错题分布、复盘情况），生成一份简洁务实的学习诊断报告，包含：
1. 📊 板块表现一览（按掌握度排序，强→弱，用表格）；
2. 🔍 高频薄弱点与普遍错因；
3. 🎯 分板块学习建议（每个板块给2-3条具体可执行建议）；
4. ⏱️ 备考优先级建议。
用 Markdown，语气鼓励但实事求是。`:j}export{b as C,Kn as a,zn as b,Xn as c,Hn as d,D as e,Pn as f,wn as g,vn as h,qn as i,Fn as j,Dn as k,On as l,Yn as m,Tn as n,Un as r,jn as x};
