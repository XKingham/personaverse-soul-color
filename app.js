"use strict";(()=>{var b={quiz:{quizId:"soul-color",version:"1.0.0",title:"你的灵魂代表色",theme:"color-poetry",dimensions:["warmth","clarity","depth"],dimensionLabels:{warmth:"温度感",clarity:"明快感",depth:"层次感"},questions:[{id:"q01",prompt:"清晨照进房间的一束光，你希望它带来？",options:[{id:"q01_o1",label:"明亮清晰，让一天有个爽快开场",weights:{warmth:1,clarity:.5,depth:.5}},{id:"q01_o2",label:"温暖柔和，像有人轻轻问候",weights:{warmth:.5,clarity:1,depth:.5}},{id:"q01_o3",label:"一点幽深的影子，留着想象空间",weights:{warmth:.5,clarity:.5,depth:0}},{id:"q01_o4",label:"均匀舒展，不急着定义心情",weights:{warmth:.5,clarity:.5,depth:.5}}]},{id:"q02",prompt:"挑一张明信片送给朋友，你会选？",options:[{id:"q02_o1",label:"带着暖意、像一段拥抱的画面",weights:{warmth:.5,clarity:.5,depth:1}},{id:"q02_o2",label:"有层叠纹理，值得多看几眼的设计",weights:{warmth:0,clarity:.5,depth:.5}},{id:"q02_o3",label:"配色克制，让文字成为主角",weights:{warmth:.5,clarity:.5,depth:.5}},{id:"q02_o4",label:"色彩明快、读一眼就觉得轻松的图案",weights:{warmth:.5,clarity:1,depth:.5}}]},{id:"q03",prompt:"你更喜欢哪种雨后景象？",options:[{id:"q03_o1",label:"倒影和云层交织出的深浅变化",weights:{warmth:.5,clarity:0,depth:.5}},{id:"q03_o2",label:"水珠慢慢落下，万物各归其位",weights:{warmth:.5,clarity:.5,depth:.5}},{id:"q03_o3",label:"云散后干净透亮的天空",weights:{warmth:1,clarity:.5,depth:.5}},{id:"q03_o4",label:"湿润空气里温柔的暖色灯光",weights:{warmth:.5,clarity:.5,depth:1}}]},{id:"q04",prompt:"如果给一段音乐选底色，你偏向？",options:[{id:"q04_o1",label:"留白很多，安静地展开",weights:{warmth:.5,clarity:.5,depth:.5}},{id:"q04_o2",label:"清亮的旋律，轻轻向前流动",weights:{warmth:1,clarity:.5,depth:.5}},{id:"q04_o3",label:"柔和的和声，听起来有人陪伴",weights:{warmth:.5,clarity:1,depth:.5}},{id:"q04_o4",label:"低沉而有回响，越听越有味道",weights:{warmth:.5,clarity:.5,depth:0}}]},{id:"q05",prompt:"哪种阅读时刻最让你舒展？",options:[{id:"q05_o1",label:"午后明亮的桌面，思路清清楚楚",weights:{warmth:.5,clarity:1,depth:.5}},{id:"q05_o2",label:"手边一杯热饮，房间有温度",weights:{warmth:.5,clarity:.5,depth:1}},{id:"q05_o3",label:"夜色安静，文字展开更多层次",weights:{warmth:0,clarity:.5,depth:.5}},{id:"q05_o4",label:"不被打扰，慢慢读到合适的地方",weights:{warmth:.5,clarity:.5,depth:.5}}]},{id:"q06",prompt:"给一束花选包装，你更喜欢？",options:[{id:"q06_o1",label:"柔软温暖，像一份认真心意",weights:{warmth:.5,clarity:.5,depth:1}},{id:"q06_o2",label:"质感丰富，纹理和深浅都耐看",weights:{warmth:.5,clarity:0,depth:.5}},{id:"q06_o3",label:"简单自然，保留花本身的样子",weights:{warmth:.5,clarity:.5,depth:.5}},{id:"q06_o4",label:"干净利落，颜色鲜明",weights:{warmth:1,clarity:.5,depth:.5}}]},{id:"q07",prompt:"你更偏爱怎样的天空？",options:[{id:"q07_o1",label:"薄暮渐深，颜色一层层变化",weights:{warmth:.5,clarity:.5,depth:0}},{id:"q07_o2",label:"阴天柔和，适合按自己的步调走",weights:{warmth:.5,clarity:.5,depth:.5}},{id:"q07_o3",label:"晴朗透亮，远处也看得清楚",weights:{warmth:1,clarity:.5,depth:.5}},{id:"q07_o4",label:"夕阳温柔，光落在熟悉的窗边",weights:{warmth:.5,clarity:1,depth:.5}}]},{id:"q08",prompt:"一幅抽象画最吸引你的地方是？",options:[{id:"q08_o1",label:"整体和谐，不喧哗也不空洞",weights:{warmth:.5,clarity:.5,depth:.5}},{id:"q08_o2",label:"清楚的线条和轻快的色块",weights:{warmth:.5,clarity:1,depth:.5}},{id:"q08_o3",label:"让人感到温和、愿意靠近的色调",weights:{warmth:.5,clarity:.5,depth:1}},{id:"q08_o4",label:"颜色交叠后产生的细节和回声",weights:{warmth:0,clarity:.5,depth:.5}}]},{id:"q09",prompt:"如果为一天选一个颜色词，你选？",options:[{id:"q09_o1",label:"晴朗、轻快、像刚打开窗",weights:{warmth:1,clarity:.5,depth:.5}},{id:"q09_o2",label:"暖意、柔软、像灯亮起来",weights:{warmth:.5,clarity:.5,depth:1}},{id:"q09_o3",label:"深沉、回旋、像故事还没说完",weights:{warmth:.5,clarity:0,depth:.5}},{id:"q09_o4",label:"安稳、舒展、像呼吸慢下来",weights:{warmth:.5,clarity:.5,depth:.5}}]},{id:"q10",prompt:"你希望朋友从你的礼物包装感受到？",options:[{id:"q10_o1",label:"被认真对待的温暖",weights:{warmth:.5,clarity:1,depth:.5}},{id:"q10_o2",label:"细节丰富，值得收藏回味",weights:{warmth:.5,clarity:.5,depth:0}},{id:"q10_o3",label:"自然舒适，没有多余负担",weights:{warmth:.5,clarity:.5,depth:.5}},{id:"q10_o4",label:"干净清爽，一眼就有好心情",weights:{warmth:1,clarity:.5,depth:.5}}]}],outcomes:[{id:"warmth_high",label:"暖阳杏色",prototype:{warmth:.85,clarity:.5,depth:.5},freeSummary:`你的色彩意象偏向温暖、明朗的靠近感。你可能喜欢把关心表达得具体，让日常的小事带着一点柔和的亮度。

比如给久未见面的朋友准备一张卡片，你可能先想到对方爱喝的那杯茶，再决定要写什么。杏色在这里借用的，就是这种能让人认出自己的小细节。

这是一种审美化的自我描述，不是对心理状态或个性的科学测量。`,posterTheme:"color-apricot"},{id:"warmth_low",label:"雾蓝留白",prototype:{warmth:.35,clarity:.5,depth:.5},freeSummary:`你偏爱清透、克制的画面，喜欢让信息和情绪都留一点空间。简洁不等于冷淡，而是你欣赏舒展的节奏。

可以为日常添一处柔和色彩，让清爽与温度相互照应。`,posterTheme:"color-mist"},{id:"clarity_high",label:"深海层纹",prototype:{warmth:.5,clarity:.85,depth:.5},freeSummary:`你容易被深浅交叠的质感吸引，喜欢有回味、值得重新观看的事物。安静的层次可能比第一眼的热闹更能打动你。

不用把深沉理解成严肃；一件小小的明亮物品也能成为有趣的对照。`,posterTheme:"color-ocean"},{id:"clarity_low",label:"晴柚亮色",prototype:{warmth:.5,clarity:.35,depth:.5},freeSummary:`你喜欢清楚、轻快、带有行动感的色彩意象。明快能给你一种开始的提示，也让细小灵感更容易浮现。

留一点柔和的对比色，会让亮度更耐看，也让表达更有呼吸。`,posterTheme:"color-citrus"},{id:"depth_high",label:"暮紫回响",prototype:{warmth:.5,clarity:.5,depth:.8},freeSummary:`你偏爱有故事感的色彩，愿意在细节、纹理和不同情绪之间多停留。你的审美更像一段慢慢展开的旋律。

用熟悉的日常做底，会让这份丰富感更容易被自己享受。`,posterTheme:"color-violet"},{id:"depth_low",label:"原野薄荷",prototype:{warmth:.5,clarity:.5,depth:.3},freeSummary:`你喜欢自然、平和、不过度用力的画面。绿色调的想象为你提供一种舒缓的留白，也让简单事物显得清新。

给书桌换个样子时，你也许只想留一只装树枝的透明杯，把零碎物件收到抽屉里。清爽的感觉来自视线有了停靠的地方。

它不是性格判断，只是今天这组选择映出的趣味色彩。`,posterTheme:"color-mint"}]},description:"把你的内在气质调成一种颜色",edition:"免费在线版",resultArt:{warmth_high:"./result-art/warmth_high.webp?v=4a2c598b667109ef",warmth_low:"./result-art/warmth_low.webp?v=7cb4ea5592b7a061",clarity_high:"./result-art/clarity_high.webp?v=e7d48f03edb56528",clarity_low:"./result-art/clarity_low.webp?v=3af4e30554c303b7",depth_high:"./result-art/depth_high.webp?v=c88859c728644fb3",depth_low:"./result-art/depth_low.webp?v=dc0473dff51609ab"},directoryUrl:"https://xkingham.github.io/personaverse-hub/"};function U(e,t){return e<t?-1:e>t?1:0}function M(e,t,n){return e.reduce((o,a)=>{let l=t[a]-n[a];return o+l*l},0)}function x(e,t){let n=new Set(e.questions.map(s=>s.id)),a=Object.keys(t).filter(s=>!n.has(s));if(a.length)throw new Error(`Unknown question id: ${a.join(", ")}`);let l=e.questions.filter(s=>!(s.id in t));if(l.length)throw new Error(`Missing answers: ${l.map(s=>s.id).join(", ")}`);let i=Object.fromEntries(e.dimensions.map(s=>[s,0])),r={...i},m={...i};for(let s of e.questions){let p=new Set(s.options.map(d=>d.id)),g=s.options.find(d=>d.id===t[s.id]);if(!g||!p.has(t[s.id]))throw new Error(`Invalid option for question ${s.id}`);for(let d of e.dimensions){let w=s.options.map(u=>u.weights[d]);i[d]+=g.weights[d],r[d]+=Math.min(...w),m[d]+=Math.max(...w)}}return Object.fromEntries(e.dimensions.map(s=>{let p=m[s]-r[s];return[s,p===0?.5:Math.min(1,Math.max(0,(i[s]-r[s])/p))]}))}function k(e,t){if(!t.length)throw new Error("At least one outcome is required");let n=Object.keys(e);return t.map(o=>({outcome:o,distance:M(n,e,o.prototype)})).sort((o,a)=>o.distance-a.distance||U(o.outcome.id,a.outcome.id))[0].outcome}var _=e=>Math.round(e*100);function H(e,t){let n=Object.keys(e);return{overall:_(1-Math.sqrt(M(n,e,t)/n.length)),dimensions:n.map(o=>({id:o,answer:_(e[o]),reference:_(t[o]),similarity:_(1-Math.abs(e[o]-t[o]))}))}}function E(e){return e.trim().split(/\r?\n\s*\n/).map(t=>t.trim()).filter(Boolean)}var R={coral:"#edb09c",apricot:"#efc5a1",indigo:"#b6c3e5",ink:"#a6b3be",mint:"#bdd9c5",citrus:"#eed693",violet:"#d4c3e5",mist:"#cbd8dc",ocean:"#a7ccdb",rose:"#e6b8c2"};function q(e){return R[e.split("-").pop()??""]??R.coral}async function z(e,t,n,o=1){if(n)try{await n.decode()}catch{throw new Error("插画加载失败，请刷新页面后再生成海报。")}let a=document.createElement("canvas"),l=1080,i=1350;a.width=Math.round(l*o),a.height=Math.round(i*o);let r=a.getContext("2d");if(!r)throw new Error("此浏览器无法生成海报。");if(r.scale(a.width/l,a.height/i),r.fillStyle="#f5f1e8",r.fillRect(0,0,l,i),r.fillStyle="#202b3b",r.font="600 34px sans-serif",r.fillText("personaverse",88,112),r.font="30px sans-serif",r.fillText(e,88,212,904),r.fillStyle=q(t.posterTheme),n){let d=Math.max(904/n.naturalWidth,525/n.naturalHeight),w=904/d,u=525/d;r.drawImage(n,(n.naturalWidth-w)/2,(n.naturalHeight-u)/2,w,u,88,260,904,525),r.fillRect(88,785,904,16)}else r.beginPath(),r.arc(540,547,237,0,Math.PI*2),r.fill(),r.strokeStyle="#586473",r.lineWidth=3,r.beginPath(),r.ellipse(540,547,309,155,-.42,0,Math.PI*2),r.stroke(),r.fillStyle="#202b3b",r.textAlign="center",r.font="600 116px serif",r.fillText(Array.from(t.label)[0],540,583);r.fillStyle="#202b3b",r.textAlign="center",r.font="600 65px sans-serif",r.fillText(t.label,540,890,904),r.textAlign="left",r.font="32px sans-serif";let m=[],s="";for(let p of E(t.freeSummary)[0]??"")s&&r.measureText(s+p).width>895&&(m.push(s),s=""),s+=p;s&&m.push(s);for(let[p,g]of m.slice(0,5).entries()){let d=p===4&&m.length>5;r.fillText(d?g.slice(0,-1)+"…":g,88,991+p*50)}return r.font="24px sans-serif",r.fillText("仅供娱乐 · 每个人都有很多面",88,1262),a}async function P(e,t,n){let o=await z(e,t,n);return new Promise((a,l)=>{o.toBlob(i=>i?a(i):l(new Error("海报导出失败。")),"image/png")})}var C=`
  <section class="poster-preview" id="poster-preview" aria-labelledby="poster-title" hidden>
    <h2 id="poster-title" tabindex="-1">分享海报</h2>
    <p data-poster-status role="status"></p>
    <img data-poster-image alt="测评结果分享海报" width="1080" height="1350" hidden>
    <div class="poster-actions" data-poster-actions hidden>
      <a class="demo-primary" data-poster-download>下载 PNG</a>
      <button type="button" class="demo-secondary" data-poster-share hidden>分享图片</button>
      <a class="demo-secondary" data-poster-open target="_blank" rel="noopener noreferrer">打开原图</a>
    </div>
  </section>
`;function O(e,t,n,o,a){let l=e.querySelector("[data-poster]"),i=e.querySelector("#poster-preview"),r=i.querySelector("#poster-title"),m=i.querySelector("[data-poster-status]"),s=i.querySelector("[data-poster-image]"),p=i.querySelector("[data-poster-actions]"),g=i.querySelector("[data-poster-download]"),d=i.querySelector("[data-poster-open]"),w=i.querySelector("[data-poster-share]"),u;return l.addEventListener("click",async()=>{if(i.hidden=!1,l.setAttribute("aria-expanded","true"),r.focus(),!u){l.disabled=!0,m.textContent="正在生成海报…";try{let y=await P(n,o,a);if(!i.isConnected)return;if(u=URL.createObjectURL(y),s.src=u,s.hidden=!1,g.href=u,g.download=`personaverse-${t}.png`,d.href=u,p.hidden=!1,m.textContent="可下载 PNG，或长按图片保存。",typeof navigator.canShare=="function"&&typeof navigator.share=="function"){let L=[new File([y],g.download,{type:"image/png"})];navigator.canShare({files:L})&&(w.hidden=!1,w.addEventListener("click",async()=>{try{await navigator.share({files:L})}catch(T){T instanceof DOMException&&T.name==="AbortError"||(m.textContent="暂时无法分享，请下载 PNG 或长按图片保存。")}}))}}catch(y){m.textContent=u?"可下载 PNG，或长按图片保存。":y instanceof Error?y.message:"海报生成失败，请再试一次。"}finally{l.disabled=!1}}}),()=>{u&&URL.revokeObjectURL(u)}}var{quiz:f,description:W,edition:v,resultArt:A,directoryUrl:j}=b,h=(()=>{let e=document.querySelector("#app");if(!e)throw new Error("Demo root element is missing");return e})(),c=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),I=j?`<a class="demo-directory" href="${c(j)}">全部测评 <span aria-hidden="true">↗</span></a>`:"";function S(){let e=q(f.outcomes[0].posterTheme);h.innerHTML=`
    <header class="demo-header">
      <a class="demo-brand" href="./index.html" aria-label="测评首页"><span class="demo-mark" aria-hidden="true">P</span> PersonaVerse</a>
      <div class="demo-header-actions">${I}<span class="demo-badge">${v}</span></div>
    </header>
    <main class="demo-shell quiz-welcome">
      <div class="welcome-copy">
        <p class="welcome-details">${f.questions.length} 道单选题 · 约 2 分钟</p>
        <h1>${c(f.title)}</h1>
        <p class="welcome-description">${c(W)}。</p>
        <button type="button" class="demo-primary welcome-start" data-quiz="${c(f.quizId)}">开始测评 <span aria-hidden="true">→</span></button>
        <p class="welcome-details">无需注册 · 免费查看基础结果</p>
      </div>
      <div class="welcome-illustration" aria-hidden="true">
        <div class="welcome-ring"></div>
        <div class="welcome-core" style="background-color:${e}"></div>
      </div>
    </main>
    <footer class="demo-footer">结果仅供娱乐和自我观察。</footer>`,h.querySelector("[data-quiz]").addEventListener("click",()=>$(f))}function $(e,t=0,n={}){let o=e.questions[t];h.innerHTML=`
    <header class="demo-header"><button type="button" class="demo-back" data-home>← 返回测评首页</button><span class="demo-brand">personaverse</span><span class="demo-badge">${v}</span></header>
    <main class="demo-question"><div class="demo-step">${c(e.title)} <span>问题 ${t+1} / ${e.questions.length}</span></div><div class="demo-progress"><span style="width:${Math.round((t+1)/e.questions.length*100)}%"></span></div><div class="demo-eyebrow">QUESTION ${String(t+1).padStart(2,"0")}</div><h1>${c(o.prompt)}</h1><div class="demo-options">${o.options.map((a,l)=>`<button type="button" class="demo-option ${n[o.id]===a.id?"chosen":""}" data-option="${c(a.id)}" aria-pressed="${n[o.id]===a.id}"><span>${String.fromCharCode(65+l)}</span>${c(a.label)}</button>`).join("")}</div><p class="demo-error" role="alert" aria-live="polite"></p><div class="demo-controls"><button type="button" class="demo-secondary" data-prev ${t===0?"disabled":""}>← 上一题</button><button type="button" class="demo-primary" data-next>${t===e.questions.length-1?"查看我的结果":"下一题"} →</button></div><p class="demo-hint">没有标准答案。选那个最像此刻的你就好。</p></main><footer class="demo-footer">${v} · 答案只在当前页面内使用</footer>`,h.querySelectorAll("[data-option]").forEach(a=>a.addEventListener("click",()=>{n[o.id]=a.dataset.option,h.querySelectorAll("[data-option]").forEach(l=>{l.classList.remove("chosen"),l.setAttribute("aria-pressed","false")}),a.classList.add("chosen"),a.setAttribute("aria-pressed","true"),h.querySelector(".demo-error").textContent=""})),h.querySelector("[data-prev]")?.addEventListener("click",()=>{t>0&&$(e,t-1,n)}),h.querySelector("[data-next]")?.addEventListener("click",()=>{if(!n[o.id]){h.querySelector(".demo-error").textContent="先选一个答案，再继续吧。";return}if(t<e.questions.length-1){$(e,t+1,n);return}let a=x(e,n),l=k(a,e.outcomes);B(e,l,a)}),h.querySelector("[data-home]")?.addEventListener("click",S)}function V(e,t,n){return`<section class="match-details" aria-labelledby="match-title">
    <h2 id="match-title">各维度对照</h2>
    <p class="match-note">分数以 100 为满分。${n?"人物原型参考分由本站根据公开事迹设定。":"原型参考分由本站设定。"}</p>
    <table class="match-table" aria-label="作答与匹配原型的各维度分数">
      <thead><tr><th scope="col">维度</th><th scope="col">你的分数</th><th scope="col">原型分数</th><th scope="col">相似度</th></tr></thead>
      <tbody>${t.dimensions.map(({id:o,answer:a,reference:l,similarity:i})=>`<tr>
        <th scope="row">${c(e.dimensionLabels?.[o]??o)}${e.dimensionDescriptions?.[o]?`<small>${c(e.dimensionDescriptions[o])}</small>`:""}</th>
        <td>${a}</td><td>${l}</td><td>${i}%</td>
      </tr>`).join("")}</tbody>
    </table>
    <details class="match-method"><summary>相似度怎么算</summary>
      <p>维度相似度是满分减去该维度的绝对分差。整体相似度是满分减去所有维度分差的均方根，各维度等权。先计算再四舍五入，整体值以百分比显示。</p>
    </details>
  </section>`}function B(e,t,n){let o=q(t.posterTheme),a=Object.hasOwn(A,t.id)?A[t.id]:void 0,l=H(n,t.prototype),i=t.evidence;h.innerHTML=`
    <header class="demo-header">
      <button type="button" class="demo-back" data-home>← 返回测评首页</button>
      <div class="demo-header-actions">${I}<span class="demo-badge">${v}</span></div>
    </header>
    <main class="demo-result" style="--result-tone:${o}">
      <div class="demo-result-row">
        <div class="demo-result-heading">
          <p class="demo-result-kicker">${c(e.title)} · 测评结果</p>
          <h1 tabindex="-1">${c(t.label)}</h1>
          <p class="match-overview"><strong data-overall-match>${l.overall}%</strong><span>整体相似度</span></p>
        </div>
        ${a?`<figure class="demo-result-art" aria-hidden="true">
          <img data-result-art src="${c(a)}" width="768" height="512" alt="">
        </figure>`:""}
        <div class="demo-result-copy">
          <div class="demo-summary">${E(t.freeSummary).map(s=>`<p>${c(s)}</p>`).join("")}</div>
          ${i?`<p class="match-evidence">${c(i.note)} <a href="${c(i.url)}" target="_blank" rel="noopener noreferrer">${c(i.label)} ↗</a></p>`:""}
          <p class="demo-caveat">结果仅供娱乐和自我观察。</p>
          <button type="button" class="demo-primary" data-poster aria-controls="poster-preview" aria-expanded="false">保存或分享海报 ↓</button>
        </div>
      </div>
      ${C}
      ${V(e,l,!!i)}
      
    </main>
    <footer class="demo-footer">${v} · 不会上传你的答案 <span>© 2026 PersonaVerse</span></footer>`;let r=h.querySelector("[data-result-art]"),m=O(h,e.quizId,e.title,t,r);window.scrollTo(0,0),h.querySelector(".demo-result h1")?.focus({preventScroll:!0}),h.querySelector("[data-home]")?.addEventListener("click",()=>{m(),S()})}S();})();
