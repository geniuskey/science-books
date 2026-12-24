// SciBook 조작 테스트 (Playwright). 시뮬레이터·드릴을 고친 뒤 로컬에서 돌린다(CI에는 넣지 않는다).
//   node tools/fuzz.mjs [http://localhost:8000] [경로 정규식]
// 모든 시뮬레이터·미니·드래그 숫자의 슬라이더 양 끝과 무작위 값, 선택 상자, 버튼을 눌러 보고
//   · JS 오류, 화면·캔버스 글자의 NaN/undefined/Infinity
//   · 드릴 300문씩: 유한한 답, 풀이의 수식 오류, 겹친 부호(+ -3), 부동소수점 찌꺼기(0.30000000004)
//   · 연습문제: data-answer를 그대로 넣었을 때 정답으로 채점되는지
//   · 렌더되지 않은 수식을 찾는다.
// SB_CDN_DIR은 smoke.mjs와 같다(기본: 저장소의 node_modules).
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
const base = process.argv[2] || "http://localhost:8000", filter = process.argv[3] || "";
const root = process.env.SB_ROOT || path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const cdn = process.env.SB_CDN_DIR || path.join(root, "node_modules");
const pages = [];
for (const d of fs.readdirSync(root)) {
  if (!fs.existsSync(path.join(root, d, "course.json")) && d !== "color") continue;
  for (const f of fs.readdirSync(path.join(root, d, "chapters"))) if (f.endsWith(".html")) pages.push(`${d}/chapters/${f}`);
}
const q=pages.filter(p=>new RegExp(filter).test(p)); const res={};
const b=await chromium.launch();
async function one(p, retry = true){
  const width=1100; const ctx=await b.newContext({viewport:{width,height:900}}); const page=await ctx.newPage(); const errs=new Set();
  page.on("pageerror",e=>errs.add("pageerror: "+e.message+" "+(e.stack||"").split("\n")[1])); page.on("console",m=>{if(m.type()==="error"&&!/net::|favicon/.test(m.text()))errs.add("console: "+m.text().slice(0,200))});
  let dropped=false; page.on("requestfailed",r=>{if(r.url().startsWith(base))dropped=true});page.on("dialog",d=>d.dismiss());
  await page.route(/^https:\/\//,r=>{const m=/\/npm\/(katex|three)@[^/]+\/(.*)$/.exec(r.request().url()); if(m&&fs.existsSync(path.join(cdn,m[1],m[2])))return r.fulfill({path:path.join(cdn,m[1],m[2]),contentType:m[2].endsWith("css")?"text/css":"application/javascript"}); return r.fulfill({status:200,body:"",contentType:r.request().url().includes("css")?"text/css":"application/javascript"})});
  await page.route(/engine\/js\/scibook\.js/,r=>r.fulfill({contentType:"application/javascript",body:fs.readFileSync(root+"/engine/js/scibook.js","utf8")+"\n;(()=>{const o=SB.drill;window.__dr=[];SB.drill=(id,g)=>{window.__dr.push([id,g]);return o(id,g)}})();"}));
  await page.addInitScript(()=>{window.__bad=new Set();const P=CanvasRenderingContext2D.prototype,re=/NaN(?!\s*(?:[₀-₉\dA-Z<(]|e⁻))|undefined|Infinity|\[object|null/;for(const k of["fillText","strokeText"]){const o=P[k];P[k]=function(t,...a){if(re.test(String(t)))window.__bad.add(`canvas#${this.canvas.id}: ${t} @${window.__act||""}`);return o.call(this,t,...a)}}});
  try{
    await page.goto(`${base}/${p}`,{waitUntil:"load",timeout:60000}); await page.waitForTimeout(1200);
    const r=await page.evaluate(async()=>{
      const bad=window.__bad,re=/NaN(?!\s*(?:[₀-₉\dA-Z<(]|e⁻))|undefined|Infinity|\[object/; const wait=ms=>new Promise(r=>setTimeout(r,ms));
      const chk=(el,a)=>{const v=el.closest(".sim,.mini,.tangle,.hero-live,.predict,.steps")||el.parentElement;if(!v)return;const t=v.innerText||"";const m=re.exec(t);if(m&&!/ΔNaN/.test(t))bad.add(`${v.id||v.className}: …${t.slice(Math.max(0,m.index-40),m.index+30).replace(/\s+/g," ")}… @${a}`)};
      document.querySelectorAll(".locked").forEach(e=>e.classList.remove("locked"));
      const boxes=[...document.querySelectorAll(".sim,.mini,.tangle,.hero-live,.steps")];
      for(const bx of boxes){
        bx.scrollIntoView({block:"center"}); 
        const rs=[...bx.querySelectorAll("input[type=range]")];
        const set=(r,v)=>{window.__act=`${r.id}=${v}`;r.value=v;r.dispatchEvent(new Event("input",{bubbles:true}));r.dispatchEvent(new Event("change",{bubbles:true}));chk(r,window.__act)};
        for(const r of rs){const o=r.value;set(r,r.min);set(r,r.max);set(r,o)}
        for(const v of["min","max"]){for(const r of rs)set(r,r[v]);await wait(30)}
        for(const s of bx.querySelectorAll("select")){const o=s.value;for(const op of s.options){window.__act=`${s.id}=${op.value}`;s.value=op.value;s.dispatchEvent(new Event("input",{bubbles:true}));s.dispatchEvent(new Event("change",{bubbles:true}));chk(s,window.__act)}s.value=o;s.dispatchEvent(new Event("change",{bubbles:true}))}
        for(const c of bx.querySelectorAll("input[type=checkbox]"))for(let i=0;i<2;i++){window.__act=`chk ${c.id}`;c.click();chk(c,window.__act)}
        const bt=[...bx.querySelectorAll("button")].slice(0,40);
        for(let k=0;k<2;k++)for(const x of bt){if(!x.isConnected||x.disabled)continue;window.__act=`btn ${x.id||x.textContent.trim()}`;x.click();chk(x,window.__act)}
        await wait(60);chk(bx.firstElementChild||bx,"after");
        for(let i=0;i<6;i++)for(const r of rs)set(r,+r.min+Math.random()*(r.max-r.min));
        await wait(30);
        for(const t of bx.querySelectorAll(".tn"))for(const k of["Home","End","ArrowLeft","ArrowRight"]){window.__act=`tn ${t.dataset.var} ${k}`;t.dispatchEvent(new KeyboardEvent("keydown",{key:k,bubbles:true}));chk(t,window.__act)}
      }
      const fail=[];
      document.querySelectorAll(".problem").forEach((p,i)=>{const inp=[...p.querySelectorAll(".prob-ans input")];if(!inp.length)return;const isT=p.dataset.text!=null,a=isT?[p.dataset.text.split("|")[0]]:p.dataset.answer.split(";");inp.forEach((x,k)=>x.value=(a[k]||"").trim());p.querySelector(".prob-ans .btn.primary").click();if(!p.classList.contains("solved"))fail.push(`problem ${i+1} rejects its answer ${p.dataset.answer||p.dataset.text}`);});
      const dr=[];
      for(const[id,g]of window.__dr||[]){let n=0;const S=new Set();for(let i=0;i<300;i++){let c;try{c=g()}catch(e){S.add("throws "+e.message);continue}
        const A=[].concat(c.answer);if(A.some(x=>typeof x!=="number"||!isFinite(x)))S.add("answer "+JSON.stringify(A)+" q="+c.q.slice(0,120));
        const L=[].concat(c.label||[]).length;if(A.length>1&&L!==A.length)S.add(`labels ${L}/${A.length}`);
        const T=[].concat(c.tol??[]);if(T.length>1)S.add("tol array");
        for(const h of[c.q,c.sol||"",...[].concat(c.label||[],c.unit||[])]){if(re.test(h))S.add("NaN text: "+h.replace(/<[^>]+>/g," ").slice(0,150));
          if(/\d\.\d*0000000|\d\.\d*999999/.test(h))S.add("float noise: "+(/.{20}\d\.\d*(0000000|999999)\d*/.exec(h)||[h.slice(0,99)])[0]);
          if(/[-−]\s*[-−]\d|\+\s*[-−]\d/.test(h.replace(/<[^>]+>/g,"")))S.add("double sign: "+(/.{0,30}([-−]\s*[-−]\d|\+\s*[-−]\d).{0,10}/.exec(h)||[""])[0]);
          const d=document.createElement("div");d.innerHTML=h;const t=d.textContent;const ms=[...t.matchAll(/\\\(([\s\S]*?)\\\)|\$\$([\s\S]*?)\$\$/g)];
          if((t.match(/\\\(/g)||[]).length!==(t.match(/\\\)/g)||[]).length)S.add("unbalanced: "+t.slice(0,150));
          if(i<40&&window.katex)for(const m of ms){try{katex.renderToString(m[1]||m[2],{throwOnError:true,strict:false})}catch(e){S.add("katex: "+e.message.slice(0,150))}}
          if(/(^|[^\\a-zA-Z])(Delta|frac|text|ce|cdot|times)\{/.test(t))S.add("lost backslash: "+t.slice(0,120));
          if(/\t|\f|\x08/.test(t.replace(/\n\s*/g,"")))S.add("ctrl char: "+JSON.stringify(t.slice(0,150)));
        }}
        if(S.size)dr.push(id+": "+[...S].slice(0,5).join(" || "))}
      const red=[...document.querySelectorAll(".katex-error,.katex [style*='#cc0000'],.katex [style*='color:red']")].map(e=>"katex red: "+e.textContent.slice(0,60));
      const txt=[...document.querySelectorAll("main p,main li,main td,main figcaption")].filter(e=>/\\\(|\\\)|\$\$/.test(e.innerText)).map(e=>"raw tex: "+e.innerText.slice(0,80));
      return[...bad,...fail,...dr,...new Set(red),...txt];
    });
    r.forEach(x=>errs.add(x));
  }catch(e){errs.add("FAIL "+e.message.slice(0,300))}
  await ctx.close(); if(dropped&&retry)return one(p,false); /* 서버가 요청을 놓치면 한 번 다시 */ if(errs.size)res[p]=[...errs]; console.log(`${errs.size ? "✗" : "✓"} ${p}${[...errs].slice(0, 12).map((e) => "\n    " + e).join("")}`);
}
await Promise.all([...Array(5)].map(async()=>{while(q.length)await one(q.shift())}));
await b.close();
process.exit(Object.keys(res).length ? 1 : 0);
