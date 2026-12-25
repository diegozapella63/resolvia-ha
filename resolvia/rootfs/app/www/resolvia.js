/* ResolvIA · Lit (BSD-3), Lucide icons (ISC), Barlow & Barlow Condensed (OFL) */
window.litDisableBundleWarning=true;
(()=>{(()=>{if(typeof window>"u"||window.__selectSheet)return;let o=window.__selectSheet={theme:null,icon:null,isOpen:()=>!!e},e=null,t=8,a=0,s=null,i=`
select:not([multiple]){pointer-events:none}
.ss-wrap{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;font-family:var(--ss-font);-webkit-tap-highlight-color:transparent}
dialog.ss-wrap{width:auto;height:auto;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;color:inherit;overflow:visible}
dialog.ss-wrap:modal{overscroll-behavior:contain}
dialog.ss-wrap::backdrop{background:transparent;overflow:hidden;overscroll-behavior:contain}
.ss-back{position:absolute;inset:0;background:var(--ss-scrim);opacity:0;transition:opacity .18s}
.ss-sheet{position:relative;box-sizing:border-box;width:100%;max-width:560px;max-height:min(72vh,640px);max-height:min(72dvh,640px);display:flex;flex-direction:column;background:var(--ss-bg);color:var(--ss-fg);border-radius:28px 28px 0 0;box-shadow:0 -8px 32px rgba(0,0,0,.25);transform:translateY(100%);transition:transform .2s cubic-bezier(.2,.8,.2,1);padding-bottom:env(safe-area-inset-bottom)}
.ss-wrap.out{pointer-events:none}
.ss-wrap.in .ss-back{opacity:1}
.ss-wrap.in .ss-sheet{transform:none}
.ss-grab{width:40px;height:4px;border-radius:2px;background:var(--ss-line2);margin:10px auto 2px;flex:none}
.ss-head{display:flex;align-items:center;gap:10px;padding:6px 10px 8px 16px;flex:none}
.ss-ic{display:grid;place-items:center;flex:none;width:32px;height:32px;border-radius:9px;background:var(--ss-soft);color:var(--ss-a)}
.ss-ic svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ss-head b{flex:1;font-size:17px;font-weight:600;line-height:1.25;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.ss-x{width:40px;height:40px;border-radius:50%;border:0;background:transparent;color:var(--ss-mut);display:grid;place-items:center;cursor:pointer;flex:none}
.ss-x:focus-visible{outline:2px solid var(--ss-a);outline-offset:2px}
.ss-x svg,.ss-opt svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.ss-list{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 10px 12px}
.ss-busca{position:relative;flex:none;margin:0 10px 8px}
.ss-busca .ss-lupa{position:absolute;left:15px;top:50%;width:20px;height:20px;margin-top:-10px;color:var(--ss-mut);pointer-events:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ss-wrap .ss-busca input[type="search"]{box-sizing:border-box;display:block;width:100%;min-width:0;height:50px;min-height:50px;margin:0;padding:0 46px;border:1px solid color-mix(in srgb,var(--ss-fg) 22%,var(--ss-bg));border-radius:12px;background:color-mix(in srgb,var(--ss-fg) 6%,var(--ss-bg));box-shadow:none;color:var(--ss-fg);font:inherit;font-size:16px;line-height:normal;outline:none;-webkit-appearance:none;appearance:none}
.ss-wrap .ss-busca input[type="search"]::placeholder{color:var(--ss-mut);opacity:1}
.ss-wrap .ss-busca input[type="search"]:focus,.ss-wrap .ss-busca input[type="search"]:focus-visible{border-color:var(--ss-a);outline:none}
.ss-wrap .ss-busca input[type="search"]::-webkit-search-cancel-button,.ss-wrap .ss-busca input[type="search"]::-webkit-search-decoration{-webkit-appearance:none;appearance:none;display:none}
.ss-wrap .ss-limpa{position:absolute;right:7px;top:50%;width:36px;height:36px;min-height:0;margin-top:-18px;padding:0;border:0;border-radius:50%;background:transparent;box-shadow:none;color:var(--ss-mut);display:grid;place-items:center;cursor:pointer}
.ss-wrap .ss-limpa svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.ss-wrap .ss-limpa[hidden],.ss-opt[hidden],.ss-group[hidden],.ss-nada[hidden]{display:none}
.ss-nada{margin:0;padding:6px 22px 16px;color:var(--ss-mut);font-size:15px}
.ss-group{font-size:14px;font-weight:500;line-height:1.3;color:var(--ss-mut);padding:12px 12px 4px}
.ss-opt{display:flex;align-items:center;gap:12px;width:100%;min-height:50px;padding:10px 12px;border:0;border-radius:14px;background:transparent;color:inherit;font:inherit;font-size:16px;line-height:1.3;text-align:left;cursor:pointer}
.ss-opt span{flex:1;min-width:0;overflow-wrap:anywhere}
.ss-opt .ss-foto{flex:none;width:40px;height:40px;border-radius:6px;object-fit:cover;background:var(--ss-soft)}
.ss-opt:focus-visible{outline:none}
html[data-foco="teclado"] .ss-opt:focus-visible{background:var(--ss-soft2)}
html:not([data-foco="teclado"]) .ss-wrap :focus-visible{outline:none}
.ss-opt.on{background:var(--ss-soft);font-weight:600}
.ss-opt.on svg{color:var(--ss-a)}
.ss-opt:not(.on) svg{visibility:hidden}
.ss-opt:disabled{opacity:.45;cursor:default}
@media (min-width:700px){.ss-wrap{align-items:center}.ss-sheet{max-width:440px;border-radius:28px;transform:translateY(16px) scale(.98);opacity:0;transition:transform .16s,opacity .16s}.ss-wrap.in .ss-sheet{opacity:1}.ss-grab{display:none}.ss-head{padding-top:14px}}
@media (prefers-reduced-motion:reduce){.ss-back,.ss-sheet{transition:none}}
@media (forced-colors:active){.ss-sheet{border:1px solid CanvasText}.ss-opt.on,.ss-opt:focus-visible{outline:2px solid Highlight}}
`,r='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',n='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',l='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',d='<svg class="ss-lupa" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',p=k=>String(k||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),h=()=>{if(document.getElementById("ss-css"))return;let k=document.createElement("style");k.id="ss-css",k.textContent=i,(document.head||document.documentElement).appendChild(k)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",h):h();let m=k=>k.parentNode&&k.parentNode.host&&k.parentNode.nodeType===11?k.parentNode.host:k.parentNode||(k.host?k.host:null),g=k=>{let L=/rgba?\(([^)]+)\)/.exec(k||"");if(!L)return null;let j=L[1].split(/[ ,/]+/).filter(Boolean).map(Number);return{r:j[0],g:j[1],b:j[2],a:j.length>3?j[3]:1}},x=({r:k,g:L,b:j})=>(.2126*k+.7152*L+.0722*j)/255,_=(k,L)=>{let j=g(k)||(/^#([0-9a-f]{6})$/i.test(k)?{r:parseInt(k.slice(1,3),16),g:parseInt(k.slice(3,5),16),b:parseInt(k.slice(5,7),16)}:{r:100,g:160,b:240});return`rgba(${j.r},${j.g},${j.b},${L})`};function w(k){let L=getComputedStyle(k),j=ae=>{for(let N of ae){let F=L.getPropertyValue(N).trim();if(F)return F}return""},G=null;for(let ae=k;ae&&ae.nodeType===1;ae=m(ae)){let N=g(getComputedStyle(ae).backgroundColor);if(N&&N.a>.5){G=x(N)<.45;break}}G===null&&(G=!!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches));let I=o.theme&&o.theme()||{};G=I.dark??G;let A=I.accent||j(["--rv-accent","--a","--accent","--cor"])||"#64b5f6",V=I.accent||j(["--rv-accent-ink","--a-text","--accent-text"])||A,re=I.bg||j(["--rv-surface","--surface","--card"]),de=I.fg||j(["--rv-text","--text","--fg","--ink"]),he=I.muted||j(["--rv-muted","--muted","--mut"]);return{"--ss-bg":re||(G?"#1b2229":"#ffffff"),"--ss-fg":de||(G?"#e8edf3":"#141a22"),"--ss-mut":he||(G?"#9aa6b4":"#5b6573"),"--ss-line2":G?"rgba(255,255,255,.18)":"rgba(0,0,0,.14)","--ss-a":V,"--ss-soft":_(A,G?.22:.16),"--ss-soft2":G?"rgba(255,255,255,.06)":"rgba(0,0,0,.05)","--ss-scrim":j(["--rv-scrim","--scrim"])||"rgba(0,0,0,.45)","--ss-font":L.fontFamily||"system-ui, sans-serif"}}function f(k){let L=k.getAttribute("aria-label");if(L)return L;let j=k.getRootNode(),G=k.getAttribute("aria-labelledby");if(G&&j.getElementById){let A=G.split(/\s+/).map(V=>(j.getElementById(V)||{}).textContent||"").join(" ").trim();if(A)return A}if(k.id&&j.querySelector){let A=j.querySelector(`label[for="${CSS.escape(k.id)}"]`);if(A)return A.textContent.trim()}let I=k.closest("label, .field");if(I){let A=I.querySelector(".flabel, .label, legend, b, span");if(A&&!A.contains(k))return A.textContent.trim()}return""}function S(k){try{let A=o.icon&&o.icon(k);if(A)return A}catch{}let L=k.getRootNode(),j=[],G=k.getAttribute("aria-labelledby");G&&L.getElementById&&G.split(/\s+/).forEach(A=>j.push(L.getElementById(A))),k.id&&L.querySelector&&j.push(L.querySelector(`label[for="${CSS.escape(k.id)}"]`));let I=k.closest("label, .field, .campo");I&&j.push(I.querySelector("label, .lbl, .flabel, .label, legend, b, span"));for(let A of j){let V=A&&!A.contains(k)&&A.querySelector("svg");if(V)return V.outerHTML}return l}function q(k){let L=k.closest?k.closest("dialog"):null;if(!L||!L.open)return!1;try{return L.matches(":modal")}catch{return!0}}function $(k){if(e||!k||k.disabled||k.multiple)return;let L=q(k),j=document.createElement(L?"dialog":"div");j.className="ss-wrap";for(let[F,Q]of Object.entries(w(k)))j.style.setProperty(F,Q);let G=f(k),I=document.createElement("div");I.className="ss-sheet",I.setAttribute("role","dialog"),I.setAttribute("aria-modal","true"),G&&I.setAttribute("aria-label",G),I.innerHTML=`<div class="ss-grab"></div><div class="ss-head"><span class="ss-ic" aria-hidden="true">${S(k)}</span><b></b><button type="button" class="ss-x" tabindex="-1" aria-label="Fechar">${r}</button></div><div class="ss-list" role="listbox"></div>`,I.querySelector(".ss-head b").textContent=G;let A=I.querySelector(".ss-list"),V=null,re="",de=F=>{let Q=document.createElement("button");if(Q.type="button",Q.className=`ss-opt${F.selected?" on":""}`,Q.setAttribute("role","option"),Q.setAttribute("aria-selected",F.selected?"true":"false"),Q.disabled=F.disabled,Q.innerHTML=`<span></span>${n}`,Q.firstChild.textContent=F.label||F.textContent,F.dataset&&F.dataset.foto){let le=document.createElement("img");Object.assign(le,{className:"ss-foto",alt:"",width:40,height:40,loading:"lazy",decoding:"async"}),le.addEventListener("error",()=>le.remove()),le.src=F.dataset.foto,Q.prepend(le)}Q.dataset.ssTexto=p(`${Q.firstChild.textContent} ${re}`),Q.addEventListener("click",()=>T(F.value)),F.selected&&(V=Q),A.appendChild(Q)};for(let F of k.children)if(F.tagName==="OPTGROUP"){let Q=document.createElement("div");Q.className="ss-group",Q.textContent=F.label,A.appendChild(Q),re=F.label||"";for(let le of F.children)le.tagName==="OPTION"&&!le.hidden&&de(le);re=""}else F.tagName==="OPTION"&&!F.hidden&&de(F);let he=[...A.querySelectorAll(".ss-opt")],ae=null;if(he.length>=t){let F=document.createElement("div");F.className="ss-busca";let Q=(G?`Procurar em ${G}`:"Procurar").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");F.innerHTML=`${d}<input type="search" placeholder="Procurar" aria-label="${Q}" autocomplete="off" spellcheck="false" enterkeyhint="search"><button type="button" class="ss-limpa" tabindex="-1" aria-label="Limpar a busca" hidden>${r}</button>`,ae=F.querySelector("input");let le=F.querySelector(".ss-limpa"),H=document.createElement("p");H.className="ss-nada",H.setAttribute("role","status"),H.textContent="Nada com esse nome. Tente outra palavra.",H.hidden=!0;let ee=()=>{let ie=p(ae.value),we=ie?ie.split(" "):[],y=!1;for(let C of he){let P=we.every(B=>C.dataset.ssTexto.includes(B));C.hidden=!P,P&&(y=!0)}for(let C of A.querySelectorAll(".ss-group")){let P=C.nextElementSibling,B=!1;for(;P&&!P.classList.contains("ss-group");P=P.nextElementSibling)P.hidden||(B=!0);C.hidden=!B}H.hidden=y,le.hidden=!ae.value,A.scrollTop=0};ae.addEventListener("input",ee),ae.addEventListener("keydown",ie=>{if(ie.key==="Enter"&&!ie.isComposing&&ie.keyCode!==229){ie.preventDefault();let we=he.find(y=>!y.hidden&&!y.disabled);we&&ae.value.trim()&&we.click()}}),le.addEventListener("mousedown",ie=>ie.preventDefault()),le.addEventListener("click",()=>{ae.value="",ee(),matchMedia("(hover: hover) and (pointer: fine)").matches&&ae.focus({preventScroll:!0})}),I.insertBefore(F,A),F.after(H),A.setAttribute("aria-label",G||"Op\xE7\xF5es")}let N=document.createElement("div");if(N.className="ss-back",j.append(N,I),document.body.appendChild(j),e={sel:k,wrap:j,pending:null,closing:!1},L){j.setAttribute("closedby","any");try{j.showModal()}catch{}j.addEventListener("cancel",F=>{F.preventDefault(),R()})}N.addEventListener("click",()=>R()),I.querySelector(".ss-x").addEventListener("click",()=>R()),j.addEventListener("keydown",F=>{if(F.key==="Escape")F.preventDefault(),F.stopPropagation(),R();else if(F.key==="ArrowDown"||F.key==="ArrowUp"){let Q=[...A.querySelectorAll(".ss-opt:not(:disabled):not([hidden])")],le=Q.indexOf(document.activeElement);if(ae&&F.key==="ArrowUp"&&le<=0&&document.activeElement!==ae){F.preventDefault(),ae.focus();return}let H=document.activeElement===ae?F.key==="ArrowDown"?Q[0]:null:Q[Math.max(0,Math.min(Q.length-1,le+(F.key==="ArrowDown"?1:-1)))];H&&(F.preventDefault(),H.focus())}else ae&&document.activeElement!==ae&&F.key.length===1&&F.key!==" "&&!F.ctrlKey&&!F.metaKey&&!F.altKey&&ae.focus({preventScroll:!0})});try{history.pushState(history.state,"")}catch{}requestAnimationFrame(()=>{ae&&(I.style.height=`${I.offsetHeight}px`),j.classList.add("in"),V?(V.scrollIntoView({block:"center"}),V.focus({preventScroll:!0})):I.querySelector(".ss-x").focus({preventScroll:!0})})}function R(k=null){if(!e||e.closing)return;e.closing=!0,e.pending=k;let L=e,j=()=>{if(e!==L)return;e=null,L.wrap.open&&L.wrap.close(),L.wrap.classList.remove("in"),L.wrap.classList.add("out"),setTimeout(()=>L.wrap.remove(),220);let G=L.sel;L.pending!==null&&G.value!==L.pending&&(G.value=L.pending,G.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),G.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})));try{G.focus({preventScroll:!0})}catch{}};if(L.finish=j,L.byBack)return j();history.back(),setTimeout(j,400)}let T=k=>R(k);window.addEventListener("popstate",k=>{if(e){if(k.stopImmediatePropagation(),e.closing)return e.finish&&e.finish();e.byBack=!0,R()}});function E(k){let L=k.composedPath?k.composedPath():[k.target],j=L[0];if(j&&j.tagName==="SELECT")return j;if(typeof k.clientX!="number")return null;for(let G of L.slice(0,6)){if(!G||G.nodeType!==1||G===document.body||G===document.documentElement)break;for(let I of G.querySelectorAll("select")){if(I.disabled||I.multiple)continue;let A=I.getBoundingClientRect();if(A.width&&k.clientX>=A.left&&k.clientX<=A.right&&k.clientY>=A.top&&k.clientY<=A.bottom&&O(I,k.clientX,k.clientY))return I}}return null}function O(k,L,j){let G=k.style.getPropertyValue("pointer-events");k.style.setProperty("pointer-events","auto","important");let I=null;try{let A=k.getRootNode();I=(A.elementFromPoint?A:document).elementFromPoint(L,j)}catch{}return G?k.style.setProperty("pointer-events",G):k.style.removeProperty("pointer-events"),I===k}let se=k=>{let L=k.composedPath?k.composedPath()[0]:k.target;return L&&L.tagName==="SELECT"&&!L.disabled&&!L.multiple?L:null};window.addEventListener("touchstart",k=>{let L=k.touches[0];s=L?{x:L.clientX,y:L.clientY}:null},{capture:!0,passive:!0}),window.addEventListener("touchend",k=>{let L=se(k);if(!L||e)return;let j=k.changedTouches[0];s&&j&&Math.hypot(j.clientX-s.x,j.clientY-s.y)>10||(k.preventDefault(),a=Date.now(),$(L))},{capture:!0,passive:!1}),window.addEventListener("mousedown",k=>{se(k)&&k.preventDefault()},!0),window.addEventListener("click",k=>{if(e)return;let L=E(k);L&&(k.preventDefault(),k.stopPropagation(),Date.now()-a>600&&$(L))},!0),window.addEventListener("keydown",k=>{let L=se(k);!L||e||(k.key==="Enter"||k.key===" "||k.key==="F4"||k.altKey&&(k.key==="ArrowDown"||k.key==="ArrowUp"))&&(k.preventDefault(),$(L))},!0),o.open=$,o.close=()=>R()})();(function(){if(window.__haTema)return;var o={light:{bg:"#fafafa",card:"#ffffff"},dark:{bg:"#111111",card:"#1c1c1c"}},e={cores:{light:o.light,dark:o.dark},doHA:null,aplicar:r};window.__haTema=e;function t(){var m=[];try{window.parent&&window.parent!==window&&m.push(window.parent)}catch{}try{window.top&&window.top!==window&&m.indexOf(window.top)<0&&m.push(window.top)}catch{}for(var g=0;g<m.length;g++)try{var x=m[g].document,_=x&&x.querySelector("home-assistant");if(_)return{win:m[g],doc:x,el:_}}catch{}return null}function a(m){var g=document.createElement("canvas").getContext("2d");if(!g)return!1;g.fillStyle="#000",g.fillStyle=m;var x=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(g.fillStyle),_=x?[parseInt(x[1],16),parseInt(x[2],16),parseInt(x[3],16)]:(g.fillStyle.match(/\d+(\.\d+)?/g)||[0,0,0]).map(Number);return(.2126*_[0]+.7152*_[1]+.0722*_[2])/255<.5}function s(m,g){try{var x=document.createElement("canvas");x.width=x.height=1;var _=x.getContext("2d");if(!_)return m;_.fillStyle="#010203",_.fillStyle=m;var w=String(_.fillStyle);if(w.charAt(0)==="#"||w==="#010203"||!/^rgba?\(/.test(w))return m;_.fillStyle=g,_.fillRect(0,0,1,1),_.fillStyle=m,_.fillRect(0,0,1,1);var f=_.getImageData(0,0,1,1).data;return"#"+[f[0],f[1],f[2]].map(function(S){return(S<16?"0":"")+S.toString(16)}).join("")}catch{return m}}function i(){var m=t();if(!m)return null;try{var g=m.win.getComputedStyle(m.doc.documentElement),x=g.getPropertyValue("--primary-background-color").trim(),_=g.getPropertyValue("--ha-card-background").trim()||g.getPropertyValue("--card-background-color").trim();if(!x)return null;var w=m.el.hass&&m.el.hass.themes,f=w&&typeof w.darkMode=="boolean"?w.darkMode:a(x),S=o[f?"dark":"light"];return x=s(x,S.bg),{modo:f?"dark":"light",bg:x,card:_?s(_,x):S.card}}catch{return null}}function r(){var m=i(),g=document.documentElement.style;e.doHA=m?m.modo:null,["light","dark"].forEach(function(x){var _=m&&m.modo===x?{bg:m.bg,card:m.card}:o[x];e.cores[x]=_,g.getPropertyValue("--ha-bg-"+x)!==_.bg&&g.setProperty("--ha-bg-"+x,_.bg),g.getPropertyValue("--ha-card-"+x)!==_.card&&g.setProperty("--ha-card-"+x,_.card)}),p()}var n=null,l=0;function d(){l||(l=setTimeout(function(){l=0,r()},60))}function p(){var m=t();if(!(!m||n===m.doc.documentElement||typeof MutationObserver!="function"))try{new MutationObserver(d).observe(m.doc.documentElement,{attributes:!0,attributeFilter:["style","class"]}),n=m.doc.documentElement}catch{}}r();try{var h=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)");h&&h.addEventListener&&h.addEventListener("change",d)}catch{}document.addEventListener("visibilitychange",function(){document.hidden||d()}),setTimeout(r,400),setTimeout(r,2e3)})();function Ao(o=window){if(!o||o.__tecladoCalmo)return;o.__tecladoCalmo=!0;let e=o.matchMedia&&o.matchMedia("(hover: none) and (pointer: coarse)"),t=o.HTMLElement&&o.HTMLElement.prototype;if(e&&e.matches&&t&&t.focus){let r=null,n=0,l=null,d=0,p=_=>!_||!_.tagName||_.disabled||_.readOnly?!1:_.isContentEditable||_.tagName==="TEXTAREA"?!0:_.tagName==="INPUT"&&/^(text|search|email|number|tel|url|password|)$/.test((_.getAttribute("type")||"").toLowerCase()),h=_=>_.composedPath&&_.composedPath()[0]||_.target,m=()=>!!r||Date.now()-n<1e3,g=_=>{if(!l||Date.now()-d>1500)return!1;if(l===_||_.contains&&_.contains(l))return!0;let w=l.closest&&l.closest("label");return!!(w&&(w.contains(_)||w.htmlFor&&w.htmlFor===_.id))||!!(l.closest&&l.closest("[data-escrever]"))};o.addEventListener("pointerdown",_=>{l=h(_),d=Date.now()},!0),o.addEventListener("focusin",_=>{let w=h(_);if(!p(w)){r=null;return}if(!m()&&!g(w)){w.blur();return}r=w},!0),o.addEventListener("focusout",_=>{let w=h(_);p(w)&&(w===r&&(n=Date.now()),r=null)},!0);let x=t.focus;t.focus=function(){if(!(p(this)&&!m()&&!g(this)))return x.apply(this,arguments)}}let a=()=>{for(let r of[o.parent,o.top])try{if(!r||r===o)continue;let n=r.document&&r.document.scrollingElement;(r.scrollY||n&&n.scrollTop)&&r.scrollTo(0,0)}catch{}},s=0,i=()=>{a(),Date.now()<s&&o.setTimeout(i,60)};o.addEventListener("focusin",r=>{let n=r.composedPath&&r.composedPath()[0]||r.target;if(!n||!/^(INPUT|TEXTAREA)$/.test(n.tagName||""))return;let l=Date.now()>=s;s=Date.now()+900,l&&i()},!0),o.visualViewport&&o.visualViewport.addEventListener("resize",a)}function ls(o,e=window){if(!o)return"";if(e.matchMedia&&e.matchMedia("(hover: hover) and (pointer: fine)").matches)return o.focus({preventScroll:!0}),o.scrollIntoView({block:"center"}),"foco";let t=o.getBoundingClientRect();return t.top<0||t.bottom>(e.innerHeight||0)?(o.scrollIntoView({block:"center"}),"rolou"):""}(()=>{if(window.__textareas)return;let o=()=>`textareas:${(document.title||"app").split(/[·|-]/)[0].trim()}:`,e=h=>h.dataset.size||h.id||h.name||h.getAttribute("aria-label")||h.placeholder||"",t=h=>{try{return Number(localStorage.getItem(o()+h))||0}catch{return 0}},a=(h,m)=>{try{localStorage.setItem(o()+h,String(Math.round(m)))}catch{}},s=new WeakMap,i=typeof ResizeObserver=="function"?new ResizeObserver(h=>h.forEach(({target:m})=>{let g=parseFloat(m.style.height);!g||g===m.__tsSet||(clearTimeout(s.get(m)),s.set(m,setTimeout(()=>{let x=e(m),_=parseFloat(m.style.height);x&&_&&a(x,_),m.__tsSet=_},400)))})):null,r=h=>{if(!(h instanceof HTMLTextAreaElement)||h.dataset.size==="off"||h.__tsDone)return;h.__tsDone=!0,h.style.resize="vertical";let m=e(h),g=m&&t(m);g?(h.style.height=`${g}px`,h.__tsSet=g):typeof CSS<"u"&&typeof CSS.supports=="function"&&CSS.supports("field-sizing","content")&&(h.style.fieldSizing="content",h.style.maxBlockSize||(h.style.maxBlockSize="40vh")),i&&i.observe(h)},n=new WeakSet,l=h=>{!h||h.nodeType!==1||(h.tagName==="TEXTAREA"&&r(h),h.shadowRoot&&d(h.shadowRoot),h.querySelectorAll&&(h.querySelectorAll("textarea").forEach(r),h.querySelectorAll("*").forEach(m=>m.shadowRoot&&d(m.shadowRoot))))};function d(h){n.has(h)||(n.add(h),new MutationObserver(m=>m.forEach(g=>g.addedNodes.forEach(l))).observe(h,{childList:!0,subtree:!0}),h.querySelectorAll("textarea").forEach(r),h.querySelectorAll("*").forEach(m=>m.shadowRoot&&d(m.shadowRoot)))}window.__textareas={fit:r,keyOf:e};let p=()=>d(document.body||document.documentElement);document.body?p():document.addEventListener("DOMContentLoaded",p)})();var Kn={prazos:"/prazos",listas:"/minhas-listas",buscar:"/buscar"},cs="";function So(){let o=cs;return cs="",o}function qo(o=typeof window>"u"?null:window,e=Kn){let t=a=>{let s=new URL(a.location.href),i=e[s.searchParams.get("aba")];return i?(cs=i==="/buscar"?String(s.searchParams.get("comodo")||"").trim().slice(0,80):"",s.searchParams.delete("aba"),s.searchParams.delete("comodo"),a.history.replaceState(a.history.state,"",s.href),i):null};if(!o)return null;try{let a=t(o);if(a)return a;if(o.parent&&o.parent!==o)return t(o.parent)}catch{}return null}function Co(o,e=typeof window>"u"?null:window){if(!e||!e.parent||e.parent===e)return()=>{};let t=null,a=s=>{if(s.source!==e.parent||e.location&&s.origin&&s.origin!==e.location.origin||!s.data||s.data.type!=="home-assistant/properties")return;let i=String(s.data.route&&s.data.route.path||"").replace(/\/+$/,"");i!==t&&(t=i,i&&o(i))};e.addEventListener("message",a);try{e.parent.postMessage({type:"home-assistant/subscribe-properties"},"*")}catch{}return()=>e.removeEventListener("message",a)}function Eo(o){let e=/^\/novo\/([a-z_]{1,20})$/.exec(o||"");if(e)return{novo:e[1]};let t=/^\/buscar(?:\/comodo\/(.+))?$/.exec(o||"");if(t){let a=t[1]||"";try{a=decodeURIComponent(a)}catch{}return{path:"/buscar",room:a.trim().slice(0,80)}}return o==="/minhas-listas"?{path:o,room:""}:null}var Gn=":scope > .flabel, :scope > .flabel-row > .flabel";var ga=o=>(o||"").replace(/\s+/g," ").trim(),Qn="small, .pick-sub, .sub, .imp-sub, .badge, .count",fa=o=>ga([...o.childNodes].filter(e=>e.nodeType===3||e.nodeType===1&&!e.matches(Qn)).map(e=>e.textContent).join(" "));function Xn(o){let e=n=>n.closest(".field")===o&&!n.closest(".flabel, .flabel-row, [data-do-outro]"),t=[...o.querySelectorAll(".eq-sel .eq-tx > b")].filter(e).map(fa).filter(Boolean);if(t.length)return t.length===1?t[0]:o.getAttribute("data-varios")||"V\xE1rios equipamentos";let a=[...o.querySelectorAll("input[type='checkbox']")].filter(n=>e(n)&&n.checked).map(n=>n.getAttribute("aria-label")||fa(n.closest(".row, li, label")||n)),s=[...o.querySelectorAll(".on, .sel, [aria-pressed='true'], [aria-checked='true'], [aria-selected='true']")].filter(n=>e(n)&&n.matches("button, [role='radio'], [role='checkbox'], [role='option'], .pick, .pk, .chip, .swatch, .sw")).map(n=>n.getAttribute("data-valor")||fa(n)||n.getAttribute("title")||n.getAttribute("aria-label")||"").concat([...o.querySelectorAll(".time-chip")].filter(e).map(fa)).concat(a).filter(Boolean);if(s.length)return[...new Set(s)].join(", ");let i=[...o.querySelectorAll("textarea, input:not([type='checkbox']):not([type='radio']):not([type='file']):not([type='hidden']):not([type='range']), select")].filter(e).map(n=>n.tagName==="SELECT"?(n.selectedOptions[0]||{}).textContent:(n.value||"").split(`
`)[0]).map(ga).filter(Boolean);return i.length?i.join(" "):[...o.querySelectorAll(".pickf .pf-v")].filter(e).map(n=>ga(n.textContent)).filter(n=>n&&!/^--/.test(n)).join(" at\xE9 ")||o.getAttribute("data-vazio")||""}var Jn=/^(notas?|observaç|lista|cor\b|fotos?|descriç|data|hora|dose|frequência|zona|duraç|pessoa|repetiç|categoria|opç)/i;function Zn(o){let e=ga(o);return/^categoria/i.test(e)?"Sem categoria":/^quem\b/i.test(e)?"Ningu\xE9m":Jn.test(e)?"Nenhuma":"Nenhum"}function ds(o){if(!(!o||!o.querySelectorAll))for(let e of o.querySelectorAll(".sheet .field.dobravel")){let t=e.querySelector(Gn);if(!t)continue;let a=t.querySelector(".fl-val")?"":Xn(e)||Zn(t.textContent),s=a.length>160?a.slice(0,159)+"\u2026":a;s?t.getAttribute("data-val")!==s&&t.setAttribute("data-val",s):t.hasAttribute("data-val")&&t.removeAttribute("data-val")}}var va=globalThis,vs=va.ShadowRoot&&(va.ShadyCSS===void 0||va.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,bs=Symbol(),Mo=new WeakMap,ba=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==bs)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.i,t=this.t;if(vs&&e===void 0){let a=t!==void 0&&t.length===1;a&&(e=Mo.get(t)),e===void 0&&((this.i=e=new CSSStyleSheet).replaceSync(this.cssText),a&&Mo.set(t,e))}return e}toString(){return this.cssText}},Ce=o=>new ba(typeof o=="string"?o:o+"",void 0,bs),Ea=(o,...e)=>{let t=o.length===1?o[0]:e.reduce((a,s,i)=>a+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+o[i+1],o[0]);return new ba(t,o,bs)},el=(o,e)=>{if(vs)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let a=document.createElement("style"),s=va.litNonce;s!==void 0&&a.setAttribute("nonce",s),a.textContent=t.cssText,o.appendChild(a)}},Oo=vs?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(let a of e.cssRules)t+=a.cssText;return Ce(t)})(o):o,{is:tl,defineProperty:al,getOwnPropertyDescriptor:sl,getOwnPropertyNames:ol,getOwnPropertySymbols:il,getPrototypeOf:rl}=Object,Ma=globalThis,To=Ma.trustedTypes,nl=To?To.emptyScript:"",ll=Ma.reactiveElementPolyfillSupport,Gt=(o,e)=>o,ms={toAttribute(o,e){switch(e){case Boolean:o=o?nl:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},Go=(o,e)=>!tl(o,e),Io={attribute:!0,type:String,converter:ms,reflect:!1,useDefault:!1,hasChanged:Go};Symbol.metadata??=Symbol("metadata"),Ma.litPropertyMetadata??=new WeakMap;var ut=class extends HTMLElement{static addInitializer(e){this.o(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this.u&&[...this.u.keys()]}static createProperty(e,t=Io){if(t.state&&(t.attribute=!1),this.o(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let a=Symbol(),s=this.getPropertyDescriptor(e,a,t);s!==void 0&&al(this.prototype,e,s)}}static getPropertyDescriptor(e,t,a){let{get:s,set:i}=sl(this.prototype,e)??{get(){return this[t]},set(r){this[t]=r}};return{get:s,set(r){let n=s?.call(this);i?.call(this,r),this.requestUpdate(e,n,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Io}static o(){if(this.hasOwnProperty(Gt("elementProperties")))return;let e=rl(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Gt("finalized")))return;if(this.finalized=!0,this.o(),this.hasOwnProperty(Gt("properties"))){let t=this.properties,a=[...ol(t),...il(t)];for(let s of a)this.createProperty(s,t[s])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[a,s]of t)this.elementProperties.set(a,s)}this.u=new Map;for(let[t,a]of this.elementProperties){let s=this.p(t,a);s!==void 0&&this.u.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let a=new Set(e.flat(1/0).reverse());for(let s of a)t.unshift(Oo(s))}else e!==void 0&&t.push(Oo(e));return t}static p(e,t){let a=t.attribute;return a===!1?void 0:typeof a=="string"?a:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this.v=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this.m=null,this._()}_(){this.S=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this.$(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this.P??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this.P?.delete(e)}$(){let e=new Map,t=this.constructor.elementProperties;for(let a of t.keys())this.hasOwnProperty(a)&&(e.set(a,this[a]),delete this[a]);e.size>0&&(this.v=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return el(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this.P?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this.P?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,a){this._$AK(e,a)}C(e,t){let a=this.constructor.elementProperties.get(e),s=this.constructor.p(e,a);if(s!==void 0&&a.reflect===!0){let i=(a.converter?.toAttribute!==void 0?a.converter:ms).toAttribute(t,a.type);this.m=e,i==null?this.removeAttribute(s):this.setAttribute(s,i),this.m=null}}_$AK(e,t){let a=this.constructor,s=a.u.get(e);if(s!==void 0&&this.m!==s){let i=a.getPropertyOptions(s),r=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:ms;this.m=s;let n=r.fromAttribute(t,i.type);this[s]=n??this.T?.get(s)??n,this.m=null}}requestUpdate(e,t,a,s=!1,i){if(e!==void 0){let r=this.constructor;if(s===!1&&(i=this[e]),a??=r.getPropertyOptions(e),!((a.hasChanged??Go)(i,t)||a.useDefault&&a.reflect&&i===this.T?.get(e)&&!this.hasAttribute(r.p(e,a))))return;this.M(e,t,a)}this.isUpdatePending===!1&&(this.S=this.k())}M(e,t,{useDefault:a,reflect:s,wrapped:i},r){a&&!(this.T??=new Map).has(e)&&(this.T.set(e,r??t??this[e]),i!==!0||r!==void 0)||(this._$AL.has(e)||(this.hasUpdated||a||(t=void 0),this._$AL.set(e,t)),s===!0&&this.m!==e&&(this.A??=new Set).add(e))}async k(){this.isUpdatePending=!0;try{await this.S}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this.v){for(let[s,i]of this.v)this[s]=i;this.v=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[s,i]of a){let{wrapped:r}=i,n=this[s];r!==!0||this._$AL.has(s)||n===void 0||this.M(s,void 0,i,n)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this.P?.forEach(a=>a.hostUpdate?.()),this.update(t)):this.U()}catch(a){throw e=!1,this.U(),a}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this.P?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}U(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this.S}shouldUpdate(e){return!0}update(e){this.A&&=this.A.forEach(t=>this.C(t,this[t])),this.U()}updated(e){}firstUpdated(e){}};ut.elementStyles=[],ut.shadowRootOptions={mode:"open"},ut[Gt("elementProperties")]=new Map,ut[Gt("finalized")]=new Map,ll?.({ReactiveElement:ut}),(Ma.reactiveElementVersions??=[]).push("2.1.2");var xs=globalThis,Po=o=>o,xa=xs.trustedTypes,Do=xa?xa.createPolicy("lit-html",{createHTML:o=>o}):void 0,_s="$lit$",nt=`lit$${Math.random().toFixed(9).slice(2)}$`,ws="?"+nt,cl=`<${ws}>`,kt=document,Xt=()=>kt.createComment(""),Jt=o=>o===null||typeof o!="object"&&typeof o!="function",ys=Array.isArray,Qo=o=>ys(o)||typeof o?.[Symbol.iterator]=="function",ps=`[ 	
\f\r]`,Kt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ro=/-->/g,zo=/>/g,yt=RegExp(`>|${ps}(?:([^\\s"'>=/]+)(${ps}*=${ps}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Lo=/'/g,No=/"/g,Xo=/^(?:script|style|textarea|title)$/i,$s=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),c=$s(1),ks=$s(2),$d=$s(3),$e=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),Fo=new WeakMap,$t=kt.createTreeWalker(kt,129);function Jo(o,e){if(!ys(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Do!==void 0?Do.createHTML(e):e}var Zo=(o,e)=>{let t=o.length-1,a=[],s,i=e===2?"<svg>":e===3?"<math>":"",r=Kt;for(let n=0;n<t;n++){let l=o[n],d,p,h=-1,m=0;for(;m<l.length&&(r.lastIndex=m,p=r.exec(l),p!==null);)m=r.lastIndex,r===Kt?p[1]==="!--"?r=Ro:p[1]!==void 0?r=zo:p[2]!==void 0?(Xo.test(p[2])&&(s=RegExp("</"+p[2],"g")),r=yt):p[3]!==void 0&&(r=yt):r===yt?p[0]===">"?(r=s??Kt,h=-1):p[1]===void 0?h=-2:(h=r.lastIndex-p[2].length,d=p[1],r=p[3]===void 0?yt:p[3]==='"'?No:Lo):r===No||r===Lo?r=yt:r===Ro||r===zo?r=Kt:(r=yt,s=void 0);let g=r===yt&&o[n+1].startsWith("/>")?" ":"";i+=r===Kt?l+cl:h>=0?(a.push(d),l.slice(0,h)+_s+l.slice(h)+nt+g):l+nt+(h===-2?n:g)}return[Jo(o,i+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),a]},Zt=class o{constructor({strings:e,_$litType$:t},a){let s;this.parts=[];let i=0,r=0,n=e.length-1,l=this.parts,[d,p]=Zo(e,t);if(this.el=o.createElement(d,a),$t.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(s=$t.nextNode())!==null&&l.length<n;){if(s.nodeType===1){if(s.hasAttributes())for(let h of s.getAttributeNames())if(h.endsWith(_s)){let m=p[r++],g=s.getAttribute(h).split(nt),x=/([.?@])?(.*)/.exec(m);l.push({type:1,index:i,name:x[2],strings:g,ctor:x[1]==="."?wa:x[1]==="?"?ya:x[1]==="@"?$a:St}),s.removeAttribute(h)}else h.startsWith(nt)&&(l.push({type:6,index:i}),s.removeAttribute(h));if(Xo.test(s.tagName)){let h=s.textContent.split(nt),m=h.length-1;if(m>0){s.textContent=xa?xa.emptyScript:"";for(let g=0;g<m;g++)s.append(h[g],Xt()),$t.nextNode(),l.push({type:2,index:++i});s.append(h[m],Xt())}}}else if(s.nodeType===8)if(s.data===ws)l.push({type:2,index:i});else{let h=-1;for(;(h=s.data.indexOf(nt,h+1))!==-1;)l.push({type:7,index:i}),h+=nt.length-1}i++}}static createElement(e,t){let a=kt.createElement("template");return a.innerHTML=e,a}};function At(o,e,t=o,a){if(e===$e)return e;let s=a!==void 0?t.N?.[a]:t.O,i=Jt(e)?void 0:e._$litDirective$;return s?.constructor!==i&&(s?._$AO?.(!1),i===void 0?s=void 0:(s=new i(o),s._$AT(o,t,a)),a!==void 0?(t.N??=[])[a]=s:t.O=s),s!==void 0&&(e=At(o,s._$AS(o,e.values),s,a)),e}var _a=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}R(e){let{el:{content:t},parts:a}=this._$AD,s=(e?.creationScope??kt).importNode(t,!0);$t.currentNode=s;let i=$t.nextNode(),r=0,n=0,l=a[0];for(;l!==void 0;){if(r===l.index){let d;l.type===2?d=new Oa(i,i.nextSibling,this,e):l.type===1?d=new l.ctor(i,l.name,l.strings,this,e):l.type===6&&(d=new ka(i,this,e)),this._$AV.push(d),l=a[++n]}r!==l?.index&&(i=$t.nextNode(),r++)}return $t.currentNode=kt,s}V(e){let t=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(e,a,t),t+=a.strings.length-2):a._$AI(e[t])),t++}},Oa=class ei{get _$AU(){return this._$AM?._$AU??this.D}constructor(e,t,a,s){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=a,this.options=s,this.D=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=At(this,e,t),Jt(e)?e===u||e==null||e===""?(this._$AH!==u&&this._$AR(),this._$AH=u):e!==this._$AH&&e!==$e&&this.L(e):e._$litType$!==void 0?this.j(e):e.nodeType!==void 0?this.I(e):Qo(e)?this.H(e):this.L(e)}B(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}I(e){this._$AH!==e&&(this._$AR(),this._$AH=this.B(e))}L(e){this._$AH!==u&&Jt(this._$AH)?this._$AA.nextSibling.data=e:this.I(kt.createTextNode(e)),this._$AH=e}j(e){let{values:t,_$litType$:a}=e,s=typeof a=="number"?this._$AC(e):(a.el===void 0&&(a.el=Zt.createElement(Jo(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===s)this._$AH.V(t);else{let i=new _a(s,this),r=i.R(this.options);i.V(t),this.I(r),this._$AH=i}}_$AC(e){let t=Fo.get(e.strings);return t===void 0&&Fo.set(e.strings,t=new Zt(e)),t}H(e){ys(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,a,s=0;for(let i of e)s===t.length?t.push(a=new ei(this.B(Xt()),this.B(Xt()),this,this.options)):a=t[s],a._$AI(i),s++;s<t.length&&(this._$AR(a&&a._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let a=Po(e).nextSibling;Po(e).remove(),e=a}}setConnected(e){this._$AM===void 0&&(this.D=e,this._$AP?.(e))}},St=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,a,s,i){this.type=1,this._$AH=u,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=i,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=u}_$AI(e,t=this,a,s){let i=this.strings,r=!1;if(i===void 0)e=At(this,e,t,0),r=!Jt(e)||e!==this._$AH&&e!==$e,r&&(this._$AH=e);else{let n=e,l,d;for(e=i[0],l=0;l<i.length-1;l++)d=At(this,n[a+l],t,l),d===$e&&(d=this._$AH[l]),r||=!Jt(d)||d!==this._$AH[l],d===u?e=u:e!==u&&(e+=(d??"")+i[l+1]),this._$AH[l]=d}r&&!s&&this.W(e)}W(e){e===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},wa=class extends St{constructor(){super(...arguments),this.type=3}W(e){this.element[this.name]=e===u?void 0:e}},ya=class extends St{constructor(){super(...arguments),this.type=4}W(e){this.element.toggleAttribute(this.name,!!e&&e!==u)}},$a=class extends St{constructor(e,t,a,s,i){super(e,t,a,s,i),this.type=5}_$AI(e,t=this){if((e=At(this,e,t,0)??u)===$e)return;let a=this._$AH,s=e===u&&a!==u||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,i=e!==u&&(a===u||s);s&&this.element.removeEventListener(this.name,this,a),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ka=class{constructor(e,t,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){At(this,e)}},dl={q:_s,J:nt,Z:ws,F:1,G:Zo,K:_a,X:Qo,Y:At,tt:Oa,st:St,it:ya,et:$a,ht:wa,ot:ka},pl=xs.litHtmlPolyfillSupport;pl?.(Zt,Oa),(xs.litHtmlVersions??=[]).push("3.3.3");var ti=(o,e,t)=>{let a=t?.renderBefore??e,s=a._$litPart$;if(s===void 0){let i=t?.renderBefore??null;a._$litPart$=s=new Oa(e.insertBefore(Xt(),i),i,void 0,t??{})}return s._$AI(o),s},As=globalThis;var ft=class extends ut{constructor(){super(...arguments),this.renderOptions={host:this},this.rt=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this.rt=ti(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this.rt?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this.rt?.setConnected(!1)}render(){return $e}};ft._$litElement$=!0,ft.finalized=!0,As.litElementHydrateSupport?.({LitElement:ft});var hl=As.litElementPolyfillSupport;hl?.({LitElement:ft});(As.litElementVersions??=[]).push("4.2.2");var{tt:ul}=dl,jo=o=>o,ml=o=>o===null||typeof o!="object"&&typeof o!="function";var Bo=(o,e)=>e===void 0?o?._$litType$!==void 0:o?._$litType$===e,fl=o=>o?._$litType$?.h!=null;var ai=o=>o.strings===void 0,Ho=()=>document.createComment(""),mt=(o,e,t)=>{let a=o._$AA.parentNode,s=e===void 0?o._$AB:e._$AA;if(t===void 0){let i=a.insertBefore(Ho(),s),r=a.insertBefore(Ho(),s);t=new ul(i,r,o,o.options)}else{let i=t._$AB.nextSibling,r=t._$AM,n=r!==o;if(n){let l;t._$AQ?.(o),t._$AM=o,t._$AP!==void 0&&(l=o._$AU)!==r._$AU&&t._$AP(l)}if(i!==s||n){let l=t._$AA;for(;l!==i;){let d=jo(l).nextSibling;jo(a).insertBefore(l,s),l=d}}}return t},ht=(o,e,t=o)=>(o._$AI(e,t),o),gl={},ea=(o,e=gl)=>o._$AH=e,fs=o=>o._$AH,hs=o=>{o._$AR(),o._$AA.remove()},si=o=>{o._$AR()};var Le=o=>(...e)=>({_$litDirective$:o,values:e}),We=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,a){this.nt=e,this._$AM=t,this.ct=a}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var Qt=(o,e)=>{let t=o._$AN;if(t===void 0)return!1;for(let a of t)a._$AO?.(e,!1),Qt(a,e);return!0},Aa=o=>{let e,t;do{if((e=o._$AM)===void 0)break;t=e._$AN,t.delete(o),o=e}while(t?.size===0)},oi=o=>{for(let e;e=o._$AM;o=e){let t=e._$AN;if(t===void 0)e._$AN=t=new Set;else if(t.has(o))break;t.add(o),xl(e)}};function vl(o){this._$AN!==void 0?(Aa(this),this._$AM=o,oi(this)):this._$AM=o}function bl(o,e=!1,t=0){let a=this._$AH,s=this._$AN;if(s!==void 0&&s.size!==0)if(e)if(Array.isArray(a))for(let i=t;i<a.length;i++)Qt(a[i],!1),Aa(a[i]);else a!=null&&(Qt(a,!1),Aa(a));else Qt(this,o)}var xl=o=>{o.type==2&&(o._$AP??=bl,o._$AQ??=vl)},ta=class extends We{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,a){super._$AT(e,t,a),oi(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(Qt(this,e),Aa(this))}setValue(e){if(ai(this.nt))this.nt._$AI(e,this);else{let t=[...this.nt._$AH];t[this.ct]=e,this.nt._$AI(t,this,0)}}disconnected(){}reconnected(){}};var Sa=class{constructor(e){this.lt=e}disconnect(){this.lt=void 0}reconnect(e){this.lt=e}deref(){return this.lt}},qa=class{constructor(){this.ut=void 0,this.dt=void 0}get(){return this.ut}pause(){this.ut??=new Promise(e=>this.dt=e)}resume(){this.dt?.(),this.ut=this.dt=void 0}};var Ca=class extends ta{constructor(){super(...arguments),this.ft=new Sa(this),this.vt=new qa}render(e,t){return $e}update(e,[t,a]){if(this.isConnected||this.disconnected(),t===this.yt)return $e;this.yt=t;let s=0,{ft:i,vt:r}=this;return(async(n,l)=>{for await(let d of n)if(await l(d)===!1)return})(t,async n=>{for(;r.get();)await r.get();let l=i.deref();if(l!==void 0){if(l.yt!==t)return!1;a!==void 0&&(n=a(n,s)),l.commitValue(n,s),s++}return!0}),$e}commitValue(e,t){this.setValue(e)}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},kd=Le(Ca),Ad=Le(class extends Ca{constructor(o){if(super(o),o.type!==2)throw Error("asyncAppend can only be used in child expressions")}update(o,e){return this.rt=o,super.update(o,e)}commitValue(o,e){e===0&&si(this.rt);let t=mt(this.rt);ht(t,o)}}),Uo=o=>fl(o)?o._$litType$.h:o.strings,Sd=Le(class extends We{constructor(o){super(o),this.bt=new WeakMap}render(o){return[o]}update(o,[e]){let t=Bo(this.gt)?Uo(this.gt):null,a=Bo(e)?Uo(e):null;if(t!==null&&(a===null||t!==a)){let s=fs(o).pop(),i=this.bt.get(t);if(i===void 0){let r=document.createDocumentFragment();i=ti(u,r),i.setConnected(!1),this.bt.set(t,i)}ea(i,[s]),mt(i,void 0,s)}if(a!==null){if(t===null||t!==a){let s=this.bt.get(a);if(s!==void 0){let i=fs(s).pop();si(o),mt(o,void 0,i),ea(o,[i])}}this.gt=e}else this.gt=void 0;return this.render(e)}});var qd=Le(class extends We{constructor(o){if(super(o),o.type!==1||o.name!=="class"||o.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(o){return" "+Object.keys(o).filter(e=>o[e]).join(" ")+" "}update(o,[e]){if(this.wt===void 0){this.wt=new Set,o.strings!==void 0&&(this._t=new Set(o.strings.join(" ").split(/\s/).filter(a=>a!=="")));for(let a in e)e[a]&&!this._t?.has(a)&&this.wt.add(a);return this.render(e)}let t=o.element.classList;for(let a of this.wt)a in e||(t.remove(a),this.wt.delete(a));for(let a in e){let s=!!e[a];s===this.wt.has(a)||this._t?.has(a)||(s?(t.add(a),this.wt.add(a)):(t.remove(a),this.wt.delete(a)))}return $e}}),_l={},Cd=Le(class extends We{constructor(){super(...arguments),this.St=_l}render(o,e){return e()}update(o,[e,t]){if(Array.isArray(e)){if(Array.isArray(this.St)&&this.St.length===e.length&&e.every((a,s)=>a===this.St[s]))return $e}else if(this.St===e)return $e;return this.St=Array.isArray(e)?Array.from(e):e,this.render(e,t)}});var Ed=Le(class extends We{constructor(){super(...arguments),this.key=u}render(o,e){return this.key=o,e}update(o,[e,t]){return e!==this.key&&(ea(o),this.key=e),t}}),Ta=Le(class extends We{constructor(o){if(super(o),o.type!==3&&o.type!==1&&o.type!==4)throw Error("The `live` directive is not allowed on child or event bindings");if(!ai(o))throw Error("`live` bindings can only contain a single expression")}render(o){return o}update(o,[e]){if(e===$e||e===u)return e;let t=o.element,a=o.name;if(o.type===3){if(e===t[a])return $e}else if(o.type===4){if(!!e===t.hasAttribute(a))return $e}else if(o.type===1&&t.getAttribute(a)===e+"")return $e;return ea(o),e}});var us=new WeakMap,Md=Le(class extends ta{render(o){return u}update(o,[e]){let t=e!==this.lt;return t&&this.$t(void 0),(t||this.Tt!==this.xt)&&(this.lt=e,this.Et=o.options?.host,this.$t(this.xt=o.element)),u}$t(o){if(this.lt!==void 0)if(this.isConnected||(o=void 0),typeof this.lt=="function"){let e=this.Et??globalThis,t=us.get(e);t===void 0&&(t=new WeakMap,us.set(e,t)),t.get(this.lt)!==void 0&&this.lt.call(this.Et,void 0),t.set(this.lt,o),o!==void 0&&this.lt.call(this.Et,o)}else this.lt.value=o}get Tt(){return typeof this.lt=="function"?us.get(this.Et??globalThis)?.get(this.lt):this.lt?.value}disconnected(){this.Tt===this.xt&&this.$t(void 0)}reconnected(){this.$t(this.xt)}}),Vo=(o,e,t)=>{let a=new Map;for(let s=e;s<=t;s++)a.set(o[s],s);return a},Xe=Le(class extends We{constructor(o){if(super(o),o.type!==2)throw Error("repeat() can only be used in text expressions")}Ct(o,e,t){let a;t===void 0?t=e:e!==void 0&&(a=e);let s=[],i=[],r=0;for(let n of o)s[r]=a?a(n,r):r,i[r]=t(n,r),r++;return{values:i,keys:s}}render(o,e,t){return this.Ct(o,e,t).values}update(o,[e,t,a]){let s=fs(o),{values:i,keys:r}=this.Ct(e,t,a);if(!Array.isArray(s))return this.Pt=r,i;let n=this.Pt??=[],l=[],d,p,h=0,m=s.length-1,g=0,x=i.length-1;for(;h<=m&&g<=x;)if(s[h]===null)h++;else if(s[m]===null)m--;else if(n[h]===r[g])l[g]=ht(s[h],i[g]),h++,g++;else if(n[m]===r[x])l[x]=ht(s[m],i[x]),m--,x--;else if(n[h]===r[x])l[x]=ht(s[h],i[x]),mt(o,l[x+1],s[h]),h++,x--;else if(n[m]===r[g])l[g]=ht(s[m],i[g]),mt(o,s[h],s[m]),m--,g++;else if(d===void 0&&(d=Vo(r,g,x),p=Vo(n,h,m)),d.has(n[h]))if(d.has(n[m])){let _=p.get(r[g]),w=_!==void 0?s[_]:null;if(w===null){let f=mt(o,s[h]);ht(f,i[g]),l[g]=f}else l[g]=ht(w,i[g]),mt(o,s[h],w),s[_]=null;g++}else hs(s[m]),m--;else hs(s[h]),h++;for(;g<=x;){let _=mt(o,l[x+1]);ht(_,i[g]),l[g++]=_}for(;h<=m;){let _=s[h++];_!==null&&hs(_)}return this.Pt=r,ea(o,l),$e}}),ii="important",wl=" !"+ii,Od=Le(class extends We{constructor(o){if(super(o),o.type!==1||o.name!=="style"||o.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(o){return Object.keys(o).reduce((e,t)=>{let a=o[t];return a==null?e:e+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${a};`},"")}update(o,[e]){let{style:t}=o.element;if(this.Mt===void 0)return this.Mt=new Set(Object.keys(e)),this.render(e);for(let a of this.Mt)e[a]==null&&(this.Mt.delete(a),a.includes("-")?t.removeProperty(a):t[a]=null);for(let a in e){let s=e[a];if(s!=null){this.Mt.add(a);let i=typeof s=="string"&&s.endsWith(wl);a.includes("-")||i?t.setProperty(a,i?s.slice(0,-11):s,i?ii:""):t[a]=s}}return $e}}),Td=Le(class extends We{constructor(o){if(super(o),o.type!==2)throw Error("templateContent can only be used in child bindings")}render(o){return this.At===o?$e:(this.At=o,document.importNode(o.content,!0))}}),Tt=class extends We{constructor(e){if(super(e),this.gt=u,e.type!==2)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===u||e==null)return this.kt=void 0,this.gt=e;if(e===$e)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.gt)return this.kt;this.gt=e;let t=[e];return t.raw=t,this.kt={_$litType$:this.constructor.resultType,strings:t,values:[]}}};Tt.directiveName="unsafeHTML",Tt.resultType=1;var Id=Le(Tt);var aa=class extends Tt{};aa.directiveName="unsafeSVG",aa.resultType=2;var pe=Le(aa),Wo=o=>!ml(o)&&typeof o.then=="function",Yo=1073741823;var gs=class extends ta{constructor(){super(...arguments),this.Ot=Yo,this.Ut=[],this.ft=new Sa(this),this.vt=new qa}render(...e){return e.find(t=>!Wo(t))??$e}update(e,t){let a=this.Ut,s=a.length;this.Ut=t;let i=this.ft,r=this.vt;this.isConnected||this.disconnected();for(let n=0;n<t.length&&!(n>this.Ot);n++){let l=t[n];if(!Wo(l))return this.Ot=n,l;n<s&&l===a[n]||(this.Ot=Yo,s=0,Promise.resolve(l).then(async d=>{for(;r.get();)await r.get();let p=i.deref();if(p!==void 0){let h=p.Ut.indexOf(l);h>-1&&h<p.Ot&&(p.Ot=h,p.setValue(d))}}))}return $e}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},Pd=Le(gs);var yl=Symbol.for(""),$l=o=>{if(o?.r===yl)return o?._$litStatic$};var Ko=new Map,ri=o=>(e,...t)=>{let a=t.length,s,i,r=[],n=[],l,d=0,p=!1;for(;d<a;){for(l=e[d];d<a&&(i=t[d],(s=$l(i))!==void 0);)l+=s+e[++d],p=!0;d!==a&&n.push(i),r.push(l),d++}if(d===a&&r.push(e[a]),p){let h=r.join("$$lit$$");(e=Ko.get(h))===void 0&&(r.raw=r,Ko.set(h,e=r)),t=n}return o(e,...t)},Dd=ri(c),Rd=ri(ks);window.litDisableBundleWarning||console.warn("Lit has been loaded from a bundle that combines all core features into a single file. To reduce transfer size and parsing cost, consider using the `lit` npm package directly in your project.");var J={"panel-left-close":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/>',"panel-left-open":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>',"settings-2":'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',clapperboard:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 01-2 2H5a2 2 0 01-2-2Z"/>',activity:'<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',"toggle-right":'<circle cx="15" cy="12" r="3"/><rect width="20" height="14" x="2" y="5" rx="7"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',smartphone:'<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',contrast:'<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/>',"chart-pie":'<path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"/><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>',list:'<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',"calendar-off":'<path d="M4.2 4.2A2 2 0 0 0 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.82-1.18" /><path d="M21 15.5V6a2 2 0 0 0-2-2H9.5" /><path d="M16 2v4" /><path d="M3 10h7" /><path d="M21 10h-5.5" /><path d="m2 2 20 20" />',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',"layout-list":'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/><path d="M14 4h7"/><path d="M14 9h7"/><path d="M14 15h7"/><path d="M14 20h7"/>',menu:'<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',sunrise:'<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',search:'<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',ban:'<circle cx="12" cy="12" r="10"/><path d="M4.929 4.929 19.07 19.071"/>',paperclip:'<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',calendar:'<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>',"calendar-clock":'<path d="M16 14v2.2l1.6 1"/><path d="M16 2v3"/><path d="M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338"/><path d="M3 9h5.859"/><path d="M8 2v3"/><circle cx="16" cy="16" r="6"/>',"calendar-days":'<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',"list-checks":'<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',"list-todo":'<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><rect x="3" y="4" width="6" height="6" rx="1"/>',"shopping-cart":'<path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"/><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"/><circle cx="18" cy="20" r="2"/><circle cx="8" cy="20" r="2"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',download:'<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',package:'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/>',"door-open":'<path d="M11 20H2"/><path d="M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"/><path d="M11 4H8a2 2 0 0 0-2 2v14"/><path d="M14 12h.01"/><path d="M22 20h-3"/>',"hard-hat":'<path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M14 6a6 6 0 0 1 6 6v3"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><rect x="2" y="15" width="20" height="4" rx="1"/>',house:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',"book-open":'<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/>',lightbulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',gift:'<path d="M12 7v14"/><path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"/><rect x="3" y="7" width="18" height="4" rx="1"/>',plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',pill:'<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',dumbbell:'<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/>',briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',cpu:'<path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',leaf:'<path d="M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20"/><path d="M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13"/>',car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',dog:'<path d="M11.25 16.25h1.5L12 17z"/><path d="M16 14v.5"/><path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309"/><path d="M8 14v.5"/><path d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"/>',cat:'<path d="M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z"/><path d="M8 14v.5"/><path d="M16 14v.5"/><path d="M11.25 16.25h1.5L12 17l-.75-.75Z"/>',shirt:'<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',headphones:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',"gamepad-2":'<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>',baby:'<path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M15 12h.01"/><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/><path d="M9 12h.01"/>',"message-circle":'<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',send:'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',sparkles:'<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',ellipsis:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',"grip-vertical":'<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>',trash:'<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"sliders-horizontal":'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',"external-link":'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',"eye-off":'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',moon:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',"sun-moon":'<path d="M12 2v2"/><path d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715"/><path d="M16 12a4 4 0 0 0-4-4"/><path d="m19 5-1.256 1.256"/><path d="M20 12h2"/>',"undo-2":'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',"arrow-right-left":'<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',palette:'<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',"git-fork":'<circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"/><path d="M12 12v3"/>',inbox:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',"circle-check":'<circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/>',"brush-cleaning":'<path d="m16 22-1-4"/><path d="M19 14a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2h-3a1 1 0 0 1-1-1V4a2 2 0 0 0-4 0v5a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1"/><path d="M19 14H5l-1.973 6.767A1 1 0 0 0 4 22h16a1 1 0 0 0 .973-1.233z"/><path d="m8 22 1-4"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"folder-git-2":'<path d="M18 19a5 5 0 0 1-5-5v8"/><path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"/><circle cx="13" cy="12" r="2"/><circle cx="20" cy="19" r="2"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',tv:'<path d="m17 2-5 5-5-5"/><rect width="20" height="15" x="2" y="7" rx="2"/>',lamp:'<path d="M12 12v6"/><path d="M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"/><path d="M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"/>',hammer:'<path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/>',"flower-2":'<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"/><circle cx="12" cy="8" r="2"/><path d="M12 10v12"/><path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"/><path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"/>',"graduation-cap":'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',flame:'<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>',zap:'<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/>',"clipboard-list":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',"circle-alert":'<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',"arrow-up-right":'<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',"party-popper":'<path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"/><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"/>',"notebook-pen":'<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',pin:'<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',"square-check-big":'<path d="M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344"/><path d="m9 11 3 3L22 4"/>',"list-plus":'<path d="M16 5H3"/><path d="M11 12H3"/><path d="M16 19H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>',flag:'<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',"wifi-off":'<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',"clipboard-paste":'<path d="M11 14h10"/><path d="M16 4h2a2 2 0 0 1 2 2v1.344"/><path d="m17 18 4-4-4-4"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113"/><rect x="8" y="2" width="8" height="4" rx="1"/>',images:'<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/>',mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',"scan-text":'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8h8"/><path d="M7 12h10"/><path d="M7 16h6"/>',camera:'<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',"loader-circle":'<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',"message-square-text":'<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/>',upload:'<path d="M12 3v12" /><path d="m17 8-5-5-5 5" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />',archive:'<rect width="20" height="5" x="2" y="3" rx="1" /><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" /><path d="M10 12h4" />',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1" /><path d="M4 8v11a2 2 0 0 0 2 2h2" /><path d="M20 8v11a2 2 0 0 1-2 2h-2" /><path d="m9 15 3-3 3 3" /><path d="M12 12v9" />',sheet:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><line x1="3" x2="21" y1="9" y2="9" /><line x1="3" x2="21" y1="15" y2="15" /><line x1="9" x2="9" y1="9" y2="21" /><line x1="15" x2="15" y1="9" y2="21" />',braces:'<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" /><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />',"clock-fading":'<path d="M12 2a10 10 0 0 1 7.38 16.75" /><path d="M12 6v6l4 2" /><path d="M2.5 8.875a10 10 0 0 0-.5 3" /><path d="M2.83 16a10 10 0 0 0 2.43 3.4" /><path d="M4.636 5.235a10 10 0 0 1 .891-.857" /><path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />',info:'<circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />',trophy:'<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" /><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" /><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" /><path d="M4 22h16" /><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" /><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />',blocks:'<path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" /><rect x="14" y="2" width="8" height="8" rx="1" />',layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',receipt:'<path d="M12 17V7"/><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/>',hourglass:'<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',"user-round":'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>'};var ni="https://github.com/diegozapella63",kl=[["CronologIA","cronologia-ha","calendar-days","Agenda da fam\xEDlia, rem\xE9dios, rotinas e placar."],["ResolvIA","resolvia-ha","list-checks","Listas de tarefas com prazos, pontos e repeti\xE7\xE3o."],["GerencIA","gerencia-ha","wallet","Finan\xE7as da casa: caixa, cart\xF5es e investimentos."],["InventarIA","inventario-ha","package","Invent\xE1rio da casa: c\xF4modos, itens e valores."],["EconomIA","economia-ha","receipt","Lista de compras com o melhor pre\xE7o perto de casa."],["MemorIA","memoria-ha","book-open","Cadernos de anota\xE7\xE3o que abrem na hora certa."],["OdisseIA","odisseia","clapperboard","Filmes, s\xE9ries, jogos e livros da casa."],["CorrerIA","correria-ha","message-circle","Pergunte e pe\xE7a a qualquer app, na Conversa ou no WhatsApp."]],It=o=>c`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||J.info)}</svg>`,Al=o=>c`<span class="ab-wm">${o.slice(0,-2)}<span>${o.slice(-2)}</span></span>`,li=(o,e,t)=>c`<a class=${t} href=${o} target="_blank" rel="noopener">${e}</a>`;function ci({app:o,version:e}){return c`<div class="about">
    <div class="dobrar-linha"><button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".about" data-min="1" hidden></button></div>
    <div class="about-hero">
      <span class="ab-mark" aria-hidden="true">${It("zap")}</span>
      <h2 class="ab-name">Correr<span>IA</span> Code</h2>
      <p class="ab-what">desenvolvimento de softwares</p>
      <p class="ab-tag">Feito na correria, rodado pela IA.</p>
    </div>

    <div class="panel about-why">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${It("hourglass")}</span><h2>Por que CorrerIA?</h2></div>
      <p>Porque eu sou um programador sem tempo: vivo na correria. Então eu uso a IA para rodar tudo isso aqui. Ela escreve, testa e publica; eu dou as ideias e reclamo dos botões tortos.</p>
    </div>

    <div class="panel">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${It("layers")}</span><h2>Os apps</h2></div>
      <ul class="about-apps" aria-label="Os apps">
        ${kl.map(([t,a,s,i])=>c`<li>
            ${li(`${ni}/${a}`,c`<span class="mais-ic" aria-hidden="true">${It(s)}</span>
                <span class="mb"><b class="ab-app">${Al(t)}${t===o?c`<em class="ab-here">Este app · v${e}</em>`:""}</b><span>${i}</span></span>
                ${It("external-link")}`,`ab-row${t===o?" here":""}`)}
          </li>`)}
      </ul>
    </div>

    ${li(ni,c`${It("external-link")}Meu GitHub`,"btn primary ab-github")}
  </div>`}var di=Ea`
  .about-hero {
    position: relative;
    overflow: hidden;
    text-align: center;
    padding: 30px 20px 26px;
    margin-bottom: 18px;
    border-radius: var(--rv-r-card, 20px);
    border: 1px solid var(--rv-line);
    background:
      radial-gradient(120% 90% at 50% 0%, var(--rv-accent-soft), transparent 70%),
      var(--rv-surface);
  }
  .ab-mark {
    display: inline-grid;
    place-items: center;
    width: 58px;
    height: 58px;
    border-radius: 18px;
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    transform: rotate(-8deg);
    box-shadow: 0 10px 24px -12px var(--rv-accent);
  }
  .ab-mark .i {
    width: 30px;
    height: 30px;
    fill: currentColor;
    stroke-width: 1.4;
  }
  .ab-name {
    margin: 16px 0 4px;
    font-family: var(--rv-display);
    font-size: 34px;
    font-weight: 700;
    line-height: 1.05;
    color: var(--rv-text);
  }
  .ab-name span,
  .ab-wm span {
    color: var(--rv-accent-ink);
  }
  .ab-what {
    margin: 0;
    color: var(--rv-muted);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  @media (max-width: 360px) {
    .ab-what {
      font-size: 11px;
      letter-spacing: 0.06em;
    }
  }
  .ab-tag {
    margin: 14px 0 0;
    color: var(--rv-text);
    font-size: 16px;
    font-style: italic;
  }
  .about-why p {
    margin: 0 0 16px;
    color: var(--rv-text);
    font-size: 15px;
    line-height: 1.55;
  }
  .about-apps {
    list-style: none;
    margin: 0 0 6px;
    padding: 0;
  }
  .ab-row {
    display: flex;
    align-items: center;
    gap: 14px;
    min-height: 68px;
    padding: 10px 0;
    color: inherit;
    text-decoration: none;
    border-top: 1px solid var(--rv-line);
  }
  .about-apps > li:first-child > .ab-row {
    border-top: 0;
  }
  .ab-row .mb {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 2px;
  }
  .ab-row b {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 8px;
    font-family: var(--rv-display);
    font-size: 18px;
    font-weight: 600;
    line-height: 1.2;
  }
  .ab-row .mb > span {
    color: var(--rv-muted);
    font-size: 14px;
    line-height: 1.35;
  }
  .ab-row > .i {
    flex: none;
    width: 18px;
    height: 18px;
    color: var(--rv-faint);
  }
  .ab-here {
    font-family: var(--rv-body, inherit);
    font-size: 12px;
    font-style: normal;
    font-weight: 600;
    color: var(--rv-accent-ink);
    background: var(--rv-accent-soft);
    border-radius: 999px;
    padding: 2px 8px;
  }
  .ab-github {
    display: flex;
    width: 100%;
    margin: 4px 0 8px;
    text-decoration: none;
  }
  .ab-github .i {
    width: 19px;
    height: 19px;
  }
`;var Ss=(o,e="")=>c`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||J.star||"")}</svg>`,Sl=3e4,ql="O que voc\xEA escreve aqui a IA lembra em toda conversa, em todos os apps.";function Cl(o){let e=/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(o&&o.em||"");return[e?`${e[3]}/${e[2]}/${e[1]} ${e[4]}:${e[5]}`:"",o&&o.app,o&&o.quem].filter(Boolean).join(" \xB7 ")}var pi=`
  .mem-ia .mem-campo { display: flex; flex-direction: column; gap: 8px; margin-top: 4px; }
  .mem-ia .mem-campo .label { display: flex; align-items: center; gap: 8px; }
  .mem-ia textarea { width: 100%; box-sizing: border-box; height: auto; min-height: 50px; max-height: 40vh; field-sizing: content; resize: vertical; padding: 12px 14px; border-radius: 12px;
    border: 1px solid var(--rv-line-strong); background: var(--rv-surface-2); color: var(--rv-text); font: inherit; }
  .mem-ia textarea::placeholder { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .mem-ia textarea:focus { outline: none; border-color: var(--rv-accent); }
  .mem-ia .ai-actions { margin-top: 10px; }
  .mem-ia .mem-lista { list-style: none; margin: 14px 0 0; padding: 0; }
  .mem-ia .busca-rapida { margin: 14px 0 0; }
  .mem-ia .busca-nada { margin: 10px 0 0; }
  .mem-ia .mem-lista li { display: flex; align-items: center; gap: 10px; padding: 10px 0; border-top: 1px solid var(--rv-line); }
  .mem-ia .mem-lista li:first-child { border-top: 0; padding-top: 0; }
  .mem-ia .mem-lista li > span { flex: 1; min-width: 0; display: flex; flex-direction: column; overflow-wrap: anywhere; }
  .mem-ia .mem-lista small { color: var(--rv-muted); font-size: 13px; }
  /* PADROES.md, \xABApagar sempre em vermelho\xBB: o contorno e a lixeira vermelhos */
  .mem-ia .mem-del { flex: none; width: 44px; height: 44px; padding: 0; display: grid; place-items: center; border-radius: 12px;
    border: 1.5px solid color-mix(in srgb, var(--rv-late) 55%, transparent); background: transparent; color: var(--rv-late); cursor: pointer; }
  .mem-ia .mem-del svg { width: 20px; height: 20px; }
`,hi=o=>class extends o{_memoriaIaLoad(e=Date.now()){this._memIaAt&&e-this._memIaAt<Sl||(this._memIaAt=e,this._memIa===void 0&&(this._memIa=null),this._memoriaIaDo("get"))}async _memoriaIaDo(e,t={}){try{let a=await this._memoriaIaCall(e,t);this._memIa={lista:Array.isArray(a&&a.lista)?a.lista:[],max:a&&a.max||60}}catch(a){return e!=="get"&&this._showToast(a&&a.message||"N\xE3o consegui salvar"),!1}return this.requestUpdate(),!0}async _memoriaIaAdd(){let e=this.renderRoot&&this.renderRoot.querySelector("#mem-ia-texto");e&&await this._memoriaIaDo("add",{texto:e.value})&&(e.value="",this._showToast("A IA vai lembrar"))}async _memoriaIaDel(e){await this._memoriaIaDo("del",{frase:e})&&this._showToast("Apagado da mem\xF3ria")}_renderMemoriaIa(){this._memoriaIaLoad();let e=this._memIa&&this._memIa.lista||[],t=this._casa?e.filter(a=>this._casa("mem",a.texto,a.app||"",a.quem||"")):e;return c`<div class="panel mem-ia" id="memoria-ia">
        ${this._secHead("sparkles","Mem\xF3ria da IA",ql)}
        <div class="mem-campo">
          <label class="label" for="mem-ia-texto">${Ss("star","lbl-ic")}O que lembrar</label>
          <textarea id="mem-ia-texto" rows="1" maxlength="240" placeholder="O café é sempre o da marca azul" aria-label="O que lembrar"></textarea>
        </div>
        <div class="ai-actions"><button class="btn nova" id="mem-ia-salvar" @click=${()=>this._memoriaIaAdd()}>${Ss("plus")}Adicionar na memória</button></div>
        ${e.length>1&&this._buscaCampo?this._buscaCampo("mem","Procurar na mem\xF3ria",!t.length):u}
        ${t.length?c`<ul class="mem-lista">${t.map(a=>c`<li><span><b>${a.texto}</b><small>${Cl(a)}</small></span><button class="mem-del" tabindex="-1" aria-label="Apagar" @click=${()=>this._memoriaIaDel(a.id)}>${Ss("trash")}</button></li>`)}</ul>`:u}
      </div>`}};var Ia=(o,e="")=>c`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||J.star||"")}</svg>`,Pt=o=>String(o??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),ui=`
  .busca-rapida { display: flex; align-items: center; position: relative; margin: 0 0 18px; }
  .busca-rapida > .i { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); width: 18px; height: 18px; color: var(--rv-muted); pointer-events: none; }
  .busca-rapida input { flex: 1; min-width: 0; box-sizing: border-box; height: 50px; padding: 0 46px 0 42px; border-radius: 12px;
    border: 1px solid var(--rv-line-strong); background: var(--rv-surface-2); color: var(--rv-text); font: inherit; font-size: 16px; }
  .busca-rapida input:focus { outline: none; border-color: var(--rv-accent); }
  .busca-rapida input::-webkit-search-cancel-button { display: none; }
  .busca-rapida .busca-x { position: absolute; right: 4px; top: 50%; transform: translateY(-50%); width: 42px; height: 42px; padding: 0;
    display: grid; place-items: center; border: 0; border-radius: 50%; background: none; color: var(--rv-muted); cursor: pointer;
    -webkit-tap-highlight-color: transparent; }
  .busca-rapida .busca-x .i { width: 18px; height: 18px; }
  /* a dica da tecla \xAB/\xBB no Procurar: s\xF3 no computador, com o campo vazio */
  .busca-rapida, .search-box { position: relative; }
  .busca-rapida kbd, .search-box kbd { position: absolute; top: 50%; right: 12px; transform: translateY(-50%); padding: 3px 6px; border: 1px solid var(--rv-line-strong); border-bottom-width: 2px; border-radius: 5px; background: var(--rv-surface); color: var(--rv-muted); font-size: 12px; font-weight: 500; line-height: 1; pointer-events: none; }
  .busca-rapida input:focus ~ kbd, .search-box input:focus ~ kbd, .busca-rapida input:not(:placeholder-shown) ~ kbd, .search-box input:not(:placeholder-shown) ~ kbd { display: none; }
  @media (max-width: 999px), (pointer: coarse) { .busca-rapida kbd, .search-box kbd { display: none; } }
  .busca-nada { color: var(--rv-muted); margin: 0 0 18px; }
  .busca-nada[hidden] { display: none; }
  .busca-nada > p { margin: 0 0 12px; }
  .busca-nada > .btn { width: 100%; }
  @media (min-width: 700px) { .busca-nada > .btn { width: 280px; } }
  /* O Selecionar (o PADROES.md, \xABSelecionar\xBB): a marca \xE9 o c\xEDrculo de 26 px na ponta esquerda da linha; a barra dos bot\xF5es
     tem fundo e encosta na barra de baixo, e a lista n\xE3o aparece atrav\xE9s deles. */
  .sel-mark { flex: none; box-sizing: border-box; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; border: 2px solid var(--rv-line-strong); color: transparent; }
  .sel-mark .i { width: 15px; height: 15px; stroke-width: 3; }
  .sel-mark.on { background: var(--rv-accent); border-color: var(--rv-accent); color: var(--rv-on-accent); }
  .sel-bar { position: sticky; z-index: 5; bottom: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; margin: 12px -6px 0; padding: 10px 6px; background: var(--rv-bg); border-top: 1px solid var(--rv-line); }
  .sel-bar.dois { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sel-bar.tres { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .sel-bar .btn { width: 100%; min-width: 0; padding: 0 8px; }
  .sel-bar .btn.outline { background: var(--rv-surface); }
  /* o que n\xE3o chegou (deNovo), com 18 px dos quatro lados; dentro de uma janela, sem outra moldura */
  .panel.nao-veio { padding-bottom: 18px; }
  .nao-veio > p { color: var(--rv-muted); margin: 0 0 12px; }
  .panel.nao-veio > p:first-child { margin-top: 12px; }
  .sheet .panel.nao-veio { background: none; border: 0; padding: 0; margin: 0; }
  .nao-veio > .btn { width: 100%; }
  @media (min-width: 700px) { .nao-veio > .btn { width: 280px; } }
  .busca-linha { display: flex; align-items: center; gap: 12px; margin: 0 0 18px; }
  .busca-linha > .busca-rapida { flex: 1; min-width: 0; margin: 0; }
  .busca-linha > .dobrar-tudo { flex: none; }
  .busca-linha input { text-overflow: ellipsis; }
  [data-busca-fora] { display: none !important; }
  /* As Configura\xE7\xF5es em linhas de dois (o dono: "amei a ideia de duas colunas nas config. faz em TODOS os apps na config.";
     "deixar os cards sempre alinhados igual fizemos no ronda\u2026 eles sempre 'encerram' junto seus cards"): no computador, os
     cart\xF5es de cada aba dois a dois, na ordem de sempre, e os dois de uma linha com a altura do maior; um fechado fica s\xF3
     com o t\xEDtulo; um cart\xE3o sozinho usa a largura toda. No celular, um embaixo do outro, como sempre. */
  @media (min-width: 1000px) {
    .cfg-pares { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; align-items: stretch; align-content: start; }
    .cfg-pares > .cfg-junto { display: contents !important; }
    .cfg-pares > *, .cfg-pares > .cfg-junto > * { min-width: 0; }
    .cfg-pares > :not(.cfg-junto), .cfg-pares > .cfg-junto > * { margin-top: 0 !important; margin-bottom: 0 !important; }
    .cfg-pares > .fechada, .cfg-pares > .cfg-junto > .fechada { align-self: start; }
    .cfg-pares.mos-um > *, .cfg-pares.mos-um > .cfg-junto > * { grid-column: 1 / -1; }
  }
  ::highlight(busca-rapida) { background-color: color-mix(in srgb, var(--rv-accent) 26%, var(--rv-surface)); color: var(--rv-text); text-decoration: underline 2px var(--rv-accent); text-underline-offset: 2px; }
`,Dt=o=>typeof o=="boolean"?o:typeof matchMedia=="function"&&!matchMedia("(min-width: 1000px)").matches,qs=(o,e,t)=>typeof window<"u"&&typeof window.realcarBusca=="function"?window.realcarBusca(o,e,t):0,Cs="Nada com esse nome. Tente outra palavra.",lt=(o,e)=>o instanceof TypeError||o&&o.code==="disconnected"?"Sem conex\xE3o com o Home Assistant.":`O ${e} n\xE3o respondeu.`,gt=(o,e)=>c`<div class="panel nao-veio" role="status"><p>${o}</p><button type="button" class="btn outline" @click=${e}>${Ia("rotate-ccw")}Tentar de novo</button></div>`,sa=(o,e)=>{let t=Pt(o);return Pt(e).split(" ").every(a=>t.includes(a))},El=150,Ml=o=>[...o.children].flatMap(e=>e.classList.contains("cfg-junto")?[...e.children]:[e]);function Ol(o){o.classList.toggle("mos-um",Ml(o).filter(e=>e.getClientRects().length>0).length<2)}var mi=o=>class extends o{_buscando(e){return!!this._busca&&!!Pt(this._busca[e])}_casa(e,...t){return!this._buscando(e)||sa(t.join(" "),this._busca[e])}_buscaCampo(e,t,a=!1,s=u){let i=this._busca&&this._busca[e]||"",r=c`<div class="busca-rapida">${Ia("search")}<input id=${`busca-${e}`} type="search" autocomplete="off" enterkeyhint="search" placeholder="Procurar" aria-label=${t}
          .value=${i} @input=${n=>this._busca={...this._busca||{},[e]:n.target.value}}
          @keydown=${n=>{n.key==="Escape"&&i&&(n.stopPropagation(),this._buscaLimpar(e))}} />${e==="mem"?u:c`<kbd aria-hidden="true">/</kbd>`}
        ${i?c`<button type="button" class="busca-x" aria-label="Limpar a busca" @click=${()=>this._buscaLimpar(e)}>${Ia("x")}</button>`:u}</div>`;return c`${s===u?r:c`<div class="busca-linha">${r}${s}</div>`}
        ${a&&this._buscando(e)?this._buscaNada(e):u}`}_buscaNada(e,t="",a=()=>this._buscaLimpar(e)){return c`<div class="busca-nada" role="status" id=${t||u} ?hidden=${!!t}><p>${Cs}</p><button type="button" class="btn outline" @click=${a}>${Ia("x")}Limpar</button></div>`}_buscaLimpar(e){let t={...this._busca||{}};delete t[e],this._busca=t}_buscaSaiu(){this._busca&&Object.keys(this._busca).length&&(this._busca={}),clearTimeout(this._realceT),this._realceQ="",qs(null,"")}_realcarDepois(e=""){let t=Pt(e)?e:Object.values(this._busca||{}).find(a=>Pt(a))||"";if(clearTimeout(this._realceT),!Pt(t)){this._realceQ&&(this._realceQ="",qs(null,""));return}this._realceT=setTimeout(()=>{this._realceQ=t,qs(this.renderRoot,t)},El)}_cfgPares(){this._cfgParesRaf||!this.renderRoot?.querySelector(".cfg-pares")||(this._cfgParesRaf=requestAnimationFrame(()=>{if(this._cfgParesRaf=0,this.renderRoot)for(let e of this.renderRoot.querySelectorAll(".cfg-pares"))Ol(e)}))}_buscaCartoes(e,t){let a=[...e.querySelectorAll(".panel")].filter(i=>!i.parentElement.closest(".panel")),s=!1;for(let i of a)!this._buscando(t)||sa(i.textContent,this._busca[t])?(i.removeAttribute("data-busca-fora"),s=!0):i.setAttribute("data-busca-fora","");return s}};var Es=(o,e="")=>c`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||J.star||"")}</svg>`,Tl=/(Q|More|Adding|Busy|Open|Shut)$|^(busy|err|erro|step|rec|shut|aberto|loading)$/,gi=`
  .sair-fundo { position: fixed; inset: 0; z-index: 60; background: rgba(0, 0, 0, .45); display: flex; align-items: center; justify-content: center; padding: 20px; }
  .sair-caixa { width: 100%; max-width: 420px; box-sizing: border-box; background: var(--rv-surface, var(--rv-bg)); color: var(--rv-text); border-radius: 22px; padding: 20px 18px 18px; box-shadow: 0 20px 60px rgba(0, 0, 0, .4); }
  .sair-caixa .sair-cab { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
  .sair-caixa .sair-cab .ic { flex: none; width: 38px; height: 38px; border-radius: 12px; display: grid; place-items: center; background: var(--rv-accent-soft); color: var(--rv-accent-ink); }
  .sair-caixa .sair-cab .ic .i { width: 20px; height: 20px; }
  .sair-caixa h2 { margin: 0; font-family: var(--rv-display); font-size: 23px; font-weight: 700; line-height: 1.1; }
  .sair-caixa p { margin: 0 0 16px; color: var(--rv-muted); }
  .sair-caixa .sair-bts { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .sair-caixa .sair-bts button { height: 50px; border-radius: 12px; font: inherit; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; }
  .sair-caixa .sair-bts .i { width: 18px; height: 18px; }
  .sair-caixa .sair-descartar { background: transparent; border: 1.5px solid color-mix(in srgb, var(--rv-late) 55%, transparent); color: var(--rv-late); }
  .sair-caixa .sair-salvar { background: var(--acao, #1a7f37); border: 0; color: #fff; }
`,fi=(o,e)=>JSON.stringify(e.map(t=>o?o[t]:void 0)),vi=o=>class extends o{_guardaAbriu(){let e=this._form;if(!this._sheet||!e||!this._guardaSalvar(this._sheet)){this._guarda=null;return}let t=Object.keys(e).filter(a=>!Tl.test(a));this._guarda={sheet:this._sheet,chaves:t,sinal:fi(e,t)},this._sair=!1}_mudou(){let e=this._guarda;return!!(e&&this._sheet===e.sheet&&this._form&&fi(this._form,e.chaves)!==e.sinal)}_fechar(){if(this._mudou()){this._sair=!0,this.requestUpdate();return}this._closeSheet()}_guardaPop(){return this._guardaPula?(this._guardaPula=!1,this.requestUpdate(),!0):this._mudou()?this._sair?(this._sair=!1,this._guarda=null,!1):(this._guardaPula=!0,this._sair=!0,history.forward(),setTimeout(()=>{this._guardaPula&&(this._guardaPula=!1,this.requestUpdate())},800),!0):!1}_sairDescartar(){this._sair=!1,this._guarda=null,this._closeSheet()}async _sairSalvar(){this._sair=!1;let e=this._guardaSalvar(this._sheet);this.requestUpdate(),e&&typeof this[e]=="function"&&await this[e]()}_renderSair(){return!this._sair||!this._mudou()?u:c`<div class="sair-fundo" @click=${e=>{e.target===e.currentTarget&&(this._sair=!1,this.requestUpdate())}}>
        <div class="sair-caixa" role="alertdialog" aria-modal="true" aria-labelledby="sair-t">
          <div class="sair-cab"><span class="ic">${Es("circle-alert")}</span><h2 id="sair-t">Salvar as mudanças?</h2></div>
          <p>Você mudou e não salvou.</p>
          <div class="sair-bts">
            <button class="sair-descartar" @click=${()=>this._sairDescartar()}>${Es("x")}Descartar</button>
            <button class="sair-salvar" @click=${()=>this._sairSalvar()}>${Es("check")}Salvar</button>
          </div>
        </div>
      </div>`}};var Pa=o=>c`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o])}</svg>`,Da=o=>String(o).padStart(2,"0"),Il=o=>{let e=new Date(o);return`${Da(e.getDate())}/${Da(e.getMonth()+1)}/${e.getFullYear()}, ${Da(e.getHours())}:${Da(e.getMinutes())}`},bi=o=>class extends o{_dadosMudou(e){!e&&!this._dados||(this._dados=e,this.requestUpdate())}_dadosNaoAbriu(){return!!(this._dados&&this._dados.nao_abriu)}_administra(){return!0}_dadosFaixa(){let e=this._dados||{},t=e.nao_abriu?"O que voc\xEA mudar agora n\xE3o fica guardado: os dados n\xE3o abriram.":e.falha==="cheio"?"O disco do Home Assistant est\xE1 cheio: o que voc\xEA mudar agora n\xE3o fica guardado. Apague backups antigos em Configura\xE7\xF5es \u203A Sistema \u203A Backups.":e.falha?"N\xE3o consegui guardar o que mudou. Tento de novo sozinho.":"";return t?c`<div class="offline" role="alert">${Pa("triangle-alert")}<span>${t}</span></div>`:u}_dadosCard(e=!1){let t=this._dados||{},a=this._administra(),s=i=>this._secHead("triangle-alert","Os dados n\xE3o abriram",i);return t.nao_abriu?c`<div class="panel dados-aviso">
          ${s(`N\xE3o consegui abrir os dados guardados. Nada foi apagado. ${a?"Restaure um backup ou importe um arquivo.":"Quem administra o Home Assistant pode restaurar uma vers\xE3o."}${e?" At\xE9 l\xE1, o Exportar e o Criar backup ficam desligados, para n\xE3o guardar uma casa vazia.":""}`)}
          ${e||!a?u:c`<div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openBackups()}>${Pa("archive-restore")}Ver backups</button></div>`}
        </div>`:!t.voltou||e?u:c`<div class="panel dados-aviso">
        ${s(`O arquivo dos dados estragou. Voltei \xE0 vers\xE3o de ${Il(t.voltou)}. O que mudou depois dela se perdeu.`)}
        <div class="btn-row sec-actions ${a?"two":""}">
          <button class="btn outline sm" @click=${()=>this._dadosEntendi()}>${Pa("check")}Entendi</button>
          ${a?c`<button class="btn outline sm" @click=${()=>this._openVersions()}>${Pa("archive-restore")}Ver versões</button>`:u}
        </div>
      </div>`}_dadosEntendido(){return this.api.dadosEntendi()}async _dadosEntendi(){try{await this._dadosEntendido()}catch(e){this._showToast(e.message)}}},xi=`
  .dados-aviso .mais-ic { background: var(--rv-late-soft); color: var(--rv-late); }
  .dados-aviso .sec-actions { display: grid; grid-template-columns: 1fr; gap: 8px; }
  .dados-aviso .sec-actions.two { grid-template-columns: 1fr 1fr; }
  .dados-aviso .sec-actions .btn { width: 100%; min-width: 0; min-height: 50px; padding: 0 10px; font-size: 15px; justify-content: center; }
  @media (min-width: 1000px) {
    .dados-aviso .sec-actions { grid-template-columns: 280px; justify-content: end; }
    .dados-aviso .sec-actions.two { grid-template-columns: 280px 280px; }
    .cfg-pares .dados-aviso { grid-column: 1 / -1; } /* na aba Dados, a largura toda: \xE9 sobre os cart\xF5es de baixo */
  }
`;var _i=o=>c`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o])}</svg>`,Ms=(o,e=[])=>c`<div class="panel comeco"><div>
  <div class="mais-head"><span class="mais-ic" aria-hidden="true">${_i("flag")}</span><h2>Vamos começar</h2></div>
  <p class="panel-lead">${o}</p>
  ${e.length?c`<div class="comeco-acts">${e.map(([t,a,s,i="outline"])=>c`<button type="button" class="btn ${i}" @click=${s}>${_i(t)}${a}</button>`)}</div>`:u}
</div></div>`,wi=`
  .comeco .panel-lead { margin: 0 0 16px; }
  .comeco-acts { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; padding-bottom: 16px; }
  .comeco-acts > .btn { width: 100%; min-width: 0; margin: 0; }
  @media (min-width: 1000px) {
    .comeco-acts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .comeco-acts:not(.sc-linha) > :first-child:nth-last-child(odd) { grid-column: 1 / -1; }
  }
`;var yi=["item","lista"];function Pl(o){let e;try{e=new URL(o)}catch{return null}let t=String(e.searchParams.get("novo")||"").trim().slice(0,40),a=String(e.searchParams.get("equipamento")||"").trim(),s=String(e.searchParams.get("editar")||"").trim().slice(0,255),i=String(e.searchParams.get("lista")||"").trim();return t?{tipo:t,janela:e.searchParams.get("janela")==="1",.../^[A-Za-z0-9_.:-]{1,80}$/.test(a)?{equip:a}:{},...s&&/^todo\.[a-z0-9_]{1,80}$/.test(i)?{editar:s,lista:i}:{}}:null}function Dl(o,e=window){if(!e||!e.parent||e.parent===e)return!1;try{return e.parent.postMessage(o,e.location.origin),!0}catch{return!1}}function Rl(o,e=window){let t=a=>{a.source!==e.parent||a.origin!==e.location.origin||!a.data||a.data.novo!=="fechar"||o(a.data)};return e.addEventListener("message",t),()=>e.removeEventListener("message",t)}var oa=o=>{if(o==null)return null;try{return structuredClone(o)}catch{return JSON.parse(JSON.stringify(o))}};function zl(o=window){let e=o.history;if(e.__naMemoria)return e.__naMemoria;let t=[oa(e.state)],a=0,s=()=>{let n=oa(t[a]);setTimeout(()=>{let l=o.PopStateEvent;o.dispatchEvent(typeof l=="function"?new l("popstate",{state:n}):Object.assign(new o.Event("popstate"),{state:n}))},0)},i=n=>{let l=a+n;!n||l<0||l>=t.length||(a=l,s())},r={get pos(){return a},get tamanho(){return t.length}};return Object.defineProperty(e,"state",{configurable:!0,get:()=>oa(t[a])}),e.pushState=n=>{t.splice(a+1,t.length,oa(n)),a=t.length-1},e.replaceState=n=>{t[a]=oa(n)},e.back=()=>i(-1),e.forward=()=>i(1),e.go=(n=0)=>i(Number(n)||0),e.__naMemoria=r,r}var $i=o=>class extends o{_janelaLer(e=window){let t=Pl(e.location.href);this._janelaWin=e,this._janela=t&&t.janela?{tipo:t.tipo,fase:"abrindo",ultimo:null,salvando:!1,equip:t.equip||"",editar:t.editar||"",lista:t.lista||""}:null,this._janela&&(this._janela.hist=zl(e),e.document&&e.document.documentElement.setAttribute("data-janela",""))}_janelaAvisa(e){this._janela&&(this._janela.ultimo=e),Dl(e,this._janelaWin)}async _janelaComeca(){let e=this._janela;if(e){if(this._paraOrdens=Rl(()=>this._janelaOrdem(),this._janelaWin),!yi.includes(e.tipo)){e.fase="fim",this._janelaAvisa({novo:"fechou",tipo:e.tipo,erro:"tipo"});return}await this._novoPronto(),e.fase==="abrindo"&&(this._novoAbre(e.tipo),this._sheet||(e.fase="vazia"),this.requestUpdate())}}async _novoPeloCaminho(e){return yi.includes(e)?(await this._novoPronto(),this._novoAbre(e),!0):!1}_janelaVer(){let e=this._janela;e&&(e.fase==="abrindo"&&this._sheet||e.fase==="vazia"&&!e.ultimo?(e.fase==="abrindo"&&(e.fase="aberta"),this._janelaAvisa({novo:"pronto",tipo:e.tipo})):e.fase==="aberta"&&!this._sheet&&!e.salvando&&(e.fase="fim",this._janelaAvisa({novo:"fechou",tipo:e.tipo})))}_janelaOrdem(){let e=this._janela;if(!e.salvando){if(e.fase==="fim")return this._janelaAvisa(e.ultimo);if(e.fase==="aberta"&&this._sheet){e.hist.pos>0?this._janelaWin.history.back():this._fechar();return}e.fase="fim",this._janelaAvisa({novo:"fechou",tipo:e.tipo}),this.requestUpdate()}}_janelaAdicionou(e){let t=this._janela;t&&this._janelaAvisa(e?{novo:"adicionado",tipo:t.tipo,nome:e}:{novo:"adicionado",tipo:t.tipo})}_janelaSalva(){this._janela&&(this._janela.salvando=!0)}_janelaSalvou(e,t,a){let s=this._janela;return s?(s.salvando=!1,e?(s.fase="fim",this._janelaAvisa(t?{novo:"salvo",tipo:s.tipo,nome:t}:{novo:"salvo",tipo:s.tipo})):a(),this.requestUpdate(),!0):!1}};var ki=o=>String(o).padStart(2,"0"),Ts=o=>`${o.getFullYear()}-${ki(o.getMonth()+1)}-${ki(o.getDate())}`,Ai=o=>{let[e,t,a]=String(o).slice(0,10).split("-").map(Number);return new Date(e,t-1,a)},Si=/^\d{4}-\d{2}-\d{2}/,Ll=[["01-01","Confraterniza\xE7\xE3o mundial"],["04-21","Tiradentes"],["05-01","Dia do trabalho"],["09-07","Independ\xEAncia do Brasil"],["10-12","Nossa Senhora Aparecida"],["11-02","Finados"],["11-15","Proclama\xE7\xE3o da Rep\xFAblica"],["11-20","Dia da consci\xEAncia negra"],["12-25","Natal"]],Nl=[[-48,"Carnaval"],[-47,"Carnaval"],[-2,"Sexta-feira Santa"],[0,"P\xE1scoa"],[60,"Corpus Christi"]];function Fl(o){let e=o%19,t=Math.floor(o/100),a=o%100,s=(19*e+t-Math.floor(t/4)-Math.floor((t-Math.floor((t+8)/25)+1)/3)+15)%30,i=(32+2*(t%4)+2*Math.floor(a/4)-s-a%4)%7,r=Math.floor((e+11*s+22*i)/451),n=s+i-7*r+114;return Ts(new Date(o,Math.floor(n/31)-1,n%31+1))}var Os=new Map;function jl(o){if(!Os.has(o)){let e=Ai(Fl(o)),t={};for(let[a,s]of Nl)t[Ts(new Date(e.getFullYear(),e.getMonth(),e.getDate()+a))]=s;for(let[a,s]of Ll)(a!=="11-20"||o>=2024)&&(t[`${o}-${a}`]=s);Os.set(o,Object.fromEntries(Object.entries(t).sort(([a],[s])=>a.localeCompare(s))))}return Os.get(o)}var Ra={};function Is(o){Ra={};for(let[e,t]of Object.entries(o&&typeof o=="object"?o:{})){if(!/^\d{4}$/.test(e)||!t||typeof t!="object"||Array.isArray(t))continue;let a=Object.entries(t).filter(([s,i])=>s.startsWith(`${e}-`)&&Si.test(s)&&typeof i=="string"&&i.trim());a.length&&(Ra[Number(e)]=Object.fromEntries(a.map(([s,i])=>[s.slice(0,10),i.trim().slice(0,60)])))}return Object.keys(Ra).map(Number)}var Bl=o=>Ra[o]||jl(o);function Ps(o){let e=o instanceof Date?Ts(o):String(o||"");return Si.test(e)&&Bl(Number(e.slice(0,4)))[e.slice(0,10)]||""}function qi(o){let e=o instanceof Date?o:Ai(o);return e.getDay()!==0&&e.getDay()!==6&&!Ps(e)}var U={CREATE:1,DELETE:2,UPDATE:4,MOVE:8,DUE_DATE:16,DUE_DATETIME:32,DESCRIPTION:64},K=(o,e)=>((o||0)&e)===e,Ke=[{id:"vermelho",label:"Vermelho",fill:"#FF5A4F",ink:"#C42A1F",claro:"#FF7268"},{id:"coral",label:"Coral",fill:"#FF8A65",ink:"#B23909"},{id:"laranja",label:"Laranja",fill:"#FFA23E",ink:"#A34A07"},{id:"ouro",label:"Ouro",fill:"#F2C14E",ink:"#8A6100"},{id:"verde",label:"Verde",fill:"#8BD45F",ink:"#3F7A17"},{id:"menta",label:"Menta",fill:"#4ED3A6",ink:"#0E7A57"},{id:"turquesa",label:"Turquesa",fill:"#3CCBDA",ink:"#0B7285"},{id:"azul",label:"Azul",fill:"#62B5FF",ink:"#0B67A8"},{id:"indigo",label:"\xCDndigo",fill:"#8F9BFF",ink:"#3D4BC2"},{id:"lilas",label:"Lil\xE1s",fill:"#B99BFF",ink:"#6D3FD6"},{id:"rosa",label:"Rosa",fill:"#FF77A9",ink:"#BE185D"},{id:"grafite",label:"Grafite",fill:"#B5B9C2",ink:"#4E5560"}],Ci=["vermelho","coral","rosa","laranja","lilas","ouro"],Hl={framboesa:"#E8508A"},Ei=o=>{let e=parseInt(o.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]};function Ul(o){let[e,t,a]=Ei(o),s=Ke[0],i=1/0;for(let r of Ke){let[n,l,d]=Ei(r.fill),p=(e-n)**2+(t-l)**2+(a-d)**2;p<i&&([s,i]=[r,p])}return s}var He=o=>{let e=Ke.find(a=>a.id===o);if(e||typeof o!="string")return e;let t=Hl[o]||(/^#[0-9a-f]{6}$/i.test(o)?o:null);return t?Ul(t):void 0},Rs=o=>He(Ci[o%Ci.length]);function zs(o,e){let t=o.replace("#",""),a=parseInt(t.length===3?t.replace(/./g,s=>s+s):t,16);return`rgba(${a>>16&255}, ${a>>8&255}, ${a&255}, ${e})`}var Ls={id:"sem",label:"Sem cor",fill:"",ink:"",none:!0};function _e(o,e,t="c"){return o&&o.none?`--${t}:var(--rv-text-2);--${t}i:var(--rv-text-2);--${t}s:var(--rv-surface-2);`:`--${t}:${o.fill};--${t}i:${e?o.claro||o.fill:o.ink};--${t}s:${zs(o.fill,.15)};`}var ge=o=>(o||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),Mi=o=>Array.from(o||"",e=>{if(e.length!==1)return e;let t=e.normalize("NFD")[0]||e;return t.toLowerCase().length===1?t.toLowerCase():e}).join("");function Ti(o,e){let t=Mi(o),a=Mi(e).replace(/\s+/g," ").trim(),s=l=>{let d=[];for(let p=l?t.indexOf(l):-1;p!==-1;p=t.indexOf(l,p+l.length))d.push([p,p+l.length]);return d},i=s(a);if(i.length)return i;let r=l=>/[\p{L}\p{N}]/u.test(l||""),n=[];for(let[l,d]of a.split(" ").flatMap(s).sort((p,h)=>p[0]-h[0])){if(d-l<3&&(r(t[l-1])||r(t[d])))continue;let p=n[n.length-1];p&&l<p[1]?p[1]=Math.max(p[1],d):n.push([l,d])}return n}var Y=(o,e,t)=>`${o} ${o===1?e:t}`;function Ii(o,e,t){let a=[],s=i=>t==="quem"?i.owner?ge(i.owner.trim()):"":i.group||"";if(t==="quem"||t==="dispositivo"){let i=new Map;if(t==="quem")for(let n of[...o,...e])n.owner&&!i.has(s(n))&&i.set(s(n),n.owner.trim());for(let n of o){let l=s(n),d=a.find(p=>p.key===l);d||a.push(d={key:l,lists:[]}),d.lists.push(n)}for(let n of a)n.name=t==="quem"?i.get(n.key)||"De todos":n.key||(a.length>1?"Listas locais":"Listas"),n.icon=t==="quem"?n.key?"user-round":"users":n.key?"layout-list":"list-checks";let r=n=>n.lists.reduce((l,d)=>l+(d.pending||0),0);t==="quem"?a.sort((n,l)=>(n.key?0:1)-(l.key?0:1)||n.name.localeCompare(l.name,"pt-BR")):a.sort((n,l)=>r(l)-r(n)||(n.key?1:0)-(l.key?1:0))}else o.length&&a.push({key:"",name:"Listas",icon:"list-checks",lists:o});for(let i of a)i.off=[];e.length&&!a.length&&a.push({key:"",name:"Listas",icon:"list-checks",lists:[],off:[]});for(let i of e)(a.find(r=>t!=="nenhum"&&r.key===s(i))||a[a.length-1]).off.push(i);return a}function Pi(o){let e=new Map,t=new Map;for(let{l:s,hits:i}of o){let r=s.owner?ge(s.owner.trim()):"";r&&!t.has(r)&&t.set(r,s.owner.trim());for(let n of i)(e.has(r)?e.get(r):e.set(r,[]).get(r)).push({l:s,i:n})}return[...[...t.entries()].sort((s,i)=>s[1].localeCompare(i[1],"pt-BR")).map(([s,i])=>({id:`quem:${s}`,name:i,icon:"user-round",rows:e.get(s)})),...e.has("")?[{id:"quem:",name:"De todos",icon:"users",rows:e.get("")}]:[]]}var ia=o=>String(o||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim().slice(0,255),at=o=>{let e=o.target.value.replace(/\D/g,"");return e!==o.target.value&&(o.target.value=e),e},ue=(o,e=38)=>o.length>e?o.slice(0,e-1).trimEnd()+"\u2026":o,ce=o=>o.uid||o.summary,xe=o=>o.status==="completed",Ns=o=>o.filter(e=>!xe(e)).length>1,qt="Sem conex\xE3o com o Home Assistant. Tente de novo.",Di="O Home Assistant n\xE3o respondeu. Espere um pouco e tente de novo.",st="N\xE3o deu certo. Tente de novo.",Vl="A sess\xE3o do Home Assistant expirou. Recarregue a p\xE1gina.",Wl="O ResolvIA n\xE3o respondeu. Espere um pouco e tente de novo.";function La(o){let[e,t]=o.ok||[401,403].includes(o.status)?[Vl,"sessao"]:o.status===413?["O arquivo \xE9 grande demais. Escolha um menor.","too_big"]:[Wl,"app_fora"];return Object.assign(new Error(e),{code:t})}var ct=o=>o instanceof TypeError||["disconnected","ha_fora"].includes(o&&o.code);function Se(o,e=st){return ct(o)?qt:o&&o.message&&(!o.name||o.name==="Error")?o.message:(console.warn(o),e)}var Yl=["timeout","unauthorized","unavailable","no_copy","nao_abriu","sessao","app_fora"];function Fs(o,e){let t=Se(e);return`${o} ${t===st?"Tente de novo.":t}`}var ke=(o,e)=>ct(e)||Yl.includes(e&&e.code)?Se(e):Fs(o,e);function Ee(o,e,t="",a=""){o._salvando?o._salvando.faltou.push({oque:t,porque:Se(e),rede:ct(e)||(e&&e.code)==="timeout"}):o._showToast(a||Se(e))}function Ri(o,e){let t=o.states[e],a=t&&t.attributes&&t.attributes.friendly_name||e.split(".")[1].replace(/_/g," "),s=o.entities&&o.entities[e],i=s&&s.device_id&&o.devices?o.devices[s.device_id]:void 0,r=i?i.name_by_user||i.name:void 0,n=a,l=r||null;return r&&a.toLowerCase().startsWith(r.toLowerCase()+" ")&&(n=a.slice(r.length+1)),n=n.charAt(0).toUpperCase()+n.slice(1),{name:n,group:l}}var Kl=[[/shopping|compra|mercado|supermerc|feira/,"shopping-cart"],[/problem|erro|alerta|falha/,"triangle-alert"],[/update|atualiza/,"download"],[/hacs|addon|add-on|integra/,"package"],[/casa|home|lar\b/,"house"],[/conserto|manuten|reparo|obra/,"wrench"],[/trabalho|work|job|cliente/,"briefcase"],[/estudo|curso|faculdade|escola/,"graduation-cap"],[/leitura|livro|book/,"book-open"],[/viagem|trip|travel|ferias|férias/,"plane"],[/remedio|remédio|saude|saúde|farmacia/,"pill"],[/treino|academia|gym|exerc/,"dumbbell"],[/presente|gift|aniversar/,"gift"],[/ideia|idea/,"lightbulb"],[/receita|comida|jantar|almoço|almoco/,"utensils"],[/jardim|planta|horta/,"flower-2"],[/carro|auto/,"car"],[/\bpets?\b|cachorro|dog\b/,"dog"],[/gato|cat\b/,"cat"],[/filme|serie|série|tv/,"tv"],[/jogo|game/,"gamepad-2"],[/conta|financ|dinheiro|pagar/,"wallet"]];function js(o){let e=ge(o);for(let[t,a]of Kl)if(t.test(e))return a;return"list-checks"}var zi=["list-checks","shopping-cart","house","wrench","package","download","triangle-alert","briefcase","graduation-cap","book-open","lightbulb","star","heart","gift","plane","pill","dumbbell","utensils","flower-2","car","dog","cat","tv","gamepad-2","headphones","wallet","baby","cpu","monitor","sparkles","flame","zap"],Bs={"list-checks":"Lista","shopping-cart":"Carrinho",house:"Casa",wrench:"Ferramenta",package:"Pacote",download:"Baixar","triangle-alert":"Alerta",briefcase:"Trabalho","graduation-cap":"Estudos","book-open":"Livro",lightbulb:"Ideia",star:"Estrela",heart:"Cora\xE7\xE3o",gift:"Presente",plane:"Viagem",pill:"Rem\xE9dio",dumbbell:"Academia",utensils:"Cozinha","flower-2":"Flor",car:"Carro",dog:"Cachorro",cat:"Gato",tv:"Televis\xE3o","gamepad-2":"Jogos",headphones:"M\xFAsica",wallet:"Carteira",baby:"Beb\xEA",cpu:"Tecnologia",monitor:"Computador",sparkles:"Brilho",flame:"Fogo",zap:"Energia"},Gl=["Domingo","Segunda","Ter\xE7a","Quarta","Quinta","Sexta","S\xE1bado"],Ql=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],za=o=>String(o).padStart(2,"0"),Ye=o=>`${o.getFullYear()}-${za(o.getMonth()+1)}-${za(o.getDate())}`,Xl=o=>`${za(o.getHours())}:${za(o.getMinutes())}`;function Na(o){let[e,t,a]=o.split("-").map(Number);return new Date(e,t-1,a)}function Ds(o,e){let t=new Date(o.getFullYear(),o.getMonth(),o.getDate());return t.setDate(t.getDate()+e),t}function Me(o){if(!o)return null;if(/^\d{4}-\d{2}-\d{2}$/.test(o)){let t=Na(o);return{date:o,time:null,at:new Date(t.getFullYear(),t.getMonth(),t.getDate(),23,59,59)}}let e=new Date(o);return isNaN(e)?null:{date:Ye(e),time:Xl(e),at:e}}function Fa(o,e=new Date){let t=Na(o),a=new Date(e.getFullYear(),e.getMonth(),e.getDate());return Math.round((t-a)/864e5)}function ja(o,e=new Date){let t=Na(o),a=`${t.getDate()} ${Ql[t.getMonth()]}`;return t.getFullYear()===e.getFullYear()?a:`${a} ${t.getFullYear()}`}function Pe(o,e=new Date){let t=Me(o);if(!t)return null;let a=Fa(t.date,e),s=t.at<e,i;a===0?i="Hoje":a===1?i="Amanh\xE3":a===-1?i="Ontem":a>1&&a<7?i=Gl[Na(t.date).getDay()]:i=ja(t.date,e),t.time&&(i+=`, ${t.time}`);let r=Ps(t.date);r&&(i+=` \xB7 ${r}`);let n=s?"late":a===0?"today":a<=2?"soon":"later";return{...t,diff:a,overdue:s,text:i,tone:n,holiday:r}}function Ba(o=new Date){let e=o.getDay(),t=(6-e+7)%7||7,a=(1-e+7)%7||7,s=[{label:"Hoje",date:Ye(o)},{label:"Amanh\xE3",date:Ye(Ds(o,1))}];return t>1&&s.push({label:"S\xE1bado",date:Ye(Ds(o,t))}),a>1&&s.push({label:"Pr\xF3x. semana",date:Ye(Ds(o,a))}),s}function Hs(o=null){let e=Array.from({length:48},(t,a)=>`${String(a>>1).padStart(2,"0")}:${a%2?"30":"00"}`);return/^([01]\d|2[0-3]):[0-5]\d$/.test(o||"")&&!e.includes(o)&&(e.push(o),e.sort()),e}function Li(o,e=new Date){let t=e.getHours(),a=t>=5&&t<12?"Bom dia":t>=12&&t<18?"Boa tarde":"Boa noite",s=(o||"").trim().split(/\s+/)[0];return s?`${a}, ${s}`:a}var Jl=/\bhttps?:\/\/[^\s<>"'`]+/gi;function Zl(o){let e;try{e=new URL(o)}catch{return{label:o,icon:"link"}}let t=e.hostname.replace(/^www\./,""),a=e.pathname.split("/").filter(Boolean);if(t==="github.com"&&a.length>=2)return{label:`${a[0]}/${a[1]}`,icon:"git-fork"};let s=a.length?a[a.length-1]:"";try{s=decodeURIComponent(s)}catch{}return s=s.replace(/\.(html?|php|aspx?)$/i,"").replace(/[-_+]+/g," ").trim(),s&&s.length>2&&!/^\d+$/.test(s)?{label:`${t} \u203A ${s}`,icon:"link"}:{label:t,icon:"link"}}function Us(o){let e=[],t=0,a=o||"";for(let s of a.matchAll(Jl)){let i=s[0],r=i.match(/[.,;:!?)\]}]+$/);r&&(i=i.slice(0,-r[0].length)),s.index>t&&e.push({text:a.slice(t,s.index)}),e.push({url:i,...Zl(i)}),t=s.index+i.length}return t<a.length&&e.push({text:a.slice(t)}),e}var ec=/^(\s*([-*•·▪◦‣–—>]|\d{1,3}[.)-](?!\d)|\[[ xX✓✔]?\]|[☐☑✅✔️🔲🔳⬜]))+\s*/u,tc=/^\[?\d{1,2}[/.]\d{1,2}(?:[/.]\d{2,4})?,?\s+\d{1,2}:\d{2}(?::\d{2})?\]?\s*(?:-\s*)?[^:]{1,40}:\s*/;function Vs(o){let e=(o||"").split(/\r?\n/).map(s=>s.replace(tc,"").trim()).filter(Boolean);e.length===1&&/[,;]|\se\s/i.test(e[0])&&(e=e[0].replace(/^[^:,;]{0,40}:\s*/,"").split(/\s*[,;]\s*|\s+e\s+/i));let t=new Set,a=[];for(let s of e){if(/^\s*(?:[-*•]\s*)?(?:\[[xX✓✔]\]|[☑✅✔])/u.test(s)||(s=s.replace(ec,"").replace(/[.;,]+$/,"").trim(),!s||s.length<2||/^~.*~$/.test(s)))continue;s=s.charAt(0).toUpperCase()+s.slice(1);let i=s.toLowerCase();t.has(i)||(t.add(i),a.push(s.slice(0,255)))}return a}async function Ws(o,e=1800){let t=a=>new Promise((s,i)=>{let r=new FileReader;r.onload=()=>s(String(r.result).split(",")[1]||""),r.onerror=()=>i(r.error),r.readAsDataURL(a)});try{let a=await createImageBitmap(o,{imageOrientation:"from-image"}),s=Math.min(1,e/Math.max(a.width,a.height)),i=document.createElement("canvas");i.width=Math.round(a.width*s),i.height=Math.round(a.height*s),i.getContext("2d").drawImage(a,0,0,i.width,i.height),a.close&&a.close();let r=await new Promise(n=>i.toBlob(n,"image/jpeg",.86));return{mime:"image/jpeg",data:await t(r),url:URL.createObjectURL(r)}}catch{return{mime:o.type||"image/jpeg",data:await t(o),url:URL.createObjectURL(o)}}}function Ni(o){let e=null;try{e=o&&o.contentDocument}catch{}if(!e||!e.body)return 0;let t=[...e.body.children].find(l=>l.shadowRoot),a=[...(t?t.shadowRoot:e).querySelectorAll(".sheet, .janela-vazia")].filter(l=>l.getClientRects().length),s=a[a.length-1];if(!s)return 0;if(s.scrollHeight>s.clientHeight+1)return s.scrollHeight;let i=s.getBoundingClientRect(),r=getComputedStyle(s),n=i.top;for(let l of s.children){let d=l.getBoundingClientRect();d.height&&(n=Math.max(n,d.bottom))}return Math.ceil(n-i.top+(parseFloat(r.paddingBottom)||0)+(parseFloat(r.borderBottomWidth)||0))}function ac(o,e){let t={1:1,2:2,3:6,4:12,5:60,6:60}[e],a=[`${o} { grid-template-columns: repeat(${t}, minmax(0, 1fr)); }`,`${o} > .pick { grid-column: span ${t/e}; }`];for(let s=e-1;s>0;s--){let i=Array.from({length:s},(r,n)=>`${o} > .pick:nth-child(${e}n + ${n+1}):nth-last-child(${s-n})`);a.push(`${i.join(", ")} { grid-column: span ${t/s}; }`)}return a.join(" ")}var Oi=(o,e)=>e.map(([t,a],s)=>`@container escolhas (min-width: ${t}px)${e[s+1]?` and (max-width: ${e[s+1][0]-.02}px)`:""} { ${ac(o,a)} }`).join(`
`),Fi=[Oi(".chip-row.grid:not(.rep-modos, .pts-row)",[[312,2],[472,3],[632,4],[792,5],[952,6]]),Oi(".chip-row.grid.pts-row",[[0,2],[333,3],[446,4]])].join(`
`);var sc=(o,e="")=>c`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||J.star||"")}</svg>`;function oc(o,e){return!o||!e||!e.cal||!e.ev?"":`${o}/?editar=${encodeURIComponent(`${e.cal}|${e.ev}`)}&janela=1`}var ji=o=>class extends o{_abrirCrono(e,t){let a=this._mirrored(e.id,t.uid),s=this._pts&&this._pts.placar&&this._pts.placar.tela,i=oc(s,a);if(!i||this._janela)return!1;let r={url:i,nome:t.summary,pronto:!1,fim:!1};return this._cq=r,this._cqOuvir&&window.removeEventListener("message",this._cqOuvir),this._cqOuvir=n=>{let l=this.renderRoot&&this.renderRoot.querySelector(".sheet-cr iframe");this._cq!==r||!l||n.source!==l.contentWindow||n.origin!==location.origin||!n.data||typeof n.data.novo!="string"||(n.data.novo==="pronto"?(r.pronto=!0,this.requestUpdate(),clearInterval(r.mede),r.mede=setInterval(()=>this._cronoMedir(r),250),this._cronoMedir(r)):n.data.novo==="salvo"?this._cronoFim(r,typeof n.data.nome=="string"&&n.data.nome.slice(0,120)||t.summary):n.data.novo==="fechou"&&this._cronoFim(r,null))},window.addEventListener("message",this._cqOuvir),r.tempo=setTimeout(()=>{if(!(r.pronto||r.fim)){if(this._sheet!=="crono"||this._cq!==r)return void this._cronoFim(r,null);this._showToast("O CronologIA n\xE3o abriu."),this._cronoFim(r,null).then(()=>this._openEdit(e,t,!0))}},1e4),this._openSheet("crono",null),!0}_cronoFim(e,t){return e.fim?Promise.resolve():(e.fim=!0,clearTimeout(e.tempo),clearInterval(e.mede),this._cqOuvir&&window.removeEventListener("message",this._cqOuvir),this._cqOuvir=null,t&&this._showToast(`Salvo no CronologIA: ${ue(t,40)}`),Promise.resolve(this._sheet==="crono"?this._closeSheet():void 0))}_cronoMedir(e){let t=this.renderRoot&&this.renderRoot.querySelector(".sheet-cr iframe"),a=Ni(t);a&&a!==e.alt&&(e.alt=a,this.requestUpdate())}_cronoFechar(){let e=this._cq;if(!e||e.fim||!e.pronto)return this._cronoFim(e||{fim:!1},null);let t=this.renderRoot&&this.renderRoot.querySelector(".sheet-cr iframe");return!t||!t.contentWindow?this._cronoFim(e,null):(t.contentWindow.postMessage({novo:"fechar"},location.origin),Promise.resolve())}_guardaPop(){let e=this._cq;return this._sheet==="crono"&&e&&e.pronto&&!e.fim&&!this._guardaPula?(this._guardaPula=!0,history.forward(),this._cronoFechar(),setTimeout(()=>{this._guardaPula&&(this._guardaPula=!1,this.requestUpdate())},800),!0):super._guardaPop()}_cronoAltura(){return this._sheet==="crono"&&this._cq&&this._cq.alt?`height:${this._cq.alt}px;`:""}_renderCrono(){let e=this._cq;return e?c`<div class="cr-espera" aria-hidden="true">${sc("hourglass")}<span>Abrindo o CronologIA…</span></div><iframe title="Editar no CronologIA" src=${e.url}></iframe>`:u}},Bi=`
  .sheet.sheet-cr { height: min(860px, 94dvh); max-height: 94dvh; padding: 0; overflow: hidden; }
  .sheet-cr > iframe { display: block; width: 100%; height: 100%; border: 0; background: transparent; opacity: 0; }
  .sheet-cr.pronto > iframe { opacity: 1; }
  .sheet-cr > .cr-espera { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 10px; color: var(--rv-muted); }
  .sheet-cr.pronto > .cr-espera { display: none; }
`;var ic=["vermelho","coral","laranja","ouro","verde","menta","turquesa","azul","indigo","lilas","rosa","grafite"];var Hi=o=>String(o||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/\s+/g," ");function rc(o,e){let t=Hi(e);if(!t||!Array.isArray(o))return null;let a=n=>Hi(n&&(n.nome!=null?n.nome:n.name)||""),s=o.find(n=>a(n)===t);if(s)return s;let i=t.split(" ")[0],r=o.filter(n=>a(n).split(" ")[0]===i);return r.length===1?r[0]:null}function Ui(o,e){let t=rc(o,e);return t&&ic.includes(t.cor)?t.cor:""}var vt=(o,e="")=>c`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||J["list-checks"])}</svg>`,Ha=[5,10,20,30,50],Ne=o=>String(o||"").replace(/\s*\[cr:[0-9a-f]{8}\]\s*$/,"").replace(/\s*\[cr:[0-9a-f]{8}\]/g,""),Vi=o=>{let e=/\[cr:[0-9a-f]{8}\]/.exec(String(o||""));return e?e[0]:""},nc={semana:"toda semana",quinzena:"a cada 15 dias",mes:"todo m\xEAs"},Wi=o=>class extends o{async _loadPoints(){if(!(!this.hass||!this.hass.resolvia)){try{this._pts=await this.hass.callWS({type:"resolvia/points/get"})}catch{this._pts=null}this.requestUpdate()}}_pessoaCor(e){let t=this._pts&&this._pts.placar,a=He(Ui(t&&t.pessoas||[],e));return a?_e(a,this._dark):""}_ptsActive(){let e=this._pts;return!!(e&&e.on&&e.placar&&e.placar.ativo)}_ptsPode(){let e=this._pts&&this._pts.placar;return!!(e&&e.ativo&&!e.desligado)}_rawPoints(e,t){let a=this._pts&&this._pts.points&&this._pts.points[e];return a&&a[ia(t)]||0}_mirrored(e,t){let a=this._pts&&this._pts.espelho&&this._pts.espelho[e];return t&&a&&a[t]||null}_pointsOf(e,t,a=null){let s=this._mirrored(e,a);return s?this._pts.on&&this._pts.placar&&this._pts.placar.ativo&&s.pontos||0:this._ptsActive()?this._rawPoints(e,t):0}async _setTaskPoints(e,t,a,s=null){try{this._pts=await this.hass.callWS({type:"resolvia/points/set",entity_id:e,summary:t,points:a||0,...s!=null?{previous_summary:s}:{}}),this.requestUpdate()}catch(i){Ee(this,i,"os pontos",ke("N\xE3o consegui salvar os pontos.",i))}}async _setPointsOn(e){await this._saveAppPrefs({points_on:e?!0:null}),await this._loadPoints(),this._haptic("light")}async _givePoints(e,t,a,s,i=null){let r;try{r=await this.hass.callWS({type:"resolvia/points/done",entity_id:e.id,uid:t.uid,summary:t.summary,done:!0,...i?{quem:i}:{}})}catch(d){this._showToast(`${a}. ${Fs("Os pontos n\xE3o foram.",d)}`,s);return}if(r&&r.ask){this._openSheet("who",{title:t.summary,points:r.points,participantes:r.participantes,run:d=>{this._closeSheet(!0),d?this._givePoints(e,t,a,s,d):this._showToast(a,s)}});return}if(!r||!r.points){this._showToast(a,s);return}let n=`Conclu\xEDdo por ${r.who} \xB7 +${r.points}`,l=(r.participantes||[]).filter(d=>d!==r.who);if(l.length===1){let d=l[0];this._showToast(n,{label:`Foi ${d}`,run:()=>this.hass.callWS({type:"resolvia/points/reassign",key:r.key,quem:d}).then(()=>this._showToast(`Pontos para ${d}`)).catch(p=>this._showToast(ke("Os pontos n\xE3o mudaram.",p)))})}else this._showToast(n,s)}_takePoints(e,t){!this._mirrored(e.id,t.uid)&&(!this._rawPoints(e.id,t.summary)||!(this._pts&&this._pts.on))||this.hass.callWS({type:"resolvia/points/done",entity_id:e.id,uid:t.uid,summary:t.summary,done:!1}).catch(()=>{})}_renderPointsTag(e,t){let a=this._pointsOf(e,t.summary,t.uid);return a?c`<span class="pts" title="${a} pontos para quem concluir" aria-label="${a} pontos">+${a}</span>`:u}_renderPointsField(e){if(e.mirrored)return u;if(!this._ptsActive())return u;let t=e.points||0,a=e.pointsCustom||t>0&&!Ha.includes(t);return c`<div class="field">
        <span class="flabel">${vt("trophy","lbl-ic")}Pontos para quem concluir</span>
        <div class="chip-row grid pts-row">
          <button class="pick ${!t&&!a?"on":""}" @click=${()=>this._setForm({points:0,pointsCustom:!1})}>${vt("x")}<span>Sem pontos</span></button>
          ${Ha.map(s=>c`<button class="pick ${t===s&&!a?"on":""}" @click=${()=>this._setForm({points:s,pointsCustom:!1})}>${vt("trophy")}<span>+${s}</span></button>`)}
          <button class="pick ${a?"on":""}" @click=${()=>this._setForm({pointsCustom:!0,points:t||15})}>${vt("trophy")}<span>Outro</span></button>
        </div>
        ${a?c`<div class="time-row">
              <input type="text" inputmode="numeric" maxlength="4" class="num" .value=${String(t||"")} @input=${s=>this._setForm({points:Math.max(0,Math.min(1e3,parseInt(at(s),10)||0))})} />
              <span class="tl">pontos</span>
            </div>`:u}
        ${""}
      </div>`}_renderWhoSheet(){let e=this._form;return c`
        <div class="sheet-head">
          <h3 class="display">${vt("trophy","sh-ic")}Quem fez?</h3>
          <button class="icon-btn" tabindex="-1" @click=${()=>e.run("")} aria-label="Fechar">${vt("x")}</button>
        </div>
        <p class="sheet-note top">${ue(e.title||"",40)} · <b>+${e.points} pontos</b></p>
        <div class="who-grid">
          ${(e.participantes||[]).map(t=>c`<button class="who-btn" style=${this._pessoaCor(t)} @click=${()=>e.run(t)}><span class="who-av">${(t||"?").trim().charAt(0).toUpperCase()}</span><b>${t}</b></button>`)}
        </div>
        <button class="btn outline" @click=${()=>e.run("")}>${vt("x")}Ninguém do placar (sem pontos)</button>
      `}_renderRewardsPanel(){let e=this._pts;if(!e)return u;let t=e.placar,a=!!e.on,s=Object.values(e.points||{}).reduce((n,l)=>n+Object.keys(l).length,0),i=c`<div class="row switch-row">
          <div class="grow">
            <div class="label">${vt("trophy","lbl-ic")}Usar recompensas</div>
            <div class="hint" style="white-space:normal">${a?s?`${Y(s,"item vale","itens valem")} pontos.`:"Abra um item e escolha \u201CPontos para quem concluir\u201D.":this._ptsPode()?"Cada item pode valer pontos para quem concluir.":t?t.desligado?"Ligue antes em CronologIA \u203A Mais \u203A Configura\xE7\xF5es \u203A Integra\xE7\xF5es \u203A Tarefas do ResolvIA.":"Ligue antes o placar em CronologIA \u203A Recompensas.":"Precisa do CronologIA no mesmo Home Assistant, com o placar das Recompensas."}</div>
          </div>
          <label class="switch"><input type="checkbox" switch role="switch" .checked=${a} ?disabled=${!a&&!this._ptsPode()} @change=${n=>this._setPointsOn(n.target.checked)} aria-label="Usar recompensas" /><span class="track"></span></label>
        </div>`;if(!a)return c`<div class="panel" id="recompensas">
          ${this._secHead("trophy","CronologIA","Os pontos de quem conclui v\xE3o para as Recompensas do CronologIA.")}
          ${i}
        </div>`;let r=t?t.desligado?{tone:"warn",title:`Integra\xE7\xE3o desligada no CronologIA ${t.versao}`.trim(),text:"Ligue em CronologIA \u203A Mais \u203A Configura\xE7\xF5es \u203A Integra\xE7\xF5es \u203A Tarefas do ResolvIA \u203A Usar a integra\xE7\xE3o para os itens daqui valerem pontos."}:t.ativo?{tone:"ok",title:`Conectado ao placar do CronologIA ${t.versao}`.trim(),text:`${t.participantes.join(" \xD7 ")} \xB7 fecha ${nc[t.periodo]||(t.cada?`a cada ${t.cada}`:"toda semana")}. ${t.eu?`Para voc\xEA, os pontos v\xE3o para ${t.eu}.`:"Voc\xEA n\xE3o est\xE1 no placar: ao concluir, o app pergunta quem fez."}`}:{tone:"warn",title:`Placar desligado no CronologIA ${t.versao}`.trim(),text:"Ligue o placar em CronologIA \u203A Recompensas para os itens daqui valerem pontos."}:{tone:"off",title:"CronologIA n\xE3o encontrado",text:"Com o CronologIA no mesmo Home Assistant, os itens daqui podem valer pontos no placar das Recompensas."};return c`<div class="panel" id="recompensas">
        ${this._secHead("trophy","CronologIA","Os pontos de quem conclui v\xE3o para as Recompensas do CronologIA.")}
        ${i}
        <div class="sub-op"><div class="sub-box"><div class="ai-state ${r.tone}"><span class="dot"></span><div><b>${r.title}</b><span>${r.text}</span></div></div></div></div>
      </div>`}};var Yi=o=>String(o).padStart(2,"0"),Rt=o=>`${o.getFullYear()}-${Yi(o.getMonth()+1)}-${Yi(o.getDate())}`,zt=o=>{let[e,t,a]=String(o).split("-").map(Number);return new Date(e,t-1,a)},Ys=(o,e)=>new Date(o,e+1,0).getDate(),Ki=(o,e)=>Rt(new Date(Math.floor(o/12),o%12,Math.min(e,Ys(Math.floor(o/12),o%12)))),Ks=["janeiro","fevereiro","mar\xE7o","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"],Ua=["domingo","segunda","ter\xE7a","quarta","quinta","sexta","s\xE1bado"];function Gi(o){let e=zt(o);for(let t=0;t<30&&!qi(e);t++)e=new Date(e.getFullYear(),e.getMonth(),e.getDate()+1);return Rt(e)}function Qi(o,e){let t=zt(e),a=Rt(new Date(t.getFullYear(),t.getMonth(),t.getDate()+(Number(o&&o.days)||0)));return o&&o.uteis?Gi(a):a}function Xi(o,e){let t=lc(o,e);return t&&o.uteis?Gi(t):t}function lc(o,e){let t=zt(e);if(o&&o.tipo==="semana"&&Array.isArray(o.dias)&&o.dias.length)for(let a=1;a<=7;a++){let s=new Date(t.getFullYear(),t.getMonth(),t.getDate()+a);if(o.dias.includes(s.getDay()))return Rt(s)}if(o&&o.tipo==="mes"&&o.dia>=1)for(let a=0;a<=2;a++){let s=new Date(t.getFullYear(),t.getMonth()+a+1,0).getDate(),i=Rt(new Date(t.getFullYear(),t.getMonth()+a,Math.min(o.dia,s)));if(i>e)return i}if(o&&o.tipo==="ano"&&o.dia>=1){let a=t.getFullYear()*12+o.mes-1;return[a,a+12].map(s=>Ki(s,o.dia)).find(s=>s>e)}if(o&&o.tipo==="meses"&&o.dia>=1){let[a,s]=o.desde.split("-").map(Number),i=a*12+s-1,r=Math.max(0,Math.floor((t.getFullYear()*12+t.getMonth()-i)/o.cada));return[r,r+1].map(n=>Ki(i+n*o.cada,o.dia)).find(n=>n>e)}return null}function Gs(o,e){let t=zt(e);return Xi(o,Rt(new Date(t.getFullYear(),t.getMonth(),t.getDate()-1)))}var Ji=(o,e)=>Gs({tipo:"mes",dia:o},e).slice(0,7);function Zi(o,e,t){return Xi(o,e&&e>t?e:t)}function er(o,e){let t=zt(o),a=zt(e);return Math.round((Date.UTC(a.getFullYear(),a.getMonth(),a.getDate())-Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()))/864e5)}var cc=o=>o.length<2?o.join(""):`${o.slice(0,-1).join(", ")} e ${o[o.length-1]}`;function Je(o){if(!o)return"";if(o.uteis){let t=Je({...o,uteis:!1});return t==="todo dia"?"todo dia \xFAtil":`${t}, em dia \xFAtil`}if(o.tipo==="semana"){let t=o.dias||[];return t.length===7?"todo dia":t.length===1?`${t[0]===0||t[0]===6?"todo":"toda"} ${Ua[t[0]]}`:cc(t.map(a=>Ua[a]))}if(o.tipo==="mes")return`todo dia ${o.dia}`;if(o.tipo==="ano")return`todo dia ${o.dia} de ${Ks[o.mes-1]}`;if(o.tipo==="meses")return`a cada ${o.cada} meses, no dia ${o.dia}`;let e=o.days;return e===1?"todo dia":e===7?"toda semana":e===14?"a cada 2 semanas":e===30?"todo m\xEAs":`a cada ${e} dias`}function tr(o){return o?o.tipo==="semana"?Math.max(1,Math.round(7/((o.dias||[]).length||1))):o.tipo==="mes"?30:o.tipo==="ano"?365:o.tipo==="meses"?30*o.cada:Number(o.days)||0:0}var Qs=(o,e="")=>c`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||J["list-checks"])}</svg>`,ra=(o,e)=>JSON.stringify(o??null)===JSON.stringify(e??null),ar=o=>o.length<2?o.join(""):`${o.slice(0,-1).join(", ")} e ${o.at(-1)}`,na=(o,e)=>o?`${o}${e?` ${e}`:""}`:"",Xs=({date:o,time:e})=>e?`${o}T${e}:00`:o,Va={pointsOrig:0,roomsOrig:[],equipsOrig:[],extOrig:null,photosOrig:[]},sr="Escolha uma lista que aceite itens novos.",or=o=>class extends o{_salvaComeca(e="",t=""){let a={faltou:[],fora:t,vez:this._salvaVez=(this._salvaVez||0)+1};return this._salvando=a,e&&this._setForm({busy:e,vez:a.vez,erro:"",aviso:""}),a}_salvaAqui(e){return!!(this._sheet&&this._form&&this._form.vez===e.vez)}async _salvaCerto(e){try{return await e()}catch(t){console.error("ResolvIA:",t),this._salvando&&this._salvaParou(this._salvando,st)}}_salvaFim(e){return this._salvando===e&&(this._salvando=null),e.faltou.length?{oque:ar([...new Set(e.faltou.map(t=>t.oque).filter(Boolean))]),porque:e.faltou[0].porque}:null}_salvaParou(e,t="",a={}){let s=this._salvaFim(e)||{oque:"",porque:""},i=[t,s.oque&&`Faltou salvar ${s.oque}.`,s.porque].filter(Boolean).join(" ")||st;this._salvaVolta(e,{...a,erro:i},i)}_salvaVolta(e,t,a=""){this._salvaFim(e),this._salvaAqui(e)?(this._setForm({...t,busy:""}),this._mostraAviso()):this._showToast([e.fora,a].filter(Boolean).join(" ")),this._janelaSalvou(!1,"",()=>{})}_salvaDiz(e){this._setForm({erro:"",aviso:"",...e}),this._mostraAviso()}_mostraAviso(){this.updateComplete&&this.updateComplete.then(()=>{let e=this.renderRoot&&this.renderRoot.querySelector(".sheet .salva-aviso");if(e)for(let t of[e.nextElementSibling,e])t.scrollIntoView({block:"nearest"})})}_avisoSalvar(e){let t=e.erro||e.aviso||(e.sumiu?`${e.sumiu==="lista"?"A lista desse item n\xE3o existe mais.":"Esse item foi apagado em outro aparelho."} O que voc\xEA escreveu est\xE1 aqui.`:"");return t?c`<div class="imp-error salva-aviso ${e.erro?"":"soft"}" role="alert">${Qs("circle-alert")}<span>${t}</span></div>`:u}_icSalva(e,t,a){return e.busy===t?Qs("loader-circle","ai-spin"):Qs(a)}async _call(e,t,a,s=!1,i=null){try{return await this.hass.callService("todo",e,t,{entity_id:a},...i?[i]:[]),!0}catch(r){return console.error("ResolvIA:",e,r),this._salvando&&!s?Ee(this,r):this._inHA()||this._showToast(Se(r)),!1}}_dueFields(e,t,a,s){let i=e.features;return t?a&&K(i,U.DUE_DATETIME)?{due_datetime:`${t} ${a}:00`}:K(i,U.DUE_DATE)?{due_date:t}:K(i,U.DUE_DATETIME)?{due_datetime:`${t} ${a||"09:00"}:00`}:{}:s?K(i,U.DUE_DATE)?{due_date:null}:K(i,U.DUE_DATETIME)?{due_datetime:null}:{}:{}}async _addFull(e,{summary:t,description:a,date:s,time:i}){let r={item:t,...this._dueFields(e,s,i,!1)};return a&&K(e.features,U.DESCRIPTION)&&(r.description=a),this._call("add_item",r,e.id)}async _poe(e,t,a){let s=JSON.stringify([t.id,a]),i=this._indo=this._indo||new Map;return i.has(s)||i.set(s,this._poeUm(e,t,a).finally(()=>i.delete(s))),i.get(s)}async _poeUm(e,t,a){let s=`${t.id}|${a.summary}`,i=(e.tentou||{})[s];if(i)try{let n=await this.hass.callWS({type:"todo/item/list",entity_id:t.id});if((n&&n.items||[]).some(l=>!xe(l)&&l.summary===a.summary&&!i.includes(ce(l))))return!0}catch(n){return Ee(this,n),!1}e.tentou={...e.tentou,[s]:i||((this._list(t.id)||t).items||[]).map(ce)};let r=await this._addFull(t,a);return r&&delete e.tentou[s],r}async _esperaFotos(e){for(;this._salvaAqui(e)&&this._form.photosBusy>0&&this.hass.connected!==!1;)await new Promise(t=>setTimeout(t,120));return!e.faltou.length}async _relerDados(){if(this.hass&&this.hass.connected===!1)return;let e=this._pts;await Promise.all([this._loadPoints(),this._loadRooms(),this._loadExternal(),this._loadPhotos()]),this._pts||(this._pts=e)}_dadosDe(e,t){let a=this._rawPoints(e,t),s=this._roomIdsOf(e,t),i=this._equipIdsOf(e,t),r=this._externalRaw(e,t),n=this._photosOf(e,t);return{points:a,pointsOrig:a,room:s[0]||null,rooms:s,roomsOrig:s,equips:i,equipsOrig:i,ext:r,extOrig:r,photos:n,photosOrig:n}}_oQueTinha(e,t){let a=this._ruleFor(e,t);return{...this._dadosDe(e,t.summary),regra:a?this._ruleSpec(a):null}}async _gravaDados(e,t,a,s=null){let i=s&&s.list===e?s.summary:null,n=!!s&&i==null?{...a,extOrig:null,photosOrig:[],pointsOrig:0}:a;((n.points||0)!==(n.pointsOrig||0)||i!=null&&n.points)&&await this._setTaskPoints(e,t,n.points||0,i),await this._saveTaskPlace(e,t,a,s),await this._saveTaskExternal(e,t,n,i),await this._saveTaskPhotos(e,t,n,i)}async _saveItem(e=!1){let t=this._form;if(!t||t.busy)return;let a=(t.summary||"").trim();return a?this._salvaCerto(()=>t.mode==="add"||t.sumiu?this._adicionaItem(t,a,e):this._salvaItem(t,a)):this._recusar("summary")}_nomeRepetido(e,t,a,s,i=""){if(!e.appDue&&!e.appNotas)return!1;let r=ia(t),n=(e.items||[]).find(p=>!xe(p)&&ia(p.summary)===r&&ce(p)!==i),l=n?[e.appDue&&(a.date||n.due)&&"o prazo",e.appNotas&&((a.description||"").trim()||Ne(n.description).trim())&&"as observa\xE7\xF5es"].filter(Boolean):[],d=`${e.id}|${r}`;return!l.length||a.passouNome===d?!1:(this._salvaDiz({passouNome:d,aviso:`J\xE1 h\xE1 \u201C${ue(n.summary,40)}\u201D em ${ue(e.name,28)}, e dois com o mesmo nome dividem ${ar(l)}. Mude o nome ou toque em ${s} de novo.`}),!0)}async _adicionaItem(e,t,a){let s=this._list(e.target);if(!s||!K(s.features,U.CREATE))return this._salvaDiz({erro:sr});if(this._nomeRepetido(s,t,e,e.sumiu?"Adicionar de novo":"Adicionar"))return;let i=this._salvaComeca(a?"outro":"salvar",`\u201C${ue(t,28)}\u201D n\xE3o foi adicionado.`);if(a||this._janelaSalva(),this._haptic("light"),!await this._esperaFotos(i))return this._salvaParou(i);this._salvaAqui(i)&&(e=this._form);let r={summary:t,description:(e.description||"").trim(),date:e.date||null,time:e.time||null},n={tentou:e.tentou},l=(n.tentou||{})[`${s.id}|${t}`]||(s.items||[]).map(ce);if(!await this._poe(n,s,r))return this._salvaParou(i,"",n);this._ultimaLista(s.id);let d=this._repSpec(e);if(d&&await this._setRule(s.id,{summary:t,...d}),await this._gravaDados(s.id,t,{...e,...Va}),i.faltou.length){i.fora="";let h={...r,iguais:l};return this._salvaParou(i,`\u201C${ue(t,28)}\u201D foi adicionado.`,{...Va,mode:"edit",sumiu:"",listId:s.id,target:s.id,key:"",de:h,repeatOrig:"null",hadNotes:!!r.description,tentou:null,passou:"*"})}this._salvaFim(i);let p=this._salvaAqui(i);if(p&&a?this._abreOutro(()=>this._openAdd(s.id,{room:e.room||null,rooms:this._pickedRooms(e),equips:e.equips||[]})):p&&this._closeSheet(),a)this._janelaAdicionou(t);else if(this._janelaSalvou(!0,t,()=>{}))return;p&&a?this._showToast("Adicionado. Pode adicionar o pr\xF3ximo."):(!p||this._view().id!==s.id)&&this._showToast(`Adicionado em ${ue(s.name,28)}`)}_abreOutro(e){e();let t=this.renderRoot&&this.renderRoot.querySelector(".sheet");t&&(t.scrollTop=0)}_oItem(e,t){let a=t&&t.items||[],s=e.de;return a.find(i=>ce(i)===e.key)||s&&a.find(i=>!xe(i)&&i.summary===s.summary&&!(s.iguais||[]).includes(ce(i)))||null}_mudancas(e,t,a,s){let i=e.de||{},r=e.dadosEm||a.summary,n=Me(a.due),l=this._ruleFor(t.id,a),d=this._dadosDe(t.id,r),p=(q,$,R,T,E)=>{let O=!ra(R,$);return{oque:q,mudei:O,outro:O&&!ra(T,$)&&!ra(T,R),fica:O?R:T,agora:T,diz:E}},h=(q,$)=>q.map($).filter(Boolean).join(", "),m={rooms:this._formRooms(e),equips:this._equipsOn()?e.equips||[]:[]},g={rooms:d.rooms,equips:d.equips},x=!ra(g.equips,e.equipsOrig||[]),_=Ne(a.description).trim(),w=e.photosOrig||[],f=e.photos||[],S=[...f.filter(q=>!w.includes(q)||d.photos.includes(q)),...d.photos.filter(q=>!w.includes(q)&&!f.includes(q))];return{nome:p("Item",i.summary,s,a.summary,`\u201C${ue(a.summary||"",60)}\u201D`),notas:p("Observa\xE7\xF5es",(i.description||"").trim(),(e.description||"").trim(),_,_?`\u201C${ue(_,120)}\u201D`:"nenhuma"),prazo:p("Prazo",na(i.date,i.time),na(e.date,e.time),n?na(n.date,n.time):"",n?Pe(a.due).text:"sem prazo"),repetir:p("Repete",e.repeatOrig||"null",this._repKey(e),l?this._repKey(this._repForm(l)):"null",l?Je(l):"n\xE3o"),pontos:p("Pontos",e.pointsOrig||0,e.points||0,d.points,String(d.points||"nenhum")),lugar:p(x?"Equipamento":"C\xF4modo",{rooms:e.roomsOrig||[],equips:e.equipsOrig||[]},m,g,(x?h(g.equips,q=>(this._equipOf(q)||{}).nome):h(g.rooms,q=>this._roomName(q)))||"nenhum"),quem:p("Quem faz",e.extOrig,e.ext,d.ext,d.ext?d.ext===!0?"Servi\xE7o externo":d.ext:"N\xF3s mesmos"),anexos:{mudei:!ra(f,w),outro:!1,fica:S,agora:d.photos}}}async _salvaItem(e,t){let a=this._salvaComeca("salvar",`\u201C${ue(t,28)}\u201D n\xE3o foi salvo.`);if(this._janelaSalva(),!await this._esperaFotos(a))return this._salvaParou(a);this._salvaAqui(a)&&(e=this._form);let s=this._list(e.listId),i=this._oItem(e,s);if(!i)return this._sumiu(a,e,s);let r=this._mudancas(e,s,i,t),n=this._list(e.target)||s,l=n.id!==s.id;if((l||r.nome.mudei||r.prazo.mudei||r.notas.mudei)&&this._nomeRepetido(n,r.nome.fica,e,l?"Mover":"Salvar",l?"":ce(i)))return this._salvaVolta(a,{});if(l||r.nome.mudei||r.pontos.mudei||r.lugar.mudei||r.quem.mudei||r.anexos.mudei){if(await this._relerDados(),s=this._list(e.listId)||s,i=this._oItem(e,s),!i)return this._sumiu(a,e,s);r=this._mudancas(e,s,i,t)}let p=Object.values(r).filter(S=>S.outro),h=JSON.stringify(p.map(S=>[S.oque,S.agora]));if(p.length&&e.passou!==h&&e.passou!=="*"){let S=`Tamb\xE9m mudou em outro aparelho. ${p.map(q=>`${q.oque}: ${q.diz}`).join("; ")}. Para ficar com o seu, salve de novo.`;return this._salvaVolta(a,{passou:h,erro:"",aviso:S},S)}let m=r.nome.fica,g=e.dadosEm||i.summary,x={points:r.pontos.fica,pointsOrig:r.pontos.agora,room:r.lugar.fica.rooms[0]||null,rooms:r.lugar.fica.rooms,roomsOrig:r.lugar.agora.rooms,equips:r.lugar.fica.equips,equipsOrig:r.lugar.agora.equips,ext:r.quem.fica,extOrig:r.quem.agora,photos:r.anexos.fica,photosOrig:r.anexos.agora},_=this._ruleFor(s.id,i),w=r.repetir.mudei?this._repSpec(e):_?this._ruleSpec(_):null;if(l){let S=r.prazo.mudei?e:Me(i.due)||{},q={tentou:e.tentou,movidos:e.movidos},$=await this._leva(s,i,n,{summary:m,description:r.notas.fica,date:S.date||null,time:S.time||null,regra:w,dados:x,onde:g},q);if(!$||a.faltou.length||!await this._tiraDaLista(s,[i],!0))return this._salvaParou(a,$?`O item j\xE1 est\xE1 em ${ue(n.name,28)}, mas n\xE3o saiu daqui.`:"",{...q,passou:"*"})}else{let S={item:ce(i)};if(m!==i.summary&&(S.rename=m),K(s.features,U.DESCRIPTION)&&r.notas.mudei){let q=Vi(i.description);S.description=q?`${r.notas.fica}${r.notas.fica?" ":""}${q}`:r.notas.fica||null}if(r.prazo.mudei&&Object.assign(S,this._dueFields(s,e.date,e.time,!0)),Object.keys(S).length>1){if(!await this._call("update_item",S,s.id))return!a.faltou.some($=>$.rede)&&await this._saiuDaLista(e,s)?this._sumiu(a,e,s):this._salvaParou(a);S.rename&&this._patchItem(s.id,ce(i),{summary:m})}if(await this._gravaDados(s.id,m,x,g!==m?{list:s.id,summary:g}:null),r.repetir.mudei&&await this._setRule(s.id,{uid:i.uid,summary:m,...w||{days:null}}),a.faltou.length)return this._salvaParou(a,"",{key:i.uid||m,dadosEm:g,passou:"*",de:{...e.de,summary:t,description:(e.description||"").trim(),date:e.date,time:e.time}})}this._salvaFim(a);let f=this._salvaAqui(a);f&&this._closeSheet(),!this._janelaSalvou(!0,m,()=>{})&&(l?this._showToast(`Movido para ${ue(n.name,28)}`):r.repetir.mudei&&w?this._showToast(`Repete ${Je(w)}${w.tipo?"":" depois de concluir"}`):f||this._showToast(`Salvo: ${ue(m,28)}`))}async _saiuDaLista(e,t){try{let a=await this.hass.callWS({type:"todo/item/list",entity_id:t.id});return!!(a&&a.items)&&!this._oItem(e,a)}catch{return!1}}_sumiu(e,t,a){if(!t.key||a&&(a.unavailable||!a.items))return this._salvaParou(e,"Essa lista n\xE3o respondeu. Espere um pouco e tente de novo.");this._salvaVolta(e,{...Va,photosAt:null,sumiu:a?"item":"lista",target:this._listaPraNovo(t.target)||t.target},a?"Esse item foi apagado em outro aparelho.":"A lista desse item n\xE3o existe mais.")}async _leva(e,t,a,s,i={}){let r=`${e.id}|${ce(t)}|${a.id}|${s.summary}`;if(!((this._list(a.id)||a).items||[]).some(l=>!xe(l)&&l.summary===s.summary)||!(i.movidos||[]).includes(r)){if(!await this._poe(i,a,s))return!1;i.movidos=[...i.movidos||[],r]}return s.regra&&await this._setRule(a.id,{summary:s.summary,...s.regra}),await this._gravaDados(a.id,s.summary,s.dados,{list:e.id,summary:s.onde||t.summary}),!0}async _moveItem(e,t,a,s=null,i={}){let r=(s?s.date?s:null:Me(t.due))||{},{regra:n,...l}=this._oQueTinha(e.id,t);return this._leva(e,t,a,{summary:t.summary||"",description:Ne(t.description),date:r.date||null,time:r.time||null,regra:n,dados:l},i)}async _tiraDaLista(e,t,a=!1){let s=t.map(i=>this._ruleFor(e.id,i)).filter(Boolean);if(!await this._call("remove_item",{item:t.map(ce)},e.id,!1,a?{fica:a}:null))return!1;for(let i of s)await this._setRule(e.id,{uid:i.uid,summary:i.match||i.summary,days:null});return!0}async _moveSelected(e){let t=this._list(this._sel.listId),a=this._list(e);if(!t||!a)return;let s=this._bulkRows().map(m=>m.i);this._closeSheet(),this._endSelect();let i=this._salvaComeca();await this._relerDados();let r=this._movendo||{},n=[];for(let m of s){let g=i.faltou.length;if(await this._moveItem(t,m,a,null,r)&&i.faltou.length===g)n.push(m);else if(i.faltou.some(x=>x.rede))break}let l=n.length,d=!l||await this._tiraDaLista(t,n,!0);this._movendo=d&&l===s.length?null:r;let p=this._salvaFim(i)||{porque:""};this._haptic("light");let h=ue(a.name,28);d?l<s.length?this._showToast(`${l?`Movidos ${l} de ${s.length} para ${h}. `:""}${p.porque||st}`):this._showToast(`${l} ${l===1?"item movido":"itens movidos"} para ${h}`):this._showToast(`${l===1?"O item j\xE1 est\xE1":"Os itens j\xE1 est\xE3o"} em ${h}, mas n\xE3o ${l===1?"saiu":"sa\xEDram"} daqui. ${p.porque}`)}async _deleteItem(){let e=this._form;if(e.busy)return;let t=this._list(e.listId),a=this._oItem(e,t);if(t&&a&&this._janelaSalva(),this._closeSheet(),!t||!a)return;this._haptic("warning");let[s]=await this._apaga(t,[a]);if(!s)return this._janelaSalvou(!1,"",()=>this._openEdit(t,a));this._janelaSalvou(!0,a.summary)||this._showToast("Item apagado",K(t.features,U.CREATE)?this._desfazer([{l:t,item:a,tinha:s}]):null)}async _apaga(e,t){let a=new Set(t.map(ce));this._setItems(e.id,(e.items||[]).filter(i=>!a.has(ce(i)))),await this._relerDados();let s=t.map(i=>this._oQueTinha(e.id,i));return await this._tiraDaLista(e,t)?s:(this._setItems(e.id,e.items),[])}async _apagarSel(e){this._closeSheet(),this._bsel?this._endBulk():this._endSelect(),this._haptic("warning");let t=new Map;for(let{l:i,i:r}of e){let n=t.get(i.id)||{l:i,itens:[]};n.itens.push(r),t.set(i.id,n)}let a=[];for(let{l:i,itens:r}of t.values())(await this._apaga(i,r)).forEach((l,d)=>a.push({l:i,item:r[d],tinha:l}));if(!a.length)return;let s=a.filter(({l:i})=>K(i.features,U.CREATE));this._showToast(a.length===e.length?Y(a.length,"item apagado","itens apagados"):`Apagados ${a.length} de ${e.length}`,s.length?this._desfazer(s):null)}_desfazer(e){return{label:"Desfazer",run:async()=>{let t=this._salvaComeca(),a=[];for(let r of e)(a.length||!await this._devolve(r))&&a.push(r);let s=this._salvaFim(t);if(!s)return;if(!a.length)return this._showToast(`${e.length===1?`\u201C${ue(e[0].item.summary,28)}\u201D voltou`:"Os itens voltaram"}, mas faltou salvar ${s.oque}.`);let i=e.length-a.length;this._showToast(`${i?`Voltaram ${i} de ${e.length}. `:""}${s.porque}`,this._desfazer(a))}}}async _devolve(e){let{l:t,item:a,tinha:s}=e,i=this._list(t.id)||t,r=Me(a.due)||{};return await this._poe(e,i,{summary:a.summary,description:a.description,date:r.date||null,time:r.time||null})?(s.regra&&await this._setRule(i.id,{summary:a.summary,...s.regra}),await this._gravaDados(i.id,a.summary,{...s,...Va}),xe(a)&&K(i.features,U.UPDATE)&&!(t.items||[]).some(n=>n!==a&&n.summary===a.summary)&&await this.hass.callService("todo","update_item",{item:a.summary,status:"completed"},{entity_id:i.id}).catch(()=>{}),!0):!1}_podeAdiar(e,t){return this._dueOn()&&K(e.features,U.UPDATE)&&(K(e.features,U.DUE_DATE)||K(e.features,U.DUE_DATETIME))&&!this._mirrored(e.id,t.uid)}_openAdiar(e,t){this._openSheet("adiar",{listId:e.id,key:ce(t),nome:t.summary,date:null,cal:null})}async _adia(e){let{listId:t,key:a}=this._form,s=this._list(t),i=(s&&s.items||[]).find(d=>ce(d)===a);if(this._closeSheet(),!i)return this._showToast("Esse item n\xE3o est\xE1 mais na lista.");let r=Me(i.due)||{},n={date:e,time:r.time||null};if(this._haptic("light"),!await this._poePrazo(s,a,n,i.due))return;let l=Pe(Xs(n)).text;this._showToast(`Adiado para ${l.charAt(0).toLowerCase()}${l.slice(1)}`,{label:"Desfazer",run:()=>this._poePrazo(s,a,r,Xs(n))})}async _poePrazo(e,t,a,s){this._patchItem(e.id,t,{due:Xs(a)});let i=await this._call("update_item",{item:t,...this._dueFields(e,a.date,a.time,!0)},e.id,!0);return i||this._patchItem(e.id,t,{due:s}),i}async _importAdd(e=!1){if(!this._form.busy)return this._salvaCerto(()=>this._adicionaItens(e&&!this._parentSheet))}async _adicionaItens(e){this._setForm({items:this._form.items.map((x,_)=>({...x,k:_}))});let t=this._form,a=t.items.filter(x=>x.on&&x.text.trim()).map(x=>({...x,nome:x.text.trim(),dest:this._importListOf(x)})),s=this._list(t.target);if(!a.length)return;if(!s||a.some(x=>!this._list(x.dest)))return this._salvaDiz({erro:sr});let i=this._salvaComeca(e?"outro":"salvar","Os itens n\xE3o foram adicionados.");e||this._janelaSalva(),this._ultimaLista(s.id);let r={tentou:t.tentou},n=new Set,l=new Set;for(let x of a){if(!await this._poe(r,this._list(x.dest),{summary:x.nome}))break;n.add(x.k),l.add(x.dest),x.room&&this._roomsOn()&&await this._setTaskRoom(x.dest,x.nome,x.room==="*"?this._houseRooms().map(_=>_.id):x.room),x.equip&&this._equipsOn()&&await this._setTaskEquip(x.dest,x.nome,x.equip)}let d=n.size;if(d<a.length){let x=(this._salvaAqui(i)&&this._form.items||t.items).filter(_=>!n.has(_.k));return this._salvaParou(i,d?`${d} de ${a.length} j\xE1 ${d===1?"foi adicionado":"foram adicionados"}.`:"",{...r,items:x,step:"review"})}let p=this._salvaFim(i);this._haptic("success"),this._releaseImages();let h=this._salvaAqui(i);h&&e?(this._importToken=0,this._abreOutro(()=>this._setForm({step:"pick",rec:"off",text:"",images:[],items:[],provider:null,error:null,note:null,tentou:null,busy:""})),this._passo&&history.state&&history.state.rvStep&&history.go(history.state.rvOver?-2:-1)):h&&this._closeSheet();let m=d===1?a[0].nome:Y(d,"item","itens");if(e)this._janelaAdicionou(m);else if(this._janelaSalvou(!0,m,()=>{}))return;let g=l.size===1?this._list([...l][0]):null;p?this._showToast(`${Y(d,"item adicionado","itens adicionados")}, mas faltou salvar ${p.oque}. Abra o item e salve de novo.`):h&&e?this._showToast("Adicionado. Pode adicionar o pr\xF3ximo."):this._showToast(`${Y(d,"item adicionado","itens adicionados")} ${g?`em ${ue(g.name,24)}`:`em ${l.size} listas`}`)}async _applyBulk(){if(!this._form.busy)return this._salvaCerto(()=>this._alteraItens(this._form))}async _alteraItens(e){let t=this._bulkRows(),a=!this._bsel&&!!this._sel,s=()=>{this._closeSheet(),a?this._endSelect():this._endBulk()};if(!t.length)return s();let i=this._salvaComeca("salvar","Os itens n\xE3o foram alterados."),r=e.setPts&&this._ptsActive()?Math.max(0,Math.min(1e3,e.pts||0)):null,n=e.target?this._list(e.target):null,l=e.setDue&&this._dueOn()?{date:e.date||null,time:e.date&&e.time||null}:null,p=this._equipsOn()&&e.setEquips?e.equips||[]:null,h=this._roomsOn()?p&&p.length?this._roomsOfEquips(p):e.setRooms?e.rooms||[]:null:null,m=new Map,g={tentou:e.tentou,movidos:e.movidos},x=t.length,_=0;this._haptic("light"),n&&await this._relerDados();for(let{l:w,i:f}of t){let S=f.summary||"",q=i.faltou.length,$=!1;if(p&&await this._setTaskEquip(w.id,S,p),h){let T=p?[]:this._equipIdsOf(w.id,S),E=this._roomsOfEquips(T);T.length&&E.join("|")!==[...h].join("|")?$=!0:await this._setTaskRoom(w.id,S,h)}e.setExt&&this._extOn()&&await this._setTaskExternal(w.id,S,e.ext||null);let R=K(w.features,U.DUE_DATE)||K(w.features,U.DUE_DATETIME);if(l&&!R&&($=!0),n&&n.id!==w.id)K(w.features,U.DELETE)&&await this._moveItem(w,f,n,l&&R?l:null,g)&&i.faltou.length===q?(r!=null&&await this._setTaskPoints(n.id,S,r),m.has(w.id)||m.set(w.id,{l:w,itens:[]}),m.get(w.id).itens.push(f)):$=!0;else if(r!=null&&r!==this._rawPoints(w.id,S)&&await this._setTaskPoints(w.id,S,r),l&&R&&K(w.features,U.UPDATE)){let T=Me(f.due),E=na(T&&T.date,T&&T.time)!==na(l.date,l.time)?this._dueFields(w,l.date,l.time,!0):{};Object.keys(E).length&&await this._call("update_item",{item:ce(f),...E},w.id)}if(i.faltou.length>q&&($=!0,i.faltou.some(T=>T.rede)))break;$||_++}for(let{l:w,itens:f}of m.values())await this._tiraDaLista(w,f,!0)||(_-=f.length);if(i.faltou.some(w=>w.rede))return this._salvaParou(i,_>0?`${_} de ${x} j\xE1 ${_===1?"foi alterado":"foram alterados"}.`:"",g);this._salvaFim(i),this._salvaAqui(i)&&s(),this._showToast(_===x?`${x} ${x===1?"item alterado":"itens alterados"}`:`${_} de ${x} itens alterados: o resto n\xE3o aceita a mudan\xE7a`)}async _saveNovaLista(e=!1){let t=this._form;if(t.busy)return;let a=(t.name||"").trim();return a?this._salvaCerto(()=>this._criaLista(t,a,e)):this._recusar("name")}async _criaLista(e,t,a){let s=this._salvaComeca(a?"outro":"salvar",`A lista \u201C${ue(t,28)}\u201D n\xE3o foi criada.`);a||this._janelaSalva();let i=e.tentou&&e.tentou.name===t?e.tentou:{name:t,antes:this._L.map(l=>l.id)},r=i===e.tentou&&this._L.some(l=>l.origName===t&&!i.antes.includes(l.id));try{r||await this.hass.callWS({type:"resolvia/lists/create",name:t,color:e.color||null})}catch(l){return Ee(this,l),this._salvaParou(s,"",{tentou:i})}await this._loadPrefs(),this._salvaFim(s);let n=this._salvaAqui(s);if(a){n&&this._abreOutro(()=>this._openSheet("lista",{name:"",color:this._corMenosUsada()})),this._janelaAdicionou(t),this._showToast(n?"Adicionado. Pode adicionar o pr\xF3ximo.":`Lista criada: ${ue(t,28)}`);return}n&&this._closeSheet(),!this._janelaSalvou(!0,t,()=>{})&&this._showToast(`Lista criada: ${ue(t,28)}`)}async _saveCustomize(){if(!this._form.busy)return this._salvaCerto(()=>this._personaliza(this._form))}async _personaliza(e){let t=this._list(e.listId),a=this._salvaComeca("salvar","A personaliza\xE7\xE3o n\xE3o foi salva.");if(!await this._saveListPrefs(e.listId,{name:(e.name||"").trim()||null,color:e.color||null,icon:e.icon||null,hidden:e.hidden?!0:null,dates_info:t&&t.canDue&&!e.deadlines?!0:null,...this._ownersOn()?{owner:(e.owner||"").trim()||null}:{}}))return this._salvaParou(a);this._salvaFim(a),this._salvaAqui(a)&&this._closeSheet()}};var ir="./fonts/barlow-400.woff2";var rr="./fonts/barlow-500.woff2";var nr="./fonts/barlow-600.woff2";var lr="./fonts/barlow-condensed-500.woff2";var cr="./fonts/barlow-condensed-600.woff2";var dr="./fonts/barlow-condensed-700.woff2";var pr='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',hr=`"RV Barlow", ${pr}`,ur=`"RV Barlow Condensed", ${pr}`;function mr(){if(document.getElementById("resolvia-fonts"))return;let o=(t,a,s)=>`@font-face{font-family:"${t}";src:url(${JSON.stringify(a)}) format("woff2");font-weight:${s};font-style:normal;font-display:swap}`,e=document.createElement("style");e.id="resolvia-fonts",e.textContent=[o("RV Barlow",ir,400),o("RV Barlow",rr,500),o("RV Barlow",nr,"600 900"),o("RV Barlow Condensed",lr,500),o("RV Barlow Condensed",cr,600),o("RV Barlow Condensed",dr,"700 900")].join(`
`),document.head.appendChild(e)}var fr=()=>c`<svg class="app-ic" viewBox="0 0 32 32" aria-hidden="true">
  <path d="M8 6h16a5 5 0 0 1 5 5v12.5L22.5 30H8a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5z" fill="var(--rv-accent)" />
  <path d="M3 14.2h26M3 19h26M3 23.8h19" stroke="#000" stroke-opacity=".13" stroke-width="1" />
  <path d="M22.5 30v-4.6a1.9 1.9 0 0 1 1.9-1.9H29z" fill="#000" fill-opacity=".28" />
  <path d="M9.6 18.6l4.3 4.3 8.6-9" fill="none" stroke="var(--rv-on-accent, #2a1614)" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M9.5 2.8v6.4M16 2.8v6.4M22.5 2.8v6.4" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" />
</svg>`;(function(){if(typeof window>"u"||window.tecladoComputador)return;let o='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]',e={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,Home:-1/0,End:1/0},t=".btn.primary, .btn.pri, .sair-salvar, [data-principal]",a="rgb(26, 127, 55)",s="form, section, .panel, .card, .sec, [role=dialog]",i='button[aria-label^="Conversar"], [data-conversar]',r="[data-caminho], [role=tab], .tabs > button, .tabbar > button, #nav button",n="nav, aside, .side, #side, #lado",l=/^\s*(?:(?:ver|mostrar) (?:mais|menos)\b|mais \d+\s*$)/i,d='[aria-label="Voltar"], [data-voltar]',p=I=>I.checked===!0||I.classList.contains("on")||I.getAttribute("aria-checked")==="true"||I.getAttribute("aria-pressed")==="true"||I.getAttribute("aria-selected")==="true";function h(I){if(!I.name)return null;let V=[...I.getRootNode().querySelectorAll('input[type="radio"]')].filter(de=>de.name===I.name&&de.form===I.form),re=I.parentElement;for(;re&&!V.every(de=>re.contains(de));)re=re.parentElement;return re}let m=()=>typeof matchMedia=="function"&&matchMedia("(hover: hover) and (pointer: fine)").matches;function g(){let I=document.activeElement;for(;I&&I.shadowRoot&&I.shadowRoot.activeElement;)I=I.shadowRoot.activeElement;return I}let x=I=>!!I&&I.getClientRects().length>0&&getComputedStyle(I).visibility!=="hidden";function _(I){return[...I.querySelectorAll(o)].filter(A=>A.tabIndex>=0&&!A.hasAttribute("data-sem-tab")&&!A.closest("[inert]")&&x(A))}function w(I,A){if(!I||!A)return null;let V=[...I.querySelectorAll(A)].filter(x);return V.length?V[V.length-1]:null}let f=(I,A)=>{for(let V=A;V;V=V.parentNode||V.host)if(V===I)return!0;return!1},S=()=>!!document.querySelector(".ss-wrap"),q=I=>!!I&&!!I.matches&&I.matches('textarea, [contenteditable]:not([contenteditable="false"]), input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="range"]):not([type="color"]):not([type="file"])'),$=null,R=I=>{let A=$?$():null;for(let V of[document.documentElement,A&&A.host])V&&V.getAttribute("data-foco")!==I&&V.setAttribute("data-foco",I)};window.tecladoComputador=function(I){let A=Object.assign({raiz:()=>document,janelas:"",grupos:".chip-row, .seg, [role=radiogroup], [role=group]",adicionar:"",principal:t,resultados:"[data-resultados]",conversar:i,abas:r},I||{});$=A.raiz;let V=[],re=(b,M,D,z=!0)=>{!b||!b.addEventListener||(b.addEventListener(M,D,z),V.push(()=>b.removeEventListener(M,D,z)))},de=(b,M)=>{if(!M)return null;if(b&&typeof b.getElementById=="function")return b.getElementById(M)||document.getElementById?.(M)||null;let D=typeof CSS<"u"&&CSS.escape?CSS.escape(M):String(M).replace(/[^a-zA-Z0-9_-]/g,"\\$&");try{return b?.querySelector?.(`#${D}`)||document.getElementById?.(M)||null}catch{return document.getElementById?.(M)||null}};window.__teclasFoco||(window.__teclasFoco=!0,window.addEventListener("pointerdown",()=>R("ponteiro"),!0)),re(window,"keydown",b=>{(b.key==="Tab"||/^(Arrow|Page)|^(Home|End)$/.test(b.key)&&!q(g()))&&R("teclado")},!0);let he=b=>!!b&&!!b.matches&&b.matches('input[type="search"], input[data-busca], [data-busca] input'),ae=b=>A.janelas&&b.closest&&b.closest(A.janelas)||A.raiz(),N=b=>{let M=ae(b),D=b.closest(n),z=M?[...M.querySelectorAll('input[type="search"], input[data-busca], [data-busca] input')].filter(Z=>x(Z)&&Z.closest(n)===D&&Z.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING):[];return z.length?z[z.length-1]:null},F="li, [role=listitem], [role=option], tr, [data-resultado]",Q=b=>[...b.querySelectorAll(o)].filter(M=>!!M.closest(F)&&f(b,M.closest(F))&&!M.matches("input, select, textarea")),le=b=>Q(b).filter(M=>!M.disabled&&x(M)&&(M.tabIndex>=0||M.hasAttribute("data-res"))),H=b=>{let M=new Map;for(let D of le(b)){let z=D.closest(F);(!M.has(z)||D.hasAttribute("data-abre")&&!M.get(z).hasAttribute("data-abre"))&&M.set(z,D)}return[...M.values()]},ee=b=>{let M=ae(b),D=M?[...M.querySelectorAll(A.resultados)].filter(oe=>b.compareDocumentPosition(oe)&Node.DOCUMENT_POSITION_FOLLOWING):[],z=[...new Set(D.filter(oe=>N(oe)===b).flatMap(H))];if(z.length)return z;let Z=D.find(oe=>H(oe).length);return Z?H(Z):[]},ie=()=>{let b=A.raiz();if(b){for(let M of b.querySelectorAll(A.resultados)){let D=N(M);for(let z of Q(M))if(D&&z.tabIndex>=0)z.setAttribute("data-res",z.getAttribute("tabindex")||""),z.tabIndex=-1;else if(!D&&z.hasAttribute("data-res")){let Z=z.getAttribute("data-res");Z?z.setAttribute("tabindex",Z):z.removeAttribute("tabindex"),z.removeAttribute("data-res")}}for(let M of b.querySelectorAll("button, a[href], [role=button]"))M.tabIndex<0||(l.test(M.textContent||"")||A.janelas&&M.matches(d)&&M.closest(A.janelas))&&(M.tabIndex=-1)}},we=b=>b.matches('input[type="radio"]')?b.closest(A.grupos)||h(b):b.matches("button, [role=radio]")?b.closest(A.grupos):null,y=(b,M)=>M&&M.matches&&M.matches('input[type="radio"]')?[...b.querySelectorAll('input[type="radio"]')].filter(D=>!D.disabled&&D.name===M.name&&x(D)):[...b.querySelectorAll("button:not([disabled]), [role=radio], [role=tab]")].filter(D=>x(D)&&D.closest(A.grupos)===b),C=b=>{let M=A.raiz();if(M)for(let D of M.querySelectorAll(A.grupos)){let z=[...D.querySelectorAll("button, [role=radio]")].filter(oe=>oe.closest(A.grupos)===D&&!oe.disabled&&(oe.tabIndex>=0||oe.hasAttribute("data-rod")));if(z.length<2)continue;let Z=z.includes(b)?b:z.find(p)||z[0];for(let oe of z)if(oe===Z){if(!oe.hasAttribute("data-rod"))continue;let me=oe.getAttribute("data-rod");me?oe.setAttribute("tabindex",me):oe.removeAttribute("tabindex"),oe.removeAttribute("data-rod")}else oe.hasAttribute("data-rod")||(oe.setAttribute("data-rod",oe.getAttribute("tabindex")||""),oe.tabIndex=-1)}},P=()=>{if(!A.adicionar||typeof A.adicionar!="string")return null;let b=A.raiz(),M=b?[...b.querySelectorAll(A.adicionar)].filter(D=>!D.disabled):[];return M.find(x)||M[0]||null},B=()=>{let b=A.raiz(),M=w(b,A.janelas);if(!M){let Z=g();if(M=Z&&Z.closest&&Z!==document.body?Z.closest(s):null,!M||!f(b,M))return null}let D=[...M.querySelectorAll(A.principal)].filter(Z=>!Z.disabled&&Z.getAttribute("aria-disabled")!=="true"&&!Z.closest("[inert]")&&x(Z)),z=D.filter(Z=>getComputedStyle(Z).backgroundColor===a);return z[z.length-1]||(M.matches(A.janelas||":not(*)")?D[D.length-1]:null)||null},W='input[type="search"], input[data-busca], [data-busca] input',te=b=>b?[...b.querySelectorAll(W)].filter(M=>!M.disabled&&!M.closest("[inert]")&&x(M)):[],ve=()=>{let b=A.raiz(),M=te(w(b,A.janelas)||b);return M.find(D=>!D.closest(n))||M[0]||null},X=()=>{let b=A.raiz();return!b||w(b,A.janelas)?null:te(b).find(M=>!M.closest(n))||null},Oe=()=>{if(!A.conversar||typeof A.conversar!="string")return null;let b=A.raiz();return(b?[...b.querySelectorAll(A.conversar)].filter(D=>!D.disabled&&!D.closest("[inert]")):[]).find(x)||null},ot=()=>{let b=A.raiz(),M=w(b,A.janelas),D=M||b,z=D?[...D.querySelectorAll(".dobrar-tudo")].filter(me=>!me.hidden&&!me.disabled&&!me.closest("[inert]")&&x(me)):[];if(!z.length)return null;let Z=g(),oe=!M&&Z&&Z.closest&&Z!==document.body?Z.closest(s):null;return oe&&z.find(me=>f(oe,me))||z.find(me=>!me.closest(n))||z[0]},it=(b,M)=>{let D=(b.getAttribute("aria-label")||b.textContent||"").replace(/\s+/g," ").trim(),z=D?`${D} (${M})`:M;b.title!==z&&(b.title=z)};re(window,"pointerover",b=>{if(b.pointerType&&b.pointerType!=="mouse")return;let M=b.composedPath().find(z=>z instanceof Element&&z.matches("input")&&he(z));if(M)return M===ve()&&it(M,"F1");let D=b.composedPath().find(z=>z instanceof Element&&z.matches("button, a[href], [role=button]"));D&&(D===P()?it(D,"F2"):D===B()?it(D,"F4"):D===Oe()?it(D,"F3"):D.matches(".dobrar-tudo")&&D===ot()&&it(D,D.getAttribute("data-estado")==="fechar"?"F6 ou Ctrl+<":"F6 ou Ctrl+>"))},!0);let Ge=0;re(window,"click",b=>{if(!b.detail||!A.abas||!m())return;let M=b.composedPath().find(oe=>oe instanceof Element&&oe.matches(A.abas));if(!M||M.matches(".fab, .tab-add, [data-sem-procurar], input, textarea, select")||typeof A.adicionar=="string"&&A.adicionar&&M.matches(A.adicionar)||A.janelas&&M.closest(A.janelas))return;let D=++Ge,z=0,Z=()=>{if(D!==Ge)return;let oe=A.raiz(),me=g();if(me&&me!==document.body&&me!==M&&me!==(oe&&oe.host)&&me.isConnected&&!M.contains(me)&&!(me.closest&&me.closest(A.abas)))return;let ze=X();if(ze){g()!==ze&&ze.focus({preventScroll:!0});return}++z<10&&setTimeout(Z,60)};setTimeout(Z,0)},!0),re(window,"keydown",b=>{if(b.defaultPrevented||b.altKey||S())return;if(b.ctrlKey||b.metaKey){let ne=b.key===">"||b.code==="Period"?"abrir":b.key==="<"||b.code==="Comma"?"fechar":"";if(!ne||b.repeat)return;let be=ot();if(!be||!window.dobrarTudo)return;b.preventDefault(),b.stopPropagation(),window.dobrarTudo.alternar(be,ne);return}let M=A.raiz(),D=w(M,A.janelas),z=g();if(b.key==="F6"){let ne=b.shiftKey||b.repeat?null:ot();if(!ne)return;b.preventDefault(),b.stopPropagation(),ne.click();return}if(b.key==="F3"){if(b.shiftKey||b.repeat||D||!A.conversar)return;let ne=typeof A.conversar=="function"?null:Oe();if(typeof A.conversar!="function"&&!ne)return;b.preventDefault(),b.stopPropagation(),ne?ne.click():A.conversar();return}if(b.key==="F1"){let ne=b.shiftKey||b.repeat?null:ve();if(!ne)return;b.preventDefault(),b.stopPropagation(),R("teclado"),ne.focus(),ne.select?.();return}if(b.key==="F2"||b.key==="F4"){if(b.shiftKey||b.repeat)return;if(b.key==="F2"){if(D||!A.adicionar)return;if(b.preventDefault(),typeof A.adicionar=="function")A.adicionar();else{let be=P();be&&be.click()}return}let ne=B();if(!ne)return;b.preventDefault(),b.stopPropagation(),z&&z!==ne&&z.matches&&z.matches("input, textarea, select, [contenteditable]")&&z.blur(),setTimeout(()=>{let be=B()||ne;be.isConnected&&be.click()},0);return}let Z=(ne,be=!0,Te=z)=>{let pt=new Set,Ae=[];for(let Ie of _(D)){let Be=we(Ie);if(!Be){Ae.push(Ie);continue}if(pt.has(Be))continue;pt.add(Be);let tt=_(Be).filter(ns=>we(ns)===Be);Ae.push(tt.find(p)||tt[0]||Ie)}if(!Ae.length)return null;let Ue=f(D,Te)?we(Te):null,Ve=Ue?Ae.findIndex(Ie=>we(Ie)===Ue):Ae.indexOf(Te);return Ve<0&&!f(D,Te)&&(Ve=ne?0:-1),!be&&(ne?Ve<=0:Ve>=Ae.length-1)?null:ne?Ae[(Ve<=0?Ae.length:Ve)-1]:Ae[(Ve+1)%Ae.length]},oe=z&&z.closest&&z.closest(F)?z.closest(A.resultados):null;if(b.key==="Tab"){if(ie(),oe){let be=N(oe);if(b.shiftKey&&be){b.preventDefault(),be.focus();return}if(!D)return;let Te=Z(!1,!0,be||z);if(!Te)return;b.preventDefault(),Te.focus();return}if(!D){C(z);return}let ne=Z(b.shiftKey);if(!ne)return;b.preventDefault(),ne.focus();return}if(!(b.key in e)||!z||!z.closest)return;if(b.key==="ArrowDown"&&he(z)){let ne=ee(z);if(!ne.length)return;ie(),b.preventDefault(),b.stopPropagation(),R("teclado"),ne[0].focus();return}if(oe&&(b.key==="ArrowUp"||b.key==="ArrowDown"||b.key==="Home"||b.key==="End")){let ne=z.closest(F),be=Ve=>Ve.closest(F)===ne,Te=N(oe),pt=Te?ee(Te):[],Ae=pt.some(be)?pt:H(oe),Ue=Ae.findIndex(be);if(Ue<0)return;b.preventDefault(),b.stopPropagation(),b.key==="Home"?Ae[0].focus():b.key==="End"?Ae[Ae.length-1].focus():b.key==="ArrowDown"?Ae[Math.min(Ae.length-1,Ue+1)].focus():Ue>0?Ae[Ue-1].focus():Te&&Te.focus();return}if(z.matches('input:not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable]'))return;let me=we(z)||z.closest(A.grupos);if(oe&&!me){let ne=le(oe).filter(Te=>Te.closest(F)===z.closest(F)),be=ne.includes(z)&&ne[ne.indexOf(z)+e[b.key]];if(!be)return;b.preventDefault(),b.stopPropagation(),be.focus();return}if(!me||D&&!f(D,me))return;let ze=y(me,z),$o=ze.indexOf(z);if($o<0||ze.length<2)return;let ko=ne=>{ne.focus(),ne.matches('input[type="radio"]')&&!ne.checked&&ne.click()};if(b.key==="ArrowUp"||b.key==="ArrowDown"){let ne=b.key==="ArrowDown",be=z.getBoundingClientRect(),Te=be.top+be.height/2,pt=be.left+be.width/2,Ae=Ie=>{let Be=Ie.getBoundingClientRect();return[Be.left+Be.width/2,Be.top+Be.height/2]},Ue=ze.filter(Ie=>Ie!==z).map(Ie=>[Ie,...Ae(Ie)]).filter(([,,Ie])=>ne?Ie>Te+be.height/2:Ie<Te-be.height/2);if(Ue.length){let Ie=ne?Math.min(...Ue.map(tt=>tt[2])):Math.max(...Ue.map(tt=>tt[2])),Be=Ue.filter(tt=>Math.abs(tt[2]-Ie)<be.height/2);Be.sort((tt,ns)=>Math.abs(tt[1]-pt)-Math.abs(ns[1]-pt)),b.preventDefault(),b.stopPropagation(),ko(Be[0][0]);return}if(!D)return;let Ve=Z(!ne,!1);b.preventDefault(),b.stopPropagation(),Ve&&Ve.focus();return}b.preventDefault(),b.stopPropagation();let rs=e[b.key],Yn=rs===-1/0?0:rs===1/0?ze.length-1:Math.max(0,Math.min(ze.length-1,$o+rs));ko(ze[Yn])},!0);let Ot=(b,M,D=!0)=>{re(window,b,M,D);let z=A.raiz();z&&z!==document&&re(z,b,M,D)};Ot("contentvisibilityautostatechange",b=>{let M=b.target;M&&M.setAttribute&&M.setAttribute("data-offscreen",b.skipped?"true":"false")},!0);let dt=0,Vt=0,je=null,Qe="",rt=A.realce!==!1&&typeof MutationObserver=="function"&&typeof requestAnimationFrame=="function"?new MutationObserver(()=>{!dt&&!Vt&&(Vt=requestAnimationFrame(()=>Wt()))}):null,Wt=b=>{dt=Vt=0;let M=A.raiz();je&&!je.isConnected&&(je=je.id&&M&&[...M.querySelectorAll(W)].find(z=>z.id===je.id)||ve());let D=je&&x(je)&&je.value||"";b&&D===Qe||(Qe=D,G(M,D),rt&&(rt.disconnect(),D.trim()&&M&&rt.observe(M,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["hidden"]})))},Yt=b=>{A.realce===!1||!he(b.target)||(je=b.target,clearTimeout(dt),dt=setTimeout(()=>Wt(!0),150))};Ot("input",Yt,!0),Ot("search",Yt,!0),Ot("click",b=>{if(b.defaultPrevented||typeof HTMLDialogElement<"u"&&"closedBy"in HTMLDialogElement.prototype)return;let M=b.target;if(!M||M.localName!=="dialog"||!M.open||M.getAttribute("closedby")!=="any")return;let D=M.getBoundingClientRect();if(!(D.top<=b.clientY&&b.clientY<=D.top+D.height&&D.left<=b.clientX&&b.clientX<=D.left+D.width)){let Z=typeof CustomEvent=="function"?new CustomEvent("cancel",{cancelable:!0}):null;(!Z||M.dispatchEvent?.(Z)!==!1)&&M.close?.()}},!1);let ma=T(A.raiz());return()=>{$===A.raiz&&($=null);for(let b of V)b();V.length=0,clearTimeout(dt),rt?.disconnect(),ma?.()}};function T(I){if(!(I&&I.host))return k(I);let A=null,V=null,re=()=>{let he=I.querySelector?.("main")||null;he!==A&&(V?.(),V=null,A=he,he&&(V=k(I)))},de=typeof MutationObserver=="function"?new MutationObserver(re):null;return de?.observe(I,{childList:!0,subtree:!0}),re(),()=>{de?.disconnect?.(),V?.()}}let E="M12 19V5M5 12l7-7 7 7",O="M12 5v14M19 12l-7 7-7-7",se=160;function k(I){let A=!!(I&&I.host),V=A?I.querySelector?.("main"):null;if(A&&!V)return()=>{};let re=A?I:document.head,de=A?V:document.body;if(!de||!re||(A?I.querySelector?.("#mwg-rolagem-css"):document.getElementById?.("mwg-rolagem-css")))return()=>{};let he=document.createElement("style");he.id="mwg-rolagem-css";let ae=b=>document.createElementNS?document.createElementNS("http://www.w3.org/2000/svg",b):document.createElement(b),N=(b,M)=>`.mwg-topo{position:fixed;right:16px;bottom:var(--mwg-baixo,calc(16px + env(safe-area-inset-bottom,0px)));z-index:25;width:44px;height:44px;border-radius:50%;border:1px solid color-mix(in srgb,currentColor 16%,${b});background:${b};color:${M};box-shadow:0 4px 16px rgba(0,0,0,.16);display:grid;place-items:center;cursor:pointer;visibility:hidden;opacity:0;pointer-events:none;translate:0 12px;transition:visibility .22s,opacity .22s ease,translate .22s ease}`,F=[".mwg-topo svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}","@media (min-width:900px){.mwg-topo{bottom:var(--mwg-baixo,24px);right:24px}}","@media (prefers-reduced-motion:reduce){.mwg-topo{transition:none}}"],Q=b=>[`${b}[data-rolagem-modo='fim'] .mwg-topo{left:calc(var(--mwg-fim-x,50%) - 22px);right:auto;bottom:var(--mwg-fim-y,24px)}`,`${b}[data-rolagem-modo='fim']:not([data-longe='1']) .mwg-topo{visibility:hidden;opacity:0;pointer-events:none;translate:0 12px}`,`${b}[data-rolagem-modo='fim'][data-longe='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}`];he.textContent=A?[".mwg-prog{position:sticky;left:0;top:0;width:100%;height:2.5px;margin-bottom:-2.5px;pointer-events:none;z-index:20;transform-origin:0 50%;transform:scaleX(0);background:var(--rv-accent,#1a7f37)}","@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){@keyframes mwg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.mwg-prog{animation:mwg-grow auto linear both;animation-timeline:scroll(nearest block)}}}",".mwg-sentinela{height:0;width:0;visibility:hidden;pointer-events:none}",N("var(--rv-surface,#fff)","var(--rv-text,#111)"),...F,".mwg-topo:focus-visible{outline:2px solid var(--rv-accent,#1a7f37);outline-offset:2px}","main[data-rolado='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}",...Q("main"),".root:has(.sheet,.sair-caixa,dialog[open]) .mwg-topo{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"].join(`
`):[".mwg-prog{position:fixed;left:0;top:0;width:100%;height:2.5px;pointer-events:none;z-index:28;transform-origin:0 50%;transform:scaleX(0);background:var(--a,var(--accent,var(--verde,#1a7f37)))}","@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){@keyframes mwg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.mwg-prog{animation:mwg-grow auto linear both;animation-timeline:scroll(root block)}}}","html{container-type:scroll-state}",".mwg-sentinela{position:absolute;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none}",N("var(--surface,var(--card,#fff))","var(--ink,var(--text,#111))"),...F,".mwg-topo:focus-visible{outline:2px solid var(--a,var(--accent,#1a7f37));outline-offset:2px}","html[data-rolado='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}","@supports (container-type:scroll-state){@container scroll-state(scrollable:top){.mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}}}",...Q("html"),"body:has(dialog[open],.veu,.folha.on,.chat.on,.janela:not([hidden]),.jn-fundo:not([hidden]),.sair-fundo:not([hidden])) .mwg-topo{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"].join(`
`),re.appendChild(he);let le=document.createElement("div");le.className="mwg-prog",le.setAttribute("aria-hidden","true");let H=document.createElement("div");H.className="mwg-sentinela",H.setAttribute("aria-hidden","true"),de.insertBefore(H,de.firstChild||null),de.insertBefore(le,H);let ee=document.createElement("button");ee.type="button",ee.className="mwg-topo",ee.setAttribute("aria-label","Ir para o come\xE7o"),ee.setAttribute("title","Ir para o come\xE7o");let ie=ae("svg");ie.setAttribute("viewBox","0 0 24 24"),ie.setAttribute("aria-hidden","true");let we=ae("path");we.setAttribute("d",E),ie.appendChild(we),ee.appendChild(ie);let y=A?V:window,C=A?V:document.documentElement,P=A?V:document,B=null,W=()=>B||P.querySelector?.('h1, [role="heading"][aria-level="1"]')||(A?V:document.querySelector?.('main, [role="main"], #view'))||null,te=b=>{b&&(b.hasAttribute?.("tabindex")||b.setAttribute("tabindex","-1"),b.focus?.({preventScroll:!0}))},ve=b=>!!b&&(b.scrollHeight||0)>(b.clientHeight||0)+1&&/auto|scroll/.test(String(getComputedStyle(b).overflowY)),X=()=>A?V:document.scrollingElement||document.documentElement,Oe=()=>{if(ve(B))return B.scrollHeight-(B.scrollTop||0)-B.clientHeight;let b=X(),M=A?b.scrollTop||0:window.scrollY||0;return(b.scrollHeight||0)-M-((A?b.clientHeight:window.innerHeight)||0)},ot=()=>{try{return Ot(it())}catch{return null}},it=()=>{let b=window.innerHeight||0,M=window.innerWidth||0;if(!b||!M)return 0;if(A){let D=V.getBoundingClientRect?.();return D&&D.height?Math.max(0,Math.round(b-D.bottom)):0}if(typeof getComputedStyle!="function")return 0;for(let D=document.elementFromPoint?.(Math.round(M/2),b-2);D&&D.nodeType===1&&D!==document.body&&D!==document.documentElement;D=D.parentElement){if(!/fixed|sticky/.test(String(getComputedStyle(D).position)))continue;let z=D.getBoundingClientRect();if(z.height>0&&z.height<b*.4&&z.bottom>=b-4)return Math.max(0,Math.round(b-z.top))}return 0},Ge=(b,M,D)=>{for(let z of(A?I:document).elementsFromPoint?.(b,M)||[])if(!(z===ee||ee.contains?.(z)))for(let Z=z;Z&&Z.nodeType===1&&Z!==V&&Z!==document.body;Z=Z.parentElement){let oe=getComputedStyle(Z);if(oe.position!=="sticky"||!oe.bottom||oe.bottom==="auto")continue;let me=Z.getBoundingClientRect();if(me.height>0&&me.height<D*.4)return me.top}return null},Ot=b=>{let M=window.innerHeight||0,D=window.innerWidth||0;if(!M||!D||typeof getComputedStyle!="function")return b;let z=D>=900?24:16;for(let Z=0;Z<2;Z++){let oe=M-(b?b+12:z),me=[2,22,42].map(ze=>Ge(D-z-22,oe-ze,M)).filter(ze=>ze!==null);if(!me.length)return b;b=Math.max(b,Math.round(M-Math.min(...me)))}return b},dt=null,Vt=()=>{let b=ot();b!==null&&b!==dt&&(dt=b,b>0?ee.style.setProperty("--mwg-baixo",b+12+"px"):ee.style.removeProperty("--mwg-baixo")),de.isConnected!==!1&&!(ee.parentNode&&H.parentNode&&le.parentNode)&&(de.insertBefore(ee,de.firstChild||null),de.insertBefore(H,ee),de.insertBefore(le,H),rt?.observe?.(H));let M=P.querySelector?.('[data-rolagem="fim"]'),D=M&&M.getClientRects().length?M:null;if(D!==B){B=D;let me=D?"Ir para o fim":"Ir para o come\xE7o";ee.setAttribute("aria-label",me),ee.setAttribute("title",me),we.setAttribute("d",D?O:E),D?C.setAttribute("data-rolagem-modo","fim"):C.removeAttribute("data-rolagem-modo")}if(!B)return C.removeAttribute("data-longe");C.setAttribute("data-longe",Oe()>se?"1":"0");let z=B.getBoundingClientRect(),Z=P.querySelector?.("[data-rolagem-pe]"),oe=Z&&Z.getClientRects().length?Z.getBoundingClientRect():null;ee.style.setProperty("--mwg-fim-x",Math.round(z.left+z.width/2)+"px"),ee.style.setProperty("--mwg-fim-y",(oe?Math.max(0,Math.round((window.innerHeight||0)-oe.top))+12:24)+"px")},je=!1,Qe=()=>{if(je)return;je=!0;let b=()=>{je=!1,Vt()};typeof requestAnimationFrame=="function"?requestAnimationFrame(b):b()};ee.addEventListener("click",()=>{let M=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";if(B)return ve(B)?B.scrollTo?.({top:B.scrollHeight,behavior:M}):y.scrollTo?.({top:X().scrollHeight||0,behavior:M}),te(B);y.scrollTo?.({top:0,behavior:M}),te(W())}),ee.addEventListener("focusout",b=>{b.relatedTarget||te(W()||document.body)}),de.insertBefore(ee,H.nextSibling||null);let rt=null;(A||!(typeof CSS<"u"&&CSS.supports?.("container-type","scroll-state")))&&typeof IntersectionObserver=="function"&&(rt=new IntersectionObserver(b=>{for(let M of b)C?.setAttribute("data-rolado",M.isIntersecting?"0":"1")},A?{root:V}:void 0),rt.observe(H));let Wt=typeof MutationObserver=="function"?new MutationObserver(Qe):null;Wt?.observe(A?I:document.body,{childList:!0,subtree:!0});let Yt=A?V:window;Yt.addEventListener?.("scroll",Qe,{passive:!0});let ma=A?I:document;return ma.addEventListener?.("scroll",Qe,{passive:!0,capture:!0}),window.addEventListener?.("resize",Qe),Qe(),()=>{rt?.disconnect?.(),Wt?.disconnect?.(),Yt.removeEventListener?.("scroll",Qe,{passive:!0}),ma.removeEventListener?.("scroll",Qe,{passive:!0,capture:!0}),window.removeEventListener?.("resize",Qe),C.removeAttribute?.("data-rolagem-modo"),C.removeAttribute?.("data-longe");for(let b of[he,le,H,ee])b.parentNode&&b.parentNode.removeChild(b)}}let L="script, style, input, textarea, .busca-rapida, .busca, .search-box, [data-busca-fora], nav, aside, .side, #side, .brand-head, .top-acts, #tabbar",j=I=>I.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function G(I,A,V="busca-rapida"){if(typeof CSS>"u"||!CSS.highlights||typeof Highlight>"u"||typeof Range>"u")return 0;CSS.highlights.delete(V);let re=j(String(A||"")).replace(/\s+/g," ").trim();if(!re||!I||!document.createTreeWalker)return 0;let de=document.createTreeWalker(I,4),he=[];for(let ae=de.nextNode();ae;ae=de.nextNode()){let N=ae.nodeValue||"";if(N.length<re.length||!j(N).includes(re))continue;let F=ae.parentElement;if(!F||F.closest(L))continue;let Q=[],le=[];for(let ie=0;ie<N.length;ie++){let we=j(N[ie]);for(let y=0;y<we.length;y++)Q.push(we[y]),le.push(ie)}let H=Q.join(""),ee=H.indexOf(re);for(;ee!==-1;){let ie=new Range;ie.setStart(ae,le[ee]),ie.setEnd(ae,le[ee+re.length-1]+1),he.push(ie),ee=H.indexOf(re,ee+re.length)}}return he.length&&CSS.highlights.set(V,new Highlight(...he)),he.length}window.realcarBusca=G})();(function(){if(typeof window>"u"||window.abaNova)return;let o=/^\/(?:(?:app|hassio\/ingress)\/[^/]+|[a-z0-9]+_[a-z0-9_.-]+(?=\/|$))/,e=/^\/api\/hassio_ingress\//;function t(){let n=[];try{window.parent&&window.parent!==window&&n.push(window.parent)}catch{}try{window.top&&window.top!==window&&window.top!==window.parent&&n.push(window.top)}catch{}for(let l of n){let d;try{d=String(l.location.pathname)}catch{continue}if(e.test(d))return null;let p=o.exec(d);if(p)return l.location.origin+p[0]}return null}function a(n){let l=t();if(!l)return null;let d=String(n||"").trim();return!d||d==="/"?l:l+(d[0]==="/"?d:"/"+d)}function s(n){let l=n.composedPath?n.composedPath():[];for(let d of l)if(d&&d.nodeType===1&&d.hasAttribute("data-caminho"))return d;return null}function i(n){let l=a(n.getAttribute("data-caminho"));return l?(window.open(l,"_blank","noopener"),!0):!1}function r(n){n=n||document,!n.__abaNova&&(n.__abaNova=!0,n.addEventListener("mousedown",l=>{l.button===1&&s(l)&&t()&&l.preventDefault()},!0),n.addEventListener("auxclick",l=>{if(l.button!==1)return;let d=s(l);d&&i(d)&&(l.preventDefault(),l.stopPropagation())},!0),n.addEventListener("click",l=>{if(l.button!==0||!(l.ctrlKey||l.metaKey))return;let d=s(l);d&&i(d)&&(l.preventDefault(),l.stopImmediatePropagation())},!0))}window.abaNova={ligar:r,endereco:a}})();(function(){if(typeof window>"u"||window.dobrarTudo)return;let o=f=>`<svg class="dt-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${f}</svg>`,e=o('<path d="m7 20 5-5 5 5"/><path d="m7 4 5 5 5-5"/>'),t=o('<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>'),a=f=>f.getClientRects().length>0,s=f=>f.getAttribute("aria-expanded")!=="false",i=f=>f.getRootNode();function r(f,S){for(let q=f.parentElement;q;q=q.parentElement){if(q.matches(S))return q;let $=q.querySelector(":scope > "+S);if($)return $}return null}function n(f,S=i(f),q=null){let $=f.getAttribute("data-escopo"),R=$&&$[0]==="^"?q||r(f,$.slice(1)):$&&S.querySelector&&S.querySelector($)||S;return!R||!R.querySelectorAll?[]:[...R.querySelectorAll(f.getAttribute("data-cabecas")||"[aria-expanded]")].filter(T=>T!==f&&T.hasAttribute("aria-expanded")&&a(T))}function l(f,S){return S.cabeca?f.querySelector(S.cabeca):!S.topo||!f.parentElement?null:[...f.parentElement.children].find(q=>q!==f&&q.matches(S.topo))||null}function d(f){let S=document.createElement("button");return S.type="button",S.className="dobrar-tudo",S.tabIndex=-1,S.hidden=!0,S.setAttribute("data-cabecas",f.cabecas),S.setAttribute("data-escopo","^"+f.janela),S}function p(f){for(let S of h.get(f)||[])for(let q of f.querySelectorAll(S.janela)){if(q.hasAttribute("data-sem-dobrar"))continue;let $=q.querySelector(".dobrar-linha > .dobrar-tudo");if($&&!$.parentElement.classList.contains("dt-janela"))continue;let R=l(q,S);if(R){$&&$.parentElement.remove();for(let se of q.querySelectorAll(".dobrar-tudo.dt-cab"))se.parentElement!==R&&se.remove();if(R.querySelector(":scope > .dobrar-tudo"))continue;let E=d(S);E.classList.add("dt-cab");let O=R.children[R.children.length-1];O&&O.tagName==="BUTTON"?R.insertBefore(E,O):R.appendChild(E);continue}if($){if($.parentElement.parentElement===q)continue;$.parentElement.remove()}let T=document.createElement("div");T.className="dobrar-linha dt-janela",T.appendChild(d(S)),q.prepend(T)}}let h=new WeakMap;function m(f){if(!(!f||!f.querySelectorAll)){p(f);for(let S of f.querySelectorAll(".dobrar-tudo")){let q=n(S,f),$=q.some(s),R=$?"Fechar tudo":"Abrir tudo",T=q.length<(Number(S.getAttribute("data-min"))||1);S.hidden!==T&&(S.hidden=T),S.getAttribute("tabindex")!=="-1"&&S.setAttribute("tabindex","-1"),S.getAttribute("data-estado")!==($?"fechar":"abrir")&&(S.setAttribute("data-estado",$?"fechar":"abrir"),S.innerHTML=`${$?e:t}<span class="dt-l">${R}</span>`),S.title!==R&&(S.title=R),(S.classList.contains("dt-cab")||S.classList.contains("dt-rot"))&&S.getAttribute("aria-label")!==R&&S.setAttribute("aria-label",R)}}}async function g(f,S){let q=i(f),$=f.getAttribute("data-escopo")||"",R=$[0]==="^"?$.slice(1):"",T=R?[...q.querySelectorAll(R)].indexOf(r(f,R)):-1,E=()=>R?f.isConnected?r(f,R):q.querySelectorAll(R)[T]||null:null,O=S==="fechar"||S==="abrir"?S==="fechar":n(f,q).some(s),se=f.hasAttribute("data-todas");se&&await x(q,!0);let k=new Set;for(let L=0;L<400;L++){let j=E();if(R&&!j)break;let G=n(f,q,j).find(I=>s(I)===O&&!k.has(I));if(!G)break;k.add(G),G.click()}se&&await x(q,!1),m(q),setTimeout(()=>m(q),80)}async function x(f,S){let q=new CustomEvent("dobrartudo-todas",{detail:{liga:S,espera:null}});f.dispatchEvent(q),q.detail.espera&&await q.detail.espera}let _=new WeakSet;function w(f,S={}){if(!f)return;if(S.janelas&&h.set(f,[...h.get(f)||[],...S.janelas]),_.has(f))return m(f);_.add(f);let q=!1,$=()=>{q||(q=!0,requestAnimationFrame(()=>{q=!1,m(f)}))};new MutationObserver($).observe(f,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-expanded","hidden"]}),f.addEventListener("click",R=>{let T=R.target&&R.target.closest&&R.target.closest(".dobrar-tudo");T&&(R.preventDefault(),g(T))}),f.addEventListener("beforematch",R=>{let T=R.target&&R.target.closest&&R.target.closest(".fechada")?.querySelector('[aria-expanded="false"]');T&&T.click()}),$()}window.dobrarTudo={observar:w,rotular:m,alternar:g}})();(()=>{if(window.semPular)return;let o=1e3,e=null,t=null,a=!1,s=0,i=w=>w===document.scrollingElement||w===document.documentElement||w===document.body;function r(w){for(let f=w;f&&(f=f.parentElement||f.parentNode&&f.parentNode.host||null,!(!f||i(f)));){let S=getComputedStyle(f).overflowY;if((S==="auto"||S==="scroll")&&f.scrollHeight>f.clientHeight)return f}return document.scrollingElement||document.documentElement}let n=w=>i(w)?window:w,l=()=>!!e&&e.el.isConnected&&performance.now()<=e.ate;function d(w,f){if(t&&t.p!==w&&p(),!t){let S=i(w)?document.body:w;t={p:w,c:S,alvo:n(w),base:parseFloat(getComputedStyle(S).paddingBottom)||0,px:0},t.alvo.addEventListener("scroll",x,{passive:!0})}t.px=Math.max(0,Math.round(f)),t.px?t.c.style.paddingBottom=`${t.base+t.px}px`:p()}function p(){t&&(t.c.style.removeProperty("padding-bottom"),e&&e.alvo===t.alvo||t.alvo.removeEventListener("scroll",x),t=null)}function h(){if(!t||l())return;let w=t.p,f=Math.floor(w.scrollHeight-w.clientHeight-w.scrollTop);f>0&&d(w,t.px-f)}function m(){e&&(e.alvo!==(t&&t.alvo)&&e.alvo.removeEventListener("scroll",x),e=null,clearTimeout(s),h())}function g(){if(!e)return;if(!l())return m();let w=Math.round(e.el.getBoundingClientRect().top-e.y0);if(Math.abs(w)<2)return;let f=e.p,S=f.scrollTop+w-(f.scrollHeight-f.clientHeight);S>0&&d(f,(t&&t.p===f?t.px:0)+S),f.scrollTop+=w}function x(){g(),h()}function _(w){if(!w||!w.getBoundingClientRect||a)return;a=!0,queueMicrotask(()=>a=!1),e&&m();let f=r(w);e={el:w,y0:w.getBoundingClientRect().top,ate:performance.now()+o,p:f,alvo:n(f)},e.alvo.addEventListener("scroll",x,{passive:!0}),clearTimeout(s),s=setTimeout(m,o+50),requestAnimationFrame(()=>{g(),requestAnimationFrame(g)})}for(let w of["wheel","touchmove","pointerdown"])window.addEventListener(w,()=>e&&m(),{capture:!0,passive:!0});window.semPular={segurar:_,acertar:g,solta:m,_estado:()=>({s:e,folga:t})}})();(function(){"use strict";if(typeof window>"u"||window.semCorte)return;var o=".seg > button, .btn, .chip, .pick, .pk, .escolha",e=.8,t=.05,a=12,s=["sc-sem-ic","sc-quebra","sc-parte"],i="(min-width: 1000px)",r=8,n=6,l=.9,d=".btn, .ghost, .ic-btn",p=`.sc-linha { grid-template-columns: repeat(var(--sc-n), minmax(0, 1fr)) !important; }
.sc-duas { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; height: auto !important; }
.sc-duas > * { grid-column: auto !important; min-height: var(--sc-h, 0) !important; }
.sc-duas > :last-child:nth-child(odd) { grid-column: 1 / -1 !important; }
.sc-so { grid-column: 1 / -1 !important; }
.sc-sem-ic > svg, .sc-sem-ic > .ic, .sc-sem-ic > span > svg { display: none !important; }
.sc-quebra { white-space: normal !important; height: auto !important; text-overflow: clip !important; line-height: 1.15 !important; transition: none !important; }
.sc-quebra * { white-space: normal !important; text-overflow: clip !important; transition: none !important; }
.sc-quebra :not(svg, svg *, img):not(:has(img, svg)) { overflow: visible !important; }
.sc-parte, .sc-parte * { overflow-wrap: anywhere !important; word-break: break-word !important; }
.sc-mede::before { display: none !important; }
`,h=new WeakMap,m=new WeakSet,g=new WeakMap;function x(y){return!!(y.textContent||"").trim()}function _(y){if(!y.ownerDocument||!y.ownerDocument.createRange)return!1;var C=getComputedStyle(y);if(C.textOverflow!=="ellipsis"||C.overflowX==="visible"||C.whiteSpace==="normal"||/flex|grid/.test(String(C.display)))return!1;var P=y.ownerDocument.createRange();if(P.selectNodeContents(y),!P.getBoundingClientRect)return!1;var B=["paddingLeft","paddingRight","borderLeftWidth","borderRightWidth"].reduce(function(W,te){return W+(parseFloat(C[te])||0)},0);return P.getBoundingClientRect().width>y.getBoundingClientRect().width-B+.05}function w(y){function C(){return y.scrollWidth>y.clientWidth+1||y.scrollHeight>y.clientHeight+2}if(!C())return!1;if(getComputedStyle(y,"::before").position!=="absolute")return!0;y.classList.add("sc-mede");var P=C();return y.classList.remove("sc-mede"),P}function f(y){if(!y.getClientRects().length)return!1;if(w(y)||_(y))return!0;var C=g.get(y);if(C&&C.alto&&y.classList.contains("sc-quebra")&&y.offsetHeight>C.alto+1)return!0;for(var P=y.querySelectorAll("*"),B=0;B<P.length;B++){var C=P[B];if(!(C.closest("svg")||C.closest("[data-sc-fora]"))){var W=C.clientWidth;if(W&&(C.scrollWidth>W+1||_(C)))return!0}}return!1}function S(y){return!y||y==="transparent"||/^rgba\(.*,\s*0\)$/.test(y)||/\/\s*0\)$/.test(y)}function q(y){return parseFloat(y.borderLeftWidth)>0&&y.borderLeftStyle!=="none"&&!S(y.borderLeftColor)?!0:!S(y.backgroundColor)||!!y.backgroundImage&&y.backgroundImage!=="none"}function $(y){var C=y.ownerDocument.createRange(),P=1/0,B=-1/0;function W(ve){for(var X=0;X<ve.length;X++)ve[X].width>0&&(P=Math.min(P,ve[X].left),B=Math.max(B,ve[X].right))}function te(ve){for(var X=ve.firstChild;X;X=X.nextSibling)if(X.nodeType===3){if(!String(X.nodeValue||"").trim()||!C.getClientRects)continue;C.selectNodeContents(X),W(C.getClientRects())}else if(X.nodeType===1){var Oe=getComputedStyle(X);if(Oe.display==="none"||Oe.visibility==="hidden"||/absolute|fixed/.test(String(Oe.position)))continue;!X.firstChild||String(X.localName).toLowerCase()==="svg"?W([X.getBoundingClientRect()]):te(X)}}return te(y),B>P?[P,B]:null}function R(y){if(!y.getClientRects().length||!y.ownerDocument||!y.ownerDocument.createRange)return!1;var C=getComputedStyle(y);if(!q(C))return!1;var P=$(y);if(!P)return!1;var B=y.getBoundingClientRect(),W=Math.min(n,(parseFloat(C.paddingLeft)||0)+(parseFloat(C.borderLeftWidth)||0)),te=Math.min(n,(parseFloat(C.paddingRight)||0)+(parseFloat(C.borderRightWidth)||0));return P[0]-B.left<W-.5||B.right-P[1]<te-.5}function T(y,C){C.antes||(C.antes=["font-size","min-height"].map(function(P){return[P,y.style.getPropertyValue(P),y.style.getPropertyPriority(P)]}))}function E(y){var C=g.get(y);C&&(s.forEach(function(P){y.classList.contains(P)&&y.classList.remove(P)}),C.antes&&C.antes.forEach(function(P){P[1]?y.style.setProperty(P[0],P[1],P[2]):y.style.removeProperty(P[0])}),g.delete(y))}function O(y,C,P,B){var W=g.get(y);if(W||(W={n:0,k:1,letra:0,antes:null},g.set(y,W)),C>=1&&!y.classList.contains("sc-quebra")){T(y,W);var te=B||y.offsetHeight;te&&(y.style.setProperty("min-height",te+"px","important"),W.alto=te),y.classList.add("sc-quebra")}C>=2&&W.k!==P&&(T(y,W),W.letra||(W.letra=parseFloat(getComputedStyle(y).fontSize)||0),W.letra&&y.style.setProperty("font-size",(W.letra*P).toFixed(2)+"px","important"),W.k=P),C>=3&&!y.classList.contains("sc-sem-ic")&&y.classList.add("sc-sem-ic"),C>=4&&!y.classList.contains("sc-parte")&&y.classList.add("sc-parte"),C>W.n&&(W.n=C)}function se(y,C,P){var B=y.map(function(W){return C>=1&&!W.classList.contains("sc-quebra")?W.offsetHeight:0});y.forEach(function(W,te){O(W,C,P,B[te])})}function k(y){return y.some(f)}function L(y){return y.some(R)}function j(){return typeof window.matchMedia=="function"&&window.matchMedia(i).matches}function G(y){y.classList.remove("sc-linha"),y.style.removeProperty("--sc-n")}function I(y){return Math.max.apply(null,y.map(function(C){return C.offsetHeight}))}function A(y,C){if(!j()||C.length<2||C.length>r||!y.classList||y.hasAttribute("data-sc-grade"))return!1;var P=Array.prototype.filter.call(y.children,function(W){return W.getClientRects().length});if(P.length!==C.length||P.some(function(W){return C.indexOf(W)<0}))return!1;var B=getComputedStyle(y).display;return B==="grid"||B==="inline-grid"}function V(y,C){var P=y.classList&&y.classList.contains("sc-linha");if(!A(y,C))return P&&G(y),!1;if(P)return y.style.setProperty("--sc-n",String(C.length)),!k(C)&&!L(C)?!0:(G(y),!1);var B={};if(C.forEach(function(te){B[Math.round(te.getBoundingClientRect().top)]=1}),Object.keys(B).length<2)return!1;var W=I(C);return y.style.setProperty("--sc-n",String(C.length)),y.classList.add("sc-linha"),!k(C)&&!L(C)&&I(C)<=W+1?!0:(G(y),!1)}function re(y){if(!y.getClientRects().length||!y.ownerDocument||!y.ownerDocument.createRange)return!1;var C=y.ownerDocument.createRange();C.selectNodeContents(y);var P=C.getBoundingClientRect().width;return P>0&&P+2*n>y.getBoundingClientRect().width+.5}function de(y){y.classList.remove("sc-duas"),y.style.removeProperty("--sc-h")}function he(y,C){if(C.length<4||!y.classList||y.classList.contains("sc-linha")||y.hasAttribute("data-sc-grade"))return!1;var P=y.getAttribute("role")||"";if(P==="tablist")return!1;var B=getComputedStyle(y).display;if(!(B==="grid"||B==="inline-grid"||(B==="flex"||B==="inline-flex")&&(P==="radiogroup"||P==="group")))return!1;var W=Array.prototype.filter.call(y.children,function(X){return X.getClientRects().length});if(W.length!==C.length||W.some(function(X){return C.indexOf(X)<0}))return!1;var te=Math.round(C[0].getBoundingClientRect().top),ve=0;return C.forEach(function(X){Math.abs(Math.round(X.getBoundingClientRect().top)-te)<=1&&ve++}),ve>=3}function ae(y,C){if(y.classList&&y.classList.contains("sc-duas"))return!0;var P=window.innerWidth<=600;if(!he(y,C)||!C.some(function(W){return f(W)||P&&re(W)}))return!1;var B=Math.round(C[0].getBoundingClientRect().height);return B>=30&&y.style.setProperty("--sc-h",B+"px"),y.classList.add("sc-duas"),!0}var N=new WeakMap;function F(y,C){var P=C.filter(function(X){return X.getClientRects().length}),B=P[P.length-1];if(!(B&&N.get(y)===P.length&&B.classList.contains("sc-so"))&&(C.forEach(function(X){X.classList.contains("sc-so")&&X.classList.remove("sc-so")}),!(P.length<3||!y.classList||y.hasAttribute("data-sc-grade")||y.getAttribute("role")==="tablist")&&!(y.classList.contains("sc-linha")||y.classList.contains("sc-duas")||C.some(function(X){return X.matches(d)})))){var W=getComputedStyle(y).display;if(!(W!=="grid"&&W!=="inline-grid")&&!Array.prototype.some.call(y.children,function(X){return X.getClientRects().length&&P.indexOf(X)<0})){var te=P.map(function(X){return Math.round(X.getBoundingClientRect().top)}),ve=te[te.length-1];Math.abs(te[1]-te[0])>1||Math.abs(te[te.length-2]-ve)<=1||(B.classList.add("sc-so"),N.set(y,P.length))}}}function Q(y){var C=Math.min.apply(null,y.map(function(P){var B=g.get(P);return B&&B.letra||parseFloat(getComputedStyle(P).fontSize)||1/0}));return Math.min(1,Math.max(e,a/C))}function le(y,C,P){var B=Q(y);for(se(y,C,P);C<4&&(k(y)||P-t>=Math.max(l,B)-1e-9&&L(y));){var W=C<3?B:e;C===1?(C=2,P===1&&(P=Math.max(1-t,W))):P>W+1e-9?P=Math.max(Math.round((P-t)*100)/100,W):C===2?(C=3,P=1):C=4,se(y,C,P)}}function H(y){var C=h.get(y);return C||(C={botoes:o,pedido:!1,tudo:!0,mo:null,folha:null,tag:null,largura:-1},h.set(y,C)),C}function ee(y,C){if(y.nodeType!==9&&"adoptedStyleSheets"in y&&typeof CSSStyleSheet=="function"){if(C.folha&&y.adoptedStyleSheets.indexOf(C.folha)>=0)return;try{var P=C.folha||new CSSStyleSheet;C.folha||P.replaceSync(p),C.folha=P,y.adoptedStyleSheets=y.adoptedStyleSheets.concat([P]);return}catch{C.folha=null}}var B=y.nodeType===9?y.head||y.documentElement:y;if(!(C.tag&&C.tag.parentNode===B)){var W=y.nodeType===9?y:y.ownerDocument||document;C.tag=W.createElement("style"),C.tag.setAttribute("data-semcorte",""),C.tag.textContent=p,B.appendChild(C.tag)}}function ie(y,C){C===void 0&&(C=!0);var P=H(y);ee(y,P),C&&(Array.prototype.forEach.call(y.querySelectorAll(".sc-linha"),G),Array.prototype.forEach.call(y.querySelectorAll(".sc-duas"),de),Array.prototype.forEach.call(y.querySelectorAll(".sc-so"),function(te){te.classList.remove("sc-so")}));var B=new Map;Array.prototype.forEach.call(y.querySelectorAll(P.botoes),function(te){if(te.closest("[data-sc-fora]")||!x(te))return E(te);C&&E(te);var ve=te.parentNode;B.has(ve)||B.set(ve,[]),B.get(ve).push(te)});var W=0;return B.forEach(function(te,ve){var X=0,Oe=1;if(te.forEach(function(it){var Ge=g.get(it);Ge&&Ge.n>X&&(X=Ge.n),Ge&&Ge.k<Oe&&(Oe=Ge.k)}),!(!X&&V(ve,te))){var ot=!X&&ae(ve,te);if(F(ve,te),X)le(te,X,Oe);else if(k(te)||!ot&&L(te))le(te,1,1);else{ot&&W++;return}W++}}),P.mo&&P.mo.takeRecords(),W}function we(y,C){if(!y||m.has(y))return;var P=H(y);C&&C.botoes&&(P.botoes=C.botoes),m.add(y);var B=window.requestAnimationFrame?function(X){window.requestAnimationFrame(X)}:function(X){setTimeout(X,16)};function W(X){X&&(P.tudo=!0),!P.pedido&&(P.pedido=!0,B(function(){var Oe=P.tudo;P.pedido=!1,P.tudo=!1;try{ie(y,Oe)}catch{P.tudo=!0}}))}typeof MutationObserver=="function"&&(P.mo=new MutationObserver(function(){W(!1)}),P.mo.observe(y,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["class","hidden","open","aria-pressed","aria-expanded"]}));var te=y.host||y.documentElement;typeof ResizeObserver=="function"&&te&&new ResizeObserver(function(X){var Oe=Math.round(X[0].contentRect.width);Oe!==P.largura&&(P.largura=Oe,W(!0))}).observe(te);var ve=y.nodeType===9?y:y.ownerDocument;ve&&ve.fonts&&ve.fonts.ready&&ve.fonts.ready.then(function(){W(!0)},function(){}),W(!0)}window.semCorte={observar:we,conferir:ie,corta:f,encosta:R,SELETOR:o}})();var gc=typeof HTMLElement>"u"?class{}:HTMLElement,Js=class extends gc{set html(e){let t=String(e??"");this.shadowRoot||this.attachShadow({mode:"open"}),this._html!==t&&(this._html=t,this.shadowRoot.innerHTML=t)}get html(){return this._html||""}};typeof customElements<"u"&&!customElements.get("rel-corpo")&&customElements.define("rel-corpo",Js);function gr(o){let e=o&&o.currentTarget;if(!e||!e.href)return!1;try{let t=window.top.document,a=t.createElement("a");return a.href=e.href,a.download=e.getAttribute("download")||"",a.target="_blank",a.style.display="none",t.body.appendChild(a),a.dispatchEvent(new MouseEvent("click")),t.body.removeChild(a),o.preventDefault(),!0}catch{return!1}}function vr(o,e=new Date){let t=a=>String(a).padStart(2,"0");return`${o}-${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}.pdf`}var vc="(min-width: 1000px)";function br(o,e=""){if(!o.touches||o.touches.length!==1||window.matchMedia&&window.matchMedia(vc).matches)return null;let t=o.touches[0];if(t.clientX<24||t.clientX>window.innerWidth-24)return null;let a=`input, textarea, select, [contenteditable], .grip, [data-noswipe]${e?`, ${e}`:""}`;for(let s of o.composedPath()){if(s===o.currentTarget)break;if(!(s instanceof Element))continue;if(s.matches(a))return null;let i=getComputedStyle(s);if((i.overflowX==="auto"||i.overflowX==="scroll")&&s.scrollWidth>s.clientWidth+2)return null}return{x:t.clientX,y:t.clientY,at:Date.now()}}function xr(o,e){if(!e||!o.changedTouches||!o.changedTouches.length)return 0;let t=o.changedTouches[0],a=t.clientX-e.x,s=t.clientY-e.y;return Math.abs(a)<70||Math.abs(a)<Math.abs(s)*2||Date.now()-e.at>800?0:a<0?1:-1}async function Wa(o,e,t){for(let s=0;s<30&&o._view().name!==e;s++)await new Promise(i=>setTimeout(i,16));await o.updateComplete;let a=o.renderRoot.querySelector("main > .page, main > section");!a||!a.animate||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||a.animate([{opacity:0,transform:`translateX(${t>0?40:-40}px)`},{opacity:1,transform:"none"}],{duration:280,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"})}var _r=Ea`
  :host {
    --rv-body: ${Ce(hr)};
    --rv-display: ${Ce(ur)};
    /* 2.177.0: os mesmos cantos nos 8 apps: o cartão, e o botão, a escolha e o campo */
    --rv-r-card: 20px;
    --rv-r-ctl: 12px;
    /* the background and the cards are the ones of the Home Assistant theme (hatema.js, the same in all the apps); the
       grays come from them and the text, so every app of the family has the same background */
    --rv-bg: var(--ha-bg-light, #fafafa);
    --rv-surface: var(--ha-card-light, #ffffff);
    --rv-surface-2: color-mix(in srgb, var(--rv-surface) 95%, var(--rv-text));
    --rv-line: color-mix(in srgb, var(--rv-surface) 91%, var(--rv-text));
    --rv-line-strong: color-mix(in srgb, var(--rv-surface) 81%, var(--rv-text));
    --rv-text: #231a1b;
    --rv-text-2: #4a3f40;
    --rv-muted: #766869; /* 2.175.0 (RE-T25): 4,8:1 também sobre o --rv-surface-2 (era 4,47) */
    --rv-faint: #ab9c9d; /* só ícones: como letra não se lê (2,6:1) */
    --rv-nav: var(--rv-surface);
    --rv-scrim: rgba(35, 20, 22, 0.42);
    --rv-shadow: 0 18px 50px rgba(70, 25, 25, 0.18);
    --rv-on-accent: #1d0f10;
    --rv-late: #d92d20;
    --rv-on-late: #fff;
    --rv-late-ink: #b42318;
    --rv-late-soft: rgba(217, 45, 32, 0.1);
    --rv-today: #a84d08; /* 4,6:1 também na etiqueta dentro de um quadro (era 4,1) */
    --rv-today-soft: rgba(245, 158, 11, 0.14);
    /* Serviço externo: a color of its own (not the late red, the today amber, the points gold) */
    --rv-ext: #4f46e5;
    --rv-ext-soft: rgba(79, 70, 229, 0.12);
    --rv-skeleton: color-mix(in srgb, var(--rv-surface) 92%, var(--rv-text));
    --rv-header-bg: var(--app-header-background-color, var(--rv-bg));
    --rv-header-fg: var(--app-header-text-color, #231a1b);
    --rv-nav-h: 68px;
    --rv-side-w: 272px;
    color-scheme: light;
    display: block;
    height: 100%;
    position: relative;
    font-family: var(--rv-body);
    color: var(--rv-text);
    -webkit-tap-highlight-color: transparent;
    font-size: 16px;
    line-height: 1.5;
  }
  :host([dark]) {
    --rv-bg: var(--ha-bg-dark, #111111);
    --rv-surface: var(--ha-card-dark, #1c1c1c);
    --rv-text: #f5eeee;
    --rv-text-2: #dbd0d0;
    --rv-muted: #a59798;
    --rv-faint: #716465;
    --rv-scrim: rgba(0, 0, 0, 0.6);
    --rv-shadow: 0 18px 50px rgba(0, 0, 0, 0.55);
    --rv-late: #ff6b5e;
    --rv-on-late: #1a0806; /* branco sobre o coral claro dá 2,8:1 */
    --rv-late-ink: #ff6b5e;
    --rv-late-soft: rgba(255, 107, 94, 0.14);
    --rv-today: #ffb547;
    --rv-today-soft: rgba(255, 181, 71, 0.14);
    --rv-ext: #a5b4fc;
    --rv-ext-soft: rgba(129, 140, 248, 0.18);
    --rv-header-bg: var(--app-header-background-color, var(--rv-bg));
    --rv-header-fg: var(--app-header-text-color, #f5eeee);
    color-scheme: dark;
  }
  :host([vh]) {
    height: 100vh;
    height: 100dvh;
  }
  * {
    box-sizing: border-box;
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
  }
  button:disabled {
    cursor: default;
  }
  input,
  textarea,
  select {
    font: inherit;
    color: inherit;
  }
  :focus-visible {
    outline: 2px solid var(--rv-accent-ink);
    outline-offset: 2px;
  }
  .i {
    width: 22px;
    height: 22px;
    flex: none;
    display: block;
  }
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  /* 2.121.1 (o dono: "esses scrolls dos apps são muito feios, não tem como melhorar?"; o PADROES.md, «Rolagem fina»): no
     computador (o mouse), toda rolagem fina, sem as setas, a barra na cor do texto bem clara e o fundo transparente; no
     celular, a do aparelho. Nada de scrollbar-width fora do @supports: no Chrome, ele passa por cima destas e as setas
     voltam. O que rola sem barra de propósito (as abas) continua sem ela. */
  @media (hover: hover) and (pointer: fine) {
    *::-webkit-scrollbar {
      width: 10px;
      height: 10px;
    }
    *::-webkit-scrollbar-track,
    *::-webkit-scrollbar-corner {
      background: transparent;
    }
    *::-webkit-scrollbar-thumb {
      background: color-mix(in srgb, currentColor 22%, transparent);
      border: 3px solid transparent;
      border-radius: 99px;
      background-clip: padding-box;
    }
    *::-webkit-scrollbar-button {
      display: none;
    }
    @supports not selector(::-webkit-scrollbar) {
      * {
        scrollbar-width: thin;
        scrollbar-color: color-mix(in srgb, currentColor 25%, transparent) transparent;
      }
    }
  }

  /* ---------- shell ---------- */
  .root {
    display: contents;
  }
  .app {
    height: 100%;
    display: flex;
    flex-direction: column;
    background: var(--rv-bg);
    overflow: hidden;
  }
  .topbar {
    flex: none;
    height: var(--header-height, 56px);
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 8px 0 4px;
    background: var(--rv-header-bg);
    color: var(--rv-header-fg);
  }
  .topbar .title {
    font-size: 21px;
    font-weight: 600;
    letter-spacing: 0;
    margin-left: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-family: var(--rv-display);
  }
  .topbar .title b {
    font-weight: 700;
  }
  .icon-btn {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    flex: none;
  }
  .icon-btn:active {
    background: rgba(127, 127, 127, 0.16);
  }
  main {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    overscroll-behavior: contain;
    scroll-behavior: smooth;
  }
  .page {
    max-width: 720px;
    margin: 0 auto;
    padding: 18px 18px 36px;
    animation: rv-in 0.28s ease both;
  }
  @keyframes rv-in {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
  }

  .display {
    font-family: var(--rv-display);
    font-weight: 700;
    letter-spacing: 0;
    line-height: 1.05;
    margin: 0;
  }
  .page-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin: 2px 2px 12px;
  }
  .page-head h1 {
    font-size: 21px;
    font-weight: 600;
    line-height: 1.2;
  }
  .page-sub {
    color: var(--rv-muted);
    font-size: 16px;
    line-height: 1.5;
    margin: -8px 2px 20px;
  }
  /* 2.167.0 (a skill padroes-tela, «Proibido» 1: nada de título em maiúsculas espaçadas): o título pequeno em cima do
     título grande (o nome da lista no Selecionar) tem a medida do título de campo */
  .overline {
    font-size: 14px;
    font-weight: 500;
    line-height: 1.3;
    color: var(--rv-text-2);
  }

  /* ---------- hero (spiral notebook page) ---------- */
  .hero {
    position: relative;
    margin: 28px 4px 30px;
    transform: rotate(-1.4deg);
  }
  .hero-card {
    position: relative;
    background-color: var(--rv-accent);
    background-image: repeating-linear-gradient(
      to bottom,
      transparent 0 33px,
      rgba(0, 0, 0, 0.075) 33px 34.5px
    );
    background-position: 0 30px;
    color: var(--rv-on-accent);
    border-radius: 8px 8px 8px 8px;
    padding: 36px 22px 20px 28px;
    clip-path: polygon(0 0, 100% 0, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0 100%);
    min-height: 160px;
  }
  .hero-card::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 18px;
    width: 2px;
    background: rgba(0, 0, 0, 0.12);
  }
  .hero-fold {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 30px;
    height: 30px;
    background: linear-gradient(135deg, rgba(0, 0, 0, 0.28) 0 50%, transparent 50%);
    border-radius: 0 0 0 6px;
    filter: drop-shadow(-2px -2px 3px rgba(0, 0, 0, 0.12));
  }
  .rings {
    position: absolute;
    left: 26px;
    right: 26px;
    top: -14px;
    display: flex;
    justify-content: space-between;
    z-index: 2;
    pointer-events: none;
  }
  .ring {
    position: relative;
    width: 12px;
    height: 34px;
  }
  .ring::before {
    /* the hole punched in the page */
    content: "";
    position: absolute;
    left: 1px;
    top: 21px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--rv-bg);
    box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.35);
  }
  .ring::after {
    /* the wire loop */
    content: "";
    position: absolute;
    left: 2px;
    top: 0;
    width: 8px;
    height: 27px;
    border-radius: 6px;
    border: 2.5px solid var(--rv-text-2);
    border-bottom-color: transparent;
    opacity: 0.85;
  }
  .hero-kicker {
    font-weight: 500;
    font-size: 15px;
    opacity: 0.75;
    margin-bottom: 8px;
  }
  .hero-big {
    font-family: var(--rv-display);
    font-weight: 700;
    font-size: clamp(48px, 14vw, var(--alto, 76px));
    line-height: 0.95;
    letter-spacing: 0;
    display: flex;
    align-items: baseline;
    gap: 10px;
    flex-wrap: wrap;
    font-variant-numeric: tabular-nums;
  }
  .hero-big small {
    font-size: 25px;
    letter-spacing: 0;
    font-weight: 600;
  }
  .hero-sub {
    margin-top: 12px;
    font-size: 14px;
    font-weight: 500;
    opacity: 0.78;
  }
  .stamp {
    position: absolute;
    right: 20px;
    top: 40px;
    transform: rotate(9deg);
    border: 3.5px solid currentColor;
    border-radius: 10px;
    padding: 4px 10px 3px;
    font-family: var(--rv-display);
    font-weight: 700;
    font-size: 22px;
    letter-spacing: 1.5px;
    opacity: 0.32;
    color: var(--rv-on-accent);
    animation: rv-stamp 0.45s cubic-bezier(0.2, 1.6, 0.4, 1) both;
  }
  @keyframes rv-stamp {
    from {
      transform: rotate(9deg) scale(1.6);
      opacity: 0;
    }
  }

  /* ---------- cards / panels ---------- */
  /* 2.113.1 (o dono: "Apagar é vermelho"): o Limpar dos concluídos apaga, então é vermelho */
  .text-btn.perigo {
    color: var(--rv-late);
  }
  .text-btn {
    color: var(--rv-accent-ink);
    font-weight: 600;
    font-size: 14px;
    padding: 8px 4px;
  }
  .panel {
    background: var(--rv-surface);
    border: 1px solid var(--rv-line);
    border-radius: var(--rv-r-card);
    padding: 6px 18px;
    margin-bottom: 18px;
  }
  .panel > .overline {
    padding: 16px 0 6px;
  }
  /* the heading of a group of lists: on the phone, the small overline; the icon and count are for the computer */
  .grp-head {
    display: flex;
    align-items: center;
    padding: 16px 0 6px;
  }
  .grp-head.desk-only,
  .grp-head .sec-ic,
  .grp-head small {
    display: none;
  }
  .grp-head h2 {
    margin: 0;
  }
  .grp-head + .list-card {
    border-top: 0;
  }
  /* 2.115.0: o título do grupo de Minhas listas fecha e abre (o Abrir tudo e o Fechar tudo ao lado da busca), com a seta */
  button.grp-head {
    width: 100%;
    margin: 0;
    background: none;
    border: 0;
    text-align: left;
    color: inherit;
    font: inherit;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  button.grp-head::after {
    content: "";
    flex: none;
    width: 18px;
    height: 18px;
    margin-left: auto;
    background: var(--rv-muted);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    transition: transform 0.2s;
  }
  button.grp-head[aria-expanded="false"]::after {
    transform: rotate(-90deg);
  }
  .panel.grp.fechada > .grp-head {
    padding-bottom: 0;
    border-bottom: 0;
  }
  /* a busca de Minhas listas com o Abrir tudo e o Fechar tudo à direita (o busca.js põe o resto da .busca-linha) */
  .busca-linha.home-linha {
    margin: 0 0 16px;
  }
  .busca-linha.home-linha > .home-search {
    flex: 1;
    min-width: 0;
    margin: 0;
  }
  /* 2.136.0: o Abrir tudo e o Fechar tudo à direita de toda busca (o Agora, o Buscar) */
  .page .busca-linha > .search-box {
    flex: 1;
    min-width: 0;
    margin: 0;
  }
  .page .home-top > .agora-linha,
  .page .home-top > .home-search {
    margin: 0 0 18px;
  }
  /* computer only: the actions at the top right and the numbers beside the notebook */
  .top-acts,
  .facts,
  .home-top > .panel.home-resumo {
    display: none;
  }
  /* Mais: section headings like the InventarIA (icon in a soft square + big title) */
  .mais-head {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 0 10px;
  }
  .mais-head h2 {
    margin: 0;
    font-family: var(--rv-display);
    font-size: 23px;
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: 0.005em;
    color: var(--rv-text);
  }
  .mais-ic {
    display: grid;
    place-items: center;
    flex: none;
    width: 38px;
    height: 38px;
    border-radius: 11px;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .mais-ic.late {
    background: var(--rv-late-soft);
    color: var(--rv-late);
  }
  /* Casa ou Bens (2.62.0): before the rooms of an item, two halves of the same size */
  /* 2.109.0 (o dono: "padronizar os botões, veja o quem faz e veja o fotos, o certo é o quem faz"): o Onde e as Fotos com os
     botões do Quem faz, do mesmo tamanho, na largura da linha */
  .chip-row.where,
  .chip-row.photo-acts {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr)); /* 2.79.0: Nenhum, Casa, Bens */
    gap: 8px;
  }
  .chip-row.photo-acts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .chip-row.where .pick,
  .chip-row.photo-acts .pick {
    justify-content: center;
    min-width: 0;
  }
  /* 2.102.0 (o dono: "se um item ao clicar nele abre outra tela, tem aquela linha", como no Android): numa linha que abre
     outra tela e também tem a chave, a linha fina em pé entre o que abre e a chave */
  .nova-fim {
    margin-top: 12px;
  }
  .nova-fim .btn {
    flex: 1;
  }
  .abre-sep {
    flex: none;
    align-self: center;
    width: 1px;
    height: 32px;
    margin: 0 4px 0 2px;
    background: var(--rv-line);
  }
  .chip-row.where.two {
    grid-template-columns: repeat(2, minmax(0, 1fr)); /* 2.102.0: só o Usar bens: Nenhum, Bens */
  }
  .chip-row.where button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-width: 0;
    padding-left: 4px;
    padding-right: 4px;
  }
  /* a site named in a text opens it (2.79.0) */
  a.site {
    color: var(--accent);
    font-weight: 600;
  }
  .chip-row.where .i {
    width: 18px;
    height: 18px;
  }
  /* Agora › Ordem dos cartões (2.60.0): the line at the end of Agora and the list in the sheet, like the CronologIA */
  .now-order {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    min-height: 50px; /* o PADROES.md: uma altura só */
    padding: 10px 4px 14px;
    color: var(--rv-muted);
    font-weight: 600;
    font-size: 14px;
  }
  .now-order .i {
    width: 18px;
    height: 18px;
  }
  .now-cards {
    list-style: none;
    margin: 0;
    padding: 0; /* 2.177.0 (RE-T33): os cartões na linha da busca e do Resumo (ficavam 2 px para dentro) */
  }
  .now-cards .row {
    gap: 12px;
    padding: 6px 0;
  }
  .now-cards .row:first-child {
    border-top: 0;
  }
  .now-cards .row.off .label {
    color: var(--rv-muted);
  }
  .now-cards .icon-btn:disabled {
    opacity: 0.3;
  }
  /* 2.165.7 (o dono: "botão voltar a ordem de sempre do resolvia nos gráficos deixa no mesmo padrão dos outros apps"): a
     linha na cor do app, no centro, como o .now-reset do CronologIA e do MemorIA */
  .now-reset {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    padding: 14px 4px 6px;
    color: var(--rv-accent-ink);
    font-weight: 600;
    font-size: 14px;
  }
  .now-reset .i {
    width: 18px;
    height: 18px;
  }
  /* 2.165.3: na ordem de sempre, o Voltar à ordem de sempre fica apagado e sem toque */
  .now-reset:disabled {
    opacity: 0.45;
    pointer-events: none;
  }
  .mais-ic .i {
    width: 21px;
    height: 21px;
    stroke-width: 1.9;
  }
  /* every card with a heading folds: a tap on the heading, the arrow at the end (kept on the device) */
  .panel.dobra > .mais-head {
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
  }
  .panel.dobra > .mais-head::after {
    content: "";
    flex: none;
    width: 20px;
    height: 20px;
    margin-left: auto;
    background: var(--rv-muted);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 20px no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 20px no-repeat;
    transition: transform 0.2s;
  }
  .panel.dobra > .mais-head:has(> .mh-count)::after {
    margin-left: 0;
  }
  .panel.dobra.fechada > .mais-head::after {
    transform: rotate(-90deg);
  }
  .panel.dobra.fechada > :not(.mais-head) {
    display: none !important;
  }
  .panel.dobra.fechada > .mais-head {
    padding-bottom: 16px;
  }
  /* 2.170.0 (o dono, com os prints da CronologIA: "Cards fora do tamanho padrão, revisar todos os apps, os cards devem ter
     uma altura padrão em TODOS os APPS"): fechado, todo cartão com título tem a mesma altura nos 8 apps, 78 px por dentro,
     com o título no meio; antes, 74 px */
  .panel.dobra.fechada {
    padding-top: 0 !important;
    padding-bottom: 0 !important;
  }
  .panel.dobra.fechada > .mais-head {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    min-height: 78px;
    margin-top: 0 !important;
    margin-bottom: 0 !important;
    padding-top: 8px !important;
    padding-bottom: 8px !important;
  }
  /* 2.67.0: the fields of choices of a window fold with a tap on the title (the arrow at the end); closed, only the
     chosen chips (or the chosen equipment) show */
  .sheet .field.dobravel > .flabel {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
  }
  .sheet .field.dobravel > .flabel::after {
    content: "";
    flex: none;
    width: 18px;
    height: 18px;
    margin-left: auto;
    background: var(--rv-muted);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    transition: transform 0.2s;
  }
  .sheet .field.dobravel.shut > .flabel::after {
    transform: rotate(-90deg);
  }
  .sheet .field.dobravel.shut > :not(.flabel) {
    display: none !important;
  }
  /* 2.148.0 (padrão do GerencIA): linha fina separando campos fixos (como Tarefa/Nome) dos campos dobráveis */
  .sheet .field:not(.dobravel):has(+ .field.dobravel) {
    border-bottom: 1px solid var(--rv-line);
    padding-bottom: 18px;
  }
  .sheet .field.dobravel + .field:not(.dobravel) {
    border-top: 1px solid var(--rv-line);
    padding-top: 18px;
  }
  /* 2.92.0: closed, what is chosen or written comes after the title, in one line (campovalor.js: data-val) */
  .sheet .field.dobravel > .flabel::after {
    order: 2;
  }
  .sheet .field.dobravel.shut > .flabel[data-val]::before {
    content: "· " attr(data-val);
    order: 1;
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--rv-muted);
    font-weight: 500;
  }
  .sheet .field.dobravel > .flabel:focus-visible {
    outline: 2px solid var(--rv-accent);
    outline-offset: 2px;
    border-radius: 8px;
  }
  .panel.dobra > .mais-head:focus-visible {
    outline: 2px solid var(--rv-accent);
    outline-offset: 2px;
    border-radius: 10px;
  }
  .mais-head .mh-count {
    margin-left: auto;
    font-size: 14px;
    color: var(--rv-muted);
    font-variant-numeric: tabular-nums;
  }
  .mais-head + .item,
  .mais-head + .list-card {
    border-top: 0;
  }
  .mais-head + .panel-lead {
    margin-top: 0;
  }
  /* Mais: the menu (Listas, Configurações), like the InventarIA */
  .more-menu ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .more-row {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    min-height: 76px;
    padding: 12px 0;
    border-top: 1px solid var(--rv-line);
    text-align: left;
  }
  .more-menu li:first-child .more-row {
    border-top: 0;
  }
  .more-row .mb {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 2px;
  }
  .more-row b {
    font-size: 17px;
    font-weight: 600;
    line-height: 1.25;
  }
  .more-row .mb span {
    color: var(--rv-muted);
    font-size: 14px;
    line-height: 1.35;
  }
  .more-row .chev {
    width: 20px;
    height: 20px;
    color: var(--rv-muted);
  }
  /* a screen of Mais: "‹ Mais" above the title, back to the menu */
  .uplink {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: 40px;
    margin: 12px 0 0 -6px;
    padding: 6px 10px 6px 4px;
    border-radius: 10px;
    color: var(--rv-text-2);
    font-weight: 500;
  }
  .uplink .i {
    width: 18px;
    height: 18px;
  }
  .uplink:active {
    background: var(--rv-surface-2);
  }
  /* Mais › Listas: the line about tapping goes above the lists */
  .lists-panel > .panel-lead:first-child {
    margin: 14px 0 4px;
  }
  .sec-actions {
    padding-bottom: 16px;
  }
  .panel > .panel-lead:last-child {
    margin-bottom: 18px;
  }
  .list-card {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 13px;
    padding: 14px 0;
    text-align: left;
    border-top: 1px solid var(--rv-line);
  }
  .panel > .overline + .list-card,
  .panel > .list-card:first-child {
    border-top: 0;
  }
  /* 2.175.0 (RE-T25): a lista que não responde, apagada só no ícone; o texto continua legível */
  .list-card.off .tile {
    opacity: 0.5;
  }
  .list-card.off .lc-title,
  .list-card.off .lc-num {
    color: var(--rv-muted);
  }
  .tile {
    width: 42px;
    height: 42px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    background: var(--cs);
    color: var(--ci);
    flex: none;
  }
  .tile .i {
    width: 21px;
    height: 21px;
  }
  .lc-main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .lc-title {
    font-size: 16px;
    font-weight: 600;
    line-height: 1.25;
    overflow-wrap: anywhere;
  }
  .lc-meta {
    font-size: 14px;
    color: var(--rv-muted);
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .bar {
    height: 5px;
    border-radius: 3px;
    background: var(--rv-surface-2);
    overflow: hidden;
    margin-top: 4px;
  }
  .bar > i {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--c, var(--rv-accent));
    transition: width 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  .lc-num {
    font-family: var(--rv-display);
    font-weight: 600;
    font-size: 19px;
    line-height: 1;
    min-width: 26px;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  .lc-num.zero {
    color: var(--ci);
  }
  .lc-num .i {
    width: 20px;
    height: 20px;
    margin-left: auto;
  }

  .tag {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    border: 1px solid var(--rv-line-strong);
    border-radius: 8px;
    padding: 2px 8px;
    font-size: 12px;
    font-weight: 600;
    color: var(--rv-text-2);
    white-space: nowrap;
  }
  .tag .i {
    width: 13px;
    height: 13px;
  }
  /* 2.93.0 (o dono: "os botões das infos em tamanho fixo, 2 por linha, e com ... se cortar"): na linha de um item, as
     etiquetas numa grade de duas colunas iguais; a que não cabe corta no fim, com reticências */
  .item .it-body > .chips {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    max-width: 440px;
  }
  .item .it-body > .chips > .tag {
    display: block;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .item .it-body > .chips > .tag > .i {
    display: inline-block;
    margin-right: 5px;
    vertical-align: -2px;
  }
  .tag.late {
    border-color: transparent;
    background: var(--rv-late-soft);
    color: var(--rv-late-ink, var(--rv-late));
  }
  .tag.today {
    border-color: transparent;
    background: var(--rv-today-soft);
    color: var(--rv-today);
  }
  .tag.pts {
    border-color: transparent;
    background: color-mix(in srgb, #e0a100 18%, transparent);
    color: #7d5600;
    font-variant-numeric: tabular-nums;
  }
  :host([dark]) .tag.pts {
    color: #f2c14e;
  }
  /* 2.125.1 (o dono: "se eu coloco os pontos, deve mostrar do lado +5 +150… igual o cronologia e o correria mostram"): na
     linha da tarefa, à direita do nome e antes da alça, o +N dourado da CronologIA; nunca encolhe (o nome quebra a linha) */
  .item > .pts {
    flex: none;
    min-width: 46px;
    padding: 1px 8px;
    border-radius: 10px;
    text-align: center;
    font-family: var(--rv-display);
    font-weight: 700;
    font-size: 15px;
    line-height: 20px;
    background: color-mix(in srgb, #e0a100 18%, transparent);
    color: #7d5600;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  :host([dark]) .item > .pts {
    color: #f2c14e;
  }
  /* 2.183.0: Agora › Atrasados › Adiar: pequeno, na linha do item, com 44 px de toque (como a alça) */
  .item > .adiar {
    position: relative;
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 36px;
    margin: -6px 0;
    padding: 0 10px;
    border: 1.5px solid var(--rv-line-strong);
    border-radius: 12px;
    color: var(--rv-text-2);
    font-size: 14px;
    font-weight: 500;
  }
  .item > .adiar::after {
    content: "";
    position: absolute;
    inset: -5.5px;
  }
  .item > .adiar .i {
    width: 17px;
    height: 17px;
  }
  /* no celular estreito, só o ícone: o lugar é da lista e do prazo do item */
  @media (max-width: 374px) {
    .item > .adiar {
      padding: 0 8px;
    }
    .item > .adiar span {
      display: none;
    }
  }
  /* 2.175.0 (RE-T25: 4,5:1 em todo texto): o concluído e o que não dá para marcar no Selecionar, os pontos no cinza do app,
     sem a transparência que apagava o número */
  .item.done > .pts,
  .item.selecting.locked > .pts {
    background: var(--rv-surface-2);
    color: var(--rv-muted);
  }
  /* 2.167.0 (a skill padroes-tela, «Proibido» 4: o vão vem da classe, não do style="…px"): o Ninguém do placar embaixo
     da grade de pessoas, na largura toda, 18 px abaixo (o vão antes do botão de baixo) */
  .who-grid + .btn {
    width: 100%;
    margin-top: 18px;
  }
  /* o campo logo depois do estado da IA (Falar e IA): 14 px abaixo do estado, 18 px entre um campo e outro */
  .ai-state + .field {
    margin: 14px 0 0;
  }
  .ai-state + .field + .field {
    margin: 18px 0 0;
  }
  /* o X que limpa o Procurar, 40 px */
  .search-box > .icon-btn {
    width: 40px;
    height: 40px;
  }
  .who-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 10px;
  }
  .who-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 16px 10px;
    border-radius: var(--rv-r-ctl);
    background: var(--rv-surface-2);
    font-size: 16px;
  }
  .who-btn:active {
    transform: scale(0.97);
  }
  /* 2.169.0: a pessoa com a cor da CronologIA */
  .who-btn[style*="--cs"] .who-av {
    background: var(--cs);
    color: var(--ci);
  }
  .who-av {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
    font-family: var(--rv-display, inherit);
    font-weight: 700;
    font-size: 22px;
  }
  .tag.info {
    border-color: transparent;
    background: var(--rv-surface-2);
    color: var(--rv-muted);
  }
  .tag.rep {
    border-color: transparent;
    background: var(--rv-surface-2);
    color: var(--rv-text-2);
  }
  .item.done .tag.rep {
    background: var(--cs, var(--rv-accent-soft));
    color: var(--ci, var(--rv-accent-ink));
  }
  .field-hint {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-size: 13px;
    line-height: 1.45;
    color: var(--rv-muted);
    margin-top: 2px;
  }
  .field-hint .i {
    width: 17px;
    height: 17px;
    margin-top: 1px;
    color: var(--rv-accent-ink);
  }
  .offline {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 9px 16px;
    font-size: 15px;
    font-weight: 500;
    background: var(--rv-late-soft);
    color: var(--rv-late-ink);
  }
  .offline .i {
    width: 17px;
    height: 17px;
  }
  .tag.room {
    background: color-mix(in srgb, var(--rv-muted) 14%, transparent);
    color: var(--rv-text-2);
  }
  /* Serviço externo: someone from outside does it; its own color, so it stands out from the room and the items */
  .tag.ext {
    background: var(--rv-ext-soft);
    color: var(--rv-ext);
    border-color: color-mix(in srgb, var(--rv-ext) 35%, transparent);
  }
  .chip-row.ext-row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr)); /* 2.175.0 (RE-T19): em 320 px, o «Serviço externo» saía da margem */
  }
  .chip-row.ext-row .pick {
    justify-content: center;
  }
  .ext-who {
    width: 100%;
    margin-top: 10px;
  }
  .tag.list {
    border-color: transparent;
    background: var(--cs);
    color: var(--ci);
  }
  /* 2.169.0 (o dono: "colocar tipo em lugares assim a cor do comodo, igual a lista ao lado"): o cômodo com a cor do
     InventarIA, como a lista */
  .tag.room.cor {
    border-color: transparent;
    background: var(--cs);
    color: var(--ci);
  }

  /* ---------- list detail ---------- */
  /* 2.177.0 (o nome principal sai inteiro): no celular estreito, quando uma palavra do nome não cabe ao lado da seta e do
     ícone, o nome vai para a linha de baixo, na largura toda; ela não parte no meio */
  .detail-head {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 6px;
    margin: -6px -8px 6px 0;
  }
  .detail-head > .icon-btn:first-child {
    margin-left: -12px;
  }
  .detail-head .dh-text {
    flex: 1;
    flex-basis: min-content;
    min-width: 0;
    max-width: 100%;
    padding-top: 6px;
  }
  .detail-head h1 {
    font-size: 34px;
    overflow-wrap: break-word;
    font-weight: 700;
    line-height: 1;
  }
  .detail-head .overline {
    margin-bottom: 6px;
  }
  .progress {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 8px 2px 16px;
    font-size: 14px;
    color: var(--rv-muted);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
  .progress .bar {
    flex: 1;
    margin: 0;
    height: 6px;
  }

  .quick {
    position: sticky;
    top: 0;
    z-index: 3;
    margin: 0 -18px 14px;
    padding: 6px 18px 10px;
    background: linear-gradient(var(--rv-bg) 78%, transparent);
  }
  .quick form {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--rv-surface);
    border: 1.5px solid var(--rv-line-strong);
    border-radius: var(--rv-r-ctl);
    padding: 6px 6px 6px 16px;
    transition: border-color 0.15s;
  }
  .quick form:focus-within {
    border-color: var(--rv-accent);
  }
  .quick input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: none;
    font-size: 16px;
    padding: 10px 0;
  }
  .quick input::placeholder {
    color: var(--rv-muted);
    opacity: 1;
  }
  .add-btn {
    width: 42px;
    height: 42px;
    border-radius: var(--rv-r-ctl);
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    display: grid;
    place-items: center;
    flex: none;
    transition: transform 0.12s;
  }
  .add-btn:active {
    transform: scale(0.92);
  }

  .panel.items {
    padding-top: 2px;
    padding-bottom: 2px;
  }
  /* ---------- Sugestões ---------- */
  .it-why {
    display: flex;
    gap: 6px;
    align-items: flex-start;
    margin-top: 4px;
    font-size: 13.5px;
    line-height: 1.35;
    color: var(--rv-text);
  }
  .it-why .i {
    width: 15px;
    height: 15px;
    flex: none;
    margin-top: 1px;
    color: var(--rv-accent-ink);
  }
  .suggest-ai,
  .panel.start {
    padding-bottom: 14px;
  }
  /* 2.138.2 (o dono: "a borda de baixo… menor que a borda de cima"; "coloca como padrão isso e revisa todos os apps"): fechado,
     o mesmo respiro em cima e embaixo do título */
  .panel.start.dobra.fechada {
    padding-bottom: 2px;
  }
  /* Comece por aqui chosen by the AI: who chose it and when */
  .start-by {
    display: flex;
    gap: 8px;
    align-items: flex-start;
    margin: -2px 0 6px;
    font-size: 13.5px;
    line-height: 1.45;
    color: var(--rv-text-2);
  }
  .start-by .i {
    width: 16px;
    height: 16px;
    flex: none;
    margin-top: 2px;
    color: var(--rv-accent-ink);
  }
  /* the same size, side by side when they fit, one under the other on the phone */
  .ai-actions.start-acts {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 13em), 1fr));
    gap: 8px;
  }
  .start-acts .btn {
    width: 100%;
  }
  .ai-note {
    font-size: 13px;
    color: var(--rv-muted);
    margin: 10px 0 0;
    line-height: 1.4;
  }
  .ai-note.err {
    color: var(--rv-late);
  }
  .ai-actions {
    display: flex;
    padding-top: 12px;
  }
  /* 2.175.0: embaixo do quadro recuado (o Verificar de novo da IA), o vão dos outros apps (o do quadro já conta) */
  .sub-op + .ai-actions {
    padding-top: 0;
  }
  .ai-actions .btn {
    flex: 1;
  }
  .ai-spin {
    animation: rv-spin 0.9s linear infinite;
  }
  .suggest-foot {
    display: flex;
    gap: 8px;
    margin: -4px 6px 16px;
    font-size: 13px;
    line-height: 1.45;
    color: var(--rv-muted);
  }
  .suggest-foot .i {
    width: 15px;
    height: 15px;
    flex: none;
    margin-top: 1px;
  }
  .item {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: flex-end;
    gap: 4px 12px;
    padding: 13px 0;
    border-top: 1px solid var(--rv-line);
  }
  .items > .item:first-child,
  .panel > .overline + .item {
    border-top: 0;
  }
  .items > .item:not(.dragging):nth-child(n + 13) {
    content-visibility: auto;
    contain-intrinsic-size: auto none auto 64px;
  }
  .item.dragging {
    z-index: 2;
    background: var(--rv-surface);
    border-radius: 14px;
    box-shadow: var(--rv-shadow), 0 0 0 10px var(--rv-surface);
    border-top-color: transparent;
    transition: none !important;
  }
  .item.shifting {
    transition: transform 0.18s ease;
  }
  .check {
    width: 24px;
    height: 24px;
    margin-top: -1px;
    border-radius: 9px;
    border: 2.2px solid var(--rv-line-strong);
    display: grid;
    place-items: center;
    flex: none;
    color: transparent;
    position: relative;
    transition: background 0.18s, border-color 0.18s, transform 0.12s;
  }
  .check::after {
    /* bigger touch target: 44 px (the inset counts from inside the border) */
    content: "";
    position: absolute;
    inset: -12.2px;
  }
  .check .i {
    width: 16px;
    height: 16px;
    stroke-width: 3.2;
  }
  .check:active {
    transform: scale(0.88);
  }
  .check.on {
    background: var(--c, var(--rv-accent));
    border-color: var(--c, var(--rv-accent));
    color: var(--rv-on-accent);
    animation: rv-pop 0.32s cubic-bezier(0.2, 1.8, 0.4, 1);
  }
  @keyframes rv-pop {
    40% {
      transform: scale(1.18);
    }
  }
  /* Selecionar (a marca e a barra: busca.js): a linha marcada tem o fundo suave, de cantos redondos, 10 px além do texto;
     nas duas colunas do computador, ele para antes da linha em pé (--sel-e e --sel-d) */
  .item.selecting {
    isolation: isolate;
    cursor: pointer;
    -webkit-user-select: none;
    user-select: none;
  }
  .item.selecting > .sel-mark {
    margin: -2px 0;
  }
  .item.selecting.picked {
    border-top-color: transparent;
  }
  .item.selecting.picked::before {
    content: "";
    position: absolute;
    z-index: -1;
    inset: 0 var(--sel-d, -10px) 0 var(--sel-e, -10px);
    border-radius: 14px;
    background: var(--rv-accent-soft);
  }
  @media (max-width: 999px) {
    .item.selecting.picked + .item {
      border-top-color: transparent;
    }
  }
  /* o cadeado de quem não entra na seleção (a lista não deixa mudar) */
  .item.selecting.locked > .sel-mark {
    border-color: transparent;
    color: var(--rv-muted);
  }
  /* Buscar: how many, and Selecionar (2.51.0); selecting: X, how many, Todos/Nenhum */
  /* 2.97.0 (PADROES.md): a contagem à esquerda, em 15 px, cinza; o Selecionar à direita, na cor do app */
  .res-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin: 4px 2px 12px;
    min-height: 40px;
  }
  .res-head .page-sub {
    margin: 0;
    font-size: 15px;
  }
  .res-head .text-btn {
    font-size: 15px;
    font-weight: 600;
  }
  .res-head .text-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
  }
  .res-head .text-btn .i {
    width: 18px;
    height: 18px;
  }
  .res-head.sel-head {
    justify-content: flex-start;
  }
  .res-head .res-n {
    flex: 1;
    min-width: 0;
    font-size: 15px; /* 2.175.0 (RE-T27): a medida de toda contagem */
  }
  .item.selecting.locked {
    cursor: default;
  }
  .item.selecting.locked .it-text {
    color: var(--rv-muted);
  }
  .chip-row.ext-row.bulk-ext .keep {
    grid-column: 1 / -1;
  }
  .chip-row.ext-row.bulk-ext.sc-linha .keep {
    grid-column: auto; /* 2.175.0 (RE-T21): no computador, os três numa linha só (o semcorte.js), sem sobrar um vão */
  }
  /* 2.177.0 (o nome principal sai inteiro): quando uma palavra do nome não cabe ao lado dos pontos e da alça (no celular
     estreito), são eles que descem, à direita; ela não parte no meio. Só o nome conta: a nota e as etiquetas, não */
  .it-body {
    flex: 1;
    flex-basis: min-content;
    min-width: 0;
    max-width: calc(100% - 36px);
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .item.selecting > .it-body {
    max-width: calc(100% - 38px);
  }
  .it-body > :not(.it-text) {
    contain: inline-size;
  }
  .it-text {
    font-size: 16px;
    font-weight: 500;
    line-height: 1.4;
    overflow-wrap: break-word;
    transition: color 0.2s;
  }
  .item.done .it-text {
    color: var(--rv-muted);
    text-decoration: line-through;
    text-decoration-thickness: 1.5px;
  }
  .it-desc {
    font-size: 14px;
    color: var(--rv-muted);
    line-height: 1.45;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    overflow-wrap: anywhere;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .lnk {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 100%;
    vertical-align: bottom;
    color: var(--ci, var(--rv-accent-ink));
    font-weight: 600;
    text-decoration: none;
    background: var(--cs, var(--rv-accent-soft));
    border-radius: 8px;
    padding: 1px 8px 1px 6px;
    margin: 1px 0;
  }
  /* 2.177.0 (RE-T33): no nome, o link não aumenta a linha (o círculo ficava acima do nome) */
  .it-text .lnk {
    margin: -1px 0;
  }
  .lnk span {
    min-width: 0;
    overflow-wrap: break-word;
  }
  .it-desc .lnk span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .lnk .i {
    width: 14px;
    height: 14px;
  }
  .item.done .lnk {
    color: var(--rv-muted);
    background: var(--rv-surface-2);
  }
  mark {
    background: var(--rv-accent-soft);
    color: inherit;
    border-radius: 4px;
    padding: 0 1px;
  }
  .grip {
    position: relative;
    width: 36px;
    height: 36px;
    margin: -5px -8px -5px 0;
    display: grid;
    place-items: center;
    color: var(--rv-faint);
    touch-action: none;
    cursor: grab;
    flex: none;
  }
  /* 2.177.0 (RE-T26): 44 px de toque, como o .check */
  .grip::after,
  .icon-btn.mini::after {
    content: "";
    position: absolute;
    inset: -4px;
  }
  /* 2.117.0: a Ordem dos cartões também pela alça (o mesmo .grip dos itens) */
  .nc-row.dragging {
    position: relative;
    z-index: 5;
    background: var(--rv-surface);
    border-radius: 12px;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.18);
  }
  .nc-row.shifting {
    transition: transform 0.16s ease;
  }
  .grip:active {
    cursor: grabbing;
  }

  /* 2.175.0 (RE-T22): o Limpar, no fim do cartão dos Concluídos aberto */
  .panel.items > .limpar {
    display: flex;
    width: 100%;
    margin: 12px 0 18px;
  }

  .empty {
    text-align: center;
    padding: 34px 20px 30px;
    color: var(--rv-muted);
  }
  /* 2.175.0 (RE-T04): a casa sem nenhuma lista: o botão logo embaixo do texto, no mesmo cartão */
  .sem-lista .empty:not(:last-child) {
    padding-bottom: 18px;
  }
  .sem-lista .btn-row {
    margin: 0;
  }
  .empty .big-stamp {
    display: inline-block;
    transform: rotate(-6deg);
    border: 4px solid var(--rv-accent-ink);
    color: var(--rv-accent-ink);
    border-radius: 12px;
    padding: 6px 16px 4px;
    font-family: var(--rv-display);
    font-weight: 700;
    font-size: 22px; /* a do carimbo do Agora (.stamp) */
    letter-spacing: 2px;
    margin-bottom: 16px;
    animation: rv-stamp2 0.5s cubic-bezier(0.2, 1.6, 0.4, 1) both;
  }
  @keyframes rv-stamp2 {
    from {
      transform: rotate(-6deg) scale(1.7);
      opacity: 0;
    }
  }
  .empty .em-icon {
    width: 50px;
    height: 50px;
    border-radius: 18px;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
    display: grid;
    place-items: center;
    margin: 0 auto 14px;
  }
  .empty h3 {
    color: var(--rv-text);
    font-family: var(--rv-display);
    font-size: 22px;
    font-weight: 600;
    margin: 0 0 6px;
    line-height: 1.1;
  }
  .empty p {
    margin: 0 auto;
    max-width: 340px;
    line-height: 1.5;
    font-size: 16px;
  }

  .skeleton {
    height: 18px;
    border-radius: 6px;
    margin: 20px 0;
    background: linear-gradient(90deg, var(--rv-skeleton), var(--rv-surface-2), var(--rv-skeleton));
    background-size: 200% 100%;
    animation: rv-shimmer 1.2s linear infinite;
  }
  @keyframes rv-shimmer {
    to {
      background-position: -200% 0;
    }
  }

  /* ---------- search ---------- */
  /* 2.123.0 (o PADROES.md, «Toda busca igual»; o dono: "o buscar deve ser aquele com fundo mais cinza, isso vale para todos
     os apps"): a busca do Buscar e a de Minhas listas com o visual do Procurar das Configurações (o .busca-rapida do
     busca.js): o fundo cinza, a borda fina, os cantos de 12 px, 50 px e a lupa dentro, à esquerda */
  .search-box {
    display: flex;
    align-items: center;
    gap: 10px;
    box-sizing: border-box;
    min-height: 50px;
    background: var(--rv-surface-2);
    border: 1px solid var(--rv-line-strong);
    border-radius: 12px;
    padding: 0 4px 0 14px;
    margin-bottom: 14px;
    color: var(--rv-muted);
  }
  .search-box > .i {
    width: 18px;
    height: 18px;
    flex: none;
  }
  .search-box:focus-within {
    border-color: var(--rv-accent);
  }
  .search-box input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: none;
    font-size: 16px;
    padding: 12px 0;
    color: var(--rv-text);
  }
  /* O X no fim de toda busca (o dono: "Cadê o x no final das buscas… quando eu começo a digitar?"; o PADROES.md): o do próprio
     campo, à vista com algo escrito, também com o teclado fechado; onde o app desenha o X dele, o do campo fica escondido */
  input[type="search"]::-webkit-search-decoration { -webkit-appearance: none; appearance: none; }
  input[type="search"]::-webkit-search-cancel-button { -webkit-appearance: none; appearance: none; flex: none; width: 36px; height: 36px; margin: -8px -10px -8px 4px; opacity: 1; pointer-events: auto; cursor: pointer; background: var(--rv-muted); -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M18 6 6 18M6 6l12 12'/%3E%3C/svg%3E") center / 18px 18px no-repeat; mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M18 6 6 18M6 6l12 12'/%3E%3C/svg%3E") center / 18px 18px no-repeat; }
  .search-box input::-webkit-search-cancel-button {
    display: none;
  }
  /* the box of the home (like the InventarIA): typing opens Buscar */
  .home-search {
    margin: 0 0 16px;
  }
  kbd {
    flex: none;
    font-size: 12px;
    font-weight: 500;
    line-height: 1;
    color: var(--rv-muted);
    border: 1px solid var(--rv-line-strong);
    border-bottom-width: 2px;
    border-radius: 5px;
    padding: 3px 6px;
    background: var(--rv-surface);
  }
  .home-search kbd {
    margin-right: 10px;
  }
  .side-link kbd {
    margin-left: auto;
  }
  @media (pointer: coarse) {
    kbd {
      display: none;
    }
  }
  /* Buscar › Incluir: buttons of the same width, two by row */
  /* 2.97.0 (PADROES.md, "O alto das listas"): o Filtros e o Agrupar por, uma linha cada, iguais nos apps: o ícone na cor do
     app, 15 px, peso 500, na cor do texto; um embaixo do outro, sem vão; o conteúdo aberto logo abaixo */
  .filters-label {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-height: 40px;
    padding: 0 2px;
    background: none;
    border: 0;
    text-align: left;
    font-size: 15px;
    font-weight: 500;
    color: var(--rv-text);
    margin: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  /* 2.117.0 (PADROES.md, «O alto das listas»; o dono: "colocar os filtros e o agrupar por dentro de algum card para ficar
     com as bordas padrões dos apps"): o Filtros e o Agrupar por num cartão só, o .panel, com o que abrem dentro dele */
  .panel.alto-lista > .incluir > :last-child {
    margin-bottom: 0; /* 2.174.0: o último bloco aberto sem o vão dele: embaixo sobrava o triplo do respiro de cima */
  }
  /* 2.117.0: o Procurar das listas da barra lateral (o dono: "um botão procurar aqui igual no correria") */
  /* 2.123.0 («Toda busca igual»): o fundo cinza, a borda e os cantos do Procurar das Configurações */
  .side-busca {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 4px 8px;
    padding: 0 10px;
    min-height: 40px;
    border: 1px solid var(--rv-line-strong);
    border-radius: 12px;
    background: var(--rv-surface-2);
    color: var(--rv-muted);
  }
  .side-busca:focus-within {
    border-color: var(--rv-accent);
  }
  .side-busca .i {
    width: 18px;
    height: 18px;
    flex: none;
  }
  .side-busca input {
    flex: 1;
    min-width: 0;
    border: 0;
    background: none;
    font: inherit;
    font-size: 14px;
    color: var(--rv-text);
    outline: none;
  }
  .side-vazio {
    margin: 0;
    padding: 6px 10px;
    color: var(--rv-muted);
    font-size: 14px;
  }
  .filters-label > .lbl-ic {
    flex: none;
    width: 18px;
    height: 18px;
    color: var(--rv-accent-ink);
  }
  .incluir:not(.shut) {
    margin: 4px 0 8px;
  }
  /* 2.67.0: Incluir folds with a tap (the arrow at the end); closed, only the ones on; open again on each visit */
  .filters-label::after {
    content: "";
    flex: none;
    width: 18px;
    height: 18px;
    margin-left: auto;
    background: var(--rv-muted);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    transition: transform 0.2s;
  }
  .filters-label[aria-expanded="false"]::after {
    transform: rotate(-90deg);
  }
  .filters.shut,
  .incluir.shut {
    display: none;
  }
  /* 2.94.0: o Agrupar por fechado mostra o escolhido ao lado do título */
  /* 2.97.1 (o dono: "ali dos filtros não criar segunda linha, colocar ... no final se não couber") */
  .filters-label .filters-val {
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    color: var(--rv-muted);
    font-weight: 500;
  }
  /* 2.68.0: Incluir › De quem é, a person's lists (with the ones of everyone) */
  .filters-sub {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: -6px 0 8px;
    font-size: 13px;
    font-weight: 500;
    color: var(--rv-text-2);
  }
  .filters {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin: 0 0 18px;
  }
  .filters .pick {
    justify-content: center;
    min-width: 0;
    min-height: 42px;
    padding-left: 10px; /* 2.177.0: o respiro das escolhas das janelas; com 13, em 360 px o «Equipamentos» perdia o fim */
    padding-right: 10px;
    white-space: normal;
    text-align: center;
    line-height: 1.2;
  }
  /* 2.85.0: Buscar › Agrupar por; 2.95.0, no padrão da família (o dos Consumíveis do InventarIA): as escolhas numa barra só,
     do mesmo tamanho, e cada grupo com o ícone, o nome, quantos e a seta */
  .seg.agrupar-seg {
    display: grid;
    grid-template-columns: repeat(var(--n, 3), minmax(0, 1fr));
    margin: 0 0 18px;
  }
  .seg.agrupar-seg button {
    min-width: 0;
    padding-left: 6px;
    padding-right: 6px;
  }
  .seg.agrupar-seg button > span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  /* 2.175.0 (RE-T19): em 320 px, com três escolhas, o «Cômodo» perdia a última letra (o semcorte.js aceita 1 px) */
  @media (max-width: 360px) {
    .seg.agrupar-seg button {
      gap: 4px;
      padding-left: 3px;
      padding-right: 3px;
    }
  }
  .panel.search-list > .grp-h {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    padding: 12px 0;
    margin: 0;
    background: none;
    border: 0;
    text-align: left;
    color: inherit;
    font: inherit;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .panel.search-list > .grp-h .tile {
    width: 36px;
    height: 36px;
    border-radius: 11px;
  }
  /* sem a cor de uma lista (Prazo, Cômodo): o ícone na cor do app */
  .panel.search-list:not([style*="--cs"]) > .grp-h .tile {
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  /* 2.169.0: o grupo de um cômodo ou de uma pessoa com cor: o ícone na cor dele */
  .panel.search-list > .grp-h .tile[style*="--cs"] {
    background: var(--cs);
    color: var(--ci);
  }
  .panel.search-list > .grp-h .tile .i {
    width: 18px;
    height: 18px;
  }
  /* 2.177.0 (o nome principal sai inteiro): o nome do grupo e quantos, ao lado. O nome comprido passa para a linha de baixo;
     quantos só desce para baixo dele quando uma palavra não cabe ao lado (o celular estreito) */
  .grp-t {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 12px;
  }
  .grp-t > b,
  .grp-t > h2 {
    flex: 1;
    flex-basis: min-content;
    min-width: 0;
    max-width: 100%;
    overflow-wrap: break-word;
  }
  .grp-h .grp-t > b {
    font-family: var(--rv-display);
    font-size: 20px;
    font-weight: 600;
    line-height: 1.2;
  }
  .grp-h .grp-n {
    flex: none;
    color: var(--rv-muted);
    font-size: 14px;
  }
  .panel.search-list > .grp-h::after {
    content: "";
    flex: none;
    width: 18px;
    height: 18px;
    background: var(--rv-muted);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    transition: transform 0.2s;
  }
  /* 2.95.1 (o dono: "aumentar um pouco a borda dos itens… ficou colado com os textos"): o mesmo respiro em cima e embaixo,
     aberto ou fechado */
  .panel.search-list > .grp-h[aria-expanded="false"] {
    padding: 12px 0;
  }
  .panel.search-list > .grp-h[aria-expanded="false"]::after {
    transform: rotate(-90deg);
  }
  /* an odd one at the end (only Cômodos or only Equipamentos on) takes the whole row */
  .filters .pick:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
  /* 2.165.10 (o dono, com o print do Buscar › Filtros › De quem é numa tela larga: "ficou errado aqui, tinha espaço pro
     [outro] do lado e do nada jogou em linha debaixo"): com lugar, todas as escolhas numa linha só, do mesmo tamanho, como o
     Agrupar por (o --n no style); no celular estreito, como antes: duas por linha e o ímpar do fim na linha toda */
  .incluir {
    container-type: inline-size;
  }
  @container (min-width: 560px) {
    .filters[style*="--n"] {
      grid-template-columns: repeat(var(--n), minmax(0, 1fr));
    }
    .filters[style*="--n"] .pick:last-child:nth-child(odd) {
      grid-column: auto;
    }
  }

  /* Opções › Prazos › Avisar o que vence hoje, the piece of every app of the family (the model is the GerencIA):
     the time in a box of the app (half to half an hour, no AM/PM) in the first of two equal halves (the second is for
     "A cada", where an app has it), a button for each person of the house (the same size, side by side) and Testar no
     meu celular with the whole width under them */
  .due-alert {
    padding: 4px 0 6px;
  }
  .due-alert .field {
    margin: 10px 0 0;
  }
  .alert-when {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  .alert-when > * {
    min-width: 0;
  }
  /* o Horário sozinho (sem o A cada) na largura dos outros botões do quadro (o dono: "deixa a hora na largura padrão") */
  .alert-when > :only-child {
    grid-column: 1 / -1;
  }
  .due-alert .remind-test {
    width: 100%;
    margin-top: 14px;
  }
  .due-who {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  .due-who .dw {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-width: 0;
    min-height: 50px;
    padding: 6px 12px;
    border-radius: 12px;
    border: 1.5px solid var(--rv-line-strong);
    background: var(--rv-surface-2);
    color: var(--rv-text);
    font-size: 14px;
    text-align: center;
  }
  .due-who .dw .i {
    width: 17px;
    height: 17px;
    flex: none;
    color: var(--rv-muted);
  }
  .due-who .dw b {
    min-width: 0;
    line-height: 1.2;
    overflow-wrap: break-word;
    font-weight: 600;
  }
  .due-who .dw span {
    color: var(--rv-muted);
    font-size: 13px;
    white-space: nowrap;
  }
  .due-who .dw.on {
    border-color: var(--rv-accent);
    background: color-mix(in srgb, var(--rv-accent) 16%, var(--rv-surface-2));
  }
  .due-who .dw.on .i {
    color: var(--rv-accent-ink);
  }
  .due-who .dw.off b {
    color: var(--rv-muted);
  }
  /* 2.169.0: a pessoa com a cor da CronologIA: o ícone na cor; marcada, o fundo tingido e a borda */
  .due-who .dw.cor .i {
    color: var(--ci);
  }
  .due-who .dw.cor.on {
    border-color: var(--c);
    background: var(--cs);
  }

  /* ---------- chips / pickers ---------- */
  .pick {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: 1.5px solid var(--rv-line-strong);
    border-radius: 12px;
    padding: 8px 13px;
    font-size: 14px;
    font-weight: 500;
    color: var(--rv-text-2);
    white-space: nowrap;
    max-width: 100%;
    position: relative;
  }
  .pick > span {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .pick .i {
    width: 17px;
    height: 17px;
  }
  .pick.on {
    background: var(--rv-accent);
    border-color: var(--rv-accent);
    color: var(--rv-on-accent);
    font-weight: 600;
  }
  .pick.list .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--c);
    flex: none;
  }
  .pick.list.on {
    background: var(--cs);
    border-color: var(--c);
    color: var(--rv-text);
  }
  .pick.ghost {
    border-style: dashed;
  }
  .chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  /* the choices of a form (Prazo, Repete, Lista): buttons of the same width, like the EconomIA */
  /* Cômodo locked by the equipment: the rooms of the items stay marked, the others fade */
  .pick:disabled {
    cursor: default;
    opacity: 0.5; /* como o .btn:disabled */
  }
  .chip-row.locked .pick:disabled {
    cursor: default;
    opacity: 0.4;
  }
  .chip-row.locked .pick.on:disabled {
    opacity: 1;
  }
  .chip-row.grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 9.5em), 1fr));
    gap: 8px;
  }
  /* 2.80.0: Pontos para quem concluir: os botões na mesma grade, três por linha no celular */
  .chip-row.grid.pts-row {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 6.6em), 1fr));
  }
  /* 2.175.0 (RE-T21; o dono: "botões devem ocupar a largura inteira da tela"): as colunas saem da largura do campo, e nenhuma
     linha termina com vão (o emColunas, no util.js). Sem as @container, ficam as regras de cima */
  .field:has(> .chip-row.grid) {
    container: escolhas / inline-size;
  }
  ${Ce(Fi)}
  /* no computador, a fileira que o semcorte.js pôs numa linha só */
  .chip-row.grid.sc-linha > .pick {
    grid-column: auto !important;
  }
  .chip-row.grid .pick {
    justify-content: center;
    min-height: 44px;
    padding: 8px 10px;
    text-align: center;
    white-space: normal;
    line-height: 1.2;
    min-width: 0;
  }
  .chip-row.grid .pick > span {
    overflow: visible;
    text-overflow: clip;
  }

  /* Outro horário: the box of the times, out of sight (the button opens it in the sheet of selectsheet.js) */
  .time-box {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    overflow: hidden;
    clip-path: inset(50%);
    pointer-events: none;
  }

  /* ---------- settings ---------- */
  .row {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 13px 0;
    border-top: 1px solid var(--rv-line);
    width: 100%;
    text-align: left;
    min-height: 54px;
  }
  .panel > .overline + .row,
  .panel > .row:first-child {
    border-top: 0;
  }
  .row.col {
    flex-direction: column;
    align-items: stretch;
  }
  .row .grow {
    flex: 1;
    min-width: 0;
  }
  .row .label {
    font-size: 16px;
    font-weight: 500;
  }
  .row .hint {
    font-size: 14px;
    color: var(--rv-muted);
    margin-top: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .row .tile {
    width: 40px;
    height: 40px;
    border-radius: 12px;
  }
  .row .tile .i {
    width: 20px;
    height: 20px;
  }
  /* 2.129.0 (o dono, na CronologIA, com o print do O placar fecha: "colocar os botões no modelo padrão, isso tem que estar
     no nosso padroes.md, esse jeito sem borda não fica bom"; à pergunta, "Em todo lugar"): a barra de escolhas é feita dos
     mesmos botões das escolhas (o .pick), com a borda, do mesmo tamanho, lado a lado; a marcada cheia na cor do app.
     Nunca a barra cinza com a escolhida em branco. */
  .seg {
    display: flex;
    gap: 8px;
  }
  .seg button {
    flex: 1;
    padding: 9px 6px;
    border: 1.5px solid var(--rv-line-strong);
    border-radius: 12px;
    font-weight: 500;
    font-size: 14px;
    color: var(--rv-text-2);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }
  .seg button .i {
    width: 17px;
    height: 17px;
  }
  .seg button.on {
    background: var(--rv-accent);
    border-color: var(--rv-accent);
    color: var(--rv-on-accent);
    font-weight: 600;
  }
  .switch {
    position: relative;
    width: 50px;
    height: 30px;
    flex: none;
  }
  .switch input {
    position: absolute;
    inset: 0;
    opacity: 0;
    margin: 0;
    cursor: pointer;
    z-index: 1;
  }
  .switch .track {
    position: absolute;
    inset: 0;
    border-radius: 15px;
    background: var(--rv-line-strong);
    transition: background 0.18s;
  }
  .switch .track::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    transition: transform 0.2s cubic-bezier(0.3, 1.4, 0.5, 1);
  }
  .switch input:checked + .track {
    background: var(--rv-accent);
  }
  .switch input:checked + .track::after {
    transform: translateX(20px);
  }
  .switch input:focus-visible + .track {
    outline: 2px solid var(--rv-accent-ink);
    outline-offset: 2px;
  }
  .icon-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(46px, 1fr));
    gap: 8px;
  }
  .ig {
    aspect-ratio: 1;
    border-radius: var(--rv-r-ctl);
    display: grid;
    place-items: center;
    color: var(--rv-muted);
    background: var(--rv-surface-2);
  }
  .ig.on {
    background: var(--cs);
    color: var(--ci);
    box-shadow: inset 0 0 0 2px var(--c);
  }
  .side-tile.sem {
    background: none;
  }
  .row .tile.sem {
    background: var(--rv-surface-2);
    box-shadow: inset 0 0 0 1.5px var(--rv-line-strong);
  }
  .foot {
    text-align: center;
    color: var(--rv-muted);
    font-size: 13px;
    margin: 26px 0 8px;
    line-height: 1.6;
  }
  .foot b {
    font-family: var(--rv-display);
    font-size: 19px;
    color: var(--rv-muted);
    letter-spacing: 0.3px;
    font-weight: 600;
  }
  /* 2.165.2 (o dono: «O nome resolvia lá embaixo deve ficar com ia colorido igual o correria, vale para todos os apps»): o
     «IA» do nome na cor do «IA» da marca do alto (o .brand span) */
  .foot b .ia {
    color: var(--rv-accent-ink);
  }

  /* ---------- bottom nav ---------- */
  nav {
    flex: none;
    background: var(--rv-nav);
    border-top: 1px solid var(--rv-line);
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }
  nav .tabs {
    max-width: 600px;
    margin: 0 auto;
    height: var(--rv-nav-h);
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    align-items: center;
  }
  .tab {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    font-weight: 500;
    color: var(--rv-muted);
    padding: 8px 0;
    position: relative;
  }
  .tab .i {
    width: 23px;
    height: 23px;
  }
  .tab.on {
    color: var(--rv-text);
    font-weight: 600;
  }
  .tab.on .i {
    color: var(--rv-accent-ink);
  }
  .tab .badge {
    position: absolute;
    top: 0;
    left: calc(50% + 5px);
    min-width: 22px;
    height: 20px;
    padding: 0 6px;
    border-radius: 11px;
    background: var(--rv-late);
    color: var(--rv-on-late);
    font-family: var(--rv-display);
    font-size: 13px;
    font-weight: 600;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 0 2px var(--rv-nav);
    box-sizing: border-box;
  }
  /* Adicionar: only the + (2.61.0, every app of the family): the button stands out already, no text under it */
  .tab.fab {
    color: var(--rv-text);
    font-weight: 600;
    justify-content: center;
  }
  .tab.fab .pill {
    width: 62px;
    height: 44px;
    border-radius: 15px;
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    display: grid;
    place-items: center;
    transition: transform 0.12s;
  }
  .tab.fab:active .pill {
    transform: scale(0.92);
  }
  .tab.fab .pill .i {
    width: 24px;
    height: 24px;
    stroke-width: 2.4;
  }

  /* ---------- sheet ---------- */
  .scrim {
    position: fixed;
    inset: 0;
    background: var(--rv-scrim);
    z-index: 20;
    overflow: hidden;
    overscroll-behavior: contain;
    animation: rv-fade 0.2s ease both;
  }
  @keyframes rv-fade {
    from {
      opacity: 0;
    }
  }
  .sheet {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 21;
    max-width: 640px;
    margin: 0 auto;
    max-height: 90%;
    overflow-y: auto;
    overscroll-behavior: contain;
    background: var(--rv-surface);
    border-radius: 28px 28px 0 0;
    padding: 10px 20px calc(22px + env(safe-area-inset-bottom, 0px));
    scroll-padding-top: 76px;
    scroll-padding-bottom: 96px; /* o pé preso */
    box-shadow: var(--rv-shadow);
    animation: rv-up 0.3s cubic-bezier(0.2, 0.9, 0.25, 1) both;
  }
  @keyframes rv-up {
    from {
      transform: translateY(100%);
    }
  }
  .sheet-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 14px;
  }
  /* a janela com o acabamento dos outros apps (a revisão da primeira versão; o dono: "Tudo que é big e padrão pode ajustar"):
     a linha embaixo do título, de borda a borda, e nenhuma alça (a janela não arrasta); o título e o X ficam à vista
     enquanto ela rola */
  .sheet > .sheet-head {
    position: sticky;
    top: -10px; /* o respiro de cima da janela: o grudado conta a partir dele */
    z-index: 3;
    margin: -10px -20px 18px;
    padding: 14px 20px 12px;
    background: var(--rv-surface);
    border-bottom: 1px solid var(--rv-line);
  }
  .sheet-head h3 {
    font-size: 22px;
    font-weight: 600;
    line-height: 1.15;
  }
  .sheet-head .icon-btn {
    width: 42px;
    height: 42px;
    margin-right: -8px;
    color: var(--rv-muted);
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 18px;
  }
  .field > .flabel {
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
    color: var(--rv-text-2);
  }
  .field textarea,
  .field input[type="text"] {
    width: 100%;
    border: 1.5px solid var(--rv-line-strong);
    background: var(--rv-bg);
    border-radius: var(--rv-r-ctl);
    padding: 12px 14px;
    font-size: 16px;
    outline: 0;
    resize: none;
    line-height: 1.4;
  }
  /* 2.167.0 (a skill padroes-tela, «Proibido» 5; o dono: "campo de parcelas totalmente fora do padrão dos apps"): o campo
     de número é um campo de texto com inputmode="numeric", sem as setas do navegador, com a medida dos outros campos;
     só mais estreito (o padding do campo também dentro da linha do Outro, que tem o seu) */
  .field input.num,
  .field .time-row input.num {
    width: 84px;
    padding: 12px 14px;
    text-align: center;
  }
  .field textarea:focus,
  .field input:focus {
    border-color: var(--rv-accent);
  }
  /* 2.123.0 (o PADROES.md, «Campo obrigatório»; o dono: "campos obrigatórios deve ter talvez uma borda diferente"): o
     campo que o Salvar recusa vazio tem a borda na cor do app, com a mesma espessura; recusado (aria-invalid), a borda
     vermelha, a do Apagar, até a pessoa escrever */
  .field textarea[aria-required="true"],
  .field input[aria-required="true"] {
    border-color: color-mix(in srgb, var(--rv-accent) 55%, var(--rv-line-strong));
  }
  .field textarea[aria-required="true"]:focus,
  .field input[aria-required="true"]:focus {
    border-color: var(--rv-accent);
  }
  .field textarea[aria-invalid="true"],
  .field input[aria-invalid="true"],
  .field textarea[aria-invalid="true"]:focus,
  .field input[aria-invalid="true"]:focus {
    border-color: var(--rv-late);
  }
  /* 2.176.0 (RE-T24): o que falta escrever, embaixo do campo recusado */
  .field [aria-invalid="true"] ~ .field-hint {
    color: var(--rv-late);
  }
  .field .time-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 4px;
  }
  /* 2.183.0: Repete › Todo ano: o mês ao lado do dia */
  .field .time-row .rep-mes {
    flex: 1;
    max-width: 220px;
    min-width: 0;
  }
  @media (max-width: 374px) {
    .field .rep-modos ~ .time-row {
      gap: 8px;
    }
    .field .rep-modos ~ .time-row input.num {
      width: 54px;
      padding: 12px 4px;
    }
    .field .rep-modos ~ .time-row .tl {
      white-space: nowrap;
    }
    .field .rep-modos ~ .time-row .rep-mes {
      padding-left: 10px;
    }
  }
  .field .time-row input {
    width: auto;
    padding: 9px 12px;
    font-size: 16px;
  }
  .field .time-row .tl {
    color: var(--rv-muted);
    font-weight: 500;
    font-size: 14px;
  }
  .sheet-actions {
    display: flex;
    gap: 10px;
    margin-top: 8px;
  }
  /* 2.183.0 (a ideia «Salvar sempre à vista»): o pé da janela fica preso embaixo, com o fundo dela, e o que rola passa por
     trás. Os 22 px de baixo da janela vão para dentro dele: o grudado conta a partir deles, como no título */
  .sheet > .sheet-actions {
    position: sticky;
    bottom: calc(-22px - env(safe-area-inset-bottom, 0px));
    z-index: 3;
    margin: 8px -20px calc(-22px - env(safe-area-inset-bottom, 0px));
    padding: 0 20px calc(22px + env(safe-area-inset-bottom, 0px));
    background: var(--rv-surface);
    /* o respiro em cima dos botões é uma sombra: o vão até o último campo continua o de sempre (18 px) */
    box-shadow: 0 -12px 0 var(--rv-surface), 0 -13px 0 transparent;
  }
  /* a linha em cima do pé, como a do título, só enquanto há mais coisa para baixo (onde o navegador sabe contar a rolagem) */
  @supports (animation-timeline: scroll()) {
    .sheet > .sheet-actions {
      animation: pe-linha linear both;
      animation-timeline: scroll(nearest block);
    }
    @keyframes pe-linha {
      0%,
      97% {
        box-shadow: 0 -12px 0 var(--rv-surface), 0 -13px 0 var(--rv-line);
      }
      100% {
        box-shadow: 0 -12px 0 var(--rv-surface), 0 -13px 0 transparent;
      }
    }
  }
  /* com o teclado aberto numa tela baixa, o pé deixa o lugar para o que se escreve */
  @media (max-height: 420px) {
    .sheet > .sheet-actions {
      position: static;
    }
  }
  /* 2.183.0: Novo item › Mais detalhes, a linha que dobra (o mesmo .agrupar-l) entre os campos e os botões */
  .sheet > .det-linha {
    margin: -8px 0 8px;
    padding: 0; /* o ícone e a seta na linha dos outros campos */
  }
  .det-campos[hidden] {
    display: none;
  }
  /* o Adicionar e abrir outro (PADROES.md): o nome em duas linhas justas cabe nos 50 px da família, com o ícone (o dono:
     "Botões devem ter ícone"; onde nem assim cabe, o semcorte.js diminui a letra antes de tirar o ícone) */
  .sheet-actions > .btn.outro,
  .sheet-actions > .btn.outro ~ .btn.primary {
    white-space: normal;
    line-height: 1.12;
    padding-top: 3px;
    padding-bottom: 3px;
    text-wrap: balance;
  }
  /* no celular estreito, o respiro de dentro menor: o nome em duas linhas cabe nos 50 px com o ícone (o dono: "Todo. Botões devem ter ícone"; em 320 px ia para três linhas, 58 px) */
  @media (max-width: 380px) {
    .sheet-actions > .btn.outro,
    .sheet-actions > .btn.outro ~ .btn.primary {
      padding-left: 10px;
      padding-right: 10px;
      gap: 5px;
    }
  }
  .btn {
    flex: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 50px;
    border-radius: var(--rv-r-ctl);
    font-weight: 500;
    font-size: 15px;
    padding: 0 18px;
    transition: transform 0.12s;
  }
  .btn > .i {
    width: 18px; /* 2.175.0 (RE-T27): eram 22 px, o ícone solto */
    height: 18px;
    flex: none;
  }
  .btn:active {
    transform: scale(0.97);
  }
  /* PADROES.md (o dono: "os botões de adicionar/salvar devem ficar com outra cor, verde talvez… um verde padrão que não tenha nas cores dos temas"): a ação principal em verde, as escolhas na cor do app */
  .btn.primary {
    background: var(--acao, #1a7f37);
    color: #fff;
    font-weight: 600;
  }
  /* PADROES.md (o dono: "Em todas as telas de configurações, algum atalho para expandir e retrair TUDO"): o Abrir tudo e o
     Fechar tudo (o dobrartudo.js), na cor do app, sem caixa, à direita */
  .dobrar-tudo {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 40px;
    padding: 0 2px;
    background: none;
    border: 0;
    color: var(--rv-accent-ink);
    font: inherit;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .dobrar-tudo[hidden] {
    display: none;
  }
  /* PADROES.md (o dono: "não deixa ele avulso, coloca uma linha e na direita coloca a opção"): sem a busca ao lado, no fim
     de uma linha fina; escondido o botão, a linha some junto */
  .dobrar-linha {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0 0 10px;
  }
  .dobrar-linha::before {
    content: "";
    flex: 1;
    height: 1px;
    background: var(--rv-line);
  }
  .dobrar-linha:has(> .dobrar-tudo[hidden]) {
    display: none;
  }
  /* 2.115.0: nas janelas, logo depois do título (o dobrartudo.js põe) */
  .sheet .dobrar-linha.dt-janela {
    margin: -6px 0 8px;
  }
  /* o Abrir tudo e o Fechar tudo da janela no cabeçalho, antes do X (o dono, com as duas linhas no alto: "gostei da ideia 1,
     pode seguir"); numa tela estreita, só o ícone */
  .sheet-head > .dobrar-tudo.dt-cab {
    flex: none;
    margin-left: auto;
  }
  @media (max-width: 420px) {
    .sheet-head > .dobrar-tudo.dt-cab .dt-l {
      display: none;
    }
  }
  .res-head .dobrar-tudo {
    margin-left: auto;
  }
  .res-head .dobrar-tudo:not([hidden]) + .text-btn {
    margin-left: 18px;
  }
  /* PADROES.md (o dono: "Botões de novo/adicionar xxxxx deve ter uma cor fixa entre os apps, pode ser cor laranja que não
     temos em nossos temas"): o Nova <coisa> e o Adicionar <coisa> das telas em laranja, #c83c0a, fora da paleta */
  .btn.nova {
    background: var(--nova, #c83c0a);
    border-color: transparent;
    color: #fff;
    font-weight: 600;
  }
  .btn.outline {
    border: 1.5px solid var(--rv-line-strong);
  }
  /* PADROES.md: Apagar sempre em vermelho, o contorno e o texto */
  .btn.danger {
    flex: none;
    color: var(--rv-late);
    border: 1.5px solid color-mix(in srgb, var(--rv-late) 55%, transparent);
  }
  /* PADROES.md: botões lado a lado têm o mesmo tamanho; na confirmação, metade para cada um */
  .confirm-text + .sheet-actions > .btn {
    flex: 1 1 0;
    min-width: 0;
    padding-inline: 10px; /* em 320 px, mais lugar para o nome */
  }
  .menu-row {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    padding: 13px 4px;
    font-size: 16px;
    font-weight: 500;
    text-align: left;
    border-top: 1px solid var(--rv-line);
  }
  .menu-row:first-of-type {
    border-top: 0;
  }
  .menu-row .i {
    color: var(--rv-muted);
  }
  .menu-row.danger,
  .menu-row.danger .i {
    color: var(--rv-late);
  }
  .menu-row .sub {
    margin-left: auto;
    color: var(--rv-muted);
    font-weight: 400;
    font-size: 14px;
  }
  .confirm-text {
    color: var(--rv-text-2);
    font-size: 16px;
    line-height: 1.5;
    margin: -4px 0 20px;
  }

  /* ---------- import ---------- */
  /* 2.175.0 (RE-T28; o PADROES.md, «O ícone ao lado do texto»): Colar mensagem, Escolher fotos ou PDF e Digitalizar com IA são
     as escolhas de sempre (.chip-row.grid). Sem câmera (o http), o Digitalizar diz por quê embaixo do nome */
  .pick.no-cam {
    border-style: dashed;
  }
  .pick.no-cam small {
    display: block;
    font-size: 12px;
    font-weight: 500;
    color: var(--rv-late-ink);
  }
  /* 2.165.9 (PADROES.md: Faixa de alerta e alerta retrátil) */
  .ai-box {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    padding: 11px 13px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--rv-warn, #b45309) 12%, var(--rv-surface));
    border: 1px solid color-mix(in srgb, var(--rv-warn, #b45309) 32%, transparent);
    font-size: 14px;
    line-height: 1.45;
    color: var(--rv-text-2);
    margin-bottom: 18px;
  }
  .ai-box .i {
    flex: none;
    width: 18px;
    height: 18px;
    margin-top: 1px;
    color: var(--rv-warn, #b45309);
  }
  .aviso-det {
    background: color-mix(in srgb, var(--rv-warn, #b45309) 12%, var(--rv-surface));
    border: 1px solid color-mix(in srgb, var(--rv-warn, #b45309) 32%, transparent);
    border-radius: 12px;
    overflow: hidden;
  }
  .aviso-det > summary {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 11px 13px;
    cursor: pointer;
    list-style: none;
    font-size: 14px;
    font-weight: 650;
    color: var(--rv-warn, #b45309);
    -webkit-tap-highlight-color: transparent;
  }
  .aviso-det > summary::-webkit-details-marker { display: none; }
  .aviso-det > summary .av-t { flex: 1 1 auto; min-width: 0; }
  .aviso-det > summary .av-n {
    font-size: 13px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--rv-warn, #b45309) 14%, transparent);
    color: var(--rv-warn, #b45309);
    white-space: nowrap;
  }
  .aviso-det > summary .av-ch { width: 16px; height: 16px; flex: none; transition: transform .15s; }
  .aviso-det[open] > summary .av-ch { transform: rotate(180deg); }
  .aviso-det .av-lista {
    list-style: none;
    margin: 0;
    padding: 0 13px 10px;
    border-top: 1px solid color-mix(in srgb, var(--rv-warn, #b45309) 18%, transparent);
  }
  .aviso-det .av-lista li {
    padding: 7px 0;
    font-size: 13.5px;
    color: var(--rv-text);
    border-top: 1px solid color-mix(in srgb, var(--rv-warn, #b45309) 14%, transparent);
  }
  .aviso-det .av-lista li:first-child { border-top: 0; padding-top: 9px; }
  .sheet-lead {
    margin: -4px 2px 16px;
    font-size: 15px;
    line-height: 1.5;
    color: var(--rv-muted);
  }
  /* 2.175.0 (RE-T25): parado, o texto no cinza do app (legível) e só o ícone apagado */
  .panel.paused .row:not(.switch-row) :is(.label, .hint),
  .sub-box.paused .row :is(.label, .hint) {
    color: var(--rv-muted);
  }
  .panel.paused .row:not(.switch-row) .tile,
  .sub-box.paused .row .tile {
    opacity: 0.55;
  }
  .imp-error {
    display: flex;
    gap: 9px;
    align-items: flex-start;
    padding: 11px 13px;
    border-radius: 13px;
    background: var(--rv-late-soft);
    color: var(--rv-late-ink);
    font-size: 13px;
    line-height: 1.45;
    margin-bottom: 14px;
  }
  .imp-error.soft {
    background: var(--rv-surface-2);
    color: var(--rv-text-2);
  }
  /* o Ver IA numa linha só dele, embaixo do aviso */
  .imp-error.soft .text-btn.inline {
    display: flex;
    padding: 6px 0 0;
  }
  .imp-error .i {
    width: 17px;
    height: 17px;
    margin-top: 1px;
    flex: none;
  }
  .imp-error.soft .i {
    color: var(--rv-accent-ink);
  }
  .thumbs {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    margin: -2px 0 14px;
    padding-bottom: 2px;
  }
  .thumbs img {
    width: 64px;
    height: 64px;
    object-fit: cover;
    border-radius: 12px;
    flex: none;
    border: 1px solid var(--rv-line);
  }
  /* 2.71.0: o PDF lido (Escolher fotos ou PDF) */
  .thumbs .thumb-pdf {
    width: 64px;
    height: 64px;
    border-radius: 12px;
    flex: none;
    display: grid;
    place-items: center;
    border: 1px solid var(--rv-line);
    color: var(--rv-accent-ink, var(--rv-accent));
  }
  .imp-loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 26px 0 30px;
    color: var(--rv-muted);
    font-weight: 500;
    font-size: 15px;
  }
  .spin {
    color: var(--rv-accent-ink);
    animation: rv-spin 0.9s linear infinite;
  }
  .spin .i {
    width: 34px;
    height: 34px;
  }
  @keyframes rv-spin {
    to {
      transform: rotate(360deg);
    }
  }
  .imp-list {
    border: 1px solid var(--rv-line);
    border-radius: 16px;
    padding: 4px 6px 10px 12px;
    margin-bottom: 18px;
  }
  .imp-row {
    display: flex;
    align-items: center;
    gap: 10px;
    border-bottom: 1px solid var(--rv-line);
    padding: 4px 0;
  }
  /* 2.177.0 (RE-T26): escolher é o círculo do Selecionar (a .sel-mark do busca.js), com 44 px de toque */
  .imp-row .check {
    width: 26px;
    height: 26px;
    border-width: 2px;
    border-radius: 50%;
    margin: 0;
  }
  .imp-row .check::after {
    inset: -11px;
  }
  .imp-row .check .i {
    width: 15px;
    height: 15px;
    stroke-width: 3;
  }
  /* the text of each item: all of it, growing with the text (2.63.0: was one line, cut) */
  .imp-row .imp-text {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: none;
    font: inherit;
    font-size: 16px;
    line-height: 1.35;
    color: var(--rv-text);
    padding: 10px 0;
    resize: none;
    field-sizing: content;
  }
  .imp-row.off .imp-text {
    color: var(--rv-muted);
    text-decoration: line-through;
  }
  /* the list, the room and the equipment of each item: chips under the text, a native picker over them */
  .imp-row.has-dest {
    flex-wrap: wrap;
    row-gap: 0;
    padding-bottom: 10px;
  }
  .imp-dest {
    position: relative;
    flex: 0 1 auto;
    display: flex;
    align-items: center;
    gap: 6px;
    max-width: 100%;
    min-height: 28px;
    padding: 4px 10px;
    border-radius: 14px;
    background: var(--cs);
    color: var(--ci);
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    box-sizing: border-box;
  }
  .imp-dest .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--c);
    flex: none;
  }
  .imp-dest .dname {
    min-width: 0;
    line-height: 1.25;
    text-align: left;
    overflow-wrap: break-word;
  }
  .imp-dest .i {
    width: 14px;
    height: 14px;
    flex: none;
  }
  /* 2.177.0 (RE-T26): 44 px de toque, 8 a mais em cima e embaixo da etiqueta (a caixa de escolha fica por cima) */
  .imp-dest::before,
  .imp-dest select {
    position: absolute;
    inset: -8px 0;
  }
  .imp-dest::before {
    content: "";
  }
  .imp-dest select {
    width: 100%;
    height: calc(100% + 16px);
    opacity: 0;
    cursor: pointer;
    font-size: 16px;
  }
  .imp-dest:focus-within {
    outline: 2px solid var(--c);
    outline-offset: 1px;
  }
  /* the room chip: neutral, beside the list chip */
  .imp-dest.imp-room {
    --c: var(--rv-muted);
    --cs: color-mix(in srgb, var(--rv-muted) 14%, transparent);
    --ci: var(--rv-text-2);
  }
  /* list, room and equipment under the text: they wrap, all with the indent of the text */
  .imp-chips {
    /* por cima do respiro de baixo do texto: o toque perto da etiqueta é dela, sem abrir o teclado; o resto da fileira não
       tira nada do toque do círculo nem do X */
    position: relative;
    pointer-events: none;
    flex-basis: 100%;
    display: flex;
    flex-wrap: wrap;
    gap: 10px 6px;
    margin-top: -8px;
    padding: 8px 0 0 36px;
    box-sizing: border-box;
    min-width: 0;
  }
  .imp-chips > * {
    pointer-events: auto;
  }
  /* the equipment of a row: the search opens under it */
  .imp-eq {
    flex-basis: 100%;
    padding: 10px 0 2px 36px;
    box-sizing: border-box;
    display: grid;
    gap: 6px;
  }
  button.imp-dest {
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    border: 0;
  }
  .imp-dest.open {
    outline: 2px solid var(--c);
    outline-offset: 1px;
  }
  .imp-dest.imp-room.none,
  .imp-row.off .imp-dest {
    --c: var(--rv-muted);
    --cs: var(--rv-surface-2);
    --ci: var(--rv-muted);
  }
  .icon-btn.mini {
    position: relative;
    width: 36px;
    height: 36px;
    color: var(--rv-faint);
  }
  .icon-btn.mini .i {
    width: 18px;
    height: 18px;
  }
  .imp-list .add-row {
    margin-top: 10px;
  }
  .sheet-note {
    color: var(--rv-muted);
    font-size: 13px;
    line-height: 1.5;
    margin: 12px 2px 0;
  }
  .sheet-note.with-icon {
    display: flex;
    gap: 8px;
    align-items: flex-start;
  }
  .sheet-note.with-icon .i {
    flex: none;
    width: 16px;
    height: 16px;
    margin-top: 2px;
  }
  .sheet-note.top {
    margin: -6px 2px 14px;
  }
  .ro-item {
    border: 1px solid var(--rv-line);
    background: var(--rv-surface-2);
    border-radius: 14px;
    padding: 14px;
    display: grid;
    gap: 8px;
  }
  .ro-item b {
    font-size: 17px;
    line-height: 1.35;
    color: var(--rv-text);
    overflow-wrap: anywhere;
  }
  .ro-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .ro-tags .tag {
    max-width: 100%;
    white-space: normal;
  }
  .ro-item p {
    margin: 0;
    font-size: 14px;
    line-height: 1.45;
    color: var(--rv-muted);
    white-space: pre-line;
    overflow-wrap: anywhere;
  }
  .sheet-head .back {
    width: 40px;
    height: 40px;
    margin-left: -10px;
    margin-right: -6px;
    color: var(--rv-text);
  }
  .sheet-head h3 {
    flex: 1;
  }
  .btn:disabled {
    opacity: 0.5;
  }

  /* ---------- page header (same values as EconomIA / InventarIA) ---------- */
  .brand-head {
    margin: 2px 2px 18px;
  }
  .eyebrow {
    margin: 0;
    font-size: 12px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--rv-muted);
    font-weight: 600;
  }
  .brand {
    font-family: var(--rv-display);
    font-size: 21px;
    font-weight: 600;
    letter-spacing: 0;
    text-transform: none;
    color: var(--rv-text);
  }
  .brand span {
    color: var(--rv-accent-ink);
  }
  /* the icon of the app before its name */
  .app-ic {
    display: inline-block;
    width: 1.15em;
    height: 1.15em;
    margin-right: 0.28em;
    vertical-align: -0.2em;
    color: var(--rv-text);
    overflow: visible;
  }
  .page-title {
    font-family: var(--rv-display);
    font-size: 34px;
    font-weight: 700;
    line-height: 1.02;
    margin: 4px 0 0;
    text-wrap: balance;
  }

  /* ---------- camera ("Digitalizar com IA") ---------- */
  .cam {
    position: fixed;
    inset: 0;
    z-index: 40;
    background: #000;
    color: #fff;
    display: flex;
    flex-direction: column;
    animation: rv-fade 0.2s ease both;
  }
  .cam video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .cam-flash {
    position: absolute;
    inset: 0;
    background: #fff;
    animation: rv-flash 0.35s ease-out both;
    pointer-events: none;
  }
  @keyframes rv-flash {
    from {
      opacity: 0.85;
    }
    to {
      opacity: 0;
    }
  }
  .cam-top {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: calc(10px + env(safe-area-inset-top, 0px)) 12px 10px;
    background: linear-gradient(rgba(0, 0, 0, 0.55), transparent);
  }
  .cam-title {
    font-family: var(--rv-display);
    font-weight: 600;
    font-size: 21px;
  }
  .cam-btn {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: rgba(0, 0, 0, 0.35);
    color: #fff;
  }
  .cam-btn.on {
    background: #ffd54a;
    color: #1d0f10;
  }
  .cam-btn.ghost {
    background: none;
  }
  .cam-frame {
    position: relative;
    flex: 1;
    margin: 18px 26px 6px;
    pointer-events: none;
  }
  .cam-frame i {
    position: absolute;
    width: 38px;
    height: 38px;
    border: 4px solid rgba(255, 255, 255, 0.92);
    filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.5));
  }
  .cam-frame i:nth-child(1) {
    top: 0;
    left: 0;
    border-right: 0;
    border-bottom: 0;
    border-radius: 14px 0 0 0;
  }
  .cam-frame i:nth-child(2) {
    top: 0;
    right: 0;
    border-left: 0;
    border-bottom: 0;
    border-radius: 0 14px 0 0;
  }
  .cam-frame i:nth-child(3) {
    bottom: 0;
    left: 0;
    border-right: 0;
    border-top: 0;
    border-radius: 0 0 0 14px;
  }
  .cam-frame i:nth-child(4) {
    bottom: 0;
    right: 0;
    border-left: 0;
    border-top: 0;
    border-radius: 0 0 14px 0;
  }
  .cam-hint {
    position: relative;
    text-align: center;
    margin: 6px 24px 10px;
    font-size: 15px;
    font-weight: 500;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.7);
  }
  .cam-msg {
    position: relative;
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    padding: 0 32px;
    text-align: center;
    font-size: 16px;
    line-height: 1.5;
  }
  .cam-msg > .i {
    width: 44px;
    height: 44px;
    opacity: 0.8;
  }
  .cam-msg .btn {
    flex: none;
  }
  .cam-bottom {
    position: relative;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 12px;
    padding: 18px 20px calc(22px + env(safe-area-inset-bottom, 0px));
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
  }
  .cam-shots {
    display: flex;
    align-items: center;
  }
  .cam-shots img {
    width: 44px;
    height: 56px;
    object-fit: cover;
    border-radius: 8px;
    border: 2px solid #fff;
    margin-right: -18px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
  }
  .cam-shots span {
    margin-left: 24px;
    font-weight: 600;
    font-size: 14px;
  }
  .cam-shutter {
    width: 76px;
    height: 76px;
    border-radius: 50%;
    border: 4px solid #fff;
    display: grid;
    place-items: center;
  }
  .cam-shutter span {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: var(--rv-accent);
    transition: transform 0.1s;
  }
  .cam-shutter:active span {
    transform: scale(0.88);
  }
  .cam-shutter:disabled {
    opacity: 0.4;
  }
  .cam-done {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    justify-self: end;
    padding: 12px 16px;
    border-radius: var(--rv-r-ctl);
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    font-weight: 600;
    font-size: 15px;
  }
  .cam-done:disabled {
    background: rgba(255, 255, 255, 0.18);
    color: rgba(255, 255, 255, 0.6);
  }
  /* the Mais fotos and the Digitalizar mais of Ler com IA. 2.125.1: era .more-row, o nome das linhas do Mais, e esta regra
     (que vinha depois) passava por cima delas: a margem de -6 px em cima e 18 px embaixo deixava o conteúdo no alto */
  .mais-fotos {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin: -6px 0 18px;
  }

  /* ---------- toast ---------- */
  .toast {
    position: fixed;
    left: 50%;
    bottom: calc(var(--rv-nav-h) + 16px + env(safe-area-inset-bottom, 0px));
    transform: translateX(-50%);
    z-index: 30;
    display: flex;
    align-items: center;
    gap: 14px;
    max-width: min(560px, calc(100% - 28px));
    width: max-content;
    padding: 12px 12px 12px 18px;
    border-radius: 16px;
    background: #2b2223;
    color: #f5eeee;
    font-size: 15px;
    font-weight: 500;
    box-shadow: 0 12px 34px rgba(0, 0, 0, 0.35);
    animation: rv-toast 0.28s cubic-bezier(0.2, 1.3, 0.4, 1) both;
  }
  :host([dark]) .toast {
    background: #f5eeee;
    color: #231a1b;
  }
  @keyframes rv-toast {
    from {
      opacity: 0;
      transform: translate(-50%, 14px);
    }
  }
  .toast span {
    min-width: 0;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    line-height: 1.35;
  }
  .toast button {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: var(--rv-accent);
    font-weight: 600;
    padding: 6px 8px;
    border-radius: 8px;
  }
  :host([dark]) .toast button {
    color: var(--rv-accent-ink-light);
  }
  .toast button .i,
  .cam-done .i {
    width: 18px;
    height: 18px;
  }
  /* with a sheet open, the bottom is the sheet's buttons (Salvar, Limpar…): the toast goes to the top */
  .toast.has-sheet {
    top: calc(16px + env(safe-area-inset-top, 0px));
    bottom: auto;
  }
  /* 2.126.0 (o Adicionar do CorrerIA, ?novo=item&janela=1): a página é a janela (o CorrerIA põe a moldura): na página toda,
     com o fundo do cartão, sem a sombra escura atrás */
  .root.janela .scrim {
    display: none;
  }
  .root.janela .sheet,
  .root.janela .janela-vazia {
    position: fixed;
    inset: 0;
    max-width: none;
    max-height: none;
    height: auto;
    margin: 0;
    overflow-y: auto;
    background: var(--rv-surface);
    border-radius: 0;
    box-shadow: none;
    animation: none;
    padding: 10px 20px calc(22px + env(safe-area-inset-bottom, 0px));
  }
  .root.janela .toast,
  .root.janela .toast.has-sheet {
    left: 50%;
  }

  @media (min-width: 700px) {
    .page {
      padding-top: 30px;
    }
    .hero {
      margin-left: 10px;
      margin-right: 10px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation: none !important;
      transition: none !important;
    }
  }
  /* ---------- IA do Home Assistant ---------- */
  /* Opções › Atalho no celular: the steps and the path with Copiar beside it */
  .shortcut .steps {
    margin: 0 0 14px;
    padding-left: 22px;
    color: var(--rv-text-2);
    font-size: 14px;
    line-height: 1.5;
  }
  .shortcut .steps b {
    color: var(--rv-text);
    font-weight: 600;
  }
  .shortcut .field {
    margin-bottom: 12px; /* 2.177.0 (RE-T33): o Copiar a 18 px da borda, como no resto */
  }
  /* the path on the whole width (never cut, also at 320 px), Copiar under it */
  .copy-row {
    display: grid;
    gap: 8px;
  }
  .copy-row input[type="text"] {
    min-width: 0;
    font-family: ui-monospace, monospace;
    font-size: 14px;
  }
  .panel-lead {
    margin: 0 0 14px;
    font-size: 14px;
    line-height: 1.5;
    color: var(--rv-muted);
  }
  .ai-state {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    padding: 12px 14px;
    border-radius: 14px;
    background: var(--rv-surface-2);
  }
  .ai-state .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    margin-top: 6px;
    flex: none;
    background: var(--rv-faint);
  }
  .ai-state.ok .dot {
    background: #2fb67c;
    box-shadow: 0 0 0 3px rgba(47, 182, 124, 0.2);
  }
  .ai-state.warn .dot {
    background: #e8a317;
    box-shadow: 0 0 0 3px rgba(232, 163, 23, 0.2);
  }
  .ai-state.bad .dot {
    background: var(--rv-late);
    box-shadow: 0 0 0 3px var(--rv-late-soft);
  }
  .ai-state b {
    display: block;
    font-weight: 600;
  }
  .ai-state span {
    display: block;
    font-size: 14px;
    color: var(--rv-muted);
    line-height: 1.45;
  }
  /* the boxes open the sheet of selectsheet.js, never the window of the phone */
  select:not([multiple]) {
    pointer-events: none;
  }
  .select {
    width: 100%;
    font: inherit;
    font-size: 16px;
    color: var(--rv-text);
    background-color: var(--rv-surface-2);
    border: 1.5px solid var(--rv-line-strong);
    border-radius: var(--rv-r-ctl);
    padding: 12px 40px 12px 14px;
    appearance: none;
    -webkit-appearance: none;
    /* a long name ends in "…" before the arrow (the whole name is in the sheet) */
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    background-image: linear-gradient(45deg, transparent 50%, var(--rv-muted) 50%), linear-gradient(135deg, var(--rv-muted) 50%, transparent 50%);
    background-position: calc(100% - 20px) 52%, calc(100% - 14px) 52%;
    background-size: 6px 6px;
    background-repeat: no-repeat;
  }
  .select:focus {
    outline: 0;
    border-color: var(--rv-accent);
  }
  .ai-actions {
    display: flex;
    margin: 14px 0 6px;
  }
  /* Verificar de novo (IA, Falar, InventarIA): the width of the card on the phone, like the buttons of Dados (2.60.0) */
  .ai-actions:not(.start-acts) .btn {
    flex: 1 1 100%;
    width: 100%;
    min-height: 50px;
  }
  /* 2.109.0 (o PADROES.md; o dono: "em nova linha mas à direita, gostei, faz assim"; "segue o padrão do adicionar na memória
     que ficou bom, o tamanho dele e na direita"): no computador, o botão numa linha embaixo do texto, à direita, com 280 px */
  @media (min-width: 1000px) {
    .ai-actions:not(.start-acts) {
      justify-content: flex-end;
    }
    .ai-actions:not(.start-acts) .btn {
      flex: none;
      width: 280px;
      max-width: 100%; /* 2.175.0: com 1000 px, o cartão de meia largura é mais estreito, e o botão saía do quadro */
    }
  }
  .steps-box {
    margin: 10px 0 14px;
    font-size: 14px;
  }
  .steps {
    margin: 6px 0 0;
    padding-left: 20px;
    color: var(--rv-text-2);
    line-height: 1.5;
  }
  .steps li + li {
    margin-top: 4px;
  }
  .text-btn.inline {
    display: inline;
    padding: 0 0 0 4px;
    font-size: inherit;
  }
  .data-row {
    padding: 14px 0;
    border-top: 1px solid var(--rv-line);
  }
  .data-row > b {
    display: block;
    font-weight: 600;
  }
  .data-row > p {
    margin: 2px 0 10px;
    font-size: 14px;
    line-height: 1.45;
    color: var(--rv-muted);
  }
  .btn-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .btn.sm {
    flex: none;
    min-height: 40px;
    font-size: 14px;
    padding: 0 14px;
    border-radius: 12px;
    gap: 6px;
    text-decoration: none;
    color: var(--rv-text);
  }
  .btn.sm .i {
    width: 18px;
    height: 18px;
  }
  .btn.primary.sm {
    color: #fff;
  }
  /* Exportar: one line per file (as in the GerencIA: no line between the options of a card) */
  .opts {
    list-style: none;
    margin: 0 0 4px;
    padding: 0;
  }
  .opts > li {
    display: flex;
    align-items: center;
    gap: 10px 14px;
    padding: 10px 0;
  }
  .opts .ot {
    flex: 1;
    min-width: min(100%, 13em);
  }
  .opts .ot b {
    display: block;
    font-weight: 600;
    font-size: 15px;
  }
  /* 2.102.0: o formato do Exportar com o ícone pequeno antes do nome, e a frase embaixo dele */
  .opts .ot b:has(> .lbl-ic) {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .opts .ot:has(> b > .lbl-ic) > span {
    padding-left: 26px;
  }
  .opts .ot span {
    display: block;
    margin-top: 2px;
    font-size: 13.5px;
    line-height: 1.4;
    color: var(--rv-muted);
  }
  /* 2.80.0: Onde na alteração em lote: Manter, Nenhum, Casa, Bens */
  .chip-row.where.four {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media (min-width: 600px) {
    .chip-row.where.four {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
  /* 2.119.0: Repete: o jeito (Não, Depois de concluir, Dias da semana, Todo mês) e, embaixo, o que vale dele; os dias da
     semana em bolinhas D S T Q Q S S, como na CronologIA */
  .chip-row.grid.rep-modos {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .chip-row.grid.rep-sub,
  .field .wdp-row,
  .field .rep-modos + .time-row {
    margin-top: 10px;
  }
  .field .wdp-row {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 44px));
    justify-content: space-between;
    gap: 4px;
  }
  .field .wdp {
    aspect-ratio: 1;
    width: 100%;
    max-width: 44px;
    border-radius: 50%;
    border: 1.5px solid var(--rv-line-strong);
    background: transparent;
    font: inherit;
    font-size: 15px;
    font-weight: 700;
    color: var(--rv-text-2);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .field .wdp.on {
    background: var(--rv-accent);
    border-color: var(--rv-accent);
    color: var(--rv-on-accent);
  }
  /* 2.80.0: Personalizar › Opções: as chaves com a letra dos títulos de cima (Cor, Ícone) */
  /* 2.103.0 (o PADROES.md, Itens dentro de um campo; o dono escolheu o quadro recuado): os itens das Opções num quadro,
     recuado até depois do ícone do título, com a linha fina entre eles */
  .sheet .opt-rows {
    margin-left: 26px;
    padding: 2px 12px;
    border: 1px solid var(--rv-line);
    border-radius: 14px;
    background: var(--rv-surface-2);
  }
  .sheet .opt-rows .row {
    padding: 8px 0;
    border: 0;
  }
  .sheet .opt-rows .row + .row {
    border-top: 1px solid var(--rv-line);
  }
  .sheet .opt-rows .row .label {
    font-size: 14px;
    font-weight: 500;
    color: var(--rv-text-2);
  }
  /* 2.81.0: as fotos de uma tarefa: Tirar foto e Escolher fotos lado a lado, as fotos em quadrados embaixo */
  .photo-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
    gap: 8px;
    margin-top: 10px;
  }
  .photo {
    position: relative;
    aspect-ratio: 1;
    border-radius: 12px;
    overflow: hidden;
    background: var(--rv-bg);
    border: 1px solid var(--rv-line);
  }
  .photo.busy {
    display: grid;
    place-items: center;
    color: var(--rv-muted);
  }
  .photo-open {
    display: block;
    width: 100%;
    height: 100%;
    padding: 0;
  }
  .photo-open img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .photo-x {
    position: absolute;
    top: 4px;
    right: 4px;
    width: 28px;
    height: 28px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.62);
    color: #fff;
  }
  .photo-x .i {
    width: 16px;
    height: 16px;
  }
  /* 2.161.0: Anexos: cada anexo numa linha (a foto pequena ou o PDF, o nome, tipo · tamanho · data e o que fazer) */
  .anexo-list {
    display: grid;
    gap: 8px;
    margin-top: 10px;
  }
  .anexo {
    display: grid;
    grid-template-columns: 56px minmax(0, 1fr);
    gap: 4px 12px;
    align-items: center;
    padding: 8px;
    border: 1px solid var(--rv-line);
    border-radius: 14px;
    background: var(--rv-surface);
  }
  .anexo.busy {
    grid-template-columns: auto 1fr;
    color: var(--rv-muted);
    min-height: 40px;
  }
  .anexo-thumb {
    width: 56px;
    height: 56px;
    border-radius: 10px;
    overflow: hidden;
    display: grid;
    place-items: center;
    padding: 0;
    background: var(--rv-bg);
    border: 1px solid var(--rv-line);
    color: var(--rv-text-2);
  }
  .anexo-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .anexo-thumb.pdf .i {
    width: 26px;
    height: 26px;
  }
  .anexo-txt {
    display: grid;
    min-width: 0;
    gap: 2px;
  }
  .anexo-nome {
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .anexo-meta,
  .anexo-nb {
    font-size: 13px;
    color: var(--rv-muted);
  }
  .anexo-nb.erro {
    color: var(--rv-late-ink);
  }
  .anexo-acts,
  .anexo-confirma,
  .anexo-sug {
    grid-column: 1 / -1;
  }
  .anexo-acts {
    display: flex;
    flex-wrap: wrap;
    gap: 0 14px;
  }
  .anexo-acts .text-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 40px;
    text-decoration: none;
  }
  .anexo-acts .text-btn .i {
    width: 18px;
    height: 18px;
  }
  .anexo-confirma,
  .anexo-sug {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 10px;
    border-radius: 10px;
    background: var(--rv-bg);
  }
  .anexo-confirma > span {
    flex: 1 1 100%;
  }
  .anexo-sug {
    display: grid;
  }
  .anexo-sug-t {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: 600;
  }
  .anexo-sug-t .i {
    width: 18px;
    height: 18px;
  }
  .anexo-sug-l {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .anexo-sug-l > span {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .anexo-sug > .text-btn {
    justify-self: start;
  }
  /* 2.163.4 (o dono, primeiro no InventarIA: «em telas grandes, deixa os botoes ali na mesma linha do nome do arquivo
     alinhados na direita»; e, com o print de uma linha estreita numa tela grande: «em telas grandes aqui deixar os botões
     em 2 linhas»): pela largura da lista, não da tela (a mesma linha fica na ficha, na janela e no celular). De 720 px:
     uma linha só, a foto, o nome (com o tipo embaixo) e os botões na direita; de 480 a 719: os botões embaixo, dois por
     linha e da mesma largura (um que não cabe na metade vai sozinho; o último, sozinho, fica na metade); abaixo de 480,
     como era */
  .anexo-list {
    container: anexos / inline-size;
  }
  @container anexos (min-width: 480px) and (max-width: 719.98px) {
    .anexo > .anexo-acts:has(> :nth-child(2)) > * {
      flex: 0 0 calc(50% - 7.5px);
      min-width: max-content;
      white-space: nowrap;
    }
  }
  @container anexos (min-width: 720px) {
    .anexo {
      grid-template-columns: 56px minmax(0, 1fr) auto;
    }
    .anexo > .anexo-acts {
      grid-column: 3;
      flex-wrap: nowrap;
      white-space: nowrap;
    }
  }
  .photo-view {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: grid;
    place-items: center;
    background: rgba(0, 0, 0, 0.9);
    padding: 12px;
  }
  /* 2.177.0 (RE-T38): a foto em pé inteira na tela (os 100% do max-height não valiam numa grade sem altura) */
  .photo-view img {
    max-width: 100%;
    max-height: calc(100vh - 24px);
    max-height: calc(100dvh - 24px);
    object-fit: contain;
    border-radius: 8px;
  }
  .photo-falta {
    margin: 0;
    color: #fff;
    font-size: 15px;
    text-align: center;
  }
  .photo-view .photo-close {
    position: absolute;
    top: 12px;
    right: 12px;
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
  }
  .row.inact .label {
    color: var(--rv-text-2);
  }
  /* Dados: every button the same width; on the phone it goes under its text, all lined up */
  .opts > li {
    flex-wrap: wrap;
  }
  /* Dados: the buttons of the family (the GerencIA is the model): the width of the card on the phone (250 px from
     1000 px on), the same height, the icon beside the text; Criar backup full, the others with a border, Apagar tudo red */
  .opts .btn,
  #dados .opts .btn,
  #dados .sec-actions .btn {
    flex: 1 1 100%;
    width: 100%;
    min-height: 50px;
    font-size: 15px;
    padding: 0 18px;
    justify-content: center;
    white-space: nowrap;
  }
  @media (min-width: 1000px) {
    .opts .btn,
    #dados .opts .btn,
    #dados .sec-actions .btn {
      flex: none;
      width: 280px;
      max-width: 100%;
    }
    #dados .sec-actions:not(.two) {
      display: flex;
      justify-content: flex-end;
    }
  }
  #dados .sec-actions .btn.danger {
    color: var(--rv-late);
    border-color: color-mix(in srgb, var(--rv-late) 55%, transparent);
  }
  /* 2.107.0: Criar backup and Ver backups side by side, dividing the line on the phone; 2.107.1: a grid of two equal
     columns (with flex, the two texts gave 153 and 155 px), 250 px each from 1000 px on; no icon where it does not fit */
  #dados .sec-actions.two {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  #dados .sec-actions.two .btn {
    width: auto;
    min-width: 0;
    padding: 0 10px;
  }
  /* 2.157.0 (o dono: "Botões devem ter ícone"): o ícone do Criar backup e do Ver backups fica; o semcorte.js quebra o nome antes */
  @media (min-width: 1000px) {
    #dados .sec-actions.two {
      grid-template-columns: 280px 280px;
      justify-content: end;
    }
    #dados .sec-actions.two .btn {
      width: 280px;
    }
  }
  /* 2.155.0 (o dono: "amei a ideia de duas colunas nas config. faz em TODOS os apps na config."): nas linhas de dois das
     Configurações o cartão tem meia largura; os dois botões dividem a linha até 280 px cada, sem sair do cartão, e o
     Baixar de cada formato fica à direita da linha */
  @media (min-width: 1000px) {
    .cfg-pares #dados .sec-actions.two {
      grid-template-columns: repeat(2, minmax(0, 280px));
    }
    .cfg-pares #dados .sec-actions.two .btn {
      width: auto;
    }
    .cfg-pares #dados .opts .btn {
      margin-left: auto;
      max-width: 100%;
    }
  }
  /* Sensores no Home Assistant: the entities, one per line */
  .sensor-list {
    display: grid;
    gap: 2px;
    padding: 4px 0 14px;
  }
  .sensor-row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 2px 10px;
    padding: 8px 0;
    border-top: 1px solid var(--rv-line);
    font-size: 13.5px;
    color: var(--rv-muted);
  }
  .sensor-row code {
    font-size: 13px;
    padding: 1px 6px;
    border-radius: 6px;
    background: var(--rv-surface-2);
    color: var(--rv-text);
  }
  .data-note {
    margin: 8px 0 0;
    font-size: 13px;
    color: var(--rv-late);
  }
  .data-list {
    margin-top: 10px;
  }
  .data-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 0;
    border-top: 1px solid var(--rv-line);
  }
  .data-item > div {
    flex: 1;
    min-width: 0;
  }
  .data-item b {
    display: block;
    font-weight: 600;
    font-size: 15px;
    font-variant-numeric: tabular-nums;
  }
  .data-item span {
    display: block;
    font-size: 13px;
    color: var(--rv-muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sheet .data-item span {
    white-space: normal;
  }
  .sheet .data-item:first-child {
    border-top: 0;
  }
  /* 2.183.0 (Apagados, como no MemorIA): o ícone ao lado do nome, e a linha de baixo alinhada a ele */
  .data-item b:has(> .lbl-ic) {
    display: flex;
    gap: 8px;
    overflow-wrap: anywhere;
  }
  .data-item b > .lbl-ic {
    margin-top: 2px;
  }
  .data-item > div:has(> b > .lbl-ic) > span {
    padding-left: 26px;
    margin-top: 2px;
  }
  /* no celular, o botão embaixo, na largura toda */
  @media (max-width: 599px) {
    .data-list.apagados .data-item {
      flex-wrap: wrap;
    }
    .data-list.apagados .btn {
      flex: 1 0 100%;
      margin-bottom: 4px;
    }
  }
  .data-row code {
    font-size: 13px;
    padding: 1px 5px;
    border-radius: 6px;
    background: var(--rv-line);
  }

  /* ---------- Mais › Configurações: tabs at the top (same as the CronologIA) ---------- */
  .seg.compact button {
    font-size: 14px;
    gap: 5px;
  }
  .seg.compact .i {
    width: 16px;
    height: 16px;
  }
  .tabs-wrap {
    position: sticky;
    top: 0;
    z-index: 4;
    margin: 0 0 14px;
  }
  .more-tabs {
    position: relative;
    margin: 0;
    box-shadow: 0 0 0 6px var(--rv-bg);
  }
  .tabs-fim {
    position: absolute;
    top: 1px;
    bottom: 1px;
    z-index: 1;
    width: 48px;
    display: none;
    align-items: center;
    pointer-events: none;
    color: var(--rv-text);
  }
  .tabs-fim.dir {
    right: 1px;
    justify-content: flex-end;
    padding-right: 6px;
    border-radius: 0 12px 12px 0;
    background: linear-gradient(to right, transparent, var(--rv-bg) 62%);
  }
  .tabs-fim.esq {
    left: 1px;
    padding-left: 6px;
    border-radius: 12px 0 0 12px;
    background: linear-gradient(to left, transparent, var(--rv-bg) 62%);
  }
  .tabs-fim .i {
    width: 18px;
    height: 18px;
  }
  .tabs-wrap.tem-dir > .tabs-fim.dir,
  .tabs-wrap.tem-esq > .tabs-fim.esq {
    display: flex;
  }

  /* 2.135.1 (o dono, com o print das abas das Configurações: "Pq os botões ali da aba do Resolvia ficaram tão feios?
     Padronizar em todos os apps da tela de config o padrão ali do correria"): as abas são uma barra, como no CorrerIA, e
     não escolhas em botões: o fundo cinza com a borda fina e a escolhida um tom acima, sem a cor do app */
  .tabs-wrap > .seg.compact.more-tabs {
    display: flex;
    gap: 2px;
    padding: 4px;
    min-height: 50px;
    align-items: center;
    border: 1px solid var(--rv-line);
    border-radius: 14px;
    background: var(--rv-surface-2);
  }
  .tabs-wrap > .seg.compact.more-tabs > button {
    flex: 1 0 auto;
    height: 40px;
    min-height: 0;
    padding: 0 10px;
    border: 0;
    border-radius: 10px;
    background: none;
    color: var(--rv-muted);
    font-size: 15px;
    font-weight: 500;
    gap: 6px;
  }
  .tabs-wrap > .seg.compact.more-tabs > button.on {
    background: var(--rv-surface);
    color: var(--rv-text);
    font-weight: 600;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
  }
  :host([dark]) .tabs-wrap > .seg.compact.more-tabs > button.on {
    background: color-mix(in srgb, var(--rv-surface) 84%, var(--rv-text));
  }
  .tabs-wrap > .tabs-fim.dir {
    border-radius: 0 13px 13px 0;
    background: linear-gradient(to right, transparent, var(--rv-surface-2) 62%);
  }
  .tabs-wrap > .tabs-fim.esq {
    border-radius: 13px 0 0 13px;
    background: linear-gradient(to left, transparent, var(--rv-surface-2) 62%);
  }
  @media (max-width: 400px) {
    .tabs-wrap > .seg.compact.more-tabs > button {
      padding: 0 6px;
      font-size: 14px;
    }
  }
  @media (max-width: 360px) {
    .tabs-wrap > .seg.compact.more-tabs {
      gap: 0;
      padding: 3px;
    }
    .tabs-wrap > .seg.compact.more-tabs > button {
      padding: 0 4px;
      font-size: 13.5px;
    }
  }
  /* the tabs keep their width and the bar scrolls sideways when the screen is too narrow */
  .more-tabs {
    overflow-x: auto;
    scrollbar-width: none;
    overscroll-behavior-x: contain;
  }
  .more-tabs::-webkit-scrollbar {
    display: none;
  }
  .more-tabs button {
    flex: 1 0 auto;
    padding-left: 6px;
    padding-right: 6px;
    white-space: nowrap;
  }
  /* the icons only where there is room for them */
  @media (max-width: 600px) {
    .more-tabs .i {
      display: none;
    }
  }
  /* phones: smaller so the four fit (below ~340 px the bar scrolls sideways) */
  @media (max-width: 440px) {
    .more-tabs {
      gap: 1px;
    }
    .more-tabs button {
      font-size: 13px;
      padding-left: 4px;
      padding-right: 4px;
    }
  }

  /* ---------- computador (1000 px ou mais): barra lateral no lugar das abas, como no InventarIA ---------- */
  .side {
    display: none;
  }
  .side-brand {
    font-family: var(--rv-display);
    font-size: 25px;
    font-weight: 700;
    line-height: 1;
    padding: 4px 10px 18px;
    color: var(--rv-text);
  }
  .side-brand span {
    color: var(--rv-accent-ink);
  }
  /* 2.130.0: o ícone e o nome do app são um botão que leva ao Agora */
  button.marca {
    background: none;
    border: 0;
    cursor: pointer;
    text-align: left;
    -webkit-tap-highlight-color: transparent;
  }
  button.brand.marca {
    padding: 0;
  }
  button.side-brand.marca {
    display: block;
  }
  .side-add {
    flex: none;
    width: 100%;
    height: 46px;
    margin: 0 0 14px;
  }
  .side-nav,
  .side-lists {
    display: grid;
    grid-template-columns: minmax(0, 1fr); /* um nome comprido termina em «…» e o número fica na barra */
    gap: 2px;
  }
  .side-link,
  .side-list,
  .side-cal {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 40px;
    padding: 8px 10px;
    border-radius: 10px;
    text-align: left;
    color: var(--rv-text);
    font-weight: 500;
  }
  .side-link .i {
    width: 20px;
    height: 20px;
    flex: none;
    color: var(--rv-muted);
  }
  .side-link:hover,
  .side-list:hover,
  .side-cal:hover {
    background: var(--rv-surface-2);
  }
  .side-link[aria-current="page"],
  .side-list[aria-current="page"] {
    background: var(--rv-surface);
    box-shadow: inset 3px 0 0 var(--rv-accent);
    font-weight: 600;
  }
  .side-link[aria-current="page"] .i {
    color: var(--rv-accent-ink);
  }
  .side-badge {
    margin-left: auto;
    min-width: 22px;
    height: 20px;
    padding: 0 6px;
    border-radius: 11px;
    background: var(--rv-late);
    color: var(--rv-on-late);
    font-family: var(--rv-display);
    font-size: 13px;
    font-weight: 600;
    line-height: 20px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .side-h {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    padding: 22px 10px 8px;
  }
  .side-h span {
    font-family: var(--rv-display);
    font-size: 17px;
    font-weight: 600;
    color: var(--rv-text);
  }
  .side-h small {
    font-size: 13px;
    color: var(--rv-muted);
  }
  .side-list,
  .side-cal {
    min-height: 38px;
    padding: 5px 10px;
    font-weight: 400;
  }
  .side-tile {
    width: 26px;
    height: 26px;
    border-radius: 8px;
    display: grid;
    place-items: center;
    flex: none;
    background: var(--cs);
    color: var(--ci);
  }
  .side-tile .i {
    width: 15px;
    height: 15px;
  }
  .sl-name {
    flex: 1;
    min-width: 0;
    line-height: 1.25;
    overflow-wrap: break-word;
  }
  .sl-num {
    font-family: var(--rv-display);
    font-size: 15px;
    font-weight: 500;
    color: var(--rv-muted);
    font-variant-numeric: tabular-nums;
  }
  .side-foot {
    margin-top: auto;
    padding: 18px 10px 0;
    font-size: 13px;
    color: var(--rv-muted);
  }
  /* 2.178.0 (o dono: "os menus dos 8 apps com opção de retrair o menu da direita quando aberto em tela grande"): o nome do app e o
     botão que recolhe a barra do lado. Recolhida (.lado-curto, só no computador), ficam os ícones, com o nome da tela na dica, e o
     número no canto do ícone; as listas, o Procurar e a versão voltam com a barra aberta */
  .side-alto {
    display: flex;
    align-items: center;
    gap: 4px;
    padding-bottom: 8px;
  }
  .side-alto > .side-brand {
    flex: 1;
    min-width: 0;
    padding: 4px 10px;
  }
  .side-dobra {
    display: grid;
    place-items: center;
    flex: none;
    width: 40px;
    height: 40px;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
    border-radius: 10px;
    color: var(--rv-muted);
  }
  .side-dobra .i {
    width: 20px;
    height: 20px;
  }
  @media (min-width: 1000px) {
    :host([lado-curto]) {
      --rv-side-w: 72px;
    }
    :host([lado-curto]) .side {
      padding-left: 14px;
      padding-right: 13px;
    }
    :host([lado-curto]) .side > :not(.side-alto, .side-nav) {
      display: none;
    }
    :host([lado-curto]) .side-alto {
      flex-direction: column;
    }
    :host([lado-curto]) .side-alto > .side-brand {
      flex: none;
      width: auto;
      padding: 4px 0;
    }
    :host([lado-curto]) .side-brand .app-ic {
      display: block;
      margin: 0;
    }
    :host([lado-curto]) .side-link {
      position: relative;
      justify-content: center;
      padding: 8px 0;
    }
    :host([lado-curto]) .side-link kbd {
      display: none;
    }
    :host([lado-curto]) .side-link > span:not(.side-badge) {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
    :host([lado-curto]) .side-link > .side-badge {
      position: absolute;
      top: 0;
      left: calc(50% + 2px);
      margin: 0;
      box-shadow: 0 0 0 2px var(--rv-bg);
    }
  }
  @media (min-width: 1000px) {
    .app {
      position: relative;
      padding-left: var(--rv-side-w);
    }
    .side {
      position: absolute;
      inset: 0 auto 0 0;
      width: var(--rv-side-w);
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 22px 14px 18px;
      overflow-y: auto;
      border-right: 1px solid var(--rv-line);
      background: var(--rv-bg);
    }
    nav {
      display: none;
    }
    .page {
      max-width: 880px;
      padding: 30px 40px 56px;
    }
    /* the app name is on the sidebar: the header keeps "Olá, Davi" */
    .eyebrow .brand,
    .eyebrow .sep {
      display: none;
    }
    /* outside Home Assistant: the name is already on the sidebar */
    .topbar {
      display: none;
    }
    /* the sheets become a window in the middle of the screen */
    .sheet {
      left: var(--rv-side-w);
      top: 0;
      bottom: 0;
      height: fit-content;
      max-height: 86%;
      margin: auto;
      border-radius: 24px;
      padding-bottom: 22px;
      animation-name: rv-pop;
    }
    /* 2.177.0 (RE-T32): a pergunta «Salvar as mudanças?» (guarda.js) no mesmo meio das outras, ao lado da barra; a página que
       é só a janela não tem barra (as caixas de escolha, que abrem fora do app: www/index.html) */
    .root:not(.janela) .sair-fundo {
      padding-left: calc(var(--rv-side-w) + 20px);
    }
    /* 2.151.0: as janelas de adicionar e de editar com o dobro da largura (até 1280 px), 24 px de folga de cada lado */
    .sheet.larga {
      max-width: min(1280px, calc(100vw - var(--rv-side-w) - 48px));
    }
    .toast,
    .toast.has-sheet {
      left: calc(50% + var(--rv-side-w) / 2);
      top: auto;
      bottom: 24px;
    }
    /* embaixo da janela, sem cobrir os botões do pé dela */
    .toast.has-sheet {
      bottom: 12px;
    }
  }
  @keyframes rv-pop {
    from {
      opacity: 0;
      transform: translateY(14px) scale(0.98);
    }
  }
  /*
   * Computador, like the InventarIA: wider, sections on the page instead of cards (a big title with
   * its icon and lines between the rows), the notebook with the numbers beside it, two groups side by side
   * and the actions at the top right.
   */
  @media (min-width: 1000px) {
    /* 2.109.0 (o dono: "em telas grandes, 2 colunas"): os cards do Agora lado a lado, na ordem escolhida. 2.165.2: só os da
       tela (o div); a lista da janela Ordem dos cartões (o ol) fica uma linha por cartão, para arrastar */
    div.now-cards {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
      /* 2.110.5 (o dono: "a borda do card da direita do mesmo tamanho do da esquerda… respeitando quem é maior"): os dois
         de uma linha com a altura do maior; um fechado fica só com o título */
      align-items: stretch;
      margin-bottom: 18px;
    }
    .now-cards > .panel {
      margin: 0;
    }
    .now-cards > .panel.fechada {
      align-self: start;
    }
    .now-cards > .panel:only-of-type {
      grid-column: 1 / -1;
    }
    /* 2.110.0 (o dono: "não falei para fazer 2 colunas com cada lista, a lista é uma coluna só, o que é duas colunas é os
       itens dentro de cada lista"): no Buscar, cada grupo na largura toda, com os itens dele em duas colunas. 2.111.0 (o
       dono: "aqui também considerar 2 colunas"): também na tela de uma lista (os grupos, os concluídos), no Comece por aqui
       e nos outros cards do Agora quando estão sozinhos na linha, e nas listas de Minhas listas */
    .grp-cols > .panel.search-list,
    .page > .panel.items,
    .now-cards > .panel.items:only-of-type,
    .panel.grp {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: 28px;
      align-content: start;
    }
    .grp-cols > .panel.search-list > :not(.item),
    .page > .panel.items > :not(.item),
    .now-cards > .panel.items:only-of-type > :not(.item),
    .panel.grp > :not(.list-card) {
      grid-column: 1 / -1;
    }
    /* a primeira linha igual nas duas colunas: sem a linha em cima, ou com ela embaixo do título do grupo */
    .page > .panel.items:not(.search-list) > .item:nth-child(-n + 2 of .item),
    .now-cards > .panel.items:only-of-type > .item:nth-child(-n + 2 of .item) {
      border-top: 0;
    }
    /* 2.117.0 (o dono, com o print de um grupo com um item só: a linha embaixo do título ia só até o meio): a linha
       embaixo do título do grupo aberto é dele, na largura toda; os dois primeiros itens ficam sem a linha em cima */
    .panel.search-list > .grp-h[aria-expanded="true"] {
      border-bottom: 1px solid var(--rv-line);
    }
    .panel.search-list > .item:nth-child(-n + 2 of .item) {
      border-top: 0;
    }
    .panel.grp > .list-card {
      border-top: 1px solid var(--rv-line);
      border-bottom: 0;
    }
    .panel.grp > .list-card:nth-child(-n + 2 of .list-card) {
      border-top: 0;
    }
    /* 2.112.0 (o dono: "Faltou uma linha divisora entre as colunas"): a linha fina em pé entre as duas colunas, com metade
       do vão de cada lado */
    .grp-cols > .panel.search-list,
    .page > .panel.items,
    .now-cards > .panel.items:only-of-type,
    .panel.grp {
      column-gap: 0;
    }
    /* 2.115.0 (o dono: "alguns casos estão ficando sem a linha de separação do meio"): a linha vai no da esquerda, e o
       último sozinho na linha também a tem (antes ia no da direita, e a última linha com um só ficava sem); um item
       sozinho na lista, não */
    .grp-cols > .panel.search-list > .item:nth-child(odd of .item),
    .page > .panel.items > .item:nth-child(odd of .item),
    .now-cards > .panel.items:only-of-type > .item:nth-child(odd of .item),
    .panel.grp > .list-card:nth-child(odd of .list-card) {
      padding-right: 14px;
      box-shadow: inset -1px 0 0 var(--rv-line);
    }
    .grp-cols > .panel.search-list > .item:nth-child(1 of .item):nth-last-child(1 of .item),
    .page > .panel.items > .item:nth-child(1 of .item):nth-last-child(1 of .item),
    .now-cards > .panel.items:only-of-type > .item:nth-child(1 of .item):nth-last-child(1 of .item),
    .panel.grp > .list-card:nth-child(1 of .list-card):nth-last-child(1 of .list-card) {
      box-shadow: none;
    }
    .grp-cols > .panel.search-list > .item:nth-child(even of .item),
    .page > .panel.items > .item:nth-child(even of .item),
    .now-cards > .panel.items:only-of-type > .item:nth-child(even of .item),
    .panel.grp > .list-card:nth-child(even of .list-card) {
      padding-left: 14px;
    }
    /* no Selecionar, o fundo da linha marcada para antes da linha em pé */
    .item.selecting:nth-child(odd of .item) {
      --sel-d: 3px;
    }
    .item.selecting:nth-child(even of .item) {
      --sel-e: 3px;
    }
    /* 2.121.0 (o dono, com o print de uma lista: "ali no ultimo item a linha deveria ir até o final, mesmo não tendo"; e no
       Agora: "veja no agora também"): o último item sozinho na linha, a linha de cima vai também por cima da coluna vazia */
    .grp-cols > .panel.search-list > .item:nth-child(odd of .item):nth-last-child(1 of .item):not(:nth-child(1 of .item))::after,
    .page > .panel.items > .item:nth-child(odd of .item):nth-last-child(1 of .item):not(:nth-child(1 of .item))::after,
    .now-cards > .panel.items:only-of-type > .item:nth-child(odd of .item):nth-last-child(1 of .item):not(:nth-child(1 of .item))::after,
    .panel.grp > .list-card:nth-child(odd of .list-card):nth-last-child(1 of .list-card):not(:nth-child(1 of .list-card))::after {
      content: "";
      position: absolute;
      top: -1px;
      left: 100%;
      width: 100%;
      border-top: 1px solid var(--rv-line);
      pointer-events: none;
    }
    /* 2.153.0 (o dono, com o print de Minhas listas: "faltou as linhas divisoras aqui igual os outros padroes"): as listas
       em duas colunas com as linhas, como os itens (a deitada entre uma linha e outra, a em pé entre as colunas e, na
       última sozinha, a de cima até o fim); a 2.121.0 tinha tirado */
    .panel.grp > .list-card {
      position: relative;
    }
    /* 2.134.0 (o dono: "quero que a tela inteira se adeque a tela do notebook, igual o correria faz"; "os outros ficam presos e sobram os lados"): a tela na largura toda, ao lado da barra lateral, como a Conversa do CorrerIA */
    .page {
      max-width: none;
      padding: 28px 40px 72px;
    }
    .head-row {
      min-height: 44px;
    }
    .page > .brand-head {
      margin-bottom: 18px;
    }
    /* 2.133.0 (o dono: "deixar o cabeçalho dos outros apps igual do correria, onde ele se adequa ao tamanho da tela, do
       zoom"): como o alto do CorrerIA, o Olá e o título numa coluna, do tamanho deles, e os botões no resto, à direita, da
       altura dos dois. Sem lugar para os nomes (a tela estreita, o zoom), os botões ficam só com o ícone; sem lugar nem
       assim, vão para a linha de baixo. Nunca por cima do título. */
    .brand-head {
      display: grid;
      /* os botões ficam com o lugar deles só com o ícone (256 px): um título comprido quebra a linha */
      grid-template-columns: minmax(0, max-content) minmax(256px, 1fr);
      column-gap: 20px;
      align-items: start;
    }
    .brand-head > *,
    .brand-head > .head-row > * {
      grid-column: 1;
    }
    .brand-head > .head-row {
      display: contents;
    }
    .brand-head > .head-row > .top-acts {
      grid-column: 2;
      grid-row: 1 / span 4;
      justify-self: stretch;
      flex-wrap: wrap;
      justify-content: flex-end;
      align-content: flex-start;
      min-width: 0;
      container-type: inline-size;
    }
    @container (max-width: 380px) {
      .head-row > .top-acts .mic-top .top-lbl {
        display: none;
      }
      .head-row > .top-acts .mic-top {
        width: 44px;
        padding: 0;
        justify-content: center;
        border-radius: 50%;
      }
    }
    .top-acts {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: none;
    }
    .top-acts .btn {
      min-height: 40px;
      border-radius: var(--rv-r-ctl);
      padding: 0 16px;
    }
    .mic-top {
      margin: 0;
      width: 40px;
      height: 40px;
    }
    /* 2.109.0 (o PADROES.md; o dono: "quando aberto em tela grande os botões lá de cima pode deixar com labels e não só o
       ícone, vale para todos os apps"): o Conversar e o Falar com o nome */
    .top-acts .mic-top {
      display: inline-flex;
      align-items: center;
      margin: 0;
      height: 44px;
      width: auto;
      padding: 0 16px 0 12px;
      border-radius: var(--rv-r-ctl);
      gap: 8px;
      font: 600 14px/1 var(--rv-font, inherit);
      color: var(--rv-accent-ink, var(--rv-accent));
    }
    .top-acts .mic-top .top-lbl {
      display: inline;
    }
    /* the microphone goes with the actions (the one by the title is for the phone) */
    .head-row > .mic-top {
      display: none;
    }
    /* 2.108.3 (o PADROES.md: "cada seção principal é um cartão"; o dono: "no resolvia está sem bordas nas configs, o
       correria está excelente"): no computador também, cada seção é um cartão (antes, as seções ficavam soltas na página) */
    /* the small headings of the sections become titles */
    .page .panel > .overline {
      padding: 14px 0 10px;
      font-family: var(--rv-display);
      font-size: 22px;
      font-weight: 600;
      line-height: 1.15;
      letter-spacing: 0.005em;
      text-transform: none;
      color: var(--rv-text);
    }
    .grp-head,
    .grp-head.desk-only {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 0 12px; /* 2.121.0 (o dono: "os textos de cima estão muito perto das bordas") */
      border-bottom: 1px solid var(--rv-line);
    }
    .panel.grp.fechada > .grp-head {
      padding-bottom: 10px;
    }
    .grp-head .sec-ic {
      display: grid;
    }
    .grp-head h2 {
      flex: 1;
      min-width: 0;
      font-family: var(--rv-display);
      font-size: 20px;
      font-weight: 600;
      line-height: 1.2;
      letter-spacing: 0;
      text-transform: none;
      color: var(--rv-text);
    }
    .grp-head small {
      display: block;
      color: var(--rv-muted);
      font-size: 14px;
    }
    .sec-ic {
      place-items: center;
      flex: none;
      width: 38px;
      height: 38px;
      border-radius: 11px;
      background: var(--rv-accent-soft);
      color: var(--rv-accent-ink);
    }
    .sec-ic .i {
      width: 21px;
      height: 21px;
    }
    .list-card {
      padding: 13px 8px 14px;
      border-top: 0;
      border-bottom: 1px solid var(--rv-line);
      border-radius: 0;
      transition: background 0.15s;
    }
    .lc-title {
      font-size: 17px;
      font-weight: 500;
    }
    /* 2.111.0: os grupos um embaixo do outro, cada um com as listas em duas colunas (como os grupos do Buscar) */
    .groups.two {
      display: grid;
      gap: 18px;
    }
    .groups.two > .panel {
      margin: 0;
    }
    /* the notebook and, beside it, the numbers. 2.125.0 (o dono: "essas infos devem aparecer do lado do card bonitão ali no
       agora, igual o inventaria faz"): no Agora, o resumo numa coluna só, uma linha por fato. 2.177.0 (a revisão final dos 8
       apps, como no CronologIA, no GerencIA e no InventarIA): o Procurar e o Abrir/Fechar tudo numa linha inteira no alto;
       embaixo, a folha e o Resumo nas colunas dos cartões, os dois com a mesma altura */
    .home-top {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
      margin: 0 0 18px;
    }
    .page .home-top > .agora-linha,
    .page .home-top > .home-search {
      order: -1;
      grid-column: 1 / -1;
      margin: 0;
    }
    /* a folha inclinada não passa da coluna: os anéis no alto do Resumo, o canto de baixo no fim dele */
    .home-top > .hero {
      display: grid;
      margin: 20px 4px 6px;
    }
    .home-top > .hero > .hero-card {
      display: grid;
      align-content: center;
    }
    /* o número da folha cresce com ela, como no InventarIA */
    .home-top .hero-big {
      --alto: clamp(76px, 8vw, 104px);
    }
    /* 2.152.0: o resumo no cartão Resumo, sem a linha de cima (o título separa) nem a do fim */
    .home-top > .panel.home-resumo {
      display: block;
      margin: 0;
    }
    .home-top > .panel.home-resumo.fechada {
      align-self: start;
    }
    .home-resumo > .facts {
      margin: 0;
      border-top: 0;
    }
    .home-resumo .fact-row:last-child {
      border-bottom: 0;
    }
    .facts {
      display: grid;
      border-top: 1px solid var(--rv-line);
      container-type: inline-size;
    }
    .fact-row {
      display: grid;
      grid-template-columns: 150px minmax(0, 1fr) auto;
      gap: 12px;
      align-items: center;
      padding: 9px 0; /* o ícone de cada linha embaixo do ícone do título */
      border-bottom: 1px solid var(--rv-line);
    }
    .fact-row.go {
      cursor: pointer;
    }
    .fact-row dt {
      display: flex;
      align-items: center;
      gap: 12px;
      color: var(--rv-muted);
      font-size: 14px;
    }
    .fact-row .sec-ic {
      display: grid;
      width: 32px;
      height: 32px;
      border-radius: 9px;
    }
    .fact-row .sec-ic .i {
      width: 18px;
      height: 18px;
    }
    .fact-row .sec-ic.late {
      background: var(--rv-late-soft);
      color: var(--rv-late);
    }
    .fact-row .sec-ic.today {
      background: var(--rv-today-soft);
      color: var(--rv-today);
    }
    .fact-row dd {
      margin: 0;
      min-width: 0;
      overflow-wrap: break-word;
      font-weight: 500;
    }
    .fact-row .fv {
      font-family: var(--rv-display);
      font-size: 19px;
      font-weight: 600;
      text-align: right;
      white-space: nowrap;
    }
    .fact-row .fv.late {
      color: var(--rv-late);
    }
    /* estreito (perto de 1000 px): o que é vai na linha de baixo, embaixo do nome, para não virar «Le…» */
    @container (max-width: 420px) {
      .fact-row {
        grid-template-columns: minmax(0, 1fr) auto;
        row-gap: 0;
      }
      .fact-row dd:not(.fv) {
        grid-row: 2;
        grid-column: 1 / -1;
        padding-left: 44px;
      }
    }
    .page .home-search {
      margin-top: 22px;
      margin-bottom: 40px;
    }
    /* 2.115.0: a busca com o Abrir tudo e o Fechar tudo; com o Agrupar por embaixo, mais perto dele */
    .page .busca-linha.home-linha {
      margin: 22px 0 40px;
    }
    .page .busca-linha.home-linha:has(+ .alto-lista) {
      margin-bottom: 18px;
    }
    .panel.alto-lista + .groups {
      margin-top: 8px;
    }
    /* 2.117.0 (o dono: "se as opções aparecem na barra lateral na tela, não faz sentido aparecer no mais"): com a barra
       lateral à vista, os Gráficos e o Relatório só nela */
    .more-menu li.na-lateral {
      display: none;
    }
    /* 2.139.1: e o ‹ Mais dos Gráficos e do Relatório (abertos pela barra lateral, não pelo Mais) */
    .uplink.na-lateral {
      display: none;
    }
  }
  /* Falar: the microphone, with a ring that follows the voice */
  .voice {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 18px 8px 8px;
    text-align: center;
  }
  .voice-mic {
    position: relative;
    width: 96px;
    height: 96px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    box-shadow: 0 6px 22px var(--rv-accent-soft);
  }
  .voice-mic .i {
    position: relative;
    width: 40px;
    height: 40px;
  }
  .voice-ring {
    position: absolute;
    inset: -10px;
    border-radius: 50%;
    background: var(--rv-accent-soft);
    transform: scale(calc(0.85 + var(--lvl, 0) * 0.45));
    transition: transform 0.12s ease-out;
  }
  .voice.on .voice-ring {
    animation: rv-breathe 1.6s ease-in-out infinite;
  }
  @keyframes rv-breathe {
    50% {
      opacity: 0.6;
    }
  }
  .voice-state {
    font-family: var(--rv-display);
    font-size: 21px;
    font-weight: 600;
    margin-top: 6px;
  }
  .voice-time {
    color: var(--rv-muted);
    font-variant-numeric: tabular-nums;
  }
  .voice-hint {
    margin: 0;
    max-width: 34ch;
    color: var(--rv-muted);
    font-size: 14px;
    line-height: 1.45;
  }
  /* o dono: "a tela do falar pode ficar bem menor, para todos os apps": a janela do Falar (o _passoFalar) até 440 px,
     no meio, também quando é um passo da janela larga de adicionar (lá, sem o .larga); no celular, como antes */
  .sheet.falar {
    max-width: 440px;
  }
  /* the review after Falar: what was heard */
  .heard {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin: 4px 0 10px;
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--rv-surface-2);
    font-size: 15px;
    line-height: 1.4;
  }
  .heard .i {
    flex: none;
    width: 17px;
    height: 17px;
    margin-top: 2px;
    color: var(--rv-accent-ink);
  }

  /* Falar: the microphone at the top right of every screen */
  .head-row {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 26px;
  }
  .head-row .eyebrow {
    flex: 1;
    min-width: 0;
  }
  .top-lbl {
    display: none;
  }
  .mic-top {
    flex: none;
    width: 44px;
    height: 44px;
    margin: -6px -2px -6px 0;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .mic-top .i {
    width: 22px;
    height: 22px;
  }
  .mic-top:active {
    transform: scale(0.94);
  }

  /* Falar: the microphone at the top right of every screen */
  .head-row {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 26px;
  }
  .head-row .eyebrow {
    flex: 1;
    min-width: 0;
  }
  .mic-top {
    flex: none;
    width: 44px;
    height: 44px;
    margin: -6px -2px -6px 0;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .mic-top .i {
    width: 22px;
    height: 22px;
  }
  .mic-top:active {
    transform: scale(0.94);
  }

  /* the box of Agora: typing opens the search (Calendário › Lista) */
  .home-search {
    margin: 0 0 16px;
  }
  kbd {
    flex: none;
    font-size: 12px;
    font-weight: 500;
    line-height: 1;
    color: var(--rv-muted);
    border: 1px solid var(--rv-line-strong);
    border-bottom-width: 2px;
    border-radius: 5px;
    padding: 3px 6px;
    background: var(--rv-surface);
  }
  .home-search kbd {
    margin-right: 10px;
  }
  .side-link kbd {
    margin-left: auto;
  }
  @media (pointer: coarse) {
    kbd {
      display: none;
    }
  }
  .detail-head .mic-top {
    margin: 0;
  }
  /* ---------- one height, the same in every app of the family (50 px): buttons, fields, boxes of choice and the
     choices in buttons (the tabs of Configurações, Tema, the Prazo and the filters). Out of it: the buttons with only
     an icon, the tiles of the AI, the rows of the lists, the switches and the colors. */
  .btn,
  .btn.sm {
    min-height: 50px;
  }
  .select,
  .field textarea,
  .field input[type="text"],
  .field input.num,
  .search-box {
    min-height: 50px;
  }
  .seg {
    min-height: 50px;
    align-items: stretch;
  }
  .seg button {
    padding-top: 0;
    padding-bottom: 0;
  }
  .pick,
  .chip-row.grid .pick,
  .filters .pick {
    min-height: 50px;
  }
  .chip-row.grid .pick,
  .filters .pick {
    padding-top: 6px;
    padding-bottom: 6px;
  }
  /* Adicionar item…: the box of 50, with the + inside */
  .quick form {
    min-height: 50px;
    padding: 3px 4px 3px 16px;
  }
  .quick input {
    padding: 0;
    align-self: stretch;
  }
  .quick .add-btn {
    width: 40px;
    height: 40px;
    border-radius: 12px;
  }

  /* 2.65.0 (padrão da família): toda linha com título tem o ícone antes dele; entre as opções de uma seção não há linha
     (o ícone marca onde cada uma começa); as listas de dados (com o quadradinho do ícone) continuam com a linha */
  .label:has(> .lbl-ic), .flabel:has(> .lbl-ic) {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .lbl-ic {
    flex: none;
    width: 18px;
    height: 18px;
    color: var(--rv-accent-ink, var(--rv-accent));
  }
  .row .grow:has(> .label > .lbl-ic) > .hint {
    padding-left: 26px;
    white-space: normal;
  }
  .panel > .row:not(:has(> .tile)):not(:has(> .em-icon)) {
    border-top: 0;
  }
  /* as sub-opções (o estado das Recompensas, a IA do Usar IA, o Horário, o Quem recebe e o Testar do Avisar no
     celular): num quadro recuado, logo abaixo da chave, para ver de qual opção são */
  .sub-op {
    padding: 0 0 14px 26px;
  }
  .sub-box {
    padding: 12px 14px 14px;
    border: 1px solid var(--rv-line);
    border-radius: 14px;
    background: var(--rv-surface-2);
  }
  .sub-box > .ai-state {
    padding: 0;
    background: none;
  }
  .sub-box > .field:first-child,
  .sub-box > .alert-when:first-child .field {
    margin-top: 0;
  }
  .sub-box .steps-box {
    margin-top: 14px;
  }
  @media (max-width: 360px) {
    .sub-op {
      padding-left: 10px;
    }
    .sub-box {
      padding: 10px;
    }
  }
  /* o título de cada tela e de cada janela com o ícone */
  .page-title:has(> .page-ic) {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .page-title > .page-ic,
  .detail-head > .page-ic {
    flex: none;
    width: 44px;
    height: 44px;
    border-radius: 12px;
  }
  /* 2.107.5 (PADROES.md, «O alto das telas»): a tela de uma lista com a linha do app no alto e o ícone dela num quadrado */
  .detail-head > .page-ic {
    margin: 2px 4px 0 0;
    background: var(--cs);
    color: var(--ci);
  }
  .detail-head > .page-ic .i {
    width: 23px;
    height: 23px;
  }
  .brand-head.list-brand {
    margin-bottom: 10px;
  }
  .page-title > .page-ic .i {
    width: 23px;
    height: 23px;
  }
  .sheet-head h3:has(> .sh-ic) {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .sh-ic {
    flex: none;
    width: 32px;
    height: 32px;
    padding: 7px;
    border-radius: 9px;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink, var(--rv-accent));
  }
  /* os botões de texto (Limpar, Todos, Nenhum, Ver IA…) com o ícone antes */
  .text-btn:has(> .i) {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .text-btn > .i {
    width: 18px;
    height: 18px;
    flex: none;
  }
  .text-btn.inline:has(> .i) {
    display: inline-flex;
    vertical-align: middle;
  }
  .pick > .i + span {
    min-width: 0;
  }
  .sub-box.sensor-list {
    padding: 4px 14px;
  }
  .sub-box.sensor-list > .sensor-row:first-child {
    border-top: 0;
  }
  .sub-box .sensor-row code {
    background: var(--rv-bg);
    overflow-wrap: anywhere;
  }
  .sub-box > .ai-actions {
    margin-top: 12px;
  }
  /* Opções › Repetição: as tarefas que se repetem no quadro da chave (2.94.1) */
  .sub-box.rep-list {
    padding: 4px 14px;
  }
  .sub-tit {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 0 8px;
    font-size: 15px;
    font-weight: 600;
  }
  .sub-tit > span {
    flex: 1;
    min-width: 0;
  }
  .sub-tit > small {
    font-size: 13px;
    font-weight: 600;
    color: var(--rv-muted);
  }
  .sub-tit + .row,
  .sub-tit + [data-resultados] > .row:first-child,
  .sub-tit + .panel-lead {
    border-top: 0;
  }
  .sub-box.rep-list > .panel-lead {
    margin: 0 0 10px;
  }
  .sub-box.rep-list .row {
    gap: 12px;
  }
  .sub-box.rep-list .row .tile {
    width: 34px;
    height: 34px;
    border-radius: 10px;
  }
  .sub-box.rep-list .row .tile .i {
    width: 18px;
    height: 18px;
  }
  .sub-box.rep-list .row .hint {
    white-space: normal;
  }

  /* 2.110.0: no computador, o foco do teclado aparece nas escolhas das janelas (as setas andam entre elas) */
  .sheet:focus {
    outline: none;
  }
  .sheet button:focus-visible,
  .sheet [role="radio"]:focus-visible {
    outline: 2px solid var(--rv-accent);
    outline-offset: 2px;
  }

  /* 2.124.0 (o PADROES.md, «O contorno do foco só com o teclado»; o dono: "percebi que o foco em vários campos fica muito
     estranho"): o contorno só com o teclado (o data-foco="teclado" que o teclas.js põe no host), na cor do app, 2 px, com os
     cantos do próprio elemento; nas linhas de lista, por dentro. Com o mouse e o dedo, e no foco que o app põe de volta
     depois de desenhar a tela, nada (o campo de texto fica com a borda dele). */
  .more-row:focus-visible,
  .list-card:focus-visible,
  .side-link:focus-visible,
  .side-list:focus-visible,
  .eq-row:focus-visible,
  .item.selecting:focus-visible,
  .grp-h:focus-visible {
    outline-offset: -2px;
  }
  .it-text:focus-visible {
    outline-offset: 4px;
    border-radius: 6px;
  }
  :host(:not([data-foco="teclado"])) :focus-visible,
  :host(:not([data-foco="teclado"])) .switch input:focus-visible + .track {
    outline: none !important;
  }

  /* 2.124.0 (o dono: "pq o relatório do inventaria trás e deixa o menu lateral…"; "Igual ao InventarIA"): a tela do
     Relatório, como a do InventarIA: a lista e o Baixar PDF lado a lado, e o relatório embaixo (o <rel-corpo>) */
  /* 2.150.0 (o dono, com os prints do Relatório daqui e do CorrerIA: "veja o relatório do correria os campos se expandem na
     largura… faz igual do correria que ficou top"): as escolhas num cartão (.panel.rep-tools), na largura toda dele, sem o
     limite de 280 px de cada uma */
  /* 2.177.1: o que se escolhe no cartão do Filtros (.panel.alto-lista) e, embaixo, o Baixar PDF: a largura toda no celular,
     280 px à direita no computador */
  .rep-tools {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
    margin: 0;
  }
  .rep-tools > .panel.alto-lista {
    margin-bottom: 0;
  }
  .rep-fil {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
  .rep-fil > .field {
    margin-bottom: 0;
  }
  /* 2.176.0: o cartão que vem no lugar do relatório (não carregou, os dados não abriram) */
  .rep-tools + .panel {
    margin-top: 18px;
  }
  .rep-tools .btn {
    justify-content: center;
    min-width: 0;
    text-decoration: none;
  }
  /* 2.149.0: o Mostrar itens (o do InventarIA): um botão com contorno, o nome à esquerda e a chave à direita; ao lado do
     Baixar PDF, embaixo da lista; no computador, os três numa linha, do mesmo tamanho, até 280 px cada (o PADROES.md).
     2.182.1: embaixo dos botões das listas, na largura do cartão */
  .rep-tools .btn.rep-sw {
    justify-content: space-between;
    gap: 10px;
    padding: 0 12px 0 14px;
    cursor: pointer;
  }
  .rep-sw-l {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  @media (min-width: 1000px) {
    .rep-tools > .btn {
      justify-self: end;
      width: 280px;
    }
  }
  rel-corpo {
    display: block;
    margin-top: 18px;
  }

  /* 2.134.1 (o dono, com o print do alto: "os botoes tem tamanhos diferentes (altura diferente)"): no computador, o
     Conversar, o Falar e os outros botões redondos do alto com 50 px, a altura do Adicionar (o PADROES.md, «uma altura
     só»); sem o nome, o círculo também com 50. O nome de todos com a mesma letra (14 px, peso 600) e, no Adicionar, o texto
     branco no laranja (o .btn.sm, que vem depois do .btn.nova, deixava o texto escuro) */
  @media (min-width: 1000px) {
    .top-acts .mic-top {
      height: 50px;
      min-width: 50px;
      font-size: 14px;
      font-weight: 600;
      line-height: 1;
    }
  }
  .btn.nova.sm {
    color: #fff;
  }
  /* 2.137.0 (o PADROES.md, «Espaçamentos»; o dono: "espaçamentos devem ter um padrão"): entre dois blocos de uma tela, 18 px
     (a busca, o cartão do Filtros e do Agrupar por, as abas, cada cartão); a linha sem cartão (a da contagem com o
     Selecionar, a do Abrir tudo sozinha), a 8 px do bloco de cima e do de baixo, porque os botões dela já têm o respiro */
  .panel.alto-lista {
    margin-bottom: 18px;
  }
  .panel.alto-lista + .groups {
    margin-top: 0;
  }
  .page > .res-head {
    margin: -10px 2px 8px;
  }
  .page > .dobrar-linha {
    margin: -10px 0 8px;
  }
  .tabs-wrap {
    margin-bottom: 18px;
  }
  .page > .progress {
    margin-bottom: 18px;
  }
  @media (max-width: 999px) {
    .hero {
      margin-bottom: 24px;  /* a folha inclinada: o canto mais baixo fica a 18 px da busca */
    }
  }

  /* 2.138.0 (o dono, com o print da tela de uma lista: "Gostei dessa linha abaixo do título principal lá em cima, só pode
     tirar aquele texto onde 4 resolvidos, coloca esse divisor do título em todos os apps"; o PADROES.md, «O alto das
     telas»): embaixo do título, a linha de 6 px, com os cantos redondos, no cinza dos campos, na largura toda; na tela de
     uma lista, ela é a barra do que já foi resolvido. */
  .page > .brand-head:not(.list-brand)::after {
    content: "";
    display: block;
    grid-column: 1 / -1;
    height: 6px;
    margin-top: 14px;
    border-radius: 3px;
    background: var(--rv-surface-2);
  }
  .page > .progress {
    display: block;
    margin: 14px 0 18px;
  }
  .page > .progress .bar {
    display: block;
    height: 6px;
    margin: 0;
    border-radius: 3px;
  }

  /* 2.138.0 (o dono, com o print de Minhas listas: "Cards feios ali e com espaçamentos errados"): o título de cada grupo
     de Minhas listas igual ao dos grupos de Tarefas (o PADROES.md, «Cada grupo é um cartão»): o ícone num quadrado de 36 px
     na cor do app, o nome em 20 px condensado, quantas listas e a seta, também no celular; fechado, o mesmo respiro em cima
     e embaixo. */
  .panel.grp > .grp-head,
  .panel.grp > .grp-head.desk-only {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid var(--rv-line);
  }
  .panel.grp.fechada > .grp-head {
    padding: 12px 0;
    border-bottom: 0;
  }
  .panel.grp > .grp-head .sec-ic {
    display: grid;
    place-items: center;
    flex: none;
    width: 36px;
    height: 36px;
    border-radius: 11px;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .panel.grp > .grp-head .sec-ic .i {
    width: 18px;
    height: 18px;
  }
  .panel.grp > .grp-head h2 {
    flex: 1;
    min-width: 0;
    margin: 0;
    font-family: var(--rv-display);
    font-size: 20px;
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: 0;
    text-transform: none;
    color: var(--rv-text);
  }
  .panel.grp > .grp-head small {
    display: block;
    flex: none;
    color: var(--rv-muted);
    font-size: 14px;
  }
  .panel.grp > .grp-head::after {
    margin-left: 0;
  }

  :host {
    accent-color: var(--rv-accent, #FF5A4F);
  }
  @media (prefers-reduced-motion: no-preference) {
    :host { interpolate-size: allow-keywords; }
    .toast { transition: opacity 0.16s ease-out, translate 0.16s ease-out; }
    @starting-style { .toast { opacity: 0; translate: 0 8px; } }
  }
  :is(input, select, textarea):focus-visible { scroll-margin-top: 20px; }
  /* 2.177.0 (RE-T34): só o título da tela e o da janela; num cartão, ele quebrava com um terço da linha livre */
  h1, h3.display { text-wrap: balance; }
  p, .lead, .help, .hint, .g-empty { text-wrap: pretty; }
  :is(.badge, .g-n) { text-box: trim-both cap alphabetic; }
  @supports (container-type: scroll-state) {
    .tabs-wrap { container-type: scroll-state; container-name: sticky-bar; }
    @container sticky-bar scroll-state(stuck: top) {
      .more-tabs { box-shadow: 0 6px 18px color-mix(in srgb, #000 20%, transparent); }
    }
  }
  .sr-only { position: absolute !important; width: 1px !important; height: 1px !important; margin: -1px !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; border: 0 !important; }
  .skeleton[aria-busy="true"] {
    --skeleton-tone: color-mix(in oklab, var(--rv-surface) 86%, var(--rv-text));
    --skeleton-highlight: color-mix(in oklab, var(--rv-surface) 74%, var(--rv-text));
  }
  .skeleton[aria-busy="true"] .skel-bar {
    border-radius: 10px;
    background: linear-gradient(90deg, var(--skeleton-tone) 25%, var(--skeleton-highlight) 50%, var(--skeleton-tone) 75%);
    background-size: 200% 100%;
    animation: skel-shimmer 1.4s ease-in-out infinite;
  }
  .skeleton[aria-busy="true"] .skel-bar { height: 14px; margin: 10px 0; }
  @keyframes skel-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
  @media (prefers-reduced-motion: reduce) {
    .skeleton[aria-busy="true"] .skel-bar { animation: none; background: var(--skeleton-tone); }
  }
  @media (forced-colors: active) {
    :focus-visible { outline: 2px solid Highlight !important; outline-offset: 2px; }
    .btn, .panel, .chip, .tab { border: 1px solid ButtonBorder; }
    .tab.on, .chip.on, .btn.pri { border: 2px solid Highlight; }
    .skeleton[aria-busy="true"] { --skeleton-tone: GrayText; --skeleton-highlight: GrayText; }
    .skeleton[aria-busy="true"] .skel-bar { forced-color-adjust: none; }
  }
  input[type="checkbox"][switch] { accent-color: var(--rv-accent); }
  input[type="checkbox"][switch]:focus-visible { outline: 3px solid var(--rv-accent); outline-offset: 3px; }
  .g-svg, .g-bars, .chart-svg { content-visibility: auto; contain-intrinsic-size: auto none auto 220px; }
  [data-offscreen="true"], [data-offscreen="true"] * { animation-play-state: paused !important; }
  /* A janela aberta não rola a tela de trás */
  dialog:modal { overscroll-behavior: contain; }
  dialog::backdrop { overflow: hidden; overscroll-behavior: contain; }
  
  /* 40 px para o dedo (o tests/regua.py confere): a área do toque cresce em volta do que é pequeno, sem mudar o desenho */
  @media (max-width: 999.98px), (pointer: coarse) {
    :where(.brand.marca, .pick, .chat-ed-open, .uso-ult > summary, .uso-onde > summary, .ronda-ult > summary, .text-btn, .row > button.grow, .dobrar-tudo.dt-cab) { position: relative; }
    :where(.brand.marca, .pick, .chat-ed-open, .uso-ult > summary, .uso-onde > summary, .ronda-ult > summary, .text-btn, .row > button.grow, .dobrar-tudo.dt-cab)::before { content: ""; position: absolute; left: 50%; top: 50%; width: max(100%, 40px); height: max(100%, 40px); transform: translate(-50%, -50%); }
    .field.dobravel > .flabel { padding-block: 10px; margin-block: -10px; }
  }
`;var wr=["dom","seg","ter","qua","qui","sex","s\xE1b"],bc={mensagem:"Mensagens",fotos:"Fotos",sugestao:"Sugest\xF5es",conversa:"Conversa por chat",anexo:"Anexos",arquivo:"Arquivos pelo CorrerIA"},yr={erro:"erro",cota:"recusado pelo limite",formato:"resposta fora do formato"},bt=o=>String(o).padStart(2,"0"),eo=o=>`${o.getFullYear()}-${bt(o.getMonth()+1)}-${bt(o.getDate())}`,Ya=o=>{let[e,t,a]=o.split("-").map(Number);return new Date(e,t-1,a)},xc=o=>c`<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||"")}</svg>`,qr=c`<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>`,Cr=o=>String(Math.round(o*10)/10).replace(".",","),_c=o=>c`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||"")}</svg>`,wc=(o,e)=>c`<div class="uso-sub">${_c(o)}<span>${e}</span></div>`,Zs=(o,e)=>c`<div class="uso-tile din"><span class="k">${o}</span>${e>0&&e<.01?c`<span class="v">US$\u00a00</span><span class="s">menos de 1 centavo</span>`:c`<span class="v">US$\u00a0${(Math.round((e||0)*100)/100).toFixed(2).replace(".",",")}</span>`}</div>`,$r=o=>o>=1e3?`${Cr(o/1e3)} mil`:String(Math.round(o||0)),kr=o=>`${o} ${o===1?"pedido":"pedidos"}`,la={"correria.claude":"Claude pelo CorrerIA","correria.gemini":"Gemini pelo CorrerIA"},Ga=o=>la[o]||String(o||"").replace(/^[^.]*\./,"").split("_").map(e=>e==="ai"?"AI":e.charAt(0).toUpperCase()+e.slice(1)).join(" "),yc=(o,e={})=>la[o]||e[o]||Ga(o)||"padr\xE3o do Home Assistant",$c=o=>`US$\xA0${(o>=.01?o.toFixed(2):o.toFixed(4)).replace(".",",")}`,kc=(o,e)=>{let t=new Date(o);if(!Number.isFinite(t.getTime()))return"";let a=`${bt(t.getHours())}:${bt(t.getMinutes())}`;return eo(t)===eo(e)?`hoje ${a}`:`${bt(t.getDate())}/${bt(t.getMonth()+1)} ${a}`},Ka=(o,e)=>c`<a href=${o} target="_blank" rel="noopener">${e}</a>`,Ac=[[/google|gemini/,()=>c`Gemini: veja o consumo e o limite no ${Ka("https://aistudio.google.com/","Google AI Studio")}, em Dashboard › Usage. O saldo fica em Billing.`],[/openai|chatgpt|gpt/,()=>c`OpenAI: veja o consumo e o custo em ${Ka("https://platform.openai.com/usage","platform.openai.com/usage")}.`],[/anthropic|claude/,()=>c`Claude: veja o consumo e o custo no ${Ka("https://platform.claude.com/usage","Claude Console")}. O saldo fica em ${Ka("https://platform.claude.com/settings/billing","Billing")}.`]],Ar=!1,Sr=null,Sc="(min-width: 1000px)";function qc(o,e={}){let t=o.filter(s=>!la[s]).map(s=>`${s} ${e[s]||""}`).join(" ").toLowerCase(),a=Ac.filter(([s])=>s.test(t)).map(([,s])=>c`<p class="uso-note">${s()}</p>`);return o.some(s=>la[s])&&a.push(c`<p class="uso-note">Claude e Gemini pelo CorrerIA: o consumo e o custo ficam no Uso da IA do CorrerIA; o limite de cada app, em Chaves para os apps.</p>`),a.length?c`<details class="uso-ult uso-onde" ?open=${Ar} @toggle=${s=>Ar=s.target.open}>
    <summary>${qr}${xc("info")}Onde ver o consumo e o saldo</summary>
    ${a}
  </details>`:u}function Er({u:o,day:e,onDay:t,head:a,app:s,using:i="",names:r={},kinds:n={}}){let l=$=>n[$]||bc[$]||$;if(!o||!o.hoje)return c`<div class="panel uso-panel" id="uso-ia">${a}<p class="panel-lead">Carregando…</p></div>`;let d=new Date,p=eo(d),h=$=>$.cota?c`<span class="s alert">${$.cota} ${$.cota>1?"recusados":"recusado"} pelo limite</span>`:$.erros?c`<span class="s alert">${$.erros} com erro</span>`:c`<span class="s">≈ ${$r($.tokens)} tokens</span>`,m=($,R)=>c`<div class="uso-tile"><span class="k">${$}</span><span class="v">${R.chamadas||0}</span>${h(R)}</div>`,g=o.dias||[],x=Math.max(1,...g.map($=>$.chamadas||0)),_=g.find($=>$.dia===e)||g.find($=>$.dia===p)||{dia:p,chamadas:0,erros:0,cota:0},w=$=>$.dia===p?"hoje":wr[Ya($.dia).getDay()],f=[].concat(i).filter(Boolean),S=f.length&&f.every($=>la[$])?f:[...Object.keys(o.mes&&o.mes.ias||{}),...Object.keys(o.semana&&o.semana.ias||{}),...f].filter(Boolean),q=o.ultimas||[];return c`<div class="panel uso-panel" id="uso-ia">
    ${a}
    <div class="uso-cols"><div class="uso-hist">
    <div class="uso-tiles">${m("Hoje",o.hoje)}${m("7 dias",o.semana)}${m("Este m\xEAs",o.mes)}</div>
    <div class="uso-chart" role="group" aria-label="Pedidos à IA nos últimos 7 dias">
      ${g.map($=>{let R=$.chamadas?Math.max(4,Math.round($.chamadas/x*100)):0;return c`<button type="button" class="uso-bar ${$.dia===p?"today":""}" aria-pressed=${$.dia===_.dia?"true":"false"} aria-label="${w($)}: ${kr($.chamadas)}" @click=${()=>t($.dia)}><i style="height:${R}%"></i></button>`})}
    </div>
    <div class="uso-days" aria-hidden="true">${g.map($=>c`<span>${w($)}</span>`)}</div>
    ${_.dia===p?u:c`<p class="uso-cap" aria-live="polite">${wr[Ya(_.dia).getDay()]}, ${bt(Ya(_.dia).getDate())}/${bt(Ya(_.dia).getMonth()+1)}: <b>${kr(_.chamadas)}</b>${_.erros?`, ${_.erros} com erro`:""}${_.cota?`, ${_.cota} ${_.cota>1?"recusados":"recusado"} pelo limite`:""}.</p>`}
    ${o.mes&&o.mes.custo_usd>0?c`${wc("wallet","Custo pelo CorrerIA")}
          <div class="uso-tiles">${Zs("Hoje",o.hoje.custo_usd)}${Zs("7 dias",o.semana&&o.semana.custo_usd)}${Zs("Este m\xEAs",o.mes.custo_usd)}</div>`:u}
    ${qc(S,r)}
    </div><div class="uso-cons">
    <details class="uso-ult" ?open=${Sr??(typeof matchMedia=="function"&&matchMedia(Sc).matches)} @toggle=${$=>Sr=$.target.open}>
      <summary>${qr}<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>Últimos pedidos${q.length?` (${q.length})`:""}</summary>
      <ul>
        ${q.length?q.map($=>c`<li><b>${l($.tipo)}</b><span>${yc($.ia,r)}</span>${yr[$.resultado]?c`<span class="r-err">${yr[$.resultado]}</span>`:u}
                <span class="t">${Cr($.segundos)} s · ≈ ${$r($.tokens)} tokens${$.imagens?` \xB7 ${$.imagens} ${$.imagens>1?"imagens":"imagem"}`:""}${$.custo_usd>0?` \xB7 ${$c($.custo_usd)}`:""} · ${kc($.quando,d)}</span></li>`):c`<li>Nenhum pedido.</li>`}
      </ul>
    </details>
    </div></div>
  </div>`}var Mr=`
  .uso-tiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; padding: 4px 0 12px; }
  .uso-sub + .uso-tiles { padding: 0; }
  .uso-tile.din .v { font-size: 20px; white-space: nowrap; }
  /* the owner, with the prints of the CronologIA and the ResolvIA: \xABo inventaria est\xE1 certo\xBB: the tiles with a border on the
     card, the bars in gray and the chosen day in the color of the app, like the InventarIA and the GerencIA */
  .uso-tile { background: var(--rv-surface); border: 1px solid var(--rv-line); border-radius: 12px; padding: 10px 12px; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .uso-tile .k { font-size: 13px; color: var(--rv-muted); }
  .uso-tile .v { font-family: var(--rv-display); font-weight: 700; font-size: 30px; line-height: 1.05; color: var(--rv-text); font-variant-numeric: tabular-nums; }
  .uso-tile .s { font-size: 13px; color: var(--rv-muted); line-height: 1.3; }
  .uso-tile .s.alert { color: var(--rv-late); font-weight: 600; }
  /* num celular de 320 px, o \xABUS$ 0,43\xBB cabe na caixinha */
  @media (max-width: 360px) {
    .uso-tile { padding: 10px 8px; }
    .uso-tile.din .v { font-size: 17px; }
  }
  .uso-chart { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 2px; align-items: end; height: 118px; padding-top: 6px; border-bottom: 1px solid var(--rv-line); }
  .uso-bar { display: flex; flex-direction: column; justify-content: flex-end; align-items: center; height: 100%; background: none; border: 0; padding: 0 4px; cursor: pointer; -webkit-tap-highlight-color: transparent; }
  .uso-bar i { display: block; width: 100%; max-width: 24px; min-height: 2px; border-radius: 4px 4px 0 0; background: color-mix(in srgb, var(--rv-muted) 50%, transparent); transition: background 0.15s; }
  .uso-bar[aria-pressed="true"] i { background: var(--rv-accent); }
  .uso-bar:focus-visible { outline: 2px solid var(--rv-accent); outline-offset: 2px; border-radius: 4px; }
  .uso-days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 2px; font-size: 12px; color: var(--rv-muted); text-align: center; padding-top: 4px; }
  .uso-cap { font-size: 13.5px; color: var(--rv-muted); margin: 0; padding: 8px 0 10px; }
  .uso-cap b { color: var(--rv-text); font-weight: 600; }
  /* each part with its small title (like the CorrerIA): 16 px above it, 8 px below; no list touches a paragraph */
  .uso-sub { display: flex; align-items: center; gap: 8px; margin: 16px 0 8px; font-size: 14px; font-weight: 600; color: var(--rv-text); }
  .uso-sub .i { flex: none; width: 18px; height: 18px; color: var(--rv-accent-ink, var(--rv-accent)); }
  /* like the CorrerIA (.uso-ult): the last thing in the card; the arrow (turns when open) and the clock before the name */
  .uso-ult { margin: 10px 0 0; padding: 0 0 10px; }
  .uso-ult summary { display: inline-flex; align-items: center; gap: 6px; padding: 6px 0; color: var(--rv-accent-ink); font-weight: 600; cursor: pointer; list-style: none; }
  .uso-ult summary::-webkit-details-marker { display: none; }
  .uso-ult summary .ic-s { width: 17px; height: 17px; flex: none; transition: transform 0.15s; }
  .uso-ult[open] summary > .ic-s:first-child { transform: rotate(90deg); }
  .uso-ult ul { list-style: none; margin: 4px 0 0; padding: 0; }
  .uso-ult li { display: flex; flex-wrap: wrap; gap: 2px 10px; align-items: baseline; padding: 8px 0; border-top: 1px solid var(--rv-line); font-size: 14px; color: var(--rv-muted); }
  .uso-ult li b { color: var(--rv-text); font-weight: 600; }
  .uso-ult li .r-err { color: var(--rv-late); font-weight: 600; }
  .uso-ult li .t { flex-basis: 100%; font-size: 13px; }
  @media (prefers-reduced-motion: reduce) { .uso-ult summary .ic-s, .uso-bar i { transition: none; } }
  .uso-note { font-size: 13px; line-height: 1.5; color: var(--rv-muted); margin: 10px 0 0; }
  /* the fold of the notes right above the \xDAltimos pedidos: one under the other, like a list */
  .uso-onde { padding-bottom: 4px; } /* o toque de 40 px de cada linha, sem uma entrar na outra */
  .uso-onde[open] { padding-bottom: 6px; }
  .uso-hist:has(> .uso-onde) + .uso-cons > .uso-ult { margin-top: 0; }
  /* the owner: "Uso da IA \u2026 em uma linha s\xF3 ela inteira separando hist\xF3rico e consultas em 2 colunas": on the computer, the card
     takes the whole width of the Configura\xE7\xF5es (.cfg-pares) and, inside, the history on the left and the \xDAltimos pedidos on
     the right, 18 px apart */
  @media (min-width: 1000px) {
    .cfg-pares .uso-panel { grid-column: 1 / -1; }
    .uso-cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; align-items: start; }
    .uso-hist, .uso-cons { min-width: 0; }
    .uso-cons > .uso-ult, .uso-hist:has(> .uso-onde) + .uso-cons > .uso-ult { margin-top: 0; }
    .uso-cons > .uso-ult > summary { padding-top: 0; }
  }
  .uso-onde .uso-note:first-of-type { margin-top: 4px; }
  .uso-note + .uso-note { margin-top: 4px; }
  .uso-note a { color: var(--rv-accent-ink); }
  .uso-note code { font-size: 12px; }
`;var Or={mensagem:"Ler mensagem colada",fotos:"Ler fotos e PDF",anexo:"Ler anexo da tarefa",arquivo:"Ler arquivo pelo CorrerIA",sugestao:"Sugest\xF5es de tarefas para come\xE7ar",voz:"Passar a fala para texto",conversa:"Conversa por chat"};var Cc=/[̀-ͯ]/g,Tr=o=>o.normalize("NFD").replace(Cc,"").toLowerCase()||o.toLowerCase(),Qa=o=>[...String(o||"")].map(Tr).join("");function Ec(o,{room:e=null,query:t=""}={}){let a=Qa(t).split(/\s+/).filter(Boolean),s=l=>Qa(`${l.nome} ${l.zona||""} ${l.roomName||""}`),i=l=>a.every(d=>s(l).includes(d)),r=l=>{if(!a.length)return 0;let d=Qa(l.nome);return d.startsWith(a[0])?0:d.includes(a[0])?1:2},n=o.filter(i).sort((l,d)=>r(l)-r(d)||l.nome.localeCompare(d.nome,"pt-BR"));return e?{inRoom:n.filter(l=>l.roomId===e),others:a.length?n.filter(l=>l.roomId!==e):[]}:{inRoom:[],others:a.length?n:[]}}function Mc(o,e,t){let a=Qa(t).split(/\s+/).filter(Boolean)[0];if(!a)return e;let s=[...e],i=s.map(Tr),r=-1,n=-1;for(let l=0;l<s.length&&r<0;l++){let d="";for(let p=l;p<s.length;p++){if(d+=i[p],d===a){r=l,n=p+1;break}if(!a.startsWith(d))break}}return r<0?e:o`${s.slice(0,r).join("")}<mark>${s.slice(r,n).join("")}</mark>${s.slice(n).join("")}`}function ca({lit:o,icon:e,items:t,room:a=null,roomName:s="",value:i=null,query:r="",more:n=!1,onQuery:l,onPick:d,onMore:p,onRemove:h,onAdd:m,adding:g=!1,autofocus:x=!1,bens:_=!1}){let{html:w,nothing:f}=o,S=(R,T)=>w`<div class="eq-sel">
      <span class="eq-ic">${e("package")}</span>
      <span class="eq-tx"><b>${R.nome}</b><small>${[R.zona,R.roomName].filter(Boolean).join(" \xB7 ")||"Sem c\xF4modo"}</small></span>
      <button type="button" class="icon-btn mini" aria-label="Tirar ${R.nome}" @click=${T}>${e("x")}</button>
    </div>`;if(Array.isArray(i)){let R=i.map(O=>t.find(se=>se.id===O)).filter(Boolean),T=R.map(O=>S(O,()=>h(O.id)));if(R.length&&!g)return w`<div class="eq-pick">${T}<button type="button" class="eq-more eq-add" @click=${()=>m()}>${e("plus")}${_?"Outro bem":"Outro equipamento"}</button></div>`;let E=t.filter(O=>!i.includes(O.id));return w`<div class="eq-pick">${T}${$(E,R.length>0||x)}</div>`}let q=i?t.find(R=>R.id===i):null;if(q)return S(q,()=>d(null));return $(t,x);function $(R,T){let{inRoom:E,others:O}=Ec(R,{room:a,query:r}),se=n||!p?1/0:10,k=(A,V)=>w`<button type="button" class="eq-row" data-resultado @click=${()=>d(A.id)}>
    <span class="eq-ic">${e("package")}</span>
    <span class="eq-tx"><b>${Mc(w,A.nome,r)}</b>${[A.zona,V?A.roomName:""].filter(Boolean).length?w`<small>${[A.zona,V?A.roomName:""].filter(Boolean).join(" \xB7 ")}</small>`:f}</span>
  </button>`,L=E.slice(0,se),j=O.slice(0,Math.max(0,se-L.length)),G=E.length+O.length-L.length-j.length,I=f;return!r&&!a?I=w`<p class="eq-hint">Escolha o cômodo ou busque entre ${R.length} ${R.length===1?"equipamento":"equipamentos"}.</p>`:!r&&a&&!E.length?I=w`<p class="eq-hint">${_?"Nenhum bem no InventarIA.":`Nenhum equipamento em ${s}. Busque nos outros c\xF4modos.`}</p>`:r&&!E.length&&!O.length&&(I=w`<p class="eq-hint">Nada com esse nome. Tente outra palavra.</p>`),w`<div class="eq-pick">
    <label class="eq-search">${e("search")}<input type="search" .value=${r} placeholder="Procurar" aria-label=${a?`Procurar em ${s}`:"Procurar equipamento"} ?autofocus=${T} @input=${A=>l(A.target.value)} /></label>
    <div class="eq-res" data-resultados>
    ${L.length?w`<div class="eq-list">${L.map(A=>k(A,!1))}</div>`:f}
    ${j.length?w`${a?w`<div class="eq-head">Em outros cômodos</div>`:f}<div class="eq-list">${j.map(A=>k(A,!0))}</div>`:f}
    </div>
    ${G>0?w`<button type="button" class="eq-more eq-ver" @click=${()=>p()}>${e("chevron-down")}Ver mais (${G})</button>`:f}
    ${I}
  </div>`}}var Ir=`
  .eq-pick { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .eq-search { display: flex; align-items: center; gap: 10px; padding: 0 14px; min-height: 50px; box-sizing: border-box; border-radius: 12px; border: 1px solid var(--rv-line-strong, var(--rv-line)); background: var(--rv-surface-2, var(--rv-input-bg, transparent)); color: var(--rv-muted); }
  .eq-search:focus-within { border-color: var(--rv-accent); }
  .eq-search .i { width: 18px; height: 18px; flex: none; }
  .eq-search input { flex: 1; min-width: 0; border: 0 !important; outline: 0; background: none !important; padding: 12px 0 !important; font: inherit; font-size: 16px; color: var(--rv-text); box-shadow: none !important; }
  .eq-search input::-webkit-search-cancel-button { filter: grayscale(1); }
  .eq-res { display: contents; }
  .eq-list { display: grid; border: 1px solid var(--rv-line); border-radius: 14px; overflow: hidden; }
  .eq-row { display: flex; align-items: center; gap: 12px; width: 100%; padding: 10px 12px; text-align: left; border-top: 1px solid var(--rv-line); background: none; color: var(--rv-text); }
  .eq-row:first-child { border-top: 0; }
  .eq-row:active { background: var(--rv-accent-soft); }
  .eq-ic { width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; flex: none; background: color-mix(in srgb, var(--rv-muted) 14%, transparent); color: var(--rv-text-2, var(--rv-muted)); }
  .eq-ic .i { width: 18px; height: 18px; }
  .eq-tx { display: flex; flex-direction: column; min-width: 0; flex: 1; }
  .eq-tx b { font-weight: 600; font-size: 15px; overflow-wrap: break-word; }
  .eq-tx small { font-size: 13px; color: var(--rv-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .eq-tx mark { background: none; color: var(--rv-accent-ink); font-weight: 700; }
  .eq-head { font-size: 14px; font-weight: 500; line-height: 1.3; color: var(--rv-text-2); padding: 4px 2px 0; }
  .eq-more { justify-self: start; padding: 4px 2px; font-weight: 600; font-size: 14px; color: var(--rv-accent-ink); background: none; }
  .eq-hint { margin: 0; padding: 2px; font-size: 13px; color: var(--rv-muted); }
  .eq-sel { display: flex; align-items: center; gap: 12px; min-width: 0; padding: 10px 6px 10px 12px; border-radius: 14px; border: 1.5px solid var(--rv-accent); background: var(--rv-accent-soft); }
  .eq-sel .eq-ic { background: var(--rv-accent); color: var(--rv-on-accent, #fff); }
  .eq-pick > .eq-pick { gap: 8px; }
  .eq-more, .eq-add { display: inline-flex; align-items: center; gap: 6px; }
  .eq-more .i, .eq-add .i { width: 16px; height: 16px; flex: none; }
`;var to="M8 0h20a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8L0 13V7z",Oc="M9.7 10a2.7 2.7 0 1 0-5.4 0a2.7 2.7 0 1 0 5.4 0z";function Pr(o,e=new Date){let t=o.filter(s=>s.id!=="grafite"),a=Math.floor(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5);return t[(a%t.length+t.length)%t.length]}function Dr({theme:o,onTheme:e,icon:t}){return c`<div class="seg themes" role="radiogroup" aria-label="Tema">
    ${[["auto","Sistema","smartphone"],["light","Claro","sun"],["dark","Escuro","moon"]].map(([a,s,i])=>c`<button type="button" class=${o===a?"on":""} role="radio" aria-checked=${o===a?"true":"false"} @click=${()=>e(a)}>${t(i)}<span>${s}</span></button>`)}
  </div>`}function Xa({palette:o,value:e,onPick:t,rotulo:a="Cor do app"}){return c`<div class="tag-swatches" role="radiogroup" aria-label=${a}>
    ${o.map(s=>c`<button type="button" class="tsw ${e===s.id?"on":""}" role="radio" aria-checked=${e===s.id?"true":"false"} style="--a:${s.fill}" @click=${()=>t(s.id)}>
        <svg viewBox="-5 -5 40 30" aria-hidden="true"><path class="sw-ring" d=${to}></path><path class="sw-gap" d=${to}></path><path class="sw-fill" d=${to+Oc}></path><path class="sw-check" d="m14.6 10.3 3.2 3.2 6.5-6.9"></path></svg>
        <span>${s.label}</span>
      </button>`)}
  </div>`}var Rr=`
  .seg.themes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); width: 100%; margin: 2px 0 18px; }
  .seg.themes { min-height: 50px; }
  .seg.themes button { display: flex; flex-direction: row; align-items: center; justify-content: center; gap: 7px; height: auto; min-height: 0; padding: 0 6px; font-size: 15px; }
  .seg.themes button .i { width: 18px; height: 18px; margin: 0; flex: none; }
  .seg.themes button.on .i { color: inherit; }
  @media (max-width: 340px) { .seg.themes button { gap: 4px; padding: 0 2px; } } /* em 320 px, o \xEDcone mais junto do nome: \xABSistema\xBB encostava na borda */
  .tag-swatches { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; margin: 0 -6px 14px; } /* 4 por linha: as 12 em 3 linhas cheias (o PADROES.md) */
  .tsw { --sw-bg: var(--rv-surface); position: relative; display: grid; justify-items: center; gap: 4px; padding: 8px 2px 7px; border-radius: 10px; background: var(--sw-bg); cursor: pointer; -webkit-tap-highlight-color: transparent; min-width: 0; }
  .tsw svg { width: 48px; height: 36px; overflow: visible; }
  .tsw .sw-fill { fill: var(--a); fill-rule: evenodd; stroke: color-mix(in srgb, var(--a) 80%, #000); stroke-width: 1; }
  .tsw .sw-ring, .tsw .sw-gap, .tsw .sw-check { fill: none; stroke-linejoin: round; stroke-linecap: round; visibility: hidden; }
  .tsw .sw-ring { stroke: var(--rv-text); stroke-width: 7; }
  .tsw .sw-gap { stroke: var(--sw-bg); stroke-width: 3.6; }
  .tsw .sw-check { stroke: rgba(20, 20, 20, 0.85); stroke-width: 2.4; }
  .tsw span { font-size: 13px; line-height: 1.2; color: var(--rv-muted); white-space: nowrap; letter-spacing: -0.01em; }
  @media (max-width: 420px) { .tsw span { font-size: 12px; } .tag-swatches { margin: 0 -10px 14px; gap: 2px; } }
  .tsw.on .sw-ring, .tsw.on .sw-gap, .tsw.on .sw-check { visibility: visible; }
  .tsw.on span { color: var(--rv-text); font-weight: 600; }
  .tsw:focus-visible { outline: 2px solid var(--rv-accent); outline-offset: 0; }
  /* o campo Cor de uma janela: 4 por linha no celular; 6, ou as 12 numa linha s\xF3, quando cabem */
  .field:has(> .tag-swatches) { container-type: inline-size; }
  .field > .tag-swatches { margin: 0 -6px; }
  .field > .chip-row + .tag-swatches { margin-top: 10px; }
  @container (min-width: 480px) { .field > .tag-swatches { grid-template-columns: repeat(6, minmax(0, 1fr)); } }
  @container (min-width: 900px) { .field > .tag-swatches { grid-template-columns: repeat(12, minmax(0, 1fr)); } }
`;var ye=(o,e="")=>c`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||J["list-checks"])}</svg>`,Tc=o=>o>1048576?`${(o/1048576).toFixed(1).replace(".",",")} MB`:`${Math.max(1,Math.round(o/1024))} KB`,Ic=500*1024*1024,Pc=o=>(o.length>3?[o.slice(0,2).join(", "),`mais ${o.length-2} listas`]:[o.slice(0,-1).join(", "),o.at(-1)]).filter(Boolean).join(" e "),Dc={"antes-de-importar":"antes de importar","antes-de-restaurar":"antes de restaurar","antes-de-apagar":"antes de come\xE7ar do zero"},zr=o=>class extends o{_data(){return this.hass&&this.hass.resolvia&&this.hass.resolvia.data||null}_dateTime(e){let t=new Date(e),a=s=>String(s).padStart(2,"0");return`${a(t.getDate())}/${a(t.getMonth()+1)}/${t.getFullYear()} \xE0s ${a(t.getHours())}:${a(t.getMinutes())}`}async _dadosTrocados(){this._hist=null,this._histAt=0,await this._loadPrefs()}async _loadBackups(){let e=this._data();if(e){try{this._backups=await e.backups()}catch(t){this._backups={error:lt(t,"ResolvIA"),backups:[]}}this.requestUpdate()}}_backupsDeNovo(){return this._backups=null,this.requestUpdate(),this._loadBackups()}async _createBackup(){this._dataBusy="backup",this.requestUpdate();try{let e=await this._data().createBackup();this._showToast("Backup criado"),this._haptic("success"),await this._loadBackups()}catch(e){this._showToast(ke("N\xE3o consegui criar o backup.",e))}this._dataBusy=null,this.requestUpdate()}_exportData(e,t){let a=this._data();(!a||!a.url(e))&&(t.preventDefault(),this._showToast("Na pr\xE9via os arquivos n\xE3o s\xE3o baixados."))}_restoredText(e,t){let a=e.added||e.added===0?`${t}: ${e.added?Y(e.added,"item voltou","itens voltaram")+" para as listas":"nenhum item faltava nas listas"}, ${Y(e.rules,"repeti\xE7\xE3o","repeti\xE7\xF5es")}`:`${t}: ${Y(e.rules,"repeti\xE7\xE3o","repeti\xE7\xF5es")}`;return e.missing&&e.missing.length&&(a+=`. ${e.missing.length===1?"Lista n\xE3o encontrada":"Listas n\xE3o encontradas"}: ${e.missing.join(", ")}`),e.unsupported&&(a+=`. ${Y(e.unsupported,"item ficou","itens ficaram")} de fora (a lista n\xE3o aceita itens novos)`),e.failed&&(a+=`. ${Y(e.failed,"item falhou","itens falharam")}`),a}_pickDataImport(){let e=this.renderRoot.querySelector("#rv-data-import");e&&(e.value="",e.click())}_onDataImport(e){let t=e.target.files&&e.target.files[0];if(e.target.value="",!!t){if(t.size>Ic)return this._showToast("O arquivo passa de 500 MB, o m\xE1ximo para importar. Copie o .zip para a pasta share/resolvia do Home Assistant e use Ver backups.");this._openSheet("confirm",{title:"Importar arquivo?",text:`Os nomes, as cores e os \xEDcones das listas e as repeti\xE7\xF5es passam a ser os de \u201C${ue(t.name,40)}\u201D. Os itens pendentes que faltarem voltam, sem duplicar. Antes, o app guarda uma c\xF3pia de hoje em Vers\xF5es anteriores.`,label:"Importar",run:async()=>{this._closeSheet(),this._showToast("Importando\u2026");try{let a=await this._data().import(t);await this._dadosTrocados(),this._haptic("success"),this._showToast(this._restoredText(a,"Importado"))}catch(a){this._showToast(ke("N\xE3o consegui importar.",a))}}})}}_confirmRestoreBackup(e){this._openSheet("confirm",{title:"Restaurar este backup?",text:`Os ajustes do app voltam a ser os do backup de ${this._dateTime(e.date)}. Os itens pendentes que faltarem voltam, sem duplicar. Antes, o app guarda uma c\xF3pia de hoje.`,label:"Restaurar",run:async()=>{this._closeSheet(),this._showToast("Restaurando\u2026");try{let t=await this._data().restoreBackup(e.name);await this._dadosTrocados(),this._haptic("success"),this._showToast(this._restoredText(t,"Backup restaurado"))}catch(t){this._showToast(ke("N\xE3o consegui restaurar.",t))}}})}_ficamNoZerar(){return(this._L||[]).filter(e=>!e.hidden&&!e.unavailable&&e.items&&e.items.length&&!K(e.features,U.CREATE|U.DELETE)).map(e=>e.name)}_confirmErase(){let e=this._ficamNoZerar(),t=e.length?` Os itens de ${Pc(e)} ficam: ${e.length>1?"essas listas n\xE3o deixam":"essa lista n\xE3o deixa"} o app apagar e devolver.`:"";this._openSheet("confirm",{title:"Come\xE7ar do zero?",text:`Apaga os itens das listas ligadas aqui e o que o app guarda deles: repeti\xE7\xF5es, pontos, c\xF4modos, equipamentos, quem faz e o hist\xF3rico dos Gr\xE1ficos.${t} As configura\xE7\xF5es continuam. Antes, o app guarda uma c\xF3pia em Vers\xF5es anteriores, e restaurar traz de volta os itens pendentes.`,label:"Apagar tudo",run:async()=>{this._closeSheet();try{await this._data().erase(),await this._dadosTrocados(),this._haptic("warning"),this._showToast("Pronto: come\xE7ando do zero. A c\xF3pia est\xE1 em Vers\xF5es anteriores.")}catch(a){this._showToast(ke("N\xE3o consegui apagar.",a))}}})}async _openVersions(){this._openSheet("versions",{list:null,error:null});try{let e=await this._data().versions();this._sheet==="versions"&&(this._form={...this._form,list:e})}catch(e){this._sheet==="versions"&&(this._form={...this._form,error:lt(e,"ResolvIA")})}}_confirmRestoreVersion(e){this._openSheet("confirm",{title:"Restaurar esta vers\xE3o?",text:e.items!=null?`Os ajustes do app e as repeti\xE7\xF5es voltam a ser os de ${this._dateTime(e.when)}. Os itens pendentes que faltarem voltam, sem duplicar. Antes, o app guarda uma c\xF3pia de hoje.`:`Os ajustes do app e as repeti\xE7\xF5es voltam a ser os de ${this._dateTime(e.when)}. Os itens das listas n\xE3o mudam. Antes, o app guarda uma c\xF3pia de hoje.`,label:"Restaurar",run:async()=>{this._closeSheet();try{let t=await this._data().restoreVersion(e.name);await this._dadosTrocados(),this._haptic("success"),this._showToast(e.items!=null?this._restoredText(t,"Vers\xE3o restaurada"):"Vers\xE3o restaurada")}catch(t){this._showToast(ke("N\xE3o consegui restaurar.",t))}}})}async _openBackups(){this._openSheet("backups",{}),await this._loadBackups(),this._sheet==="backups"&&this.requestUpdate()}_renderBackups(){let e=this._backups;return c`
        <div class="sheet-head">
          <h3 class="display">${ye("archive","sh-ic")}Backups</h3>
          <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${ye("x")}</button>
        </div>
        ${e?e.error?gt(e.error,()=>this._backupsDeNovo()):e.available===!1?c`<div class="imp-error">${ye("circle-alert")}<span>O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o ResolvIA em Configurações › Aplicativos do Home Assistant.</span></div>`:!e.backups||!e.backups.length?c`<p class="sheet-note top">Nenhum backup. Toque em Criar backup.</p>`:c`<div class="data-list">
                  ${e.backups.slice(0,10).map(t=>c`<div class="data-item">
                      <div><b>${this._dateTime(t.date)}</b><span title=${t.name}>${Tc(t.size)} · ${t.name}</span></div>
                      <button class="btn outline sm" @click=${()=>this._confirmRestoreBackup(t)}>${ye("archive-restore")}Restaurar</button>
                    </div>`)}
                </div>`:c`<div class="imp-loading"><span class="spin">${ye("loader-circle")}</span><span>Carregando…</span></div>`}
      `}_oQueTem(e){let t=[e.items&&Y(e.items,"item","itens"),e.lists&&Y(e.lists,"lista personalizada","listas personalizadas"),e.rules&&Y(e.rules,"repeti\xE7\xE3o","repeti\xE7\xF5es"),Dc[e.reason]||"autom\xE1tica"].filter(Boolean).join(" \xB7 ");return t.charAt(0).toUpperCase()+t.slice(1)}_renderVersions(){let e=this._form;return c`
        <div class="sheet-head">
          <h3 class="display">${ye("archive-restore","sh-ic")}Versões anteriores</h3>
          <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${ye("x")}</button>
        </div>
        ${e.error?gt(e.error,()=>this._openVersions()):e.list==null?c`<div class="imp-loading"><span class="spin">${ye("loader-circle")}</span><span>Carregando…</span></div>`:e.list.length?c`<div class="data-list">
                  ${e.list.map(t=>c`<div class="data-item">
                      <div><b>${this._dateTime(t.when)}</b><span>${this._oQueTem(t)}</span></div>
                      <button class="btn outline sm" @click=${()=>this._confirmRestoreVersion(t)}>${ye("archive-restore")}Restaurar</button>
                    </div>`)}
                </div>`:c`<p class="sheet-note top">Nenhuma versão anterior. A primeira aparece depois que você mudar alguma coisa.</p>`}
      `}async _openApagados(){this._openSheet("apagados",{list:null,error:null}),await this._lerApagados()}async _lerApagados(){try{let e=(await this._data().apagados()).map(t=>({...t,tinha:{...t.tinha,room:(t.tinha.rooms||[])[0]||null}}));this._sheet==="apagados"&&this._setForm({list:e,error:null})}catch(e){this._sheet==="apagados"&&this._setForm({error:lt(e)})}}async _trazDeVolta(e){if(this._form.busy)return;let t=this._salvaComeca(e.id);e.l=this._list(e.lista);let a=await this._devolve(e),s=this._salvaFim(t);this._salvaAqui(t)&&this._setForm({busy:""}),a&&this._haptic("success"),this._showToast(a?s?`\u201C${ue(e.item.summary,28)}\u201D voltou, mas faltou salvar ${s.oque}.`:`De volta em ${ue(e.l.name,28)}`:s&&s.porque||st),this._sheet==="apagados"&&await this._lerApagados()}_renderApagados(){let e=this._form,t=a=>{let s=this._list(a.lista);return!!s&&!s.unavailable&&K(s.features,U.CREATE)};return c`
        <div class="sheet-head">
          <h3 class="display">${ye("rotate-ccw","sh-ic")}Apagados</h3>
          <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${ye("x")}</button>
        </div>
        ${e.error?gt(e.error,()=>this._openApagados()):e.list==null?c`<div class="imp-loading"><span class="spin">${ye("loader-circle")}</span><span>Carregando…</span></div>`:e.list.length?c`<div class="data-list apagados">
                  ${e.list.map(a=>c`<div class="data-item">
                      <div><b>${ye("square-check-big","lbl-ic")}${a.item.summary}</b><span>${t(a)?(this._list(a.lista)||{}).name:`A lista ${a.nome} n\xE3o est\xE1 mais aqui`} · ${this._dateTime(a.em)}</span></div>
                      ${t(a)?c`<button class="btn outline sm" aria-label="Trazer de volta: ${a.item.summary}" ?disabled=${!!e.busy} @click=${()=>this._trazDeVolta(a)}>${this._icSalva(e,a.id,"rotate-ccw")}Trazer de volta</button>`:u}
                    </div>`)}
                </div>`:c`<p class="sheet-note top">Nada apagado nos últimos 30 dias.</p>`}
      `}_renderDataPanel(){let e=this._data();if(!e)return u;let t=this._backups,a={csv:"sheet",json:"braces",zip:"archive"},s=this._dadosNaoAbriu(),i=this._administra(),r=(n,l,d,p)=>c`<li>
        <div class="ot"><b>${ye(a[n],"lbl-ic")}${l}</b><span>${d}</span></div>
        ${s?c`<button class="btn outline sm" disabled>${ye("download")}${p}</button>`:c`<a class="btn outline sm" href=${e.url(n)||"#"} download @click=${h=>this._exportData(n,h)}>${ye("download")}${p}</a>`}
      </li>`;return c`<div id="dados" class="cfg-junto">
        ${this._dadosCard(!0)}
        <div class="panel">
          ${this._secHead("download","Exportar")}
          <ul class="opts">
            ${r("csv","Planilha (CSV)","Abre no Excel e no Google Planilhas, com um item por linha.","Baixar CSV")}
            ${r("json","Dados completos (JSON)","Todos os campos, para backup ou para outro sistema.","Baixar JSON")}
            ${r("zip","Tudo (ZIP)","As listas com todos os itens, at\xE9 os conclu\xEDdos, a planilha e os ajustes do app num arquivo s\xF3.","Baixar ZIP")}
          </ul>
        </div>
        <div class="panel">
          ${this._secHead("archive","Backup na pasta share","Uma c\xF3pia completa do app, para restaurar quando precisar.")}
          <div class="btn-row sec-actions ${i?"two":""}">
            <button class="btn primary sm" ?disabled=${s||this._dataBusy==="backup"||t&&t.available===!1} @click=${()=>this._createBackup()}>${ye("archive")}${this._dataBusy==="backup"?"Criando\u2026":"Criar backup"}</button>
            ${i?c`<button class="btn outline sm" @click=${()=>this._openBackups()}>${ye("archive-restore")}Ver backups</button>`:u}
          </div>
          ${t&&t.available===!1?c`<p class="data-note">O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o ResolvIA em Configurações › Aplicativos do Home Assistant.</p>`:u}
          <div class="row switch-row">
            <div class="grow"><div class="label">${ye("calendar-clock","lbl-ic")}Criar backup sozinho</div><div class="hint" style="white-space:normal">Um por semana. Ficam os 10 últimos.</div></div>
            <label class="switch"><input type="checkbox" switch role="switch" .checked=${this._app("backup_auto",!1)===!0} @change=${n=>this._saveAppPrefs({backup_auto:n.target.checked||null})} aria-label="Criar backup sozinho" /><span class="track"></span></label>
          </div>
        </div>
        <div class="panel" id="apagados">
          ${this._secHead("rotate-ccw","Apagados","Os itens apagados ficam aqui por 30 dias.")}
          <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openApagados()}>${ye("rotate-ccw")}Ver apagados</button></div>
        </div>
        ${i?c`<div class="panel">
                ${this._secHead("upload","Importar","Um .zip ou .json exportado pelo ResolvIA, sem duplicar.")}
                <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._pickDataImport()}>${ye("upload")}Escolher arquivo</button></div>
              </div>
              <div class="panel">
                ${this._secHead("archive-restore","Vers\xF5es anteriores","O app guarda uma c\xF3pia sozinho enquanto voc\xEA usa e antes de importar, restaurar ou come\xE7ar do zero.")}
                <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openVersions()}>${ye("archive-restore")}Ver versões</button></div>
              </div>`:u}
        <div class="panel">
          ${this._secHead("database","Onde ficam os dados","Os backups do Home Assistant guardam os itens e os ajustes.")}
        </div>
        ${i?c`<div class="panel" id="zerar">
                ${this._secHead("trash","Come\xE7ar do zero","Apaga os itens das listas ligadas aqui, as repeti\xE7\xF5es, os pontos, os c\xF4modos, os equipamentos, quem faz e o hist\xF3rico dos Gr\xE1ficos. As configura\xE7\xF5es ficam. Antes, o app guarda uma c\xF3pia em Vers\xF5es anteriores.")}
                <div class="btn-row sec-actions"><button class="btn danger sm" @click=${()=>this._confirmErase()}>${ye("trash")}Apagar tudo</button></div>
              </div>
              <input id="rv-data-import" class="sr" type="file" accept=".zip,.json,application/zip,application/json" tabindex="-1" aria-hidden="true" @change=${n=>this._onDataImport(n)} />`:u}
      </div>`}};var Fe=(o,e="")=>c`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||J["list-checks"])}</svg>`,Rc=864e5,ao="Faltam 2 para zerar a lista",Lr=5,zc=2;function Nr(o){return o<14?Y(o,"dia","dias"):o<60?Y(Math.floor(o/7),"semana","semanas"):o<730?Y(Math.floor(o/30),"m\xEAs","meses"):Y(Math.floor(o/365),"ano","anos")}var _t=[{id:"late",title:"Atrasados",icon:"triangle-alert",test:o=>o.overdue},{id:"today",title:"Hoje",icon:"calendar",test:o=>o.diff===0},{id:"tomorrow",title:"Amanh\xE3",icon:"sunrise",test:o=>o.diff===1},{id:"week",title:"Pr\xF3ximos 7 dias",icon:"calendar-days",test:o=>o.diff>1&&o.diff<7},{id:"later",title:"Mais adiante",icon:"hourglass",test:()=>!0}],xt=["late","today","start","tomorrow","week","later","coming"];function Lc(o){let e=(Array.isArray(o)?o:[]).filter((t,a,s)=>xt.includes(t)&&s.indexOf(t)===a);for(let t of xt){if(e.includes(t))continue;let a=xt.slice(0,xt.indexOf(t)).reverse().find(s=>e.includes(s));e.splice(a?e.indexOf(a)+1:0,0,t)}return e}var Fr={late:["triangle-alert","Atrasados"],today:["calendar","Hoje"],start:["flag","Comece por aqui"],tomorrow:["sunrise","Amanh\xE3"],week:["calendar-days","Pr\xF3ximos 7 dias"],later:["hourglass","Mais adiante"],coming:["repeat","Voltam sozinhas"]},jr=o=>class extends o{async _loadSuggest(){if(this._suggestAt=Date.now(),!(!this.hass||!this.hass.resolvia)){try{let e=await this.hass.callWS({type:"resolvia/suggest/get"});this._ages=e.ages||{},this._aiAsking||(this._aiPick=e.ai||null),this._aiBusy=!!e.busy||!!this._aiAsking,clearTimeout(this._aiPoll),e.busy&&!this._aiAsking&&(this._aiPoll=setTimeout(()=>this._loadSuggest(),3e3))}catch{this._ages=this._ages||{}}this.requestUpdate()}}_ageOf(e,t,a=new Date){if(this._sinceDate(e,t))return Math.max(0,-Fa(Me(t.due).date,a));let s=this._ages&&this._ages[e.id]&&t.uid?this._ages[e.id][t.uid]:null;return s?Math.max(0,Math.floor((a.getTime()-s)/Rc)):null}_sinceDate(e,t){return!e.canDue&&!!t.due&&!!Me(t.due)}_suggestLists(){return this._visible().filter(e=>!e.unavailable&&e.items&&K(e.features,U.UPDATE))}_suggestions(e=new Set){let t=new Date,a=[],s=0,i=0;for(let d of this._suggestLists()){let p=d.items.filter(h=>h.status!=="completed");p.length&&(s+=p.length,i++,p.forEach((h,m)=>{if(e.has(h))return;let g=[],x=0,_=this._ageOf(d,h,t);_!=null&&_>=3&&(x+=Math.min(_,60)/3,g.push(this._sinceDate(d,h)?`Assim h\xE1 ${Nr(_)}`:`Na lista h\xE1 ${Nr(_)}`)),p.length===1?(x+=8,g.push("\xC9 o \xFAltimo da lista")):p.length===2&&(x+=4,g.push(ao));let w=this._pointsOf(d.id,h.summary,h.uid);w&&(x+=3+Math.min(w,50)/10),this._ruleFor(d.id,h)&&(x+=4,g.push("Voltou para fazer"));let f=!d.noDue&&d.canDue&&h.due?Pe(h.due,t):null;if(f&&f.diff<=0){x+=f.diff<0?6:5;let S=this._mirrored(d.id,h.uid);g.push(S?`${S.tipo==="rotina"?"Rotina":"Manuten\xE7\xE3o"} do CronologIA ${f.diff<0?"atrasada":"para hoje"}`:f.diff<0?"A data j\xE1 passou":"Tem data para hoje")}m===0&&(x+=1.5),a.push({l:d,i:h,idx:m,score:x,why:g,resto:w?"Vale pontos":m===0?"Primeiro da lista":`${m+1}\xBA da lista`})}))}a.sort((d,p)=>p.score-d.score||d.idx-p.idx);let r=[],n=new Map;for(let d of a){if(d.score<=0)continue;let p=n.get(d.l.id)||0;if(!(p>=zc)&&(n.set(d.l.id,p+1),r.push(d),r.length>=Lr))break}for(let d of a){if(r.length>=Lr)break;r.includes(d)||r.push(d)}let l=r.find(d=>d.why.includes(ao));return{top:r.map(({resto:d,...p})=>({...p,why:p.why.filter(h=>h!==ao||p.i===l.i).join(" \xB7 ")||d})),pending:s,lists:i}}async _askAi(){if(this._aiBusy)return;let e=new Date,t=[];for(let a of this._suggestLists())for(let s of a.items){if(s.status==="completed"||!s.uid)continue;let i=this._ruleFor(a.id,s);t.push({key:`${a.id}|${s.uid}`,lista:a.name,texto:s.summary||"",dias:this._ageOf(a,s,e),pontos:this._pointsOf(a.id,s.summary,s.uid)||0,repete:i?tr(i):0,comodo:this._roomIdsOf(a.id,s.summary).map(r=>this._roomName(r)).filter(Boolean).join(", "),equipamento:this._equipIdsOf(a.id,s.summary).map(r=>(this._equipOf(r)||{}).nome).filter(Boolean).join(", "),externo:(r=>r===!0?"sim":r||"")(this._externalOf(a.id,s.summary)),prazo:!a.noDue&&a.canDue&&s.due&&Me(s.due)?Fa(Me(s.due).date,e):null})}if(t.length){this._aiBusy=!0,this._aiAsking=!0,this._aiErr=null,this.requestUpdate();try{this._aiPick=await this.hass.callWS({type:"resolvia/ai/suggest",items:t.slice(0,150)}),this._haptic("light")}catch(a){this._aiErr=Se(a,"N\xE3o consegui falar com a IA. Tente de novo.")}this._aiAsking=!1,this._aiBusy=!1,this.requestUpdate()}}async _clearAi(){this._aiPick=null,this._aiErr=null,this.requestUpdate();try{await this.hass.callWS({type:"resolvia/ai/suggest/clear"})}catch{}}_aiRows(){let e=this._aiPick,t=[];for(let a of e&&e.picks||[]){let s=a.key.indexOf("|"),i=this._list(a.key.slice(0,s)),r=i&&i.items&&i.items.find(n=>n.uid===a.key.slice(s+1));i&&r&&!i.hidden&&(r.status!=="completed"||this._recent.has(r.uid))&&t.push({l:i,i:r,why:a.motivo||"Escolhido pela IA",ai:!0})}return t}_startRows(e){let t=this._aiOn()&&this.hass.resolvia&&this._aiPick?this._aiRows():[];return{byAi:t.length>0,rows:t.length?t:e.top}}_agoraAtencao(){let e=this._nowHidden(),t=this._visible(),a=this._dueOn(),s=a?t.reduce((r,n)=>r+(e.has("late")?0:n.late||0)+(e.has("today")?0:n.today||0),0):0;if(s||e.has("start"))return s;let i=this._suggestions(new Set(a?this._dueRows(t).map(r=>r.i):[]));return this._startRows(i).rows.filter(r=>r.i.status!=="completed").length}_renderStart(e){let t=this._aiOn()&&!!this.hass.resolvia,a=t?this._aiInfo():null,s=t?this._aiPick:null,{byAi:i,rows:r}=this._startRows(e);if(!r.length&&!t)return u;let n=!!this._aiBusy;return c`<div class="panel items start ${i?"by-ai":""}">
        <div class="mais-head"><span class="mais-ic" aria-hidden="true">${Fe(i?"sparkles":"flag")}</span><h2>Comece por aqui</h2><small class="mh-count">${r.length}</small></div>
        ${i?c`<p class="start-by">${Fe("sparkles")}<span>Escolhidos pela IA.</span></p>`:u}
        ${Xe(r,l=>l.l.id+(l.i.uid||l.i.summary),l=>this._renderItem(l.l,l.i,{showList:!0,why:l.why,whyIcon:l.ai?"sparkles":null}))}
        ${s&&!i?c`<p class="ai-note">Tudo o que a IA sugeriu foi concluído.</p>`:u}
        ${t&&!a.ready&&a.reason?c`<p class="ai-note">${a.reason}</p>`:u}
        ${this._aiErr?c`<p class="ai-note err">${this._aiErr}</p>`:u}
        ${t?c`<div class="ai-actions start-acts">
              <button class="btn ${i?"outline":"primary"} sm ai-ask" ?disabled=${n||!a.ready} @click=${()=>this._askAi()}>
                ${Fe(n?"loader-circle":"sparkles",n?"ai-spin":"")}${n?"Pensando\u2026":i?"Sugerir de novo":"Sugerir com IA"}
              </button>
              ${s&&!n?c`<button class="btn outline sm" @click=${()=>this._clearAi()}>${Fe("rotate-ccw")}Voltar ao automático</button>`:u}
            </div>`:u}
      </div>`}_nowKey(){let e=this.hass&&this.hass.user;return e&&(e.id||e.name)||""}_nowOrder(){return Lc((this._app("now_order",null)||{})[this._nowKey()])}_saveNowOrder(e){let t={...this._app("now_order",null)||{}};e&&e.join()!==xt.join()?t[this._nowKey()]=e:delete t[this._nowKey()],this._saveAppPrefs({now_order:Object.keys(t).length?t:null})}_nowHidden(){let e=(this._app("now_hidden",null)||{})[this._nowKey()];return new Set(Array.isArray(e)?e.filter(t=>xt.includes(t)):[])}_showNowCard(e,t){let a=[...this._nowHidden()].filter(i=>i!==e);t||a.push(e);let s={...this._app("now_hidden",null)||{}};a.length?s[this._nowKey()]=a:delete s[this._nowKey()],this._saveAppPrefs({now_hidden:Object.keys(s).length?s:null})}_moveNowCard(e,t){let a=this._nowOrder(),s=a.indexOf(e),i=typeof t=="number"?s+t:a.indexOf(t);s<0||i<0||i>=a.length||([a[s],a[i]]=[a[i],a[s]],this._saveNowOrder(a))}_dropNowCard(e,t){let a=this._nowOrder(),s=a.indexOf(e),i=a.indexOf(t);s<0||i<0||s===i||(a.splice(s,1),a.splice(i,0,e),this._saveNowOrder(a))}_cardDragStart(e,t=(a,s)=>this._dropNowCard(a,s)){if(e.button>0)return;e.preventDefault();let a=e.currentTarget,s=a.closest(".nc-row"),i=[...s.parentElement.querySelectorAll(":scope > .nc-row")],r=i.indexOf(s);if(r<0||i.length<2)return;let n=i.map(m=>m.getBoundingClientRect()),l=n.map(m=>m.top+m.height/2),d={y:e.clientY,target:r};try{a.setPointerCapture(e.pointerId)}catch{}s.classList.add("dragging"),i.forEach((m,g)=>g!==r&&m.classList.add("shifting"));let p=m=>{let g=m.clientY-d.y;s.style.transform=`translateY(${g}px)`;let x=0;for(let _=0;_<i.length;_++)_!==r&&l[_]<l[r]+g&&x++;d.target=x,i.forEach((_,w)=>{if(w===r)return;let f=r<x&&w>r&&w<=x?-1:x<r&&w>=x&&w<r?1:0;_.style.transform=f?`translateY(${n[w+f].top-n[w].top}px)`:""})},h=()=>{a.removeEventListener("pointermove",p),a.removeEventListener("pointerup",h),a.removeEventListener("pointercancel",h),i.forEach(m=>{m.style.transform="",m.classList.remove("dragging","shifting")}),d.target!==r&&t(s.dataset.card,i[d.target].dataset.card)};a.addEventListener("pointermove",p),a.addEventListener("pointerup",h),a.addEventListener("pointercancel",h)}_renderOrderSheet({note:e,rows:t,drop:a,reset:s=null,show:i=null}){return c`
        <div class="sheet-head">
          <h3 class="display">${Fe("grip-vertical","sh-ic")}Ordem dos cartões</h3>
          <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${Fe("x")}</button>
        </div>
        <p class="sheet-note top">${e}</p>
        <ol class="now-cards">
          ${t.map(r=>c`<li class="row nc-row ${r.sub||r.off?"off":""}" data-card=${r.id}>
              <span class="mais-ic ${r.late?"late":""}" aria-hidden="true">${Fe(r.ic)}</span>
              <div class="grow"><div class="label">${r.name}</div>${r.sub?c`<div class="hint">${r.sub}</div>`:u}</div>
              ${t.length>1?c`<button class="grip" tabindex="-1" aria-label="Arrastar ${r.name}" title="Arrastar para mudar a ordem" @pointerdown=${n=>this._cardDragStart(n,a)} @click=${n=>n.preventDefault()}>${Fe("grip-vertical")}</button>`:u}
              ${i?c`<label class="switch"><input type="checkbox" switch role="switch" .checked=${!r.off} @change=${n=>i(r.id,n.target.checked)} aria-label="Mostrar ${r.name}" /><span class="track"></span></label>`:u}
            </li>`)}
        </ol>
        ${""}
        <button class="now-reset" ?disabled=${!s} @click=${()=>s&&s()}>${Fe("rotate-ccw")}Voltar à ordem de sempre</button>
      `}_renderCardsSheet(){let e=this._nowOrder(),t=this._nowShown||{},a=!this._dueOn(),s=n=>a&&(n==="coming"||_t.some(l=>l.id===n))||n==="coming"&&this._repeatOn&&!this._repeatOn(),i=e.join()!==xt.join(),r=this._nowHidden();return this._renderOrderSheet({note:"A ordem do Agora e quais cart\xF5es aparecem, s\xF3 para voc\xEA.",rows:e.filter(n=>!s(n)).map(n=>({id:n,ic:Fr[n][0],name:Fr[n][1],sub:r.has(n)||t[n]?"":"Sem nada agora",late:n==="late",off:r.has(n)})),drop:(n,l)=>this._dropNowCard(n,l),reset:i?()=>this._saveNowOrder(null):null,show:(n,l)=>this._showNowCard(n,l)})}_renderHomeFacts(e){let t=this._dueOn()?this._dueRows(e):[],a=t.filter(h=>h.d.overdue),s=t.filter(h=>!h.d.overdue&&h.d.diff===0),i=t.find(h=>!h.d.overdue&&h.d.diff>0),r=[...e].filter(h=>h.pending>0).sort((h,m)=>m.pending-h.pending)[0],n=e.reduce((h,m)=>h+m.done,0),l=[],d=(h,m,g,x,_,w)=>l.push({ic:h,tone:m,label:g,value:x,right:_,go:w}),p=this._nowHidden();return this._dueOn()&&(d("circle-alert",a.length?"late":"","Atrasados",a.length?a[0].i.summary:"Nada atrasado",a.length?String(a.length):"",a.length&&!p.has("late")?()=>this._toCard("late"):null),d("clock",s.length?"today":"","Para hoje",s.length?s[0].i.summary:"Nada para hoje",s.length?String(s.length):"",s.length&&!p.has("today")?()=>this._toCard("today"):null),d("calendar-clock","","Pr\xF3ximo prazo",i?i.i.summary:"Sem prazos marcados",i?i.d.text:"",i?()=>this._go(`/lista/${i.l.id}`):null)),d("list-checks","","Mais cheia",r?r.name:"Nada pendente",r?Y(r.pending,"pendente","pendentes"):"",r?()=>this._go(`/lista/${r.id}`):null),this._dueOn()||d("circle-check","","Conclu\xEDdos",Y(n,"item","itens"),"",null),c`<section class="panel home-resumo" id="home-resumo">
        <div class="mais-head"><span class="mais-ic" aria-hidden="true">${Fe("chart-pie")}</span><h2>Resumo</h2></div>
        <dl class="facts">
        ${l.map(h=>c`<div class="fact-row ${h.go?"go":""}" role=${h.go?"link":"group"} tabindex=${h.go?"0":"-1"} @click=${h.go||(()=>{})} @keydown=${m=>h.go&&m.key==="Enter"&&h.go()}>
            <dt><span class="sec-ic ${h.tone}" aria-hidden="true">${Fe(h.ic)}</span>${h.label}</dt>
            <dd>${h.value}</dd>
            <dd class="fv ${h.tone}">${h.right}</dd>
          </div>`)}
      </dl>
      </section>`}_toCard(e){let t=this.renderRoot&&this.renderRoot.querySelector(`.now-cards > .due-group[data-card="${e}"]`);if(!t)return;let a=t.querySelector(":scope > .mais-head");a&&t.classList.contains("fechada")&&this._toggleFold(a),window.semPular?.solta(),t.scrollIntoView({block:"start",behavior:"smooth"})}_semLista(e=""){if(this._visible().length)return null;let t=(a,s,i,r=u)=>c`<div class="panel sem-lista">
        <div class="empty"><div class="em-icon">${Fe(a)}</div><h3>${s}</h3>${i?c`<p>${i}</p>`:u}</div>${r}
      </div>`;return this._L.length?t("eye-off","Nenhuma lista ativa","Ligue as que voc\xEA usa em Mais \u203A Listas.",c`<div class="btn-row sec-actions"><button class="btn outline" @click=${()=>this._go("/listas")}>${Fe("list-checks")}Listas</button></div>`):this.hass.connected===!1||this.hass.ha===!1?u:e?t(e,"Nenhuma lista ainda","Os n\xFAmeros aparecem com a primeira lista.",this._renderNewList()):t("list-plus","Crie a primeira lista",this._canNewList()?"":"Quem administra o Home Assistant pode criar.",this._renderNewList())}_comecar(){if(this._L.length&&!this._nuncaTeve()||this.hass.connected===!1||this.hass.ha===!1||this._dadosNaoAbriu())return null;let e=a=>["list-plus","Nova lista",()=>this._newList(),a],t=this._administra()?[["upload","Importar backup",()=>this._go("/config/dados")]]:[];return this._L.length?Ms("Escreva a primeira tarefa da casa.",[["plus","Nova tarefa",()=>this._openAdd(null),"nova"],...this._canNewList()?[e()]:[],...t]):this._canNewList()?Ms("Crie a primeira lista da casa.",[e("nova"),...t]):null}_nuncaTeve(){let e=this._visible();if(!e.length||!e.every(a=>a.items&&!a.items.length))return!1;this._histLoad();let t=this._hist;return!!t&&!(t.feitas||[]).length&&!Object.values(t.dias||{}).some(a=>Object.values(a.l||{}).some(s=>s.p||s.c||s.f))}_renderSuggest(){let e=this._comecar()||this._semLista();if(e)return c`<section class="page">${this._renderPageHead("Agora",null)}${e}</section>`;let t=this._dueSections(),a=this._suggestions(new Set(t.rows.map(l=>l.i))),s=a.pending||t.comingN,r={...t.cards||{},start:a.pending?this._renderStart(a):u,coming:t.coming||u};this._nowShown=Object.fromEntries(xt.map(l=>[l,!!r[l]&&r[l]!==u]));let n=this._nowHidden();return c`
        <section class="page">
          ${this._renderPageHead("Agora",null,!1,!1)}
          ${""}
          ${""}
          ${""}
          <div class="home-top">${this._renderHero()}${s?c`<div class="busca-linha agora-linha">${this._renderHomeSearch()}${this._dobrarTudo(".home-resumo > .mais-head, .now-cards .panel > .mais-head",!1,1)}</div>`:this._renderHomeSearch()}${this._renderHomeFacts(this._visible())}</div>
          ${s?c`${""}<div class="now-cards">${this._nowOrder().filter(l=>!n.has(l)).map(l=>r[l]||u)}</div>
                <button class="add-line now-order" @click=${()=>this._openSheet("cards")}>${Fe("sliders-horizontal")}Ordem dos cartões</button>`:u}
        </section>
      `}};var Re=(o,e="")=>c`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||J["list-checks"])}</svg>`,Lt=o=>String(o||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\s+/g," ").trim().slice(0,255),Ct=o=>Array.isArray(o)?o:o?[o]:[],Br=(o,e)=>Ct(o).join("|")===Ct(e).join("|"),Hr=o=>class extends o{async _loadRooms(e="resolvia/rooms/get"){if(!(!this.hass||!this.hass.resolvia)){try{this._rooms=await this.hass.callWS({type:e})}catch{this._rooms=this._rooms||null}this.requestUpdate()}}_roomsOn(){let e=this._rooms;return!!(e&&e.on&&e.comodos&&e.comodos.length)}_roomList(){return this._rooms&&this._rooms.comodos||[]}_bensId(){let e=this._roomList().find(t=>t.tipo==="bens");return e?e.id:null}_houseRooms(){let e=this._bensId();return this._roomList().filter(t=>t.id!==e)}_whereOf(e){let t=this._bensId();if(!t||!(this._roomsOn()||this._equipsOn()))return"casa";if(e.where)return e.where;let a=this._equipsOn()?e.equips||[]:[],s=a.length?this._roomsOfEquips(a):this._pickedRooms(e);return s.includes(t)?"bens":s.length||a.length?"casa":"nenhum"}_inBens(e){return this._whereOf(e)==="bens"}_renderWhere(e){let t=this._bensId();if(!t||!(this._roomsOn()||this._equipsOn()))return u;let a=this._whereOf(e),s=this._equipsOn()?e.equips||[]:[],i=l=>{if(l===a)return;let d=l==="nenhum"?[]:s.filter(p=>(this._equipOf(p)||{}).comodo===t==(l==="bens"));this._setForm({where:l,equips:d,equipQ:"",equipMore:!1,equipAdding:!1,...l==="bens"?{room:t,rooms:[t]}:{room:null,rooms:[]}})},r=(l,d,p)=>c`<button class="pick ${a===l?"on":""}" aria-pressed=${a===l?"true":"false"} @click=${()=>i(l)}>${Re(d)}<span>${p}</span></button>`,n=this._soBens()&&!this._roomsOn();return c`<div class="field where-field">
        <span class="flabel">${Re("pin","lbl-ic")}Onde</span>
        <div class="chip-row where ${n?"two":""}" role="group" aria-label=${n?"Nenhum ou Bens":"Nenhum, Casa ou Bens"}>${r("nenhum","x","Nenhum")}${n?u:r("casa","house","Casa")}${r("bens","car","Bens")}</div>
      </div>`}_equipsOn(){let e=this._rooms;return!!(e&&(e.equips_on||e.bens_on)&&e.itens&&e.itens.length)}_soBens(){let e=this._rooms;return!!(e&&e.bens_on&&!e.equips_on)}_equipList(){return this._rooms&&this._rooms.itens||[]}_equipOf(e){return e&&this._equipList().find(t=>t.id===e)||null}_equipIdsOf(e,t){if(!this._equipsOn())return[];let a=this._rooms.emap&&this._rooms.emap[e];return Ct(a&&a[Lt(t)]).filter(s=>this._equipOf(s))}_equipIdOf(e,t){return this._equipIdsOf(e,t)[0]||null}_roomsOfEquips(e){let t=Ct(e).map(a=>(this._equipOf(a)||{}).comodo).filter(a=>a&&this._roomList().some(s=>s.id===a));return[...new Set(t)]}async _setTaskEquip(e,t,a){if(this._equipsOn())try{this._rooms=await this.hass.callWS({type:"resolvia/equips/set",entity_id:e,summary:t,equips:Ct(a)}),this.requestUpdate()}catch(s){Ee(this,s,"o equipamento",ke("N\xE3o consegui guardar o equipamento.",s))}}_renderEquipTag(e,t){let a=this._equipIdsOf(e,t.summary).map(s=>this._equipOf(s));return a.length?a.length>1?c`<span class="tag room" title=${a.map(s=>s.nome).join(", ")}>${Re("package")}Vários equipamentos</span>`:c`<span class="tag room" title=${a[0].nome}>${Re("package")}${a[0].nome}</span>`:u}_equipItems(e=null){let t=this._bensId(),a=this._equipList().map(i=>({id:i.id,nome:i.nome,zona:i.zona,roomId:i.comodo,roomName:this._roomName(i.comodo)||""}));if(!e||!t)return a;let s=this._inBens(e);return a.filter(i=>i.roomId===t===s)}_renderEquipField(e){if(!this._equipsOn()||this._whereOf(e)==="nenhum"||this._soBens()&&!this._inBens(e))return u;let t=e.equips||[],a=this._inBens(e),s=a?this._bensId():this._roomsOn()?t.length?this._roomsOfEquips(t)[0]||null:this._allRooms(this._pickedRooms(e))?null:e.room:null;return c`<div class="field" data-varios=${a?"V\xE1rios bens":"V\xE1rios equipamentos"}>
        <span class="flabel">${Re(a?"car":"package","lbl-ic")}${a?t.length>1?"Bens":"Bem":t.length>1?"Equipamentos":"Equipamento"}</span>
        ${ca({lit:{html:c,nothing:u},icon:Re,items:this._equipItems(e),bens:a,room:s,roomName:s&&this._roomName(s)||"",value:t,query:e.equipQ||"",more:!!e.equipMore,adding:!!e.equipAdding,autofocus:!!e.equipAdding,onQuery:i=>this._setForm({equipQ:i,equipMore:!1}),onMore:()=>this._setForm({equipMore:!0}),onAdd:()=>this._setForm({equipAdding:!0,equipQ:"",equipMore:!1}),onPick:i=>this._setForm({equips:[...t,i],equipQ:"",equipMore:!1,equipAdding:!1}),onRemove:i=>{let r=t.filter(l=>l!==i),n=this._roomsOfEquips(t);this._setForm({equips:r,...a?{where:"bens"}:{},...!r.length&&this._roomsOn()?{room:n[0]||e.room||null,rooms:n.length?n:e.room?[e.room]:[]}:{}})}})}
      </div>`}_formRooms(e){if(!this._roomsOn())return[];let t=this._equipsOn()?e.equips||[]:[];return t.length?this._roomsOfEquips(t):this._pickedRooms(e)}_pickedRooms(e){return(Array.isArray(e.rooms)?e.rooms:e.room?[e.room]:[]).filter(a=>this._roomList().some(s=>s.id===a))}async _moveTaskPlace(e,t,a,s){try{this._rooms=await this.hass.callWS({type:"resolvia/place/move",entity_id:e,summary:t,to_entity_id:a,to_summary:s}),this.requestUpdate()}catch(i){Ee(this,i,"o c\xF4modo",ke("N\xE3o consegui guardar o c\xF4modo.",i))}}async _saveTaskPlace(e,t,a,s=null){let i=this._formRooms(a),r=this._equipsOn()?a.equips||[]:[];s&&await this._moveTaskPlace(s.list,s.summary,e,t),Br(i,a.roomsOrig||[])||await this._setTaskRoom(e,t,i),Br(r,a.equipsOrig||[])||await this._setTaskEquip(e,t,r)}_placeText(e,t,{rooms:a=!0,equips:s=!0}={}){let i=a?this._roomIdsOf(e,t).map(n=>this._roomName(n)):[],r=s?this._equipIdsOf(e,t).map(n=>this._equipOf(n)):[];return[...i,...r.flatMap(n=>[n.nome,n.zona||""])].filter(Boolean).join(" ")}_roomIdsOf(e,t){if(!this._roomsOn())return[];let a=this._rooms.map&&this._rooms.map[e];return Ct(a&&a[Lt(t)]).filter(s=>this._roomList().some(i=>i.id===s))}_roomIdOf(e,t){return this._roomIdsOf(e,t)[0]||null}_roomName(e){let t=this._roomList().find(a=>a.id===e);return t?t.nome:null}_comodoCor(e){let t=this._roomList().find(s=>s.id===e),a=t&&He(t.cor);return a?_e(a,this._dark):""}_comodoIc(e){return e==="*"?"house":e&&e===this._bensId()?"car":"door-open"}_roomPick(e,t,a,s){let i=this._comodoCor(e.id);return c`<button class="pick room ${i?"list":""} ${t?"on":""}" style=${i} aria-pressed=${t?"true":"false"} ?disabled=${a} @click=${s}>${i?c`<span class="dot"></span>`:Re("door-open")}<span>${e.nome}</span></button>`}_allRooms(e){let t=this._houseRooms();return t.length>1&&t.every(a=>(e||[]).includes(a.id))}async _setTaskRoom(e,t,a){if(this._roomsOn())try{this._rooms=await this.hass.callWS({type:"resolvia/rooms/set",entity_id:e,summary:t,rooms:Ct(a)}),this.requestUpdate()}catch(s){Ee(this,s,"o c\xF4modo",ke("N\xE3o consegui guardar o c\xF4modo.",s))}}_renderRoomTag(e,t){if(this._equipIdsOf(e,t.summary).length>1)return u;let a=this._roomIdsOf(e,t.summary),s=a.map(r=>this._roomName(r)).join(", ");if(this._allRooms(a))return c`<span class="tag room" title=${s}>${Re("house")}Todos os cômodos</span>`;if(a.length>1)return c`<span class="tag room" title=${s}>${Re("door-open")}Vários cômodos</span>`;if(!a.length)return u;let i=this._comodoCor(a[0]);return c`<span class="tag room ${i?"cor":""}" style=${i}>${Re(this._comodoIc(a[0]))}${this._roomName(a[0])}</span>`}_renderRoomField(e,t=!0){let a=t?this._renderWhere(e):u;if(!this._roomsOn()||this._whereOf(e)!=="casa")return a;let s=this._equipsOn()&&(e.equips||[]).length>0,i=s?this._roomsOfEquips(e.equips):this._pickedRooms(e),r=d=>{let p=i.includes(d)?i.filter(h=>h!==d):[...i,d];this._setForm({rooms:p,room:p[0]||null})},n=this._houseRooms().map(d=>d.id),l=!s&&this._allRooms(i);return c`${a}<div class="field">
        <span class="flabel">${Re("door-open","lbl-ic")}${i.length>1?"C\xF4modos":"C\xF4modo"}</span>
        <div class="chip-row grid ${s?"locked":""}">
          <button class="pick ${i.length?"":"on"}" ?disabled=${s} @click=${()=>this._setForm({room:null,rooms:[]})}>${Re("x")}<span>Nenhum</span></button>
          ${n.length>1?c`<button class="pick room all-rooms ${l?"on":""}" aria-pressed=${l?"true":"false"} ?disabled=${s} @click=${()=>this._setForm(l?{room:null,rooms:[]}:{rooms:n,room:n[0]})}>${Re("house")}<span>Todos</span></button>`:u}
          ${this._houseRooms().map(d=>this._roomPick(d,i.includes(d.id),s,()=>r(d.id)))}
        </div>
        ${s?c`<span class="field-hint">${Re("lock")}<span>Vem ${e.equips.length>1?"dos equipamentos":"do equipamento"}.</span></span>`:u}
      </div>`}_renderRoomsPanel(){if(!this.hass.resolvia)return u;let e=this._rooms||{},t=this._app("rooms_on",!1)===!0,a=this._app("equips_on",!1)===!0,s=(e.comodos||[]).length,i=(e.itens||[]).length,r={"Usar c\xF4modos":"house","Usar equipamentos":"cpu","Usar bens":"car"},n=(x,_,w,f,S="",q=!1)=>c`<div class="row switch-row">
        <div class="grow"><div class="label">${Re(r[x],"lbl-ic")}${x}</div><div class="hint" style="white-space:normal">${S||w}</div></div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${_} ?disabled=${q} @change=${$=>f($.target.checked)} aria-label=${x} /><span class="track"></span></label>
      </div>`,l=this._app("bens_on",!1)===!0,p=!((t||a||l)&&e.encontrado&&!this._roomsBusy)||e.bens?n("Usar bens",l,"Cada item pode ser de um bem, como a casa ou o carro.",x=>this._toggleBens(x)):n("Usar bens",!1,"",()=>{},"O InventarIA n\xE3o usa bens.",!0),h=l?(e.itens||[]).filter(x=>x.comodo===this._bensId()).length:0,m=u;if(t||a||l){let x=[t&&s?Y(s,"c\xF4modo","c\xF4modos"):"",a&&i?Y(i,"equipamento","equipamentos"):"",!a&&h?Y(h,"bem","bens"):""].filter(Boolean).join(" \xB7 "),_=this._roomsBusy?"off":x?e.erro?"warn":"ok":"bad",w=this._roomsBusy?"Verificando\u2026":x||(e.encontrado?e.erro?"N\xE3o consegui ler o InventarIA":"Nada cadastrado":"InventarIA n\xE3o encontrado"),f=this._roomsBusy?"":e.erro||(x?t&&s?e.comodos.map(S=>S.nome).join(", "):"":e.encontrado?"Cadastre os c\xF4modos e os itens no InventarIA.":"Instale ou atualize o InventarIA (1.15.0 ou mais nova) neste Home Assistant.");m=c`<div class="sub-op"><div class="sub-box"><div class="ai-state ${_}"><span class="dot"></span><div><b>${w}</b>${f?c`<span>${f}</span>`:u}</div></div>
          <div class="ai-actions"><button class="btn outline" ?disabled=${this._roomsBusy} @click=${()=>this._refreshRooms()}>${Re("rotate-ccw")}Verificar de novo</button></div></div></div>`}let g=this._aiOn()?", e a IA sugere qual":"";return c`<div class="panel" id="comodos">
        ${this._secHead("house","InventarIA","Para ligar um item a um c\xF4modo ou a um equipamento da casa.")}
        ${n("Usar c\xF4modos",t,`Cada item pode ter um c\xF4modo${g}.`,x=>this._toggleRooms(x))}
        ${n("Usar equipamentos",a,`Cada item pode ser de um equipamento ou m\xF3vel${g}.`,x=>this._toggleEquips(x))}
        ${p}
        ${m}
      </div>`}async _toggleBens(e){await this._saveAppPrefs({bens_on:e?!0:null}),await this._refreshRooms()}async _toggleEquips(e){await this._saveAppPrefs({equips_on:e?!0:null}),await this._refreshRooms()}async _toggleRooms(e){await this._saveAppPrefs({rooms_on:e?!0:null}),await this._refreshRooms()}async _refreshRooms(){this._roomsBusy=!0,this.requestUpdate(),await this._loadRooms("resolvia/rooms/refresh"),this._roomsBusy=!1,this.requestUpdate()}};var qe={quick:!1,editing:null,menu:!1,fonte:""},Ja=()=>Object.assign(qe,{quick:!1,editing:null,menu:!1}),Wr=()=>!!(qe.quick||qe.editing||qe.menu),Ur=()=>typeof matchMedia=="function"&&matchMedia("(hover: none) and (pointer: coarse)").matches,Et=6;function Yr(o){let e=Array.from(o&&o.clipboardData&&o.clipboardData.files||[]).filter(t=>/^image\//.test(t.type)||t.type==="application/pdf");return e.length?(o.preventDefault(),qe.fonte||(qe.fonte="arquivo"),e):null}async function Za(o,e=[]){let t=e.slice(),a=i=>new Promise((r,n)=>{let l=new FileReader;l.onload=()=>r(String(l.result).split(",")[1]||""),l.onerror=()=>n(l.error),l.readAsDataURL(i)}),s=[];for(let i of Array.from(o||[])){let r=i.type==="application/pdf"||/\.pdf$/i.test(i.name||"");if(!r&&i.type&&!/^image\//.test(i.type)){s.push("Escolha uma foto ou um PDF.");continue}if(t.length>=Et){s.push(`At\xE9 ${Et} arquivos por mensagem.`);break}if(r){if(i.size>15*1024*1024){s.push("Arquivo grande demais (at\xE9 15 MB).");continue}t.push({nome:i.name||"arquivo.pdf",pdf:!0,mime:"application/pdf",data:await a(i),url:""});continue}try{let n=await createImageBitmap(i,{imageOrientation:"from-image"}),l=Math.min(1,1600/Math.max(n.width,n.height)),d=document.createElement("canvas");d.width=Math.max(1,Math.round(n.width*l)),d.height=Math.max(1,Math.round(n.height*l));let p=d.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,d.width,d.height),p.drawImage(n,0,0,d.width,d.height),n.close&&n.close();let h=await new Promise(m=>d.toBlob(m,"image/jpeg",.86));t.push({nome:i.name||`Foto ${t.length+1}.jpg`,pdf:!1,mime:"image/jpeg",data:await a(h),url:URL.createObjectURL(h)})}catch{s.push("N\xE3o consegui abrir essa foto. Use JPG ou PNG.")}}return{files:t,error:s[0]||""}}function Nc(o,e=[]){try{let t=JSON.parse(localStorage.getItem(`${o}-perguntas`)||"null");if(Array.isArray(t))return t.filter(a=>typeof a=="string"&&a.trim())}catch{}return e}function Vr(o,e){try{e==null?localStorage.removeItem(`${o}-perguntas`):localStorage.setItem(`${o}-perguntas`,JSON.stringify(e))}catch{}}function Kr(o){try{let e=JSON.parse(localStorage.getItem(`${o}-perguntas-fechadas`)||"[]");return new Set(Array.isArray(e)?e:[])}catch{return new Set}}function Fc(o,e){let t=Kr(o);t.has(e)?t.delete(e):t.add(e);try{localStorage.setItem(`${o}-perguntas-fechadas`,JSON.stringify([...t]))}catch{}}function Gr({lit:o,icon:e,app:t="",messages:a=[],draft:s="",busy:i=!1,error:r="",voice:n=null,examples:l=[],models:d=[],files:p=[],onDraft:h,onSend:m,onMic:g,onMicCancel:x,onAction:_,onAll:w,onClear:f,onClose:S,onAttach:q=null,onFileRemove:$=()=>{},onRedraw:R=()=>{}}){let{html:T,nothing:E}=o,O=()=>{let N=(s||"").trim();(N||p.length)&&!i&&m(N)},se=t?Nc(t,l):l,k=N=>(Object.assign(qe,N),R()),L=N=>{k({quick:!1}),m(N)},j=()=>{let N=qe.editing;if(N){let F=H=>{let ee=(N.draft||"").trim(),ie=H&&H.closest(".chat-ed-new")&&H.closest(".chat-ed-new").querySelector("input");ie&&(ie.value=""),ee&&k({editing:{list:[...N.list,ee],draft:""}})},Q=Kr(t),le=(H,ee,ie,we="")=>T`<button type="button" class="chat-ed-h chat-ed-dobra ${we}" data-dobra=${H} aria-expanded=${Q.has(H)?"false":"true"} @click=${()=>(Fc(t,H),k({}))}>${e(ee)}<span>${ie}</span><span class="chat-ed-seta">${e("chevron-down")}</span></button>`;return T`<div class="chat-ed">
        ${le("prontas","pencil",`Perguntas prontas (${N.list.length})`)}
        ${Q.has("prontas")?E:T`${N.list.map((H,ee)=>T`<div class="chat-ed-row">
            <textarea class="chat-ed-txt" rows=${Math.min(4,Math.max(1,Math.ceil(H.length/32)))} maxlength="120" data-size="off" enterkeyhint="done" aria-label=${`Mudar \u201C${H}\u201D`} .value=${H}
              @input=${ie=>N.list[ee]=ie.target.value} @keydown=${ie=>{ie.key==="Enter"&&!ie.isComposing&&ie.keyCode!==229&&(ie.preventDefault(),ie.target.blur())}}></textarea>
            <button type="button" class="icon-btn" aria-label=${`Tirar \u201C${H}\u201D`} @click=${()=>k({editing:{...N,list:N.list.filter((ie,we)=>we!==ee)}})}>${e("x")}</button></div>`)}
        <div class="chat-ed-new">
          <input type="text" maxlength="120" .value=${N.draft||""} placeholder="Nova pergunta" aria-label="Nova pergunta" enterkeyhint="done"
            @input=${H=>N.draft=H.target.value} @keydown=${H=>{H.key==="Enter"&&!H.isComposing&&H.keyCode!==229&&(H.preventDefault(),F(H.target))}} />
          <button type="button" class="btn nova sm" @click=${H=>F(H.currentTarget)}>${e("plus")}Adicionar</button>
        </div>`}
        ${(H=>H.length?T`${le("mais","sparkles",`Mais perguntas (${H.length})`,"chat-ed-mais")}
          ${Q.has("mais")?E:H.map(ee=>T`<button type="button" class="chat-ed-row chat-ed-modelo" aria-label=${`P\xF4r \u201C${ee}\u201D`} @click=${()=>k({editing:{...N,list:[...N.list,ee]}})}><span>${ee}</span><span class="chat-ed-mais-ic">${e("plus")}</span></button>`)}`:E)(d.filter((H,ee)=>d.indexOf(H)===ee&&!N.list.includes(H)))}
        <div class="chat-ed-acts">
          <button type="button" class="btn outline sm" @click=${()=>(Vr(t,null),k({editing:{list:l.slice(),draft:""}}))}>${e("rotate-ccw")}Padrão</button>
          <button type="button" class="btn primary sm" @click=${()=>{let H=N.list.map(ee=>String(ee||"").trim()).filter(Boolean).concat((N.draft||"").trim()?[(N.draft||"").trim()]:[]);Vr(t,H.join(`
`)===l.join(`
`)?null:H),k({editing:null})}}>${e("check")}Pronto</button>
        </div>
      </div>`}return T`<div class="chat-ex">${se.map(F=>T`<button type="button" class="pick" @click=${()=>L(F)}>${e("sparkles")}<span>${F}</span></button>`)}</div>
      ${t?T`<button type="button" class="text-btn chat-ed-open" @click=${()=>k({editing:{list:se.slice(),draft:""}})}>${e("pencil")}Editar perguntas</button>`:E}`},G=(N,F,Q,le)=>T`<div class="chat-act ${Q.state||"todo"}">
    <span class="chat-act-ic">${e(Q.state==="done"?"check":Q.state==="failed"?"circle-alert":Q.icon||"sparkles")}</span>
    <span class="chat-act-tx">${Q.label}${Q.note?T`<small>${Q.note}</small>`:E}</span>
    ${Q.state==="done"?T`<span class="chat-act-ok">Feito</span>`:Q.state==="doing"?T`<span class="chat-act-ok">…</span>`:T`<button type="button" class="btn primary sm" @click=${()=>_(F,le)}>${e(Q.state==="failed"?"rotate-ccw":"check")}${Q.state==="failed"?"Tentar de novo":"Fazer"}</button>`}
  </div>`,I=(N,F)=>{let Q=(N.actions||[]).filter(H=>H.state!=="done"&&H.state!=="doing").length,le=N.role==="user"&&Array.isArray(N.anexos)?N.anexos:[];return T`<div class="chat-msg ${N.role==="user"?"me":"ia"}">
      ${N.text||le.length?T`<div class="chat-bubble">${le.map(H=>T`<span class="chat-arq">${e("paperclip")}${H}</span>`)}${N.text||""}</div>`:E}
      ${(N.actions||[]).length?T`<div class="chat-acts">
            ${N.actions.map((H,ee)=>G(N,F,H,ee))}
            ${Q>1?T`<button type="button" class="btn outline sm chat-all" @click=${()=>w(F)}>${e("check")}Fazer todas (${Q})</button>`:E}
          </div>`:E}
    </div>`},A=n&&n.on,V=!!q&&!A,re=V&&qe.menu,de=N=>(k({menu:!1,fonte:N}),q(N)),he=!!(n&&n.ready)&&(A||!(s||"").trim()&&!p.length),ae=!!(n&&n.ready)&&!A&&p.length>0&&!(s||"").trim();return T`<div class="chat">
    <div class="chat-head">
      <h3 class="chat-title">${e("message-circle")}Conversa</h3>
      ${a.length?T`<button type="button" class="text-btn chat-nova" aria-label="Nova conversa" @click=${()=>f()}>${e("plus")}<span>Nova conversa</span></button>`:E}
      <button type="button" class="icon-btn" tabindex="-1" aria-label="Fechar" @click=${()=>S()}>${e("x")}</button>
    </div>
    <div class="chat-log">
      ${a.length?a.map(I):se.length||t?T`<div class="chat-empty">${j()}</div>`:E}
      ${i?T`<div class="chat-msg ia"><div class="chat-bubble typing"><i></i><i></i><i></i></div></div>`:E}
      ${r?T`<div class="chat-error">${e("circle-alert")}<span>${r}</span></div>`:E}
    </div>
    ${a.length&&(qe.quick||qe.editing)?T`<div class="chat-quick">${j()}</div>`:E}
    ${re?T`<div class="chat-menu" role="menu">
          <button type="button" class="chat-op" role="menuitem" @click=${()=>de("camera")}>${e("camera")}Tirar foto</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>de("fotos")}>${e("images")}Escolher fotos</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>de("arquivo")}>${e("file-text")}Escolher arquivo</button>
        </div>`:E}
    ${p.length?T`<div class="chat-files">${p.map((N,F)=>T`<div class="chat-file">${N.pdf?T`<span class="chat-pdf">${e("file-text")}</span>`:T`<img src=${N.url} alt="" width="36" height="36" decoding="async" />`}<span class="chat-file-n">${N.nome}</span><button type="button" class="icon-btn" aria-label=${`Tirar ${N.nome}`} @click=${()=>$(F)}>${e("x")}</button></div>`)}${V&&p.length<Et?T`<button type="button" class="chat-mais" @click=${()=>q(qe.fonte||"fotos")}>${e("plus")}<span>Adicionar mais</span></button>`:E}</div>`:E}
    <form class="chat-input" @submit=${N=>(N.preventDefault(),O())}>
      ${V?T`<button type="button" class="icon-btn chat-clip ${re?"on":""}" aria-label="Anexar" title="Anexar" aria-expanded=${re?"true":"false"} ?disabled=${i} @click=${()=>k({menu:!qe.menu,quick:!1,editing:null})}>${e("paperclip")}<span class="cb-n">Anexar</span></button>`:E}
      ${A&&x?T`<button type="button" class="icon-btn chat-cancel" aria-label="Cancelar: não enviar o que falei" title="Cancelar" @click=${()=>x()}>${e("x")}<span class="cb-n">Cancelar</span></button>`:E}
      <textarea rows="1" data-size="off" .value=${s} placeholder=${A?"Ouvindo\u2026":"Pergunte o que quiser"} aria-label="Mensagem para a IA" ?disabled=${A}
        enterkeyhint=${Ur()?"enter":"send"}
        @input=${N=>h(N.target.value)}
        @keydown=${N=>{N.key==="Enter"&&!N.shiftKey&&!N.isComposing&&N.keyCode!==229&&!Ur()&&(N.preventDefault(),O())}}></textarea>
      ${a.length&&(se.length||t)&&!A&&!p.length?T`<button type="button" class="icon-btn chat-qbtn ${qe.quick||qe.editing?"on":""}" aria-label="Perguntas prontas" aria-expanded=${qe.quick||qe.editing?"true":"false"} title="Perguntas prontas" @click=${()=>k({quick:!(qe.quick||qe.editing),editing:null,menu:!1})}>${e("sparkles")}<span class="cb-n">Perguntas prontas</span></button>`:E}
      ${ae?T`<button type="button" class="icon-btn chat-mic chat-falar2" aria-label="Falar: junto com os arquivos" title="Falar" ?disabled=${i||n.starting} @click=${()=>g()}>${e("mic")}<span class="cb-n">Falar</span></button>`:E}
      ${he?T`<button type="button" class="icon-btn chat-mic ${A?"on":""}" aria-label=${A?"Pronto: enviar o que falei":"Falar"} ?disabled=${i||n.starting} @click=${()=>g()}>${e(A?"check":"mic")}<span class="cb-n">${A?"Pronto":"Falar"}</span></button>`:T`<button type="submit" class="icon-btn chat-send" aria-label="Enviar" ?disabled=${i||A||!((s||"").trim()||p.length)}>${e("send")}<span class="cb-n">Enviar</span></button>`}
    </form>
  </div>`}var Qr=`
  .chat { display: flex; flex-direction: column; height: min(78vh, 680px); margin: -4px -4px 0; --chat-lado: 16px; }
  /* o PADROES.md (o dono: "o bot\xE3o de conversar deve abrir na lateral e n\xE3o em tela nova"): no computador, a Conversa \xE9 um
     painel na lateral direita, da altura da tela; a tela continua \xE0 vista. O app p\xF5e as classes sheet-chat e chat-scrim. */
  @keyframes chat-lado { from { transform: translateX(48px); opacity: 0; } to { transform: none; opacity: 1; } }
  @media (min-width: 1000px) {
    .sheet.sheet-chat { left: auto !important; right: 0 !important; top: 0 !important; bottom: 0 !important; width: 440px !important; max-width: 440px !important; height: auto !important; max-height: none !important; margin: 0 !important; border-radius: 0 !important; padding: 6px 20px 20px !important; border-left: 1px solid var(--rv-line); display: flex; flex-direction: column; animation-name: chat-lado !important; }
    .sheet.sheet-chat .chat { flex: 1; min-height: 0; height: auto; margin: 0; --chat-lado: 20px; }
    .scrim.chat-scrim { background: rgba(0, 0, 0, 0.12) !important; backdrop-filter: none !important; }
  }
  /* o alto igual ao das outras janelas: a letra delas e a linha embaixo, de borda a borda */
  .chat-head { display: flex; align-items: center; gap: 10px; margin: 0 calc(-1 * var(--chat-lado)); padding: 8px var(--chat-lado) 12px; border-bottom: 1px solid var(--rv-line); }
  .chat-title { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; margin: 0; font: 600 22px/1.15 var(--rv-display); }
  .chat-title .i { width: 32px; height: 32px; padding: 7px; border-radius: 9px; background: var(--rv-accent-soft); color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-head .text-btn { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
  @media (max-width: 340px) { .chat-nova span { display: none; } }
  .chat-head .text-btn .i { width: 16px; height: 16px; }
  .chat-log { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding: 12px 2px; overscroll-behavior: contain; }
  /* as perguntas prontas no meio da largura, uma por linha, como no CorrerIA (igual em todos os apps) */
  .chat-empty { margin: auto 0 0; color: var(--rv-muted); font-size: 15px; line-height: 1.45; text-align: center; }
  .chat-empty p { margin: 0 0 12px; }
  .chat-ex { display: flex; flex-direction: column; align-items: center; gap: 8px; }
  .chat-ex .pick { font-size: 14px; padding: 8px 12px; min-height: 0; max-width: 100%; display: inline-flex; align-items: center; gap: 6px; text-align: left; }
  .chat-ex .pick .i { width: 16px; height: 16px; flex: none; color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-msg { display: flex; flex-direction: column; gap: 6px; max-width: 88%; }
  .chat-msg.me { align-self: flex-end; align-items: flex-end; }
  .chat-msg.ia { align-self: flex-start; }
  .chat-bubble { padding: 10px 14px; border-radius: 18px; font-size: 16px; line-height: 1.42; white-space: pre-wrap; overflow-wrap: anywhere; }
  .chat-msg.me .chat-bubble { background: var(--rv-accent); color: var(--rv-on-accent, #fff); border-bottom-right-radius: 6px; }
  .chat-msg.ia .chat-bubble { background: color-mix(in srgb, var(--rv-muted) 14%, transparent); color: var(--rv-text); border-bottom-left-radius: 6px; }
  .chat-bubble.typing { display: inline-flex; gap: 5px; padding: 14px 16px; }
  .chat-bubble.typing i { width: 7px; height: 7px; border-radius: 50%; background: var(--rv-muted); animation: chat-dot 1.2s infinite ease-in-out; }
  .chat-bubble.typing i:nth-child(2) { animation-delay: 0.15s; }
  .chat-bubble.typing i:nth-child(3) { animation-delay: 0.3s; }
  @keyframes chat-dot { 0%, 80%, 100% { opacity: 0.25; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }
  .chat-acts { display: grid; gap: 8px; width: 100%; min-width: min(300px, 80vw); }
  .chat-act { display: flex; align-items: center; gap: 10px; padding: 8px 8px 8px 10px; border-radius: 14px; border: 1.5px solid var(--rv-line); }
  .chat-act.done { opacity: 0.7; }
  .chat-act.failed { border-color: var(--rv-late, #e5484d); }
  .chat-act-ic { width: 30px; height: 30px; border-radius: 9px; display: grid; place-items: center; flex: none; background: var(--rv-accent-soft); color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-act-ic .i { width: 16px; height: 16px; }
  .chat-act-tx { flex: 1; min-width: 0; display: flex; flex-direction: column; font-size: 15px; font-weight: 600; }
  .chat-act-tx small { font-weight: 400; font-size: 13px; color: var(--rv-muted); }
  .chat-act-ok { font-size: 13px; font-weight: 600; color: var(--rv-muted); padding: 0 8px; }
  .chat-act .btn.sm { min-height: 36px; padding: 0 14px; gap: 6px; }
  .chat-act .btn.sm .i, .chat-all .i { width: 16px; height: 16px; }
  .chat-all { justify-self: start; }
  .chat-error { display: flex; gap: 8px; align-items: flex-start; font-size: 14px; color: var(--rv-late, #e5484d); }
  .chat-error .i { width: 18px; height: 18px; flex: none; }
  .chat-input { display: flex; align-items: flex-end; gap: 8px; padding-top: 10px; border-top: 1px solid var(--rv-line); }
  .chat-input textarea { flex: 1; min-width: 0; resize: none; max-height: 120px; min-height: 46px; padding: 12px 14px; border-radius: var(--rv-r-ctl, 12px); border: 1.5px solid var(--rv-line-strong, var(--rv-line)); background: var(--rv-input-bg, transparent); color: var(--rv-text); font: inherit; font-size: 16px; line-height: 1.35; field-sizing: content; }
  .chat-input textarea:focus { outline: none; border-color: var(--rv-accent); }
  .chat-input .icon-btn { width: 46px; height: 46px; flex: none; border-radius: var(--rv-r-ctl, 12px); }
  /* PADROES.md (o dono, com o print da barra da Conversa larga: "em modo tela cheia pode colocar os labels nos bot\xF5es, isso vale para
     todos os apps"): com a barra larga (600 px ou mais), cada bot\xE3o com o nome ao lado do \xEDcone; estreita (o celular, a
     Conversa na lateral do computador), s\xF3 o \xEDcone */
  .chat-input { container-type: inline-size; }
  .chat-input .cb-n { display: none; }
  @container (min-width: 600px) {
    .chat-input .icon-btn:has(> .cb-n) { width: auto; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 0 16px 0 12px; font-size: 14px; font-weight: 600; line-height: 1; white-space: nowrap; }
    .chat-input .cb-n { display: inline; }
  }
  .chat-send { background: var(--rv-accent); color: var(--rv-on-accent, #fff); }
  .chat-send:disabled { opacity: 0.4; }
  .chat-mic.on { background: var(--rv-late, #e5484d); color: var(--rv-on-late, #fff); }
  .chat-qbtn.on, .chat-clip.on { background: var(--rv-accent-soft); color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-input textarea::placeholder { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .chat-menu { display: grid; gap: 2px; margin-top: 8px; padding: 6px; border-radius: 16px; border: 1.5px solid var(--rv-line); }
  .chat-op { display: flex; align-items: center; gap: 12px; min-height: 50px; padding: 0 12px; border-radius: 12px; font: inherit; font-size: 16px; color: var(--rv-text); text-align: left; background: none; border: 0; cursor: pointer; }
  .chat-op:active { background: var(--rv-accent-soft); }
  .chat-op .i { width: 20px; height: 20px; color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-files { display: grid; gap: 6px; margin-top: 8px; }
  .chat-file { display: flex; align-items: center; gap: 10px; padding: 4px 4px 4px 6px; border-radius: 12px; border: 1.5px solid var(--rv-line); font-size: 14px; }
  .chat-file img, .chat-file .chat-pdf { width: 36px; height: 36px; border-radius: 8px; object-fit: cover; flex: none; display: grid; place-items: center; color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-file-n { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .chat-file .icon-btn { width: 36px; height: 36px; flex: none; }
  .chat-mais { display: flex; align-items: center; justify-content: center; gap: 6px; min-height: 46px; border-radius: 12px; border: 1.5px dashed var(--rv-line-strong, var(--rv-line)); background: transparent; color: var(--rv-accent-ink, var(--rv-accent)); font: inherit; font-size: 14px; font-weight: 600; cursor: pointer; }
  .chat-mais svg { width: 18px; height: 18px; }
  .chat-arq { display: flex; align-items: center; gap: 6px; font-weight: 600; font-size: 14px; }
  .chat-arq .i { width: 15px; height: 15px; flex: none; }
  .chat-quick { max-height: 42vh; overflow-y: auto; padding: 10px 2px; border-top: 1px solid var(--rv-line); text-align: center; }
  .chat-ed-open { display: inline-flex; align-items: center; gap: 6px; margin-top: 10px; }
  .chat-ed-open .i { width: 16px; height: 16px; }
  .chat-ed { display: grid; gap: 8px; color: var(--rv-text); text-align: left; }
  .chat-ed-h { display: inline-flex; align-items: center; gap: 8px; font-weight: 700; font-size: 15px; }
  .chat-ed-h .i { width: 18px; height: 18px; color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-ed-dobra { display: flex; width: 100%; min-height: 40px; padding: 0; border: 0; background: none; color: inherit; font: inherit; font-weight: 700; font-size: 15px; text-align: left; cursor: pointer; -webkit-tap-highlight-color: transparent; }
  .chat-ed-dobra > span:not(.chat-ed-seta) { flex: 1; min-width: 0; }
  .chat-ed-seta { flex: none; display: grid; place-items: center; transition: transform 0.2s; }
  .chat-ed-dobra .chat-ed-seta .i { width: 20px; height: 20px; color: var(--rv-muted); }
  .chat-ed-dobra[aria-expanded="false"] .chat-ed-seta { transform: rotate(-90deg); }
  .chat-ed-dobra:focus-visible { outline: 2px solid var(--rv-accent); outline-offset: 4px; border-radius: 12px; }
  .chat-ed-row { display: flex; align-items: center; gap: 8px; padding: 4px 0 4px 12px; border-radius: 12px; border: 1.5px solid var(--rv-line); font-size: 15px; }
  .chat-ed-row span { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .chat-ed-txt { flex: 1; min-width: 0; min-height: 24px; padding: 6px 0; border: 0; background: none; color: inherit; font: inherit; font-size: 16px; line-height: 1.35; resize: none; field-sizing: content; overflow-wrap: anywhere; }
  .chat-ed-txt:focus { outline: none; }
  .chat-ed-row:has(.chat-ed-txt:focus) { border-color: var(--rv-accent); }
  .chat-ed-row .icon-btn { width: 40px; height: 40px; flex: none; }
  .chat-ed-new { display: flex; gap: 8px; }
  .chat-ed-mais { margin-top: 6px; }
  .chat-ed-modelo { width: 100%; background: none; color: inherit; font: inherit; font-size: 16px; text-align: left; cursor: pointer; border-style: dashed; padding-right: 0; }
  .chat-ed-mais-ic { width: 40px; height: 40px; flex: none !important; display: grid; place-items: center; color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-ed-mais-ic .i { width: 20px; height: 20px; }
  .chat-ed-new input { flex: 1; min-width: 0; min-height: 44px; padding: 0 12px; border-radius: 12px; border: 1.5px solid var(--rv-line-strong, var(--rv-line)); background: var(--rv-input-bg, transparent); color: var(--rv-text); font: inherit; font-size: 15px; }
  .chat-ed-new input:focus { outline: none; border-color: var(--rv-accent); }
  .chat-ed-acts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .chat-ed .btn.sm { min-height: 44px; justify-content: center; gap: 6px; }
  .chat-ed .btn.sm .i { width: 16px; height: 16px; }
`;var Nt=class{constructor(e){this.onLevel=e,this.chunks=[],this.length=0,this.rate=16e3}async start(){let e=navigator.mediaDevices;if(!e||!e.getUserMedia)throw Object.assign(new Error("no_api"),{name:"NoApi"});this.stream=await e.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});let t=window.AudioContext||window.webkitAudioContext;try{this.ctx=new t({sampleRate:16e3})}catch{this.ctx=new t}this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{}),this.rate=this.ctx.sampleRate,this.src=this.ctx.createMediaStreamSource(this.stream),this.node=this.ctx.createScriptProcessor(4096,1,1),this.node.onaudioprocess=a=>{let s=a.inputBuffer.getChannelData(0);this.chunks.push(new Float32Array(s)),this.length+=s.length;let i=0;for(let r=0;r<s.length;r+=4)i+=s[r]*s[r];this.onLevel&&this.onLevel(Math.min(1,Math.sqrt(i/(s.length/4))*5))},this.src.connect(this.node),this.node.connect(this.ctx.destination)}seconds(){return this.length/this.rate}stop(){this._close();let e=new Float32Array(this.length),t=0;for(let r of this.chunks)e.set(r,t),t+=r.length;this.chunks=[];let a=this.rate/16e3,s=Math.floor(e.length/a),i=new Int16Array(s);for(let r=0;r<s;r++){let n=Math.floor(r*a),l=Math.max(n+1,Math.min(e.length,Math.floor((r+1)*a))),d=0;for(let h=n;h<l;h++)d+=e[h];let p=Math.max(-1,Math.min(1,d/(l-n)));i[r]=p<0?p*32768:p*32767}return i}cancel(){this._close(),this.chunks=[],this.length=0}_close(){try{this.node&&(this.node.onaudioprocess=null),this.src&&this.src.disconnect(),this.node&&this.node.disconnect()}catch{}if(this.stream)for(let e of this.stream.getTracks())e.stop();this.ctx&&this.ctx.state!=="closed"&&this.ctx.close().catch(()=>{}),this.stream=null,this.node=null,this.src=null}};function es(o){let e=o&&o.name||"";return e==="NotAllowedError"||e==="SecurityError"?"O microfone est\xE1 bloqueado para o Home Assistant. Libere no cadeado ao lado do endere\xE7o ou, no celular, nas permiss\xF5es do app.":e==="NotFoundError"||e==="OverconstrainedError"?"N\xE3o achei um microfone neste aparelho.":e==="NotReadableError"?"O microfone est\xE1 sendo usado por outro app. Feche o outro e tente de novo.":e==="NoApi"?window.isSecureContext===!1?"O microfone s\xF3 funciona com o Home Assistant num endere\xE7o seguro (https), como o do Home Assistant Cloud.":"Este navegador n\xE3o deixa usar o microfone aqui.":(console.warn("microfone:",o),"N\xE3o consegui abrir o microfone. Tente de novo.")}var Xr=(o,e="")=>c`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||J["list-checks"])}</svg>`,so=o=>o.status==="completed",Jr="resolvia-conversa",Zr=o=>class extends o{_chatState(){if(!this._chat){let e=[];try{e=JSON.parse(sessionStorage.getItem(Jr)||"[]")}catch{}this._chat={messages:Array.isArray(e)?e:[],draft:"",busy:!1,error:"",rec:null,files:[]}}return this._chat}_setChat(e){if(this._chat={...this._chatState(),...e},"messages"in e)try{sessionStorage.setItem(Jr,JSON.stringify(this._chat.messages.slice(-30)))}catch{}this.requestUpdate()}_renderChatBtn(){return!this._aiOn()||!this.hass.resolvia?u:c`<button class="mic-top chat-top" aria-label="Conversar com a IA" title="Conversar com a IA" @click=${()=>this._openChat()}>${Xr("message-circle")}<span class="top-lbl">Conversar</span></button>`}_openChat(){Ja(),this._colar||(this._colar=e=>{let t=this._chatState();if(this._sheet!=="chat"||t.busy||t.rec)return;let a=Yr(e);a&&this._chatAddFiles(a)},document.addEventListener?.("paste",this._colar)),this._f3||(this._f3=e=>{e.key!=="F3"||e.shiftKey||e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.defaultPrevented||this._sheet!=="chat"||(e.preventDefault(),e.stopPropagation(),this._closeSheet())},document.addEventListener?.("keydown",this._f3)),this._openSheet("chat",{}),this._chatScroll=!0,this.updateComplete.then(()=>{let e=this.renderRoot.querySelector(".chat-input textarea");e&&window.matchMedia&&window.matchMedia("(hover: hover) and (pointer: fine)").matches&&e.focus()})}_renderChatSheet(){let e=this._chatState(),t=this._voice||{};return Gr({lit:{html:c,nothing:u},icon:Xr,app:"resolvia",onRedraw:()=>this.requestUpdate(),messages:e.messages,draft:e.draft,busy:e.busy,error:e.error,voice:{ready:!!t.ready&&this._micOk(),on:e.rec==="on",starting:e.rec==="starting"},examples:this._chatExamples(),models:this._chatModels(),onDraft:a=>this._setChat({draft:a}),onSend:a=>this._chatSend(a),onMic:()=>this._chatMic(),onMicCancel:()=>this._chatMicCancel(),onAction:(a,s)=>this._chatDo(a,s),onAll:a=>this._chatDoAll(a),onClear:()=>this._setChat({messages:[],error:""}),onClose:()=>this._closeSheet(),files:e.files||[],onAttach:a=>this._chatAttach(a),onFileRemove:a=>this._setChat({files:(e.files||[]).filter((s,i)=>i!==a)})})}_chatAttach(e){if(e==="camera")return this._openCamera({chat:!0});let t=document.createElement("input");t.type="file",t.accept=e==="fotos"?"image/*":"image/*,application/pdf",t.multiple=!this._isHaAndroid(),t.style.display="none",t.addEventListener("change",()=>{let a=Array.from(t.files||[]);t.remove(),a.length&&this._chatAddFiles(a)}),document.body.appendChild(t),t.click()}async _chatAddFiles(e){let{files:t,error:a}=await Za(e,this._chatState().files||[]);this._setChat({files:t,error:a}),this._chatScroll=!0}_chatAddShots(e){let t=this._chatState().files||[],a=[...t,...e.map((s,i)=>({nome:`Foto ${t.length+i+1}.jpg`,pdf:!1,mime:s.mime||"image/jpeg",data:s.data,url:s.url}))];this._setChat({files:a.slice(0,Et),error:a.length>Et?`At\xE9 ${Et} arquivos por mensagem.`:""}),this._sheet!=="chat"&&this._openChat()}_micOk(){return!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)}_chatPool(){let e={due:!!(this._dueOn&&this._dueOn()),points:!!(this._ptsActive&&this._ptsActive()),rooms:!!(this._roomsOn&&this._roomsOn()),equips:!!(this._equipsOn&&this._equipsOn()),ext:!!(this._extOn&&this._extOn()),repeat:!!(this._repeatOn&&this._repeatOn())},t=(a,s=!0)=>s?[a]:[];return{examples:[...t("Por onde eu come\xE7o hoje?"),...t("O que est\xE1 atrasado?",e.due),...t("O que vence esta semana?",e.due),...t("Quais tarefas d\xE3o mais pontos?",e.points),...t("Quais c\xF4modos t\xEAm mais tarefas?",e.rooms),...t("Quantas tarefas eu tenho?"),...t("Qual lista tem mais itens pendentes?"),...t("Resume as minhas listas"),...t("O que eu conclu\xED esta semana?")],models:[...t("O que posso fazer em 15 minutos?"),...t("Quais s\xE3o as tarefas mais importantes?"),...t("Monta um plano para o fim de semana"),...t("Me ajuda a planejar a semana"),...t("Quais tarefas est\xE3o sem prazo?",e.due),...t("O que est\xE1 mais perto de vencer?",e.due),...t("Quem tem mais pontos?",e.points),...t("Quantos pontos eu tenho?",e.points),...t("Separa as tarefas por c\xF4modo",e.rooms),...t("Quais tarefas s\xE3o de equipamentos?",e.equips),...t("Quais tarefas precisam de algu\xE9m de fora?",e.ext),...t("Quais tarefas se repetem?",e.repeat),...t("O que eu conclu\xED hoje?"),...t("Quais listas s\xE3o minhas?"),...t("O que d\xE1 para resolver fora de casa?"),...t("O que fazer antes de sair de casa?"),...t("Quais tarefas s\xE3o r\xE1pidas?"),...t("Que tarefas posso fazer \xE0 noite?"),...t("Tem alguma tarefa repetida nas listas?"),...t("Divide as tarefas de hoje entre as pessoas da casa"),...t("O que ficou parado h\xE1 mais tempo?"),...t("Quais tarefas eu posso apagar?"),...t("O que eu esqueci?"),...t("Reorganiza as tarefas de hoje por prioridade"),...t("Escolhe tr\xEAs tarefas para eu fazer agora"),...t("O que \xE9 mais f\xE1cil de resolver hoje?"),...t("Resume cada lista em uma frase"),...t("Quanto falta para terminar tudo?"),...t("Quais tarefas s\xE3o da casa toda?")]}}_chatExamples(){let e=this._view(),{examples:t,models:a}=this._chatPool(),s=e.name==="list"?this._list(e.id):null,i=s?[`O que \xE9 mais urgente em ${s.name}?`]:[];return[...new Set([...i,...t,...a])].slice(0,6)}_chatModels(){let{examples:e,models:t}=this._chatPool();return[...new Set([...e,...t])].filter(a=>!this._chatExamples().includes(a)).slice(0,20)}_chatScreen(){let e=this._view();if(e.name==="list"){let t=this._list(e.id);return t?`a lista "${t.name}"`:"uma lista"}return e.name==="search"?this._query?`Tarefas, procurando "${this._query}"`:"Tarefas":e.name==="lists"?"Listas (todas as listas, com o que falta em cada uma)":e.name==="more"?"Mais (o menu: Listas, Gr\xE1ficos, Configura\xE7\xF5es e Sobre)":e.name==="sobre"?"Mais \u203A Sobre (CorrerIA Code, quem faz o app, os outros apps da fam\xEDlia e o GitHub)":e.name==="listas"?"Mais \u203A Listas (nome, cor, \xEDcone e quais listas aparecem)":e.name==="graficos"?`Mais \u203A Gr\xE1ficos (gr\xE1ficos dos ${this._chartsLine().replace(/\.$/,"").toLowerCase()})`:e.name==="config"?"Mais \u203A Configura\xE7\xF5es (integra\xE7\xF5es, dados, apar\xEAncia e op\xE7\xF5es do app: prazos, exibi\xE7\xE3o, quem faz e repeti\xE7\xE3o)":this._dueOn()?"Agora, o in\xEDcio (o que est\xE1 atrasado, o que vence hoje e nos pr\xF3ximos dias e por onde come\xE7ar)":"Agora, o in\xEDcio (por onde come\xE7ar)"}_chatContext(){let e=this._view(),t=this._visible().slice(),a=e.name==="list"?this._list(e.id):null;a&&!t.includes(a)&&t.unshift(a),t.sort((n,l)=>+(l===a)-+(n===a));let s=new Date,i=this._pts&&this._pts.placar,r=i&&i.eu||(this.hass&&this.hass.user&&this.hass.user.name||"").trim();return{tela:this._chatScreen(),eu:r,listas:t.map(n=>{let l=(n.items||[]).filter(p=>!so(p)),d=(n.items||[]).filter(p=>so(p));return{id:n.id,nome:n.name,de:n.owner||"",concluidas:d.length,concluidas_itens:d.slice(-15).map(p=>p.summary||"").filter(Boolean),adicionar:K(n.features,U.CREATE)&&!n.unavailable,prazos:!n.noDue&&K(n.features,U.DUE_DATE),pendentes:l.length,itens:l.slice(0,n===a?120:40).map(p=>{let h=Me(p.due),m=h?Pe(p.due,s):null;return{texto:p.summary||"",prazo:h&&!n.noDue?h.date:null,atrasado:!!(m&&m.tone==="late"&&!n.noDue),pontos:this._pointsOf&&this._pointsOf(n.id,p.summary,p.uid)||0,comodo:this._roomIdsOf(n.id,p.summary).map(g=>this._roomName(g)).filter(Boolean).join(", "),equipamento:this._equipIdsOf(n.id,p.summary).map(g=>(this._equipOf(g)||{}).nome).filter(Boolean).join(", "),externo:(g=>g===!0?"sim":g||"")(this._externalOf(n.id,p.summary)),notas:ue(String(p.description||"").replace(/\s+/g," ").trim(),200),repete:(g=>g&&g.tipo?`repete ${Je(g)}`:g&&g.days?`volta ${g.days} ${g.days===1?"dia":"dias"} depois de conclu\xEDda`:"")(this._ruleFor?this._ruleFor(n.id,p):null)}})}})}}async _chatSend(e){let t=this._chatState();if(t.busy)return;let a=t.files||[],s=a.length?{role:"user",text:e,anexos:a.map(r=>r.nome)}:{role:"user",text:e},i=[...t.messages,s];this._setChat({messages:i,draft:"",busy:!0,error:"",files:[]}),this._chatScroll=!0;try{let r={messages:i.map(d=>({role:d.role,text:d.text||(d.actions||[]).map(p=>p.label).join("; "),...d.anexos?{anexos:d.anexos}:{}})),context:this._chatContext()},n=a.length?await this.hass.resolvia.chat({...r,files:a.map(d=>({data:d.data,mime:d.mime,nome:d.nome}))}):await this.hass.callWS({type:"resolvia/ai/chat",...r});for(let d of a)d.url&&URL.revokeObjectURL(d.url);let l=(n.actions||[]).map(d=>({...d,label:this._chatLabel(d),icon:d.tipo==="concluir"?"check":"plus",state:"todo"}));this._setChat({messages:[...this._chatState().messages,{role:"ia",text:n.reply||"",actions:l}],busy:!1})}catch(r){this._setChat({busy:!1,error:Se(r,"A IA n\xE3o respondeu. Tente de novo."),...a.length?{files:a,messages:this._chatState().messages.filter(n=>n!==s)}:{}})}this._chatScroll=!0}_chatLabel(e){return e.tipo==="concluir"?`Concluir "${ue(e.item,60)}" em ${ue(e.nome,30)}`:`Adicionar "${ue(e.item,60)}" em ${ue(e.nome,30)}${e.prazo?` \xB7 prazo ${e.prazo.slice(8,10)}/${e.prazo.slice(5,7)}`:""}`}_setAction(e,t,a){let s=this._chatState().messages.map((i,r)=>r===e?{...i,actions:i.actions.map((n,l)=>l===t?{...n,...a}:n)}:i);this._setChat({messages:s})}async _chatDo(e,t){let a=((this._chatState().messages[e]||{}).actions||[])[t];if(!a||a.state==="done"||a.state==="doing")return;this._setAction(e,t,{state:"doing",note:""});let s=this._list(a.lista),i=!1,r="";if(!s)r="Lista n\xE3o encontrada.";else if(a.tipo==="adicionar")i=await this._addFull(s,{summary:a.item,description:"",date:a.prazo||null,time:null});else{let n=(s.items||[]).find(l=>!so(l)&&ge(l.summary)===ge(a.item));n?(await this._toggle(s,n),i=!0):r="Esse item n\xE3o est\xE1 mais pendente."}this._setAction(e,t,{state:i?"done":"failed",note:i?"":r||"N\xE3o deu certo."})}async _chatDoAll(e){let t=(this._chatState().messages[e]||{}).actions||[];for(let a=0;a<t.length;a++)t[a].state!=="done"&&await this._chatDo(e,a)}async _chatMic(){let e=this._chatState();if(e.rec==="on"){let a=this._chatRec;if(this._chatRec=null,clearTimeout(this._chatRecTimer),!a)return this._setChat({rec:null});let s=a.stop();if(this._setChat({rec:null}),s.length<16e3*.4)return this._setChat({error:"N\xE3o ouvi nada. Toque no microfone e fale."});this._setChat({busy:!0,error:""});try{let i=await this.hass.resolvia.voiceText(s);this._setChat({busy:!1}),i&&i.text&&this._chatSend(i.text)}catch(i){this._setChat({busy:!1,error:Se(i,"N\xE3o consegui transcrever. Tente de novo.")})}return}if(e.rec)return;let t=new Nt(()=>{});this._chatRec=t,this._setChat({rec:"starting",error:""});try{await t.start()}catch(a){return t.cancel(),this._chatRec=null,this._setChat({rec:null,error:es(a)})}if(this._chatRec!==t)return t.cancel();this._setChat({rec:"on"}),this._chatRecTimer=setTimeout(()=>this._chatState().rec==="on"&&this._chatMic(),120*1e3)}_chatMicCancel(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._setChat({rec:null,error:""})}_chatStop(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._chat&&this._chat.rec&&(this._chat={...this._chat,rec:null})}_chatAfterRender(){if(!this._chatScroll||this._sheet!=="chat")return;this._chatScroll=!1;let e=this.renderRoot.querySelector(".chat-log");e&&(e.scrollTop=e.scrollHeight)}};var da=(o,e="")=>c`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||J["list-checks"])}</svg>`,Ft=o=>o===!0?!0:typeof o=="string"&&o.trim()?o.replace(/\s+/g," ").trim().slice(0,60):null,en=o=>class extends o{async _loadExternal(){if(!(!this.hass||!this.hass.resolvia)){try{this._ext=(await this.hass.callWS({type:"resolvia/external/get"})).ext||{}}catch{this._ext=this._ext||{}}this.requestUpdate()}}_extOn(){return!this._app("ext_off",!1)}_externalRaw(e,t){let a=this._ext&&this._ext[e];return Ft(a&&a[Lt(t)])}_externalOf(e,t){return this._extOn()?this._externalRaw(e,t):null}_externalText(e,t){let a=this._externalOf(e,t);return a?a===!0?"Servi\xE7o externo":`Servi\xE7o externo ${a}`:""}async _setTaskExternal(e,t,a,s=null){if(!(!this.hass||!this.hass.resolvia))try{this._ext=(await this.hass.callWS({type:"resolvia/external/set",entity_id:e,summary:t,value:Ft(a),...s!=null?{previous_summary:s}:{}})).ext||{},this.requestUpdate()}catch(i){Ee(this,i,"quem faz",ke("N\xE3o consegui guardar quem faz.",i))}}async _saveTaskExternal(e,t,a,s=null){let i=Ft(a.ext),r=Ft(a.extOrig);(i!==r||s&&r)&&await this._setTaskExternal(e,t,i,s)}_renderExternalOption(e){let t=this._extOn();return c`<div class="panel" id="quem-faz">
        ${this._secHead("hard-hat","Quem faz")}
        <div class="row switch-row">
          <div class="grow"><div class="label">${da("hard-hat","lbl-ic")}Serviços externos</div><div class="hint" style="white-space:normal">Quem faz cada item: vocês ou alguém de fora.</div></div>
          ${e(t,"Servi\xE7os externos",a=>this._saveAppPrefs({ext_off:a.target.checked?null:!0}))}
        </div>
      </div>`}_renderExternalTag(e,t){let a=this._externalOf(e,t.summary);return a?c`<span class="tag ext">${da("hard-hat")}${a===!0?"Servi\xE7o externo":ue(a,26)}</span>`:u}_renderExternalField(e,t=U.DUE_DATE|U.DESCRIPTION){if(!this._extOn())return u;let a=Ft(e.ext);return c`<div class="field">
        <span class="flabel">${da("hard-hat","lbl-ic")}Quem faz</span>
        <div class="chip-row ext-row">
          <button class="pick ${a?"":"on"}" @click=${()=>this._setForm({ext:null})}>${da("house")}<span>Nós mesmos</span></button>
          <button class="pick ${a?"on":""}" @click=${()=>this._setForm({ext:a||!0})}>${da("hard-hat")}<span>Serviço externo</span></button>
        </div>
        ${a?c`<input type="text" class="ext-who" maxlength="60" .value=${a===!0?"":a} placeholder="Quem? Eletricista, assistência técnica…" aria-label="Quem vai fazer"
              @input=${s=>this._setForm({ext:Ft(s.target.value)||!0})} />`:u}
      </div>`}};var De=(o,e="")=>c`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||J.circle)}</svg>`,jt=6,jc=15*1024*1024,Bc=/^[a-f0-9]{16}\.(?:jpg|png|pdf)$/,Ze=o=>(Array.isArray(o)?o.filter(e=>typeof e=="string"&&(Bc.test(e)||e.startsWith("blob:"))):[]).slice(0,jt),Hc=(o,e)=>o.length===e.length&&o.every((t,a)=>t===e[a]),tn=o=>!!o&&(o.type==="application/pdf"||/\.pdf$/i.test(o.name||""));function Uc(o){return o>0?o>=1024*1024?`${(o/1024/1024).toFixed(1).replace(".",",")} MB`:`${Math.max(1,Math.round(o/1024))} KB`:""}var an=o=>String(o).padStart(2,"0");function Vc(o){if(!(o>0))return"";let e=new Date(o);return`${an(e.getDate())}/${an(e.getMonth()+1)}/${e.getFullYear()}`}var Wc=o=>String(o||"").split("-").reverse().join("/");async function Yc(o,e=1600,t=.82){let a=URL.createObjectURL(o);try{let s=await new Promise((l,d)=>{let p=new Image;p.onload=()=>l(p),p.onerror=()=>d(new Error("Essa foto n\xE3o abriu. Use uma foto JPG ou PNG, ou um PDF.")),p.src=a}),i=Math.min(1,e/Math.max(s.naturalWidth,s.naturalHeight,1)),r=document.createElement("canvas");r.width=Math.max(1,Math.round(s.naturalWidth*i)),r.height=Math.max(1,Math.round(s.naturalHeight*i));let n=r.getContext("2d");return n.fillStyle="#fff",n.fillRect(0,0,r.width,r.height),n.drawImage(s,0,0,r.width,r.height),await new Promise((l,d)=>r.toBlob(p=>p?l(p):d(new Error("Essa foto n\xE3o abriu. Tente outra.")),"image/jpeg",t))}finally{URL.revokeObjectURL(a)}}var sn=o=>class extends o{_takePhotos(e){this._photos=e&&e.photos||{},e&&e.info&&(this._anexoInfo={...this._anexoInfo||{},...e.info}),e&&e.notebook&&(this._nb=e.notebook)}async _loadPhotos(){if(!(!this.hass||!this.hass.resolvia)){try{this._takePhotos(await this.hass.callWS({type:"resolvia/photos/get"}))}catch{this._photos=this._photos||{}}this.requestUpdate()}}_photosOf(e,t){let a=this._photos&&this._photos[e];return Ze(a&&a[Lt(t)])}_photoUrl(e){if(String(e).startsWith("blob:"))return e;let t=this.hass&&this.hass.resolvia;return t&&t.photoUrl?t.photoUrl(e):""}_anexo(e){return this._anexoInfo&&this._anexoInfo[e]||{}}_isPdfFile(e){return/\.pdf$/.test(e)||this._anexo(e).tipo==="PDF"}async _setTaskPhotos(e,t,a,s=null,i=null){if(!this.hass||!this.hass.resolvia)return!0;try{return this._takePhotos(await this.hass.callWS({type:"resolvia/photos/set",entity_id:e,summary:t,photos:Ze(a),...s!=null?{previous_summary:s}:{},...i?{antes:Ze(i)}:{}})),this.requestUpdate(),!0}catch(r){return Ee(this,r,"os anexos",ke("N\xE3o consegui guardar os anexos.",r)),!1}}async _saveTaskPhotos(e,t,a,s=null){let i=Ze(a.photos),r=Ze(a.photosOrig);(!Hc(i,r)||s)&&await this._setTaskPhotos(e,t,i,s,r)}async _addPhotos(e){let t=e.target,a=[...t.files||[]];return t.value="",this._addPhotoFiles(a)}async _addPhotoFiles(e){let t=[...e||[]].filter(l=>tn(l)||/^image\//.test(l.type||"image/")),a=this._form;if(!a||!t.length)return;let s=jt-Ze(a.photos).length;if(s<=0)return this._showToast(`No m\xE1ximo ${jt} anexos por item`);let i=this.hass&&this.hass.resolvia,r=a.fotosDe||(this._fotosDe=(this._fotosDe||0)+1);this._setForm({fotosDe:r,photosBusy:(a.photosBusy||0)+Math.min(s,t.length)});let n=l=>{let d=this._parentSheet;this._form&&this._form.fotosDe===r?this._setForm(l(this._form)):d&&d.form&&d.form.fotosDe===r&&(this._parentSheet={...d,form:{...d.form,...l(d.form)}})};for(let l of t.slice(0,s)){try{let d=tn(l);if(d&&l.size>jc)throw new Error("O arquivo \xE9 grande demais (at\xE9 15 MB).");let p=d?l:await Yc(l),h=String(l.name||"").slice(0,120),m=i&&i.uploadPhoto?await i.uploadPhoto(p,h):URL.createObjectURL(p);this._anexoInfo={...this._anexoInfo||{},[m]:{nome:h,tipo:d?"PDF":"JPG",tam:p.size||0,em:Date.now()}},n(g=>({photos:[...Ze(g.photos),m].slice(0,jt)}))}catch(d){Ee(this,d,"um anexo",Se(d,"N\xE3o consegui guardar o arquivo. Tente de novo."))}n(d=>({photosBusy:Math.max(0,(d.photosBusy||1)-1)}))}t.length>s&&this._showToast(`No m\xE1ximo ${jt} anexos por item`)}_taskPhotoCamera(){return this._camOk&&this._camOk()?this._openCamera({fotos:!0}):this._taskPhotoInput(!0)}_taskPhotoInput(e=!1){let t=document.createElement("input");t.type="file",t.accept=e?"image/*":"image/*,application/pdf,.pdf",e?t.setAttribute("capture","environment"):t.multiple=!(this._isHaAndroid&&this._isHaAndroid()),t.style.display="none",t.addEventListener("change",()=>{let a=[...t.files||[]];t.remove(),this._addPhotoFiles(a)}),document.body.appendChild(t),t.click()}async _addTaskShots(e){let t=[];for(let a of e||[]){try{t.push(await(await fetch(a.url)).blob())}catch{}a.url&&URL.revokeObjectURL(a.url)}return this._addPhotoFiles(t)}_renderPhotoTag(e,t){let a=this._photosOf(e,t.summary).length;return a?c`<span class="tag fotos" title="${a===1?"1 anexo":`${a} anexos`}">${De("paperclip")}${a}</span>`:u}async _apagarAnexo(e){let t=this._form;if(!t)return;let a=Ze(t.photosOrig),s=a.includes(e);if(this._setForm({photos:Ze(t.photos).filter(i=>i!==e),anexoApagar:null,...s?{photosOrig:a.filter(i=>i!==e)}:{},...t.anexoSug&&t.anexoSug.file===e?{anexoSug:null}:{}}),s&&t.photosAt){if(!await this._setTaskPhotos(t.photosAt.list,t.photosAt.summary,a.filter(i=>i!==e),null,a)){this._form&&this._form.photosAt===t.photosAt&&this._setForm({photos:t.photos,photosOrig:t.photosOrig});return}}else if(!String(e).startsWith("blob:")&&this.hass&&this.hass.resolvia)try{await this.hass.callWS({type:"resolvia/anexos/apagar",file:e})}catch{}this._showToast("Anexo apagado")}async _lerAnexo(e){let t=this._form;if(!(!t||t.anexoLendo)){this._setForm({anexoLendo:e,anexoSug:null});try{let a=await this.hass.callWS({type:"resolvia/anexos/ler",file:e}),s=a&&a.sugestoes||{},i={file:e,...s.titulo?{titulo:s.titulo}:{},...s.prazo&&(!this._dueOn||this._dueOn())?{prazo:s.prazo}:{}};!i.titulo&&!i.prazo&&this._showToast("A IA n\xE3o achou o nome nem o prazo nesse anexo"),this._form&&this._setForm({anexoLendo:null,anexoSug:i.titulo||i.prazo?i:null})}catch(a){this._form&&this._setForm({anexoLendo:null}),this._showToast(Se(a,"A IA n\xE3o conseguiu ler o anexo. Tente de novo."))}}}_usarSugestao(e){let t=this._form,a=t&&t.anexoSug;if(!a||!a[e])return;let s={...a};delete s[e];let i=s.titulo||s.prazo?s:null;e==="titulo"?this._setForm({summary:a.titulo,anexoSug:i}):this._setForm({date:a.prazo,cal:null,anexoSug:i})}async _mandarAnexo(e){let t=this._form;try{let a=await this.hass.callWS({type:"resolvia/notebook/mandar",file:e,titulo:t&&t.summary||""});a&&a.notebook&&(this._nb=a.notebook),this._showToast("Na fila do CorrerIA para o Gemini Notebook"),this.requestUpdate()}catch(a){this._showToast(Se(a,"N\xE3o consegui mandar ao Gemini Notebook. Tente de novo."))}}_renderAnexo(e,t,a){let s=this._anexo(t),i=this._isPdfFile(t),r=i?"PDF":s.tipo||"JPG",n=s.nome||`${i?"PDF":"Foto"} ${a+1}`,l=this._photoUrl(t),d=String(t).startsWith("blob:"),p=d?l:l?`${l}?baixar=1`:"",h=[r,Uc(s.tam),Vc(s.em)].filter(Boolean).join(" \xB7 "),m=Ze(e.photosOrig).includes(t),g=this._nb||{},x=g.anexos&&g.anexos[t],_=e.anexoLendo===t,w=e.anexoSug&&e.anexoSug.file===t?e.anexoSug:null;return c`<div class="anexo" data-file=${t}>
        ${i?c`<a class="anexo-thumb pdf" href=${l} target="_blank" rel="noopener" aria-label="Abrir ${n}">${De("file-text")}</a>`:c`<button class="anexo-thumb photo-open" @click=${f=>this._abrirFoto(t,f)} aria-label="Abrir a foto ${a+1}"><img src=${l} alt="Foto ${a+1}" width="56" height="56" loading="lazy" decoding="async" /></button>`}
        <div class="anexo-txt">
          <span class="anexo-nome" title=${n}>${n}</span>
          <span class="anexo-meta">${h}</span>
          ${x?c`<span class="anexo-nb ${x.estado==="erro"?"erro":""}">${x.texto}</span>`:u}
        </div>
        <div class="anexo-acts">
          ${p?c`<a class="text-btn" href=${p} download=${n}>${De("download")}Baixar</a>`:u}
          ${this._aiOn&&this._aiOn()&&!d&&this.hass&&this.hass.resolvia?c`<button class="text-btn" ?disabled=${!!e.anexoLendo} @click=${()=>this._lerAnexo(t)}>${De(_?"loader-circle":"sparkles",_?"ai-spin":"")}${_?"Lendo\u2026":"Ler com a IA"}</button>`:u}
          ${g.conectado&&m?c`<button class="text-btn" @click=${()=>this._mandarAnexo(t)}>${De("send")}Mandar ao Gemini Notebook</button>`:u}
          <button class="text-btn perigo" @click=${()=>this._setForm({anexoApagar:t})} aria-label="Apagar o anexo ${a+1}">${De("trash")}Apagar</button>
        </div>
        ${e.anexoApagar===t?c`<div class="anexo-confirma" role="alert">
              <span>Apagar ${n}? ${m?"O anexo sai do item agora.":"O anexo ainda n\xE3o foi salvo."}</span>
              <button class="btn outline sm" @click=${()=>this._setForm({anexoApagar:null})}>${De("x")}Cancelar</button>
              <button class="btn danger sm" @click=${()=>this._apagarAnexo(t)}>${De("trash")}Apagar</button>
            </div>`:u}
        ${w?c`<div class="anexo-sug">
              <span class="anexo-sug-t">${De("sparkles")}Sugestões da IA</span>
              ${w.titulo?c`<div class="anexo-sug-l"><span>Item: <b>${w.titulo}</b></span><button class="btn outline sm" @click=${()=>this._usarSugestao("titulo")} aria-label="Usar o item sugerido">${De("check")}Usar</button></div>`:u}
              ${w.prazo?c`<div class="anexo-sug-l"><span>Prazo: <b>${Wc(w.prazo)}</b></span><button class="btn outline sm" @click=${()=>this._usarSugestao("prazo")} aria-label="Usar o prazo sugerido">${De("check")}Usar</button></div>`:u}
              <button class="text-btn" @click=${()=>this._setForm({anexoSug:null})}>${De("x")}Fechar</button>
            </div>`:u}
      </div>`}_renderPhotosField(e){if(e.mirrored)return u;let t=Ze(e.photos),a=t.length+(e.photosBusy||0)>=jt,s=t.length||e.photosBusy?c`<div class="anexo-list">
              ${t.map((i,r)=>this._renderAnexo(e,i,r))}
              ${Array.from({length:e.photosBusy||0},()=>c`<div class="anexo busy" aria-label="Enviando">${De("loader-circle","ai-spin")}<span>Enviando…</span></div>`)}
            </div>`:u;return c`<div class="field photos-field">
        <span class="flabel">${De("paperclip","lbl-ic")}Anexos${t.length?c` <span class="count">(${t.length})</span>`:u}</span>
        <div class="chip-row photo-acts">
          <button class="pick" ?disabled=${a} @click=${()=>this._taskPhotoCamera()}>${De("camera")}<span>Tirar foto</span></button>
          <button class="pick" ?disabled=${a} @click=${()=>this._taskPhotoInput()}>${De("upload")}<span>Escolher arquivo</span></button>
        </div>
        ${s}
      </div>`}_abrirFoto(e,t){this._fotoDe=t&&t.currentTarget||null,this._photoView=e,this._fotoNao="";try{history.pushState({...history.state||{},rvFoto:!0},"")}catch{}this._fotoFoco(()=>this.renderRoot.querySelector(".photo-view .photo-close"))}_fecharFoto(e=!1){if(!this._photoView)return;let t=this._fotoDe;if(this._photoView=null,this._fotoDe=null,!e)try{history.state&&history.state.rvFoto&&(this._fotoVolta=!0,history.back())}catch{}this._fotoFoco(()=>t)}_fotoFoco(e){this.updateComplete&&this.updateComplete.then(()=>{let t=e();t&&t.isConnected&&t.focus({preventScroll:!0})})}_fotoPop(){return this._fotoVolta?(this._fotoVolta=!1,!0):!this._photoView||history.state&&history.state.rvFoto?!1:(this._fecharFoto(!0),!0)}async _fotoNaoAbriu(e){let t=await fetch(this._photoUrl(e),{method:"HEAD"}).catch(a=>a);this._photoView===e&&(this._fotoNao=t.status===404?"Esta foto n\xE3o est\xE1 mais guardada.":ke("N\xE3o consegui abrir a foto.",t instanceof Error?t:null))}_renderPhotoView(){let e=this._photoView;if(!e)return u;let t=()=>this._fecharFoto();return c`<div class="photo-view" role="dialog" aria-modal="true" aria-label="Foto" tabindex="-1" @click=${t} @keydown=${s=>{s.key==="Escape"&&(s.stopPropagation(),t())}}>
        ${this._fotoNao?c`<p class="photo-falta" role="status">${this._fotoNao}</p>`:c`<img src=${this._photoUrl(e)} alt="Foto do item" decoding="async" fetchpriority="high" @error=${()=>this._fotoNaoAbriu(e)} />`}
        <button class="icon-btn photo-close" @click=${t} aria-label="Fechar">${De("x")}</button>
      </div>`}};var ro=(o,e,t)=>`${o} ${o===1?e:t}`,no=(o,e,t="")=>[t,o?ro(o,"atrasado","atrasados"):"",e?`${Math.abs(e)} a ${e>0?"mais":"menos"} em 7 dias`:""].filter(Boolean).join(" \xB7 ");function ts(o){let e=o.reduce((r,n)=>r+n,0);if(!e)return o.map(()=>0);let t=o.map(r=>r/e*100),a=t.map(r=>r?Math.max(1,Math.floor(r)):0),s=100-a.reduce((r,n)=>r+n,0),i=t.map((r,n)=>[r-a[n],n]).filter(([,r])=>a[r]).sort((r,n)=>n[0]-r[0]);if(s>0)for(let[,r]of i.slice(0,s))a[r]++;else a[a.indexOf(Math.max(...a))]+=s;return a}var lo=o=>o&&Object.keys(o).length?Object.values(o).reduce((e,t)=>e+(Number(t)||0),0):null,on=o=>{let e=[...o].sort((t,a)=>Math.abs(a.d7)-Math.abs(t.d7));return e.slice(0,3).map(t=>`${t.name} ${t.d7>0?`+${t.d7}`:`\u2212${-t.d7}`}`).join(", ")+(e.length>3?` e mais ${e.length-3}`:"")};function co(o,e){let t=o.filter(a=>a.d7>0);if(e>0&&t.length)return{sinal:"ruim",frase:`Crescendo em 7 dias: ${on(t)}`};if(e<0){let a=o.filter(s=>s.d7<0);return{sinal:"bom",frase:`Diminuindo em 7 dias${a.length?`: ${on(a)}`:""}`}}return e===0?{sinal:"neutro",frase:"Igual a 7 dias atr\xE1s"}:{sinal:"neutro",frase:""}}function rn(o){let e=s=>(o.find(i=>i.key===s)||{n:0}).n,t=e("late");if(t){let s=o.reduce((i,r)=>i+(r.key==="none"?0:r.n),0);return{sinal:"ruim",frase:`${ro(t,"atrasado","atrasados")}: ${Math.max(1,Math.round(t/s*100))}% dos que t\xEAm prazo`}}let a=e("today")+e("week");return{sinal:"bom",frase:a?`Nada atrasado; ${a} ${a===1?"vence":"vencem"} nos pr\xF3ximos 7 dias`:"Nada atrasado"}}function nn(o,e=!0){return o?{sinal:"ruim",frase:ro(o,"servi\xE7o externo atrasado","servi\xE7os externos atrasados")}:e?{sinal:"bom",frase:"Nenhum servi\xE7o externo atrasado"}:{sinal:"neutro",frase:""}}var wt=(o,e="")=>c`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||J["list-checks"])}</svg>`,Kc=6,ln=[{key:"late",label:"Atrasados",icon:"circle-alert"},{key:"today",label:"Hoje",icon:"clock"},{key:"week",label:"Pr\xF3ximos 7 dias",icon:"calendar-days"},{key:"later",label:"Mais adiante",icon:"calendar"},{key:"none",label:"Sem prazo",icon:"calendar-off"}],mo=[{id:"resumo",ic:"chart-column",name:"Resumo"},{id:"atrasadas-tempo",ic:"activity",name:"Atrasados ao longo do tempo"},{id:"semanas",ic:"chart-column",name:"Criados \xD7 conclu\xEDdos por semana"},{id:"idades",ic:"hourglass",name:"Idade dos itens pendentes"},{id:"listas",ic:"list-checks",name:"Por lista"},{id:"rooms",ic:"door-open",name:"Por c\xF4modo"},{id:"equips",ic:"package",name:"Por equipamento"},{id:"prazos",ic:"calendar-clock",name:"Por prazo"},{id:"pessoas",ic:"users",name:"Conclu\xEDdos por pessoa"},{id:"repetidas",ic:"repeat",name:"Repetidos: em dia \xD7 atrasados"},{id:"quem",ic:"hard-hat",name:"Quem faz"}],Gc=["atrasadas-tempo","semanas","idades","pessoas","repetidas"];function po(o,e=mo.map(t=>t.id)){let t=(Array.isArray(o)?o:[]).filter((a,s,i)=>e.includes(a)&&i.indexOf(a)===s);return[...t,...e.filter(a=>!t.includes(a))]}function Qc(o,e,t){let a=[...o],s=a.indexOf(e),i=a.indexOf(t);return s<0||i<0||s===i||(a.splice(s,1),a.splice(i,0,e)),a}var Xc=o=>o.status==="completed",ho=o=>Math.round(Date.UTC(+o.slice(0,4),+o.slice(5,7)-1,+o.slice(8,10))/864e5),Bt=o=>`${Number(o.slice(8,10))}/${Number(o.slice(5,7))}`;function as(o){return o.map((e,t)=>[e,t]).filter(([e])=>e.n>0).sort((e,t)=>t[0].n-e[0].n||e[1]-t[1]).map(([e])=>e)}function ss(o,e=Kc){if(o.length<=e+1)return{shown:o,more:0,moreN:0};let t=o.slice(e);return{shown:o.slice(0,e),more:t.length,moreN:t.reduce((a,s)=>a+s.n,0)}}function cn(o,e=new Date){let t=Pe(o,e);return t?t.overdue?"late":t.diff===0?"today":t.diff<7?"week":"later":"none"}var uo=(o,e)=>o&&e?Math.max(1,Math.round(o/e*100)):0;function Jc({lists:o=[],due:e=!0,rooms:t=null,equips:a=null,roomsOf:s=()=>[],equipsOf:i=()=>[],extOf:r=()=>null,now:n=new Date}={}){let l=new Set((t||[]).map(k=>k.id)),d=new Map((a||[]).map(k=>[k.id,k])),p=new Map,h=new Map,m=new Map,g=new Map,x=new Map,_=Object.fromEntries(ln.map(k=>[k.key,0])),w=(k,L)=>k.set(L,(k.get(L)||0)+1),f=0,S=0,q=0,$=0,R=0,T=0,E=0,O=!1,se=o.map(k=>{let L=(k.items||[]).filter(A=>!Xc(A)),j=k.items?L.length:Number(k.pending)||0;f+=j,S+=(k.items||[]).length-L.length;let G=e&&!k.noDue;G&&L.length&&(O=!0);let I=0;for(let A of L){let V=G&&cn(A.due,n)==="late";V&&I++;let re=a?[...new Set(i(k.id,A.summary))].filter(he=>d.has(he)):[];if(a){for(let he of re)w(h,he),V&&w(g,he);re.length||$++}if(t){let he=new Set([...s(k.id,A.summary),...re.map(ae=>d.get(ae).comodo)].filter(ae=>l.has(ae)));for(let ae of he)w(p,ae),V&&w(m,ae);he.size||q++}let de=r(k.id,A.summary);if(!de)R++;else if(T++,V&&E++,typeof de=="string"){let he=x.get(ge(de))||{name:de,n:0};he.n++,x.set(ge(de),he)}e&&_[G?cn(A.due,n):"none"]++}return{id:k.id,name:k.name,color:k.color,icon:k.icon,n:j,late:I}});return{pending:f,done:S,lists:as(se),rooms:t?{rows:as(t.map(k=>({id:k.id,name:k.nome,n:p.get(k.id)||0,late:m.get(k.id)||0}))),none:q}:null,equips:a?{rows:as(a.map(k=>({id:k.id,name:k.nome,room:k.room||"",n:h.get(k.id)||0,late:g.get(k.id)||0}))),none:$}:null,due:O?ln.map(k=>({...k,n:_[k.key]})).filter(k=>k.n):null,ext:T?{house:R,ext:T,late:E,prazos:O,who:as([...x.values()])}:null}}var Zc=o=>o.length>1?`${o.slice(0,-1).join(", ")} e ${o[o.length-1]}`:o[0],dn=o=>class extends o{_chartsLine(){return`Itens pendentes por ${Zc(["lista",this._roomsOn()&&"c\xF4modo",this._equipsOn()&&"equipamento",this._dueOn()&&"prazo"].filter(Boolean))}.`}_chartsData(e=new Date){let t=this._roomsOn();return Jc({lists:this._visible(),due:this._dueOn(),rooms:t?this._roomList():null,equips:this._equipsOn()?this._equipList().map(a=>({...a,room:t&&this._roomName(a.comodo)||""})):null,roomsOf:(a,s)=>this._roomIdsOf(a,s),equipsOf:(a,s)=>this._equipIdsOf(a,s),extOf:(a,s)=>this._externalOf(a,s),now:e})}_chartsPref(e){let t=this._app?this._app(e,null):null;return Array.isArray(t)?t:null}_chartsHidden(){return new Set(this._chartsPref("charts_hidden")||[])}_chartsAvail(e){return e==="atrasadas-tempo"||e==="prazos"?this._dueOn():e==="rooms"?this._roomsOn():e==="equips"?this._equipsOn():e==="repetidas"?!this._repeatOn||this._repeatOn():e==="quem"?!this._extOn||this._extOn():!0}_dropChartCard(e,t){this._saveAppPrefs({charts_order:Qc(po(this._chartsPref("charts_order")),e,t)})}_showChartCard(e,t){let a=[...this._chartsHidden()].filter(s=>s!==e);t||a.push(e),this._saveAppPrefs({charts_hidden:a.length?a:null})}_renderChartsSheet(){let e=this._chartsHidden(),t=po(this._chartsPref("charts_order")),a=s=>{let i=mo.find(r=>r.id===s);return s==="equips"&&this._soBens&&this._soBens()?{...i,ic:"car",name:"Por bens"}:i};return this._renderOrderSheet({note:"A ordem dos Gr\xE1ficos e quais cart\xF5es aparecem, para todos da casa.",rows:t.filter(s=>this._chartsAvail(s)).map(s=>({...a(s),off:e.has(s)})),drop:(s,i)=>this._dropChartCard(s,i),reset:t.join()!==mo.map(s=>s.id).join()?()=>this._saveAppPrefs({charts_order:null}):null,show:(s,i)=>this._showChartCard(s,i)})}_gPanel(e,t,a,s){return c`<div class="panel g-panel" id="g-${e}">
        <div class="mais-head"><span class="mais-ic" aria-hidden="true">${wt(t)}</span><h2>${a}</h2></div>
        ${s}
      </div>`}_gResumo(e,t=this._hist){let a=n=>((e.due||[]).find(l=>l.key===n)||{n:0}).n,s=this._visible().length,i=t?t.feitas7:null,r=[{ic:"list-todo",n:e.pending,t:e.pending===1?"Pendente":"Pendentes",sub:`em ${Y(e.lists.length,"lista","listas")}`},{ic:"circle-check",n:t?i:"\u2013",t:i===1?"Conclu\xEDdo":"Conclu\xEDdos",sub:t?t.historico<7?`desde ${Bt(t.inicio)}`:`em 7 dias \xB7 ${Y(t.criadas7,"criado","criados").replace(" ","\xA0")}`:"em 7 dias",cls:t&&i&&i>=t.criadas7?"bom":""},...this._dueOn()?[{ic:"triangle-alert",n:a("late"),t:a("late")===1?"Atrasado":"Atrasados",cls:a("late")?"late":""},{ic:"calendar-clock",n:a("today"),t:"Para hoje"}]:[{ic:"layout-list",n:s,t:s===1?"Lista":"Listas"},...e.ext?[{ic:"hard-hat",n:e.ext.ext,t:"Servi\xE7o externo"}]:[]]];return c`<div class="panel g-panel g-full" id="g-resumo">
        <div class="mais-head"><span class="mais-ic" aria-hidden="true">${wt("chart-column")}</span><h2>Resumo</h2></div>
        <div class="g-kpis" style="--k:${r.length}">
          ${r.map(n=>c`<div class="g-kpi ${n.cls||""}"><span class="g-kpi-ic">${wt(n.ic)}</span><b>${n.n}</b><span class="g-kpi-t">${n.t}</span>${n.sub?c`<small>${n.sub}</small>`:u}</div>`)}
        </div>
      </div>`}_gSplit(e,t){return t.length<2?u:c`<div class="g-split" role="img" aria-label="${e}: ${t.map(a=>`${a.name} ${a.n}`).join(", ")}">
        ${t.map(a=>c`<i class=${a.cls||""} style="flex:${a.n} 1 0;${a.style||""}" title="${a.name}: ${a.n}"></i>`)}
      </div>`}_gRow({name:e,sub:t="",n:a,max:s,pct:i=null,tile:r="",cls:n="",style:l=""}){return c`<div class="g-row ${r?"":"bare"} ${i!=null?"with-pct":""} ${n}" style=${l}>${r?c`<span class="g-tile">${wt(r)}</span>`:u}
        <span class="g-name"><b>${e}</b>${t?c`<small>${t}</small>`:u}</span>
        <span class="g-n">${a}</span>
        <span class="g-bar"><i style="width:${uo(a,s)}%"></i></span>
        ${i!=null?c`<span class="g-pct">${i}%</span>`:u}</div>`}_gMore(e,t){return e.more?c`<div class="g-more"><span class="g-more-t">+${Y(e.more,t[0],t[1])}</span><span class="g-n">${e.moreN}</span></div>`:u}_gLists(e,t=this._hist){let a=ss(e),s=d=>_e(d.color,this._dark),i=d=>t&&t.listas&&t.listas[d.id]?t.listas[d.id].d7:0,r=d=>no(d.late,i(d)),n=co(e.map(d=>({...d,d7:i(d)})),t&&t.listas?lo(Object.fromEntries(Object.entries(t.listas).map(([d,p])=>[d,p.d7]))):null),l=[...a.shown.map(d=>({name:d.name,n:d.n,style:s(d)})),...a.more?[{name:`+${Y(a.more,"lista","listas")}`,n:a.moreN,cls:"k-rest"}]:[]];return this._gPanel("listas","list-checks","Por lista",c`${n.frase?this._gSinal(n.sinal,n.frase):u}${this._gSplit("Pendentes por lista",l)}
          ${a.shown.map(d=>this._gRow({name:d.name,sub:r(d),n:d.n,max:e[0].n,tile:d.icon,style:s(d),cls:d.late?"tem-late":""}))}
          ${this._gMore(a,["lista","listas"])}`)}_gPlaces(e,t,a,s,i,r=this._hist){let[n,l,d]=i;if(!s.rows.length)return this._gPanel(e,t,a,c`<p class="panel-lead g-empty">${l}</p>`);let p=ss(s.rows),h=r&&r.lugares?r.lugares[e==="rooms"?"comodos":"equipamentos"]:null,m=x=>h&&h[x.id]||0,g=co(s.rows.map(x=>({...x,d7:m(x)})),lo(h));return this._gPanel(e,t,a,c`${g.frase?this._gSinal(g.sinal,g.frase):u}${p.shown.map(x=>this._gRow({name:x.name,sub:no(x.late,m(x),x.room||""),n:x.n,max:s.rows[0].n,cls:x.late?"tem-late":"",style:e==="rooms"?this._comodoCor(x.id):""}))}
          ${this._gMore(p,d)}
          ${s.none?c`<p class="g-foot">${n}: <b>${s.none}</b></p>`:u}`)}_gDue(e){let t=ts(e.map(i=>i.n)),a=Math.max(...e.map(i=>i.n)),s=rn(e);return this._gPanel("prazos","calendar-clock","Por prazo",c`${this._gSinal(s.sinal,s.frase)}${this._gSplit("Pendentes por prazo",e.map(i=>({name:i.label,n:i.n,cls:`k-${i.key}`})))}
          ${e.map((i,r)=>this._gRow({name:i.label,n:i.n,max:a,pct:t[r],tile:i.icon,cls:`k-${i.key}`}))}`)}_gWho(e){let t=e.who.length?e.who[0].name+(e.who.length>1?` +${e.who.length-1}`:""):"",a=[{key:"house",name:"N\xF3s mesmos",n:e.house,icon:"house"},{key:"ext",name:"Servi\xE7o externo",n:e.ext,icon:"hard-hat",sub:t}].filter(r=>r.n),s=ts(a.map(r=>r.n)),i=nn(e.late||0,!!e.prazos);return this._gPanel("quem","hard-hat","Quem faz",c`${i.frase?this._gSinal(i.sinal,i.frase):u}${this._gSplit("Quem faz",a.map(r=>({name:r.name,n:r.n,cls:`k-${r.key}`})))}
          ${a.map((r,n)=>this._gRow({name:r.name,sub:r.sub,n:r.n,max:Math.max(e.house,e.ext),pct:s[n],tile:r.icon,cls:`k-${r.key}`}))}`)}_histLoad(e=Date.now()){let t=this._visible().map(s=>s.id),a=t.join(",");this._histBusy||this._histIds===a&&e-this._histAt<6e4||(this._histBusy=!0,this.hass.callWS({type:"resolvia/historico/get",ids:t}).then(s=>{this._hist=s,this._histErro=""}).catch(s=>{this._histErro=lt(s,"ResolvIA")}).finally(()=>{this._histBusy=!1,this._histAt=Date.now(),this._histIds=a,this.requestUpdate()}))}_histDeNovo(){this._histErro="",this._histAt=0,this.requestUpdate()}_gAinda(e){return c`<p class="panel-lead g-empty g-ainda">${wt("hourglass")}<span>${e}</span></p>`}_gSinal(e,t){return c`<p class="g-sinal ${e}">${wt(e==="ruim"?"triangle-alert":e==="bom"?"circle-check":"activity")}<span>${t}</span></p>`}_gAtrasadasTempo(e){let t=e.atrasadas;if(!t.pronto)return this._gPanel("atrasadas-tempo","activity","Atrasados ao longo do tempo",this._gAinda("Ainda juntando dados: o gr\xE1fico aparece com 1 semana de hist\xF3rico."));let a=t.serie,s=300,i=90,r=Math.max(1,...a.map(h=>h.n)),n=ho(a[0].dia),l=Math.max(1,ho(a[a.length-1].dia)-n),p=a.map(h=>[(ho(h.dia)-n)/l*s,i-h.n/r*(i-6)-3]).map(([h,m])=>`${h.toFixed(1)},${m.toFixed(1)}`).join(" ");return this._gPanel("atrasadas-tempo","activity","Atrasados ao longo do tempo",c`${this._gSinal(t.sinal,t.frase)}
          <div class="g-linha ${t.sinal}" role="img" aria-label="Atrasados por dia: ${a.map(h=>`${Bt(h.dia)} ${h.n}`).join(", ")}">
            <span class="g-max">${r}</span>
            <svg viewBox="0 0 ${s} ${i}" preserveAspectRatio="none" aria-hidden="true">
              ${ks`<polygon class="g-area" points="0,${i} ${p} ${s},${i}"></polygon><polyline class="g-traco" points=${p}></polyline>`}
            </svg>
          </div>
          <div class="g-eixo"><span>${Bt(a[0].dia)}</span><span>Hoje</span></div>`)}_gSemanas(e){let t=e.semanas;if(!t.pronto)return this._gPanel("semanas","chart-column","Criados \xD7 conclu\xEDdos por semana",this._gAinda("Ainda juntando dados: o gr\xE1fico aparece com 2 semanas de hist\xF3rico."));let a=Math.max(1,...t.serie.map(n=>Math.max(n.criadas,n.feitas))),s=n=>n?Math.max(4,Math.round(n/a*100)):0,i=t.serie.reduce((n,l)=>n+l.criadas,0),r=t.serie.reduce((n,l)=>n+l.feitas,0);return this._gPanel("semanas","chart-column","Criados \xD7 conclu\xEDdos por semana",c`${this._gSinal(t.sinal,t.frase)}
          <div class="g-cols" role="img" aria-label="Por semana: ${t.serie.map(n=>`at\xE9 ${Bt(n.ate)} ${n.criadas} criados e ${n.feitas} conclu\xEDdos`).join("; ")}">
            ${t.serie.map(n=>c`<div class="g-col">
                <div class="g-col-bars"><i class="k-criadas" style="height:${s(n.criadas)}%"></i><i class="k-feitas" style="height:${s(n.feitas)}%"></i></div>
                <small>${Bt(n.de)}</small>
              </div>`)}
          </div>
          <div class="g-leg"><span><i class="k-criadas"></i>Criados <b>${i}</b></span><span><i class="k-feitas"></i>Concluídos <b>${r}</b></span></div>
          <p class="g-foot">Criados conta também os repetidos que voltaram.</p>`)}_gIdades(e){let t=e.idades,a=t.faixas.filter(r=>r.n);if(!a.length)return u;let s=Math.max(...a.map(r=>r.n)),i=ts(a.map(r=>r.n));return this._gPanel("idades","hourglass","Idade dos itens pendentes",c`${t.frase?this._gSinal(t.sinal,t.frase):u}
          ${a.map((r,n)=>this._gRow({name:r.nome,n:r.n,max:s,pct:i[n],cls:`k-${r.key}`}))}
          ${t.desde?c`<p class="g-foot">Desde ${Bt(t.desde.dia)}: <b>${t.desde.n}</b> já estavam nas listas quando o app começou a contar.</p>`:u}`)}_gPessoas(e){let t=e.pessoas,a=t.linhas.map(i=>({name:i.nome,n:i.n,style:i.cor?_e(He(i.cor),this._dark):""}));if(!a.length)return this._gPanel("pessoas","users","Conclu\xEDdos por pessoa",this._gAinda("Ainda juntando dados: o gr\xE1fico aparece quando o app souber quem concluiu um item."));let s=ss(a);return this._gPanel("pessoas","users","Conclu\xEDdos por pessoa",c`<p class="g-lead">Nas últimas 4 semanas.</p>
          ${s.shown.map(i=>this._gRow({...i,max:a[0].n}))}
          ${this._gMore(s,["pessoa","pessoas"])}
          ${t.sem?c`<p class="g-foot">Sem saber quem: <b>${t.sem}</b></p>`:u}`)}_gRepetidas(e){let t=e.repetidas;if(!t.linhas.length)return this._gPanel("repetidas","repeat","Repetidos: em dia \xD7 atrasados",this._gAinda("Ainda juntando dados: o gr\xE1fico aparece quando um item que se repete for conclu\xEDdo."));let a=t.linhas.map(i=>({...i,n:i.ok+i.late+i.sem})),s=ss(a);return this._gPanel("repetidas","repeat","Repetidos: em dia \xD7 atrasados",c`${this._gSinal(t.sinal,t.frase)}
          ${s.shown.map(i=>c`<div class="g-row bare duo">
              <span class="g-name"><b>${i.nome}</b><small>${[i.ok?`${i.ok} em dia`:"",i.late?`${i.late} ${i.late===1?"atrasado":"atrasados"}`:"",i.sem?`${i.sem} sem prazo`:""].filter(Boolean).join(" \xB7 ")}</small></span>
              <span class="g-n">${i.n}</span>
              <span class="g-bar"><i class="k-feitas" style="width:${uo(i.ok,i.n)}%"></i><i class="k-late" style="width:${uo(i.late,i.n)}%"></i></span>
            </div>`)}
          ${this._gMore(s,["item","itens"])}
          <p class="g-foot">Nos últimos 90 dias.</p>`)}_renderCharts(){let e=this._semLista("chart-column");if(e)return c`<section class="page">${this._renderPageHead("Gr\xE1ficos",null,"lateral")}${e}</section>`;let t=this._chartsData(),a=this._hist,s={text:t.pending?`${Y(t.pending,"pendente","pendentes")} em ${Y(t.lists.length,"lista","listas")}`:"Nada pendente"},i={resumo:()=>t.pending?this._gResumo(t):u,"atrasadas-tempo":()=>a&&this._dueOn()?this._gAtrasadasTempo(a):u,semanas:()=>a?this._gSemanas(a):u,idades:()=>a&&t.pending?this._gIdades(a):u,listas:()=>t.pending?this._gLists(t.lists):u,rooms:()=>t.pending&&t.rooms?this._gPlaces("rooms","door-open","Por c\xF4modo",t.rooms,["Sem c\xF4modo","Nenhum item pendente com c\xF4modo.",["c\xF4modo","c\xF4modos"]]):u,equips:()=>t.pending&&t.equips?this._soBens()?this._gPlaces("equips","car","Por bens",t.equips,["Sem bem","Nenhum item pendente com bem.",["bem","bens"]]):this._gPlaces("equips","package","Por equipamento",t.equips,["Sem equipamento","Nenhum item pendente com equipamento.",["equipamento","equipamentos"]]):u,prazos:()=>t.pending&&t.due?this._gDue(t.due):u,pessoas:()=>a?this._gPessoas(a):u,repetidas:()=>a&&a.repetidas?this._gRepetidas(a):u,quem:()=>t.pending&&t.ext?this._gWho(t.ext):u},r=this._chartsHidden(),n=po(this._chartsPref("charts_order")).filter(d=>!r.has(d)).map(d=>i[d]()),l=!a&&this._histErro&&Gc.some(d=>!r.has(d));return c`<section class="page">
        ${this._renderPageHead("Gr\xE1ficos",s,"lateral")}
        ${l?gt(`Alguns gr\xE1ficos n\xE3o abriram. ${this._histErro}`,()=>this._histDeNovo()):u}
        ${t.pending?c`${this._dobrarTudo(".g-grid > .panel > .mais-head")}<div class="g-grid">${n}</div>`:c`<div class="panel">
                <div class="empty">
                  <div class="em-icon">${wt("chart-column")}</div>
                  <h3>Nada pendente</h3>
                </div>
              </div>
              ${a?c`<div class="g-grid">${n}</div>`:u}`}
        ${""}
        ${t.pending||a?c`<button class="add-line now-order" @click=${()=>this._openSheet("graficos")}>${wt("sliders-horizontal")}Ordem dos cartões</button>`:u}
      </section>`}},pn=`
  .g-panel { padding-bottom: 12px; }
  .g-panel.fechada { padding-bottom: 6px; }
  /* 2.150.0: o Resumo, os n\xFAmeros do alto (os .g-kpis da CronologIA e do MemorIA), 18 px at\xE9 a borda de baixo */
  .g-kpis { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin: 0 0 6px; }
  /* 2.151.0: o \xEDcone e o nome em cima, o n\xFAmero embaixo */
  .g-kpi { display: grid; grid-template-columns: 30px minmax(0, 1fr); align-items: center; align-content: start; column-gap: 10px; row-gap: 6px;
    padding: 12px 14px; border-radius: 14px; background: var(--rv-surface-2); border: 1px solid var(--rv-line); min-width: 0; container: kpi / inline-size; }
  .g-kpi-ic { grid-column: 1; grid-row: 1; width: 30px; height: 30px; border-radius: 9px; display: grid; place-items: center; background: var(--rv-accent-soft); color: var(--rv-accent-ink); }
  .g-kpi-ic .i { width: 18px; height: 18px; }
  .g-kpi > .g-kpi-t { grid-column: 2 / -1; grid-row: 1; min-width: 0; font-size: 14px; font-weight: 600; line-height: 1.2; }
  .g-kpi > b { grid-column: 1 / 3; grid-row: 2; min-width: 0; font-family: var(--rv-display); font-size: 26px; font-weight: 700; line-height: 1.05; font-variant-numeric: tabular-nums; }
  .g-kpi > small { grid-column: 1 / -1; grid-row: 3; margin-top: -4px; font-size: 13px; color: var(--rv-muted); }
  .g-kpi.late > b { color: var(--rv-late); }
  /* 2.175.0 (RE-T19; \xABnada corta em 320 px\xBB): onde o nome n\xE3o cabe ao lado do \xEDcone, ele vai para a linha de baixo */
  @container kpi (max-width: 115.98px) {
    .g-kpi > .g-kpi-t { grid-column: 1 / -1; grid-row: 2; }
    .g-kpi > b { grid-row: 3; }
    .g-kpi > small { grid-row: 4; }
  }
  @media (min-width: 640px) {
    .g-kpis { grid-template-columns: repeat(var(--k, 4), minmax(0, 1fr)); }
  }
  .g-split { display: flex; gap: 2px; height: 12px; margin: 0 0 12px; }
  .g-split i { display: block; min-width: 4px; background: var(--c, var(--rv-accent)); }
  .g-split i:first-child { border-radius: 6px 0 0 6px; }
  .g-split i:last-child { border-radius: 0 6px 6px 0; }
  .g-split i:only-child { border-radius: 6px; }
  .g-row { display: grid; grid-template-columns: 34px minmax(0, 1fr) auto; grid-template-rows: auto auto; column-gap: 12px; row-gap: 7px; align-items: center;
    width: calc(100% + 16px); margin: 0 -8px; padding: 9px 8px; border-radius: 12px; text-align: left; color: var(--rv-text); }
  .g-row.bare { grid-template-columns: minmax(0, 1fr) auto; }
  .g-tile { grid-row: 1 / 3; width: 34px; height: 34px; border-radius: 11px; display: grid; place-items: center; background: var(--cs, var(--rv-surface-2)); color: var(--ci, var(--rv-text-2)); }
  .g-tile .i { width: 18px; height: 18px; }
  /* 2.177.0 (o nome principal sai inteiro): o nome comprido passa para a linha de baixo, e o que vem ao lado dele (o c\xF4modo de
     um equipamento, os n\xFAmeros de um c\xF4modo) desce inteiro quando n\xE3o cabe */
  .g-name { display: flex; flex-wrap: wrap; align-items: baseline; column-gap: 8px; min-width: 0; }
  .g-name b { max-width: 100%; min-width: 0; font-size: 15px; font-weight: 600; line-height: 20px; overflow-wrap: break-word; }
  .g-name small { max-width: 100%; min-width: 0; font-size: 13px; line-height: 18px; color: var(--rv-muted); }
  .g-n { font-family: var(--rv-display); font-size: 20px; font-weight: 600; line-height: 1; text-align: right; font-variant-numeric: tabular-nums; }
  .g-bar { grid-column: 2 / -1; height: 8px; border-radius: 4px; background: var(--rv-surface-2); overflow: hidden; }
  .g-row.bare .g-bar { grid-column: 1 / -1; }
  .g-row.with-pct .g-bar { grid-column: 2 / 3; }
  .g-row.bare.with-pct .g-bar { grid-column: 1 / 2; }
  .g-bar i { display: block; height: 100%; border-radius: 4px; background: var(--c, var(--rv-accent)); }
  .g-pct { font-size: 13px; line-height: 1; color: var(--rv-muted); text-align: right; font-variant-numeric: tabular-nums; }
  .g-more { display: flex; align-items: center; gap: 10px; min-height: 44px; font-size: 15px; font-weight: 600; }
  .g-more-t { flex: 1; text-align: left; }
  .g-more .g-n { color: var(--rv-muted); }
  .g-foot { margin: 4px 0 6px; font-size: 13.5px; color: var(--rv-muted); }
  .g-foot b { color: var(--rv-text); font-weight: 600; font-variant-numeric: tabular-nums; }
  .g-empty { margin: 0 0 8px; }
  /* the colors of Prazos (late red, today amber), then greys going quiet; never the accent (the Cor do dia can be red) */
  :host { --g-today: #f59e0b; --g-week: #7b6d6e; --g-later: #ab9c9d; --g-none: #d9cbc8; }
  :host([dark]) { --g-today: var(--rv-today); --g-week: #a59798; --g-later: #7d7071; --g-none: #594d4e; }
  .k-rest { --c: var(--g-later); }
  .k-late { --c: var(--rv-late); --cs: var(--rv-late-soft); --ci: var(--rv-late); }
  .k-today { --c: var(--g-today); --cs: var(--rv-today-soft); --ci: var(--rv-today); }
  .k-week { --c: var(--g-week); }
  .k-later { --c: var(--g-later); }
  .k-none { --c: var(--g-none); --ci: var(--rv-muted); }
  .k-house { --c: var(--g-later); }
  .k-ext { --c: var(--rv-ext); --cs: var(--rv-ext-soft); --ci: var(--rv-ext); }
  /* 2.159.0: os de tend\xEAncia. Verde o que est\xE1 bom, vermelho o que est\xE1 ruim, cinza o resto (nunca a cor do app) */
  :host { --g-ok: #1a7f37; --g-ok-ink: #166c2f; --g-ok-soft: rgba(26, 127, 55, 0.12); } /* o --g-ok-ink: o texto em cima do --g-ok-soft (4,5:1) */
  :host([dark]) { --g-ok: #4ac26b; --g-ok-ink: #4ac26b; --g-ok-soft: rgba(74, 194, 107, 0.16); }
  .k-feitas { --c: var(--g-ok); }
  .k-criadas { --c: var(--g-later); }
  .k-novas { --c: var(--g-later); }
  .k-meio { --c: var(--g-today); }
  .g-kpi.bom > b { color: var(--g-ok); }
  .g-row.tem-late .g-name small { color: var(--rv-late); }
  .g-sinal { display: flex; align-items: flex-start; gap: 8px; margin: 0 0 12px; padding: 8px 12px; border-radius: 12px; font-size: 14px; font-weight: 600; line-height: 20px;
    background: var(--rv-surface-2); color: var(--rv-text-2); }
  .g-sinal .i { width: 18px; height: 18px; flex: none; margin-top: 1px; }
  .g-sinal.ruim { background: var(--rv-late-soft); color: var(--rv-late-ink); }
  .g-sinal.bom { background: var(--g-ok-soft); color: var(--g-ok-ink); }
  .g-ainda { display: flex; align-items: flex-start; gap: 8px; color: var(--rv-muted); }
  .g-ainda .i { width: 18px; height: 18px; flex: none; margin-top: 2px; }
  .g-lead { margin: 0 0 8px; font-size: 13.5px; color: var(--rv-muted); }
  .g-linha { position: relative; height: 120px; padding: 18px 0 0; border-bottom: 1px solid var(--rv-line); --c: var(--g-week); }
  .g-linha.ruim { --c: var(--rv-late); }
  .g-linha.bom { --c: var(--g-ok); }
  .g-linha svg { display: block; width: 100%; height: 100%; overflow: visible; }
  .g-traco { fill: none; stroke: var(--c); stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; vector-effect: non-scaling-stroke; }
  .g-area { fill: var(--c); opacity: 0.12; stroke: none; }
  .g-max { position: absolute; top: 0; left: 0; font-size: 12px; line-height: 16px; color: var(--rv-muted); font-variant-numeric: tabular-nums; }
  .g-eixo { display: flex; justify-content: space-between; margin: 6px 0 4px; font-size: 13px; color: var(--rv-muted); }
  .g-cols { display: flex; align-items: stretch; gap: 6px; height: 130px; border-bottom: 1px solid var(--rv-line); }
  .g-col { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; }
  .g-col-bars { flex: 1; display: flex; align-items: flex-end; justify-content: center; gap: 2px; }
  .g-col-bars i { display: block; flex: 0 1 12px; min-width: 4px; border-radius: 4px 4px 0 0; background: var(--c); }
  .g-col small { margin: 0 -3px -22px; padding-top: 6px; font-size: 12px; line-height: 16px; color: var(--rv-muted); text-align: center; white-space: nowrap; }
  .g-cols + .g-leg { margin-top: 28px; }
  .g-leg { display: flex; flex-wrap: wrap; gap: 6px 16px; margin: 0 0 6px; font-size: 13.5px; color: var(--rv-text-2); }
  .g-leg span { display: inline-flex; align-items: center; gap: 6px; }
  .g-leg i { display: block; width: 10px; height: 10px; border-radius: 3px; background: var(--c); }
  .g-leg b { color: var(--rv-text); font-variant-numeric: tabular-nums; }
  .g-row.duo .g-bar { display: flex; }
  .g-row.duo .g-bar i { border-radius: 0; }
  .g-row.duo .g-bar i:first-child { border-radius: 4px 0 0 4px; }
  .g-row.duo .g-bar i:last-child { border-radius: 0 4px 4px 0; }
  @media (min-width: 1000px) {
    /* 2.121.0 (o dono: "igual fizemos no correria, deixar as bordas ficarem do mesmo tamanho e aumentar se precisar uma borda
       de um card para equalizar com o tamanho do outro"): duas colunas, na ordem, os dois de uma linha com a altura do maior;
       um fechado fica s\xF3 com o t\xEDtulo */
    .g-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; margin-bottom: 18px; align-items: stretch; }
    .g-grid > .g-panel { margin: 0; }
    .g-grid > .g-panel.fechada { align-self: start; }
    .g-grid > .g-panel.g-full { grid-column: 1 / -1; }
  }
`;var ed=(o,e="")=>c`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||J["list-checks"])}</svg>`,os=o=>String(o).padStart(2,"0"),is=o=>`${o.getFullYear()}-${o.getMonth()}-${o.getDate()}`;function td(o,e=new Date){let t=new Date(o&&o.em);if(!o||Number.isNaN(t.getTime()))return"";let a=new Date(e.getFullYear(),e.getMonth(),e.getDate()-1),s=is(t)===is(e)?"hoje":is(t)===is(a)?"ontem":`em ${os(t.getDate())}/${os(t.getMonth()+1)}`;return`${o.cliente} usou ${s} \xE0s ${os(t.getHours())}:${os(t.getMinutes())}.`}var hn=o=>class extends o{async _loadCorreria(){if(!(!this.hass||!this.hass.resolvia)){try{this._correria=await this.hass.callWS({type:"resolvia/correria/get"})}catch{this._correria=null}this.requestUpdate()}}async _setCorreria(e){this._haptic("light"),await this._saveAppPrefs({correria_on:e?!0:null}),await this._loadCorreria(),this._aiOn()&&await Promise.all([this._refreshAi(),this._loadVoice()])}_renderCorreriaPanel(){if(!this.hass.resolvia)return u;let e=this._app("correria_on",!1)===!0,t=td(this._correria&&this._correria.ultimo);return c`<div class="panel" id="correria">
        ${this._secHead("zap","CorrerIA")}
        <div class="row switch-row">
          <div class="grow"><div class="label">${ed("zap","lbl-ic")}Usar com o CorrerIA</div><div class="hint" style="white-space:normal">Veja e mude as suas listas pela Conversa do CorrerIA, pelo WhatsApp ou por outra IA.</div></div>
          <label class="switch"><input type="checkbox" switch role="switch" .checked=${e} @change=${a=>this._setCorreria(a.target.checked)} aria-label="Usar com o CorrerIA" /><span class="track"></span></label>
        </div>
        ${e?c`<div class="sub-op"><div class="sub-box"><div class="ai-state ${t?"ok":""}"><span class="dot"></span><div>${t?c`<b>${t}</b>`:c`<b>Nenhum pedido</b><span>Faça um pedido na Conversa do CorrerIA.</span>`}</div></div></div></div>`:u}
      </div>`}};var mn=["janeiro","fevereiro","mar\xE7o","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"],un=["D","S","T","Q","Q","S","S"],ad=["domingo","segunda","ter\xE7a","quarta","quinta","sexta","s\xE1bado"],sd=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],Mt=o=>String(o).padStart(2,"0"),fn=(o,e,t)=>`${o}-${Mt(e)}-${Mt(t)}`;function gn(o,e=new Date){return/^\d{4}-\d{2}/.test(o||"")?o.slice(0,7):`${e.getFullYear()}-${Mt(e.getMonth()+1)}`}function fo(o,e){let[t,a]=o.split("-").map(Number),s=new Date(t,a-1+e,1);return`${s.getFullYear()}-${Mt(s.getMonth()+1)}`}function go(o){let[e,t]=o.split("-").map(Number),a=mn[t-1];return`${a.charAt(0).toUpperCase()}${a.slice(1)} de ${e}`}function od(o){let[e,t,a]=o.split("-").map(Number);return`${ad[new Date(e,t-1,a).getDay()]}, ${a} de ${mn[t-1]} de ${e}`}function id(o,e=0){let[t,a]=o.split("-").map(Number),s=(new Date(t,a-1,1).getDay()-e+7)%7,i=new Date(t,a,0).getDate(),r=Array.from({length:s},()=>null);for(let n=1;n<=i;n++)r.push(fn(t,a,n));for(;r.length%7;)r.push(null);return r}function vn({icon:o,month:e,value:t,today:a,onPick:s,onMonth:i,min:r="",max:n="",weekStart:l=0,months:d=!1,onMonths:p=null}){let[h]=e.split("-").map(Number),m=f=>(!r||f>=r)&&(!n||f<=n),g=(f,S,q)=>c`<button type="button" class="icon-btn cal-nav" aria-label=${S} ?disabled=${!q} @click=${()=>i(fo(e,f))}>${o(f<0?"chevron-left":"chevron-right")}</button>`;if(d&&p){let f=S=>(!n||`${h}-${Mt(S+1)}-01`<=n)&&(!r||fn(h,S+1,new Date(h,S+1,0).getDate())>=r);return c`<div class="cal" role="group" aria-label="Escolher o mês">
      <div class="cal-head">
        ${g(-12,"Ano anterior",!r||Number(r.slice(0,4))<h)}
        <button type="button" class="cal-title" aria-label="Voltar aos dias" @click=${()=>p(!1)}>${h}</button>
        ${g(12,"Pr\xF3ximo ano",!n||Number(n.slice(0,4))>h)}
      </div>
      <div class="cal-months">
        ${sd.map((S,q)=>{let $=`${h}-${Mt(q+1)}`,R=!!t&&t.slice(0,7)===$;return c`<button type="button" class="cal-month ${R?"on":""} ${a&&a.slice(0,7)===$?"today":""}" aria-pressed=${R?"true":"false"} ?disabled=${!f(q)} @click=${()=>(i($),p(!1))}>${S}</button>`})}
      </div>
    </div>`}let x=fo(e,-1),_=`${x}-${Mt(new Date(Number(x.slice(0,4)),Number(x.slice(5,7)),0).getDate())}`,w=`${fo(e,1)}-01`;return c`<div class="cal" role="group" aria-label="Escolher a data">
    <div class="cal-head" data-month=${e}>
      ${g(-1,"M\xEAs anterior",!r||_>=r)}
      ${p?c`<button type="button" class="cal-title" aria-live="polite" aria-label=${`${go(e)}: escolher o m\xEAs`} @click=${()=>p(!0)}>${go(e)}</button>`:c`<b class="cal-title" aria-live="polite">${go(e)}</b>`}
      ${g(1,"Pr\xF3ximo m\xEAs",!n||w<=n)}
    </div>
    <div class="cal-grid">
      ${un.map((f,S)=>c`<span class="cal-wd" aria-hidden="true">${un[(S+l)%7]}</span>`)}
      ${id(e,l).map(f=>f?c`<button type="button" class="cal-day ${f===t?"on":""} ${f===a?"today":""}" data-d=${f} aria-pressed=${f===t?"true":"false"} aria-current=${f===a?"date":u} aria-label=${od(f)} ?disabled=${!m(f)} @click=${()=>s(f)}>${Number(f.slice(8))}</button>`:c`<span class="cal-gap"></span>`)}
    </div>
  </div>`}var bn=`
  .cal {
    margin-top: 2px;
    padding: 8px 8px 10px;
    border-radius: 18px;
    border: 1.5px solid var(--rv-line-strong);
    background: var(--rv-bg);
  }
  .cal-head {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-bottom: 4px;
  }
  .cal-title {
    flex: 1;
    min-width: 0;
    min-height: 40px;
    display: grid;
    place-items: center;
    border-radius: 12px;
    text-align: center;
    font-size: 16px;
    font-weight: 600;
    color: var(--rv-text);
  }
  .cal .cal-nav:disabled,
  .cal-day:disabled,
  .cal-month:disabled {
    opacity: 0.3;
    cursor: default;
  }
  .cal-months {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 6px;
    padding: 4px 2px 2px;
  }
  .cal-month {
    min-height: 44px;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 500;
    color: var(--rv-text);
  }
  .cal-month.today {
    box-shadow: inset 0 0 0 1.5px var(--rv-accent);
    color: var(--rv-accent-ink);
    font-weight: 600;
  }
  .cal-month.on {
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    font-weight: 700;
    box-shadow: none;
  }
  .cal .cal-nav {
    width: 40px;
    height: 40px;
    margin: 0;
    display: grid;
    place-items: center;
    flex: none;
    color: var(--rv-text-2);
  }
  .cal-grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    row-gap: 2px;
  }
  .cal-wd {
    padding: 4px 0 6px;
    text-align: center;
    font-size: 12px;
    font-weight: 600;
    color: var(--rv-muted);
  }
  .cal-day {
    justify-self: center;
    width: min(100%, 42px);
    aspect-ratio: 1;
    display: grid;
    place-items: center;
    border-radius: 50%;
    font-size: 15px;
    font-variant-numeric: tabular-nums;
    color: var(--rv-text);
  }
  .cal-day.today {
    box-shadow: inset 0 0 0 1.5px var(--rv-accent);
    color: var(--rv-accent-ink);
    font-weight: 600;
  }
  .cal-day.on {
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    font-weight: 700;
    box-shadow: none;
  }
`;var rd=/^\/(minhas-listas|buscar|mais|listas|graficos|relatorio|sobre|config(\/(integracoes|dados|aparencia|opcoes))?|lista\/todo\.[^/]+)$/,vo="2.183.0",xn="resolvia.theme",bo="resolvia.prefs",xo="resolvia.lastList",_n="resolvia.relatorioItens",v=(o,e="")=>c`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe(J[o]||J["list-checks"])}</svg>`,wn={Agora:"clock",Tarefas:"square-check-big",Cat\u00E1logo:"list-todo",Mais:"ellipsis",Listas:"list-checks",Gr\u00E1ficos:"chart-column",Configura\u00E7\u00F5es:"settings-2",Sobre:"info",Relat\u00F3rio:"clipboard-list"},fe={get(o,e){try{let t=localStorage.getItem(o);return t==null?e:JSON.parse(t)}catch{return e}},set(o,e){try{localStorage.setItem(o,JSON.stringify(e))}catch{}}},nd=new Set(["item","customize","bulk","lista","import","crono"]),yn=[{days:1,label:"Todo dia"},{days:2,label:"2 dias"},{days:3,label:"3 dias"},{days:7,label:"1 semana"},{days:14,label:"2 semanas"},{days:30,label:"1 m\xEAs"}],ld=[{id:"nao",label:"N\xE3o",ic:"x"},{id:"depois",label:"Depois de concluir",ic:"repeat"},{id:"semana",label:"Dias da semana",ic:"calendar-days"},{id:"mes",label:"Todo m\xEAs",ic:"calendar"},{id:"ano",label:"Todo ano",ic:"calendar-clock"},{id:"meses",label:"De meses em meses",ic:"clock-fading"}],cd=["D","S","T","Q","Q","S","S"],$n=o=>`${Y(o,"item precisa","itens precisam")} de aten\xE7\xE3o`,kn="resolvia-fechadas",An="resolvia-lado-curto",Sn=o=>{if(!o)return"";let e=o.querySelector(":scope > .mais-head h2");return o.id||o.dataset&&o.dataset.card||(e?e.textContent.trim():"")},qn="resolvia-campos",dd={Nota:"Observa\xE7\xF5e",Repetir:"Repete"},Cn="resolvia-mais-detalhes",En="resolvia-incluir-fechado",Mn="resolvia-relatorio-filtros-fechado",On="resolvia-buscar-agrupar",Tn="resolvia-agrupar-fechado",In="resolvia-lista-agrupar",Pn="resolvia-lista-agrupar-fechado",Dn="resolvia-lista-grupos",Rn="resolvia-listas-agrupar",zn="resolvia-listas-agrupar-fechado",Ln="resolvia-listas-grupos",pd="resolvia-busca-quem",hd=["/graficos","/relatorio"],Nn=o=>{let e=o&&o.querySelector(":scope > .flabel");return e?e.textContent.trim().replace(/\s*\(.*\)$/,"").replace(/s$/,""):""},ud=(o="")=>/^Apagar/.test(o)?"trash":/^Restaurar/.test(o)?"archive-restore":/^Importar/.test(o)?"upload":/^Limpar/.test(o)?"brush-cleaning":/^Desligar/.test(o)?"toggle-right":"circle-alert",_o=o=>({Hoje:"sun",Amanh\u00E3:"sunrise",Ontem:"undo-2"})[o]||"calendar-days",pa=["listas","graficos","relatorio","config","sobre"],et="08:00",Fn=o=>`<style>p{margin:16px 0;color:var(--rv-text-2,#888)}</style><p>${o}</p>`,wo=class extends or(ji($i(bi(vi(mi(hi(hn(dn(sn(en(Zr(Hr(jr(Wi(zr(ft)))))))))))))))){static properties={_ladoCurto:{state:!0},_photoView:{state:!0},_fotoNao:{state:!0},_busca:{state:!0},_sair:{state:!0},hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},panel:{attribute:!1},_items:{state:!0},_prefs:{state:!0},_path:{state:!0},_alertPeople:{state:!0},_people:{state:!0},_sheet:{state:!0},_form:{state:!0},_toast:{state:!0},_query:{state:!0},_sideQ:{state:!0},_falta:{state:!0},_searchDone:{state:!0},_searchRooms:{state:!0},_searchEquips:{state:!0},_searchExt:{state:!0},_theme:{state:!0},_doneOpen:{state:!0},_sel:{state:!0},_bsel:{state:!0},_rules:{state:!0},_cam:{state:!0},_rooms:{state:!0},_rulesOk:{state:!0},_pts:{state:!0},_aiState:{state:!0},env:{attribute:!1}};static styles=[_r,di,Ce(Mr),Ce(Rr),Ce(Ir),Ce(Qr),Ce(pn),Ce(bn),Ce(pi),Ce(ui),Ce(gi),Ce(xi),Ce(wi),Ce(Bi)];constructor(){super(),this._busca={},this._searchShut=new Set,this._incluirShut=Dt(fe.get(En)),this._agruparShut=Dt(fe.get(Tn)),this._searchWho=null,fe.set(pd,null),this._items=new Map,this._subs=new Map,this._polling=new Set,this._recent=new Map,this._prefs={lists:{},app:{}},this._prefsLoaded=!1,this._prefsRemote=!1,this._janelaLer(),this._prefsPronto=new Promise(e=>{this._prefsFim=e}),this._path=history.state&&history.state.rvPath||"",this._sheet=null,this._form=null,this._toast=null,this._query="",this._searchDone=!1,this._searchRooms=!0,this._searchEquips=!0,this._searchExt=!0,this._theme=fe.get(xn,"auto"),this._doneOpen={},this._lastTodoStates=null,this._L=[],this._rules=[],this._cam=null,this._rulesOk=!1,this._rulesUnsub=null,this._dataUnsub=null,this._aiState=null,this._aiAt=0,this.env=null,this._onPopState=this._onPopState.bind(this),this._onResize=this._checkHeight.bind(this),this._mql=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null,this._onScheme=()=>this.requestUpdate()}connectedCallback(){super.connectedCallback(),this._ladoCurto=fe.get(An,!1)===!0,this.toggleAttribute("lado-curto",this._ladoCurto),mr(),this._today=new Date().toDateString(),this._dayTimer=setInterval(()=>{let e=new Date().toDateString();e!==this._today&&(this._today=e,this.requestUpdate())},6e4),window.addEventListener("popstate",this._onPopState),window.addEventListener("resize",this._onResize),window.addEventListener("keydown",this._onKey),this._mql&&this._mql.addEventListener&&this._mql.addEventListener("change",this._onScheme),this.hass&&this._syncSubscriptions()}_onKey=e=>{if(e.key!=="/"||e.ctrlKey||e.metaKey||e.altKey||this._sheet)return;let t=e.composedPath&&e.composedPath()[0]||e.target;if(t&&t.closest&&t.closest("input, textarea, select, [contenteditable]"))return;e.preventDefault();let a=this.renderRoot,s=a&&a.querySelectorAll?[...a.querySelectorAll(".page .search-box input, .page .busca-rapida input")].find(i=>i.offsetWidth):null;s?s.focus():this._toSearch()};_toSearch(){this._focusSearch=!0,this._view().name==="search"?this._focusSearchBox():this._go("/buscar")}_focusSearchBox(){let e=this.renderRoot&&this.renderRoot.querySelector("input[data-q='buscar']");if(e){this._focusSearch=!1,e.focus({preventScroll:!0});try{e.setSelectionRange(e.value.length,e.value.length)}catch{}}}disconnectedCallback(){super.disconnectedCallback(),this._stopHaPath&&this._stopHaPath(),this._stopTeclas&&this._stopTeclas(),this._bsel=null,this._sel=null,clearInterval(this._dayTimer),window.removeEventListener("popstate",this._onPopState),window.removeEventListener("resize",this._onResize),window.removeEventListener("keydown",this._onKey),this._mql&&this._mql.removeEventListener&&this._mql.removeEventListener("change",this._onScheme);for(let[,e]of this._subs)this._unsub(e);this._subs.clear();for(let[,e]of this._recent)clearTimeout(e);this._recent.clear(),clearTimeout(this._toastTimer),this._stopStream(),this._rulesUnsub&&this._rulesUnsub.then(e=>e&&e()).catch(()=>{}),this._rulesUnsub=null,this._dataUnsub&&this._dataUnsub.then(e=>e&&e()).catch(()=>{}),this._dataUnsub=null,clearTimeout(this._dadosTimer)}shouldUpdate(e){if(e.size!==1||!e.has("hass"))return!0;let t=e.get("hass");if(!t||!this.hass||t.themes!==this.hass.themes||t.entities!==this.hass.entities||t.devices!==this.hass.devices||t.user!==this.hass.user||t.connected!==this.hass.connected||t.ha!==this.hass.ha||t.dados!==this.hass.dados)return!0;let a=Object.keys(this.hass.states).filter(i=>i.startsWith("todo.")),s=Object.keys(t.states).filter(i=>i.startsWith("todo."));return a.length!==s.length?!0:a.some(i=>t.states[i]!==this.hass.states[i])}willUpdate(e){if(e.has("route")&&this.route&&(this._path=this.route.path||""),this._bsel&&this._bsel.path!==this._path&&(this._bsel=null),this._sel&&this._sel.path!==this._path&&(this._sel=null),e.has("hass")&&this.hass){this._dados=this.hass.dados,this._prefsLoaded||(this._prefsLoaded=!0,this._loadPrefs(),this._loadPoints(),this._loadRooms(),this._loadExternal(),this._loadPhotos()),!this._rulesUnsub&&this.isConnected&&this._subscribeRules(),!this._dataUnsub&&this.isConnected&&this._subscribeData(),!this._voiceAsked&&this.hass.resolvia&&this.hass.resolvia.voiceStatus&&(this._voiceAsked=!0,this._loadVoice()),this._syncSubscriptions();let t=e.get("hass");this._refreshPolled(t),t&&t.ha===!1&&this.hass.ha&&(this._refreshAi(),this._loadVoice(!0)),t&&(t.ha===!1&&this.hass.ha||t.connected===!1&&this.hass.connected)&&this._voltou()}this._dark=this._isDark(),this._L=this.hass?this._computeLists():[]}_dadosEntendido(){return this._data().entendi()}_markTabs(){let e=this.renderRoot&&this.renderRoot.querySelector(".tabs-wrap > .more-tabs");if(e&&(e.parentElement.classList.toggle("tem-esq",e.scrollLeft>2),e.parentElement.classList.toggle("tem-dir",e.scrollLeft+e.clientWidth<e.scrollWidth-2),window.ResizeObserver&&(!this._tabsRo||this._tabsRo.t!==e))){this._tabsRo&&this._tabsRo.ro.disconnect();let t=new ResizeObserver(()=>this._markTabs());t.observe(e),e.querySelectorAll("button").forEach(a=>t.observe(a)),this._tabsRo={t:e,ro:t}}}updated(e){this.toggleAttribute("dark",this._dark),this._overSync(),this._buscaConfig(),this._cfgPares(),this._realcarDepois(this._query),this._markTabs(),this._applyFolds(),this._applyFieldFolds(),requestAnimationFrame(()=>ds(this.renderRoot)),this._chatAfterRender(),this._repLoad(),this._janelaVer();let t=this._view();if(t.name==="graficos"&&this.hass&&this._histLoad(),t.old!=null&&e.has("_path")){this._go(t.old,!0,history.state&&history.state.rvUp?{rvUp:!0}:null);return}if(e.has("_path")&&t.name==="config"){let a=this.renderRoot.querySelector(".more-tabs"),s=a&&a.querySelector("button.on");if(s){let r=s.offsetLeft,n=r+s.offsetWidth;r<a.scrollLeft?a.scrollLeft=r-8:n>a.scrollLeft+a.clientWidth&&(a.scrollLeft=n-a.clientWidth+8)}let i=this._configTab();i==="integracoes"&&(this._refreshAi(!1),this._loadPoints(),this._loadRooms(),this._loadExternal(),this._loadPhotos(),this._loadUsage(),this._loadCorreria()),i==="dados"&&this._loadBackups()}e.has("_path")&&this._view().name!=="search"&&(this._openRoom=""),e.has("_path")&&this._view().name==="search"&&this._searchShut.size&&(this._searchShut.clear(),this.requestUpdate()),this._view().name==="search"&&(this._focusSearch||e.has("_path")&&window.matchMedia&&window.matchMedia("(hover: hover) and (pointer: fine)").matches)&&this._focusSearchBox(),this._view().name==="home"&&Date.now()-(this._suggestAt||0)>6e4&&this._loadSuggest()}_closedCards(){if(!this._fechadas)try{this._fechadas=new Set(JSON.parse(localStorage.getItem(kn)||"[]"))}catch{this._fechadas=new Set}return this._fechadas}_applyFolds(){let e=this.renderRoot;if(!e||!e.querySelectorAll)return;let t=this._closedCards();for(let a of e.querySelectorAll(".panel > .mais-head")){let s=a.parentElement,i=Sn(s);if(!i)continue;let r=t.has(i)!==s.hasAttribute("data-inicio-fechado")&&!s.classList.contains("buscando");s.classList.add("dobra"),s.classList.toggle("fechada",r),a.setAttribute("role","button"),a.setAttribute("tabindex","-1"),a.setAttribute("aria-expanded",r?"false":"true")}}_closedFields(){if(!this._camposFechados)try{this._camposFechados=new Set(JSON.parse(localStorage.getItem(qn)||"[]").map(e=>dd[e]||e))}catch{this._camposFechados=new Set}return this._camposFechados}_applyFieldFolds(){let e=this.renderRoot;if(!e||!e.querySelectorAll)return;let t=this._closedFields();for(let a of e.querySelectorAll(".sheet .field")){let s=a.querySelector(":scope > .flabel");if(!s||!a.querySelector(":scope > .chip-row, :scope > .eq-pick, :scope > .tag-swatches, :scope > .icon-grid, :scope > .opt-rows, :scope > .seg, :scope > textarea[data-fold]"))continue;let i=Nn(a);if(!i)continue;let r=t.has(i);a.classList.add("dobravel"),a.classList.toggle("shut",r),s.setAttribute("role","button"),s.setAttribute("tabindex","-1"),s.setAttribute("aria-expanded",r?"false":"true")}ds(e)}_toggleField(e){let t=Nn(e.parentElement);if(!t)return;let a=this._closedFields();a.has(t)?a.delete(t):a.add(t);try{localStorage.setItem(qn,JSON.stringify([...a]))}catch{}this._haptic("light"),this._applyFieldFolds()}_toggleFold(e){let t=Sn(e.parentElement);if(!t)return;let a=this._closedCards();a.has(t)?a.delete(t):a.add(t);try{localStorage.setItem(kn,JSON.stringify([...a]))}catch{}this._haptic("light"),window.semPular.segurar(e),this._applyFolds(),window.semPular.acertar()}firstUpdated(){this._checkHeight(),this._stopTeclas&&this._stopTeclas(),this._stopTeclas=window.tecladoComputador({raiz:()=>this.renderRoot,realce:!1,janelas:".sheet, .sair-caixa, .photo-view",adicionar:".tab.fab"}),window.dobrarTudo.observar(this.renderRoot,{janelas:[{janela:".sheet",cabeca:".sheet-head",cabecas:".field > .flabel[aria-expanded], .det-linha"}]}),this.renderRoot.addEventListener("dobrartudo-todas",s=>{this._cfgTodas=!!s.detail.liga,this.requestUpdate(),s.detail.espera=this.updateComplete}),window.semCorte&&window.semCorte.observar(this.renderRoot,{botoes:".seg > button, .btn, .pick, .chip"}),window.abaNova.ligar(this.renderRoot);let e=s=>{let i=s.target.closest&&s.target.closest(".panel.dobra > .mais-head");return i&&!s.target.closest("button, a, input, select, textarea, label")?i:null},t=s=>s.target.closest&&s.target.closest(".sheet .field.dobravel > .flabel")||null;if(this.renderRoot.addEventListener("click",s=>{let i=e(s);i&&this._toggleFold(i);let r=t(s);r&&this._toggleField(r)}),this.renderRoot.addEventListener("keydown",s=>{if(s.key!=="Enter"&&s.key!==" ")return;let i=e(s),r=!i&&t(s);!i&&!r||(s.preventDefault(),i?this._toggleFold(i):this._toggleField(r))}),this._janela){this._janelaComeca();return}let a=qo();a&&!this._inHA()&&this._go(a,a==="/prazos"),this._openRoom=So(),this._openRoom&&(this._searchGroup="comodo"),this._inHA()||(this._stopHaPath=Co(s=>{let i=Eo(s)||(s==="/agora"?{path:"",room:""}:rd.test(s)?{path:s,room:""}:null);if(i){if(i.novo)return void this._novoPeloCaminho(i.novo);i.room&&(this._openRoom=i.room,this._searchGroup="comodo"),(i.room?this._view().name!=="search"||this._path!==i.path:this._path!==i.path)?this._go(i.path):this.requestUpdate()}}))}_checkHeight(){if(this.hasAttribute("vh"))return;let e=this.getBoundingClientRect().height;(e>window.innerHeight+4||e<100)&&this.setAttribute("vh","")}_isDark(){return this._theme==="dark"?!0:this._theme==="light"?!1:this.hass&&this.hass.themes&&typeof this.hass.themes.darkMode=="boolean"?this.hass.themes.darkMode:!!(this._mql&&this._mql.matches)}_todoIds(){return Object.keys(this.hass.states).filter(e=>e.startsWith("todo."))}_syncSubscriptions(){if(!this.hass||!this.hass.connection||!this.isConnected)return;let e=this._todoIds();for(let t of e)this._subs.has(t)||this._subscribe(t);for(let[t,a]of[...this._subs])if(!e.includes(t)){this._unsub(a),this._subs.delete(t),this._polling.delete(t);let s=new Map(this._items);s.delete(t),this._items=s}}_subscribe(e){let t=this.hass.connection.subscribeMessage(a=>this._setItems(e,a&&a.items||[]),{type:"todo/item/subscribe",entity_id:e}).catch(()=>(this._polling.add(e),this._fetchItems(e),null));this._subs.set(e,t)}_unsub(e){Promise.resolve(e).then(t=>typeof t=="function"&&t()).catch(()=>{})}async _fetchItems(e){try{let t=await this.hass.callWS({type:"todo/item/list",entity_id:e});this._setItems(e,t&&t.items||[])}catch{this._setItems(e,this._items.get(e)||[])}}_refreshPolled(e){if(!(!e||!this._polling.size))for(let t of this._polling)e.states[t]!==this.hass.states[t]&&this._fetchItems(t)}_setItems(e,t){let a=new Map(this._items);a.set(e,t),this._items=a}_patchItem(e,t,a){let s=this._items.get(e);s&&this._setItems(e,s.map(i=>ce(i)===t?{...i,...a}:i))}_computeLists(){let e=this._prefs&&this._prefs.lists||{},t=!this._dueOn(),s=this._todoIds().map(i=>{let r=this.hass.states[i],n=Ri(this.hass,i);return{id:i,st:r,meta:n}});return s.sort((i,r)=>(i.meta.group||"").localeCompare(r.meta.group||"","pt-BR")||i.meta.name.localeCompare(r.meta.name,"pt-BR")),s.map(({id:i,st:r,meta:n},l)=>{let d=e[i]||{},p=this._items.get(i),h=p?p.filter($=>!xe($)):null,m=h?h.length:Number(r.state)||0,g=p?p.length-h.length:0,x=d.color==="sem"?Ls:He(d.color)||Rs(l),_=r.attributes.supported_features||0,w=K(_,U.DUE_DATE)||K(_,U.DUE_DATETIME),f=!w||d.dates_info===!0,S=f||t,q=h&&!S?h.map($=>Pe($.due)).filter(Boolean):[];return{id:i,name:d.name||n.name,origName:n.name,group:n.group,color:x,colorId:d.color||null,autoColor:Rs(l),icon:d.icon==="sem"?null:d.icon||js(`${n.name} ${n.group||""} ${i}`),iconPref:d.icon||null,hidden:!!d.hidden,owner:this._ownersOn()&&d.owner||null,features:_,canDue:w,appDue:!!r.attributes.resolvia_prazo,appNotas:!!r.attributes.resolvia_notas,datesInfo:f,noDue:S,hasDates:!!(p&&p.some($=>$.due)),unavailable:r.state==="unavailable"||r.state==="unknown",items:p,pending:m,done:g,late:q.filter($=>$.overdue).length,today:q.filter($=>!$.overdue&&$.diff===0).length}})}_list(e){return this._L.find(t=>t.id===e)}_visible(){return this._L.filter(e=>!e.hidden)}_app(e,t){let a=this._prefs&&this._prefs.app?this._prefs.app[e]:void 0;return a===void 0?t:a}_accentDaily(){return this._app("accent_daily",!0)!==!1}_accent(){return this._accentDaily()?Pr(Ke,new Date):He(this._app("accent","vermelho"))||Ke[0]}async _loadPrefs(){try{let e=await this.hass.callWS({type:"resolvia/prefs/get"});this._prefs={lists:e.lists||{},app:e.app||{}},this._prefsRemote=!0}catch{this._prefs=fe.get(bo,{lists:{},app:{}}),this._prefsRemote=!1}this._prefsFim()}async _novoPronto(){await this._prefsPronto;for(let e=0;e<40&&this._janela&&this._janela.equip&&this._rooms===void 0&&this.hass&&this.hass.resolvia;e++)await new Promise(t=>setTimeout(t,100));for(let e=0;e<40&&this._janela&&this._janela.editar&&this.hass&&!(this._list(this._janela.lista)||{}).items;e++)await new Promise(t=>setTimeout(t,100));await this.updateComplete}_novoAbre(e){if(e==="lista")return this._openNovaLista();if(this._janela&&this._janela.editar){let i=this._list(this._janela.lista),r=this._tarefaDaJanela(i,this._janela.editar);r&&K(i.features,U.UPDATE)&&this._openEdit(i,r);return}let t=this._view(),a=this._janela&&this._janela.equip,s=a&&this._equipsOn()&&this._equipOf(a)?{equips:[a]}:{};this._openAdd(t.name==="list"?t.id:null,s)}_tarefaDaJanela(e,t){let a=(e&&e.items||[]).filter(s=>s.status!=="completed");return a.find(s=>s.uid===t)||a.find(s=>s.summary===t)||null}_openNovaLista(){!this._canNewList()||!this._prefsRemote||this._openSheet("lista",{name:"",color:this._corMenosUsada()})}_corMenosUsada(){let e=new Map(Ke.map(t=>[t.id,0]));for(let t of this._L)t.color&&e.has(t.color.id)&&e.set(t.color.id,e.get(t.color.id)+1);return Ke.reduce((t,a)=>e.get(a.id)<e.get(t.id)?a:t).id}async _saveListPrefs(e,t){let a=this._prefs,s={...this._prefs.lists},i={...s[e]||{}};for(let[r,n]of Object.entries(t))n===null||n===""?delete i[r]:i[r]=n;if(Object.keys(i).length?s[e]=i:delete s[e],this._prefs={...this._prefs,lists:s},this._prefsRemote)try{let r=await this.hass.callWS({type:"resolvia/prefs/set_list",entity_id:e,prefs:t});this._prefs={lists:r.lists||{},app:r.app||{}}}catch(r){return this._prefs=a,Ee(this,r,"",ct(r)?"":"N\xE3o consegui salvar a personaliza\xE7\xE3o"),!1}else fe.set(bo,this._prefs);return!0}async _saveAppPrefs(e){let t=this._prefs,a={...this._prefs.app};for(let[s,i]of Object.entries(e))i===null||i===""?delete a[s]:a[s]=i;if(this._prefs={...this._prefs,app:a},this._prefsRemote)try{let s=await this.hass.callWS({type:"resolvia/prefs/set_app",prefs:e});this._prefs={lists:s.lists||{},app:s.app||{}}}catch(s){this._prefs=t,this._showToast(ct(s)?qt:"N\xE3o consegui salvar a prefer\xEAncia")}else fe.set(bo,this._prefs)}_setTheme(e){this._theme=e,fe.set(xn,e)}_inHA(){return!!this.route}_view(){let e=(this._path||"").replace(/\/+$/,""),t;if(t=e.match(/^\/lista\/(todo\.[^/]+)$/))return{name:"list",id:decodeURIComponent(t[1])};if(e==="/minhas-listas")return{name:"lists"};if(e==="/prazos"||e==="/sugestoes")return{name:"home",old:""};if(e==="/buscar")return{name:"search"};if(e==="/mais")return{name:"more"};if(e==="/listas")return{name:"listas"};if(e==="/graficos")return{name:"graficos"};if(e==="/relatorio")return{name:"relatorio"};if(e==="/sobre")return{name:"sobre"};if(t=e.match(/^\/config(?:\/(integracoes|dados|aparencia|opcoes))?$/))return{name:"config",tab:t[1]||"integracoes"};if(e==="/repeticoes")return{name:"config",tab:"opcoes",old:"/config/opcoes"};if(t=e.match(/^\/mais\/(repeticoes|integracoes|ia|dados|aparencia|opcoes)$/)){let a=t[1]==="ia"?"integracoes":t[1]==="repeticoes"?"opcoes":t[1];return{name:"config",tab:a,old:this._configPath(a)}}return{name:"home"}}_configPath(e){return e==="integracoes"?"/config":`/config/${e}`}_go(e,t=!1,a=null){this._sheet&&this._closeSheet(!0),this._buscaSaiu(),history.state&&history.state.rvSel&&!this._sheet&&(this._sel=null,this._bsel=null,t=!0);let s=(history.state&&history.state.rvDepth||0)+(t?0:1),i={...a||{},rvDepth:s};if(this._inHA()){let n=`/${this.panel&&this.panel.url_path||"resolvia"}${e}`;t?history.replaceState(i,"",n):history.pushState(i,"",n),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}else i.rvPath=e,t?history.replaceState(i,""):history.pushState(i,""),this._path=e;let r=this.renderRoot&&this.renderRoot.querySelector("main");r&&r.scrollTo({top:0,behavior:"instant"})}_back(){history.state&&history.state.rvDepth>0?history.back():this._go("",!0)}_fromMenu(){return pa.includes(this._view().name)&&!!(history.state&&history.state.rvUp)}_toMenu(){this._fromMenu()?history.back():this._go("/mais",!0)}_openFromMenu(e){this._haptic("light"),this._go(e,!1,{rvUp:!0})}_openReport(){this._view().name!=="relatorio"&&this._go("/relatorio")}_repQuery(e){let t=new URLSearchParams;return e&&t.set("parte","1"),this._repLista&&t.set("lista",this._repLista),e&&t.set("tema",this._dark?"escuro":"claro"),t.set("cor",this._accent().fill),t.set("itens",this._repItens()?"1":"0"),t.toString()}_repItens(){return fe.get(_n,!1)===!0}_setRepItens(e){fe.set(_n,!!e),this.requestUpdate()}_repLoad(){if(this._view().name!=="relatorio"){this._repChave=null,this._repErro="";return}let e=this.hass&&this.hass.resolvia;if(!e||!e.report){this._repChave!=="previa"&&(this._repChave="previa",this._repHtml=Fn("Na pr\xE9via, o relat\xF3rio n\xE3o abre."),this.requestUpdate());return}if(this._dadosNaoAbriu()){this._repChave=null,this._repErro=this._repHtml="";return}let t=this._repQuery(!0);this._repChave!==t&&(this._repChave=t,this._repHtml||(this._repHtml=Fn("Abrindo o relat\xF3rio\u2026")),fetch(e.report(t)).then(a=>a.ok?a.text():Promise.reject(La(a))).then(a=>{this._repChave===t&&(this._repErro="",this._repHtml=a,this.requestUpdate())}).catch(a=>{this._repChave===t&&(this._repErro=a.code==="sessao"?a.message:lt(a,"ResolvIA"),this.requestUpdate())}))}_repDeNovo(){this._repErro="",this._repChave=null,this.requestUpdate()}_voltou(){this._repErro&&this._repDeNovo(),this._histErro&&this._histDeNovo()}_baixarPdf(e){let t=this.hass&&this.hass.resolvia;if(!t||!t.report)return e.preventDefault(),this._showToast("Na pr\xE9via o PDF n\xE3o \xE9 baixado.");gr(e)&&this._showToast("Baixando o PDF\u2026")}_renderReport(){let e=this._semLista("clipboard-list");if(e)return c`<section class="page relatorio-tela">${this._renderPageHead("Relat\xF3rio",null,"lateral")}${e}</section>`;let t=this.hass&&this.hass.resolvia,a=this._L.filter(d=>!d.hidden),s=t&&t.report?t.report(this._repQuery(!1)).replace(/\/relatorio\?/,"/relatorio.pdf?"):"#",i=Dt(fe.get(Mn)),r=[(a.find(d=>d.id===this._repLista)||{}).name||"Todas as listas marcadas",this._repItens()&&"com os itens"].filter(Boolean).join(", "),n=(d,p,h="")=>{let m=(this._repLista||"")===d;return c`<button type="button" class="pick ${h?"list":""} ${m?"on":""}" style=${h} role="radio" aria-checked=${m?"true":"false"} @click=${()=>{this._haptic("light"),this._repLista=d,this.requestUpdate()}}>${h?c`<span class="dot"></span>`:v("layers")}<span>${p}</span></button>`},l=this._dadosNaoAbriu();return c`<section class="page relatorio-tela">
      ${this._renderPageHead("Relat\xF3rio",null,"lateral")}
      ${""}
      <div class="rep-tools">
        <div class="panel alto-lista">
        <button type="button" class="filters-label" id="rep-filtros" tabindex="-1" aria-expanded=${i?"false":"true"} @click=${()=>{this._haptic("light"),fe.set(Mn,!i),this.requestUpdate()}}>${v("sliders-horizontal","lbl-ic")}Filtros${i?c`<span class="filters-val">· ${r}</span>`:u}</button>
        <div class="incluir ${i?"shut":""}"><div class="rep-fil">
        <div class="field"><span class="flabel" id="rep-lista">${v("list-todo","lbl-ic")}Lista</span>
          <div class="chip-row grid" role="radiogroup" aria-labelledby="rep-lista">${n("","Todas")}${a.map(d=>n(d.id,d.name,_e(d.color,this._dark)))}</div>
        </div>
        <label class="btn outline rep-sw"><span class="rep-sw-l">${v("list")}<span>Mostrar itens</span></span><span class="switch"><input type="checkbox" switch role="switch" .checked=${this._repItens()} @change=${d=>this._setRepItens(d.target.checked)} aria-label="Mostrar itens" /><span class="track"></span></span></label>
        </div></div>
        </div>
        ${l?c`<button class="btn primary" disabled>${v("download")}Baixar PDF</button>`:c`<a class="btn primary" href=${s} download=${vr("pendencias")} @click=${d=>this._baixarPdf(d)}>${v("download")}Baixar PDF</a>`}
      </div>
      ${l?this._dadosCard():this._repErro?gt(this._repErro,()=>this._repDeNovo()):c`<rel-corpo class="rep-corpo" .html=${this._repHtml||""}></rel-corpo>`}
    </section>`}_onSwipeStart(e){this._sw=this._sheet||this._cam?null:br(e)}_onSwipeEnd(e){let t=xr(e,this._sw);if(this._sw=null,!t||this._sheet)return;let a=[["home",""],["search","/buscar"],["lists","/minhas-listas"],["more","/mais"]],s=this._view().name;if(s==="list"){if(t>0)return;this._haptic("light"),this._back(),Wa(this,"lists",t);return}if(pa.includes(s)){if(t>0)return;this._haptic("light"),this._toMenu(),Wa(this,"more",t);return}let i=a.findIndex(([n])=>n===s),r=i+t;i<0||r<0||r>=a.length||(this._haptic("light"),this._goTab(a[r][1]),Wa(this,a[r][0],t))}_goTab(e){let t=this._view().name;if(pa.includes(t)){if(e==="/mais")return this._toMenu();if(this._fromMenu())return e===""?history.go(-2):(this._afterPop=e,history.back())}if(e===""){if(t==="home"){let s=this.renderRoot.querySelector("main");s&&s.scrollTo({top:0});return}let a=history.state&&history.state.rvDepth||0;a>0?(this._afterPop="",history.go(-a)):this._go("",!0);return}this._go(e,t!=="home"&&t!=="list")}_overWant(){return!!(this._sheet&&(this._rec||this._chatRec||this._sheet==="chat"&&Wr()))}_overSync(){if(!this._sheet||this._cam)return;let e=!!(history.state&&history.state.rvOver),t=this._overWant();if(t&&!e)try{history.pushState({...history.state||{},rvOver:!0},"")}catch{}else!t&&e&&!this._overPop&&(this._overPop=!0,history.back())}_buscaConfig(){let e=this.renderRoot&&this.renderRoot.querySelector(".config-page .config-tudo"),t=this.renderRoot&&this.renderRoot.querySelector("#config-nada"),a=!e||this._buscaCartoes(e,"config");t&&(t.hidden=a||!this._buscando("config"))}_onPopState(){if(this._fotoPop())return;if(this._sobra=!1,this._overPop){this._overPop=!1;return}if(this._passo&&!(history.state&&history.state.rvStep)&&(this._passo=!1,this._sheet==="import"&&history.state&&history.state.rvSheet&&!this._cam)){this._stopVoice(),this._importToken=0,this._setForm({step:"pick",error:null,note:null});return}if(this._sheet&&history.state&&history.state.rvSheet&&!history.state.rvOver&&!this._cam&&this._overWant()){let t=!!this._rec;t&&this._stopVoice(),this._chatRec&&this._chatMicCancel(),Ja(),t&&this._form&&this._form.step==="voice"&&this._setForm({rec:"off"}),this.requestUpdate();return}if(this._parentSheet&&!(history.state&&history.state.rvSub)&&!this._cam){let t=this._parentSheet;if(this._parentSheet=null,this._sheet&&history.state&&history.state.rvSheet){this._stopVoice(),this._sheet=t.sheet,this._form=t.form,this._guarda=t.guarda,this._sair=!1;return}}if(this._sheet&&(this._guardaPula||!(history.state&&history.state.rvSheet))&&!this._cam&&this._guardaPop())return;if(this._selPopAfter&&!(history.state&&history.state.rvSheet)&&(this._selPopAfter=!1,this._sheet&&(this._sheet=null,this._form=null),history.state&&history.state.rvSel)){this._selPop=!0,history.back();return}if(!(history.state&&history.state.rvSel)&&(this._sel||this._bsel||this._selPop)&&!this._sheet){this._sel=null,this._bsel=null,this._selPop=!1;return}this._cam&&!(history.state&&history.state.rvCam)&&this._closeCamera(!0),this._sheet&&!(history.state&&history.state.rvSheet)&&(this._stopVoice(),this._chatStop(),this._sheet=null,this._form=null),this._inHA()||(this._path=history.state&&history.state.rvPath||"");let e=this._afterPop;this._afterPop=null,e!=null&&this._go(e,!0)}_openSheet(e,t=null){let a=!!this._sheet;if(this._sheet=e,this._form=t,this._falta="",this._guardaAbriu(),!a&&matchMedia("(hover: hover) and (pointer: fine)").matches&&this.updateComplete.then(()=>{let s=this.renderRoot&&this.renderRoot.querySelector(".sheet");s&&s.focus({preventScroll:!0})}),!a)try{history.pushState({...history.state||{},rvSheet:!0},"")}catch{}}_closeSheet(e=!1){if(!this._sheet)return;this._stopVoice(),this._chatStop();let t=!!this._parentSheet&&!!(history.state&&history.state.rvSub),a=!!(history.state&&history.state.rvStep),s=this._sobra&&!a&&!t;this._sobra=!1,this._parentSheet=null,this._passo=!1,this._sheet=null,this._form=null,history.state&&history.state.rvSheet&&(e?history.replaceState({...history.state,rvSheet:!1,rvSub:!1,rvStep:!1,rvOver:!1},""):history.go(-((t?2:1)+(a||s?1:0)+(history.state.rvOver?1:0))))}_passoEntra(e=!1){if(this._sheet!=="import"||this._parentSheet||history.state&&history.state.rvStep)return;let t={...history.state||{},rvStep:!0,rvOver:!1,rvCam:!1};try{e||this._sobra?history.replaceState(t,""):history.pushState(t,""),this._passo=!0}catch{}this._sobra=!1}_sobraSai(){this._sobra&&(this._sobra=!1,history.state&&history.state.rvSheet&&!history.state.rvStep&&!history.state.rvSub&&history.back())}_openSubSheet(e,t,a=!1){if(!this._sheet)return this._openSheet(e,t);this._parentSheet={sheet:this._sheet,form:this._form,guarda:this._guarda},this._sheet=e,this._form=t,this._falta="",this._guardaAbriu();let s={...history.state||{},rvSheet:!0,rvSub:!0,rvOver:!1,rvCam:!1};try{a||this._sobra?history.replaceState(s,""):history.pushState(s,"")}catch{}this._sobra=!1}_importDaqui(e=!1){let t=this._form;return this._sheet==="item"&&t&&t.mode==="add"?this._openImport(t.target,"pick",!0,e):this._openImport(null,"pick")}_fechar(){if(this._sheet==="crono")return this._cronoFechar();if(this._parentSheet&&history.state&&history.state.rvSub&&!this._mudou()){let e=this._parentSheet,t=!!history.state.rvOver;this._stopVoice(),this._chatStop(),this._parentSheet=null,this._sheet=e.sheet,this._form=e.form,this._guarda=e.guarda,t&&(this._overPop=!0),history.go(t?-2:-1);return}return super._fechar()}_goAiSettings(){this._closeSheet(!0),this._go("/config"),this.updateComplete.then(()=>{let e=this.renderRoot.querySelector("#leitura-ia");e&&e.scrollIntoView({block:"start",behavior:"smooth"})})}_toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}_openInHA(e){if(this._closeSheet(!0),this.env&&this.env.openInHA)return this.env.openInHA(e);history.pushState(null,"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}_haptic(e){if(this.env&&this.env.haptic)return this.env.haptic(e);window.dispatchEvent(new CustomEvent("haptic",{detail:e}))}_subscribeRules(){!this.hass||!this.hass.connection||(this._rulesUnsub=this.hass.connection.subscribeMessage(e=>this._rules=e&&e.rules||[],{type:"resolvia/recurring/subscribe"}).then(e=>(this._rulesOk=!0,e)).catch(()=>(this._rulesOk=!1,null)))}_subscribeData(){!this.hass||!this.hass.connection||(this._dataUnsub=this.hass.connection.subscribeMessage(()=>this._dadosMudaram(),{type:"resolvia/data/subscribe"}).catch(()=>null))}_dadosMudaram(){clearTimeout(this._dadosTimer),this._dadosTimer=setTimeout(()=>{this._loadPrefs(),this._loadPoints(),this._loadRooms(),this._loadExternal(),this._loadPhotos()},300)}_repeatOn(){let e=this._app("repeat_on",void 0);return e===void 0?this._rules.length>0:e===!0}_ruleFor(e,t){return!t||!this._repeatOn()?null:this._rules.find(a=>a.entity_id===e&&a.uid&&a.uid===t.uid)||t.status!=="completed"&&this._rules.find(a=>a.entity_id===e&&!a.uid&&a.match===t.summary)||null}_everyLabel(e){return e===1?"todo dia":e===7?"toda semana":e===14?"a cada 2 semanas":e===30?"todo m\xEAs":`a cada ${e} dias`}_returnLabel(e){let t=new Date(e),a=Pe(Ye(t));return a?a.diff<=0?"hoje":a.diff===1?"amanh\xE3":a.diff<7?a.text.toLowerCase():a.text:""}_reopenAt(e,t=Date.now()){let a=new Date(t);return new Date(a.getFullYear(),a.getMonth(),a.getDate()+e).getTime()}_setRule(e,{uid:t,summary:a,days:s,tipo:i,dias:r,dia:n,mes:l,cada:d,desde:p,uteis:h}){return this._rulesOk?this.hass.callWS({type:"resolvia/recurring/set",entity_id:e,uid:t||void 0,summary:a,days:s||null,tipo:i,dias:r,dia:n,mes:l,cada:d,desde:p,uteis:!!h}).catch(m=>Ee(this,m,"a repeti\xE7\xE3o",ct(m)?"":"N\xE3o consegui salvar a repeti\xE7\xE3o")):Promise.resolve()}_showToast(e,t=null){clearTimeout(this._toastTimer),this._toast={text:e,action:t,id:Date.now()},this._toastTimer=setTimeout(()=>this._toast=null,t?4500:Math.min(8e3,Math.max(2600,e.length*55)))}async _toggle(e,t){if(!K(e.features,U.UPDATE))return;let a=ce(t),s=!xe(t),i=s?"completed":"needs_action";if(this._haptic(s?"success":"light"),s?(clearTimeout(this._recent.get(a)),this._recent.set(a,setTimeout(()=>{this._recent.delete(a),this.requestUpdate()},950))):(clearTimeout(this._recent.get(a)),this._recent.delete(a)),this._patchItem(e.id,a,{status:i}),!await this._call("update_item",{item:a,status:i},e.id,!0)){this._patchItem(e.id,a,{status:t.status});return}let n=this._pts;await this._loadPoints(),this._pts||(this._pts=n);let l=this._pointsOf(e.id,t.summary,t.uid),d=this._mirrored(e.id,t.uid);if(s){let p=this._ruleFor(e.id,t),h=p?` \xB7 ${this._voltaTexto(p,t)}`:"",m={label:"Desfazer",run:async()=>{if(this._patchItem(e.id,a,{status:"needs_action"}),!await this._call("update_item",{item:a,status:"needs_action"},e.id,!0))return this._patchItem(e.id,a,{status:i});(l||d)&&this._takePoints(e,t)}};l?this._givePoints(e,t,`Conclu\xEDdo: ${ue(t.summary,18)}`,m):this._showToast(`Conclu\xEDdo: ${ue(t.summary,p?22:30)}${h}${d?" \xB7 volta com a pr\xF3xima data":""}`,m)}else(l||d)&&this._takePoints(e,t)}_listaPraNovo(e){let t=e&&this._list(e);if(t&&K(t.features,U.CREATE))return e;let a=this._visible().filter(r=>K(r.features,U.CREATE)&&!r.unavailable),s=fe.get(xo,null),i=a.find(r=>r.id===s)||a[0];return i?i.id:""}_ultimaLista(e){fe.set(xo,e)}_openAdd(e,t={}){let a=this._listaPraNovo(e);if(!a){if(!this._janela&&this._addLista(this._view()))return this._newList();this._showToast("Nenhuma lista aceita itens novos");return}this._openSheet("item",{mode:"add",listId:a,target:a,summary:"",description:"",date:null,time:null,...this._repForm(null),room:null,rooms:t.room?[t.room]:[],equips:[],ext:null,points:0,photos:[],...t}),this.updateComplete.then(()=>{let s=this.renderRoot.querySelector(".sheet textarea");s&&s.focus({preventScroll:!0})})}_aiInfo(){return this._aiState||this.hass&&this.hass.resolvia&&this.hass.resolvia.ai||{ready:!1,images:!1,entities:[]}}async _refreshAi(e=!0){let t=this.hass&&this.hass.resolvia;if(!(!t||!t.aiStatus)&&!(!e&&Date.now()-this._aiAt<6e4)){this._aiChecking=!0,this.requestUpdate();try{this._aiState=await t.aiStatus()}catch(a){this._aiState={...this._aiInfo(),ready:!1,images:!1,reason:Se(a)}}this._aiAt=Date.now(),this._aiChecking=!1,this.requestUpdate()}}async _chooseAi(e,t="ai_entity"){await this._saveAppPrefs({[t]:e||null}),await this._refreshAi(),this._showToast("IA do app atualizada")}async _loadUsage(){if(!(!this.hass||!this.hass.resolvia)){try{this._usage=await this.hass.callWS({type:"resolvia/ai/usage"}),this._usageErro=""}catch(e){this._usageErro=lt(e,"ResolvIA")}this.requestUpdate()}}_renderUsage(){let e=this._aiInfo(),t=this._secHead("chart-column","Uso da IA","Quantas vezes o app usou a IA, dia a dia.");return this._usageErro&&!this._usage?c`<div class="panel uso-panel nao-veio" id="uso-ia">${t}<p>${this._usageErro}</p><button type="button" class="btn outline" @click=${()=>{this._usageErro="",this.requestUpdate(),this._loadUsage()}}>${v("rotate-ccw")}Tentar de novo</button></div>`:Er({u:this._usage,day:this._usageDay,onDay:a=>(this._usageDay=a,this.requestUpdate()),head:t,app:"ResolvIA",using:[e.using&&e.using.id,e.photos&&e.photos.id],names:Object.fromEntries((e.entities||[]).map(a=>[a.id,a.name])),kinds:Or})}_dueOn(){return!this._app("due_off",!1)}_notesOn(){return!this._app("notes_off",!1)}_aiOn(){return!this._app("ai_off",!1)}_canImport(){return this._aiOn()&&!!(this.hass&&this.hass.resolvia&&this.hass.resolvia.extract)}_importTarget(e){let t=s=>{let i=s&&this._list(s);return i&&K(i.features,U.CREATE)&&!i.unavailable?s:null},a=this._visible().filter(s=>K(s.features,U.CREATE)&&!s.unavailable);return t(e)||t(fe.get(xo,null))||a[0]&&a[0].id||null}_openImport(e,t="pick",a=!1,s=!1){let i=this._importTarget(e);if(!i){this._showToast("Nenhuma lista aceita itens novos");return}this._releaseImages(),this._importToken=0,this[a?"_openSubSheet":"_openSheet"]("import",{target:i,step:t==="text"?"text":t==="voice"?"voice":"pick",rec:t==="voice"?"starting":"off",text:"",images:[],items:[],provider:null,error:null,note:null},s),t==="photos"&&this._pickFiles("photos"),t==="scan"&&this._openCamera(),t==="text"&&this._focusImportText(),t==="voice"&&this.updateComplete.then(()=>this._startVoice())}async _loadVoice(e=!1){try{this._voice=await this.hass.resolvia.voiceStatus(e)}catch(t){this._voice={ready:!1,fora:!0,reason:Se(t)}}this.requestUpdate()}async _chooseVoice(e){await this._saveAppPrefs({voice_engine:e||null}),await this._loadVoice(!0),this._showToast("Fala para texto atualizada")}_renderVoicePanel(){let e=this._voice,t=this._app("voice_engine","")||"",a=e&&e.options||[],s=!e||this._voiceChecking,i=s?"off":e.ready&&!e.missing?"ok":e.ready?"warn":"bad",r=!s&&!e.ready&&e.fora,[,n,l]=r&&e.reason.match(/^(.+?)\. (.+)$/)||[],d=s?"Verificando\u2026":e.ready?"Pronto para ouvir":n||"Sem fala para texto",p=s?"":e.ready?`Transcreve com ${e.name}.${e.missing?" O escolhido n\xE3o foi encontrado: usando o autom\xE1tico.":""}`:l||e.reason||"",h=async()=>{this._voiceChecking=!0,this.requestUpdate(),await this._loadVoice(!0),this._voiceChecking=!1,this.requestUpdate()};return c`<div class="panel" id="falar">
      ${this._secHead("mic","Falar","Quem transforma a sua fala em texto, na Conversa.")}
      <div class="ai-state ${i}"><span class="dot"></span><div><b>${d}</b>${p?c`<span>${p}</span>`:u}</div></div>
      ${a.length||t?c`<label class="field">
            <span class="flabel">${v("mic","lbl-ic")}Fala para texto</span>
            <select class="select" aria-label="Fala para texto" @change=${m=>this._chooseVoice(m.target.value)}>
              <option value="" ?selected=${!t}>Automático${e&&e.auto?`: ${e.auto.name}`:""}</option>
              ${a.map(m=>c`<option value=${m.id} ?selected=${m.id===t}>${m.name}</option>`)}
              ${t&&!a.some(m=>m.id===t)?c`<option value=${t} selected>${t==="correria.gemini"?"Gemini (pelo CorrerIA)":t} (não encontrado)</option>`:u}
            </select>
            ${t==="correria.gemini"&&e&&!e.missing?c`<span class="field-hint">${v("info")}<span>O áudio vai para o Google. No nível grátis, o Google usa o áudio para melhorar os produtos dele.</span></span>`:u}
          </label>`:u}
      <div class="ai-actions"><button class="btn outline" ?disabled=${s} @click=${h}>${v("rotate-ccw")}${r?"Tentar de novo":"Verificar de novo"}</button></div>
      ${e&&!e.ready&&!e.fora?c`<div class="steps-box">
            <b>Como configurar</b>
            <ol class="steps">
              <li>Com o <a class="site" href="https://www.nabucasa.com/" target="_blank" rel="noopener noreferrer">Home Assistant Cloud</a>, a fala para texto já vem pronta.</li>
              <li>Sem ele, instale o app Whisper e aceite a integração que o Home Assistant oferecer. Ele é de graça e roda em casa.</li>
              <li>Volte aqui, toque em Verificar de novo e escolha o motor na lista.</li>
            </ol>
          </div>`:u}
    </div>`}_renderMicBtn(e=null){return!this._aiOn()||!this._voice||!this._voice.ready?u:c`<button class="mic-top" aria-label="Falar: adicionar itens falando" title="Falar" @click=${()=>this._openImport(e,"voice")}>${v("mic")}<span class="top-lbl">Falar</span></button>`}async _startVoice(){if(this._rec||!this._form)return;this._setForm({step:"voice",rec:"starting",secs:0,level:0,error:null,heard:""});let e=new Nt(t=>this._voiceLevel=t);this._rec=e;try{await e.start()}catch(t){e.cancel(),this._rec===e&&(this._rec=null),this._form&&this._form.step==="voice"&&this._setForm({rec:"off",error:es(t)});return}if(this._rec!==e||!this._form||this._form.step!=="voice")return e.cancel();this._setForm({rec:"on"}),clearInterval(this._recTimer),this._recTimer=setInterval(()=>{if(this._rec!==e)return clearInterval(this._recTimer);let t=e.seconds();this._setForm({secs:t,level:this._voiceLevel||0}),t>=120&&this._finishVoice()},120)}_stopVoice(){clearInterval(this._recTimer),this._rec&&this._rec.cancel(),this._rec=null}async _finishVoice(){let e=this._rec;if(!e)return;clearInterval(this._recTimer),this._rec=null;let t=e.stop();if(t.length<16e3*.4){this._setForm({rec:"off",error:"N\xE3o ouvi nada. Toque no microfone e fale."});return}let a=this._importToken=(this._importToken||0)+1;this._setForm({step:"loading",error:null,prevStep:"voice",loadingText:"Transcrevendo o que voc\xEA disse\u2026"});try{let s=await this.hass.resolvia.voiceText(t);if(this._importToken!==a||!this._form)return;this._setForm({text:s.text,heard:s.text}),this._readText()}catch(s){if(this._importToken!==a||!this._form)return;this._setForm({step:"voice",rec:"off",error:Se(s,"N\xE3o consegui transcrever. Tente de novo.")})}}_renderVoiceStep(e){let t=this._form,a=this._voice||{},s=t.rec==="on",i=Math.floor((t.secs||0)/60),r=String(Math.floor((t.secs||0)%60)).padStart(2,"0"),n=this._list(t.target);return c`
      ${e("Falar")}
      <div class="voice ${s?"on":""}">
        <button class="voice-mic" style="--lvl:${s?(t.level||0).toFixed(2):0}" aria-label=${s?"Pronto: enviar o que falei":"Come\xE7ar a falar"} @click=${()=>s?this._finishVoice():this._startVoice()}>
          <span class="voice-ring"></span>${v(s?"check":"mic")}
        </button>
        <div class="voice-state">${s?c`<b>Ouvindo…</b> <span class="voice-time">${i}:${r}</span>`:t.rec==="starting"?"Abrindo o microfone\u2026":"Toque no microfone e fale"}</div>
        <p class="voice-hint">${s?"Toque de novo quando terminar.":c`Por exemplo: <i>“Comprar pilhas, trocar a lâmpada da sala e ligar para o encanador”</i>.`}</p>
        ${n?c`<p class="voice-hint">Vai para <b>${n.name}</b>. Você troca a lista na revisão.</p>`:u}
      </div>
      ${t.error?c`<div class="imp-error">${v("circle-alert")}<span>${t.error}</span></div>`:u}
      ${a.ready?u:c`<p class="sheet-note">${a.reason||""}</p>`}
      <div class="sheet-actions">
        <button class="btn primary" ?disabled=${!s} @click=${()=>this._finishVoice()}>${v("sparkles")}Pronto</button>
      </div>
    `}_focusImportText(){this.updateComplete.then(()=>{let e=this.renderRoot.querySelector(".sheet textarea");e&&e.focus({preventScroll:!0})})}_pickFiles(e){let t=this.renderRoot.querySelector(e==="scan"?"#rv-scan":"#rv-photos");t&&(t.value="",t.click())}_releaseImages(){let e=this._form;if(e&&e.images)for(let t of e.images)t.url&&URL.revokeObjectURL(t.url)}_camOk(){return!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)}_isHaAndroid(){return/Home Assistant\//.test(navigator.userAgent)&&/Android/.test(navigator.userAgent)}async _onFiles(e){let t=r=>r.type==="application/pdf"||/\.pdf$/i.test(r.name||""),a=[...e.target.files||[]].filter(r=>!r.type||r.type.startsWith("image/")||t(r)).slice(0,6);if(e.target.value="",a.some(t)&&(a=[a.find(t)]),!a.length)return this._sobraSai();this._sheet!=="import"&&this._importDaqui();let s=this._form.step==="review";this._setForm({step:"loading",error:null,loadingText:"Preparando as fotos\u2026",prevStep:s?"review":"pick"});let i=[];for(let r of a)if(t(r)){let{files:n}=await Za([r]);n[0]&&i.push({mime:"application/pdf",data:n[0].data,url:"",pdf:!0,nome:n[0].nome})}else i.push(await Ws(r));this._readImages(i,s)}_readImages(e,t){if(this._sheet!=="import"||!e.length)return;t||this._passoEntra();let a=t?[...this._form.images||[],...e]:(this._releaseImages(),e);this._setForm({step:"loading",images:a,prevStep:t?"review":"pick",loadingText:e.some(s=>s.pdf)?"Lendo o PDF com IA\u2026":e.length>1?`Lendo ${e.length} fotos com IA\u2026`:"Lendo a foto com IA\u2026"}),this._runExtract({images:e,appending:t})}async _runExtract({text:e,images:t,appending:a=!1}){let s=this._importToken=Date.now(),i=this._list(this._form.target),r=()=>s===this._importToken&&this._sheet==="import",n=a?this._form.items||[]:[],l=(d,p=[],h=[],m=[])=>{let g=new Set(n.map(w=>w.text.trim().toLowerCase())),x=(w,f)=>f||w&&this._roomsOn()&&(this._equipOf(w)||{}).comodo||null,_=d.map((w,f)=>({text:w,on:!0,list:p[f]||null,room:x(m[f],h[f]),equip:m[f]||null})).filter(w=>!g.has(w.text.trim().toLowerCase()));return[...n,..._]};try{let d=await this.hass.resolvia.extract({text:e,images:t?t.map(({data:h,mime:m})=>({data:h,mime:m})):void 0,list_name:i?i.name:void 0,lists:this._importTargets().map(h=>({id:h.id,name:h.name}))});if(!r())return;let p=d.items||[];if(!p.length){let h=e?"N\xE3o encontrei itens nessa mensagem.":"N\xE3o consegui achar itens nessa foto. Tente mais de perto e com boa luz.";a?this._setForm({step:"review",note:h}):this._setForm({step:e?"text":"pick",error:h});return}this._haptic("success"),this._setForm({step:"review",items:l(p,d.lists||[],d.rooms||[],d.equips||[]),provider:d.provider||null,note:null,error:null})}catch(d){if(!r())return;if(e){let h=Vs(e);if(h.length){this._setForm({step:"review",items:l(h),provider:"local",note:"A IA n\xE3o respondeu, ent\xE3o separei por linhas e v\xEDrgulas."});return}}let p=Se(d,"A IA n\xE3o respondeu. Tente de novo.");a?this._setForm({step:"review",note:p}):this._setForm({step:e?"text":"pick",error:p})}}async _openCamera(e={}){let t=navigator.mediaDevices,a=!!e.chat,s=!!e.fotos,i=!a&&!s&&!!(this._form&&this._form.step==="review");if(!t||!t.getUserMedia){this._cam={status:"error",shots:[],chat:a,fotos:s,appending:i,flash:0,error:window.isSecureContext===!1?"A c\xE2mera n\xE3o abre aqui. Escolha uma foto.":"Este navegador n\xE3o deixa o app usar a c\xE2mera. Escolha uma foto: d\xE1 para tirar na hora pela c\xE2mera do celular e depois escolher."};try{history.pushState({...history.state||{},rvCam:!0},"")}catch{}return}this._cam={status:"starting",shots:[],torch:!1,torchOk:!1,appending:i,chat:a,fotos:s,flash:0};try{history.pushState({...history.state||{},rvCam:!0},"")}catch{}try{let r=await t.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1440}}});if(!this._cam){r.getTracks().forEach(p=>p.stop());return}this._stream=r;let n=r.getVideoTracks()[0],l=n&&n.getCapabilities?n.getCapabilities():{};this._cam={...this._cam,status:"live",torchOk:!!l.torch},await this.updateComplete;let d=this.renderRoot.querySelector(".cam video");d&&(d.srcObject=r,d.play().catch(()=>{}))}catch(r){if(!this._cam)return;let n=r&&(r.name==="NotAllowedError"||r.name==="SecurityError");this._cam={...this._cam,status:"error",error:n?"Sem permiss\xE3o para usar a c\xE2mera. Libere a c\xE2mera para o app do Home Assistant nas configura\xE7\xF5es do celular, ou escolha uma foto.":"N\xE3o consegui abrir a c\xE2mera. Voc\xEA pode escolher uma foto da galeria."}}}_stopStream(){this._stream&&this._stream.getTracks().forEach(e=>e.stop()),this._stream=null}_closeCamera(e=!1){if(!this._cam)return;this._stopStream();let t=this._cam.shots||[];if(!this._cam.used)for(let a of t)URL.revokeObjectURL(a.url);this._cam=null,!e&&history.state&&history.state.rvCam&&history.back()}async _toggleTorch(){let e=this._stream&&this._stream.getVideoTracks()[0];if(!e)return;let t=!this._cam.torch;try{await e.applyConstraints({advanced:[{torch:t}]}),this._cam={...this._cam,torch:t}}catch{this._cam={...this._cam,torchOk:!1}}}async _shoot(){let e=this.renderRoot.querySelector(".cam video");if(!e||!e.videoWidth||!this._cam||this._cam.shots.length>=6)return;let t=1800,a=Math.min(1,t/Math.max(e.videoWidth,e.videoHeight)),s=document.createElement("canvas");s.width=Math.round(e.videoWidth*a),s.height=Math.round(e.videoHeight*a),s.getContext("2d").drawImage(e,0,0,s.width,s.height);let i=await new Promise(n=>s.toBlob(n,"image/jpeg",.86));if(!i||!this._cam)return;let r=await Ws(i,t);this._haptic("light"),this._cam={...this._cam,shots:[...this._cam.shots,r],flash:Date.now()}}_useShots(){if(!this._cam||!this._cam.shots.length)return;let e=this._cam.shots,t=this._cam.appending,a=this._cam.chat,s=this._cam.fotos;if(this._cam={...this._cam,used:!0},!a&&!s&&this._sheet==="item"&&this._form&&this._form.mode==="add"&&history.state&&history.state.rvCam)return this._closeCamera(!0),this._importDaqui(!0),this._readImages(e,!1);if(!a&&!s&&!t&&this._sheet==="import"&&!this._parentSheet&&history.state&&history.state.rvCam&&!history.state.rvStep)return this._closeCamera(!0),this._passoEntra(!0),this._readImages(e,!1);if(this._closeCamera(),a)return this._chatAddShots(e);if(s)return this._addTaskShots(e);this._sheet!=="import"&&this._openImport(null,"pick"),this._readImages(e,t&&this._form.step==="review")}_cameraFallback(){let e=this._cam&&this._cam.appending;if(this._cam&&this._cam.chat)return this._closeCamera(),this._chatAttach("fotos");if(this._cam&&this._cam.fotos)return this._closeCamera(),this._taskPhotoInput();let t=this._sheet==="item"&&this._form&&this._form.mode==="add"||this._sheet==="import"&&!this._parentSheet;if(!e&&t&&history.state&&history.state.rvCam&&!history.state.rvStep){this._closeCamera(!0);try{history.replaceState({...history.state,rvCam:!1},""),this._sobra=!0}catch{}return this._pickFiles("scan")}this._closeCamera(),e&&this._form&&this._setForm({step:"review"}),this._pickFiles("scan")}_renderCamera(){let e=this._cam;if(!e)return u;let t=e.shots.length;return c`
      <div class="cam" role="dialog" aria-label=${e.chat||e.fotos?"Tirar foto":"Digitalizar com IA"}>
        <video playsinline muted autoplay></video>
        ${e.flash?c`<div class="cam-flash" .key=${e.flash}></div>`:u}
        <div class="cam-top">
          <button class="cam-btn" aria-label="Fechar" @click=${()=>this._closeCamera()}>${v("x")}</button>
          <span class="cam-title">${e.chat||e.fotos?"Tirar foto":"Digitalizar com IA"}</span>
          ${e.torchOk?c`<button class="cam-btn ${e.torch?"on":""}" aria-label="Lanterna" @click=${()=>this._toggleTorch()}>${v("zap")}</button>`:c`<span class="cam-btn ghost"></span>`}
        </div>
        ${e.status==="error"?c`<div class="cam-msg">
              ${v("camera")}
              <p>${e.error}</p>
              <button class="btn primary" @click=${()=>this._cameraFallback()}>${v("images")}Escolher foto</button>
            </div>`:c`<div class="cam-frame"><i></i><i></i><i></i><i></i></div>
              <p class="cam-hint">${e.status==="starting"?"Abrindo a c\xE2mera\u2026":t?`${e.fotos?Y(t,"foto","fotos"):Y(t,"p\xE1gina","p\xE1ginas")}. Fotografe outra ou toque em Pronto.`:e.fotos?"Enquadre e toque no bot\xE3o":"Enquadre a lista e toque no bot\xE3o"}</p>`}
        <div class="cam-bottom">
          <div class="cam-shots">${e.shots.slice(-3).map(a=>c`<img src=${a.url} alt="" width="44" height="44" decoding="async" />`)}${t>3?c`<span>+${t-3}</span>`:u}</div>
          <button class="cam-shutter" aria-label="Fotografar" ?disabled=${e.status!=="live"||t>=6} @click=${()=>this._shoot()}><span></span></button>
          <button class="cam-done" ?disabled=${!t} @click=${()=>this._useShots()}>${v("check")}Pronto${t?` (${t})`:""}</button>
        </div>
      </div>
    `}_readText(){let e=(this._form.text||"").trim();if(!e){this._focusImportText();return}if(this._aiInfo().ready){this._setForm({step:"loading",error:null,note:null,loadingText:"Separando os itens com IA\u2026"}),this._runExtract({text:e});return}let t=Vs(e);t.length?this._setForm({step:"review",items:t.map(a=>({text:a,on:!0})),provider:"local",error:null}):this._setForm({error:"N\xE3o encontrei itens nesse texto."})}_clipOk(){return!!(navigator.clipboard&&navigator.clipboard.readText)&&!this._clipFailed}async _pasteClipboard(){let e="";try{e=await navigator.clipboard.readText()}catch{this._clipFailed=!0,this._focusImportText(),this._showToast("Este aparelho n\xE3o deixa o app ler o que foi copiado. Toque e segure no campo e escolha Colar."),this.requestUpdate();return}if(!e){this._focusImportText(),this._showToast("N\xE3o h\xE1 nada copiado.");return}this._setForm({text:e,error:null})}_setImportItem(e,t){let a=this._form.items.slice();a[e]={...a[e],...t},this._setForm({items:a})}_importTargets(){let e=this._form||{};return this._L.filter(t=>K(t.features,U.CREATE)&&!t.unavailable&&(!t.hidden||t.id===e.target))}_importListOf(e){let t=this._importTargets();return e.list&&t.some(a=>a.id===e.list)&&e.list||this._form.target}_openEdit(e,t,a=!1){if(!a&&this._mirrored(e.id,t.uid)&&this._abrirCrono(e,t))return;let s=Me(t.due),i=this._ruleFor(e.id,t);this._openSheet("item",{mode:"edit",listId:e.id,key:ce(t),target:e.id,summary:t.summary||"",description:Ne(t.description),hadNotes:!!Ne(t.description).trim(),mirrored:this._mirrored(e.id,t.uid),due:t.due||null,date:s?s.date:null,time:s?s.time:null,de:{summary:t.summary||"",description:Ne(t.description).trim(),date:s?s.date:null,time:s?s.time:null,iguais:(e.items||[]).filter(r=>r!==t&&!xe(r)&&r.summary===t.summary).map(ce)},...this._repForm(i),points:this._rawPoints(e.id,t.summary),pointsOrig:this._rawPoints(e.id,t.summary),room:this._roomIdOf(e.id,t.summary),rooms:this._roomIdsOf(e.id,t.summary),roomsOrig:this._roomIdsOf(e.id,t.summary),equips:this._equipIdsOf(e.id,t.summary),equipsOrig:this._equipIdsOf(e.id,t.summary),ext:this._externalRaw(e.id,t.summary),extOrig:this._externalRaw(e.id,t.summary),photos:this._photosOf(e.id,t.summary),photosOrig:this._photosOf(e.id,t.summary),photosAt:{list:e.id,summary:t.summary}}),this._loadPoints()}async _recusar(e){this._falta=e,await this.updateComplete,ls(this.renderRoot&&this.renderRoot.querySelector(`.sheet [data-obrigatorio="${e}"]`))}_oQueFalta(e,t){return this._falta===e?c`<span class="field-hint" id="falta-${e}" role="alert">${t}</span>`:u}_setForm(e){"date"in e&&!("dateAuto"in e)&&(e={...e,dateAuto:!1});let t=this._form;t&&(t.erro||t.aviso)&&!["busy","erro","aviso"].some(a=>a in e)&&Object.keys(e).some(a=>!this._guarda||this._guarda.chaves.includes(a))&&(e={...e,erro:"",aviso:""}),this._form={...t,...e}}_repForm(e){let t=e&&!e.tipo&&e.days||0,a={rmodo:e?e.tipo||"depois":"nao",repeat:t,repeatCustom:!!t&&!yn.some(s=>s.days===t),rdias:e&&e.tipo==="semana"?[...e.dias]:[],rdia:e&&e.dia||null,rmes:e&&e.mes||null,rcada:e&&e.cada||null,rdesde:e&&e.desde||null,ruteis:!!(e&&e.uteis)};return{...a,repeatOrig:this._repKey(a)}}_repSpec(e){let t=e.ruteis?{uteis:!0}:{};return e.rmodo==="depois"&&e.repeat>0?{days:e.repeat,...t}:e.rmodo==="semana"&&(e.rdias||[]).length?{tipo:"semana",dias:e.rdias.toSorted((a,s)=>a-s),...t}:e.rmodo==="mes"&&e.rdia>=1&&e.rdia<=31?{tipo:"mes",dia:e.rdia,...t}:e.rmodo==="ano"&&e.rdia&&e.rmes?{tipo:"ano",dia:e.rdia,mes:e.rmes,...t}:e.rmodo==="meses"&&e.rdia&&e.rcada===1?{tipo:"mes",dia:e.rdia,...t}:e.rmodo==="meses"&&e.rdia&&e.rcada?{tipo:"meses",cada:e.rcada,dia:e.rdia,desde:e.rdesde||(e.date&&!e.dateAuto?e.date.slice(0,7):Ji(e.rdia,Ye(new Date))),...t}:null}_repKey(e){return JSON.stringify(this._repSpec(e))}_ruleSpec(e){let t=e.tipo?Object.fromEntries(["tipo","dias","dia","mes","cada","desde"].filter(a=>e[a]!=null).map(a=>[a,e[a]])):{days:e.days};return e.uteis?{...t,uteis:!0}:t}_repDate(e,t){let a=this._repSpec(e),s=this._dueOn()&&(K(t,U.DUE_DATE)||K(t,U.DUE_DATETIME));return a&&a.tipo&&s&&(!e.date||e.dateAuto)?{date:Gs(a,Ye(new Date)),dateAuto:!0}:(!a||!a.tipo)&&e.dateAuto?{date:null,time:null,dateAuto:!1}:{}}_setRepModo(e,t){let a=this._form,s=a.date?new Date(`${a.date}T12:00:00`):new Date,i={...a,rmodo:e};e==="depois"&&!a.repeat&&(i.repeat=7),e==="semana"&&!(a.rdias||[]).length&&(i.rdias=[s.getDay()]),(e==="mes"||e==="meses")&&!a.rdia&&(i.rdia=s.getDate()),e==="meses"&&!a.rcada&&(i.rcada=6),e==="ano"&&!a.rmes&&([i.rdia,i.rmes]=[s.getDate(),s.getMonth()+1]),this._setForm({rmodo:e,repeat:i.repeat,rdias:i.rdias,rdia:i.rdia,rmes:i.rmes,rcada:i.rcada,...this._repDate(i,t)})}_setRepData(e,t){let a={...this._form,...e},s=a.rmodo==="ano"?Ys(2024,a.rmes-1):31,i={rmes:a.rmes,rdia:Math.max(0,Math.min(s,a.rdia||0))||null,rcada:Math.max(0,Math.min(120,a.rcada||0))||null};"rcada"in e&&(i.rdesde=null),this._setForm({...i,...this._repDate({...a,...i},t)})}_setRepUteis(e,t){this._setForm({ruteis:e,...this._repDate({...this._form,ruteis:e},t)})}_toggleRepDia(e,t){let a=this._form,s=(a.rdias||[]).includes(e)?a.rdias.filter(i=>i!==e):[...a.rdias||[],e].sort((i,r)=>i-r);this._setForm({rdias:s,...this._repDate({...a,rdias:s},t)})}_setRepDia(e,t){let a=Math.max(0,Math.min(31,e||0))||null;this._setForm({rdia:a,...this._repDate({...this._form,rdia:a},t)})}_voltaTexto(e,t){if(!e.tipo){let s=Ye(new Date);return`volta ${this._returnLabel(this._reopenAt(e.uteis?er(s,Qi(e,s)):e.days))}`}let a=Me(t&&t.due);return`pr\xF3xima ${this._returnLabel(this._diaMs(Zi(e,a&&a.date,Ye(new Date))))}`}_voltaDe(e){return e.next_due?`pr\xF3xima ${this._returnLabel(this._diaMs(e.next_due))}`:`volta ${this._returnLabel(e.reopen_at)}`}_diaMs(e){let[t,a,s]=String(e).split("-").map(Number);return new Date(t,a-1,s).getTime()}_confirmClearDone(e){this._openSheet("confirm",{title:"Limpar conclu\xEDdos?",text:`${Y(e.done,"item conclu\xEDdo vai","itens conclu\xEDdos v\xE3o")} ser apagado${e.done===1?"":"s"} de \u201C${e.name}\u201D.`,label:"Limpar",run:async()=>{this._closeSheet(),this._haptic("warning"),await this._call("remove_completed_items",{},e.id)&&this._showToast("Conclu\xEDdos apagados")}})}_formColor(e,t){return e.color==="sem"?Ls:He(e.color)||t.autoColor||t.color}_ownersOn(){return this._app("owners_on",!1)===!0}_openCustomize(e){this._openSheet("customize",{listId:e.id,name:e.name===e.origName?"":e.name,color:e.colorId,icon:e.iconPref,hidden:e.hidden,deadlines:!e.datesInfo,owner:e.owner||""}),this._people===void 0&&this._loadPeople()}async _loadPeople(){if(!this._peopleLoading){this._peopleLoading=!0;try{this._people=this._prefsRemote?await this.hass.callWS({type:"resolvia/people"}):[]}catch{this._people=[]}this._peopleLoading=!1,this.requestUpdate()}}_dragStart(e,t,a){if(e.pointerType==="mouse"&&e.button!==0)return;e.preventDefault();let s=e.currentTarget,i=s.closest(".item"),r=i.parentElement,n=[...r.querySelectorAll(":scope > .item[data-drag]")],l=n.indexOf(i);if(l<0)return;let d=this.renderRoot.querySelector("main"),p=n.map($=>$.getBoundingClientRect()),h=d.scrollTop,m=p.map($=>$.top+$.height/2+h),g=p[l].height,x=new Set(p.map($=>Math.round($.left))).size>1,_={y:e.clientY,x:e.clientX,target:l,raf:0,lastY:e.clientY,lastX:e.clientX};try{s.setPointerCapture(e.pointerId)}catch{}i.classList.add("dragging"),n.forEach(($,R)=>R!==l&&$.classList.add("shifting")),this._haptic("selection");let w=()=>{let $=_.lastY-_.y+(d.scrollTop-h),R=x?_.lastX-_.x:0;i.style.transform=x?`translate(${R}px, ${$}px)`:`translateY(${$}px)`;let T=0;if(x){let E=p[l].left+p[l].width/2+R,O=m[l]+$,se=1/0;p.forEach((k,L)=>{let j=Math.hypot(k.left+k.width/2-E,m[L]-O);j<se&&([se,T]=[j,L])})}else{let E=m[l]+$;for(let O=0;O<n.length;O++)O!==l&&m[O]<E&&T++}T!==_.target&&(_.target=T,this._haptic("selection")),n.forEach((E,O)=>{if(O===l)return;let se=l<T&&O>l&&O<=T?-1:T<l&&O>=T&&O<l?1:0;se?x?E.style.transform=`translate(${p[O+se].left-p[O].left}px, ${p[O+se].top-p[O].top}px)`:E.style.transform=`translateY(${se*g}px)`:E.style.transform=""})},f=()=>{let $=d.getBoundingClientRect(),R=70,T=0;_.lastY<$.top+R?T=-Math.ceil(($.top+R-_.lastY)/6):_.lastY>$.bottom-R&&(T=Math.ceil((_.lastY-($.bottom-R))/6)),T&&(d.scrollTop+=T,w()),_.raf=requestAnimationFrame(f)};_.raf=requestAnimationFrame(f);let S=$=>{_.lastY=$.clientY,_.lastX=$.clientX,w()},q=()=>{cancelAnimationFrame(_.raf),s.removeEventListener("pointermove",S),s.removeEventListener("pointerup",q),s.removeEventListener("pointercancel",q),n.forEach($=>{$.classList.remove("shifting","dragging"),$.style.transform=""}),_.target!==l&&this._commitMove(t,a,n.map($=>$.dataset.key),l,_.target,r.classList.contains("list-grp"))};s.addEventListener("pointermove",S),s.addEventListener("pointerup",q),s.addEventListener("pointercancel",q)}async _commitMove(e,t,a,s,i,r=!1){let n=a.slice(),[l]=n.splice(s,1);n.splice(i,0,l);let d=e.items.slice(),p=d.findIndex(_=>ce(_)===l),[h]=d.splice(p,1),m=i===0?void 0:n[i-1];if(r&&i===0&&n.length>1){let _=d.findIndex(w=>ce(w)===n[1]);m=_>0?ce(d[_-1]):void 0}let g=m?d.findIndex(_=>ce(_)===m):-1;d.splice(g+1,0,h),this._setItems(e.id,d);let x={type:"todo/item/move",entity_id:e.id,uid:l};m&&(x.previous_uid=m);try{await this.hass.callWS(x)}catch{this._setItems(e.id,e.items),this._showToast("N\xE3o deu para reordenar esta lista")}}render(){if(!this.hass)return u;let e=this._dark,t=this._accent(),a=this._view(),s=`--rv-accent:${t.fill};--rv-accent-ink:${e?t.claro||t.fill:t.ink};--rv-accent-soft:${zs(t.fill,e?.18:.14)};--rv-accent-ink-light:${t.ink};`,i=this._janela||this._dadosNaoAbriu()?0:this._agoraAtencao(),r=c`${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()} ${this._renderPhotoView()}
        ${this._canImport()?c`<input id="rv-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${l=>this._onFiles(l)} @cancel=${()=>this._sobraSai()} />
              <input id="rv-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${l=>this._onFiles(l)} @cancel=${()=>this._sobraSai()} />`:u}`;if(this._janela)return c`<div class="root janela" style=${s}>${this._renderJanelaVazia()} ${r}</div>`;let n;return a.name==="list"?n=this._renderList(a.id):a.name==="lists"?n=this._renderLists():a.name==="search"?n=this._renderSearch():a.name==="more"?n=this._renderMore():a.name==="listas"?n=this._renderMoreScreen("Listas",this._listsStatus(),this._renderListsTab()):a.name==="graficos"?n=this._dadosNaoAbriu()?c`<section class="page">${this._renderPageHead("Gr\xE1ficos",null,"lateral")}${this._dadosCard()}</section>`:this._renderCharts():a.name==="relatorio"?n=this._renderReport():a.name==="sobre"?n=this._renderMoreScreen("Sobre",null,ci({app:"ResolvIA",version:vo})):a.name==="config"?n=this._renderConfig():n=this._dadosNaoAbriu()?c`<section class="page">${this._renderPageHead("Agora",null)}</section>`:this._renderSuggest(),c`
      <div class="root" style=${s}>
        <div class="app">
          ${!this.env||this.env.topbar?c`<header class="topbar">
                <button class="icon-btn" @click=${this._toggleMenu} aria-label="Menu">${v("menu")}</button>
                <div class="title">${this.panel&&this.panel.title||"ResolvIA"}</div>
              </header>`:u}
          ${this.hass.connected===!1||this.hass.ha===!1?c`<div class="offline" role="status">${v("wifi-off")}<span>Sem conexão com o Home Assistant. Reconectando…</span></div>`:this._dadosFaixa()}
          ${this._renderSide(a,i)}
          <main @touchstart=${l=>this._onSwipeStart(l)} @touchend=${l=>this._onSwipeEnd(l)}>${n}</main>
          ${this._renderNav(a,i)}
        </div>
        ${r}
      </div>
    `}_canNewList(){return!!(this.hass.user&&this.hass.user.is_admin)}_administra(){let e=this.hass&&this.hass.user;return!e||e.is_admin!==!1}_newList(){if(this._prefsRemote)return this._openNovaLista();this._openInHA("/config/integrations/dashboard/add?domain=local_todo")}_renderNewList(){return this._canNewList()?c`<div class="btn-row sec-actions nova-fim"><button class="btn nova" @click=${()=>this._newList()}>${v("list-plus")}Nova lista</button></div>`:u}_dobrarTudo(e,t=!0,a=1,s=!1){let i=c`<button type="button" class="dobrar-tudo" data-cabecas=${e} data-escopo=".page" data-min=${a} ?data-todas=${s} hidden></button>`;return t?c`<div class="dobrar-linha">${i}</div>`:i}_addHere(e){return this._addLista(e)?this._newList():this._openAdd(e.name==="list"?e.id:null)}_addLista(e){return(e.name==="listas"||!this._L.length)&&this._canNewList()}_addNome(e){return this._addLista(e)?"Nova lista":"Novo item"}_addRotulo(e){return`Adicionar: ${this._addNome(e).toLowerCase()}`}_renderNav(e,t=this._agoraAtencao()){let a=e.name==="list"?"lists":pa.includes(e.name)?"more":e.name,s=(i,r,n,l,d=0)=>c`
      <button class="tab ${a===i?"on":""}" @click=${()=>this._goTab(r)} aria-label=${d?`${n}: ${$n(d)}`:n}>
        ${v(l)}<span>${n}</span>
        ${d?c`<span class="badge">${d>99?"99+":d}</span>`:u}
      </button>
    `;return c`
      <nav>
        <div class="tabs">
          ${s("home","","Agora","clock",t)} ${s("search","/buscar","Tarefas","square-check-big")}
          <button class="tab fab" @click=${()=>this._addHere(e)} aria-label=${this._addRotulo(e)} title=${this._addNome(e)}>
            <span class="pill">${v("plus")}</span>
          </button>
          ${""}${s("lists","/minhas-listas","Cat\xE1logo","list-checks")} ${s("more","/mais","Mais","ellipsis")}
        </div>
      </nav>
    `}_renderSide(e,t=this._agoraAtencao()){let a=this._byPending(this._visible()),s=ge((this._sideQ||"").trim()),i=a.filter(l=>sa(l.name,s)),r=e.name==="graficos"||e.name==="relatorio"?e.name:pa.includes(e.name)?"more":e.name,n=(l,d,p,h,m=0,g="")=>c`<button class="side-link" data-caminho=${d||"/"} aria-current=${r===l?"page":"false"} @click=${()=>this._goTab(d)} title=${this._ladoCurto?p:u}>
      ${v(h)}<span>${p}</span>${m?c`<span class="side-badge" aria-label=${$n(m)}>${m>99?"99+":m}</span>`:u}${g?c`<kbd>${g}</kbd>`:u}
    </button>`;return c`<aside class="side" aria-label="Navegação">
      <div class="side-alto">${this._marca("side-brand",this._ladoCurto)}${this._dobraLado()}</div>
      <div class="side-nav">
        ${n("home","","Agora","clock",t)} ${n("search","/buscar","Tarefas","square-check-big",0,"/")}
        ${n("lists","/minhas-listas","Cat\xE1logo","list-checks")}
        ${""}
        ${n("graficos","/graficos","Gr\xE1ficos","chart-column")}
        ${n("relatorio","/relatorio","Relat\xF3rio","clipboard-list")}
        ${n("more","/mais","Mais","ellipsis")}
      </div>
      ${a.length?c`<div class="side-h"><span>Listas</span><small>${a.length}</small></div>
            ${""}
            <label class="side-busca">${v("search")}<input type="search" placeholder="Procurar" aria-label="Procurar lista" .value=${this._sideQ||""} @input=${l=>this._sideQ=l.target.value} /></label>
            <div class="side-lists" data-resultados>
              ${i.length?u:c`<p class="side-vazio">${Cs}</p>`}
              ${i.map(l=>c`<button class="side-list" data-resultado data-caminho=${`/lista/${l.id}`} aria-current=${e.name==="list"&&e.id===l.id?"page":"false"} style=${_e(l.color,this._dark)} @click=${()=>this._go(`/lista/${l.id}`)}>
                  ${l.icon?c`<span class="side-tile">${v(l.icon)}</span>`:c`<span class="side-tile sem"></span>`}<span class="sl-name">${l.name}</span><span class="sl-num">${l.pending||""}</span>
                </button>`)}
            </div>`:u}
      <div class="side-foot">ResolvIA ${vo}</div>
    </aside>`}_renderTopActs(){return c`<div class="top-acts">
      ${this._renderChatBtn()}${this._renderMicBtn()}
      ${""}
      <button class="btn nova sm" aria-label=${this._addRotulo(this._view())} title=${this._addNome(this._view())} @click=${()=>this._addHere(this._view())}>${v("plus")}Adicionar</button>
    </div>`}_renderPageHead(e,t,a=!1,s=!0){let i=s?(this.hass.user&&this.hass.user.name||"").trim().split(/\s+/)[0]:"";return c`<header class="brand-head">
      ${this._renderBrandRow(i)}
      ${a?c`<button class="uplink ${a==="lateral"?"na-lateral":""}" @click=${()=>this._toMenu()}>${v("chevron-left")}Mais</button>`:u}
      <h1 class="page-title">${wn[e]?c`<span class="mais-ic page-ic" aria-hidden="true">${v(wn[e])}</span>`:u}${e}</h1>
    </header>${e==="Agora"?this._dadosCard():u}`}_marca(e,t=!1){return c`<button type="button" class="${e} marca" tabindex="-1" aria-label="Ir para o Agora" title="Agora" @click=${()=>this._goTab("")}>${fr()}${t?u:c`Resolv<span>IA</span>`}</button>`}_dobraLado(){let e=this._ladoCurto?"Abrir o menu":"Recolher o menu";return c`<button type="button" class="side-dobra" tabindex="-1" aria-label=${e} title=${e} @click=${()=>this._dobrarLado()}>${v(this._ladoCurto?"panel-left-open":"panel-left-close")}</button>`}_dobrarLado(){this._ladoCurto=!this._ladoCurto,fe.set(An,this._ladoCurto),this.toggleAttribute("lado-curto",this._ladoCurto),this.updateComplete.then(()=>window.dispatchEvent(new Event("resize")))}_renderBrandRow(e,t=void 0){return c`<div class="head-row"><p class="eyebrow">${this._marca("brand")}${e?c`<span class="sep"> · </span>Olá, ${e}`:""}</p>${this._renderChatBtn()}${this._renderMicBtn(t)}${this._renderTopActs()}</div>`}_renderHero(){let e=this._visible(),t=e.reduce((n,l)=>n+l.pending,0),a=e.reduce((n,l)=>n+l.late,0),s=e.reduce((n,l)=>n+l.today,0),i=e.filter(n=>n.pending>0).length,r=[];return t&&r.push(`em ${Y(i,"lista","listas")}`),s&&r.push(`${s} para hoje`),a&&r.push(`${Y(a,"atrasado","atrasados")}`),c`<div class="hero now-hero">
      <div class="rings">${Array.from({length:9},()=>c`<span class="ring"></span>`)}</div>
      <div class="hero-card">
        <div class="hero-kicker">${Li(this.hass.user&&this.hass.user.name)}</div>
        ${t?c`<div class="hero-big">${t}<small>${t===1?"pendente":"pendentes"}</small></div>
              <div class="hero-sub">${r.join(" \xB7 ")}</div>`:c`<div class="hero-big">Tudo<small>resolvido</small></div>
              <div class="stamp">RESOLVIDO</div>`}
        <div class="hero-fold"></div>
      </div>
    </div>`}_byPending(e){return e.toSorted((t,a)=>a.pending-t.pending)}_listasAgruparOps(){return[...this._ownersOn()?[["quem","De quem \xE9","user-round"]]:[],...this._app("group_by_device",!0)?[["dispositivo","De onde vem","layers"]]:[],["nenhum","Nenhum","layout-grid"]]}_listasAgruparNow(e=this._listasAgruparOps()){let t=fe.get(Rn,"")||"";return e.some(([a])=>a===t)?t:e[0][0]}_renderListasAgrupar(e,t){if(e.length<2)return u;let a=Dt(fe.get(zn)),s=(e.find(([r])=>r===t)||e[0])[1],i=r=>{this._haptic("light"),fe.set(Rn,r),this.requestUpdate()};return c`<button type="button" class="filters-label agrupar-l" id="listas-agrupar" tabindex="-1" aria-expanded=${a?"false":"true"} @click=${()=>{this._haptic("light"),fe.set(zn,!a),this.requestUpdate()}}>${v("layers","lbl-ic")}Agrupar por${a?c`<span class="filters-val">· ${s}</span>`:u}</button>
      <div class="incluir ${a?"shut":""}">
        <div class="seg agrupar-seg" role="radiogroup" aria-labelledby="listas-agrupar" style="--n:${e.length}">
          ${e.map(([r,n,l])=>c`<button type="button" class=${t===r?"on":""} role="radio" aria-checked=${t===r?"true":"false"} @click=${()=>i(r)}>${v(l)}<span>${n}</span></button>`)}
        </div>
      </div>`}_renderLists(){let e=this._semLista();if(e)return c`<section class="page">${this._renderPageHead("Cat\xE1logo",null)}${e}</section>`;let t=l=>this._casa("minhas",l.name),a=this._byPending(this._visible()).filter(t),s=this._listasAgruparOps(),i=this._listasAgruparNow(s),r=Ii(a,[],i),n=new Set(fe.get(Ln,[])||[]);return c`
      <section class="page">
        ${this._renderPageHead("Cat\xE1logo",null)}

        ${""}
        ${this._buscaCampo("minhas","Procurar nas listas",!a.length,this._dobrarTudo(".panel.grp > .grp-head",!1))}
        ${s.length>1?c`<div class="panel alto-lista">${this._renderListasAgrupar(s,i)}</div>`:u}
        <div class="groups ${r.length>1?"two":""}" data-resultados>
        ${r.map(l=>{let d=r.length>1||i==="dispositivo"&&l.key,p=`${i}:${l.key}`,h=n.has(p);return c`
            <div class="panel grp ${h?"fechada":""}" data-grupo=${p}>
              <button type="button" class="grp-head ${d?"":"desk-only"}" tabindex="-1" aria-expanded=${h?"false":"true"} @click=${()=>{this._haptic("light"),h?n.delete(p):n.add(p),fe.set(Ln,[...n]),this.requestUpdate()}}><span class="sec-ic" aria-hidden="true">${v(l.icon)}</span><span class="grp-t"><h2>${l.name}</h2><small>${Y(l.lists.length,"lista","listas")}</small></span></button>
              ${h?u:c`${l.lists.map(m=>this._renderListCard(m,i!=="dispositivo"))}`}
            </div>
          `})}
        </div>
      </section>
    `}_renderHomeSearch(){let e=this._visible().reduce((t,a)=>t+(a.items&&a.items.length||0),0);return c`<form class="search-box home-search" role="search" @submit=${t=>{t.preventDefault(),this._query=t.target.q.value.trim(),this._toSearch()}}>
      ${v("search")}
      <input type="search" name="q" placeholder="Procurar" aria-label=${e?`Procurar entre ${Y(e,"item","itens")}`:"Procurar nas listas"} autocomplete="off" enterkeyhint="search" @input=${t=>{t.target.value.trim()&&(this._query=t.target.value,t.target.value="",this._toSearch())}} />
      <kbd>/</kbd>
    </form>`}_listCardLabel(e,t){if(e.unavailable||!e.items)return`${e.name}: ${e.unavailable?"indispon\xEDvel":"carregando"}`;let a=[t&&e.group?e.group:"",e.pending?Y(e.pending,"pendente","pendentes"):"nada pendente",e.done?Y(e.done,"conclu\xEDdo","conclu\xEDdos"):""];return e.late&&a.push(`${e.late} ${e.late===1?"atrasado":"atrasados"}`),e.today&&a.push(`${e.today} ${e.today===1?"vence":"vencem"} hoje`),`${e.name}: ${a.filter(Boolean).join(", ")}`}_renderListCard(e,t){let a=e.pending+e.done,s=a?Math.round(e.done/a*100):0,i=[],r=[t&&e.group];e.unavailable?r.push("Indispon\xEDvel"):e.items?(r.push(e.pending?"":"Nada pendente",e.done?Y(e.done,"conclu\xEDdo","conclu\xEDdos"):""),e.late&&i.push(c`<span class="tag late">${v("circle-alert")}${Y(e.late,"atrasado","atrasados")}</span>`),e.today&&i.push(c`<span class="tag today">${v("clock")}${e.today} hoje</span>`)):r.push("Carregando\u2026");let n=r.filter(Boolean).join("\xA0\xB7\xA0");n&&i.unshift(c`<span>${n}</span>`);let l=e.unavailable?"\u2013":e.pending||(e.items?"":"\u2013");return c`
      <button class="list-card ${e.unavailable?"off":""}" data-resultado style=${_e(e.color,this._dark)} aria-label=${this._listCardLabel(e,t)} @click=${()=>this._go(`/lista/${e.id}`)}>
        ${e.icon?c`<span class="tile">${v(e.icon)}</span>`:u}
        <span class="lc-main">
          <span class="lc-title">${e.name}</span>
          ${i.length?c`<span class="lc-meta">${i}</span>`:u}
          ${a?c`<span class="bar"><i style="width:${s}%"></i></span>`:u}
        </span>
        <span class="lc-num ${l?"":"zero"}">${l||v("circle-check")}</span>
      </button>
    `}_renderList(e){let t=this._list(e);if(!t)return c`<section class="page">
        <div class="panel">
          <div class="empty">
            <div class="em-icon">${v("circle-alert")}</div>
            <h3>Lista não encontrada</h3>
            <p>A lista pode ter sido apagada ou renomeada no Home Assistant.</p>
          </div>
        </div>
        <button class="btn outline" style="width:100%" @click=${()=>this._go("",!0)}>${v("house")}Voltar ao Agora</button>
      </section>`;let a=K(t.features,U.CREATE)&&!t.unavailable,s=K(t.features,U.UPDATE),i=K(t.features,U.MOVE),r=K(t.features,U.DELETE),n=t.items?t.items.filter(f=>this._casa("itens",f.summary,Ne(f.description||""))):t.items,l=this._selOn(e)&&!!t.items&&t.items.some(f=>!xe(f)),d=n?n.filter(f=>!xe(f)||!l&&this._recent.has(ce(f))):[],p=n&&!l?n.filter(f=>xe(f)&&!this._recent.has(ce(f))):[],h=t.items?t.items.length:0,m=this._doneOpen[e]!==void 0?this._doneOpen[e]:this._app("show_done",!1),g=_e(t.color,this._dark),x=i&&s&&!this._buscando("itens"),_=(f,S=!0)=>l?this._renderItem(t,f,{selecting:!0,selected:this._sel.keys.has(ce(f)),locked:this._bulkLocked(t,f)}):this._renderItem(t,f,{draggable:x&&S&&!xe(f),selectable:r&&!xe(f)&&!this._bulkLocked(t,f)}),w=()=>l?u:this._dobrarTudo(".grp-h",!1,1);return c`
      <section class="page ${l?"selecting-page":""}">
        <header class="brand-head list-brand">${this._renderBrandRow((this.hass.user&&this.hass.user.name||"").trim().split(/\s+/)[0],t.id)}</header>
        <div class="detail-head">
          <button class="icon-btn" @click=${()=>this._back()} aria-label="Voltar">${v("chevron-left")}</button>
          ${t.icon?c`<span class="mais-ic page-ic" style=${g} aria-hidden="true">${v(t.icon)}</span>`:u}
          <div class="dh-text">
            ${""}
            <h1 class="display">${t.name}</h1>
          </div>
        </div>
        ${""}
        <div class="progress" role="img" style=${g} aria-label=${h?`${t.done} de ${h} conclu\xEDdos`:"Nenhum item"}>
          <span class="bar"><i style="width:${h?Math.round(t.done/h*100):0}%"></i></span>
        </div>
        ${""}
        ${""}
        ${""}
        ${t.items&&t.items.length>1?this._buscaCampo("itens","Procurar item",!!n&&!n.length,w()):u}
        ${t.unavailable?c`<div class="panel"><div class="empty"><div class="em-icon">${v("circle-alert")}</div><h3>Lista indisponível</h3><p>O Home Assistant não está conseguindo falar com a integração desta lista agora. Confira a integração em Configurações › Dispositivos e serviços do Home Assistant.</p></div></div>`:n?d.length?c`${this._renderListAgrupar(t,d)}
                  ${l?this._renderSelHead(this._sel.keys,d.filter(f=>!this._bulkLocked(t,f)).map(ce),f=>this._sel={...this._sel,keys:f},()=>this._endSelect()):c`<div class="res-head">
                    <p class="page-sub">${Y(d.filter(f=>!xe(f)).length,"pendente","pendentes")}</p>
                    ${t.items&&t.items.length>1?u:w()}
                    ${r?c`<button class="text-btn" @click=${()=>this._startSelect(t)}>${v("list-checks")}Selecionar</button>`:u}
                  </div>`}${this._listGroupNow(d)?this._renderListGroups(t,d,_):c`<div class="panel items" data-resultados>${Xe(d,ce,f=>_(f,Ns(d)))}</div>`}
                  ${l?c`<div class="sel-bar ${r?"tres":"dois"}">
                        ${r?this._renderSelApagar():u}
                        <button class="btn outline" ?disabled=${!this._bulkRows().length} @click=${()=>this._openSheet("move",{listId:t.id})}>${v("arrow-right-left")}Mover</button>
                        ${this._renderSelAlterar()}
                      </div>`:u}`:this._buscando("itens")?u:c`<div class="panel">
                  <div class="empty">
                    ${h?c`<div class="big-stamp">RESOLVIDO</div>
                          <h3>Nada pendente</h3>`:c`<div class="em-icon">${v(t.icon)}</div>
                          <h3>Lista vazia</h3>
                          <p>${a?"Toque em Adicionar para p\xF4r o primeiro item.":"Esta lista n\xE3o aceita itens novos por aqui."}</p>`}
                  </div>
                </div>`:c`<div class="panel">${[70,52,84].map(f=>c`<div class="skeleton" style="width:${f}%"></div>`)}</div>`}
        ${""}
        ${p.length?c`<div class="panel items search-list list-grp feitos" data-resultados data-group="feitos">
              <button type="button" class="grp-h" tabindex="-1" aria-expanded=${m?"true":"false"} @click=${()=>{this._haptic("light"),this._doneOpen={...this._doneOpen,[e]:!m}}}><span class="tile">${v("circle-check")}</span><span class="grp-t"><b>Concluídos</b><span class="grp-n">${Y(p.length,"item","itens")}</span></span></button>
              ${m?c`${Xe(p,ce,f=>this._renderItem(t,f))}
                    ${r?c`<button class="btn outline danger limpar" @click=${()=>this._confirmClearDone(t)}>${v("trash")}Limpar</button>`:u}`:u}
            </div>`:u}
        ${!s&&n&&n.length?c`<p class="foot">Esta lista é só leitura: o Home Assistant não deixa editar os itens dela.</p>`:u}
      </section>
    `}_listGroupOps(){return[...this._dueOn()?[["prazo","Prazo","calendar-days"]]:[],...this._rooms&&this._rooms.encontrado&&this._roomsOn()?[["comodo","C\xF4modo","door-open"]]:[],...this._extOn()?[["quem","Quem faz","hard-hat"]]:[]]}_listGroupNow(e=null){if(e&&!e.length)return"";let t=this._listGroupOps();if(!t.length)return"";let a=fe.get(In,"prazo")||"prazo";return t.some(([s])=>s===a)?a:t[0][0]}_renderListAgrupar(e,t){let a=this._listGroupOps();if(!t.length||a.length<2)return u;let s=this._listGroupNow(t),i=Dt(fe.get(Pn)),r=(a.find(([l])=>l===s)||a[0])[1],n=l=>{this._haptic("light"),fe.set(In,l),this.requestUpdate()};return c`<div class="panel alto-lista"><button type="button" class="filters-label agrupar-l" id="lista-agrupar" tabindex="-1" aria-expanded=${i?"false":"true"} @click=${()=>{this._haptic("light"),fe.set(Pn,!i),this.requestUpdate()}}>${v("layers","lbl-ic")}Agrupar por${i?c`<span class="filters-val">· ${r}</span>`:u}</button>
      <div class="incluir ${i?"shut":""}">
        <div class="seg agrupar-seg" role="radiogroup" aria-labelledby="lista-agrupar" style="--n:${a.length}">
          ${a.map(([l,d,p])=>c`<button type="button" class=${s===l?"on":""} role="radio" aria-checked=${s===l?"true":"false"} @click=${()=>n(l)}>${v(p)}<span>${d}</span></button>`)}
        </div>
      </div></div>`}_listGroups(e,t,a){let s=new Map,i=(l,d)=>(s.has(l)?s.get(l):s.set(l,[]).get(l)).push(d);if(a==="prazo"){let l=new Date;for(let p of t){let h=e.noDue?null:Pe(p.due,l);i(h?_t.find(m=>m.test(h)).id:"none",{i:p,at:h?h.at.getTime():0})}return[..._t.map(p=>[p.id,p.title,p.icon]),["none","Sem prazo","calendar-off"]].filter(([p])=>s.has(p)).map(([p,h,m])=>({id:`prazo:${p}`,name:h,icon:m,rows:s.get(p).sort((g,x)=>g.at-x.at).map(g=>g.i)}))}if(a==="comodo"){for(let d of t)i(this._roomIdOf(e.id,d.summary)||"",d);return[...this._roomList().map(d=>d.id).filter(d=>s.has(d)).map(d=>({id:`comodo:${d}`,name:this._roomName(d),icon:this._comodoIc(d),tile:this._comodoCor(d),rows:s.get(d)})),...s.has("")?[{id:"comodo:",name:"Sem c\xF4modo",icon:"ban",rows:s.get("")}]:[]]}let r=new Map;for(let l of t){let d=this._externalOf(e.id,l.summary),p=d?d===!0?"ext":`ext:${ge(d)}`:"casa";typeof d=="string"&&!r.has(p)&&r.set(p,d),i(p,l)}let n=[...r.entries()].sort((l,d)=>l[1].localeCompare(d[1],"pt-BR"));return[...s.has("casa")?[{id:"quem:casa",name:"N\xF3s mesmos",icon:"house",rows:s.get("casa")}]:[],...n.map(([l,d])=>({id:`quem:${l}`,name:d,icon:"hard-hat",rows:s.get(l)})),...s.has("ext")?[{id:"quem:ext",name:"Servi\xE7o externo",icon:"hard-hat",rows:s.get("ext")}]:[]]}_renderListGroups(e,t,a){let s=new Set(fe.get(Dn,[])||[]),i=this._listGroupNow(t);return this._listGroups(e,t,i).map(r=>{let n=(i!=="prazo"||r.id==="prazo:none")&&Ns(r.rows),l=`${e.id}|${r.id}`,d=s.has(l);return c`<div class="panel items search-list list-grp" data-resultados data-group=${r.id}>
        <button type="button" class="grp-h" tabindex="-1" aria-expanded=${d?"false":"true"} @click=${()=>{this._haptic("light"),d?s.delete(l):s.add(l),fe.set(Dn,[...s]),this.requestUpdate()}}><span class="tile" style=${r.tile||""}>${v(r.icon)}</span><span class="grp-t"><b>${r.name}</b><span class="grp-n">${Y(r.rows.length,"item","itens")}</span></span></button>
        ${d?u:Xe(r.rows,ce,p=>a(p,n))}
      </div>`})}_selOn(e){return!!(this._sel&&this._sel.listId===e&&this._sel.path===this._path)}_startSelect(e,t=null){this._sel={listId:e.id,path:this._path,keys:new Set(t?[ce(t)]:[])},this._haptic("light"),this._selEntry()}_selEntry(){try{history.state&&history.state.rvSel||history.pushState({...history.state||{},rvSel:!0},"")}catch{}}_selExit(){if(history.state&&history.state.rvSel){if(history.state.rvSheet){this._selPopAfter=!0;return}this._selPop=!0,history.back()}}_toggleSel(e){let t=new Set(this._sel.keys),a=ce(e);t.has(a)?t.delete(a):t.add(a),this._sel={...this._sel,keys:t}}_endSelect(){this._sel=null,this._selExit()}_renderSelHead(e,t,a,s){let i=this._bulkRows().length,r=t.length>0&&t.every(n=>e.has(n));return c`<div class="res-head sel-head">
      <button class="icon-btn" @click=${s} aria-label="Cancelar seleção">${v("x")}</button>
      <b class="res-n">${i?`${i} ${i===1?"selecionado":"selecionados"}`:"Selecionar"}</b>
      <button class="text-btn" ?disabled=${!t.length} @click=${()=>a(r?new Set:new Set([...e,...t]))}>${v(r?"x":"list-checks")}${r?"Nenhum":"Todos"}</button>
    </div>`}_renderSelApagar(){return c`<button class="btn outline danger sel-apagar" ?disabled=${!this._apagaveis().length} @click=${()=>this._confirmApagarSel()}>${v("trash")}Apagar</button>`}_renderSelAlterar(){return c`<button class="btn primary" ?disabled=${!this._bulkRows().length} @click=${()=>this._openBulk()}>${v("pencil")}Alterar</button>`}_renderAdiarSheet(){let e=this._form;return c`
      <div class="sheet-head">
        <h3 class="display">${v("calendar-clock","sh-ic")}Adiar para</h3>
        <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${v("x")}</button>
      </div>
      <p class="confirm-text">${e.nome}</p>
      <div class="field">
        <div class="chip-row grid">
          ${Ba().filter(t=>t.label!=="Hoje").map(t=>c`<button class="pick" @click=${()=>this._adia(t.date)}>${v(_o(t.label))}<span>${t.label}</span></button>`)}
          <button class="pick" aria-expanded=${e.cal?"true":"false"} @click=${()=>this._toggleCal()}>${v("calendar")}<span>Outra data</span></button>
        </div>
        ${e.cal?this._renderCal(null,t=>this._adia(t)):u}
      </div>
    `}_renderMoveSheet(){let e=this._list(this._form.listId);if(!e||!this._sel)return u;let t=this._bulkRows().length,a=this._L.filter(s=>s.id!==e.id&&K(s.features,U.CREATE)&&!s.unavailable&&!s.hidden);return c`
      <div class="sheet-head">
        <h3 class="display">${v("arrow-right-left","sh-ic")}Mover ${t} ${t===1?"item":"itens"} para</h3>
        <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${v("x")}</button>
      </div>
      ${a.length?c`<div class="field"><div class="chip-row grid">${a.map(s=>c`<button class="pick list" style=${_e(s.color,this._dark)} @click=${()=>this._moveSelected(s.id)}><span class="dot"></span><span>${s.name}</span></button>`)}</div></div>`:c`<p class="page-sub">Nenhuma outra lista aceita itens novos.</p>`}
    `}_renderText(e,t){return Us(e).map(a=>a.url?c`<a class="lnk" href=${a.url} target="_blank" rel="noopener noreferrer" @click=${s=>s.stopPropagation()} title=${a.url}>${v(a.icon)}<span>${a.label}</span></a>`:this._highlight(a.text,t))}_highlight(e,t){let a=t?Ti(e,t):[];if(!a.length)return e;let s=[],i=0;for(let[r,n]of a)r>i&&s.push(e.slice(i,r)),s.push(c`<mark>${e.slice(r,n)}</mark>`),i=n;return i<e.length&&s.push(e.slice(i)),s}_tecla(e,t){e.target!==e.currentTarget||e.key!=="Enter"&&e.key!==" "||(e.preventDefault(),e.stopPropagation(),t())}_renderItem(e,t,a={}){let s=xe(t),i=!s&&this._dueOn()&&Pe(t.due),r=K(e.features,U.UPDATE),n=this._ruleFor(e.id,t),l=n?s&&n.reopen_at?c`<span class="tag rep">${v("repeat")}${this._voltaDe(n)}</span>`:c`<span class="tag rep">${v("repeat")}${Je(n)}</span>`:u,d=i||a.showList||n||this._roomIdOf(e.id,t.summary)||this._equipIdOf(e.id,t.summary)||this._externalOf(e.id,t.summary)||this._photosOf(e.id,t.summary).length?c`<div class="chips">
            ${a.showList?c`<span class="tag list">${e.icon?v(e.icon):u}${e.name}</span>`:u}
            ${this._renderExternalTag(e.id,t)} ${this._renderRoomTag(e.id,t)} ${this._renderEquipTag(e.id,t)} ${this._renderPhotoTag(e.id,t)}
            ${i?e.noDue?c`<span class="tag info" title=${e.canDue?"Prazos desligados: a data \xE9 s\xF3 informa\xE7\xE3o":"Data da integra\xE7\xE3o, n\xE3o \xE9 prazo"}>${v("clock-fading")}${i.text}</span>`:c`<span class="tag ${i.tone==="late"?"late":i.tone==="today"?"today":""}">${v(i.time?"clock":"calendar")}${i.text}</span>`:u}
            ${l}
          </div>`:u;if(a.selecting){let m=!!a.selected,g=()=>a.locked?this._showToast(a.locked):a.onToggle?a.onToggle():this._toggleSel(t);return c`
        <div class="item selecting ${m?"picked":""} ${a.locked?"locked":""}" data-resultado data-key=${ce(t)} style=${a.showList?_e(e.color,this._dark):""} title=${a.locked||""}
          role="checkbox" tabindex="0" aria-checked=${m?"true":"false"} aria-disabled=${a.locked?"true":"false"} aria-label="Selecionar ${t.summary||""}"
          @click=${g} @keydown=${x=>this._tecla(x,g)}>
          <span class="sel-mark ${m?"on":""}" aria-hidden="true">${v(a.locked?"lock":"check")}</span>
          <div class="it-body">
            ${""}
            <div class="it-text">${t.summary||""}</div>
            ${Ne(t.description)?c`<div class="it-desc">${Ne(t.description)}</div>`:u}
            ${d}
          </div>
          ${this._renderPointsTag(e.id,t)}
        </div>
      `}let p=r?()=>this._openEdit(e,t):null,h=!!p&&Us(t.summary||"").some(m=>m.url);return c`
      <div class="item ${s?"done":""}" data-resultado data-key=${ce(t)} ?data-drag=${a.draggable} style=${a.showList?_e(e.color,this._dark):""} @contextmenu=${a.onHold?m=>(m.preventDefault(),a.onHold()):a.selectable?m=>(m.preventDefault(),this._startSelect(e,t)):null}>
        <button class="check ${s?"on":""}" role="checkbox" aria-checked=${s?"true":"false"} aria-label=${s?"Marcar como pendente":"Marcar como conclu\xEDdo"} ?disabled=${!r} @click=${()=>this._toggle(e,t)}>
          ${v("check")}
        </button>
        <div class="it-body" @click=${()=>p&&p()}>
          <div class="it-text" ?data-abre=${!!p} role=${p?h?"group":"button":u} tabindex=${p?"0":u} aria-label=${h?`Abrir ${t.summary}`:u} @keydown=${m=>p&&this._tecla(m,p)}>${this._renderText(t.summary||"",a.query)}</div>
          ${Ne(t.description)?c`<div class="it-desc">${this._renderText(Ne(t.description),a.query)}</div>`:u}
          ${a.why?c`<div class="it-why">${v(a.whyIcon||"lightbulb")}<span>${a.why}</span></div>`:u}
          ${d}
        </div>
        ${""}${this._renderPointsTag(e.id,t)}
        ${a.adiar&&!s&&this._podeAdiar(e,t)?c`<button type="button" class="adiar" aria-label="Adiar ${t.summary||""}" @click=${()=>this._openAdiar(e,t)}>${v("calendar-clock")}<span>Adiar</span></button>`:u}
        ${a.draggable?c`<button class="grip" tabindex="-1" aria-label="Arrastar para reordenar" @pointerdown=${m=>this._dragStart(m,e,t)} @click=${m=>m.preventDefault()}>${v("grip-vertical")}</button>`:u}
      </div>
    `}_dueRows(e=this._visible()){let t=[];for(let a of e)if(!a.noDue)for(let s of a.items||[]){if(xe(s)&&!this._recent.has(ce(s)))continue;let i=Pe(s.due);i&&t.push({l:a,i:s,d:i})}return t.sort((a,s)=>a.d.at-s.d.at)}_cardHead(e,t,a,s=""){return c`<div class="mais-head due-head"><span class="mais-ic ${s}" aria-hidden="true">${v(e)}</span><h2>${t}</h2><small class="mh-count">${a}</small></div>`}_dueSections(){let e=this._visible(),t=this._dueOn()?this._dueRows(e):[],a=new Set,s=_t.map(d=>{let p=t.filter(h=>!a.has(h)&&d.test(h.d));return p.forEach(h=>a.add(h)),{...d,rows:p}}),i=d=>d.rows.length?c`<div class="panel items due-group" data-card=${d.id}>
            ${this._cardHead(d.icon,d.title,d.rows.length,d.id==="late"?"late":"")}
            ${Xe(d.rows,p=>p.l.id+ce(p.i),p=>this._renderItem(p.l,p.i,{showList:!0,adiar:d.id==="late"}))}
          </div>`:u,n=((!e.length||e.some(d=>d.items!==void 0)||e.every(d=>d.unavailable))&&this._dueOn()&&this._repeatOn()?this._rules:[]).filter(d=>d.reopen_at).map(d=>{let p=this._list(d.entity_id),h=p&&p.items&&d.uid?p.items.find(m=>m.uid===d.uid):null;return{r:d,l:p,item:h}}).filter(d=>d.l&&!d.l.hidden).sort((d,p)=>d.r.reopen_at-p.r.reopen_at),l=n.length?c`<div class="panel items due-group" data-card="coming">
          ${this._cardHead("repeat","Voltam sozinhas",n.length)}
          ${Xe(n,d=>d.r.id,d=>d.item?this._renderItem(d.l,d.item,{showList:!0}):c`<div class="item done" style=${_e(d.l.color,this._dark)}>
                    <span class="check on">${v("repeat")}</span>
                    <div class="it-body" @click=${()=>this._go(`/lista/${d.l.id}`)}>
                      <div class="it-text">${d.r.summary}</div>
                      <div class="chips">
                        <span class="tag list">${d.l.icon?v(d.l.icon):u}${d.l.name}</span>
                        <span class="tag rep">${v("repeat")}${this._voltaDe(d.r)}</span>
                      </div>
                    </div>
                  </div>`)}
        </div>`:u;return{cards:Object.fromEntries(s.map(d=>[d.id,i(d)])),coming:l,comingN:n.length,rows:t,late:t.filter(d=>d.d.overdue).length,today:t.filter(d=>!d.d.overdue&&d.d.diff===0).length}}_renderSearchWho(){let e=this._searchPeople();if(!e.length)return u;let t=this._searchWhoNow(),a=s=>{this._haptic("light"),this._searchWho=s,this.requestUpdate()};return c`<span class="filters-sub" id="incluir-quem">${v("user-round","lbl-ic")}De quem é</span>
      <div class="filters who-filter" role="radiogroup" aria-labelledby="incluir-quem" style="--n:${e.length+1}">${["",...e].map(s=>{let i=s?ge(t)===ge(s):!t,r=s?this._pessoaCor(s):"";return c`<button class="pick ${r?"list":""} ${i?"on":""}" style=${r} role="radio" aria-checked=${i?"true":"false"} @click=${()=>a(s)}>${r?c`<span class="dot"></span>`:v(s?"user-round":"users")}<span>${s||"Todos"}</span></button>`})}</div>`}_searchGroupNow(){let e=this._searchGroup??fe.get(On,"lista");return e==="prazo"&&this._dueOn()?"prazo":e==="quem"&&this._ownersOn()?"quem":e==="comodo"&&this._roomsOn()&&this._rooms&&this._rooms.encontrado?"comodo":"lista"}_renderSearchGroup(){let e=this._rooms&&this._rooms.encontrado&&this._roomsOn(),t=this._searchGroupNow(),a=l=>{this._haptic("light"),this._searchGroup=l,this._openRoom="",fe.set(On,l),this._searchShut.clear(),this.requestUpdate()},s=(l,d,p)=>c`<button type="button" class=${t===l?"on":""} role="radio" aria-checked=${t===l?"true":"false"} @click=${()=>a(l)}>${v(d)}<span>${p}</span></button>`,i={lista:"Lista",prazo:"Prazo",comodo:"C\xF4modo",quem:"De quem \xE9"}[t],r=this._dueOn(),n=this._ownersOn();return!r&&!e&&!n?u:c`<button type="button" class="filters-label agrupar-l" id="agrupar-por" tabindex="-1" aria-expanded=${this._agruparShut?"false":"true"} @click=${()=>{this._haptic("light"),this._agruparShut=!this._agruparShut,fe.set(Tn,this._agruparShut),this.requestUpdate()}}>${v("layers","lbl-ic")}Agrupar por${this._agruparShut?c`<span class="filters-val">· ${i}</span>`:u}</button>
      <div class="incluir ${this._agruparShut?"shut":""}">
        <div class="seg agrupar-seg" role="radiogroup" aria-labelledby="agrupar-por" style="--n:${1+(r?1:0)+(e?1:0)+(n?1:0)}">${s("lista","list-checks","Lista")}${r?s("prazo","calendar-days","Prazo"):u}${e?s("comodo","door-open","C\xF4modo"):u}${n?s("quem","user-round","De quem \xE9"):u}</div>
      </div>`}_byDue(e){let t=new Date,a=new Map,s=(n,l)=>(a.has(n)?a.get(n):a.set(n,[]).get(n)).push(l);for(let{l:n,hits:l}of e)for(let d of l){let p=xe(d)||n.noDue?null:Pe(d.due,t);s(xe(d)?"done":p?_t.find(h=>h.test(p)).id:"none",{l:n,i:d,at:p?p.at.getTime():0})}let i=[..._t.map(n=>[n.id,n.title]),["none","Sem prazo"],["done","Conclu\xEDdos"]],r={...Object.fromEntries(_t.map(n=>[n.id,n.icon])),none:"calendar-off",done:"circle-check"};return i.filter(([n])=>a.has(n)).map(([n,l])=>({id:`prazo:${n}`,name:l,icon:r[n],rows:a.get(n).sort((d,p)=>d.at-p.at)}))}_byRoom(e){let t=new Map;for(let{l:s,hits:i}of e)for(let r of i){let n=this._roomIdOf(s.id,r.summary)||"";t.has(n)||t.set(n,[]),t.get(n).push({l:s,i:r})}return[...this._roomList().map(s=>s.id).filter(s=>t.has(s)).map(s=>({id:`comodo:${s}`,name:this._roomName(s),icon:this._comodoIc(s),tile:this._comodoCor(s),rows:t.get(s)})),...t.has("")?[{id:"comodo:",name:"Sem c\xF4modo",icon:"ban",rows:t.get("")}]:[]]}_filtrosVal(e){let t=this._rooms&&this._rooms.encontrado;return[this._searchWhoNow(),!e&&this._searchDone&&"Conclu\xEDdos",this._extOn()&&this._searchExt&&"Servi\xE7os externos",t&&this._roomsOn()&&this._searchRooms&&"C\xF4modos",t&&this._equipsOn()&&this._searchEquips&&"Equipamentos"].filter(Boolean).join(", ")}_searchToggle(e,t,a,s){return c`<button class="pick ${a?"on":""}" aria-pressed=${a?"true":"false"} @click=${s}>${v(e)}<span>${t}</span></button>`}_searchPeople(){let e=new Map;for(let t of this._visible())t.owner&&!e.has(ge(t.owner))&&e.set(ge(t.owner),t.owner);return[...e.values()].sort((t,a)=>t.localeCompare(a,"pt-BR"))}_searchWhoNow(){let e=this._searchPeople();if(this._searchWho==null){let a=ge((this.hass&&this.hass.user&&this.hass.user.name||"").trim());return e.find(s=>ge(s)===a||a.split(/\s+/)[0]===ge(s).split(/\s+/)[0])||""}let t=this._searchWho;return t&&e.some(a=>ge(a)===ge(t))?t:""}_searchLists(){let e=this._searchWhoNow();return this._visible().filter(t=>!e||!t.owner||ge(t.owner)===ge(e))}_renderSearch(){let e=this._semLista();if(e)return c`<section class="page">${this._renderPageHead("Tarefas",null)}${e}</section>`;let t=this._query.trim(),a=ge(t),s=this._bselOn(),i=[],r=0,n=this._roomsOn()&&this._searchRooms,l=this._equipsOn()&&this._searchEquips,d=this._extOn()&&this._searchExt,p=(f,S)=>!a||sa([S.summary,Ne(S.description),n||l?this._placeText(f.id,S.summary,{rooms:n,equips:l}):"",d?this._externalText(f.id,S.summary):""].join(" "),t);for(let f of this._searchLists()){let S=(f.items||[]).filter(q=>(this._searchDone&&!s||!xe(q))&&p(f,q));S.length&&(S.sort((q,$)=>Number(xe(q))-Number(xe($))),i.push({l:f,hits:S}),r+=S.length)}let h=this._searchGroupNow(),m=h==="comodo"?this._byRoom(i):h==="prazo"?this._byDue(i):h==="quem"?Pi(i).map(f=>f.id==="quem:"?f:{...f,tile:this._pessoaCor(f.name)}):i.map(({l:f,hits:S})=>({id:f.id,name:`${f.name}${f.group?` \xB7 ${f.group}`:""}`,color:f.color,icon:f.icon||"list-checks",rows:S.map(q=>({l:f,i:q}))})),g=this._openRoom&&h==="comodo"&&m.some(f=>ge(f.name)===ge(this._openRoom))?ge(this._openRoom):"",x=i.flatMap(({l:f,hits:S})=>S.filter(q=>!this._bulkLocked(f,q)).map(q=>this._bkey(f,q))),_=h!=="lista",w=s?this._renderSelHead(this._bsel.keys,x,f=>this._bsel={...this._bsel,keys:f},()=>this._endBulk()):c`<div class="res-head">
          <p class="page-sub">${a?Y(r,"resultado","resultados"):this._searchDone?Y(r,"item","itens"):Y(r,"pendente","pendentes")}</p>
          ${r?c`<button class="text-btn" @click=${()=>this._startBulk()}>${v("list-checks")}Selecionar</button>`:u}
        </div>`;return c`
      <section class="page ${s?"selecting-page":""}">
        ${""}${this._renderPageHead("Tarefas",null)}
        ${""}
        <div class="busca-linha">
        <label class="search-box">
          ${v("search")}
          <input type="search" data-q="buscar" placeholder="Procurar" .value=${this._query} @input=${f=>this._query=f.target.value} enterkeyhint="search" aria-label="Procurar em todas as listas" /><kbd aria-hidden="true">/</kbd>
          ${this._query?c`<button class="icon-btn" @click=${()=>this._query=""} aria-label="Limpar">${v("x")}</button>`:u}
        </label>
        ${s?u:this._dobrarTudo(".grp-h",!1)}
        </div>
        ${""}
        <div class="panel alto-lista">
        <button type="button" class="filters-label" id="incluir" tabindex="-1" aria-expanded=${this._incluirShut?"false":"true"} @click=${()=>{this._haptic("light"),this._incluirShut=!this._incluirShut,fe.set(En,this._incluirShut),this.requestUpdate()}}>${v("sliders-horizontal","lbl-ic")}Filtros${this._incluirShut?c`<span class="filters-val">· ${this._filtrosVal(s)||"S\xF3 pendentes"}</span>`:u}</button>
        <div class="incluir ${this._incluirShut?"shut":""}">
        ${""}
        <div class="filters" role="group" aria-labelledby="incluir" style="--n:${[!s,this._extOn(),this._rooms&&this._rooms.encontrado&&this._roomsOn(),this._rooms&&this._rooms.encontrado&&this._equipsOn()].filter(Boolean).length}">
          ${s?u:this._searchToggle("circle-check","Conclu\xEDdos",this._searchDone,()=>this._searchDone=!this._searchDone)}
          ${""}
          ${this._extOn()?this._searchToggle("hard-hat","Servi\xE7os externos",this._searchExt,()=>this._searchExt=!this._searchExt):u}
          ${this._rooms&&this._rooms.encontrado&&this._roomsOn()?this._searchToggle("door-open","C\xF4modos",this._searchRooms,()=>this._searchRooms=!this._searchRooms):u}
          ${this._rooms&&this._rooms.encontrado&&this._equipsOn()?this._searchToggle("package","Equipamentos",this._searchEquips,()=>this._searchEquips=!this._searchEquips):u}
        </div>
        ${this._renderSearchWho()}
        </div>
        ${this._renderSearchGroup()}
        </div>
        ${i.length?c`${w}
              <div class="grp-cols" data-resultados>${m.map(f=>{let S=g?ge(f.name)!==g:this._searchShut.has(f.id);return c`
                  <div class="panel items search-list" data-group=${f.id} style=${f.color?_e(f.color,this._dark):""}>
                    <button type="button" class="grp-h" tabindex="-1" aria-expanded=${S?"false":"true"} @click=${()=>{this._haptic("light"),g&&(this._searchShut=new Set(m.filter(q=>ge(q.name)!==g).map(q=>q.id)),this._openRoom=""),S?this._searchShut.delete(f.id):this._searchShut.add(f.id),this.requestUpdate()}}><span class="tile" style=${f.tile||""}>${v(f.icon)}</span><span class="grp-t"><b>${f.name}</b><span class="grp-n">${Y(f.rows.length,"item","itens")}</span></span></button>
                    ${S?u:Xe(f.rows,({l:q,i:$})=>this._bkey(q,$),({l:q,i:$})=>s?this._renderItem(q,$,{showList:_,selecting:!0,selected:this._bsel.keys.has(this._bkey(q,$)),locked:this._bulkLocked(q,$),onToggle:()=>this._toggleBulk(q,$)}):this._renderItem(q,$,{showList:_,query:t,onHold:xe($)||this._bulkLocked(q,$)?null:()=>this._startBulk(q,$)}))}
                  </div>
                `})}</div>
              ${s?c`<div class="sel-bar dois">${this._renderSelApagar()}${this._renderSelAlterar()}</div>`:u}`:a?this._buscaNada("","",()=>this._query=""):c`<div class="panel"><div class="empty"><div class="em-icon">${v("circle-check")}</div><h3>Nada pendente</h3><p>Tudo concluído nas listas.</p></div></div>`}
      </section>
    `}_bkey(e,t){return`${e.id}|${ce(t)}`}_bselOn(){return!!(this._bsel&&this._bsel.path===this._path)}_bulkLocked(e,t){return this._mirrored(e.id,t.uid)?"Vem do CronologIA: mude por l\xE1.":""}_startBulk(e=null,t=null){this._bsel={path:this._path,keys:new Set(e&&t?[this._bkey(e,t)]:[])},this._haptic("light"),this._selEntry()}_toggleBulk(e,t){let a=new Set(this._bsel.keys),s=this._bkey(e,t);a.has(s)?a.delete(s):a.add(s),this._bsel={...this._bsel,keys:a}}_endBulk(){this._bsel=null,this._selExit()}_bulkRows(){if(!this._bsel&&this._sel){let t=this._list(this._sel.listId);return t?(t.items||[]).filter(a=>!xe(a)&&this._sel.keys.has(ce(a))&&!this._bulkLocked(t,a)).map(a=>({l:t,i:a})):[]}if(!this._bsel)return[];let e=[];for(let t of this._visible())for(let a of t.items||[])!xe(a)&&this._bsel.keys.has(this._bkey(t,a))&&!this._bulkLocked(t,a)&&e.push({l:t,i:a});return e}_apagaveis(){return this._bulkRows().filter(({l:e})=>K(e.features,U.DELETE))}_confirmApagarSel(){let e=this._apagaveis(),t=e.length;if(!t)return;let a=new Set(e.map(({l:s})=>s.id)).size;this._openSheet("confirm",{title:t===1?`Apagar \u201C${ue(e[0].i.summary,28)}\u201D?`:`Apagar ${t} itens?`,text:`${t===1?"Sai":"Saem"} da${a>1?"s listas":" lista"}, com a repeti\xE7\xE3o. Depois, o Desfazer p\xF5e de volta.`,label:"Apagar",run:()=>this._apagarSel(e)})}_openBulk(){this._openSheet("bulk",{where:null,setDue:!1,date:null,time:null,setRooms:!1,rooms:[],setEquips:!1,equips:[],equipQ:"",equipMore:!1,equipAdding:!1,setExt:!1,ext:null,target:null,setPts:!1,pts:0,ptsCustom:!1})}_renderBulkSheet(){let e=this._form,t=this._bulkRows(),a=t.length;if(!e||!a)return u;let s=this._dueOn()&&t.some(({l:O})=>K(O.features,U.DUE_DATE)||K(O.features,U.DUE_DATETIME)),i=t.some(({l:O})=>K(O.features,U.DUE_DATETIME)),r=Ba(),n=r.some(O=>O.date===e.date),l=(O,se)=>c`<button class="pick keep ${O?"on":""}" aria-pressed=${O?"true":"false"} @click=${se}>${v("lock")}<span>Manter</span></button>`,d=this._equipsOn(),p=e.setEquips?e.equips||[]:[],h=d&&p.length>0,m=h?this._roomsOfEquips(p):e.rooms||[],g=this._houseRooms().map(O=>O.id),x=!h&&e.setRooms&&this._allRooms(m),_=O=>{let se=m.includes(O)?m.filter(k=>k!==O):[...m,O];this._setForm({setRooms:!0,rooms:se})},w=e.setExt?e.ext:null,f=this._L.filter(O=>K(O.features,U.CREATE)&&!O.unavailable&&!O.hidden),S=e.setDue||e.setRooms||e.setEquips||e.setExt||!!e.target||!!e.setPts,q=this._roomsOn()||d?this._bensId():null,$=q?e.where||null:"casa",R=O=>{if(O===(e.where||null))return;let se={where:O,equipQ:"",equipMore:!1,equipAdding:!1};O?O==="nenhum"?this._setForm({...se,setRooms:!0,rooms:[],setEquips:!0,equips:[]}):O==="bens"?this._setForm({...se,setRooms:!0,rooms:[q],setEquips:!0,equips:[]}):this._setForm({...se,setRooms:!1,rooms:[],setEquips:!1,equips:[]}):this._setForm({...se,setRooms:!1,rooms:[],setEquips:!1,equips:[]})},T=(O,se,k)=>c`<button class="pick ${(e.where||null)===O?"on":""}" aria-pressed=${(e.where||null)===O?"true":"false"} @click=${()=>R(O)}>${v(se)}<span>${k}</span></button>`,E=q?this._equipItems().filter(O=>O.roomId===q==($==="bens")):this._equipItems();return c`
      <div class="sheet-head">
        <h3 class="display">${v("pencil","sh-ic")}Alterar ${a} ${a===1?"item":"itens"}</h3>
        <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${v("x")}</button>
      </div>
      ${s?c`<div class="field" data-f="prazo">
            <span class="flabel">${v("calendar","lbl-ic")}Prazo</span>
            <div class="chip-row grid">
              ${l(!e.setDue,()=>this._setForm({setDue:!1,date:null,time:null,cal:null}))}
              ${r.map(O=>c`<button class="pick ${e.setDue&&e.date===O.date?"on":""}" @click=${()=>this._setForm({setDue:!0,date:O.date,cal:null})}>${v(_o(O.label))}<span>${O.label}</span></button>`)}
              <button class="pick ${e.setDue&&e.date&&!n?"on":""}" aria-expanded=${e.cal?"true":"false"} @click=${()=>this._toggleCal()}>
                ${v("calendar")}<span>${e.setDue&&e.date&&!n?ja(e.date):"Outra data"}</span>
              </button>
              <button class="pick ${e.setDue&&!e.date?"on":""}" @click=${()=>this._setForm({setDue:!0,date:null,time:null,cal:null})}>${v("x")}<span>Sem prazo</span></button>
            </div>
            ${e.cal?this._renderCal(e.setDue?e.date:null,O=>this._setForm({setDue:!0,date:O,cal:null})):u}
          </div>`:u}
      ${s&&i&&e.setDue&&e.date?c`<div class="field" data-f="horario">
            <span class="flabel">${v("clock","lbl-ic")}Horário</span>
            <div class="chip-row grid">
              <button class="pick ${e.time?"":"on"}" @click=${()=>this._setForm({time:null})}>${v("sun")}<span>Dia todo</span></button>
              <button class="pick ${e.time===et?"on":""}" @click=${()=>this._setForm({time:et})}>${v("clock")}<span>${et}</span></button>
              <button class="pick time-other ${e.time&&e.time!==et?"on":""}" @click=${()=>this._pickTime("#rv-bulk-time")}>
                ${v("clock-fading")}<span>${e.time&&e.time!==et?e.time:"Outro hor\xE1rio"}</span>
              </button>
            </div>
            ${this._timeBox("rv-bulk-time",e.time)}
          </div>`:u}
      ${q?c`<div class="field where-field" data-f="onde">
            <span class="flabel">${v("pin","lbl-ic")}Onde</span>
            <div class="chip-row where four" role="group" aria-label="Manter, Nenhum, Casa ou Bens">${T(null,"lock","Manter")}${T("nenhum","x","Nenhum")}${T("casa","house","Casa")}${T("bens","car","Bens")}</div>
          </div>`:u}
      ${this._roomsOn()&&$==="casa"?c`<div class="field" data-f="comodo">
            <span class="flabel">${v("door-open","lbl-ic")}Cômodo</span>
            <div class="chip-row grid ${h?"locked":""}">
              ${l(!e.setRooms&&!h,()=>this._setForm({setRooms:!1,rooms:[]}))}
              <button class="pick ${e.setRooms&&!m.length&&!h?"on":""}" ?disabled=${h} @click=${()=>this._setForm({setRooms:!0,rooms:[]})}>${v("x")}<span>Nenhum</span></button>
              ${g.length>1?c`<button class="pick room all-rooms ${x?"on":""}" ?disabled=${h} @click=${()=>this._setForm(x?{setRooms:!0,rooms:[]}:{setRooms:!0,rooms:g})}>${v("house")}<span>Todos</span></button>`:u}
              ${this._houseRooms().map(O=>this._roomPick(O,(e.setRooms||h)&&m.includes(O.id),h,()=>_(O.id)))}
            </div>
            ${h?c`<span class="field-hint">${v("lock")}<span>Vem ${p.length>1?"dos equipamentos":"do equipamento"}.</span></span>`:u}
          </div>`:u}
      ${d&&($==="casa"||$==="bens")?c`<div class="field" data-f="equipamento">
            <span class="flabel">${v("package","lbl-ic")}${p.length>1?"Equipamentos":"Equipamento"}</span>
            <div class="chip-row grid">
              ${$==="bens"?u:l(!e.setEquips,()=>this._setForm({setEquips:!1,equips:[],equipAdding:!1}))}
              <button class="pick ${e.setEquips&&!p.length?"on":""}" @click=${()=>this._setForm({setEquips:!0,equips:[],equipAdding:!1})}>${v("x")}<span>Nenhum</span></button>
            </div>
            ${ca({lit:{html:c,nothing:u},icon:v,items:E,room:p.length?this._roomsOfEquips(p)[0]||null:this._roomsOn()&&e.setRooms&&m.length===1?m[0]:null,roomName:p.length?this._roomName(this._roomsOfEquips(p)[0])||"":this._roomsOn()&&e.setRooms&&m.length===1&&this._roomName(m[0])||"",value:p,query:e.equipQ||"",more:!!e.equipMore,adding:!!e.equipAdding,autofocus:!!e.equipAdding,onQuery:O=>this._setForm({equipQ:O,equipMore:!1}),onMore:()=>this._setForm({equipMore:!0}),onAdd:()=>this._setForm({equipAdding:!0,equipQ:"",equipMore:!1}),onPick:O=>this._setForm({setEquips:!0,equips:[...p,O],equipQ:"",equipMore:!1,equipAdding:!1}),onRemove:O=>this._setForm({equips:p.filter(se=>se!==O)})})}
          </div>`:u}
      ${this._extOn()?c`<div class="field" data-f="quem-faz">
            <span class="flabel">${v("hard-hat","lbl-ic")}Quem faz</span>
            <div class="chip-row ext-row bulk-ext">
              ${l(!e.setExt,()=>this._setForm({setExt:!1,ext:null}))}
              <button class="pick ${e.setExt&&!w?"on":""}" @click=${()=>this._setForm({setExt:!0,ext:null})}>${v("house")}<span>Nós mesmos</span></button>
              <button class="pick ${e.setExt&&w?"on":""}" @click=${()=>this._setForm({setExt:!0,ext:w||!0})}>${v("hard-hat")}<span>Serviço externo</span></button>
            </div>
            ${e.setExt&&w?c`<input type="text" class="ext-who" maxlength="60" .value=${w===!0?"":w} placeholder="Quem? Eletricista, assistência técnica…" aria-label="Quem vai fazer"
                  @input=${O=>this._setForm({ext:O.target.value.replace(/\s+/g," ").trim().slice(0,60)||!0})} />`:u}
          </div>`:u}
      ${f.length>1?c`<div class="field" data-f="lista">
            <span class="flabel">${v("list-todo","lbl-ic")}Lista</span>
            <div class="chip-row grid">
              ${l(!e.target,()=>this._setForm({target:null}))}
              ${f.map(O=>c`<button class="pick list ${e.target===O.id?"on":""}" style=${_e(O.color,this._dark)} @click=${()=>this._setForm({target:O.id})}><span class="dot"></span><span>${O.name}</span></button>`)}
            </div>
          </div>`:u}
      ${this._ptsActive()?c`<div class="field" data-f="pontos">
            <span class="flabel">${v("trophy","lbl-ic")}Pontos para quem concluir</span>
            <div class="chip-row grid pts-row">
              ${l(!e.setPts,()=>this._setForm({setPts:!1,pts:0,ptsCustom:!1}))}
              <button class="pick ${e.setPts&&!e.pts&&!e.ptsCustom?"on":""}" @click=${()=>this._setForm({setPts:!0,pts:0,ptsCustom:!1})}>${v("x")}<span>Sem pontos</span></button>
              ${Ha.map(O=>c`<button class="pick ${e.setPts&&e.pts===O&&!e.ptsCustom?"on":""}" @click=${()=>this._setForm({setPts:!0,pts:O,ptsCustom:!1})}>${v("trophy")}<span>+${O}</span></button>`)}
              <button class="pick ${e.setPts&&e.ptsCustom?"on":""}" @click=${()=>this._setForm({setPts:!0,ptsCustom:!0,pts:e.pts||15})}>${v("trophy")}<span>Outro</span></button>
            </div>
            ${e.setPts&&e.ptsCustom?c`<div class="time-row">
                  <input type="text" inputmode="numeric" maxlength="4" class="num" aria-label="Pontos" .value=${String(e.pts||"")} @input=${O=>this._setForm({pts:Math.max(0,Math.min(1e3,parseInt(at(O),10)||0))})} />
                  <span class="tl">pontos</span>
                </div>`:u}
          </div>`:u}
      ${this._avisoSalvar(e)}
      <div class="sheet-actions">
        <button class="btn primary" ?disabled=${!S||!!e.busy} @click=${()=>this._applyBulk()}>${this._icSalva(e,"salvar","check")}Aplicar</button>
      </div>
    `}_configTabs(){return[...this.hass.resolvia?[["integracoes","Integra\xE7\xF5es","blocks","integra\xE7\xF5es"]]:[],...this._data()?[["dados","Dados","archive","dados e backup"]]:[],["aparencia","Apar\xEAncia","palette","apar\xEAncia"],["opcoes","Op\xE7\xF5es","toggle-right","op\xE7\xF5es"]]}_configTab(){let e=this._configTabs(),t=this._view().tab;return e.some(a=>a[0]===t)?t:e[0][0]}_moreRows(){let e=this._configTabs().map(a=>a[3]),t=`${e.slice(0,-1).join(", ")} e ${e[e.length-1]}.`;return[["/listas","list-checks","Listas","Nome, cor, \xEDcone e quais aparecem."],["/graficos","chart-column","Gr\xE1ficos",this._chartsLine()],["/relatorio","clipboard-list","Relat\xF3rio","O que falta fazer, para imprimir ou salvar em PDF."],["/config","settings-2","Configura\xE7\xF5es",t[0].toUpperCase()+t.slice(1)],["/sobre","info","Sobre","CorrerIA Code, os apps e o GitHub."]]}_memoriaIaCall(e,t={}){return this.hass.callWS({type:`resolvia/memoria_ia/${e}`,...t})}_secHead(e,t,a=null){return c`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${v(e)}</span><h2>${t}</h2></div>${a?c`<p class="panel-lead">${a}</p>`:u}`}_renderFoot(){return c`<p class="foot"><b>Resolv<span class="ia">IA</span></b><br />v${vo} · Listas de tarefas com prazos, pontos e repetição.</p>`}_renderMore(){return c`
      <section class="page">
        ${this._renderPageHead("Mais",null)}
        <div class="panel more-menu" role="navigation" aria-label="Mais">
          <ul>
            ${this._moreRows().map(([e,t,a,s])=>c`<li class=${hd.includes(e)?"na-lateral":""}>
                <button class="more-row" @click=${()=>this._openFromMenu(e)}>
                  <span class="mais-ic" aria-hidden="true">${v(t)}</span>
                  <span class="mb"><b>${a}</b><span>${s}</span></span>
                  ${v("chevron-right","chev")}
                </button>
              </li>`)}
          </ul>
        </div>
        ${this._renderFoot()}
      </section>
    `}_renderMoreScreen(e,t,a){return c`
      <section class="page">
        ${this._renderPageHead(e,t,!0)}
        ${a}
      </section>
    `}_listsStatus(){let e=this._L.filter(t=>t.hidden).length;return{text:this._L.length?`${Y(this._L.length,"lista","listas")}${e?` \xB7 ${Y(e,"oculta","ocultas")}`:""}`:"Nenhuma lista"}}_renderConfig(){let e=this._configTabs(),t=this._configTab(),a=l=>{l!==t&&(this._haptic("light"),this._go(this._configPath(l),!0,history.state&&history.state.rvUp?{rvUp:!0}:null))},s=()=>c`${this._renderRewardsPanel()} ${this._renderRoomsPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this.hass.resolvia&&this._aiOn()?this._renderMemoriaIa():u} ${this.hass.resolvia&&this.hass.resolvia.voiceStatus&&this._aiOn()?this._renderVoicePanel():u} ${this.hass.resolvia&&this._aiOn()?this._renderUsage():u} ${this._renderSensorsPanel()}`,i=this._buscando("config"),r={integracoes:s,dados:()=>this._renderDataPanel(),aparencia:()=>this._renderAppearanceTab(),opcoes:()=>this._renderOptionsTab()},n=i||this._cfgTodas?e.map(([l])=>(r[l]||r.opcoes)()):(r[t]||r.opcoes)();return c`
      <section class="page config-page">
        ${this._renderPageHead("Configura\xE7\xF5es",null,!0)}
        ${this._buscaCampo("config","Procurar",!1,this._dobrarTudo(".panel > .mais-head",!1,1,!0))}${this._buscaNada("config","config-nada")}
        ${i?c`<div class="config-tudo cfg-pares">${n}</div>`:c`<div class="tabs-wrap"><div class="seg compact more-tabs" role="tablist" aria-label="Seções de Configurações" @scroll=${()=>this._markTabs()}>
          ${e.map(([l,d,p])=>c`<button class=${t===l?"on":""} role="tab" aria-selected=${t===l?"true":"false"} @click=${()=>a(l)}>${v(p)}<span>${d}</span></button>`)}
        </div><span class="tabs-fim esq" aria-hidden="true">${v("chevron-left")}</span><span class="tabs-fim dir" aria-hidden="true">${v("chevron-right")}</span></div>
        <div class="cfg-pares" role="tabpanel" aria-label=${e.find(l=>l[0]===t)[1]}>${n}</div>`}
      </section>
    `}_renderListsTab(){let e=(d,p,h)=>c`<label class="switch"><input type="checkbox" switch role="switch" .checked=${d} @change=${h} aria-label=${p} /><span class="track"></span></label>`,t=d=>this._casa("listas",d.name,d.group||""),a=this._L.filter(d=>d.hidden&&t(d)),s=this._L.filter(d=>!d.hidden&&t(d)),i=d=>c`
      <div class="row ${d.hidden?"inact":""}" data-resultado style=${_e(d.color,this._dark)}>
        <button class="tile ${d.icon?"":"sem"}" @click=${()=>this._openCustomize(d)} aria-label="Personalizar ${d.name}">${d.icon?v(d.icon):u}</button>
        <button class="grow" data-abre style="text-align:left" @click=${()=>this._openCustomize(d)}>
          <div class="label">${d.name}</div>
          ${d.group?c`<div class="hint">${d.group}</div>`:u}
        </button>
        <span class="abre-sep" aria-hidden="true"></span>${e(!d.hidden,`Mostrar ${d.name}`,p=>this._saveListPrefs(d.id,{hidden:p.target.checked?null:!0}))}
      </div>
    `,r=this._buscando("listas"),n=(d,p,h)=>c`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${v(d)}</span><h2>${p}</h2><small class="mh-count">${h}</small></div>`,l=this._dobrarTudo(".lists-panel > .mais-head",this._L.length<2);return c`
        ${this._L.length>1?this._buscaCampo("listas","Procurar lista",!s.length&&!a.length,l):l}
        ${s.length||!r?c`<section class="panel lists-panel" id="listas-ativas" data-resultados>
              ${n("list-checks","Ativas",s.length)}
              ${s.length?Xe(s,d=>d.id,i):c`<div class="row"><div class="hint">${this._L.length?"Nenhuma lista ativa.":"Nenhuma lista encontrada."}</div></div>`}
              ${""}
              ${this._L.length?u:this._renderNewList()}
            </section>`:u}
        ${a.length?c`<section class="panel lists-panel inativas ${r?"buscando":""}" id="listas-inativas" data-inicio-fechado data-resultados>${n("eye-off","Inativas",a.length)}${Xe(a,d=>d.id,i)}</section>`:u}

        ${this.hass.user&&this.hass.user.is_admin?c`<div class="panel">
              <button class="row" @click=${()=>this._openInHA("/todo")}>
                <span class="tile" style=${_e(He("grafite"),this._dark)}>${v("external-link")}</span>
                <span class="grow"><div class="label">Abrir as Tarefas do Home Assistant</div></span>
                ${v("chevron-right")}
              </button>
            </div>`:u}

    `}_renderRulesPanels(){if(!this._rulesOk)return u;let e=this._repeatOn(),t=this._rules.length;return c`<div class="panel" id="repeticao">
              ${this._secHead("repeat","Repeti\xE7\xE3o")}
              <div class="row switch-row">
                <div class="grow">
                  <div class="label">${v("repeat","lbl-ic")}Repetir tarefas</div>
                  <div class="hint" style="white-space:normal">Depois de concluído, o item volta sozinho: alguns dias depois, em dias da semana, num dia do mês ou do ano.</div>
                </div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${e} @change=${a=>this._toggleRepeat(a)} aria-label="Repetir tarefas" /><span class="track"></span></label>
              </div>
              ${!e&&!t?u:c`<div class="sub-op"><div class="sub-box rep-list ${e?"":"paused"}" id="repetem">
                    <div class="sub-tit">${v("rotate-ccw","lbl-ic")}<span>Tarefas que se repetem</span>${t?c`<small>${t}</small>`:u}</div>
                    ${t<2?u:this._buscaCampo("repete","Procurar tarefa",t>0&&!this._rules.some(a=>this._casa("repete",a.summary||a.match,(this._list(a.entity_id)||{}).name||"")))}
                    ${!e&&t?c`<p class="panel-lead">Não voltam mais sozinhas. Apague para limpar.</p>
                          <div class="btn-row sec-actions"><button class="btn danger sm" @click=${()=>this._confirmClearRules(!1)}>${v("trash")}Apagar ${Y(t,"repeti\xE7\xE3o","repeti\xE7\xF5es")}</button></div>`:u}
                    ${t?c`<div data-resultados>${this._rules.map(a=>{let s=this._list(a.entity_id);return!s||!this._casa("repete",a.summary||a.match,s.name)?u:c`<div class="row" data-resultado style=${_e(s.color,this._dark)}>
                            <span class="tile">${v("repeat")}</span>
                            <button class="grow" data-abre style="text-align:left" @click=${()=>this._go(`/lista/${s.id}`)}>
                              <div class="label">${a.summary||a.match}</div>
                              <div class="hint">${s.name} · ${Je(a)}${e?a.reopen_at?` \xB7 ${this._voltaDe(a)}`:"":" \xB7 desligada"}</div>
                            </button>
                            <button class="icon-btn" style="color:var(--rv-muted)" aria-label="Parar de repetir" @click=${()=>this._setRule(a.entity_id,{uid:a.uid,summary:a.match||a.summary,days:null})}>${v("x")}</button>
                          </div>`})}</div>`:c`<div class="row"><div class="hint" style="white-space:normal">Nenhum item se repete. Abra um item e escolha em Repete.</div></div>`}
                  </div></div>`}
            </div>`}_toggleRepeat(e){let t=e.target.checked;if(t||!this._rules.length)return this._saveAppPrefs({repeat_on:t});e.target.checked=!0,this._confirmClearRules(!0)}_confirmClearRules(e){let t=this._rules.length;this._openSheet("confirm",{title:e?"Desligar a repeti\xE7\xE3o?":"Apagar as repeti\xE7\xF5es?",text:`${Y(t,"item se repete","itens se repetem")}. ${e?"Ao desligar, o app apaga as repeti\xE7\xF5es":"O app apaga as repeti\xE7\xF5es"}. Os itens continuam nas listas, mas n\xE3o voltam mais sozinhos depois de conclu\xEDdos.`,label:e?"Apagar e desligar":`Apagar ${Y(t,"repeti\xE7\xE3o","repeti\xE7\xF5es")}`,run:async()=>{this._closeSheet();try{await this.hass.callWS({type:"resolvia/recurring/clear"}),e&&await this._saveAppPrefs({repeat_on:!1}),this._haptic("warning"),this._showToast(`${Y(t,"repeti\xE7\xE3o apagada","repeti\xE7\xF5es apagadas")}${e?" \xB7 repeti\xE7\xE3o desligada":""}`)}catch(a){this._showToast(ke("N\xE3o consegui apagar as repeti\xE7\xF5es.",a))}}})}_renderOptionsTab(){let e=(a,s,i)=>c`<label class="switch"><input type="checkbox" switch role="switch" .checked=${a} @change=${i} aria-label=${s} /><span class="track"></span></label>`,t=this._dueOn();return c`
        <div class="panel">
          ${this._secHead("calendar-clock","Prazos")}
          <div class="row">
            <div class="grow"><div class="label">${v("calendar-clock","lbl-ic")}Controlar prazos</div><div class="hint" style="white-space:normal">O que vence fica vermelho e aparece no Agora.</div></div>
            ${e(t,"Controlar prazos",a=>this._saveAppPrefs({due_off:a.target.checked?null:!0}))}
          </div>
          ${t?this._renderDueAlert(e):u}
        </div>
        <div class="panel">
          ${this._secHead("layout-list","Exibi\xE7\xE3o")}
          <div class="row">
            <div class="grow"><div class="label">${v("layers","lbl-ic")}De onde vem</div><div class="hint" style="white-space:normal">Junta as listas que vêm do mesmo lugar, como as da Alexa.</div></div>
            ${e(this._app("group_by_device",!0),"De onde vem",a=>this._saveAppPrefs({group_by_device:a.target.checked}))}
          </div>
          <div class="row">
            <div class="grow"><div class="label">${v("list-checks","lbl-ic")}Mostrar os concluídos</div><div class="hint">Ficam à vista no fim da lista.</div></div>
            ${e(this._app("show_done",!1),"Mostrar os conclu\xEDdos",a=>this._saveAppPrefs({show_done:a.target.checked}))}
          </div>
          <div class="row">
            <div class="grow"><div class="label">${v("notebook-pen","lbl-ic")}Observações</div><div class="hint" style="white-space:normal">Cada item ganha um campo para os detalhes.</div></div>
            ${e(this._notesOn(),"Observa\xE7\xF5es",a=>this._saveAppPrefs({notes_off:a.target.checked?null:!0}))}
          </div>
          <div class="row">
            <div class="grow"><div class="label">${v("user-round","lbl-ic")}De quem é</div><div class="hint" style="white-space:normal">Cada lista pode ser de uma pessoa.</div></div>
            ${e(this._ownersOn(),"De quem \xE9",a=>this._saveAppPrefs({owners_on:!!a.target.checked}))}
          </div>
        </div>
        ${this._renderExternalOption(e)}
        ${this._renderRulesPanels()}
        ${this._renderShortcut()}
    `}_renderShortcut(){let e=this.hass&&this.hass.resolvia&&this.hass.resolvia.atalho;return e?c`<div class="panel shortcut">
      ${this._secHead("smartphone","Atalho no celular","Um \xEDcone na tela inicial do celular que abre o ResolvIA direto.")}
      <ol class="steps">
        <li>No app do Home Assistant: <b>Configurações › Aplicativo complementar › Gerenciar atalhos</b>.</li>
        <li>Em <b>Atalho fixado</b>, escolha o tipo <b>Painel</b> e cole o <b>Caminho</b> abaixo.</li>
      </ol>
      <label class="field">
        <span class="flabel">${v("smartphone","lbl-ic")}Caminho</span>
        <span class="copy-row"
          ><input type="text" id="rv-atalho" readonly .value=${e} @focus=${t=>t.target.select()} /><button
            type="button"
            class="btn outline"
            @click=${()=>this._copyShortcut()}
          >
            ${v("copy")}Copiar
          </button></span
        >
      </label>
    </div>`:u}async _copyShortcut(){let e=this.renderRoot.querySelector("#rv-atalho");try{await navigator.clipboard.writeText(e.value),this._showToast("Caminho copiado")}catch{e.focus(),e.select(),this._showToast("Toque e segure no texto para copiar")}}_renderDueAlert(e){let t=this._app("due_alert",!1)===!0,a=/^\d{2}:\d{2}$/.test(this._app("due_alert_time",""))?this._app("due_alert_time"):"08:00",s=this._alertPeople;t&&s===void 0&&this._loadAlertPeople();let i=(s||[]).find(g=>g.me),r=g=>g.length>1?`${g.slice(0,-1).join(", ")} e ${g.at(-1)}`:g[0],n=this._alertChosen(),l=g=>!n||n.includes(g.id),d=(s||[]).filter(g=>l(g)&&!g.phone).map(g=>g.name),p=this._app("due_alert_days",0)||0,h=this._antesOutro||p&&p!==1&&p!==3,m=s?i?i.phone?"":"Nenhum celular ligado a voc\xEA no Home Assistant.":"Sua conta n\xE3o est\xE1 ligada a uma pessoa no Home Assistant.":"";return c`<div class="row">
        <div class="grow"><div class="label">${v("bell","lbl-ic")}Avisar o que vence hoje</div><div class="hint" style="white-space:normal">Cada pessoa recebe no celular os itens das listas dela e das listas de todos.</div></div>
        ${e(t,"Avisar o que vence hoje",g=>this._saveAppPrefs({due_alert:g.target.checked?!0:null}))}
      </div>
      ${t?c`<div class="sub-op"><div class="sub-box due-alert">
            <div class="alert-when">
              <label class="field">
                <span class="flabel">${v("clock","lbl-ic")}Horário</span>
                <select class="select remind-time" aria-label="Horário do aviso" .value=${Ta(a)} @change=${g=>/^\d{2}:\d{2}$/.test(g.target.value)&&this._saveAppPrefs({due_alert_time:g.target.value})}>
                  ${Hs(a).map(g=>c`<option value=${g} ?selected=${g===a}>${g}</option>`)}
                </select>
              </label>
            </div>
            ${""}
            <div class="field">
              <span class="flabel" id="alerta-antes">${v("calendar-clock","lbl-ic")}Quando avisar</span>
              <div class="due-who" role="radiogroup" aria-labelledby="alerta-antes">
                ${[[0,"No dia","sun"],[1,"Na v\xE9spera","sunrise"],[3,"3 dias antes","calendar-days"]].map(([g,x,_])=>c`<button type="button" class="pick ${!h&&p===g?"on":""}" role="radio" aria-checked=${!h&&p===g?"true":"false"} @click=${()=>this._mudaAntes(g)}>${v(_)}<span>${x}</span></button>`)}
                <button type="button" class="pick ${h?"on":""}" role="radio" aria-checked=${h?"true":"false"} @click=${()=>this._mudaAntes(p||7,!0)}>${v("pencil")}<span>Outro</span></button>
              </div>
              ${h?c`<div class="time-row">
                    <input type="text" inputmode="numeric" maxlength="2" class="num" aria-label="Quantos dias antes" .value=${Ta(String(p))} @input=${at} @change=${g=>this._mudaAntes(Math.max(1,Math.min(30,parseInt(g.target.value,10)||p)),!0)} />
                    <span class="tl">${p===1?"dia":"dias"} antes</span>
                  </div>`:u}
              ${p?c`<div class="field-hint">${v("info")}<span>Um aviso só, com o que vence hoje e o que vence ${p===1?"amanh\xE3":`em ${p} dias`}.</span></div>`:u}
            </div>
            <div class="field">
              <span class="flabel">${v("users","lbl-ic")}Quem recebe</span>
              ${s===null?c`<p class="field-hint">Não consegui ver as pessoas da casa.</p><button type="button" class="btn outline" @click=${()=>{this._alertPeople=void 0}}>${v("rotate-ccw")}Tentar de novo</button>`:s===void 0?c`<p class="field-hint">Procurando as pessoas da casa…</p>`:s.length?c`<div class="due-who" role="group" aria-label="Quem recebe">${s.map(g=>c`<button type="button" class="dw ${l(g)?"on":""} ${g.phone?"":"off"} ${this._pessoaCor(g.name)?"cor":""}" style=${this._pessoaCor(g.name)} aria-pressed=${l(g)?"true":"false"} @click=${()=>this._toggleAlertPerson(g)}>${v("user-round")}<b>${g.name}</b>${g.phone?u:c`<span>sem celular</span>`}</button>`)}</div>
                    ${d.length?c`<p class="field-hint">${v("info")}<span>Sem celular para ${r(d)}: ligue o celular à pessoa no Home Assistant.</span></p>`:u}`:c`<p class="field-hint">${v("info")}<span>Nenhuma pessoa da casa no Home Assistant.</span></p>`}
            </div>
            <button class="btn outline remind-test" ?disabled=${!i||!i.phone} @click=${()=>this._testDueAlert()}>${v("send")}Testar no meu celular</button>
            ${""}${m?c`<p class="field-hint test-why">${v("info")}<span>${m}</span></p>`:u}
          </div></div>`:u}`}_mudaAntes(e,t=!1){this._haptic("light"),this._antesOutro=t,this.requestUpdate(),e!==(this._app("due_alert_days",0)||0)&&this._saveAppPrefs({due_alert_days:e||null})}_alertChosen(){let e=this._app("due_alert_people",null);return Array.isArray(e)?e:null}_toggleAlertPerson(e){let t=(this._alertPeople||[]).map(i=>i.id).filter(Boolean),a=this._alertChosen()||t,s=a.includes(e.id)?a.filter(i=>i!==e.id):[...a,e.id];this._haptic("light"),this._saveAppPrefs({due_alert_people:t.every(i=>s.includes(i))?null:s})}async _loadAlertPeople(){if(this._alertPeopleLoading)return this._alertPeople;this._alertPeopleLoading=!0;try{this._alertPeople=this._prefsRemote?await this.hass.callWS({type:"resolvia/due_alert/people"}):[]}catch{this._alertPeople=null}return this._alertPeopleLoading=!1,this.requestUpdate(),this._alertPeople}async _testDueAlert(){try{let e=await this.hass.callWS({type:"resolvia/due_alert/test"});this._showToast(e&&(e.today||e.soon)?"Aviso enviado para o seu celular. Toque no aviso para abrir o Agora.":"Aviso enviado para o seu celular (nada vence hoje).")}catch(e){this._showToast(ke("N\xE3o consegui enviar o aviso.",e))}}_renderAppearanceTab(){let e=this._accentDaily(),t=e?this._accent().id:(He(this._app("accent","vermelho"))||Ke[0]).id;return c`
        <div class="panel">
          ${this._secHead("contrast","Tema","Cada aparelho guarda a sua escolha.")}
          ${Dr({theme:this._theme,onTheme:a=>this._setTheme(a),icon:v})}
        </div>
        <div class="panel">
          ${this._secHead("palette","Cor do app","Vale para todos os aparelhos.")}
          <div class="row switch-row daily-row">
            <div class="grow"><div class="label">${v("calendar","lbl-ic")}Cor do dia</div><div class="hint">Muda a cor do app todo dia.</div></div>
            <label class="switch"><input type="checkbox" switch role="switch" .checked=${e} @change=${a=>this._saveAppPrefs({accent_daily:a.target.checked?null:!1})} aria-label="Cor do dia" /><span class="track"></span></label>
          </div>
          ${Xa({palette:Ke,value:t,onPick:a=>this._saveAppPrefs({accent:a==="vermelho"?null:a,accent_daily:!1})})}
        </div>
    `}_renderSensorsPanel(){if(!this.hass.resolvia)return u;let e=this._app("sensors_on",!1)===!0;return c`<div class="panel" id="sensores">
      ${this._secHead("activity","Sensores no Home Assistant")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${v("activity","lbl-ic")}Criar sensores</div><div class="hint" style="white-space:normal">O que o ResolvIA acompanha aparece no Home Assistant, para usar em painéis e automações.</div></div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${e} @change=${t=>this._saveAppPrefs({sensors_on:t.target.checked?!0:null})} aria-label="Criar sensores" /><span class="track"></span></label>
      </div>
      ${e?c`<div class="sub-op"><div class="sub-box sensor-list">
            ${[["sensor.resolvia_atrasados","itens atrasados"],["sensor.resolvia_vence_hoje","o que vence hoje"],["sensor.resolvia_paradas","itens parados h\xE1 mais de 30 dias"],["binary_sensor.resolvia_compras","ligado com algo para comprar"],...this._aiOn()?[["sensor.resolvia_ia_hoje","pedidos \xE0 IA hoje"]]:[]].map(([t,a])=>c`<div class="sensor-row"><code>${t}</code><span>${a}</span></div>`)}
          </div></div>`:u}
    </div>`}_renderAiPanel(){if(!this.hass.resolvia)return u;let e=this._aiOn(),t=c`<div class="row switch-row">
        <div class="grow"><div class="label">${v("sparkles","lbl-ic")}Usar IA</div><div class="hint" style="white-space:normal">A IA lê fotos e mensagens, escolhe o Comece por aqui e conversa com você.</div></div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${e} @change=${p=>this._saveAppPrefs({ai_off:p.target.checked?null:!0})} aria-label="Usar IA" /><span class="track"></span></label>
      </div>`;if(!e)return c`<div class="panel" id="leitura-ia">
        ${this._secHead("sparkles","IA","Usa a IA do Home Assistant ou o Claude e o Gemini pelo CorrerIA.")}
        ${t}
      </div>`;let a=this._aiInfo(),s=a.entities||[],i=this._app("ai_entity",""),r=this._app("ai_photos",""),n=this._aiChecking?"off":a.ready&&a.images?"ok":a.ready?"warn":"bad",l=this._aiChecking?"Verificando\u2026":a.ready&&a.images?"Pronta para ler fotos":a.ready?"S\xF3 l\xEA mensagens":a.sem_ia?"N\xE3o configurada":"A IA n\xE3o est\xE1 pronta",d="";return a.ready&&a.using&&(d=`Usando ${a.using.name}${i?"":", a IA padr\xE3o do Home Assistant"}.`,a.photos&&(d+=` Para fotos, ${a.photos.name}.`)),a.sem_ia?d=`Nenhuma IA no Home Assistant. ${s.length?"Escolha uma na lista abaixo.":"Siga os passos abaixo."}`:a.reason&&(d=`${d} ${a.reason}`.trim()),c`<div class="panel" id="leitura-ia">
      ${this._secHead("sparkles","IA","Usa a IA do Home Assistant ou o Claude e o Gemini pelo CorrerIA.")}
      ${t}
      <div class="sub-op"><div class="sub-box">
      <div class="ai-state ${n}"><span class="dot"></span><div><b>${l}</b>${d?c`<span>${d}</span>`:u}</div></div>
      ${s.length||i||r?c`<label class="field">
              <span class="flabel">${v("message-circle","lbl-ic")}Para conversar</span>
              <select class="select" aria-label="IA para conversar" @change=${p=>this._chooseAi(p.target.value)}>
                <option value="" ?selected=${!i}>Padrão do Home Assistant</option>
                ${s.map(p=>c`<option value=${p.id} ?selected=${p.id===i}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${""}
                ${i&&!s.some(p=>p.id===i)?c`<option value=${i} selected>${Ga(i)}</option>`:u}
              </select>
            </label>
            <label class="field">
              <span class="flabel">${v("scan-text","lbl-ic")}Para ler fotos e PDFs</span>
              <select class="select" aria-label="IA para ler fotos e PDFs" @change=${p=>this._chooseAi(p.target.value,"ai_photos")}>
                <option value="" ?selected=${!r}>Igual à de conversar</option>
                ${s.filter(p=>p.images||p.id===r).map(p=>c`<option value=${p.id} ?selected=${p.id===r}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${r&&!s.some(p=>p.id===r)?c`<option value=${r} selected>${Ga(r)}</option>`:u}
              </select>
            </label>`:u}
      ${""}
      ${!a.sem_ia&&!(a.ready&&!a.images)?u:c`<div class="steps-box">
            <b>Como configurar</b>
            <ol class="steps">
              <li>No Home Assistant, abra Configurações › Dispositivos e serviços › Adicionar integração.</li>
              <li>Escolha a IA: Anthropic para o Claude, OpenAI, Google Gemini ou Ollama, que roda em casa e é de graça. Cole a chave quando o Home Assistant pedir.</li>
              <li>Na integração, adicione uma tarefa de IA. Para ler fotos, escolha um modelo que entenda imagens.</li>
              <li>Volte aqui e escolha essa IA na lista.</li>
            </ol>
          </div>`}
      </div></div>
      ${""}
      <div class="ai-actions"><button class="btn outline" ?disabled=${this._aiChecking} @click=${()=>this._refreshAi()}>${v("rotate-ccw")}Verificar de novo</button></div>
    </div>`}_renderJanelaVazia(){if(this._janela.fase!=="vazia")return u;let e=this._janela.tipo==="lista",t=!!this._janela.editar,a=t?"Editar item":e?"Nova lista":"Novo item",s=t?"Esse item n\xE3o est\xE1 mais aberto nessa lista.":e?"S\xF3 quem administra o Home Assistant cria listas.":"Nenhuma lista aceita itens novos.";return c`<div class="janela-vazia">
      <div class="sheet-head"><h3 class="display">${v(t?"pencil":e?"list-plus":"plus","sh-ic")}${a}</h3></div>
      <p class="sheet-note with-icon">${v("circle-alert")}<span>${s}</span></p>
      <div class="sheet-actions"><button class="btn outline" @click=${()=>this._janelaOrdem()}>${v("x")}Fechar</button></div>
    </div>`}_passoFalar(){let e=this._form||{};return this._sheet==="import"&&(e.step==="voice"||e.step==="loading"&&e.prevStep==="voice")}_renderSheet(){if(!this._sheet)return u;let e=u;this._sheet==="item"?e=this._renderItemSheet():this._sheet==="customize"?e=this._renderCustomize():this._sheet==="confirm"?e=this._renderConfirm():this._sheet==="backups"?e=this._renderBackups():this._sheet==="import"?e=this._renderImportSheet():this._sheet==="versions"?e=this._renderVersions():this._sheet==="who"?e=this._renderWhoSheet():this._sheet==="move"?e=this._renderMoveSheet():this._sheet==="adiar"?e=this._renderAdiarSheet():this._sheet==="apagados"?e=this._renderApagados():this._sheet==="bulk"?e=this._renderBulkSheet():this._sheet==="chat"?e=this._renderChatSheet():this._sheet==="cards"?e=this._renderCardsSheet():this._sheet==="graficos"?e=this._renderChartsSheet():this._sheet==="lista"?e=this._renderNovaLista():this._sheet==="crono"&&(e=this._renderCrono());let t=this._sheet==="crono"?`sheet-cr ${this._cq&&this._cq.pronto?"pronto":""}`:"",a=this._passoFalar();return c`
      <div class="scrim ${this._sheet==="chat"?"chat-scrim":""}" @click=${()=>this._fechar()}></div>
      <div class="sheet ${nd.has(this._sheet)&&!a?"larga":""} ${a?"falar":""} ${this._sheet==="chat"?"sheet-chat":""} ${t}" tabindex="-1" role="dialog" aria-modal="true" style=${this._cronoAltura()} @keydown=${s=>s.key==="Escape"&&this._fechar()}>
        ${e}
      </div>
      ${this._renderSair()}
    `}_guardaSalvar(e){return{item:"_saveItem",customize:"_saveCustomize",bulk:"_applyBulk",lista:"_saveNovaLista"}[e]||""}_renderNovaLista(){let e=this._form;return c`
      <div class="sheet-head">
        <h3 class="display">${v("list-plus","sh-ic")}Nova lista</h3>
        <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${v("x")}</button>
      </div>
      <label class="field">
        <span class="flabel">${v("pencil","lbl-ic")}Nome</span>
        <textarea rows="1" data-obrigatorio="name" aria-required="true" aria-invalid=${this._falta==="name"?"true":"false"} aria-describedby="falta-name" .value=${e.name} @input=${t=>(this._falta="",this._setForm({name:t.target.value}))} @keydown=${t=>t.key==="Enter"&&!t.shiftKey&&!t.isComposing&&t.keyCode!==229&&(t.preventDefault(),this._saveNovaLista())} placeholder="Nome da lista"></textarea>
        ${this._oQueFalta("name","Escreva o nome da lista.")}
      </label>
      <div class="field">
        <span class="flabel">${v("palette","lbl-ic")}Cor</span>
        ${Xa({palette:Ke,value:e.color,rotulo:"Cor",onPick:t=>this._setForm({color:t})})}
      </div>
      ${this._avisoSalvar(e)}
      <div class="sheet-actions">
        <button class="btn outline outro" ?disabled=${!!e.busy} @click=${()=>this._saveNovaLista(!0)}>${this._icSalva(e,"outro","plus")}Adicionar e abrir outro</button>
        <button class="btn primary" ?disabled=${!!e.busy} @click=${()=>this._saveNovaLista()}>${this._icSalva(e,"salvar","plus")}Adicionar</button>
      </div>
    `}_renderMirroredSheet(e){let t=this._form,a=t.mirrored,s=this._pointsOf(e.id,t.summary,t.key),i=Pe(t.due),r=K(e.features,U.DELETE);return c`
      <div class="sheet-head">
        <h3 class="display">${v(a.tipo==="rotina"?"house":"wrench","sh-ic")}${a.tipo==="rotina"?"Rotina da casa":"Manuten\xE7\xE3o"}</h3>
        <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${v("x")}</button>
      </div>
      <div class="ro-item">
        <b>${t.summary}</b>
        <div class="ro-tags">
          ${i?c`<span class="tag ${e.noDue?"info":i.tone}">${v("calendar")}${i.text}</span>`:u}
          ${s?c`<span class="tag pts">${v("trophy")}+${s}</span>`:u}
          <span class="tag">${e.name}</span>
        </div>
        ${t.description?c`<p>${t.description}</p>`:u}
      </div>
      <p class="sheet-note with-icon">${v("calendar-clock")}<span>Vem do CronologIA: concluir aqui marca como feito lá${s?` (${s} pontos)`:""}. Para editar, use o CronologIA.</span></p>
      <div class="sheet-actions">
        ${r?c`<button class="btn danger" @click=${()=>this._deleteItem()} aria-label="Apagar">${v("trash")}</button>`:u}
        <button class="btn primary" @click=${()=>this._closeSheet()}>${v("check")}Fechar</button>
      </div>
    `}_toggleCal(){let e=this._form;e&&(this._setForm({cal:e.cal?null:gn(e.date),calMonths:!1}),this._form.cal&&this.updateComplete.then(()=>{let t=this.renderRoot.querySelector(".sheet .cal");t&&t.scrollIntoView({block:"nearest",behavior:"smooth"})}))}_renderCal(e,t){let a=this._form;return vn({icon:v,month:a.cal,value:e,today:Ye(new Date),onPick:t,onMonth:s=>this._setForm({cal:s}),months:!!a.calMonths,onMonths:s=>this._setForm({calMonths:s})})}_timeBox(e,t){return c`<select id=${e} class="time-box" tabindex="-1" aria-label="Horário" @focus=${a=>{let s=a.target.parentNode.querySelector(".time-other");s&&s.focus({preventScroll:!0})}} @change=${a=>this._setForm({time:a.target.value||null})}>
      <option value="" hidden></option>
      ${Hs(t).map(a=>c`<option value=${a}>${a}</option>`)}
    </select>`}_pickTime(e){let t=this.renderRoot.querySelector(e),a=window.__selectSheet;!t||!a||!a.open||(t.value=this._form&&this._form.time||"",a.open(t),!t.value&&requestAnimationFrame(()=>requestAnimationFrame(()=>{let s=[...document.querySelectorAll(".ss-wrap .ss-opt")].find(i=>i.textContent.trim()===et);s&&s.scrollIntoView({block:"center"})})))}_renderItemSheet(){let e=this._form,t=this._list(e.listId)||(this._srcVista&&this._srcVista.id===e.listId?this._srcVista:null),a=this._list(e.target)||t;if(!t||!a)return u;if(this._srcVista=t,e.mirrored&&e.mode==="edit")return this._renderMirroredSheet(t);let s=e.mode==="add"||!!e.sumiu,i=a.features,r=K(i,U.DESCRIPTION),n=this._dueOn()&&(K(i,U.DUE_DATE)||K(i,U.DUE_DATETIME)),l=K(i,U.DUE_DATETIME),d=!s&&K(t.features,U.DELETE),p=Ba(),h=p.some(E=>E.date===e.date),m=s?this._L.filter(E=>K(E.features,U.CREATE)&&!E.unavailable&&(!E.hidden||E.id===e.target)):K(t.features,U.DELETE)?this._L.filter(E=>E.id===t.id||K(E.features,U.CREATE)&&!E.unavailable&&!E.hidden):[],g=(E=>E&&["ano","meses"].includes(E.tipo)&&{tipo:E.tipo,diz:Je(E).replace(/^./,O=>O.toUpperCase())})(this._repSpec(e)),x=e.mode==="add"&&this._canImport()?this._renderImportTiles({text:()=>this._openImport(e.target,"text",!0),photos:()=>this._pickFiles("photos"),scan:()=>this._openCamera()}):u,_=this._renderPhotosField(e),w=this._renderWhere(e),f=this._rulesOk&&this._repeatOn()&&!e.mirrored&&(K(i,U.UPDATE)||K(i,U.CREATE))?c`<div class="field">
          <span class="flabel">${v("repeat","lbl-ic")}Repete</span>
          <div class="chip-row grid rep-modos">
            ${ld.map(E=>c`<button class="pick ${(e.rmodo||"nao")===E.id?"on":""}" data-valor=${g&&g.tipo===E.id?g.diz:u} @click=${()=>this._setRepModo(E.id,i)}>${v(E.ic)}<span>${E.label}</span></button>`)}
          </div>
          ${e.rmodo==="depois"?c`<div class="chip-row grid rep-sub">
                  ${yn.map(E=>c`<button class="pick ${e.repeat===E.days&&!e.repeatCustom?"on":""}" @click=${()=>this._setForm({repeat:E.days,repeatCustom:!1})}>${v("repeat")}<span>${E.label}</span></button>`)}
                  <button class="pick ${e.repeatCustom?"on":""}" @click=${()=>this._setForm({repeatCustom:!0,repeat:e.repeat||4})}>${v("pencil")}<span>Outro</span></button>
                </div>
                ${e.repeatCustom?c`<div class="time-row">
                      <span class="tl">A cada</span>
                      <input type="text" inputmode="numeric" maxlength="3" class="num" .value=${String(e.repeat||"")} @input=${E=>this._setForm({repeat:Math.max(0,Math.min(365,parseInt(at(E),10)||0))})} />
                      <span class="tl">dias</span>
                    </div>`:u}`:u}
          ${e.rmodo==="semana"?c`<div class="wdp-row" role="group" aria-label="Dias da semana">
                  ${[0,1,2,3,4,5,6].map(E=>{let O=(e.rdias||[]).includes(E);return c`<button type="button" class="wdp ${O?"on":""}" aria-pressed=${O?"true":"false"} aria-label=${Ua[E]} @click=${()=>this._toggleRepDia(E,i)}>${cd[E]}</button>`})}
                </div>`:u}
          ${e.rmodo==="mes"?c`<div class="time-row">
                  <span class="tl">Todo dia</span>
                  <input type="text" inputmode="numeric" maxlength="2" class="num" aria-label="Dia do mês" .value=${String(e.rdia||"")} @input=${E=>this._setRepDia(parseInt(at(E),10),i)} />
                </div>
                ${e.rdia>28?c`<div class="field-hint">${v("info")}<span>Num mês mais curto, no último dia.</span></div>`:u}`:u}
          ${""}
          ${e.rmodo==="ano"?c`<div class="time-row">
                  <span class="tl">Todo dia</span>
                  <input type="text" inputmode="numeric" maxlength="2" class="num" aria-label="Dia" .value=${String(e.rdia||"")} @input=${E=>this._setRepData({rdia:parseInt(at(E),10)},i)} />
                  <span class="tl">de</span>
                  <select class="select rep-mes" aria-label="Mês" .value=${Ta(String(e.rmes))} @change=${E=>this._setRepData({rmes:Number(E.target.value)},i)}>
                    ${Ks.map((E,O)=>c`<option value=${O+1} ?selected=${e.rmes===O+1}>${E}</option>`)}
                  </select>
                </div>
                ${e.rdia===29&&e.rmes===2?c`<div class="field-hint">${v("info")}<span>Nos anos sem 29 de fevereiro, no dia 28.</span></div>`:u}`:u}
          ${e.rmodo==="meses"?c`<div class="time-row">
                  <span class="tl">A cada</span>
                  <input type="text" inputmode="numeric" maxlength="3" class="num" aria-label="De quantos em quantos meses" .value=${String(e.rcada||"")} @input=${E=>this._setRepData({rcada:parseInt(at(E),10)},i)} />
                  <span class="tl">${e.rcada===1?"m\xEAs":"meses"}, no dia</span>
                  <input type="text" inputmode="numeric" maxlength="2" class="num" aria-label="Dia do mês" .value=${String(e.rdia||"")} @input=${E=>this._setRepData({rdia:parseInt(at(E),10)},i)} />
                </div>
                ${e.rdia>28?c`<div class="field-hint">${v("info")}<span>Num mês mais curto, no último dia.</span></div>`:u}`:u}
          ${e.rmodo&&e.rmodo!=="nao"?c`<div class="row switch-row rep-uteis">
                <div class="grow"><div class="label">Somente dias úteis</div><div class="hint" style="white-space:normal">No fim de semana ou feriado, volta no dia útil seguinte.</div></div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!e.ruteis} @change=${E=>this._setRepUteis(E.target.checked,i)} aria-label="Somente dias úteis" /><span class="track"></span></label>
              </div>`:u}
        </div>`:u,S=n?c`<div class="field" data-vazio="Sem prazo">
          <span class="flabel">${v("calendar","lbl-ic")}Prazo</span>
          <div class="chip-row grid">
            ${p.map(E=>c`<button class="pick ${e.date===E.date?"on":""}" @click=${()=>this._setForm({date:e.date===E.date?null:E.date,cal:null})}>${v(_o(E.label))}<span>${E.label}</span></button>`)}
            <button class="pick ${e.date&&!h?"on":""}" aria-expanded=${e.cal?"true":"false"} @click=${()=>this._toggleCal()}>
              ${v("calendar")}<span>${e.date&&!h?ja(e.date):"Outra data"}</span>
            </button>
            ${e.date?c`<button class="pick ghost" @click=${()=>this._setForm({date:null,time:null,cal:null})}>${v("x")}<span>Sem prazo</span></button>`:u}
          </div>
          ${e.cal?this._renderCal(e.date,E=>this._setForm({date:E,cal:null})):u}
        </div>`:u,q=n&&l&&e.date?c`<div class="field">
          <span class="flabel">${v("clock","lbl-ic")}Horário</span>
          <div class="chip-row grid">
            <button class="pick ${e.time?"":"on"}" @click=${()=>this._setForm({time:null})}>${v("sun")}<span>Dia todo</span></button>
            <button class="pick ${e.time===et?"on":""}" @click=${()=>this._setForm({time:et})}>${v("clock")}<span>${et}</span></button>
            <button class="pick time-other ${e.time&&e.time!==et?"on":""}" @click=${()=>this._pickTime("#rv-time")}>
              ${v("clock-fading")}<span>${e.time&&e.time!==et?e.time:"Outro hor\xE1rio"}</span>
            </button>
          </div>
          ${this._timeBox("rv-time",e.time)}
        </div>`:u,$=[this._renderRoomField(e,!1),this._renderEquipField(e),this._renderExternalField(e,a.appDue?i&~(U.DUE_DATE|U.DUE_DATETIME):i),this._renderPointsField(e)],R=r&&(this._notesOn()||e.hadNotes)?c`<div class="field notes-field">
          <span class="flabel">${v("notebook-pen","lbl-ic")}Observações</span>
          <textarea rows="3" data-fold aria-label="Observações" .value=${e.description} @input=${E=>this._setForm({description:E.target.value})} placeholder="Detalhes, links…"></textarea>
        </div>`:u,T=m.length>1?c`<div class="field">
          <span class="flabel">${v("list-todo","lbl-ic")}Lista</span>
          <div class="chip-row grid">
            ${m.map(E=>c`<button class="pick list ${e.target===E.id?"on":""}" style=${_e(E.color,this._dark)} @click=${()=>this._setForm({target:E.id})}><span class="dot"></span><span>${E.name}</span></button>`)}
          </div>
        </div>`:u;return c`
      <div class="sheet-head">
        <h3 class="display">${v(e.mode==="add"?"plus":"pencil","sh-ic")}${e.mode==="add"?"Novo item":"Editar item"}</h3>
        <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${v("x")}</button>
      </div>
      <label class="field">
        <span class="flabel">${v("pencil","lbl-ic")}Item</span>
        <textarea rows="2" data-obrigatorio="summary" aria-required="true" aria-invalid=${this._falta==="summary"?"true":"false"} aria-describedby="falta-summary" .value=${e.summary} @input=${E=>(this._falta="",this._setForm({summary:E.target.value}))} @keydown=${E=>E.key==="Enter"&&!E.shiftKey&&!E.isComposing&&E.keyCode!==229&&(E.preventDefault(),this._saveItem())} placeholder="O que precisa ser resolvido?"></textarea>
        ${this._oQueFalta("summary","Escreva o nome do item.")}
      </label>
      ${e.mode==="add"?c`${T}${S}${q}${this._renderDetalhes(e,[x,_,w,f,...$,R])}`:c`${_}${w}${f}${S}${q}${$}${R}${T}`}
      ${this._avisoSalvar(e)}
      <div class="sheet-actions">
        ${d?c`<button class="btn danger" ?disabled=${!!e.busy} @click=${()=>this._deleteItem()} aria-label="Apagar">${v("trash")}</button>`:u}
        ${e.mode==="add"?c`<button class="btn outline outro" ?disabled=${!!e.busy} @click=${()=>this._saveItem(!0)}>${this._icSalva(e,"outro","plus")}Adicionar e abrir outro</button>`:u}
        <button class="btn primary" ?disabled=${!!e.busy} @click=${()=>this._saveItem()}>${this._icSalva(e,"salvar",s?"plus":e.target!==e.listId?"arrow-right-left":"check")}${e.sumiu?"Adicionar de novo":s?"Adicionar":e.target!==e.listId?"Mover":"Salvar"}</button>
      </div>
    `}_renderDetalhes(e,t){if(t.every(i=>i===u))return u;let a=fe.get(Cn,!1)===!0,s=a?"":this._detalhesDiz(e);return c`<button type="button" class="filters-label agrupar-l det-linha" tabindex="-1" aria-expanded=${a?"true":"false"} @click=${i=>this._alternaDetalhes(i.currentTarget)}>${v("sliders-horizontal","lbl-ic")}Mais detalhes${s?c`<span class="filters-val">· ${s}</span>`:u}</button>
      <div class="det-campos" ?hidden=${!a}>${t}</div>`}_alternaDetalhes(e){let t=e.getAttribute("aria-expanded")!=="true";this._haptic("light"),fe.set(Cn,t),e.setAttribute("aria-expanded",t?"true":"false"),e.nextElementSibling.hidden=!t,this.requestUpdate()}_detalhesDiz(e){let t=this._rulesOk&&this._repeatOn()&&this._repSpec(e),a=[(e.photos||[]).length&&Y(e.photos.length,"anexo","anexos"),t&&`repete ${Je(t)}`,...this._roomsOn()?this._formRooms(e).map(s=>this._roomName(s)):[],...this._equipsOn()?(e.equips||[]).map(s=>(this._equipOf(s)||{}).nome):[],this._extOn()&&e.ext&&(e.ext===!0?"Servi\xE7o externo":e.ext),e.points&&Y(e.points,"ponto","pontos"),(e.description||"").trim()&&"observa\xE7\xF5es"].filter(Boolean).join(", ");return a.charAt(0).toUpperCase()+a.slice(1)}_renderImportTiles(e,{label:t=!0}={}){let a=this._aiInfo(),s=(i,r,n,l=!1,d="")=>c`<button type="button" class="pick ${d?"no-cam":""}" ?disabled=${l} @click=${e[i]}>${v(r)}<span>${n}${d?c`<small>${d}</small>`:u}</span></button>`;return c`<div class="field imp-field">
        ${t?c`<span class="flabel">${v("sparkles","lbl-ic")}Fotos e mensagens</span>`:u}
        <div class="chip-row grid imp-acts">
          ${s("text","clipboard-paste","Colar mensagem")}
          ${s("photos","images","Escolher fotos ou PDF",!a.images)}
          ${s("scan","scan-text","Digitalizar com\xA0IA",!a.images,this._camOk()?"":"Precisa de endere\xE7o seguro")}
        </div>
      </div>
      ${a.ready?u:c`<div class="ai-box">${v("scan-text")}<span>Cada linha ou vírgula vira um item.${t?" Para ler fotos, configure a IA em Mais \u203A Configura\xE7\xF5es \u203A Integra\xE7\xF5es.":""}</span></div>`}`}_renderImportSheet(){let e=this._form,t=this._aiInfo(),a=(n,l)=>c`<div class="sheet-head">
      ${l?c`<button class="icon-btn back" @click=${l} aria-label="Voltar">${v("chevron-left")}</button>`:u}
      <h3 class="display">${v({Falar:"mic","Lendo\u2026":"scan-text","Revisar itens":"list-checks"}[n]||"list-plus","sh-ic")}${n}</h3>
      <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${v("x")}</button>
    </div>`,s=()=>{if(this._importToken=0,this._parentSheet)return this._fechar();if(this._passo&&history.state&&history.state.rvStep)return history.go(history.state.rvOver?-2:-1);this._setForm({step:"pick",error:null,note:null})},i=e.error?c`<div class="imp-error">${v("circle-alert")}<span>${e.error}</span></div>`:u,r=e.images&&e.images.length?c`<div class="thumbs">${e.images.map(n=>n.pdf?c`<span class="thumb-pdf" title=${n.nome||"PDF"}>${v("file-text")}</span>`:c`<img src=${n.url} alt="" width="72" height="72" decoding="async" />`)}</div>`:u;if(e.step==="voice")return this._renderVoiceStep(a);if(e.step==="text")return c`
        ${a(e.heard?"O que voc\xEA disse":"Colar mensagem",s)}
        <label class="field">
          <span class="flabel">${v("message-square-text","lbl-ic")}Mensagem</span>
          <textarea rows="7" .value=${e.text} placeholder="Cole aqui a mensagem do WhatsApp, e-mail ou anotação…" @input=${n=>this._setForm({text:n.target.value,error:null})}></textarea>
        </label>
        ${t.ready?u:c`<p class="sheet-note">Sem IA configurada: separo por linhas, vírgulas e “e”.</p>`}
        ${i}
        <div class="sheet-actions">
          ${this._clipOk()?c`<button class="btn outline" @click=${()=>this._pasteClipboard()}>${v("clipboard-paste")}Colar</button>`:u}
          <button class="btn primary" ?disabled=${!(e.text||"").trim()} @click=${()=>this._readText()}>${v(t.ready?"sparkles":"list-checks")}Separar itens</button>
        </div>
      `;if(e.step==="loading")return c`
        ${a("Lendo\u2026")}
        ${r}
        <div class="imp-loading">
          <span class="spin">${v("loader-circle")}</span>
          <span>${e.loadingText||"Lendo\u2026"}</span>
        </div>
        <div class="sheet-actions"><button class="btn outline" @click=${()=>e.prevStep==="review"?(this._importToken=0,this._setForm({step:"review"})):s()}>${v("x")}Cancelar</button></div>
      `;if(e.step==="review"){let n=this._list(e.target),l=e.items.filter(m=>m.on&&m.text.trim()).length,d=this._importTargets(),p=d.length>1,h=new Set(e.items.filter(m=>m.on&&m.text.trim()).map(m=>this._importListOf(m)));return c`
        ${a("Revisar itens",s)}
        ${r}
        ${e.heard?c`<p class="heard">${v("mic")}<span>“${e.heard}”</span></p>`:u}
        <p class="sheet-note top">${Y(e.items.length,"item encontrado","itens encontrados")}.</p>
        ${e.note?c`<div class="imp-error soft">${v("sparkles")}<span>${e.note}</span></div>`:u}
        <div class="imp-list">
          ${e.items.map((m,g)=>{let x=this._list(this._importListOf(m));return c`<div class="imp-row ${m.on?"":"off"} ${p||this._roomsOn()||this._equipsOn()?"has-dest":""}">
              <button class="check ${m.on?"on":""}" role="checkbox" aria-checked=${m.on?"true":"false"} aria-label="Incluir" @click=${()=>this._setImportItem(g,{on:!m.on})}>${v("check")}</button>
              <textarea class="imp-text" rows="1" data-size="off" .value=${m.text} placeholder="Novo item" aria-label="Item" @keydown=${_=>_.key==="Enter"&&!_.shiftKey&&!_.isComposing&&_.keyCode!==229&&_.preventDefault()} @input=${_=>this._setImportItem(g,{text:_.target.value})}></textarea>
              <button class="icon-btn mini" aria-label="Tirar item" @click=${()=>this._setForm({items:e.items.filter((_,w)=>w!==g)})}>${v("x")}</button>
              ${p||this._roomsOn()||this._equipsOn()?c`<div class="imp-chips">
              ${p&&x?c`<label class="imp-dest" style=${_e(x.color,this._dark)}>
                    <span class="dot"></span><span class="dname">${x.name}</span>${v("chevron-down")}
                    <select aria-label="Lista de ${m.text}" @change=${_=>this._setImportItem(g,{list:_.target.value})}>
                      ${d.map(_=>c`<option value=${_.id} ?selected=${_.id===x.id}>${_.name}</option>`)}
                    </select>
                  </label>`:u}
              ${this._roomsOn()?c`<label class="imp-dest imp-room ${m.room?"":"none"}" style=${this._comodoCor(m.room)}>
                    ${v(this._comodoIc(m.room))}<span class="dname">${m.room==="*"?"Todos os c\xF4modos":m.room?this._roomName(m.room)||"":"C\xF4modo"}</span>${v("chevron-down")}
                    <select aria-label="Cômodo de ${m.text}" @change=${_=>this._setImportItem(g,{room:_.target.value||null})}>
                      <option value="" ?selected=${!m.room}>Nenhum</option>
                      ${this._houseRooms().length>1?c`<option value="*" ?selected=${m.room==="*"}>Todos os cômodos</option>`:u}
                      ${this._houseRooms().map(_=>c`<option value=${_.id} ?selected=${_.id===m.room}>${_.nome}</option>`)}
                    </select>
                  </label>`:u}
              ${this._equipsOn()?c`<button type="button" class="imp-dest imp-room imp-equip ${m.equip?"":"none"} ${e.eqFor===g?"open":""}" aria-expanded=${e.eqFor===g?"true":"false"} aria-label="Equipamento de ${m.text}" @click=${()=>this._setForm({eqFor:e.eqFor===g?null:g,eqQ:"",eqMore:!1})}>
                    ${v("package")}<span class="dname">${m.equip?(this._equipOf(m.equip)||{}).nome||"":"Equipamento"}</span>${v("chevron-down")}
                  </button>`:u}
                  </div>`:u}
              ${e.eqFor===g&&this._equipsOn()?c`<div class="imp-eq">${ca({lit:{html:c,nothing:u},icon:v,items:this._equipItems(),room:this._roomsOn()&&m.room!=="*"?m.room:null,roomName:this._roomsOn()&&m.room&&m.room!=="*"&&this._roomName(m.room)||"",value:null,query:e.eqQ||"",more:!!e.eqMore,autofocus:!0,onQuery:_=>this._setForm({eqQ:_,eqMore:!1}),onMore:()=>this._setForm({eqMore:!0}),onPick:_=>{let w=this._equipOf(_),f=w&&w.comodo&&this._roomsOn()&&this._roomList().some(S=>S.id===w.comodo)?w.comodo:m.room;this._setImportItem(g,{equip:_,room:f}),this._setForm({eqFor:null,eqQ:""})}})}
                  ${m.equip?c`<button type="button" class="eq-more" @click=${()=>(this._setImportItem(g,{equip:null}),this._setForm({eqFor:null}))}>${v("x")}Sem equipamento</button>`:u}
                </div>`:u}
            </div>`})}
          <button class="pick ghost add-row" @click=${()=>{this._setForm({items:[...e.items,{text:"",on:!0}]}),this.updateComplete.then(()=>ls([...this.renderRoot.querySelectorAll(".imp-row .imp-text")].at(-1)))}}>${v("plus")}<span>Adicionar linha</span></button>
        </div>
        ${t.images?c`<div class="mais-fotos">
              <button class="pick" @click=${()=>this._pickFiles("photos")}>${v("images")}<span>Mais fotos</span></button>
              <button class="pick" @click=${()=>this._openCamera()}>${v("scan-text")}<span>Digitalizar mais</span></button>
            </div>`:u}
        ${p?c`<div class="field">
              <span class="flabel">${v("list-todo","lbl-ic")}Todos em</span>
              <div class="chip-row grid">
                ${d.map(m=>c`<button class="pick list ${h.size===1&&h.has(m.id)?"on":""}" style=${_e(m.color,this._dark)} @click=${()=>this._setForm({target:m.id,items:e.items.map(g=>({...g,list:m.id}))})}><span class="dot"></span><span>${m.name}</span></button>`)}
              </div>
            </div>`:u}
        ${this._avisoSalvar(e)}
        <div class="sheet-actions">
          ${this._parentSheet?u:c`<button class="btn outline outro" ?disabled=${!l||!!e.busy} @click=${()=>this._importAdd(!0)}>${this._icSalva(e,"outro","plus")}Adicionar e abrir outro</button>`}
          <button class="btn primary" ?disabled=${!l||!!e.busy} @click=${()=>this._importAdd()}>
            ${this._icSalva(e,"salvar","plus")}${l?`Adicionar ${Y(l,"item","itens")}`:"Nenhum item marcado"}${l&&h.size>1?` em ${h.size} listas`:""}
          </button>
        </div>
      `}return c`
      ${a("Importar itens")}
      ${this._renderImportTiles({text:()=>(this._passoEntra(),this._setForm({step:"text",error:null}),this._focusImportText()),photos:()=>this._pickFiles("photos"),scan:()=>this._openCamera()},{label:!1})}
      ${t.images?u:c`<div class="imp-error soft">${v("sparkles")}<span>${t.reason||"Para ler fotos, o Home Assistant precisa de uma integra\xE7\xE3o de IA com tarefa de IA que entenda imagens."}
            <button class="text-btn inline" @click=${()=>this._goAiSettings()}>${v("sparkles")}Ver IA</button></span></div>`}
      ${i}
    `}_renderCustomize(){let e=this._form,t=this._list(e.listId);if(!t)return u;let a=this._formColor(e,t),s=e.icon==="sem"?null:e.icon||js(`${t.origName} ${t.group||""} ${t.id}`);return c`
      <div class="sheet-head">
        <h3 class="display">${v("sliders-horizontal","sh-ic")}Personalizar</h3>
        <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${v("x")}</button>
      </div>
      <label class="field">
        <span class="flabel">${v("pencil","lbl-ic")}Nome</span>
        <textarea rows="1" .value=${e.name} placeholder=${t.origName} @input=${i=>this._setForm({name:i.target.value})} @keydown=${i=>i.key==="Enter"&&!i.shiftKey&&!i.isComposing&&i.keyCode!==229&&i.preventDefault()}></textarea>
      </label>
      <div class="field">
        <span class="flabel">${v("palette","lbl-ic")}Cor</span>
        <div class="chip-row grid"><button type="button" class="pick ${a.none?"on":""}" aria-pressed=${a.none?"true":"false"} @click=${()=>this._setForm({color:"sem"})}>${v("ban")}<span>Sem cor</span></button></div>
        ${Xa({palette:Ke,value:a.none?"":a.id,rotulo:"Cor",onPick:i=>this._setForm({color:i})})}
      </div>
      <div class="field">
        <span class="flabel">${v("blocks","lbl-ic")}Ícone</span>
        <div class="icon-grid" style=${_e(a,this._dark)}>
          <button class="ig none ${s?"":"on"}" aria-label="Sem ícone" title="Sem ícone" @click=${()=>this._setForm({icon:"sem"})}>${v("ban")}</button>
          ${zi.map(i=>c`<button class="ig ${s===i?"on":""}" aria-label=${Bs[i]||i} title=${Bs[i]||i} @click=${()=>this._setForm({icon:i})}>${v(i)}</button>`)}
        </div>
      </div>
      ${this._renderOwnerPick(e)}
      <div class="field" data-f="opcoes">
        <span class="flabel">${v("sliders-horizontal","lbl-ic")}Opções</span>
        <div class="opt-rows">
      <div class="row">
        <div class="grow">
          <div class="label">${v("eye","lbl-ic")}Mostrar a lista</div>
          ${""}
          <div class="hint" style="white-space:normal">Aparece no Agora, nas Tarefas e na barra lateral.</div>
        </div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${!e.hidden} @change=${i=>this._setForm({hidden:!i.target.checked})} aria-label="Mostrar a lista" /><span class="track"></span></label>
      </div>
      ${this._dueOn()?t.canDue?c`<div class="row">
            <div class="grow">
              <div class="label">${v("calendar-clock","lbl-ic")}Controlar prazos</div>
              <div class="hint" style="white-space:normal">O que vence fica vermelho e aparece no Agora.</div>
            </div>
            <label class="switch"><input type="checkbox" switch role="switch" .checked=${e.deadlines} @change=${i=>this._setForm({deadlines:i.target.checked})} aria-label="Controlar prazos" /><span class="track"></span></label>
          </div>`:t.hasDates?c`<p class="sheet-note with-icon">${v("info")}<span>Esta lista não aceita prazo. A data que aparece veio de fora e é só para você ver.</span></p>`:u:u}
        </div>
      </div>
      ${this._avisoSalvar(e)}
      <div class="sheet-actions">
        <button class="btn outline" @click=${()=>this._setForm({name:"",color:null,icon:null,hidden:!1,deadlines:t.canDue,owner:""})}>${v("rotate-ccw")}Padrão</button>
        <button class="btn primary" ?disabled=${!!e.busy} @click=${()=>this._saveCustomize()}>${this._icSalva(e,"salvar","check")}Salvar</button>
      </div>
    `}_renderOwnerPick(e){if(!this._ownersOn())return u;let t=this._people||[],a=e.owner&&!t.some(s=>ge(s)===ge(e.owner))?[...t,e.owner]:t;return a.length?c`<div class="field">
      <span class="flabel">${v("user-round","lbl-ic")}De quem é</span>
      <div class="chip-row grid owner-pick" role="radiogroup" aria-label="De quem é">
        ${["",...a].map(s=>{let i=s?ge(e.owner||"")===ge(s):!e.owner,r=s?this._pessoaCor(s):"";return c`<button class="pick ${r?"list":""} ${i?"on":""}" style=${r} role="radio" aria-checked=${i?"true":"false"} @click=${()=>this._setForm({owner:s})}>${r?c`<span class="dot"></span>`:v(s?"user-round":"users")}<span>${s||"Todos"}</span></button>`})}
      </div>
      ${""}
    </div>`:u}_renderConfirm(){let e=this._form,t=e.icon||ud(e.label);return c`
      <div class="sheet-head"><h3 class="display">${v(t,"sh-ic")}${e.title}</h3></div>
      <p class="confirm-text">${e.text}</p>
      <div class="sheet-actions">
        <button class="btn outline" @click=${()=>this._fechar()}>${v("x")}Cancelar</button>
        <button class="btn ${/^Apagar/.test(e.label)?"danger":"primary"}" @click=${()=>e.run()}>${v(t)}${e.label}</button>
      </div>
    `}_renderToast(){if(!this._toast)return u;let e=this._toast;return c`<div class="toast ${this._sheet?"has-sheet":""}" role="status">
      <span>${e.text}</span>
      ${e.action?c`<button @click=${()=>{this._toast=null,e.action.run()}}>${v(e.action.icon||(e.action.label==="Desfazer"?"undo-2":"arrow-right"))}${e.action.label}</button>`:u}
    </div>`}};customElements.get("resolvia-panel")||customElements.define("resolvia-panel",wo);var md=3e3,fd=5e3,jn=1e3,gd=15e3,vd=/^(call_service|todo\/item\/list|resolvia\/(lists\/create|place\/move|points\/done|[a-z]+\/(get|set(_app|_list)?)))$/,Ht=(o,e)=>Object.assign(new Error(o),{code:e});async function ha(o,e){let t;try{t=await fetch(new URL(o,location.href),{method:"POST",...e})}catch{throw Ht(qt,"disconnected")}let a=await t.json().catch(()=>null);if(t.ok&&a)return a;throw a&&a.error?Ht(a.error,a.code):La(t)}var yo=class{constructor(e,t,a,s){this.url=e,this.onStatus=t,this.onHa=a,this.onDados=s,this.haUp=!0,this.nextId=1,this.pending=new Map,this.subs=new Set,this.byId=new Map,this.queue=[],this.open=!1,this.everOpened=!1,this.backoff=1e3,this.reconnectHandlers=[],this._connect()}_connect(){this._volta=null;let e=new WebSocket(this.url);this.ws=e,e.onopen=()=>{this.open=!0,this.backoff=1e3;let t=this.everOpened;this.everOpened=!0;for(let a of this.subs)this._startSub(a);for(let a of this.queue.splice(0))e.send(a.text),this._limite(a.id);if(this.haUp||(this._haT=setTimeout(()=>this._ha(!0),1e3)),this.onDados&&this.onDados(null),this.onStatus&&this.onStatus(!0),t)for(let a of this.reconnectHandlers)a()},e.onmessage=t=>{let a;try{a=JSON.parse(t.data)}catch{return}if(a.type==="result"){let s=this.pending.get(a.id);if(!s)return;this.pending.delete(a.id),clearTimeout(s.t),a.success?s.resolve(a.result):s.reject(Ht(a.error&&a.error.message||st,a.error&&a.error.code))}else if(a.type==="event"){let s=this.byId.get(a.id);s&&s.cb(a.event)}else a.type==="ha"?this._ha(a.up!==!1):a.type==="dados"&&this.onDados&&this.onDados({voltou:a.voltou,nao_abriu:a.nao_abriu,falha:a.falha})},e.onclose=()=>{let t=this.open;this.open=!1,clearTimeout(this._haT),this.byId.clear(),this.queue=this.queue.filter(a=>!this.pending.has(a.id));for(let[,a]of this.pending)clearTimeout(a.t),a.reject(Ht(qt,"disconnected"));this.pending.clear(),t&&this.onStatus&&this.onStatus(!1),this._espera(this.backoff),this.backoff=Math.min(this.backoff*2,15e3)}}_espera(e){clearTimeout(this._volta),this._voltaMs=e,this._volta=setTimeout(()=>this._connect(),e)}onReconnect(e){this.reconnectHandlers.push(e)}_ha(e){if(clearTimeout(this._haT),e===this.haUp)return;let t=()=>{this.haUp=e,this.onHa&&this.onHa(e)};e?t():this._haT=setTimeout(t,md)}_send(e){let t=JSON.stringify(e);this.open?this.ws.send(t):(this.queue.push({id:e.id,text:t}),this._volta&&this._voltaMs>jn&&this._espera(jn))}sendMessagePromise(e){let t=this.nextId++;return new Promise((a,s)=>{let i={resolve:a,reject:s,type:e.type,t:null};this.pending.set(t,i),this._send({...e,id:t}),this.open?this._limite(t):this.everOpened&&(i.t=setTimeout(()=>this._desiste(t,Ht(qt,"disconnected")),fd))})}_limite(e){let t=this.pending.get(e);t&&(clearTimeout(t.t),t.t=vd.test(t.type)?setTimeout(()=>this._desiste(e,Ht(Di,"timeout")),gd):null)}_desiste(e,t){let a=this.pending.get(e);a&&(this.pending.delete(e),this.queue=this.queue.filter(s=>s.id!==e),a.reject(t))}subscribeMessage(e,t){let a={cb:e,msg:t,id:null,first:null};this.subs.add(a);let s=new Promise((i,r)=>{a.first={resolve:i,reject:r}});return this.open&&this._startSub(a),s.then(()=>async()=>{this.subs.delete(a),a.id!=null&&(this.byId.delete(a.id),this.open&&this.sendMessagePromise({type:"unsubscribe_events",subscription:a.id}).catch(()=>{}))})}_startSub(e){let t=this.nextId++;e.id=t,this.byId.set(t,e),this.pending.set(t,{resolve:()=>{e.first&&e.first.resolve(),e.first=null},reject:a=>{a.code!=="disconnected"&&(this.byId.delete(t),this.subs.delete(e),e.first&&e.first.reject(a),e.first=null)}}),this.ws.send(JSON.stringify({...e.msg,id:t}))}};function Hn(){try{for(let o=window;o.parent!==o;){o=o.parent;let e=o.document.querySelector("home-assistant");if(e&&e.hass)return e.hass}}catch{}return null}var ua=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null;function Bn(){let o=Hn();return o&&o.themes&&typeof o.themes.darkMode=="boolean"?o.themes.darkMode:!!(ua&&ua.matches)}function Un(){return{topbar:!(window.parent!==window),haptic(e){try{let t=window.parent;t!==window&&t.dispatchEvent(new t.CustomEvent("haptic",{detail:e}))}catch{}},openInHA(e){try{let t=window.parent;if(t!==window&&t.document){t.history.pushState(null,"",e),t.dispatchEvent(new t.CustomEvent("location-changed",{detail:{replace:!1}}));return}}catch{}window.open(e,"_top")}}}var Vn=(o,e=null)=>o?"Carregando ResolvIA\u2026":e&&!ct(e)?"N\xE3o consegui abrir o ResolvIA. Tentando de novo\u2026":"Sem conex\xE3o com o Home Assistant. Reconectando\u2026",bd=3e3;async function Wn(o,e){let t=new URL("ws",location.href);t.protocol=location.protocol==="https:"?"wss:":"ws:";let a=null,s=null,i=p=>{a={...a,...p},o(a)},r=new yo(t.href,p=>a&&i({connected:p}),p=>a?i({ha:p}):e&&e(p),p=>{let h=p!==s;s=p,a&&h&&i({dados:s})}),n=null;for(;!n;)n=await r.sendMessagePromise({type:"resolvia/bootstrap"}).catch(p=>(console.warn(p),e&&e(!1,p),new Promise(h=>setTimeout(()=>h(null),bd))));Is(n.feriados);let l=Hn();a={states:n.states||{},entities:n.entities||{},devices:n.devices||{},user:{name:l&&l.user&&l.user.name||n.user&&n.user.name||"",is_admin:l&&l.user?!!l.user.is_admin:!0},themes:{darkMode:Bn()},language:"pt-BR",connected:!0,ha:!0,dados:s,version:n.version,resolvia:{ai:n.ai||{ready:!1,images:!1,entities:[]},atalho:n.atalho||null,aiStatus:()=>r.sendMessagePromise({type:"resolvia/ai/status"}),voiceStatus:(p=!1)=>r.sendMessagePromise({type:"resolvia/voice/status",...p?{fresh:!0}:{}}),voiceText:p=>ha("api/voice",{headers:{"content-type":"application/octet-stream"},body:p.buffer.slice(p.byteOffset,p.byteOffset+p.byteLength)}),chat:p=>ha("api/chat",{headers:{"content-type":"application/json"},body:JSON.stringify(p)}),extract:p=>ha("api/extract",{headers:{"content-type":"application/json"},body:JSON.stringify(p)}),async uploadPhoto(p,h=""){let m={"content-type":p&&p.type||"image/jpeg"};h&&(m["x-nome"]=encodeURIComponent(String(h).slice(0,120)));let{file:g}=await ha("api/photo",{headers:m,body:p});if(!g)throw new Error("N\xE3o consegui guardar o arquivo. Tente de novo.");return g},photoUrl:p=>new URL(`api/photo/${encodeURIComponent(p)}`,location.href).href,report:p=>new URL(`relatorio?${p}`,location.href).href,data:{url:p=>new URL(`api/export/${p}`,location.href).href,entendi:()=>r.sendMessagePromise({type:"resolvia/dados/entendi"}),import:p=>ha("api/import",{headers:{"content-type":"application/octet-stream","x-file-name":encodeURIComponent(p.name||"")},body:p}),versions:()=>r.sendMessagePromise({type:"resolvia/versions/list"}),restoreVersion:p=>r.sendMessagePromise({type:"resolvia/versions/restore",name:p}),backups:()=>r.sendMessagePromise({type:"resolvia/backups/list"}),createBackup:()=>r.sendMessagePromise({type:"resolvia/backups/create"}),restoreBackup:p=>r.sendMessagePromise({type:"resolvia/backups/restore",name:p}),erase:()=>r.sendMessagePromise({type:"resolvia/data/erase"}),apagados:()=>r.sendMessagePromise({type:"resolvia/apagados/list"})}},connection:r,callWS:p=>r.sendMessagePromise(p),callService:(p,h,m,g,x={})=>r.sendMessagePromise({type:"call_service",domain:p,service:h,service_data:m||{},target:g,...x})},r.subscribeMessage(p=>{let h={...a.states};p.new_state?h[p.entity_id]=p.new_state:delete h[p.entity_id],i({states:h})},{type:"resolvia/subscribe_lists"}),r.onReconnect(async()=>{try{let p=await r.sendMessagePromise({type:"resolvia/bootstrap"});Is(p.feriados),i({states:p.states||{},entities:p.entities||{},devices:p.devices||{}})}catch{}});let d=()=>{let p=Bn();a&&p!==a.themes.darkMode&&i({themes:{...a.themes,darkMode:p}})};return setInterval(d,1500),ua&&ua.addEventListener&&ua.addEventListener("change",d),a}Ao();var xd=document.getElementById("app"),Ut=document.createElement("resolvia-panel");Ut.env=Un();Ut.narrow=window.innerWidth<870;window.addEventListener("resize",()=>Ut.narrow=window.innerWidth<870);Wn(o=>{Ut.hass=o},(o,e)=>document.getElementById("boot").textContent=Vn(o,e)).then(o=>{Ut.hass=o,xd.replaceChildren(Ut)});})();
