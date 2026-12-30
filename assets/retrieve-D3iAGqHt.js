import{n as f,C as a}from"./cards-index-Bij3SORT.js";const p=["花生十三","张弓","郭熙","雨菲","李陈","刘义恒","文姐","陈怀安","巾神","小P","13美","13丑","3+3"],S=new Set(["逻辑判断","论证推理","形式逻辑","分析推理","一拖五"]),c=/(削弱|加强|支持|前提|假设|解释|评价|选非|推出|结论|论证|论据|真假话|真话假话|矛盾|逆否|箭头|形式逻辑|三段论|除非|德摩根|一拖五|分析推理|排序|分组|绑定|隔离|代入排除|由因推果|由果推因|搭桥|切断|因果倒置|另有他因|定海神针)/;function d(e,n){const i=String(e??"").trim();return S.has(i)?!0:f(i)!=="判断推理"?!1:c.test(String(n??""))}function m(e,n,i){const t=Array.isArray(e)?e:[];return d(n,i)?t.filter(o=>!p.some(l=>String(o&&o.source||"").includes(l))):t}function $(e,n,i=4){const t=String(n||"");if(!t)return[];const o=f(e);return m(a.filter(r=>r.plate===o),e,n).map(r=>({c:r,s:(r.type&&t.includes(r.type)?3:0)+r.signs.reduce((s,u)=>s+(t.includes(u)?2:0),0)+r.traps.reduce((s,u)=>s+(t.includes(u)?1:0),0)})).filter(r=>r.s>0).sort((r,s)=>s.s-r.s).slice(0,i).map(r=>r.c)}function C(e){return!e||!e.length?"":`
【本题型知识卡（仅作校验与补充；若与当前名师专属方法链冲突，一律以名师方法链为准）】
`+e.map(n=>`▸ ${n.type}（来源:${n.source}）
  识别:${n.signs.join(" / ")}
  步骤:${n.steps.join(" → ")}`+(n.formula?`
  公式:${n.formula}`:"")+`
  陷阱:${n.traps.join("；")}`+(n.detail?`
  详解:${n.detail.slice(0,220)}`:"")+(n.tip?`
  秒杀:${n.tip}`:"")).join(`
`)+`
`}export{p as OTHER_TEACHER_NAMES,m as filterByXueruiSource,d as isXueruiLogicScope,C as renderCards,$ as retrieveCards};
