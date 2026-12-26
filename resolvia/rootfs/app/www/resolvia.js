/* ResolvIA · Lit (BSD-3), Lucide icons (ISC), Barlow & Barlow Condensed (OFL) */
window.litDisableBundleWarning=true;
(()=>{(()=>{if(typeof window>"u"||window.__selectSheet)return;let o=window.__selectSheet={theme:null,icon:null,isOpen:()=>!!t},t=null,e=8,a=0,s=null,i=`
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
`,r='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',n='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',l='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',d='<svg class="ss-lupa" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',p=A=>String(A||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),h=()=>{if(document.getElementById("ss-css"))return;let A=document.createElement("style");A.id="ss-css",A.textContent=i,(document.head||document.documentElement).appendChild(A)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",h):h();let m=A=>A.parentNode&&A.parentNode.host&&A.parentNode.nodeType===11?A.parentNode.host:A.parentNode||(A.host?A.host:null),f=A=>{let F=/rgba?\(([^)]+)\)/.exec(A||"");if(!F)return null;let j=F[1].split(/[ ,/]+/).filter(Boolean).map(Number);return{r:j[0],g:j[1],b:j[2],a:j.length>3?j[3]:1}},b=({r:A,g:F,b:j})=>(.2126*A+.7152*F+.0722*j)/255,y=(A,F)=>{let j=f(A)||(/^#([0-9a-f]{6})$/i.test(A)?{r:parseInt(A.slice(1,3),16),g:parseInt(A.slice(3,5),16),b:parseInt(A.slice(5,7),16)}:{r:100,g:160,b:240});return`rgba(${j.r},${j.g},${j.b},${F})`};function _(A){let F=getComputedStyle(A),j=ot=>{for(let L of ot){let N=F.getPropertyValue(L).trim();if(N)return N}return""},Q=null;for(let ot=A;ot&&ot.nodeType===1;ot=m(ot)){let L=f(getComputedStyle(ot).backgroundColor);if(L&&L.a>.5){Q=b(L)<.45;break}}Q===null&&(Q=!!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches));let D=o.theme&&o.theme()||{};Q=D.dark??Q;let S=D.accent||j(["--rv-accent","--a","--accent","--cor"])||"#64b5f6",G=D.accent||j(["--rv-accent-ink","--a-text","--accent-text"])||S,ct=D.bg||j(["--rv-surface","--surface","--card"]),ht=D.fg||j(["--rv-text","--text","--fg","--ink"]),ut=D.muted||j(["--rv-muted","--muted","--mut"]);return{"--ss-bg":ct||(Q?"#1b2229":"#ffffff"),"--ss-fg":ht||(Q?"#e8edf3":"#141a22"),"--ss-mut":ut||(Q?"#9aa6b4":"#5b6573"),"--ss-line2":Q?"rgba(255,255,255,.18)":"rgba(0,0,0,.14)","--ss-a":G,"--ss-soft":y(S,Q?.22:.16),"--ss-soft2":Q?"rgba(255,255,255,.06)":"rgba(0,0,0,.05)","--ss-scrim":j(["--rv-scrim","--scrim"])||"rgba(0,0,0,.45)","--ss-font":F.fontFamily||"system-ui, sans-serif"}}function g(A){let F=A.getAttribute("aria-label");if(F)return F;let j=A.getRootNode(),Q=A.getAttribute("aria-labelledby");if(Q&&j.getElementById){let S=Q.split(/\s+/).map(G=>(j.getElementById(G)||{}).textContent||"").join(" ").trim();if(S)return S}if(A.id&&j.querySelector){let S=j.querySelector(`label[for="${CSS.escape(A.id)}"]`);if(S)return S.textContent.trim()}let D=A.closest("label, .field");if(D){let S=D.querySelector(".flabel, .label, legend, b, span");if(S&&!S.contains(A))return S.textContent.trim()}return""}function w(A){try{let S=o.icon&&o.icon(A);if(S)return S}catch{}let F=A.getRootNode(),j=[],Q=A.getAttribute("aria-labelledby");Q&&F.getElementById&&Q.split(/\s+/).forEach(S=>j.push(F.getElementById(S))),A.id&&F.querySelector&&j.push(F.querySelector(`label[for="${CSS.escape(A.id)}"]`));let D=A.closest("label, .field, .campo");D&&j.push(D.querySelector("label, .lbl, .flabel, .label, legend, b, span"));for(let S of j){let G=S&&!S.contains(A)&&S.querySelector("svg");if(G)return G.outerHTML}return l}function q(A){let F=A.closest?A.closest("dialog"):null;if(!F||!F.open)return!1;try{return F.matches(":modal")}catch{return!0}}function $(A){if(t||!A||A.disabled||A.multiple)return;let F=q(A),j=document.createElement(F?"dialog":"div");j.className="ss-wrap";for(let[N,J]of Object.entries(_(A)))j.style.setProperty(N,J);let Q=g(A),D=document.createElement("div");D.className="ss-sheet",D.setAttribute("role","dialog"),D.setAttribute("aria-modal","true"),Q&&D.setAttribute("aria-label",Q),D.innerHTML=`<div class="ss-grab"></div><div class="ss-head"><span class="ss-ic" aria-hidden="true">${w(A)}</span><b></b><button type="button" class="ss-x" tabindex="-1" aria-label="Fechar">${r}</button></div><div class="ss-list" role="listbox"></div>`,D.querySelector(".ss-head b").textContent=Q;let S=D.querySelector(".ss-list"),G=null,ct="",ht=N=>{let J=document.createElement("button");if(J.type="button",J.className=`ss-opt${N.selected?" on":""}`,J.setAttribute("role","option"),J.setAttribute("aria-selected",N.selected?"true":"false"),J.disabled=N.disabled,J.innerHTML=`<span></span>${n}`,J.firstChild.textContent=N.label||N.textContent,N.dataset&&N.dataset.foto){let pt=document.createElement("img");Object.assign(pt,{className:"ss-foto",alt:"",width:40,height:40,loading:"lazy",decoding:"async"}),pt.addEventListener("error",()=>pt.remove()),pt.src=N.dataset.foto,J.prepend(pt)}J.dataset.ssTexto=p(`${J.firstChild.textContent} ${ct}`),J.addEventListener("click",()=>M(N.value)),N.selected&&(G=J),S.appendChild(J)};for(let N of A.children)if(N.tagName==="OPTGROUP"){let J=document.createElement("div");J.className="ss-group",J.textContent=N.label,S.appendChild(J),ct=N.label||"";for(let pt of N.children)pt.tagName==="OPTION"&&!pt.hidden&&ht(pt);ct=""}else N.tagName==="OPTION"&&!N.hidden&&ht(N);let ut=[...S.querySelectorAll(".ss-opt")],ot=null;if(ut.length>=e){let N=document.createElement("div");N.className="ss-busca";let J=(Q?`Procurar em ${Q}`:"Procurar").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");N.innerHTML=`${d}<input type="search" placeholder="Procurar" aria-label="${J}" autocomplete="off" spellcheck="false" enterkeyhint="search"><button type="button" class="ss-limpa" tabindex="-1" aria-label="Limpar a busca" hidden>${r}</button>`,ot=N.querySelector("input");let pt=N.querySelector(".ss-limpa"),H=document.createElement("p");H.className="ss-nada",H.setAttribute("role","status"),H.textContent="Nada com esse nome. Tente outra palavra.",H.hidden=!0;let et=()=>{let lt=p(ot.value),$t=lt?lt.split(" "):[],k=!1;for(let C of ut){let I=$t.every(B=>C.dataset.ssTexto.includes(B));C.hidden=!I,I&&(k=!0)}for(let C of S.querySelectorAll(".ss-group")){let I=C.nextElementSibling,B=!1;for(;I&&!I.classList.contains("ss-group");I=I.nextElementSibling)I.hidden||(B=!0);C.hidden=!B}H.hidden=k,pt.hidden=!ot.value,S.scrollTop=0};ot.addEventListener("input",et),ot.addEventListener("keydown",lt=>{if(lt.key==="Enter"&&!lt.isComposing&&lt.keyCode!==229){lt.preventDefault();let $t=ut.find(k=>!k.hidden&&!k.disabled);$t&&ot.value.trim()&&$t.click()}}),pt.addEventListener("mousedown",lt=>lt.preventDefault()),pt.addEventListener("click",()=>{ot.value="",et(),matchMedia("(hover: hover) and (pointer: fine)").matches&&ot.focus({preventScroll:!0})}),D.insertBefore(N,S),N.after(H),S.setAttribute("aria-label",Q||"Op\xE7\xF5es")}let L=document.createElement("div");if(L.className="ss-back",j.append(L,D),document.body.appendChild(j),t={sel:A,wrap:j,pending:null,closing:!1},F){j.setAttribute("closedby","any");try{j.showModal()}catch{}j.addEventListener("cancel",N=>{N.preventDefault(),O()})}L.addEventListener("click",()=>O()),D.querySelector(".ss-x").addEventListener("click",()=>O()),j.addEventListener("keydown",N=>{if(N.key==="Escape")N.preventDefault(),N.stopPropagation(),O();else if(N.key==="ArrowDown"||N.key==="ArrowUp"){let J=[...S.querySelectorAll(".ss-opt:not(:disabled):not([hidden])")],pt=J.indexOf(document.activeElement);if(ot&&N.key==="ArrowUp"&&pt<=0&&document.activeElement!==ot){N.preventDefault(),ot.focus();return}let H=document.activeElement===ot?N.key==="ArrowDown"?J[0]:null:J[Math.max(0,Math.min(J.length-1,pt+(N.key==="ArrowDown"?1:-1)))];H&&(N.preventDefault(),H.focus())}else ot&&document.activeElement!==ot&&N.key.length===1&&N.key!==" "&&!N.ctrlKey&&!N.metaKey&&!N.altKey&&ot.focus({preventScroll:!0})});try{history.pushState(history.state,"")}catch{}requestAnimationFrame(()=>{ot&&(D.style.height=`${D.offsetHeight}px`),j.classList.add("in"),G?(G.scrollIntoView({block:"center"}),G.focus({preventScroll:!0})):D.querySelector(".ss-x").focus({preventScroll:!0})})}function O(A=null){if(!t||t.closing)return;t.closing=!0,t.pending=A;let F=t,j=()=>{if(t!==F)return;t=null,F.wrap.open&&F.wrap.close(),F.wrap.classList.remove("in"),F.wrap.classList.add("out"),setTimeout(()=>F.wrap.remove(),220);let Q=F.sel;F.pending!==null&&Q.value!==F.pending&&(Q.value=F.pending,Q.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),Q.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})));try{Q.focus({preventScroll:!0})}catch{}};if(F.finish=j,F.byBack)return j();history.back(),setTimeout(j,400)}let M=A=>O(A);window.addEventListener("popstate",A=>{if(t){if(A.stopImmediatePropagation(),t.closing)return t.finish&&t.finish();t.byBack=!0,O()}});function V(A){let F=A.composedPath?A.composedPath():[A.target],j=F[0];if(j&&j.tagName==="SELECT")return j;if(typeof A.clientX!="number")return null;for(let Q of F.slice(0,6)){if(!Q||Q.nodeType!==1||Q===document.body||Q===document.documentElement)break;for(let D of Q.querySelectorAll("select")){if(D.disabled||D.multiple)continue;let S=D.getBoundingClientRect();if(S.width&&A.clientX>=S.left&&A.clientX<=S.right&&A.clientY>=S.top&&A.clientY<=S.bottom&&P(D,A.clientX,A.clientY))return D}}return null}function P(A,F,j){let Q=A.style.getPropertyValue("pointer-events");A.style.setProperty("pointer-events","auto","important");let D=null;try{let S=A.getRootNode();D=(S.elementFromPoint?S:document).elementFromPoint(F,j)}catch{}return Q?A.style.setProperty("pointer-events",Q):A.style.removeProperty("pointer-events"),D===A}let T=A=>{let F=A.composedPath?A.composedPath()[0]:A.target;return F&&F.tagName==="SELECT"&&!F.disabled&&!F.multiple?F:null};window.addEventListener("touchstart",A=>{let F=A.touches[0];s=F?{x:F.clientX,y:F.clientY}:null},{capture:!0,passive:!0}),window.addEventListener("touchend",A=>{let F=T(A);if(!F||t)return;let j=A.changedTouches[0];s&&j&&Math.hypot(j.clientX-s.x,j.clientY-s.y)>10||(A.preventDefault(),a=Date.now(),$(F))},{capture:!0,passive:!1}),window.addEventListener("mousedown",A=>{T(A)&&A.preventDefault()},!0),window.addEventListener("click",A=>{if(t)return;let F=V(A);F&&(A.preventDefault(),A.stopPropagation(),Date.now()-a>600&&$(F))},!0),window.addEventListener("keydown",A=>{let F=T(A);!F||t||(A.key==="Enter"||A.key===" "||A.key==="F4"||A.altKey&&(A.key==="ArrowDown"||A.key==="ArrowUp"))&&(A.preventDefault(),$(F))},!0),o.open=$,o.close=()=>O()})();(function(){if(window.__haTema)return;var o={light:{bg:"#fafafa",card:"#ffffff"},dark:{bg:"#111111",card:"#1c1c1c"}},t={cores:{light:o.light,dark:o.dark},doHA:null,aplicar:r};window.__haTema=t;function e(){var m=[];try{window.parent&&window.parent!==window&&m.push(window.parent)}catch{}try{window.top&&window.top!==window&&m.indexOf(window.top)<0&&m.push(window.top)}catch{}for(var f=0;f<m.length;f++)try{var b=m[f].document,y=b&&b.querySelector("home-assistant");if(y)return{win:m[f],doc:b,el:y}}catch{}return null}function a(m){var f=document.createElement("canvas").getContext("2d");if(!f)return!1;f.fillStyle="#000",f.fillStyle=m;var b=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(f.fillStyle),y=b?[parseInt(b[1],16),parseInt(b[2],16),parseInt(b[3],16)]:(f.fillStyle.match(/\d+(\.\d+)?/g)||[0,0,0]).map(Number);return(.2126*y[0]+.7152*y[1]+.0722*y[2])/255<.5}function s(m,f){try{var b=document.createElement("canvas");b.width=b.height=1;var y=b.getContext("2d");if(!y)return m;y.fillStyle="#010203",y.fillStyle=m;var _=String(y.fillStyle);if(_.charAt(0)==="#"||_==="#010203"||!/^rgba?\(/.test(_))return m;y.fillStyle=f,y.fillRect(0,0,1,1),y.fillStyle=m,y.fillRect(0,0,1,1);var g=y.getImageData(0,0,1,1).data;return"#"+[g[0],g[1],g[2]].map(function(w){return(w<16?"0":"")+w.toString(16)}).join("")}catch{return m}}function i(){var m=e();if(!m)return null;try{var f=m.win.getComputedStyle(m.doc.documentElement),b=f.getPropertyValue("--primary-background-color").trim(),y=f.getPropertyValue("--ha-card-background").trim()||f.getPropertyValue("--card-background-color").trim();if(!b)return null;var _=m.el.hass&&m.el.hass.themes,g=_&&typeof _.darkMode=="boolean"?_.darkMode:a(b),w=o[g?"dark":"light"];return b=s(b,w.bg),{modo:g?"dark":"light",bg:b,card:y?s(y,b):w.card}}catch{return null}}function r(){var m=i(),f=document.documentElement.style;t.doHA=m?m.modo:null,["light","dark"].forEach(function(b){var y=m&&m.modo===b?{bg:m.bg,card:m.card}:o[b];t.cores[b]=y,f.getPropertyValue("--ha-bg-"+b)!==y.bg&&f.setProperty("--ha-bg-"+b,y.bg),f.getPropertyValue("--ha-card-"+b)!==y.card&&f.setProperty("--ha-card-"+b,y.card)}),p()}var n=null,l=0;function d(){l||(l=setTimeout(function(){l=0,r()},60))}function p(){var m=e();if(!(!m||n===m.doc.documentElement||typeof MutationObserver!="function"))try{new MutationObserver(d).observe(m.doc.documentElement,{attributes:!0,attributeFilter:["style","class"]}),n=m.doc.documentElement}catch{}}r();try{var h=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)");h&&h.addEventListener&&h.addEventListener("change",d)}catch{}document.addEventListener("visibilitychange",function(){document.hidden||d()}),setTimeout(r,400),setTimeout(r,2e3)})();function Yo(o=window){if(!o||o.__tecladoCalmo)return;o.__tecladoCalmo=!0;let t=o.matchMedia&&o.matchMedia("(hover: none) and (pointer: coarse)"),e=o.HTMLElement&&o.HTMLElement.prototype;if(t&&t.matches&&e&&e.focus){let r=null,n=0,l=null,d=0,p=_=>!_||!_.tagName||_.disabled||_.readOnly?!1:_.isContentEditable||_.tagName==="TEXTAREA"?!0:_.tagName==="INPUT"&&/^(text|search|email|number|tel|url|password|)$/.test((_.getAttribute("type")||"").toLowerCase()),h=_=>_.composedPath&&_.composedPath()[0]||_.target,m=()=>!!r||Date.now()-n<1e3,f=_=>{if(!l||Date.now()-d>1500)return!1;if(l===_||_.contains&&_.contains(l))return!0;let g=l.closest&&l.closest("label");return!!(g&&(g.contains(_)||g.htmlFor&&g.htmlFor===_.id))||!!(l.closest&&l.closest("[data-escrever]"))};o.addEventListener("pointerdown",_=>{l=h(_),d=Date.now()},!0),o.addEventListener("focusin",_=>{let g=h(_);if(!p(g)){r=null;return}if(!m()&&!f(g)){g.blur();return}r=g},!0),o.addEventListener("focusout",_=>{let g=h(_);p(g)&&(g===r&&(n=Date.now()),r=null)},!0);let b=()=>{let _=o.document&&o.document.activeElement;for(;_&&_.shadowRoot&&_.shadowRoot.activeElement;)_=_.shadowRoot.activeElement;return _},y=e.focus;e.focus=function(){if(!(p(this)&&!m()&&!p(b())&&!f(this)))return y.apply(this,arguments)}}let a=()=>{for(let r of[o.parent,o.top])try{if(!r||r===o)continue;let n=r.document&&r.document.scrollingElement;(r.scrollY||n&&n.scrollTop)&&r.scrollTo(0,0)}catch{}},s=0,i=()=>{a(),Date.now()<s&&o.setTimeout(i,60)};o.addEventListener("focusin",r=>{let n=r.composedPath&&r.composedPath()[0]||r.target;if(!n||!/^(INPUT|TEXTAREA)$/.test(n.tagName||""))return;let l=Date.now()>=s;s=Date.now()+900,l&&i()},!0),o.visualViewport&&o.visualViewport.addEventListener("resize",a)}function ea(o,t=window){if(!o)return"";if(t.matchMedia&&t.matchMedia("(hover: hover) and (pointer: fine)").matches)return o.focus({preventScroll:!0}),o.scrollIntoView({block:"center"}),"foco";let e=o.getBoundingClientRect();return e.top<0||e.bottom>(t.innerHeight||0)?(o.scrollIntoView({block:"center"}),"rolou"):""}(()=>{if(window.__textareas)return;let o=()=>`textareas:${(document.title||"app").split(/[·|-]/)[0].trim()}:`,t=h=>h.dataset.size||h.id||h.name||h.getAttribute("aria-label")||h.placeholder||"",e=h=>{try{return Number(localStorage.getItem(o()+h))||0}catch{return 0}},a=(h,m)=>{try{localStorage.setItem(o()+h,String(Math.round(m)))}catch{}},s=new WeakMap,i=typeof ResizeObserver=="function"?new ResizeObserver(h=>h.forEach(({target:m})=>{let f=parseFloat(m.style.height);!f||f===m.__tsSet||(clearTimeout(s.get(m)),s.set(m,setTimeout(()=>{let b=t(m),y=parseFloat(m.style.height);b&&y&&a(b,y),m.__tsSet=y},400)))})):null,r=h=>{if(!(h instanceof HTMLTextAreaElement)||h.dataset.size==="off"||h.__tsDone)return;h.__tsDone=!0,h.style.resize="vertical";let m=t(h),f=m&&e(m);f?(h.style.height=`${f}px`,h.__tsSet=f):typeof CSS<"u"&&typeof CSS.supports=="function"&&CSS.supports("field-sizing","content")&&(h.style.fieldSizing="content",h.style.maxBlockSize||(h.style.maxBlockSize="40vh")),i&&i.observe(h)},n=new WeakSet,l=h=>{!h||h.nodeType!==1||(h.tagName==="TEXTAREA"&&r(h),h.shadowRoot&&d(h.shadowRoot),h.querySelectorAll&&(h.querySelectorAll("textarea").forEach(r),h.querySelectorAll("*").forEach(m=>m.shadowRoot&&d(m.shadowRoot))))};function d(h){n.has(h)||(n.add(h),new MutationObserver(m=>m.forEach(f=>f.addedNodes.forEach(l))).observe(h,{childList:!0,subtree:!0}),h.querySelectorAll("textarea").forEach(r),h.querySelectorAll("*").forEach(m=>m.shadowRoot&&d(m.shadowRoot)))}window.__textareas={fit:r,keyOf:t};let p=()=>d(document.body||document.documentElement);document.body?p():document.addEventListener("DOMContentLoaded",p)})();var Dl={prazos:"/prazos",listas:"/minhas-listas",buscar:"/buscar"},$s="";function Go(){let o=$s;return $s="",o}function Ko(o=typeof window>"u"?null:window,t=Dl){let e=a=>{let s=new URL(a.location.href),i=t[s.searchParams.get("aba")];return i?($s=i==="/buscar"?String(s.searchParams.get("comodo")||"").trim().slice(0,80):"",s.searchParams.delete("aba"),s.searchParams.delete("comodo"),a.history.replaceState(a.history.state,"",s.href),i):null};if(!o)return null;try{let a=e(o);if(a)return a;if(o.parent&&o.parent!==o)return e(o.parent)}catch{}return null}function Xo(o,t=typeof window>"u"?null:window){if(!t||!t.parent||t.parent===t)return()=>{};let e=null,a=s=>{if(s.source!==t.parent||t.location&&s.origin&&s.origin!==t.location.origin||!s.data||s.data.type!=="home-assistant/properties")return;let i=String(s.data.route&&s.data.route.path||"").replace(/\/+$/,"");i!==e&&(e=i,i&&o(i))};t.addEventListener("message",a);try{t.parent.postMessage({type:"home-assistant/subscribe-properties"},"*")}catch{}return()=>t.removeEventListener("message",a)}function Qo(o){let t=/^\/novo\/([a-z_]{1,20})$/.exec(o||"");if(t)return{novo:t[1]};let e=/^\/buscar(?:\/comodo\/(.+))?$/.exec(o||"");if(e){let a=e[1]||"";try{a=decodeURIComponent(a)}catch{}return{path:"/buscar",room:a.trim().slice(0,80)}}return o==="/minhas-listas"?{path:o,room:""}:null}var Il=":scope > .flabel, :scope > .flabel-row > .flabel";var Sa=o=>(o||"").replace(/\s+/g," ").trim(),Rl="small, .pick-sub, .sub, .imp-sub, .badge, .count",Aa=o=>Sa([...o.childNodes].filter(t=>t.nodeType===3||t.nodeType===1&&!t.matches(Rl)).map(t=>t.textContent).join(" "));function zl(o){let t=n=>n.closest(".field")===o&&!n.closest(".flabel, .flabel-row, [data-do-outro]"),e=[...o.querySelectorAll(".eq-sel .eq-tx > b")].filter(t).map(Aa).filter(Boolean);if(e.length)return e.length===1?e[0]:o.getAttribute("data-varios")||"V\xE1rios equipamentos";let a=[...o.querySelectorAll("input[type='checkbox']")].filter(n=>t(n)&&n.checked).map(n=>n.getAttribute("aria-label")||Aa(n.closest(".row, li, label")||n)),s=[...o.querySelectorAll(".on, .sel, [aria-pressed='true'], [aria-checked='true'], [aria-selected='true']")].filter(n=>t(n)&&n.matches("button, [role='radio'], [role='checkbox'], [role='option'], .pick, .pk, .chip, .swatch, .sw")).map(n=>n.getAttribute("data-valor")||Aa(n)||n.getAttribute("title")||n.getAttribute("aria-label")||"").concat([...o.querySelectorAll(".time-chip")].filter(t).map(Aa)).concat(a).filter(Boolean);if(s.length)return[...new Set(s)].join(", ");let i=[...o.querySelectorAll("textarea, input:not([type='checkbox']):not([type='radio']):not([type='file']):not([type='hidden']):not([type='range']), select")].filter(t).map(n=>n.tagName==="SELECT"?(n.selectedOptions[0]||{}).textContent:(n.value||"").split(`
`)[0]).map(Sa).filter(Boolean);return i.length?i.join(" "):[...o.querySelectorAll(".pickf .pf-v")].filter(t).map(n=>Sa(n.textContent)).filter(n=>n&&!/^--/.test(n)).join(" at\xE9 ")||o.getAttribute("data-vazio")||""}var Fl=/^(notas?|observaç|lista|cor\b|fotos?|descriç|data|hora|dose|frequência|zona|duraç|pessoa|repetiç|categoria|opç)/i;function Ll(o){let t=Sa(o);return/^categoria/i.test(t)?"Sem categoria":/^quem\b/i.test(t)?"Ningu\xE9m":Fl.test(t)?"Nenhuma":"Nenhum"}function ks(o){if(!(!o||!o.querySelectorAll))for(let t of o.querySelectorAll(".sheet .field.dobravel")){let e=t.querySelector(Il);if(!e)continue;let a=e.querySelector(".fl-val")?"":zl(t)||Ll(e.textContent),s=a.length>160?a.slice(0,159)+"\u2026":a;s?e.getAttribute("data-val")!==s&&e.setAttribute("data-val",s):e.hasAttribute("data-val")&&e.removeAttribute("data-val")}}var qa=globalThis,Os=qa.ShadowRoot&&(qa.ShadyCSS===void 0||qa.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ts=Symbol(),Jo=new WeakMap,Ca=class{constructor(t,e,a){if(this._$cssResult$=!0,a!==Ts)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.i,e=this.t;if(Os&&t===void 0){let a=e!==void 0&&e.length===1;a&&(t=Jo.get(e)),t===void 0&&((this.i=t=new CSSStyleSheet).replaceSync(this.cssText),a&&Jo.set(e,t))}return t}toString(){return this.cssText}},Et=o=>new Ca(typeof o=="string"?o:o+"",void 0,Ts),La=(o,...t)=>{let e=o.length===1?o[0]:t.reduce((a,s,i)=>a+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+o[i+1],o[0]);return new Ca(e,o,Ts)},Nl=(o,t)=>{if(Os)o.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let a=document.createElement("style"),s=qa.litNonce;s!==void 0&&a.setAttribute("nonce",s),a.textContent=e.cssText,o.appendChild(a)}},Zo=Os?o=>o:o=>o instanceof CSSStyleSheet?(t=>{let e="";for(let a of t.cssRules)e+=a.cssText;return Et(e)})(o):o,{is:jl,defineProperty:Bl,getOwnPropertyDescriptor:Hl,getOwnPropertyNames:Ul,getOwnPropertySymbols:Vl,getPrototypeOf:Wl}=Object,Na=globalThis,ti=Na.trustedTypes,Yl=ti?ti.emptyScript:"",Gl=Na.reactiveElementPolyfillSupport,sa=(o,t)=>o,Cs={toAttribute(o,t){switch(t){case Boolean:o=o?Yl:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,t){let e=o;switch(t){case Boolean:e=o!==null;break;case Number:e=o===null?null:Number(o);break;case Object:case Array:try{e=JSON.parse(o)}catch{e=null}}return e}},vi=(o,t)=>!jl(o,t),ei={attribute:!0,type:String,converter:Cs,reflect:!1,useDefault:!1,hasChanged:vi};Symbol.metadata??=Symbol("metadata"),Na.litPropertyMetadata??=new WeakMap;var be=class extends HTMLElement{static addInitializer(t){this.o(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this.u&&[...this.u.keys()]}static createProperty(t,e=ei){if(e.state&&(e.attribute=!1),this.o(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let a=Symbol(),s=this.getPropertyDescriptor(t,a,e);s!==void 0&&Bl(this.prototype,t,s)}}static getPropertyDescriptor(t,e,a){let{get:s,set:i}=Hl(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:s,set(r){let n=s?.call(this);i?.call(this,r),this.requestUpdate(t,n,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ei}static o(){if(this.hasOwnProperty(sa("elementProperties")))return;let t=Wl(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(sa("finalized")))return;if(this.finalized=!0,this.o(),this.hasOwnProperty(sa("properties"))){let e=this.properties,a=[...Ul(e),...Vl(e)];for(let s of a)this.createProperty(s,e[s])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[a,s]of e)this.elementProperties.set(a,s)}this.u=new Map;for(let[e,a]of this.elementProperties){let s=this.p(e,a);s!==void 0&&this.u.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let a=new Set(t.flat(1/0).reverse());for(let s of a)e.unshift(Zo(s))}else t!==void 0&&e.push(Zo(t));return e}static p(t,e){let a=e.attribute;return a===!1?void 0:typeof a=="string"?a:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this.v=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this.m=null,this._()}_(){this.S=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this.$(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this.P??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this.P?.delete(t)}$(){let t=new Map,e=this.constructor.elementProperties;for(let a of e.keys())this.hasOwnProperty(a)&&(t.set(a,this[a]),delete this[a]);t.size>0&&(this.v=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Nl(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this.P?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this.P?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,a){this._$AK(t,a)}C(t,e){let a=this.constructor.elementProperties.get(t),s=this.constructor.p(t,a);if(s!==void 0&&a.reflect===!0){let i=(a.converter?.toAttribute!==void 0?a.converter:Cs).toAttribute(e,a.type);this.m=t,i==null?this.removeAttribute(s):this.setAttribute(s,i),this.m=null}}_$AK(t,e){let a=this.constructor,s=a.u.get(t);if(s!==void 0&&this.m!==s){let i=a.getPropertyOptions(s),r=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Cs;this.m=s;let n=r.fromAttribute(e,i.type);this[s]=n??this.T?.get(s)??n,this.m=null}}requestUpdate(t,e,a,s=!1,i){if(t!==void 0){let r=this.constructor;if(s===!1&&(i=this[t]),a??=r.getPropertyOptions(t),!((a.hasChanged??vi)(i,e)||a.useDefault&&a.reflect&&i===this.T?.get(t)&&!this.hasAttribute(r.p(t,a))))return;this.M(t,e,a)}this.isUpdatePending===!1&&(this.S=this.k())}M(t,e,{useDefault:a,reflect:s,wrapped:i},r){a&&!(this.T??=new Map).has(t)&&(this.T.set(t,r??e??this[t]),i!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||a||(e=void 0),this._$AL.set(t,e)),s===!0&&this.m!==t&&(this.A??=new Set).add(t))}async k(){this.isUpdatePending=!0;try{await this.S}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this.v){for(let[s,i]of this.v)this[s]=i;this.v=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[s,i]of a){let{wrapped:r}=i,n=this[s];r!==!0||this._$AL.has(s)||n===void 0||this.M(s,void 0,i,n)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this.P?.forEach(a=>a.hostUpdate?.()),this.update(e)):this.U()}catch(a){throw t=!1,this.U(),a}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this.P?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}U(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this.S}shouldUpdate(t){return!0}update(t){this.A&&=this.A.forEach(e=>this.C(e,this[e])),this.U()}updated(t){}firstUpdated(t){}};be.elementStyles=[],be.shadowRootOptions={mode:"open"},be[sa("elementProperties")]=new Map,be[sa("finalized")]=new Map,Gl?.({ReactiveElement:be}),(Na.reactiveElementVersions??=[]).push("2.1.2");var Ps=globalThis,ai=o=>o,Ea=Ps.trustedTypes,si=Ea?Ea.createPolicy("lit-html",{createHTML:o=>o}):void 0,Ds="$lit$",de=`lit$${Math.random().toFixed(9).slice(2)}$`,Is="?"+de,Kl=`<${Is}>`,Oe=document,ia=()=>Oe.createComment(""),ra=o=>o===null||typeof o!="object"&&typeof o!="function",Rs=Array.isArray,bi=o=>Rs(o)||typeof o?.[Symbol.iterator]=="function",As=`[ 	
\f\r]`,aa=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,oi=/-->/g,ii=/>/g,Ee=RegExp(`>|${As}(?:([^\\s"'>=/]+)(${As}*=${As}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ri=/'/g,ni=/"/g,xi=/^(?:script|style|textarea|title)$/i,zs=o=>(t,...e)=>({_$litType$:o,strings:t,values:e}),c=zs(1),Fs=zs(2),qp=zs(3),At=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),li=new WeakMap,Me=Oe.createTreeWalker(Oe,129);function _i(o,t){if(!Rs(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return si!==void 0?si.createHTML(t):t}var wi=(o,t)=>{let e=o.length-1,a=[],s,i=t===2?"<svg>":t===3?"<math>":"",r=aa;for(let n=0;n<e;n++){let l=o[n],d,p,h=-1,m=0;for(;m<l.length&&(r.lastIndex=m,p=r.exec(l),p!==null);)m=r.lastIndex,r===aa?p[1]==="!--"?r=oi:p[1]!==void 0?r=ii:p[2]!==void 0?(xi.test(p[2])&&(s=RegExp("</"+p[2],"g")),r=Ee):p[3]!==void 0&&(r=Ee):r===Ee?p[0]===">"?(r=s??aa,h=-1):p[1]===void 0?h=-2:(h=r.lastIndex-p[2].length,d=p[1],r=p[3]===void 0?Ee:p[3]==='"'?ni:ri):r===ni||r===ri?r=Ee:r===oi||r===ii?r=aa:(r=Ee,s=void 0);let f=r===Ee&&o[n+1].startsWith("/>")?" ":"";i+=r===aa?l+Kl:h>=0?(a.push(d),l.slice(0,h)+Ds+l.slice(h)+de+f):l+de+(h===-2?n:f)}return[_i(o,i+(o[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),a]},na=class o{constructor({strings:t,_$litType$:e},a){let s;this.parts=[];let i=0,r=0,n=t.length-1,l=this.parts,[d,p]=wi(t,e);if(this.el=o.createElement(d,a),Me.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(s=Me.nextNode())!==null&&l.length<n;){if(s.nodeType===1){if(s.hasAttributes())for(let h of s.getAttributeNames())if(h.endsWith(Ds)){let m=p[r++],f=s.getAttribute(h).split(de),b=/([.?@])?(.*)/.exec(m);l.push({type:1,index:i,name:b[2],strings:f,ctor:b[1]==="."?Oa:b[1]==="?"?Ta:b[1]==="@"?Pa:Pe}),s.removeAttribute(h)}else h.startsWith(de)&&(l.push({type:6,index:i}),s.removeAttribute(h));if(xi.test(s.tagName)){let h=s.textContent.split(de),m=h.length-1;if(m>0){s.textContent=Ea?Ea.emptyScript:"";for(let f=0;f<m;f++)s.append(h[f],ia()),Me.nextNode(),l.push({type:2,index:++i});s.append(h[m],ia())}}}else if(s.nodeType===8)if(s.data===Is)l.push({type:2,index:i});else{let h=-1;for(;(h=s.data.indexOf(de,h+1))!==-1;)l.push({type:7,index:i}),h+=de.length-1}i++}}static createElement(t,e){let a=Oe.createElement("template");return a.innerHTML=t,a}};function Te(o,t,e=o,a){if(t===At)return t;let s=a!==void 0?e.N?.[a]:e.O,i=ra(t)?void 0:t._$litDirective$;return s?.constructor!==i&&(s?._$AO?.(!1),i===void 0?s=void 0:(s=new i(o),s._$AT(o,e,a)),a!==void 0?(e.N??=[])[a]=s:e.O=s),s!==void 0&&(t=Te(o,s._$AS(o,t.values),s,a)),t}var Ma=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}R(t){let{el:{content:e},parts:a}=this._$AD,s=(t?.creationScope??Oe).importNode(e,!0);Me.currentNode=s;let i=Me.nextNode(),r=0,n=0,l=a[0];for(;l!==void 0;){if(r===l.index){let d;l.type===2?d=new ja(i,i.nextSibling,this,t):l.type===1?d=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(d=new Da(i,this,t)),this._$AV.push(d),l=a[++n]}r!==l?.index&&(i=Me.nextNode(),r++)}return Me.currentNode=Oe,s}V(t){let e=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(t,a,e),e+=a.strings.length-2):a._$AI(t[e])),e++}},ja=class yi{get _$AU(){return this._$AM?._$AU??this.D}constructor(t,e,a,s){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=a,this.options=s,this.D=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Te(this,t,e),ra(t)?t===u||t==null||t===""?(this._$AH!==u&&this._$AR(),this._$AH=u):t!==this._$AH&&t!==At&&this.L(t):t._$litType$!==void 0?this.j(t):t.nodeType!==void 0?this.I(t):bi(t)?this.H(t):this.L(t)}B(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}I(t){this._$AH!==t&&(this._$AR(),this._$AH=this.B(t))}L(t){this._$AH!==u&&ra(this._$AH)?this._$AA.nextSibling.data=t:this.I(Oe.createTextNode(t)),this._$AH=t}j(t){let{values:e,_$litType$:a}=t,s=typeof a=="number"?this._$AC(t):(a.el===void 0&&(a.el=na.createElement(_i(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===s)this._$AH.V(e);else{let i=new Ma(s,this),r=i.R(this.options);i.V(e),this.I(r),this._$AH=i}}_$AC(t){let e=li.get(t.strings);return e===void 0&&li.set(t.strings,e=new na(t)),e}H(t){Rs(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,a,s=0;for(let i of t)s===e.length?e.push(a=new yi(this.B(ia()),this.B(ia()),this,this.options)):a=e[s],a._$AI(i),s++;s<e.length&&(this._$AR(a&&a._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let a=ai(t).nextSibling;ai(t).remove(),t=a}}setConnected(t){this._$AM===void 0&&(this.D=t,this._$AP?.(t))}},Pe=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,a,s,i){this.type=1,this._$AH=u,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=i,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=u}_$AI(t,e=this,a,s){let i=this.strings,r=!1;if(i===void 0)t=Te(this,t,e,0),r=!ra(t)||t!==this._$AH&&t!==At,r&&(this._$AH=t);else{let n=t,l,d;for(t=i[0],l=0;l<i.length-1;l++)d=Te(this,n[a+l],e,l),d===At&&(d=this._$AH[l]),r||=!ra(d)||d!==this._$AH[l],d===u?t=u:t!==u&&(t+=(d??"")+i[l+1]),this._$AH[l]=d}r&&!s&&this.W(t)}W(t){t===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Oa=class extends Pe{constructor(){super(...arguments),this.type=3}W(t){this.element[this.name]=t===u?void 0:t}},Ta=class extends Pe{constructor(){super(...arguments),this.type=4}W(t){this.element.toggleAttribute(this.name,!!t&&t!==u)}},Pa=class extends Pe{constructor(t,e,a,s,i){super(t,e,a,s,i),this.type=5}_$AI(t,e=this){if((t=Te(this,t,e,0)??u)===At)return;let a=this._$AH,s=t===u&&a!==u||t.capture!==a.capture||t.once!==a.once||t.passive!==a.passive,i=t!==u&&(a===u||s);s&&this.element.removeEventListener(this.name,this,a),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Da=class{constructor(t,e,a){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(t){Te(this,t)}},Xl={q:Ds,J:de,Z:Is,F:1,G:wi,K:Ma,X:bi,Y:Te,tt:ja,st:Pe,it:Ta,et:Pa,ht:Oa,ot:Da},Ql=Ps.litHtmlPolyfillSupport;Ql?.(na,ja),(Ps.litHtmlVersions??=[]).push("3.3.3");var $i=(o,t,e)=>{let a=e?.renderBefore??t,s=a._$litPart$;if(s===void 0){let i=e?.renderBefore??null;a._$litPart$=s=new ja(t.insertBefore(ia(),i),i,void 0,e??{})}return s._$AI(o),s},Ls=globalThis;var _e=class extends be{constructor(){super(...arguments),this.renderOptions={host:this},this.rt=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this.rt=$i(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this.rt?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this.rt?.setConnected(!1)}render(){return At}};_e._$litElement$=!0,_e.finalized=!0,Ls.litElementHydrateSupport?.({LitElement:_e});var Jl=Ls.litElementPolyfillSupport;Jl?.({LitElement:_e});(Ls.litElementVersions??=[]).push("4.2.2");var{tt:Zl}=Xl,ci=o=>o,tc=o=>o===null||typeof o!="object"&&typeof o!="function";var di=(o,t)=>t===void 0?o?._$litType$!==void 0:o?._$litType$===t,ec=o=>o?._$litType$?.h!=null;var ki=o=>o.strings===void 0,pi=()=>document.createComment(""),xe=(o,t,e)=>{let a=o._$AA.parentNode,s=t===void 0?o._$AB:t._$AA;if(e===void 0){let i=a.insertBefore(pi(),s),r=a.insertBefore(pi(),s);e=new Zl(i,r,o,o.options)}else{let i=e._$AB.nextSibling,r=e._$AM,n=r!==o;if(n){let l;e._$AQ?.(o),e._$AM=o,e._$AP!==void 0&&(l=o._$AU)!==r._$AU&&e._$AP(l)}if(i!==s||n){let l=e._$AA;for(;l!==i;){let d=ci(l).nextSibling;ci(a).insertBefore(l,s),l=d}}}return e},ve=(o,t,e=o)=>(o._$AI(t,e),o),ac={},la=(o,t=ac)=>o._$AH=t,Es=o=>o._$AH,Ss=o=>{o._$AR(),o._$AA.remove()},Ai=o=>{o._$AR()};var Lt=o=>(...t)=>({_$litDirective$:o,values:t}),Kt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,a){this.nt=t,this._$AM=e,this.ct=a}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var oa=(o,t)=>{let e=o._$AN;if(e===void 0)return!1;for(let a of e)a._$AO?.(t,!1),oa(a,t);return!0},Ia=o=>{let t,e;do{if((t=o._$AM)===void 0)break;e=t._$AN,e.delete(o),o=t}while(e?.size===0)},Si=o=>{for(let t;t=o._$AM;o=t){let e=t._$AN;if(e===void 0)t._$AN=e=new Set;else if(e.has(o))break;e.add(o),ic(t)}};function sc(o){this._$AN!==void 0?(Ia(this),this._$AM=o,Si(this)):this._$AM=o}function oc(o,t=!1,e=0){let a=this._$AH,s=this._$AN;if(s!==void 0&&s.size!==0)if(t)if(Array.isArray(a))for(let i=e;i<a.length;i++)oa(a[i],!1),Ia(a[i]);else a!=null&&(oa(a,!1),Ia(a));else oa(this,o)}var ic=o=>{o.type==2&&(o._$AP??=oc,o._$AQ??=sc)},ca=class extends Kt{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,a){super._$AT(t,e,a),Si(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(oa(this,t),Ia(this))}setValue(t){if(ki(this.nt))this.nt._$AI(t,this);else{let e=[...this.nt._$AH];e[this.ct]=t,this.nt._$AI(e,this,0)}}disconnected(){}reconnected(){}};var Ra=class{constructor(t){this.lt=t}disconnect(){this.lt=void 0}reconnect(t){this.lt=t}deref(){return this.lt}},za=class{constructor(){this.ut=void 0,this.dt=void 0}get(){return this.ut}pause(){this.ut??=new Promise(t=>this.dt=t)}resume(){this.dt?.(),this.ut=this.dt=void 0}};var Fa=class extends ca{constructor(){super(...arguments),this.ft=new Ra(this),this.vt=new za}render(t,e){return At}update(t,[e,a]){if(this.isConnected||this.disconnected(),e===this.yt)return At;this.yt=e;let s=0,{ft:i,vt:r}=this;return(async(n,l)=>{for await(let d of n)if(await l(d)===!1)return})(e,async n=>{for(;r.get();)await r.get();let l=i.deref();if(l!==void 0){if(l.yt!==e)return!1;a!==void 0&&(n=a(n,s)),l.commitValue(n,s),s++}return!0}),At}commitValue(t,e){this.setValue(t)}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},Cp=Lt(Fa),Ep=Lt(class extends Fa{constructor(o){if(super(o),o.type!==2)throw Error("asyncAppend can only be used in child expressions")}update(o,t){return this.rt=o,super.update(o,t)}commitValue(o,t){t===0&&Ai(this.rt);let e=xe(this.rt);ve(e,o)}}),hi=o=>ec(o)?o._$litType$.h:o.strings,Mp=Lt(class extends Kt{constructor(o){super(o),this.bt=new WeakMap}render(o){return[o]}update(o,[t]){let e=di(this.gt)?hi(this.gt):null,a=di(t)?hi(t):null;if(e!==null&&(a===null||e!==a)){let s=Es(o).pop(),i=this.bt.get(e);if(i===void 0){let r=document.createDocumentFragment();i=$i(u,r),i.setConnected(!1),this.bt.set(e,i)}la(i,[s]),xe(i,void 0,s)}if(a!==null){if(e===null||e!==a){let s=this.bt.get(a);if(s!==void 0){let i=Es(s).pop();Ai(o),xe(o,void 0,i),la(o,[i])}}this.gt=t}else this.gt=void 0;return this.render(t)}});var Op=Lt(class extends Kt{constructor(o){if(super(o),o.type!==1||o.name!=="class"||o.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(o){return" "+Object.keys(o).filter(t=>o[t]).join(" ")+" "}update(o,[t]){if(this.wt===void 0){this.wt=new Set,o.strings!==void 0&&(this._t=new Set(o.strings.join(" ").split(/\s/).filter(a=>a!=="")));for(let a in t)t[a]&&!this._t?.has(a)&&this.wt.add(a);return this.render(t)}let e=o.element.classList;for(let a of this.wt)a in t||(e.remove(a),this.wt.delete(a));for(let a in t){let s=!!t[a];s===this.wt.has(a)||this._t?.has(a)||(s?(e.add(a),this.wt.add(a)):(e.remove(a),this.wt.delete(a)))}return At}}),rc={},Tp=Lt(class extends Kt{constructor(){super(...arguments),this.St=rc}render(o,t){return t()}update(o,[t,e]){if(Array.isArray(t)){if(Array.isArray(this.St)&&this.St.length===t.length&&t.every((a,s)=>a===this.St[s]))return At}else if(this.St===t)return At;return this.St=Array.isArray(t)?Array.from(t):t,this.render(t,e)}});var Pp=Lt(class extends Kt{constructor(){super(...arguments),this.key=u}render(o,t){return this.key=o,t}update(o,[t,e]){return t!==this.key&&(la(o),this.key=t),e}}),Ba=Lt(class extends Kt{constructor(o){if(super(o),o.type!==3&&o.type!==1&&o.type!==4)throw Error("The `live` directive is not allowed on child or event bindings");if(!ki(o))throw Error("`live` bindings can only contain a single expression")}render(o){return o}update(o,[t]){if(t===At||t===u)return t;let e=o.element,a=o.name;if(o.type===3){if(t===e[a])return At}else if(o.type===4){if(!!t===e.hasAttribute(a))return At}else if(o.type===1&&e.getAttribute(a)===t+"")return At;return la(o),t}});var qs=new WeakMap,Dp=Lt(class extends ca{render(o){return u}update(o,[t]){let e=t!==this.lt;return e&&this.$t(void 0),(e||this.Tt!==this.xt)&&(this.lt=t,this.Et=o.options?.host,this.$t(this.xt=o.element)),u}$t(o){if(this.lt!==void 0)if(this.isConnected||(o=void 0),typeof this.lt=="function"){let t=this.Et??globalThis,e=qs.get(t);e===void 0&&(e=new WeakMap,qs.set(t,e)),e.get(this.lt)!==void 0&&this.lt.call(this.Et,void 0),e.set(this.lt,o),o!==void 0&&this.lt.call(this.Et,o)}else this.lt.value=o}get Tt(){return typeof this.lt=="function"?qs.get(this.Et??globalThis)?.get(this.lt):this.lt?.value}disconnected(){this.Tt===this.xt&&this.$t(void 0)}reconnected(){this.$t(this.xt)}}),ui=(o,t,e)=>{let a=new Map;for(let s=t;s<=e;s++)a.set(o[s],s);return a},Ut=Lt(class extends Kt{constructor(o){if(super(o),o.type!==2)throw Error("repeat() can only be used in text expressions")}Ct(o,t,e){let a;e===void 0?e=t:t!==void 0&&(a=t);let s=[],i=[],r=0;for(let n of o)s[r]=a?a(n,r):r,i[r]=e(n,r),r++;return{values:i,keys:s}}render(o,t,e){return this.Ct(o,t,e).values}update(o,[t,e,a]){let s=Es(o),{values:i,keys:r}=this.Ct(t,e,a);if(!Array.isArray(s))return this.Pt=r,i;let n=this.Pt??=[],l=[],d,p,h=0,m=s.length-1,f=0,b=i.length-1;for(;h<=m&&f<=b;)if(s[h]===null)h++;else if(s[m]===null)m--;else if(n[h]===r[f])l[f]=ve(s[h],i[f]),h++,f++;else if(n[m]===r[b])l[b]=ve(s[m],i[b]),m--,b--;else if(n[h]===r[b])l[b]=ve(s[h],i[b]),xe(o,l[b+1],s[h]),h++,b--;else if(n[m]===r[f])l[f]=ve(s[m],i[f]),xe(o,s[h],s[m]),m--,f++;else if(d===void 0&&(d=ui(r,f,b),p=ui(n,h,m)),d.has(n[h]))if(d.has(n[m])){let y=p.get(r[f]),_=y!==void 0?s[y]:null;if(_===null){let g=xe(o,s[h]);ve(g,i[f]),l[f]=g}else l[f]=ve(_,i[f]),xe(o,s[h],_),s[y]=null;f++}else Ss(s[m]),m--;else Ss(s[h]),h++;for(;f<=b;){let y=xe(o,l[b+1]);ve(y,i[f]),l[f++]=y}for(;h<=m;){let y=s[h++];y!==null&&Ss(y)}return this.Pt=r,la(o,l),At}}),qi="important",nc=" !"+qi,Ip=Lt(class extends Kt{constructor(o){if(super(o),o.type!==1||o.name!=="style"||o.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(o){return Object.keys(o).reduce((t,e)=>{let a=o[e];return a==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${a};`},"")}update(o,[t]){let{style:e}=o.element;if(this.Mt===void 0)return this.Mt=new Set(Object.keys(t)),this.render(t);for(let a of this.Mt)t[a]==null&&(this.Mt.delete(a),a.includes("-")?e.removeProperty(a):e[a]=null);for(let a in t){let s=t[a];if(s!=null){this.Mt.add(a);let i=typeof s=="string"&&s.endsWith(nc);a.includes("-")||i?e.setProperty(a,i?s.slice(0,-11):s,i?qi:""):e[a]=s}}return At}}),Rp=Lt(class extends Kt{constructor(o){if(super(o),o.type!==2)throw Error("templateContent can only be used in child bindings")}render(o){return this.At===o?At:(this.At=o,document.importNode(o.content,!0))}}),Le=class extends Kt{constructor(t){if(super(t),this.gt=u,t.type!==2)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===u||t==null)return this.kt=void 0,this.gt=t;if(t===At)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.gt)return this.kt;this.gt=t;let e=[t];return e.raw=e,this.kt={_$litType$:this.constructor.resultType,strings:e,values:[]}}};Le.directiveName="unsafeHTML",Le.resultType=1;var zp=Lt(Le);var da=class extends Le{};da.directiveName="unsafeSVG",da.resultType=2;var rt=Lt(da),mi=o=>!tc(o)&&typeof o.then=="function",fi=1073741823;var Ms=class extends ca{constructor(){super(...arguments),this.Ot=fi,this.Ut=[],this.ft=new Ra(this),this.vt=new za}render(...t){return t.find(e=>!mi(e))??At}update(t,e){let a=this.Ut,s=a.length;this.Ut=e;let i=this.ft,r=this.vt;this.isConnected||this.disconnected();for(let n=0;n<e.length&&!(n>this.Ot);n++){let l=e[n];if(!mi(l))return this.Ot=n,l;n<s&&l===a[n]||(this.Ot=fi,s=0,Promise.resolve(l).then(async d=>{for(;r.get();)await r.get();let p=i.deref();if(p!==void 0){let h=p.Ut.indexOf(l);h>-1&&h<p.Ot&&(p.Ot=h,p.setValue(d))}}))}return At}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},Fp=Lt(Ms);var lc=Symbol.for(""),cc=o=>{if(o?.r===lc)return o?._$litStatic$};var gi=new Map,Ci=o=>(t,...e)=>{let a=e.length,s,i,r=[],n=[],l,d=0,p=!1;for(;d<a;){for(l=t[d];d<a&&(i=e[d],(s=cc(i))!==void 0);)l+=s+t[++d],p=!0;d!==a&&n.push(i),r.push(l),d++}if(d===a&&r.push(t[a]),p){let h=r.join("$$lit$$");(t=gi.get(h))===void 0&&(r.raw=r,gi.set(h,t=r)),e=n}return o(t,...e)},Lp=Ci(c),Np=Ci(Fs);window.litDisableBundleWarning||console.warn("Lit has been loaded from a bundle that combines all core features into a single file. To reduce transfer size and parsing cost, consider using the `lit` npm package directly in your project.");var X={"panel-left-close":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/>',"panel-left-open":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>',"settings-2":'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',clapperboard:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 01-2 2H5a2 2 0 01-2-2Z"/>',activity:'<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',"toggle-right":'<circle cx="15" cy="12" r="3"/><rect width="20" height="14" x="2" y="5" rx="7"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',smartphone:'<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',contrast:'<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/>',"chart-pie":'<path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"/><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>',list:'<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',"calendar-off":'<path d="M4.2 4.2A2 2 0 0 0 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.82-1.18" /><path d="M21 15.5V6a2 2 0 0 0-2-2H9.5" /><path d="M16 2v4" /><path d="M3 10h7" /><path d="M21 10h-5.5" /><path d="m2 2 20 20" />',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',"layout-list":'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/><path d="M14 4h7"/><path d="M14 9h7"/><path d="M14 15h7"/><path d="M14 20h7"/>',menu:'<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',sunrise:'<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',search:'<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',ban:'<circle cx="12" cy="12" r="10"/><path d="M4.929 4.929 19.07 19.071"/>',paperclip:'<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',calendar:'<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>',"calendar-clock":'<path d="M16 14v2.2l1.6 1"/><path d="M16 2v3"/><path d="M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338"/><path d="M3 9h5.859"/><path d="M8 2v3"/><circle cx="16" cy="16" r="6"/>',"calendar-days":'<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',"list-checks":'<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',"list-todo":'<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><rect x="3" y="4" width="6" height="6" rx="1"/>',"shopping-cart":'<path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"/><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"/><circle cx="18" cy="20" r="2"/><circle cx="8" cy="20" r="2"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',download:'<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',package:'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/>',"door-open":'<path d="M11 20H2"/><path d="M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"/><path d="M11 4H8a2 2 0 0 0-2 2v14"/><path d="M14 12h.01"/><path d="M22 20h-3"/>',"hard-hat":'<path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M14 6a6 6 0 0 1 6 6v3"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><rect x="2" y="15" width="20" height="4" rx="1"/>',house:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',"book-open":'<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/>',lightbulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',gift:'<path d="M12 7v14"/><path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"/><rect x="3" y="7" width="18" height="4" rx="1"/>',plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',pill:'<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',dumbbell:'<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/>',briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',cpu:'<path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',leaf:'<path d="M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20"/><path d="M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13"/>',car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',dog:'<path d="M11.25 16.25h1.5L12 17z"/><path d="M16 14v.5"/><path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309"/><path d="M8 14v.5"/><path d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"/>',cat:'<path d="M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z"/><path d="M8 14v.5"/><path d="M16 14v.5"/><path d="M11.25 16.25h1.5L12 17l-.75-.75Z"/>',shirt:'<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',headphones:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',"gamepad-2":'<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>',baby:'<path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M15 12h.01"/><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/><path d="M9 12h.01"/>',"message-circle":'<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',send:'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',sparkles:'<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',ellipsis:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',"grip-vertical":'<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>',trash:'<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"sliders-horizontal":'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',"external-link":'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',"eye-off":'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',moon:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',"sun-moon":'<path d="M12 2v2"/><path d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715"/><path d="M16 12a4 4 0 0 0-4-4"/><path d="m19 5-1.256 1.256"/><path d="M20 12h2"/>',"undo-2":'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',"arrow-right-left":'<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',palette:'<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',"git-fork":'<circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"/><path d="M12 12v3"/>',inbox:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',"circle-check":'<circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/>',"brush-cleaning":'<path d="m16 22-1-4"/><path d="M19 14a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2h-3a1 1 0 0 1-1-1V4a2 2 0 0 0-4 0v5a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1"/><path d="M19 14H5l-1.973 6.767A1 1 0 0 0 4 22h16a1 1 0 0 0 .973-1.233z"/><path d="m8 22 1-4"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"folder-git-2":'<path d="M18 19a5 5 0 0 1-5-5v8"/><path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"/><circle cx="13" cy="12" r="2"/><circle cx="20" cy="19" r="2"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',tv:'<path d="m17 2-5 5-5-5"/><rect width="20" height="15" x="2" y="7" rx="2"/>',lamp:'<path d="M12 12v6"/><path d="M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"/><path d="M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"/>',hammer:'<path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/>',"flower-2":'<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"/><circle cx="12" cy="8" r="2"/><path d="M12 10v12"/><path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"/><path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"/>',"graduation-cap":'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',flame:'<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>',zap:'<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/>',"clipboard-list":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',"circle-alert":'<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',"arrow-up-right":'<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',"party-popper":'<path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"/><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"/>',"notebook-pen":'<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',pin:'<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',"square-check-big":'<path d="M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344"/><path d="m9 11 3 3L22 4"/>',"list-plus":'<path d="M16 5H3"/><path d="M11 12H3"/><path d="M16 19H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>',flag:'<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',"wifi-off":'<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',"clipboard-paste":'<path d="M11 14h10"/><path d="M16 4h2a2 2 0 0 1 2 2v1.344"/><path d="m17 18 4-4-4-4"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113"/><rect x="8" y="2" width="8" height="4" rx="1"/>',images:'<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/>',mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',"scan-text":'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8h8"/><path d="M7 12h10"/><path d="M7 16h6"/>',camera:'<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',"loader-circle":'<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',"message-square-text":'<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/>',upload:'<path d="M12 3v12" /><path d="m17 8-5-5-5 5" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />',archive:'<rect width="20" height="5" x="2" y="3" rx="1" /><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" /><path d="M10 12h4" />',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1" /><path d="M4 8v11a2 2 0 0 0 2 2h2" /><path d="M20 8v11a2 2 0 0 1-2 2h-2" /><path d="m9 15 3-3 3 3" /><path d="M12 12v9" />',sheet:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><line x1="3" x2="21" y1="9" y2="9" /><line x1="3" x2="21" y1="15" y2="15" /><line x1="9" x2="9" y1="9" y2="21" /><line x1="15" x2="15" y1="9" y2="21" />',braces:'<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" /><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />',"clock-fading":'<path d="M12 2a10 10 0 0 1 7.38 16.75" /><path d="M12 6v6l4 2" /><path d="M2.5 8.875a10 10 0 0 0-.5 3" /><path d="M2.83 16a10 10 0 0 0 2.43 3.4" /><path d="M4.636 5.235a10 10 0 0 1 .891-.857" /><path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />',info:'<circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />',trophy:'<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" /><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" /><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" /><path d="M4 22h16" /><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" /><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />',blocks:'<path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" /><rect x="14" y="2" width="8" height="8" rx="1" />',layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',receipt:'<path d="M12 17V7"/><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/>',hourglass:'<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',"user-round":'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>'};var Ei="https://github.com/diegozapella63",dc=[["CronologIA","cronologia-ha","calendar-days","Agenda da fam\xEDlia, rem\xE9dios, rotinas e placar."],["ResolvIA","resolvia-ha","list-checks","Listas de tarefas com prazos, pontos e repeti\xE7\xE3o."],["GerencIA","gerencia-ha","wallet","Finan\xE7as da casa: caixa, cart\xF5es e investimentos."],["InventarIA","inventario-ha","package","Invent\xE1rio da casa: c\xF4modos, itens e valores."],["EconomIA","economia-ha","receipt","Lista de compras com o melhor pre\xE7o perto de casa."],["MemorIA","memoria-ha","book-open","Cadernos de anota\xE7\xE3o que abrem na hora certa."],["OdisseIA","odisseia","clapperboard","Filmes, s\xE9ries, jogos e livros da casa."],["CorrerIA","correria-ha","message-circle","Pergunte e pe\xE7a a qualquer app, na Conversa ou no WhatsApp."]],pe=o=>c`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X.info)}</svg>`,pc=o=>c`<span class="ab-wm">${o.slice(0,-2)}<span>${o.slice(-2)}</span></span>`,Mi=(o,t,e)=>c`<a class=${e} href=${o} target="_blank" rel="noopener">${t}</a>`,hc=o=>{let t=String(o).split("**");return t.length%2?t.map((e,a)=>a%2?c`<b>${e}</b>`:e):o},Oi=o=>c`<h3 class="nov-v">Versão ${o.versao}</h3>
  <ul class="nov-l">
    ${o.itens.map(t=>c`<li>${hc(t)}</li>`)}
  </ul>`,uc=o=>{let t=o.currentTarget.parentElement.classList.toggle("fechado");o.currentTarget.setAttribute("aria-expanded",String(!t))};function mc(o){let[t,...e]=o||[];return t?c`<div class="panel about-nov">
    <div class="mais-head"><span class="mais-ic" aria-hidden="true">${pe("megaphone")}</span><h2>Novidades da versão</h2></div>
    ${Oi(t)}
    ${e.length?c`<div class="nov-antes fechado">
          <button type="button" class="agrupar-l" tabindex="-1" aria-expanded="false" @click=${uc}>${pe("archive-restore")}<span>Versões anteriores</span>${pe("chevron-down")}</button>
          <div class="nov-velhas">${e.map(Oi)}</div>
        </div>`:""}
  </div>`:""}function Ti({app:o,version:t,novidades:e}){return c`<div class="about">
    <div class="dobrar-linha"><button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".about" data-min="1" hidden></button></div>
    <div class="about-hero">
      <span class="ab-mark" aria-hidden="true">${pe("zap")}</span>
      <h2 class="ab-name">Correr<span>IA</span> Code</h2>
      <p class="ab-what">desenvolvimento de softwares</p>
      <p class="ab-tag">Feito na correria, rodado pela IA.</p>
    </div>

    ${mc(e)}

    <div class="panel about-why">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${pe("hourglass")}</span><h2>Por que CorrerIA?</h2></div>
      <p>Porque eu sou um programador sem tempo: vivo na correria. Então eu uso a IA para rodar tudo isso aqui. Ela escreve, testa e publica; eu dou as ideias e reclamo dos botões tortos.</p>
    </div>

    <div class="panel">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${pe("layers")}</span><h2>Os apps</h2></div>
      <ul class="about-apps" aria-label="Os apps">
        ${dc.map(([a,s,i,r])=>c`<li>
            ${Mi(`${Ei}/${s}`,c`<span class="mais-ic" aria-hidden="true">${pe(i)}</span>
                <span class="mb"><b class="ab-app">${pc(a)}${a===o?c`<em class="ab-here">Este app · v${t}</em>`:""}</b><span>${r}</span></span>
                ${pe("external-link")}`,`ab-row${a===o?" here":""}`)}
          </li>`)}
      </ul>
    </div>

    ${Mi(Ei,c`${pe("external-link")}Meu GitHub`,"btn primary ab-github")}
  </div>`}var Pi=La`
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
  .nov-v {
    margin: 0 0 8px;
    color: var(--rv-muted);
    font-size: 14px;
    font-weight: 500;
    line-height: 1.3;
  }
  .nov-l {
    display: grid;
    gap: 8px;
    margin: 0;
    padding: 0 0 0 20px;
    font-size: 15px;
    line-height: 1.55;
  }
  .nov-l li::marker {
    color: var(--rv-accent-ink);
  }
  .nov-antes {
    margin: 12px 0 10px;
  }
  .about-nov > .nov-l:last-child {
    margin-bottom: 20px;
  }
  .nov-antes > .agrupar-l {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-height: 40px;
    padding: 0 2px;
    border: 0;
    background: none;
    color: var(--rv-text);
    font: inherit;
    font-size: 15px;
    font-weight: 500;
    line-height: 1.2;
    text-align: left;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .nov-antes > .agrupar-l > .i {
    flex: none;
    width: 18px;
    height: 18px;
    color: var(--rv-accent-ink);
  }
  .nov-antes > .agrupar-l > .i:last-child {
    margin-left: auto;
    color: var(--rv-muted);
    transition: transform 0.2s;
  }
  .nov-antes.fechado > .agrupar-l > .i:last-child {
    transform: rotate(-90deg);
  }
  .nov-velhas {
    display: grid;
    padding-top: 8px;
  }
  .nov-velhas > .nov-l + .nov-v {
    margin-top: 18px;
  }
  .nov-velhas > .nov-l:last-child {
    margin-bottom: 10px;
  }
  .nov-antes.fechado > .nov-velhas {
    display: none;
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
`;var Ns=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X.star||"")}</svg>`,fc=3e4,gc="O que voc\xEA escreve aqui a IA lembra em toda conversa, em todos os apps.";function vc(o){let t=/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(o&&o.em||"");return[t?`${t[3]}/${t[2]}/${t[1]} ${t[4]}:${t[5]}`:"",o&&o.app,o&&o.quem].filter(Boolean).join(" \xB7 ")}var Di=`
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
`,Ii=o=>class extends o{_memoriaIaLoad(t=Date.now()){this._memIaAt&&t-this._memIaAt<fc||(this._memIaAt=t,this._memIa===void 0&&(this._memIa=null),this._memoriaIaDo("get"))}async _memoriaIaDo(t,e={}){try{let a=await this._memoriaIaCall(t,e);this._memIa={lista:Array.isArray(a&&a.lista)?a.lista:[],max:a&&a.max||60}}catch(a){return t!=="get"&&this._showToast(a&&a.message||"N\xE3o consegui salvar"),!1}return this.requestUpdate(),!0}async _memoriaIaAdd(){let t=this.renderRoot&&this.renderRoot.querySelector("#mem-ia-texto");t&&await this._memoriaIaDo("add",{texto:t.value})&&(t.value="",this._showToast("A IA vai lembrar"))}async _memoriaIaDel(t){await this._memoriaIaDo("del",{frase:t})&&this._showToast("Apagado da mem\xF3ria")}_renderMemoriaIa(){this._memoriaIaLoad();let t=this._memIa&&this._memIa.lista||[],e=this._casa?t.filter(a=>this._casa("mem",a.texto,a.app||"",a.quem||"")):t;return c`<div class="panel mem-ia" id="memoria-ia">
        ${this._secHead("sparkles","Mem\xF3ria da IA",gc)}
        <div class="mem-campo">
          <label class="label" for="mem-ia-texto">${Ns("star","lbl-ic")}O que lembrar</label>
          <textarea id="mem-ia-texto" rows="1" maxlength="240" placeholder="O café é sempre o da marca azul" aria-label="O que lembrar"></textarea>
        </div>
        <div class="ai-actions"><button class="btn nova" id="mem-ia-salvar" @click=${()=>this._memoriaIaAdd()}>${Ns("plus")}Adicionar na memória</button></div>
        ${t.length>1&&this._buscaCampo?this._buscaCampo("mem","Procurar na mem\xF3ria",!e.length):u}
        ${e.length?c`<ul class="mem-lista">${e.map(a=>c`<li><span><b>${a.texto}</b><small>${vc(a)}</small></span><button class="mem-del" tabindex="-1" aria-label="Apagar" @click=${()=>this._memoriaIaDel(a.id)}>${Ns("trash")}</button></li>`)}</ul>`:u}
      </div>`}};var Ha=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X.star||"")}</svg>`,Ne=o=>String(o??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),Ri=`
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
`,je=o=>typeof o=="boolean"?o:typeof matchMedia=="function"&&!matchMedia("(min-width: 1000px)").matches,js=(o,t,e)=>typeof window<"u"&&typeof window.realcarBusca=="function"?window.realcarBusca(o,t,e):0,Bs="Nada com esse nome. Tente outra palavra.",he=(o,t)=>o instanceof TypeError||o&&o.code==="disconnected"?"Sem conex\xE3o com o Home Assistant.":`O ${t} n\xE3o respondeu.`,we=(o,t)=>c`<div class="panel nao-veio" role="status"><p>${o}</p><button type="button" class="btn outline" @click=${t}>${Ha("rotate-ccw")}Tentar de novo</button></div>`,pa=(o,t)=>{let e=Ne(o);return Ne(t).split(" ").every(a=>e.includes(a))},bc=150,xc=o=>[...o.children].flatMap(t=>t.classList.contains("cfg-junto")?[...t.children]:[t]);function _c(o){o.classList.toggle("mos-um",xc(o).filter(t=>t.getClientRects().length>0).length<2)}var zi=o=>class extends o{_buscando(t){return!!this._busca&&!!Ne(this._busca[t])}_casa(t,...e){return!this._buscando(t)||pa(e.join(" "),this._busca[t])}_buscaCampo(t,e,a=!1,s=u){let i=this._busca&&this._busca[t]||"",r=c`<div class="busca-rapida">${Ha("search")}<input id=${`busca-${t}`} type="search" autocomplete="off" enterkeyhint="search" placeholder="Procurar" aria-label=${e}
          .value=${i} @input=${n=>this._busca={...this._busca||{},[t]:n.target.value}}
          @keydown=${n=>{n.key==="Escape"&&i&&(n.stopPropagation(),this._buscaLimpar(t))}} />${t==="mem"?u:c`<kbd aria-hidden="true">/</kbd>`}
        ${i?c`<button type="button" class="busca-x" aria-label="Limpar a busca" @click=${()=>this._buscaLimpar(t)}>${Ha("x")}</button>`:u}</div>`;return c`${s===u?r:c`<div class="busca-linha">${r}${s}</div>`}
        ${a&&this._buscando(t)?this._buscaNada(t):u}`}_buscaNada(t,e="",a=()=>this._buscaLimpar(t)){return c`<div class="busca-nada" role="status" id=${e||u} ?hidden=${!!e}><p>${Bs}</p><button type="button" class="btn outline" @click=${a}>${Ha("x")}Limpar</button></div>`}_buscaLimpar(t){let e={...this._busca||{}};delete e[t],this._busca=e}_buscaSaiu(){this._busca&&Object.keys(this._busca).length&&(this._busca={}),clearTimeout(this._realceT),this._realceQ="",js(null,"")}_realcarDepois(t=""){let e=Ne(t)?t:Object.values(this._busca||{}).find(a=>Ne(a))||"";if(clearTimeout(this._realceT),!Ne(e)){this._realceQ&&(this._realceQ="",js(null,""));return}this._realceT=setTimeout(()=>{this._realceQ=e,js(this.renderRoot,e)},bc)}_cfgPares(){this._cfgParesRaf||!this.renderRoot?.querySelector(".cfg-pares")||(this._cfgParesRaf=requestAnimationFrame(()=>{if(this._cfgParesRaf=0,this.renderRoot)for(let t of this.renderRoot.querySelectorAll(".cfg-pares"))_c(t)}))}_buscaCartoes(t,e){let a=[...t.querySelectorAll(".panel")].filter(i=>!i.parentElement.closest(".panel")),s=!1;for(let i of a)!this._buscando(e)||pa(i.textContent,this._busca[e])?(i.removeAttribute("data-busca-fora"),s=!0):i.setAttribute("data-busca-fora","");return s}};var Hs=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X.star||"")}</svg>`,wc=/(Q|More|Adding|Busy|Open|Shut)$|^(busy|err|erro|step|rec|shut|aberto|loading)$/,Li=`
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
`,Fi=(o,t)=>JSON.stringify(t.map(e=>o?o[e]:void 0)),Ni=o=>class extends o{_guardaAbriu(){let t=this._form;if(!this._sheet||!t||!this._guardaSalvar(this._sheet)){this._guarda=null;return}let e=Object.keys(t).filter(a=>!wc.test(a));this._guarda={sheet:this._sheet,chaves:e,sinal:Fi(t,e)},this._sair=!1}_mudou(){let t=this._guarda;return!!(t&&this._sheet===t.sheet&&this._form&&Fi(this._form,t.chaves)!==t.sinal)}_fechar(){if(this._mudou()){this._sair=!0,this.requestUpdate();return}this._closeSheet()}_guardaPop(){return this._guardaPula?(this._guardaPula=!1,this.requestUpdate(),!0):this._mudou()?this._sair?(this._sair=!1,this._guarda=null,!1):(this._guardaPula=!0,this._sair=!0,history.forward(),setTimeout(()=>{this._guardaPula&&(this._guardaPula=!1,this.requestUpdate())},800),!0):!1}_sairDescartar(){this._sair=!1,this._guarda=null,this._closeSheet()}async _sairSalvar(){this._sair=!1;let t=this._guardaSalvar(this._sheet);this.requestUpdate(),t&&typeof this[t]=="function"&&await this[t]()}_renderSair(){return!this._sair||!this._mudou()?u:c`<div class="sair-fundo" @click=${t=>{t.target===t.currentTarget&&(this._sair=!1,this.requestUpdate())}}>
        <div class="sair-caixa" role="alertdialog" aria-modal="true" aria-labelledby="sair-t">
          <div class="sair-cab"><span class="ic">${Hs("circle-alert")}</span><h2 id="sair-t">Salvar as mudanças?</h2></div>
          <p>Você mudou e não salvou.</p>
          <div class="sair-bts">
            <button class="sair-descartar" @click=${()=>this._sairDescartar()}>${Hs("x")}Descartar</button>
            <button class="sair-salvar" @click=${()=>this._sairSalvar()}>${Hs("check")}Salvar</button>
          </div>
        </div>
      </div>`}};var Ua=o=>c`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o])}</svg>`,Va=o=>String(o).padStart(2,"0"),yc=o=>{let t=new Date(o);return`${Va(t.getDate())}/${Va(t.getMonth()+1)}/${t.getFullYear()}, ${Va(t.getHours())}:${Va(t.getMinutes())}`},ji=o=>class extends o{_dadosMudou(t){!t&&!this._dados||(this._dados=t,this.requestUpdate())}_dadosNaoAbriu(){return!!(this._dados&&this._dados.nao_abriu)}_administra(){return!0}_dadosFaixa(){let t=this._dados||{},e=t.nao_abriu?"O que voc\xEA mudar agora n\xE3o fica guardado: os dados n\xE3o abriram.":t.falha==="cheio"?"O disco do Home Assistant est\xE1 cheio: o que voc\xEA mudar agora n\xE3o fica guardado. Apague backups antigos em Configura\xE7\xF5es \u203A Sistema \u203A Backups.":t.falha?"N\xE3o consegui guardar o que mudou. Tento de novo sozinho.":"";return e?c`<div class="offline" role="alert">${Ua("triangle-alert")}<span>${e}</span></div>`:u}_dadosCard(t=!1){let e=this._dados||{},a=this._administra(),s=i=>this._secHead("triangle-alert","Os dados n\xE3o abriram",i);return e.nao_abriu?c`<div class="panel dados-aviso">
          ${s(`N\xE3o consegui abrir os dados guardados. Nada foi apagado. ${a?"Restaure um backup ou importe um arquivo.":"Quem administra o Home Assistant pode restaurar uma vers\xE3o."}${t?" At\xE9 l\xE1, o Exportar e o Criar backup ficam desligados, para n\xE3o guardar uma casa vazia.":""}`)}
          ${t||!a?u:c`<div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openBackups()}>${Ua("archive-restore")}Ver backups</button></div>`}
        </div>`:!e.voltou||t?u:c`<div class="panel dados-aviso">
        ${s(`O arquivo dos dados estragou. Voltei \xE0 vers\xE3o de ${yc(e.voltou)}. O que mudou depois dela se perdeu.`)}
        <div class="btn-row sec-actions ${a?"two":""}">
          <button class="btn outline sm" @click=${()=>this._dadosEntendi()}>${Ua("check")}Entendi</button>
          ${a?c`<button class="btn outline sm" @click=${()=>this._openVersions()}>${Ua("archive-restore")}Ver versões</button>`:u}
        </div>
      </div>`}_dadosEntendido(){return this.api.dadosEntendi()}async _dadosEntendi(){try{await this._dadosEntendido()}catch(t){this._showToast(t.message)}}},Bi=`
  .dados-aviso .mais-ic { background: var(--rv-late-soft); color: var(--rv-late); }
  .dados-aviso .sec-actions { display: grid; grid-template-columns: 1fr; gap: 8px; }
  .dados-aviso .sec-actions.two { grid-template-columns: 1fr 1fr; }
  .dados-aviso .sec-actions .btn { width: 100%; min-width: 0; min-height: 50px; padding: 0 10px; font-size: 15px; justify-content: center; }
  @media (min-width: 1000px) {
    .dados-aviso .sec-actions { grid-template-columns: 280px; justify-content: end; }
    .dados-aviso .sec-actions.two { grid-template-columns: 280px 280px; }
    .cfg-pares .dados-aviso { grid-column: 1 / -1; } /* na aba Dados, a largura toda: \xE9 sobre os cart\xF5es de baixo */
  }
`;var Hi=o=>c`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o])}</svg>`,Us=(o,t=[])=>c`<div class="panel comeco"><div>
  <div class="mais-head"><span class="mais-ic" aria-hidden="true">${Hi("flag")}</span><h2>Vamos começar</h2></div>
  <p class="panel-lead">${o}</p>
  ${t.length?c`<div class="comeco-acts">${t.map(([e,a,s,i="outline"])=>c`<button type="button" class="btn ${i}" @click=${s}>${Hi(e)}${a}</button>`)}</div>`:u}
</div></div>`,Ui=`
  .comeco .panel-lead { margin: 0 0 16px; }
  .comeco-acts { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; padding-bottom: 16px; }
  .comeco-acts > .btn { width: 100%; min-width: 0; margin: 0; }
  @media (min-width: 1000px) {
    .comeco-acts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .comeco-acts:not(.sc-linha) > :first-child:nth-last-child(odd) { grid-column: 1 / -1; }
  }
`;var Vi=["item","lista"];function $c(o){let t;try{t=new URL(o)}catch{return null}let e=String(t.searchParams.get("novo")||"").trim().slice(0,40),a=String(t.searchParams.get("equipamento")||"").trim(),s=String(t.searchParams.get("editar")||"").trim().slice(0,255),i=String(t.searchParams.get("lista")||"").trim();return e?{tipo:e,janela:t.searchParams.get("janela")==="1",.../^[A-Za-z0-9_.:-]{1,80}$/.test(a)?{equip:a}:{},...s&&/^todo\.[a-z0-9_]{1,80}$/.test(i)?{editar:s,lista:i}:{}}:null}function kc(o,t=window){if(!t||!t.parent||t.parent===t)return!1;try{return t.parent.postMessage(o,t.location.origin),!0}catch{return!1}}function Ac(o,t=window){let e=a=>{a.source!==t.parent||a.origin!==t.location.origin||!a.data||a.data.novo!=="fechar"||o(a.data)};return t.addEventListener("message",e),()=>t.removeEventListener("message",e)}var ha=o=>{if(o==null)return null;try{return structuredClone(o)}catch{return JSON.parse(JSON.stringify(o))}};function Sc(o=window){let t=o.history;if(t.__naMemoria)return t.__naMemoria;let e=[ha(t.state)],a=0,s=()=>{let n=ha(e[a]);setTimeout(()=>{let l=o.PopStateEvent;o.dispatchEvent(typeof l=="function"?new l("popstate",{state:n}):Object.assign(new o.Event("popstate"),{state:n}))},0)},i=n=>{let l=a+n;!n||l<0||l>=e.length||(a=l,s())},r={get pos(){return a},get tamanho(){return e.length}};return Object.defineProperty(t,"state",{configurable:!0,get:()=>ha(e[a])}),t.pushState=n=>{e.splice(a+1,e.length,ha(n)),a=e.length-1},t.replaceState=n=>{e[a]=ha(n)},t.back=()=>i(-1),t.forward=()=>i(1),t.go=(n=0)=>i(Number(n)||0),t.__naMemoria=r,r}var Wi=o=>class extends o{_janelaLer(t=window){let e=$c(t.location.href);this._janelaWin=t,this._janela=e&&e.janela?{tipo:e.tipo,fase:"abrindo",ultimo:null,salvando:!1,equip:e.equip||"",editar:e.editar||"",lista:e.lista||""}:null,this._janela&&(this._janela.hist=Sc(t),t.document&&t.document.documentElement.setAttribute("data-janela",""))}_janelaAvisa(t){this._janela&&(this._janela.ultimo=t),kc(t,this._janelaWin)}async _janelaComeca(){let t=this._janela;if(t){if(this._paraOrdens=Ac(()=>this._janelaOrdem(),this._janelaWin),!Vi.includes(t.tipo)){t.fase="fim",this._janelaAvisa({novo:"fechou",tipo:t.tipo,erro:"tipo"});return}await this._novoPronto(),t.fase==="abrindo"&&(this._novoAbre(t.tipo),this._sheet||(t.fase="vazia"),this.requestUpdate())}}async _novoPeloCaminho(t){return Vi.includes(t)?(await this._novoPronto(),this._novoAbre(t),!0):!1}_janelaVer(){let t=this._janela;t&&(t.fase==="abrindo"&&this._sheet||t.fase==="vazia"&&!t.ultimo?(t.fase==="abrindo"&&(t.fase="aberta"),this._janelaAvisa({novo:"pronto",tipo:t.tipo})):t.fase==="aberta"&&!this._sheet&&!t.salvando&&(t.fase="fim",this._janelaAvisa({novo:"fechou",tipo:t.tipo})))}_janelaOrdem(){let t=this._janela;if(!t.salvando){if(t.fase==="fim")return this._janelaAvisa(t.ultimo);if(t.fase==="aberta"&&this._sheet){t.hist.pos>0?this._janelaWin.history.back():this._fechar();return}t.fase="fim",this._janelaAvisa({novo:"fechou",tipo:t.tipo}),this.requestUpdate()}}_janelaAdicionou(t){let e=this._janela;e&&this._janelaAvisa(t?{novo:"adicionado",tipo:e.tipo,nome:t}:{novo:"adicionado",tipo:e.tipo})}_janelaSalva(){this._janela&&(this._janela.salvando=!0)}_janelaSalvou(t,e,a){let s=this._janela;return s?(s.salvando=!1,t?(s.fase="fim",this._janelaAvisa(e?{novo:"salvo",tipo:s.tipo,nome:e}:{novo:"salvo",tipo:s.tipo})):a(),this.requestUpdate(),!0):!1}};var Yi=o=>String(o).padStart(2,"0"),Ws=o=>`${o.getFullYear()}-${Yi(o.getMonth()+1)}-${Yi(o.getDate())}`,Gi=o=>{let[t,e,a]=String(o).slice(0,10).split("-").map(Number);return new Date(t,e-1,a)},Ki=/^\d{4}-\d{2}-\d{2}/,qc=[["01-01","Confraterniza\xE7\xE3o mundial"],["04-21","Tiradentes"],["05-01","Dia do trabalho"],["09-07","Independ\xEAncia do Brasil"],["10-12","Nossa Senhora Aparecida"],["11-02","Finados"],["11-15","Proclama\xE7\xE3o da Rep\xFAblica"],["11-20","Dia da consci\xEAncia negra"],["12-25","Natal"]],Cc=[[-48,"Carnaval"],[-47,"Carnaval"],[-2,"Sexta-feira Santa"],[0,"P\xE1scoa"],[60,"Corpus Christi"]];function Ec(o){let t=o%19,e=Math.floor(o/100),a=o%100,s=(19*t+e-Math.floor(e/4)-Math.floor((e-Math.floor((e+8)/25)+1)/3)+15)%30,i=(32+2*(e%4)+2*Math.floor(a/4)-s-a%4)%7,r=Math.floor((t+11*s+22*i)/451),n=s+i-7*r+114;return Ws(new Date(o,Math.floor(n/31)-1,n%31+1))}var Vs=new Map;function Mc(o){if(!Vs.has(o)){let t=Gi(Ec(o)),e={};for(let[a,s]of Cc)e[Ws(new Date(t.getFullYear(),t.getMonth(),t.getDate()+a))]=s;for(let[a,s]of qc)(a!=="11-20"||o>=2024)&&(e[`${o}-${a}`]=s);Vs.set(o,Object.fromEntries(Object.entries(e).sort(([a],[s])=>a.localeCompare(s))))}return Vs.get(o)}var Wa={};function Ys(o){Wa={};for(let[t,e]of Object.entries(o&&typeof o=="object"?o:{})){if(!/^\d{4}$/.test(t)||!e||typeof e!="object"||Array.isArray(e))continue;let a=Object.entries(e).filter(([s,i])=>s.startsWith(`${t}-`)&&Ki.test(s)&&typeof i=="string"&&i.trim());a.length&&(Wa[Number(t)]=Object.fromEntries(a.map(([s,i])=>[s.slice(0,10),i.trim().slice(0,60)])))}return Object.keys(Wa).map(Number)}var Oc=o=>Wa[o]||Mc(o);function Gs(o){let t=o instanceof Date?Ws(o):String(o||"");return Ki.test(t)&&Oc(Number(t.slice(0,4)))[t.slice(0,10)]||""}function Xi(o){let t=o instanceof Date?o:Gi(o);return t.getDay()!==0&&t.getDay()!==6&&!Gs(t)}var U={CREATE:1,DELETE:2,UPDATE:4,MOVE:8,DUE_DATE:16,DUE_DATETIME:32,DESCRIPTION:64},Y=(o,t)=>((o||0)&t)===t,Qt=[{id:"vermelho",label:"Vermelho",fill:"#FF5A4F",ink:"#C42A1F",claro:"#FF7268"},{id:"coral",label:"Coral",fill:"#FF8A65",ink:"#B23909"},{id:"laranja",label:"Laranja",fill:"#FFA23E",ink:"#A34A07"},{id:"ouro",label:"Ouro",fill:"#F2C14E",ink:"#8A6100"},{id:"verde",label:"Verde",fill:"#8BD45F",ink:"#3F7A17"},{id:"menta",label:"Menta",fill:"#4ED3A6",ink:"#0E7A57"},{id:"turquesa",label:"Turquesa",fill:"#3CCBDA",ink:"#0B7285"},{id:"azul",label:"Azul",fill:"#62B5FF",ink:"#0B67A8"},{id:"indigo",label:"\xCDndigo",fill:"#8F9BFF",ink:"#3D4BC2"},{id:"lilas",label:"Lil\xE1s",fill:"#B99BFF",ink:"#6D3FD6"},{id:"rosa",label:"Rosa",fill:"#FF77A9",ink:"#BE185D"},{id:"grafite",label:"Grafite",fill:"#B5B9C2",ink:"#4E5560"}],Qi=["vermelho","coral","rosa","laranja","lilas","ouro"],Tc={framboesa:"#E8508A"},Ji=o=>{let t=parseInt(o.replace("#",""),16);return[t>>16&255,t>>8&255,t&255]};function Pc(o){let[t,e,a]=Ji(o),s=Qt[0],i=1/0;for(let r of Qt){let[n,l,d]=Ji(r.fill),p=(t-n)**2+(e-l)**2+(a-d)**2;p<i&&([s,i]=[r,p])}return s}var Vt=o=>{let t=Qt.find(a=>a.id===o);if(t||typeof o!="string")return t;let e=Tc[o]||(/^#[0-9a-f]{6}$/i.test(o)?o:null);return e?Pc(e):void 0},Xs=o=>Vt(Qi[o%Qi.length]);function Qs(o,t){let e=o.replace("#",""),a=parseInt(e.length===3?e.replace(/./g,s=>s+s):e,16);return`rgba(${a>>16&255}, ${a>>8&255}, ${a&255}, ${t})`}var Js={id:"sem",label:"Sem cor",fill:"",ink:"",none:!0};function _t(o,t,e="c"){return o&&o.none?`--${e}:var(--rv-text-2);--${e}i:var(--rv-text-2);--${e}s:var(--rv-surface-2);`:`--${e}:${o.fill};--${e}i:${t?o.claro||o.fill:o.ink};--${e}s:${Qs(o.fill,.15)};`}var vt=o=>(o||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),Zi=o=>Array.from(o||"",t=>{if(t.length!==1)return t;let e=t.normalize("NFD")[0]||t;return e.toLowerCase().length===1?e.toLowerCase():t}).join("");function er(o,t){let e=Zi(o),a=Zi(t).replace(/\s+/g," ").trim(),s=l=>{let d=[];for(let p=l?e.indexOf(l):-1;p!==-1;p=e.indexOf(l,p+l.length))d.push([p,p+l.length]);return d},i=s(a);if(i.length)return i;let r=l=>/[\p{L}\p{N}]/u.test(l||""),n=[];for(let[l,d]of a.split(" ").flatMap(s).sort((p,h)=>p[0]-h[0])){if(d-l<3&&(r(e[l-1])||r(e[d])))continue;let p=n[n.length-1];p&&l<p[1]?p[1]=Math.max(p[1],d):n.push([l,d])}return n}var W=(o,t,e)=>`${o} ${o===1?t:e}`;function ar(o,t,e){let a=[],s=i=>e==="quem"?i.owner?vt(i.owner.trim()):"":i.group||"";if(e==="quem"||e==="dispositivo"){let i=new Map;if(e==="quem")for(let n of[...o,...t])n.owner&&!i.has(s(n))&&i.set(s(n),n.owner.trim());for(let n of o){let l=s(n),d=a.find(p=>p.key===l);d||a.push(d={key:l,lists:[]}),d.lists.push(n)}for(let n of a)n.name=e==="quem"?i.get(n.key)||"De todos":n.key||(a.length>1?"Listas locais":"Listas"),n.icon=e==="quem"?n.key?"user-round":"users":n.key?"layout-list":"list-checks";let r=n=>n.lists.reduce((l,d)=>l+(d.pending||0),0);e==="quem"?a.sort((n,l)=>(n.key?0:1)-(l.key?0:1)||n.name.localeCompare(l.name,"pt-BR")):a.sort((n,l)=>r(l)-r(n)||(n.key?1:0)-(l.key?1:0))}else o.length&&a.push({key:"",name:"Listas",icon:"list-checks",lists:o});for(let i of a)i.off=[];t.length&&!a.length&&a.push({key:"",name:"Listas",icon:"list-checks",lists:[],off:[]});for(let i of t)(a.find(r=>e!=="nenhum"&&r.key===s(i))||a[a.length-1]).off.push(i);return a}function sr(o){let t=new Map,e=new Map;for(let{l:s,hits:i}of o){let r=s.owner?vt(s.owner.trim()):"";r&&!e.has(r)&&e.set(r,s.owner.trim());for(let n of i)(t.has(r)?t.get(r):t.set(r,[]).get(r)).push({l:s,i:n})}return[...[...e.entries()].sort((s,i)=>s[1].localeCompare(i[1],"pt-BR")).map(([s,i])=>({id:`quem:${s}`,name:i,icon:"user-round",rows:t.get(s)})),...t.has("")?[{id:"quem:",name:"De todos",icon:"users",rows:t.get("")}]:[]]}var ua=o=>String(o||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim().slice(0,255),ie=o=>{let t=o.target.value.replace(/\D/g,"");return t!==o.target.value&&(o.target.value=t),t},nt=(o,t=38)=>o.length>t?o.slice(0,t-1).trimEnd()+"\u2026":o,st=o=>o.uid||o.summary,gt=o=>o.status==="completed",Zs=o=>o.filter(t=>!gt(t)).length>1,ue="Sem conex\xE3o com o Home Assistant. Tente de novo.",or="O Home Assistant n\xE3o respondeu. Espere um pouco e tente de novo.",Jt="N\xE3o deu certo. Tente de novo.",Dc="A sess\xE3o do Home Assistant expirou. Recarregue a p\xE1gina.",Ic="O ResolvIA n\xE3o respondeu. Espere um pouco e tente de novo.";function Ga(o){let[t,e]=o.ok||[401,403].includes(o.status)?[Dc,"sessao"]:o.status===413?["O arquivo \xE9 grande demais. Escolha um menor.","too_big"]:[Ic,"app_fora"];return Object.assign(new Error(t),{code:e})}var me=o=>o instanceof TypeError||["disconnected","ha_fora"].includes(o&&o.code),Be=o=>me(o)||(o&&o.code)==="timeout",ma=()=>[...globalThis.crypto.getRandomValues(new Uint8Array(10))].map(o=>o.toString(16).padStart(2,"0")).join("");function wt(o,t=Jt){return me(o)?ue:o&&o.message&&(!o.name||o.name==="Error")?o.message:(console.warn(o),t)}var Rc=["timeout","unauthorized","unavailable","no_copy","nao_abriu","sessao","app_fora"];function fa(o,t){let e=wt(t);return`${o} ${e===Jt?"Tente de novo.":e}`}var yt=(o,t)=>me(t)||Rc.includes(t&&t.code)?wt(t):fa(o,t);function qt(o,t,e="",a=""){o._salvando?o._salvando.faltou.push({oque:e,porque:wt(t),rede:Be(t)}):o._showToast(a||wt(t))}function ir(o,t){let e=o.states[t],a=e&&e.attributes&&e.attributes.friendly_name||t.split(".")[1].replace(/_/g," "),s=o.entities&&o.entities[t],i=s&&s.device_id&&o.devices?o.devices[s.device_id]:void 0,r=i?i.name_by_user||i.name:void 0,n=a,l=r||null;return r&&a.toLowerCase().startsWith(r.toLowerCase()+" ")&&(n=a.slice(r.length+1)),n=n.charAt(0).toUpperCase()+n.slice(1),{name:n,group:l}}var zc=[[/shopping|compra|mercado|supermerc|feira/,"shopping-cart"],[/problem|erro|alerta|falha/,"triangle-alert"],[/update|atualiza/,"download"],[/hacs|addon|add-on|integra/,"package"],[/casa|home|lar\b/,"house"],[/conserto|manuten|reparo|obra/,"wrench"],[/trabalho|work|job|cliente/,"briefcase"],[/estudo|curso|faculdade|escola/,"graduation-cap"],[/leitura|livro|book/,"book-open"],[/viagem|trip|travel|ferias|férias/,"plane"],[/remedio|remédio|saude|saúde|farmacia/,"pill"],[/treino|academia|gym|exerc/,"dumbbell"],[/presente|gift|aniversar/,"gift"],[/ideia|idea/,"lightbulb"],[/receita|comida|jantar|almoço|almoco/,"utensils"],[/jardim|planta|horta/,"flower-2"],[/carro|auto/,"car"],[/\bpets?\b|cachorro|dog\b/,"dog"],[/gato|cat\b/,"cat"],[/filme|serie|série|tv/,"tv"],[/jogo|game/,"gamepad-2"],[/conta|financ|dinheiro|pagar/,"wallet"]];function to(o){let t=vt(o);for(let[e,a]of zc)if(e.test(t))return a;return"list-checks"}var rr=["list-checks","shopping-cart","house","wrench","package","download","triangle-alert","briefcase","graduation-cap","book-open","lightbulb","star","heart","gift","plane","pill","dumbbell","utensils","flower-2","car","dog","cat","tv","gamepad-2","headphones","wallet","baby","cpu","monitor","sparkles","flame","zap"],eo={"list-checks":"Lista","shopping-cart":"Carrinho",house:"Casa",wrench:"Ferramenta",package:"Pacote",download:"Baixar","triangle-alert":"Alerta",briefcase:"Trabalho","graduation-cap":"Estudos","book-open":"Livro",lightbulb:"Ideia",star:"Estrela",heart:"Cora\xE7\xE3o",gift:"Presente",plane:"Viagem",pill:"Rem\xE9dio",dumbbell:"Academia",utensils:"Cozinha","flower-2":"Flor",car:"Carro",dog:"Cachorro",cat:"Gato",tv:"Televis\xE3o","gamepad-2":"Jogos",headphones:"M\xFAsica",wallet:"Carteira",baby:"Beb\xEA",cpu:"Tecnologia",monitor:"Computador",sparkles:"Brilho",flame:"Fogo",zap:"Energia"},Fc=["Domingo","Segunda","Ter\xE7a","Quarta","Quinta","Sexta","S\xE1bado"],Lc=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],Ya=o=>String(o).padStart(2,"0"),Xt=o=>`${o.getFullYear()}-${Ya(o.getMonth()+1)}-${Ya(o.getDate())}`,Nc=o=>`${Ya(o.getHours())}:${Ya(o.getMinutes())}`;function Ka(o){let[t,e,a]=o.split("-").map(Number);return new Date(t,e-1,a)}function Ks(o,t){let e=new Date(o.getFullYear(),o.getMonth(),o.getDate());return e.setDate(e.getDate()+t),e}function Ot(o){if(!o)return null;if(/^\d{4}-\d{2}-\d{2}$/.test(o)){let e=Ka(o);return{date:o,time:null,at:new Date(e.getFullYear(),e.getMonth(),e.getDate(),23,59,59)}}let t=new Date(o);return isNaN(t)?null:{date:Xt(t),time:Nc(t),at:t}}function Xa(o,t=new Date){let e=Ka(o),a=new Date(t.getFullYear(),t.getMonth(),t.getDate());return Math.round((e-a)/864e5)}function Qa(o,t=new Date){let e=Ka(o),a=`${e.getDate()} ${Lc[e.getMonth()]}`;return e.getFullYear()===t.getFullYear()?a:`${a} ${e.getFullYear()}`}function Ct(o,t=new Date){let e=Ot(o);if(!e)return null;let a=Xa(e.date,t),s=e.at<t,i;a===0?i="Hoje":a===1?i="Amanh\xE3":a===-1?i="Ontem":a>1&&a<7?i=Fc[Ka(e.date).getDay()]:i=Qa(e.date,t),e.time&&(i+=`, ${e.time}`);let r=Gs(e.date);r&&(i+=` \xB7 ${r}`);let n=s?"late":a===0?"today":a<=2?"soon":"later";return{...e,diff:a,overdue:s,text:i,tone:n,holiday:r}}function Ja(o=new Date){let t=o.getDay(),e=(6-t+7)%7||7,a=(1-t+7)%7||7,s=[{label:"Hoje",date:Xt(o)},{label:"Amanh\xE3",date:Xt(Ks(o,1))}];return e>1&&s.push({label:"S\xE1bado",date:Xt(Ks(o,e))}),a>1&&s.push({label:"Pr\xF3x. semana",date:Xt(Ks(o,a))}),s}function ao(o=null){let t=Array.from({length:48},(e,a)=>`${String(a>>1).padStart(2,"0")}:${a%2?"30":"00"}`);return/^([01]\d|2[0-3]):[0-5]\d$/.test(o||"")&&!t.includes(o)&&(t.push(o),t.sort()),t}function nr(o,t=new Date){let e=t.getHours(),a=e>=5&&e<12?"Bom dia":e>=12&&e<18?"Boa tarde":"Boa noite",s=(o||"").trim().split(/\s+/)[0];return s?`${a}, ${s}`:a}var jc=/\bhttps?:\/\/[^\s<>"'`]+/gi;function Bc(o){let t;try{t=new URL(o)}catch{return{label:o,icon:"link"}}let e=t.hostname.replace(/^www\./,""),a=t.pathname.split("/").filter(Boolean);if(e==="github.com"&&a.length>=2)return{label:`${a[0]}/${a[1]}`,icon:"git-fork"};let s=a.length?a[a.length-1]:"";try{s=decodeURIComponent(s)}catch{}return s=s.replace(/\.(html?|php|aspx?)$/i,"").replace(/[-_+]+/g," ").trim(),s&&s.length>2&&!/^\d+$/.test(s)?{label:`${e} \u203A ${s}`,icon:"link"}:{label:e,icon:"link"}}function so(o){let t=[],e=0,a=o||"";for(let s of a.matchAll(jc)){let i=s[0],r=i.match(/[.,;:!?)\]}]+$/);r&&(i=i.slice(0,-r[0].length)),s.index>e&&t.push({text:a.slice(e,s.index)}),t.push({url:i,...Bc(i)}),e=s.index+i.length}return e<a.length&&t.push({text:a.slice(e)}),t}var Hc=/^(\s*([-*•·▪◦‣–—>]|\d{1,3}[.)-](?!\d)|\[[ xX✓✔]?\]|[☐☑✅✔️🔲🔳⬜]))+\s*/u,Uc=/^\[?\d{1,2}[/.]\d{1,2}(?:[/.]\d{2,4})?,?\s+\d{1,2}:\d{2}(?::\d{2})?\]?\s*(?:-\s*)?[^:]{1,40}:\s*/;function oo(o){let t=(o||"").split(/\r?\n/).map(s=>s.replace(Uc,"").trim()).filter(Boolean);t.length===1&&/[,;]|\se\s/i.test(t[0])&&(t=t[0].replace(/^[^:,;]{0,40}:\s*/,"").split(/\s*[,;]\s*|\s+e\s+/i));let e=new Set,a=[];for(let s of t){if(/^\s*(?:[-*•]\s*)?(?:\[[xX✓✔]\]|[☑✅✔])/u.test(s)||(s=s.replace(Hc,"").replace(/[.;,]+$/,"").trim(),!s||s.length<2||/^~.*~$/.test(s)))continue;s=s.charAt(0).toUpperCase()+s.slice(1);let i=s.toLowerCase();e.has(i)||(e.add(i),a.push(s.slice(0,255)))}return a}async function io(o,t=1800){let e=a=>new Promise((s,i)=>{let r=new FileReader;r.onload=()=>s(String(r.result).split(",")[1]||""),r.onerror=()=>i(r.error),r.readAsDataURL(a)});try{let a=await createImageBitmap(o,{imageOrientation:"from-image"}),s=Math.min(1,t/Math.max(a.width,a.height)),i=document.createElement("canvas");i.width=Math.round(a.width*s),i.height=Math.round(a.height*s),i.getContext("2d").drawImage(a,0,0,i.width,i.height),a.close&&a.close();let r=await new Promise(n=>i.toBlob(n,"image/jpeg",.86));return{mime:"image/jpeg",data:await e(r),url:URL.createObjectURL(r)}}catch{return{mime:o.type||"image/jpeg",data:await e(o),url:URL.createObjectURL(o)}}}function lr(o){let t=null;try{t=o&&o.contentDocument}catch{}if(!t||!t.body)return 0;let e=[...t.body.children].find(l=>l.shadowRoot),a=[...(e?e.shadowRoot:t).querySelectorAll(".sheet, .janela-vazia")].filter(l=>l.getClientRects().length),s=a[a.length-1];if(!s)return 0;if(s.scrollHeight>s.clientHeight+1)return s.scrollHeight;let i=s.getBoundingClientRect(),r=getComputedStyle(s),n=i.top;for(let l of s.children){let d=l.getBoundingClientRect();d.height&&(n=Math.max(n,d.bottom))}return Math.ceil(n-i.top+(parseFloat(r.paddingBottom)||0)+(parseFloat(r.borderBottomWidth)||0))}function Vc(o,t){let e={1:1,2:2,3:6,4:12,5:60,6:60}[t],a=[`${o} { grid-template-columns: repeat(${e}, minmax(0, 1fr)); }`,`${o} > .pick { grid-column: span ${e/t}; }`];for(let s=t-1;s>0;s--){let i=Array.from({length:s},(r,n)=>`${o} > .pick:nth-child(${t}n + ${n+1}):nth-last-child(${s-n})`);a.push(`${i.join(", ")} { grid-column: span ${e/s}; }`)}return a.join(" ")}var tr=(o,t)=>t.map(([e,a],s)=>`@container escolhas (min-width: ${e}px)${t[s+1]?` and (max-width: ${t[s+1][0]-.02}px)`:""} { ${Vc(o,a)} }`).join(`
`),cr=[tr(".chip-row.grid:not(.rep-modos, .pts-row)",[[312,2],[472,3],[632,4],[792,5],[952,6]]),tr(".chip-row.grid.pts-row",[[0,2],[333,3],[446,4]])].join(`
`);var Wc=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X.star||"")}</svg>`;function Yc(o,t){return!o||!t||!t.cal||!t.ev?"":`${o}/?editar=${encodeURIComponent(`${t.cal}|${t.ev}`)}&janela=1`}var dr=o=>class extends o{_abrirCrono(t,e){let a=this._mirrored(t.id,e.uid),s=this._pts&&this._pts.placar&&this._pts.placar.tela,i=Yc(s,a);if(!i||this._janela)return!1;let r={url:i,nome:e.summary,pronto:!1,fim:!1};return this._cq=r,this._cqOuvir&&window.removeEventListener("message",this._cqOuvir),this._cqOuvir=n=>{let l=this.renderRoot&&this.renderRoot.querySelector(".sheet-cr iframe");this._cq!==r||!l||n.source!==l.contentWindow||n.origin!==location.origin||!n.data||typeof n.data.novo!="string"||(n.data.novo==="pronto"?(r.pronto=!0,this.requestUpdate(),clearInterval(r.mede),r.mede=setInterval(()=>this._cronoMedir(r),250),this._cronoMedir(r)):n.data.novo==="salvo"?this._cronoFim(r,typeof n.data.nome=="string"&&n.data.nome.slice(0,120)||e.summary):n.data.novo==="fechou"&&this._cronoFim(r,null))},window.addEventListener("message",this._cqOuvir),r.tempo=setTimeout(()=>{if(!(r.pronto||r.fim)){if(this._sheet!=="crono"||this._cq!==r)return void this._cronoFim(r,null);this._showToast("O CronologIA n\xE3o abriu."),this._cronoFim(r,null).then(()=>this._openEdit(t,e,!0))}},1e4),this._openSheet("crono",null),!0}_cronoFim(t,e){return t.fim?Promise.resolve():(t.fim=!0,clearTimeout(t.tempo),clearInterval(t.mede),this._cqOuvir&&window.removeEventListener("message",this._cqOuvir),this._cqOuvir=null,e&&this._showToast(`Salvo no CronologIA: ${nt(e,40)}`),Promise.resolve(this._sheet==="crono"?this._closeSheet():void 0))}_cronoMedir(t){let e=this.renderRoot&&this.renderRoot.querySelector(".sheet-cr iframe"),a=lr(e);a&&a!==t.alt&&(t.alt=a,this.requestUpdate())}_cronoFechar(){let t=this._cq;if(!t||t.fim||!t.pronto)return this._cronoFim(t||{fim:!1},null);let e=this.renderRoot&&this.renderRoot.querySelector(".sheet-cr iframe");return!e||!e.contentWindow?this._cronoFim(t,null):(e.contentWindow.postMessage({novo:"fechar"},location.origin),Promise.resolve())}_guardaPop(){let t=this._cq;return this._sheet==="crono"&&t&&t.pronto&&!t.fim&&!this._guardaPula?(this._guardaPula=!0,history.forward(),this._cronoFechar(),setTimeout(()=>{this._guardaPula&&(this._guardaPula=!1,this.requestUpdate())},800),!0):super._guardaPop()}_cronoAltura(){return this._sheet==="crono"&&this._cq&&this._cq.alt?`height:${this._cq.alt}px;`:""}_renderCrono(){let t=this._cq;return t?c`<div class="cr-espera" aria-hidden="true">${Wc("hourglass")}<span>Abrindo o CronologIA…</span></div><iframe title="Editar no CronologIA" src=${t.url}></iframe>`:u}},pr=`
  .sheet.sheet-cr { height: min(860px, 94dvh); max-height: 94dvh; padding: 0; overflow: hidden; }
  .sheet-cr > iframe { display: block; width: 100%; height: 100%; border: 0; background: transparent; opacity: 0; }
  .sheet-cr.pronto > iframe { opacity: 1; }
  .sheet-cr > .cr-espera { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 10px; color: var(--rv-muted); }
  .sheet-cr.pronto > .cr-espera { display: none; }
`;var Gc=/[̀-ͯ]/g,hr=o=>o.normalize("NFD").replace(Gc,"").toLowerCase()||o.toLowerCase(),Za=o=>[...String(o||"")].map(hr).join("");function Kc(o,{room:t=null,query:e=""}={}){let a=Za(e).split(/\s+/).filter(Boolean),s=l=>Za(`${l.nome} ${l.zona||""} ${l.roomName||""}`),i=l=>a.every(d=>s(l).includes(d)),r=l=>{if(!a.length)return 0;let d=Za(l.nome);return d.startsWith(a[0])?0:d.includes(a[0])?1:2},n=o.filter(i).sort((l,d)=>r(l)-r(d)||l.nome.localeCompare(d.nome,"pt-BR"));return t?{inRoom:n.filter(l=>l.roomId===t),others:a.length?n.filter(l=>l.roomId!==t):[]}:{inRoom:[],others:a.length?n:[]}}function Xc(o,t,e){let a=Za(e).split(/\s+/).filter(Boolean)[0];if(!a)return t;let s=[...t],i=s.map(hr),r=-1,n=-1;for(let l=0;l<s.length&&r<0;l++){let d="";for(let p=l;p<s.length;p++){if(d+=i[p],d===a){r=l,n=p+1;break}if(!a.startsWith(d))break}}return r<0?t:o`${s.slice(0,r).join("")}<mark>${s.slice(r,n).join("")}</mark>${s.slice(n).join("")}`}function ga({lit:o,icon:t,items:e,room:a=null,roomName:s="",value:i=null,query:r="",more:n=!1,onQuery:l,onPick:d,onMore:p,onRemove:h,onAdd:m,adding:f=!1,autofocus:b=!1,bens:y=!1}){let{html:_,nothing:g}=o,w=(O,M)=>_`<div class="eq-sel">
      <span class="eq-ic">${t("package")}</span>
      <span class="eq-tx"><b>${O.nome}</b><small>${[O.zona,O.roomName].filter(Boolean).join(" \xB7 ")||"Sem c\xF4modo"}</small></span>
      <button type="button" class="icon-btn mini" aria-label="Tirar ${O.nome}" @click=${M}>${t("x")}</button>
    </div>`;if(Array.isArray(i)){let O=i.map(P=>e.find(T=>T.id===P)).filter(Boolean),M=O.map(P=>w(P,()=>h(P.id)));if(O.length&&!f)return _`<div class="eq-pick">${M}<button type="button" class="eq-more eq-add" @click=${()=>m()}>${t("plus")}${y?"Outro bem":"Outro equipamento"}</button></div>`;let V=e.filter(P=>!i.includes(P.id));return _`<div class="eq-pick">${M}${$(V,O.length>0||b)}</div>`}let q=i?e.find(O=>O.id===i):null;if(q)return w(q,()=>d(null));return $(e,b);function $(O,M){let{inRoom:V,others:P}=Kc(O,{room:a,query:r}),T=n||!p?1/0:10,A=(S,G)=>_`<button type="button" class="eq-row" data-resultado @click=${()=>d(S.id)}>
    <span class="eq-ic">${t("package")}</span>
    <span class="eq-tx"><b>${Xc(_,S.nome,r)}</b>${[S.zona,G?S.roomName:""].filter(Boolean).length?_`<small>${[S.zona,G?S.roomName:""].filter(Boolean).join(" \xB7 ")}</small>`:g}</span>
  </button>`,F=V.slice(0,T),j=P.slice(0,Math.max(0,T-F.length)),Q=V.length+P.length-F.length-j.length,D=g;return!r&&!a?D=_`<p class="eq-hint">Escolha o cômodo ou busque entre ${O.length} ${O.length===1?"equipamento":"equipamentos"}.</p>`:!r&&a&&!V.length?D=_`<p class="eq-hint">${y?"Nenhum bem no InventarIA.":`Nenhum equipamento em ${s}. Busque nos outros c\xF4modos.`}</p>`:r&&!V.length&&!P.length&&(D=_`<p class="eq-hint">Nada com esse nome. Tente outra palavra.</p>`),_`<div class="eq-pick">
    <label class="eq-search">${t("search")}<input type="search" .value=${r} placeholder="Procurar" aria-label=${a?`Procurar em ${s}`:"Procurar equipamento"} ?autofocus=${M} @input=${S=>l(S.target.value)} /></label>
    <div class="eq-res" data-resultados>
    ${F.length?_`<div class="eq-list">${F.map(S=>A(S,!1))}</div>`:g}
    ${j.length?_`${a?_`<div class="eq-head">Em outros cômodos</div>`:g}<div class="eq-list">${j.map(S=>A(S,!0))}</div>`:g}
    </div>
    ${Q>0?_`<button type="button" class="eq-more eq-ver" @click=${()=>p()}>${t("chevron-down")}Ver mais (${Q})</button>`:g}
    ${D}
  </div>`}}var ur=`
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
`;var zt=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X["list-checks"])}</svg>`,Wt=o=>String(o||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\s+/g," ").trim().slice(0,255),De=o=>Array.isArray(o)?o:o?[o]:[],mr=(o,t)=>De(o).join("|")===De(t).join("|"),fr=o=>class extends o{async _loadRooms(t="resolvia/rooms/get"){if(!(!this.hass||!this.hass.resolvia)){try{this._rooms=await this.hass.callWS({type:t})}catch{this._rooms=this._rooms||null}this.requestUpdate()}}_roomsOn(){let t=this._rooms;return!!(t&&t.on&&t.comodos&&t.comodos.length)}_roomList(){return this._rooms&&this._rooms.comodos||[]}_bensId(){let t=this._roomList().find(e=>e.tipo==="bens");return t?t.id:null}_houseRooms(){let t=this._bensId();return this._roomList().filter(e=>e.id!==t)}_whereOf(t){let e=this._bensId();if(!e||!(this._roomsOn()||this._equipsOn()))return"casa";if(t.where)return t.where;let a=this._equipsOn()?t.equips||[]:[],s=a.length?this._roomsOfEquips(a):this._pickedRooms(t);return s.includes(e)?"bens":s.length||a.length?"casa":"nenhum"}_inBens(t){return this._whereOf(t)==="bens"}_renderWhere(t){let e=this._bensId();if(!e||!(this._roomsOn()||this._equipsOn()))return u;let a=this._whereOf(t),s=this._equipsOn()?t.equips||[]:[],i=l=>{if(l===a)return;let d=l==="nenhum"?[]:s.filter(p=>(this._equipOf(p)||{}).comodo===e==(l==="bens"));this._setForm({where:l,equips:d,equipQ:"",equipMore:!1,equipAdding:!1,...l==="bens"?{room:e,rooms:[e]}:{room:null,rooms:[]}})},r=(l,d,p)=>c`<button class="pick ${a===l?"on":""}" aria-pressed=${a===l?"true":"false"} @click=${()=>i(l)}>${zt(d)}<span>${p}</span></button>`,n=this._soBens()&&!this._roomsOn();return c`<div class="field where-field">
        <span class="flabel">${zt("pin","lbl-ic")}Onde</span>
        <div class="chip-row where ${n?"two":""}" role="group" aria-label=${n?"Nenhum ou Bens":"Nenhum, Casa ou Bens"}>${r("nenhum","x","Nenhum")}${n?u:r("casa","house","Casa")}${r("bens","car","Bens")}</div>
      </div>`}_equipsOn(){let t=this._rooms;return!!(t&&(t.equips_on||t.bens_on)&&t.itens&&t.itens.length)}_soBens(){let t=this._rooms;return!!(t&&t.bens_on&&!t.equips_on)}_equipList(){return this._rooms&&this._rooms.itens||[]}_equipOf(t){return t&&this._equipList().find(e=>e.id===t)||null}_equipIdsOf(t,e){if(!this._equipsOn())return[];let a=this._rooms.emap&&this._rooms.emap[t];return De(a&&a[Wt(e)]).filter(s=>this._equipOf(s))}_equipIdOf(t,e){return this._equipIdsOf(t,e)[0]||null}_roomsOfEquips(t){let e=De(t).map(a=>(this._equipOf(a)||{}).comodo).filter(a=>a&&this._roomList().some(s=>s.id===a));return[...new Set(e)]}async _setTaskEquip(t,e,a){if(this._equipsOn())try{this._rooms=await this.hass.callWS({type:"resolvia/equips/set",entity_id:t,summary:e,equips:De(a)}),this.requestUpdate()}catch(s){qt(this,s,"o equipamento",yt("N\xE3o consegui guardar o equipamento.",s))}}_renderEquipTag(t,e){let a=this._equipIdsOf(t,e.summary).map(s=>this._equipOf(s));return a.length?a.length>1?c`<span class="tag room" title=${a.map(s=>s.nome).join(", ")}>${zt("package")}Vários equipamentos</span>`:c`<span class="tag room" title=${a[0].nome}>${zt("package")}${a[0].nome}</span>`:u}_equipItems(t=null){let e=this._bensId(),a=this._equipList().map(i=>({id:i.id,nome:i.nome,zona:i.zona,roomId:i.comodo,roomName:this._roomName(i.comodo)||""}));if(!t||!e)return a;let s=this._inBens(t);return a.filter(i=>i.roomId===e===s)}_renderEquipField(t){if(!this._equipsOn()||this._whereOf(t)==="nenhum"||this._soBens()&&!this._inBens(t))return u;let e=t.equips||[],a=this._inBens(t),s=a?this._bensId():this._roomsOn()?e.length?this._roomsOfEquips(e)[0]||null:this._allRooms(this._pickedRooms(t))?null:t.room:null;return c`<div class="field" data-varios=${a?"V\xE1rios bens":"V\xE1rios equipamentos"}>
        <span class="flabel">${zt(a?"car":"package","lbl-ic")}${a?e.length>1?"Bens":"Bem":e.length>1?"Equipamentos":"Equipamento"}</span>
        ${ga({lit:{html:c,nothing:u},icon:zt,items:this._equipItems(t),bens:a,room:s,roomName:s&&this._roomName(s)||"",value:e,query:t.equipQ||"",more:!!t.equipMore,adding:!!t.equipAdding,autofocus:!!t.equipAdding,onQuery:i=>this._setForm({equipQ:i,equipMore:!1}),onMore:()=>this._setForm({equipMore:!0}),onAdd:()=>this._setForm({equipAdding:!0,equipQ:"",equipMore:!1}),onPick:i=>this._setForm({equips:[...e,i],equipQ:"",equipMore:!1,equipAdding:!1}),onRemove:i=>{let r=e.filter(l=>l!==i),n=this._roomsOfEquips(e);this._setForm({equips:r,...a?{where:"bens"}:{},...!r.length&&this._roomsOn()?{room:n[0]||t.room||null,rooms:n.length?n:t.room?[t.room]:[]}:{}})}})}
      </div>`}_formRooms(t){if(!this._roomsOn())return[];let e=this._equipsOn()?t.equips||[]:[];return e.length?this._roomsOfEquips(e):this._pickedRooms(t)}_pickedRooms(t){return(Array.isArray(t.rooms)?t.rooms:t.room?[t.room]:[]).filter(a=>this._roomList().some(s=>s.id===a))}async _moveTaskPlace(t,e,a,s){try{this._rooms=await this.hass.callWS({type:"resolvia/place/move",entity_id:t,summary:e,to_entity_id:a,to_summary:s}),this.requestUpdate()}catch(i){qt(this,i,"o c\xF4modo",yt("N\xE3o consegui guardar o c\xF4modo.",i))}}async _saveTaskPlace(t,e,a,s=null){let i=this._formRooms(a),r=this._equipsOn()?a.equips||[]:[];s&&await this._moveTaskPlace(s.list,s.summary,t,e),mr(i,a.roomsOrig||[])||await this._setTaskRoom(t,e,i),mr(r,a.equipsOrig||[])||await this._setTaskEquip(t,e,r)}_placeText(t,e,{rooms:a=!0,equips:s=!0}={}){let i=a?this._roomIdsOf(t,e).map(n=>this._roomName(n)):[],r=s?this._equipIdsOf(t,e).map(n=>this._equipOf(n)):[];return[...i,...r.flatMap(n=>[n.nome,n.zona||""])].filter(Boolean).join(" ")}_roomIdsOf(t,e){if(!this._roomsOn())return[];let a=this._rooms.map&&this._rooms.map[t];return De(a&&a[Wt(e)]).filter(s=>this._roomList().some(i=>i.id===s))}_roomIdOf(t,e){return this._roomIdsOf(t,e)[0]||null}_roomName(t){let e=this._roomList().find(a=>a.id===t);return e?e.nome:null}_comodoCor(t){let e=this._roomList().find(s=>s.id===t),a=e&&Vt(e.cor);return a?_t(a,this._dark):""}_comodoIc(t){return t==="*"?"house":t&&t===this._bensId()?"car":"door-open"}_roomPick(t,e,a,s){let i=this._comodoCor(t.id);return c`<button class="pick room ${i?"list":""} ${e?"on":""}" style=${i} aria-pressed=${e?"true":"false"} ?disabled=${a} @click=${s}>${i?c`<span class="dot"></span>`:zt("door-open")}<span>${t.nome}</span></button>`}_allRooms(t){let e=this._houseRooms();return e.length>1&&e.every(a=>(t||[]).includes(a.id))}async _setTaskRoom(t,e,a){if(this._roomsOn())try{this._rooms=await this.hass.callWS({type:"resolvia/rooms/set",entity_id:t,summary:e,rooms:De(a)}),this.requestUpdate()}catch(s){qt(this,s,"o c\xF4modo",yt("N\xE3o consegui guardar o c\xF4modo.",s))}}_renderRoomTag(t,e){if(this._equipIdsOf(t,e.summary).length>1)return u;let a=this._roomIdsOf(t,e.summary),s=a.map(r=>this._roomName(r)).join(", ");if(this._allRooms(a))return c`<span class="tag room" title=${s}>${zt("house")}Todos os cômodos</span>`;if(a.length>1)return c`<span class="tag room" title=${s}>${zt("door-open")}Vários cômodos</span>`;if(!a.length)return u;let i=this._comodoCor(a[0]);return c`<span class="tag room ${i?"cor":""}" style=${i}>${zt(this._comodoIc(a[0]))}${this._roomName(a[0])}</span>`}_renderRoomField(t,e=!0){let a=e?this._renderWhere(t):u;if(!this._roomsOn()||this._whereOf(t)!=="casa")return a;let s=this._equipsOn()&&(t.equips||[]).length>0,i=s?this._roomsOfEquips(t.equips):this._pickedRooms(t),r=d=>{let p=i.includes(d)?i.filter(h=>h!==d):[...i,d];this._setForm({rooms:p,room:p[0]||null})},n=this._houseRooms().map(d=>d.id),l=!s&&this._allRooms(i);return c`${a}<div class="field">
        <span class="flabel">${zt("door-open","lbl-ic")}${i.length>1?"C\xF4modos":"C\xF4modo"}</span>
        <div class="chip-row grid ${s?"locked":""}">
          <button class="pick ${i.length?"":"on"}" ?disabled=${s} @click=${()=>this._setForm({room:null,rooms:[]})}>${zt("x")}<span>Nenhum</span></button>
          ${n.length>1?c`<button class="pick room all-rooms ${l?"on":""}" aria-pressed=${l?"true":"false"} ?disabled=${s} @click=${()=>this._setForm(l?{room:null,rooms:[]}:{rooms:n,room:n[0]})}>${zt("house")}<span>Todos</span></button>`:u}
          ${this._houseRooms().map(d=>this._roomPick(d,i.includes(d.id),s,()=>r(d.id)))}
        </div>
        ${s?c`<span class="field-hint">${zt("lock")}<span>Vem ${t.equips.length>1?"dos equipamentos":"do equipamento"}.</span></span>`:u}
      </div>`}_renderRoomsPanel(){if(!this.hass.resolvia)return u;let t=this._rooms||{},e=this._app("rooms_on",!1)===!0,a=this._app("equips_on",!1)===!0,s=(t.comodos||[]).length,i=(t.itens||[]).length,r={"Usar c\xF4modos":"house","Usar equipamentos":"cpu","Usar bens":"car"},n=(b,y,_,g,w="",q=!1)=>c`<div class="row switch-row">
        <div class="grow"><div class="label">${zt(r[b],"lbl-ic")}${b}</div><div class="hint" style="white-space:normal">${w||_}</div></div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${y} ?disabled=${q} @change=${$=>g($.target.checked)} aria-label=${b} /><span class="track"></span></label>
      </div>`,l=this._app("bens_on",!1)===!0,p=!((e||a||l)&&t.encontrado&&!this._roomsBusy)||t.bens?n("Usar bens",l,"Cada item pode ser de um bem, como a casa ou o carro.",b=>this._toggleBens(b)):n("Usar bens",!1,"",()=>{},"O InventarIA n\xE3o usa bens.",!0),h=l?(t.itens||[]).filter(b=>b.comodo===this._bensId()).length:0,m=u;if(e||a||l){let b=[e&&s?W(s,"c\xF4modo","c\xF4modos"):"",a&&i?W(i,"equipamento","equipamentos"):"",!a&&h?W(h,"bem","bens"):""].filter(Boolean).join(" \xB7 "),y=this._roomsBusy?"off":b?t.erro?"warn":"ok":"bad",_=this._roomsBusy?"Verificando\u2026":b||(t.encontrado?t.erro?"N\xE3o consegui ler o InventarIA":"Nada cadastrado":"InventarIA n\xE3o encontrado"),g=this._roomsBusy?"":t.erro||(b?e&&s?t.comodos.map(w=>w.nome).join(", "):"":t.encontrado?"Cadastre os c\xF4modos e os itens no InventarIA.":"Instale ou atualize o InventarIA (1.15.0 ou mais nova) neste Home Assistant.");m=c`<div class="sub-op"><div class="sub-box"><div class="ai-state ${y}"><span class="dot"></span><div><b>${_}</b>${g?c`<span>${g}</span>`:u}</div></div>
          <div class="ai-actions"><button class="btn outline" ?disabled=${this._roomsBusy} @click=${()=>this._refreshRooms()}>${zt("rotate-ccw")}Verificar de novo</button></div></div></div>`}let f=this._aiOn()?", e a IA sugere qual":"";return c`<div class="panel" id="comodos">
        ${this._secHead("house","InventarIA","Para ligar um item a um c\xF4modo ou a um equipamento da casa.")}
        ${n("Usar c\xF4modos",e,`Cada item pode ter um c\xF4modo${f}.`,b=>this._toggleRooms(b))}
        ${n("Usar equipamentos",a,`Cada item pode ser de um equipamento ou m\xF3vel${f}.`,b=>this._toggleEquips(b))}
        ${p}
        ${m}
      </div>`}async _toggleBens(t){await this._saveAppPrefs({bens_on:t?!0:null}),await this._refreshRooms()}async _toggleEquips(t){await this._saveAppPrefs({equips_on:t?!0:null}),await this._refreshRooms()}async _toggleRooms(t){await this._saveAppPrefs({rooms_on:t?!0:null}),await this._refreshRooms()}async _refreshRooms(){this._roomsBusy=!0,this.requestUpdate(),await this._loadRooms("resolvia/rooms/refresh"),this._roomsBusy=!1,this.requestUpdate()}};var re=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X["list-checks"])}</svg>`,no=60,Qc=200,Jc=/^\s*(?:(?:[-*•–·]|\d{1,3}[.)])\s+)?(?:\[( |x|X|✓|✔)\]|([☐☑✅✔]))?\s*/u;function Zc(o){return Tt(String(o||"").split(/\r?\n/).map(t=>{let[e,a,s]=Jc.exec(t);return{t:t.slice(e.length),f:/[xX✓✔]/.test(a||"")||/[☑✅✔]/u.test(s||"")}}))}function Tt(o){let t=new Set,e=[];for(let a of o||[]){let s=String(a.t||"").replace(/\s+/g," ").trim().slice(0,Qc),i=Wt(s);!i||t.has(i)||e.length>=no||(t.add(i),e.push({t:s,f:a.f===!0}))}return e}function gr(o,t,e){let a=l=>new Map(l.map(d=>[Wt(d.t),d])),[s,i,r]=[a(o),a(t),a(e)],n=[];for(let[l,d]of i){let p=s.get(l),h=r.get(l);p&&!h&&p.f===d.f||n.push({t:d.t,f:p&&h&&p.f===d.f?h.f:d.f})}for(let[l,d]of r)!s.has(l)&&!i.has(l)&&n.push(d);return Tt(n)}var ro=o=>`${o.filter(t=>t.f).length} de ${o.length}`,vr=o=>class extends o{async _loadPassos(){if(!(!this.hass||!this.hass.resolvia)){try{this._passos=(await this.hass.callWS({type:"resolvia/passos/get"})).passos||{}}catch{this._passos=this._passos||{}}this.requestUpdate()}}_passosOf(t,e){let a=this._passos&&this._passos[t];return Tt(a&&a[Wt(e)])}async _setTaskPassos(t,e,a,s=null){if(!(!this.hass||!this.hass.resolvia))try{this._passos=(await this.hass.callWS({type:"resolvia/passos/set",entity_id:t,summary:e,passos:Tt(a),...s!=null?{previous_summary:s}:{}})).passos||{},this.requestUpdate()}catch(i){qt(this,i,"os passos",yt("N\xE3o consegui guardar os passos.",i))}}async _saveTaskPassos(t,e,a,s=null){let i=Tt(a.passos),r=Tt(a.passosOrig);(JSON.stringify(i)!==JSON.stringify(r)||s&&r.length)&&await this._setTaskPassos(t,e,i,s)}_renderPassosTag(t,e){let a=this._passosOf(t,e.summary);return a.length?c`<span class="tag passos">${re("list-checks")}${ro(a)}</span>`:u}_abreTarefa(t,e){if(gt(e)||this._mirrored(t.id,e.uid)||!this._passosOf(t.id,e.summary).length)return this._openEdit(t,e);this._openSheet("passos",{listId:t.id,key:st(e),nome:e.summary}),this._loadPassos()}_renderPassos(){let t=this._form,e=this._list(t.listId),a=e&&(e.items||[]).find(r=>st(r)===t.key),s=a?a.summary:t.nome,i=this._passosOf(t.listId,s);return c`
        <div class="sheet-head">
          <h3 class="display">${re("list-checks","sh-ic")}Passos</h3>
          <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${re("x")}</button>
        </div>
        <p class="confirm-text">${s}</p>
        <p class="passos-n">${i.length?ro(i):"Nenhum passo."}</p>
        <div class="passos-lista">
          ${i.map(r=>c`<button type="button" class="passo-l ${r.f?"feito":""}" role="checkbox" aria-checked=${r.f?"true":"false"} @click=${()=>this._marcaPasso(e,s,r)}>
              <span class="sel-mark ${r.f?"on":""}" aria-hidden="true">${re("check")}</span><span>${r.t}</span>
            </button>`)}
        </div>
        ${a?c`<div class="sheet-actions">
              <button type="button" class="btn outline" @click=${()=>this._openEdit(e,a)}>${re("pencil")}Editar item</button>
              <button type="button" class="btn primary" @click=${()=>this._concluiDosPassos(e,a)}>${re("check")}Concluir</button>
            </div>`:u}
      `}async _marcaPasso(t,e,a){let s=Wt(e),i=r=>{let n=this._passosOf(t.id,e).map(l=>Wt(l.t)===Wt(a.t)?{...l,f:r}:l);this._passos={...this._passos,[t.id]:{...(this._passos||{})[t.id]||{},[s]:n}},this.requestUpdate()};this._haptic(a.f?"light":"success"),i(!a.f);try{this._passos=(await this.hass.callWS({type:"resolvia/passos/marcar",entity_id:t.id,summary:e,passo:a.t,feito:!a.f})).passos||{},this.requestUpdate()}catch(r){i(a.f),this._showToast(yt("N\xE3o consegui marcar o passo.",r)),r&&r.code==="gone"&&this._loadPassos()}}async _concluiDosPassos(t,e){this._closeSheet(),await new Promise(a=>setTimeout(a,60)),this._toggle(t,e)}_renderPassosField(t){let e=t.passos||[],a=(r,n)=>this._setForm({passos:e.map((l,d)=>d===r?{...l,...n}:l)}),s=Tt(e),i=s.length?t.mode==="add"?String(s.length):ro(s):"Nenhum";return c`<div class="field passos-campo">
        <span class="flabel">${re("list-checks","lbl-ic")}Passos<span class="fl-val">· ${i}</span></span>
        <div class="passos-linhas ${e.length?"imp-list":""}">
          ${e.map((r,n)=>c`<div class="imp-row ${r.f?"off":""}">
              ${t.mode==="add"?u:c`<button type="button" class="check ${r.f?"on":""}" role="checkbox" aria-checked=${r.f?"true":"false"} aria-label="Feito: ${r.t||"novo passo"}" @click=${()=>a(n,{f:!r.f})}>${re("check")}</button>`}
              <textarea class="imp-text" rows="1" data-size="off" maxlength="200" .value=${r.t} placeholder="Escreva o passo ou cole a lista" aria-label="Passo ${n+1}"
                @keydown=${l=>this._teclaPasso(l,n)} @paste=${l=>this._colaPassos(l,n)} @input=${l=>a(n,{t:l.target.value})}></textarea>
              <button type="button" class="icon-btn mini" aria-label="Tirar o passo" @click=${()=>this._setForm({passos:e.filter((l,d)=>d!==n)})}>${re("x")}</button>
            </div>`)}
          ${e.length<no?c`<button type="button" class="pick ghost add-row" @click=${()=>this._novoPasso(e.length)}>${re("plus")}<span>Adicionar passo</span></button>`:u}
        </div>
      </div>`}_novoPasso(t,e=!1){let a=this._form.passos||[],s=a.findIndex(i=>!i.t.trim());s<0&&this._setForm({passos:[...a.slice(0,t),{t:"",f:!1},...a.slice(t)]}),this._focaPasso(s<0?t:s,e)}async _focaPasso(t,e){await this.updateComplete;let a=this.renderRoot&&this.renderRoot.querySelectorAll(".passos-campo .imp-text")[t];a&&e?a.focus():ea(a)}_teclaPasso(t,e){if(t.isComposing||t.keyCode===229)return;let a=this._form.passos||[];t.key==="Enter"&&!t.shiftKey?(t.preventDefault(),a[e]&&a[e].t.trim()&&a.length<no&&this._novoPasso(e+1,!0)):t.key==="Backspace"&&a[e]&&!a[e].t&&e>0&&(t.preventDefault(),this._setForm({passos:a.filter((s,i)=>i!==e)}),this._focaPasso(e-1,!0))}_colaPassos(t,e){let a=t.clipboardData&&t.clipboardData.getData("text")||"";if(!/\n/.test(a.trim()))return;t.preventDefault();let s=this._form.passos||[],[i,r]=[s.slice(0,e),s.slice(e+1)];s[e]&&s[e].t.trim()&&i.push(s[e]),this._setForm({passos:Tt([...i,...Zc(a),...r])})}};var ye=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X["list-checks"])}</svg>`,co="resolvia-fila",va="resolvia-fila-vez",td=6e4,ed=15e3,ad=20,ts=o=>{try{return JSON.parse(globalThis.localStorage.getItem(o))}catch{return null}},lo=(o,t)=>{try{return globalThis.localStorage.setItem(o,JSON.stringify(t)),!0}catch{return!1}},br=()=>{let o=ts(co);return Array.isArray(o)?o.filter(t=>t&&t.id&&t.lista):[]},xr=o=>class extends o{connectedCallback(){super.connectedCallback(),this._filaOuve=t=>{if(t.type==="online")return this._filaDepois(1e3);t.key===co&&(this._fila=null,this.requestUpdate())};for(let t of["storage","online"])window.addEventListener(t,this._filaOuve);this.hass&&this._filaDepois(1500)}disconnectedCallback(){super.disconnectedCallback();for(let t of["storage","online"])window.removeEventListener(t,this._filaOuve);clearTimeout(this._filaT),clearTimeout(this._perguntaT)}_usaFila(){return!this._janela}_semRede(){return!!this.hass&&(this.hass.connected===!1||this.hass.ha===!1)}_semSinal(){return this._semRede()||typeof navigator<"u"&&navigator.onLine===!1}_filaDe(){let t=this.hass&&this.hass.user;return t&&(t.id||t.name)||""}_aFila(){this._fila||(this._fila=br());let t=this._filaDe();return this._fila.filter(e=>e.quem===t)}_naFila(t){return this._aFila().find(e=>e.id===t)||null}_mexeNaFila(t){let e=t(br());return lo(co,e)?(this._fila=e,this.requestUpdate(),!0):!1}_poeNaFila(t){let e={id:ma(),quem:this._filaDe(),...t};return this._mexeNaFila(a=>[...a.filter(s=>s.id!==e.id),e])?(this._filaDepois(1e3),e):null}_mudaNaFila(t,e){return this._mexeNaFila(a=>a.map(s=>s.id===t?{...s,...e}:s))}_saiDaFila(t){return this._mexeNaFila(e=>e.filter(a=>a.id!==t))}_guardaNovo(t,e,a,s,i,r){if(!this._usaFila()||e.photosBusy>0||t.faltou.some(h=>!h.rede))return!1;let n=this._formRooms(e),l={points:e.points||0,room:n[0]||null,rooms:n,equips:this._equipsOn()?e.equips||[]:[],ext:e.ext||null,photos:e.photos||[],passos:Tt(e.passos)};if(!this._poeNaFila({tipo:"novo",lista:a.id,nomeLista:a.name,nome:s.summary,novo:s,tentou:i.tentou,pedido:i.pedido,regra:this._repSpec(e),dados:l}))return!1;e.daFila&&this._saiDaFila(e.daFila),this._salvaFim(t),this._ultimaLista(a.id);let p=this._salvaAqui(t);return p&&r?this._abreOutro(()=>this._openAdd(a.id,{room:e.room||null,rooms:this._pickedRooms(e),equips:e.equips||[]})):p&&this._closeSheet(),this._showToast(`Vai quando a conex\xE3o voltar${p&&r?". Pode adicionar o pr\xF3ximo.":""}`),!0}_abreDaFila(t){if(this._mandandoId===t.id)return;let{summary:e,description:a,date:s,time:i}=t.novo;this._openAdd(t.lista,{summary:e,description:a,date:s,time:i,...this._repForm(t.regra),...t.dados,tentou:t.tentou,pedido:t.pedido,daFila:t.id})}_tiraMarca(t,e){let a=this._aFila().find(s=>s.tipo==="feito"&&s.lista===t&&s.key===e);return a&&this._saiDaFila(a.id),a||null}_marcaNaFila(t,e,a,s=null,i=!1){if(!this._usaFila())return!1;let r=s&&!s.posto?s.era:gt(e)?"completed":"needs_action";if(r===a&&!i&&!(s&&s.tentou))return!0;let n=this._poeNaFila({tipo:"feito",lista:t.id,nomeLista:t.name,nome:e.summary||"",key:st(e),uid:e.uid||null,due:e.due||null,volta:!!(this._ruleFor(t.id,e)||this._mirrored(t.id,e.uid)),status:a,era:r,tentou:i||!!(s&&s.tentou)});return n?(this._showToast("Vai quando a conex\xE3o voltar",a==="completed"?{label:"Desfazer",run:()=>this._desmarca(n,t,e)}:null),!0):!1}_desmarca(t,e,a){let s=this._naFila(t.id);if(!s||s.posto||s.tentou||this._mandandoId===t.id)return this._toggle(e,{...a,status:t.status});this._saiDaFila(t.id),this._patchItem(t.lista,t.key,{status:t.era})}_jaVoltou(t,e){return!!t.volta&&(e.due||null)!==t.due}_pintaFila(t,e){let a=this._aFila().filter(s=>s.tipo==="feito"&&s.lista===t&&!s.erro);return a.length?e.map(s=>{let i=a.find(r=>r.key===st(s));return i&&!this._jaVoltou(i,s)?{...s,status:i.status}:s}):e}_filaDepois(t=ed){clearTimeout(this._filaT),this._usaFila()&&this._aFila().some(e=>!e.erro)&&(this._filaT=setTimeout(()=>this._mandaFila(),t))}async _pegaVez(){this._filaEu=this._filaEu||ma();let t=ts(va);return t&&t.p!==this._filaEu&&t.ate>Date.now()?!1:(this._guardaVez(),await new Promise(e=>setTimeout(e,60)),(ts(va)||{}).p===this._filaEu)}_guardaVez(){lo(va,{p:this._filaEu,ate:Date.now()+td})}async _mandaFila(){if(this._mandando||!this._usaFila()||this._semRede())return;this._mandando=!0;let t=[],e=[],a=new Set;try{for(;await this._pegaVez();){this._fila=null;let s=this._sheet&&this._form?this._form.daFila:"",i=this._aFila().find(n=>!n.erro&&!a.has(n.id)&&n.id!==s);if(!i)break;a.add(i.id),this._mandandoId=i.id;let r=await this._mandaUm(i);if(r.rede)break;r.erro?e.push({...i,erro:r.erro}):r.texto&&t.push(r.texto)}}catch(s){console.error("ResolvIA:",s)}finally{this._mandando=!1,this._mandandoId="",(ts(va)||{}).p===this._filaEu&&lo(va,null),this.requestUpdate()}this._filaDiz(t,e),this._perguntaFila(),this._filaDepois()}async _mandaUm(t){let e=this._list(t.lista);if(!e||e.unavailable){let a=(t.vezes||0)+1;return a>=ad?this._recusado(t,e?"A lista n\xE3o est\xE1 dispon\xEDvel agora.":"A lista n\xE3o existe mais."):(this._mudaNaFila(t.id,{vezes:a}),{})}return!e.items&&!t.posto?{}:t.tipo==="novo"?this._mandaNovo(t,e):this._mandaFeito(t,e)}_recusado(t,e){return this._mudaNaFila(t.id,{erro:e,vezes:0}),t.tipo==="feito"&&this._fetchItems(t.lista),{erro:e}}_comConta(t){return new Proxy(this,{get:(e,a)=>a==="_salvando"?t:a==="requestUpdate"?()=>e.requestUpdate():e[a],set:(e,a,s)=>(a!=="_salvando"&&(e[a]=s),!0)})}_naoFoi(t,e){return e.faltou.some(a=>a.rede)?{rede:!0}:this._recusado(t,(e.faltou[0]||{}).porque||Jt)}async _mandaNovo(t,e){let a={faltou:[]},s=this._comConta(a);if(!t.posto){if(!Y(e.features,U.CREATE))return this._recusado(t,"Esta lista n\xE3o aceita itens novos.");let n={tentou:t.tentou,pedido:t.pedido,guarda:()=>this._mudaNaFila(t.id,{tentou:n.tentou,pedido:n.pedido})};if(!await s._poe(n,e,t.novo))return this._naoFoi(t,a);this._mudaNaFila(t.id,{posto:!0})}let i=t.dados;if(t.regra&&await s._setRule(e.id,{summary:t.nome,...t.regra}),i.points&&await s._setTaskPoints(e.id,t.nome,i.points),i.rooms.length&&await s._setTaskRoom(e.id,t.nome,i.rooms),i.equips.length&&await s._setTaskEquip(e.id,t.nome,i.equips),i.ext&&await s._setTaskExternal(e.id,t.nome,i.ext),(i.passos||[]).length&&await s._setTaskPassos(e.id,t.nome,i.passos),i.photos.length&&await s._setTaskPhotos(e.id,t.nome,i.photos),a.faltou.some(n=>n.rede))return{rede:!0};this._saiDaFila(t.id);let r=a.faltou.map(n=>n.oque).filter(Boolean).join(", ");return{texto:r?`\u201C${nt(t.nome,28)}\u201D foi adicionado. Faltou salvar ${r}. ${a.faltou[0].porque}`:`Adicionado em ${nt(e.name,28)}`}}async _mandaFeito(t,e){let a={faltou:[]};if(!t.posto){let s;try{s=(await this.hass.callWS({type:"todo/item/list",entity_id:e.id})||{}).items||[]}catch(n){return Be(n)?{rede:!0}:this._recusado(t,wt(n))}let i=s.find(n=>st(n)===t.key),r=!i||(gt(i)?"completed":"needs_action")===t.status||this._jaVoltou(t,i);if(r&&!(i&&t.tentou))return this._saiDaFila(t.id),this._setItems(e.id,s),{};if(!r&&(this._mudaNaFila(t.id,{tentou:!0}),!await this._comConta(a)._call("update_item",{item:t.key,status:t.status},e.id)))return this._naoFoi(t,a);if(!this._naFila(t.id))return{};this._mudaNaFila(t.id,{posto:!0})}return this._mandaPontos(t,e)}async _mandaPontos(t,e){let a={uid:t.uid,summary:t.nome},s=this._pts;await this._loadPoints(),this._pts||(this._pts=s);let i=this._pointsOf(e.id,t.nome,t.uid);if(t.status!=="completed")return(i||this._mirrored(e.id,t.uid))&&this._takePoints(e,a),this._saiDaFila(t.id),{texto:`Pendente: ${nt(t.nome,30)}`};let r=`Conclu\xEDdo: ${nt(t.nome,30)}`;if(i)try{let n=await this.hass.callWS({type:"resolvia/points/done",entity_id:e.id,uid:t.uid,summary:t.nome,done:!0});n&&n.ask?(this._perguntas=this._perguntas||[]).push({l:e,item:a,texto:r}):n&&n.points&&(r=`Conclu\xEDdo por ${n.who} \xB7 +${n.points}`)}catch(n){if(Be(n))return{rede:!0};r=`${r}. ${fa("Os pontos n\xE3o foram.",n)}`}return this._saiDaFila(t.id),{texto:r}}_filaDiz(t,e){let a=t.length>1?`${W(t.length,"item enviado","itens enviados")}`:t[0]||"",s=e.length?e.length>1?`N\xE3o deu para mandar ${e.length} itens. O motivo est\xE1 no Agora.`:`N\xE3o deu para mandar \u201C${nt(e[0].nome,28)}\u201D. ${e[0].erro}`:"",i=[a&&s?`${a}.`:a,s].filter(Boolean).join(" ");i&&this._showToast(i)}_perguntaFila(){clearTimeout(this._perguntaT);let t=this._perguntas||[];if(t.length&&!this._sheet){let{l:e,item:a,texto:s}=t.shift();this._givePoints(e,a,s,null)}t.length&&(this._perguntaT=setTimeout(()=>this._perguntaFila(),1500))}_filaParados(){return this._usaFila()?this._aFila().filter(t=>t.erro).length:0}_filaDeNovo(){this._haptic("light");let t=this._filaDe(),e=new Set(this._aFila().filter(a=>a.erro&&a.tipo==="feito").map(a=>a.lista));this._mexeNaFila(a=>a.map(s=>s.quem===t&&s.erro?{...s,erro:""}:s));for(let a of e)this._setItems(a,this._items.get(a)||[]);this._filaDepois(0)}_apagaDaFila(t){if(this._mandandoId!==t.id){if(this._haptic("light"),this._saiDaFila(t.id),t.tipo==="novo")return this._showToast("Item apagado",{label:"Desfazer",run:()=>this._poeNaFila(t)});t.erro||this._patchItem(t.lista,t.key,{status:t.era})}}_renderFila(t=""){let e=this._usaFila()?this._aFila().filter(i=>!i.posto&&(!t||i.lista===t)):[];if(!e.length)return u;let a=e.filter(i=>i.erro).length,s=a===e.length;return c`<div class="panel items fila" data-card="fila">
        <div class="mais-head"><span class="mais-ic ${s?"late":""}" aria-hidden="true">${ye(s?"circle-alert":"wifi-off")}</span><h2>${s?"N\xE3o deu para mandar":"Vai quando a conex\xE3o voltar"}</h2><small class="mh-count">${e.length}</small></div>
        ${Ut(e,i=>i.id,i=>this._renderDaFila(i,!t))}
        ${a?c`<div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._filaDeNovo()}>${ye("rotate-ccw")}Tentar de novo</button></div>`:u}
      </div>`}_renderDaFila(t,e){let a=this._list(t.lista),s=t.tipo==="novo",i=t.status==="completed",r=s&&t.novo.date&&this._dueOn()?Ct(t.novo.time?`${t.novo.date}T${t.novo.time}:00`:t.novo.date):null,n=s?()=>this._abreDaFila(t):null;return c`<div class="item" data-key=${t.id} style=${e&&a?_t(a.color,this._dark):""}>
        <span class="fila-ic" aria-hidden="true">${ye(s?"plus":i?"check":"rotate-ccw")}</span>
        <div class="it-body" @click=${()=>n&&n()}>
          <div class="it-text" ?data-abre=${s} role=${s?"button":u} tabindex=${s?"0":u} @keydown=${l=>n&&this._tecla(l,n)}>${t.nome}</div>
          ${t.erro?c`<div class="it-why">${ye("circle-alert")}<span>${t.erro}</span></div>`:u}
          <div class="chips">
            ${e?c`<span class="tag ${a?"list":""}">${ye(a&&a.icon||"list-checks")}${a?a.name:t.nomeLista}</span>`:u}
            <span class="tag">${ye(s?"list-plus":i?"circle-check":"rotate-ccw")}${s?"Novo":i?"Conclu\xEDdo":"Pendente"}</span>
            ${r?c`<span class="tag ${r.tone==="late"||r.tone==="today"?r.tone:""}">${ye(r.time?"clock":"calendar")}${r.text}</span>`:u}
          </div>
        </div>
        <button type="button" class="icon-btn" ?disabled=${this._mandandoId===t.id} aria-label=${s?`Apagar ${t.nome}`:`N\xE3o mandar ${t.nome}`} @click=${()=>this._apagaDaFila(t)}>${ye("x")}</button>
      </div>`}};var sd=["vermelho","coral","laranja","ouro","verde","menta","turquesa","azul","indigo","lilas","rosa","grafite"];var _r=o=>String(o||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/\s+/g," ");function od(o,t){let e=_r(t);if(!e||!Array.isArray(o))return null;let a=n=>_r(n&&(n.nome!=null?n.nome:n.name)||""),s=o.find(n=>a(n)===e);if(s)return s;let i=e.split(" ")[0],r=o.filter(n=>a(n).split(" ")[0]===i);return r.length===1?r[0]:null}function wr(o,t){let e=od(o,t);return e&&sd.includes(e.cor)?e.cor:""}var $e=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X["list-checks"])}</svg>`,es=[5,10,20,30,50],Nt=o=>String(o||"").replace(/\s*\[cr:[0-9a-f]{8}\]\s*$/,"").replace(/\s*\[cr:[0-9a-f]{8}\]/g,""),yr=o=>{let t=/\[cr:[0-9a-f]{8}\]/.exec(String(o||""));return t?t[0]:""},id={semana:"toda semana",quinzena:"a cada 15 dias",mes:"todo m\xEAs"},$r=o=>class extends o{async _loadPoints(){if(!(!this.hass||!this.hass.resolvia)){try{this._pts=await this.hass.callWS({type:"resolvia/points/get"})}catch{this._pts=null}this.requestUpdate()}}_pessoaCor(t){let e=this._pts&&this._pts.placar,a=Vt(wr(e&&e.pessoas||[],t));return a?_t(a,this._dark):""}_ptsActive(){let t=this._pts;return!!(t&&t.on&&t.placar&&t.placar.ativo)}_ptsPode(){let t=this._pts&&this._pts.placar;return!!(t&&t.ativo&&!t.desligado)}_rawPoints(t,e){let a=this._pts&&this._pts.points&&this._pts.points[t];return a&&a[ua(e)]||0}_mirrored(t,e){let a=this._pts&&this._pts.espelho&&this._pts.espelho[t];return e&&a&&a[e]||null}_pointsOf(t,e,a=null){let s=this._mirrored(t,a);return s?this._pts.on&&this._pts.placar&&this._pts.placar.ativo&&s.pontos||0:this._ptsActive()?this._rawPoints(t,e):0}async _setTaskPoints(t,e,a,s=null){try{this._pts=await this.hass.callWS({type:"resolvia/points/set",entity_id:t,summary:e,points:a||0,...s!=null?{previous_summary:s}:{}}),this.requestUpdate()}catch(i){qt(this,i,"os pontos",yt("N\xE3o consegui salvar os pontos.",i))}}async _setPointsOn(t){await this._saveAppPrefs({points_on:t?!0:null}),await this._loadPoints(),this._haptic("light")}async _givePoints(t,e,a,s,i=null){let r;try{r=await this.hass.callWS({type:"resolvia/points/done",entity_id:t.id,uid:e.uid,summary:e.summary,done:!0,...i?{quem:i}:{}})}catch(d){this._showToast(`${a}. ${fa("Os pontos n\xE3o foram.",d)}`,s);return}if(r&&r.ask){this._openSheet("who",{title:e.summary,points:r.points,participantes:r.participantes,run:d=>{this._closeSheet(!0),d?this._givePoints(t,e,a,s,d):this._showToast(a,s)}});return}if(!r||!r.points){this._showToast(a,s);return}let n=`Conclu\xEDdo por ${r.who} \xB7 +${r.points}`,l=(r.participantes||[]).filter(d=>d!==r.who);if(l.length===1){let d=l[0];this._showToast(n,{label:`Foi ${d}`,run:()=>this.hass.callWS({type:"resolvia/points/reassign",key:r.key,quem:d}).then(()=>this._showToast(`Pontos para ${d}`)).catch(p=>this._showToast(yt("Os pontos n\xE3o mudaram.",p)))})}else this._showToast(n,s)}_takePoints(t,e){!this._mirrored(t.id,e.uid)&&(!this._rawPoints(t.id,e.summary)||!(this._pts&&this._pts.on))||this.hass.callWS({type:"resolvia/points/done",entity_id:t.id,uid:e.uid,summary:e.summary,done:!1}).catch(()=>{})}_renderPointsTag(t,e){let a=this._pointsOf(t,e.summary,e.uid);return a?c`<span class="pts" title="${a} pontos para quem concluir" aria-label="${a} pontos">+${a}</span>`:u}_renderPointsField(t){if(t.mirrored)return u;if(!this._ptsActive())return u;let e=t.points||0,a=t.pointsCustom||e>0&&!es.includes(e);return c`<div class="field">
        <span class="flabel">${$e("trophy","lbl-ic")}Pontos para quem concluir</span>
        <div class="chip-row grid pts-row">
          <button class="pick ${!e&&!a?"on":""}" @click=${()=>this._setForm({points:0,pointsCustom:!1})}>${$e("x")}<span>Sem pontos</span></button>
          ${es.map(s=>c`<button class="pick ${e===s&&!a?"on":""}" @click=${()=>this._setForm({points:s,pointsCustom:!1})}>${$e("trophy")}<span>+${s}</span></button>`)}
          <button class="pick ${a?"on":""}" @click=${()=>this._setForm({pointsCustom:!0,points:e||15})}>${$e("trophy")}<span>Outro</span></button>
        </div>
        ${a?c`<div class="time-row">
              <input type="text" inputmode="numeric" maxlength="4" class="num" .value=${String(e||"")} @input=${s=>this._setForm({points:Math.max(0,Math.min(1e3,parseInt(ie(s),10)||0))})} />
              <span class="tl">pontos</span>
            </div>`:u}
        ${""}
      </div>`}_renderWhoSheet(){let t=this._form;return c`
        <div class="sheet-head">
          <h3 class="display">${$e("trophy","sh-ic")}Quem fez?</h3>
          <button class="icon-btn" tabindex="-1" @click=${()=>t.run("")} aria-label="Fechar">${$e("x")}</button>
        </div>
        <p class="sheet-note top">${nt(t.title||"",40)} · <b>+${t.points} pontos</b></p>
        <div class="who-grid">
          ${(t.participantes||[]).map(e=>c`<button class="who-btn" style=${this._pessoaCor(e)} @click=${()=>t.run(e)}><span class="who-av">${(e||"?").trim().charAt(0).toUpperCase()}</span><b>${e}</b></button>`)}
        </div>
        <button class="btn outline" @click=${()=>t.run("")}>${$e("x")}Ninguém do placar (sem pontos)</button>
      `}_renderRewardsPanel(){let t=this._pts;if(!t)return u;let e=t.placar,a=!!t.on,s=Object.values(t.points||{}).reduce((n,l)=>n+Object.keys(l).length,0),i=c`<div class="row switch-row">
          <div class="grow">
            <div class="label">${$e("trophy","lbl-ic")}Usar recompensas</div>
            <div class="hint" style="white-space:normal">${a?s?`${W(s,"item vale","itens valem")} pontos.`:"Abra um item e escolha \u201CPontos para quem concluir\u201D.":this._ptsPode()?"Cada item pode valer pontos para quem concluir.":e?e.desligado?"Ligue antes em CronologIA \u203A Mais \u203A Configura\xE7\xF5es \u203A Integra\xE7\xF5es \u203A Tarefas do ResolvIA.":"Ligue antes o placar em CronologIA \u203A Recompensas.":"Precisa do CronologIA no mesmo Home Assistant, com o placar das Recompensas."}</div>
          </div>
          <label class="switch"><input type="checkbox" switch role="switch" .checked=${a} ?disabled=${!a&&!this._ptsPode()} @change=${n=>this._setPointsOn(n.target.checked)} aria-label="Usar recompensas" /><span class="track"></span></label>
        </div>`;if(!a)return c`<div class="panel" id="recompensas">
          ${this._secHead("trophy","CronologIA","Os pontos de quem conclui v\xE3o para as Recompensas do CronologIA.")}
          ${i}
        </div>`;let r=e?e.desligado?{tone:"warn",title:`Integra\xE7\xE3o desligada no CronologIA ${e.versao}`.trim(),text:"Ligue em CronologIA \u203A Mais \u203A Configura\xE7\xF5es \u203A Integra\xE7\xF5es \u203A Tarefas do ResolvIA \u203A Usar a integra\xE7\xE3o para os itens daqui valerem pontos."}:e.ativo?{tone:"ok",title:`Conectado ao placar do CronologIA ${e.versao}`.trim(),text:`${e.participantes.join(" \xD7 ")} \xB7 fecha ${id[e.periodo]||(e.cada?`a cada ${e.cada}`:"toda semana")}. ${e.eu?`Para voc\xEA, os pontos v\xE3o para ${e.eu}.`:"Voc\xEA n\xE3o est\xE1 no placar: ao concluir, o app pergunta quem fez."}`}:{tone:"warn",title:`Placar desligado no CronologIA ${e.versao}`.trim(),text:"Ligue o placar em CronologIA \u203A Recompensas para os itens daqui valerem pontos."}:{tone:"off",title:"CronologIA n\xE3o encontrado",text:"Com o CronologIA no mesmo Home Assistant, os itens daqui podem valer pontos no placar das Recompensas."};return c`<div class="panel" id="recompensas">
        ${this._secHead("trophy","CronologIA","Os pontos de quem conclui v\xE3o para as Recompensas do CronologIA.")}
        ${i}
        <div class="sub-op"><div class="sub-box"><div class="ai-state ${r.tone}"><span class="dot"></span><div><b>${r.title}</b><span>${r.text}</span></div></div></div></div>
      </div>`}};var kr=o=>String(o).padStart(2,"0"),He=o=>`${o.getFullYear()}-${kr(o.getMonth()+1)}-${kr(o.getDate())}`,Ue=o=>{let[t,e,a]=String(o).split("-").map(Number);return new Date(t,e-1,a)},po=(o,t)=>new Date(o,t+1,0).getDate(),Ar=(o,t)=>He(new Date(Math.floor(o/12),o%12,Math.min(t,po(Math.floor(o/12),o%12)))),ho=["janeiro","fevereiro","mar\xE7o","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"],as=["domingo","segunda","ter\xE7a","quarta","quinta","sexta","s\xE1bado"];function Sr(o){let t=Ue(o);for(let e=0;e<30&&!Xi(t);e++)t=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1);return He(t)}function qr(o,t){let e=Ue(t),a=He(new Date(e.getFullYear(),e.getMonth(),e.getDate()+(Number(o&&o.days)||0)));return o&&o.uteis?Sr(a):a}function Cr(o,t){let e=rd(o,t);return e&&o.uteis?Sr(e):e}function rd(o,t){let e=Ue(t);if(o&&o.tipo==="semana"&&Array.isArray(o.dias)&&o.dias.length)for(let a=1;a<=7;a++){let s=new Date(e.getFullYear(),e.getMonth(),e.getDate()+a);if(o.dias.includes(s.getDay()))return He(s)}if(o&&o.tipo==="mes"&&o.dia>=1)for(let a=0;a<=2;a++){let s=new Date(e.getFullYear(),e.getMonth()+a+1,0).getDate(),i=He(new Date(e.getFullYear(),e.getMonth()+a,Math.min(o.dia,s)));if(i>t)return i}if(o&&o.tipo==="ano"&&o.dia>=1){let a=e.getFullYear()*12+o.mes-1;return[a,a+12].map(s=>Ar(s,o.dia)).find(s=>s>t)}if(o&&o.tipo==="meses"&&o.dia>=1){let[a,s]=o.desde.split("-").map(Number),i=a*12+s-1,r=Math.max(0,Math.floor((e.getFullYear()*12+e.getMonth()-i)/o.cada));return[r,r+1].map(n=>Ar(i+n*o.cada,o.dia)).find(n=>n>t)}return null}function uo(o,t){let e=Ue(t);return Cr(o,He(new Date(e.getFullYear(),e.getMonth(),e.getDate()-1)))}var Er=(o,t)=>uo({tipo:"mes",dia:o},t).slice(0,7);function Mr(o,t,e){return Cr(o,t&&t>e?t:e)}function Or(o,t){let e=Ue(o),a=Ue(t);return Math.round((Date.UTC(a.getFullYear(),a.getMonth(),a.getDate())-Date.UTC(e.getFullYear(),e.getMonth(),e.getDate()))/864e5)}var nd=o=>o.length<2?o.join(""):`${o.slice(0,-1).join(", ")} e ${o[o.length-1]}`;function ee(o){if(!o)return"";if(o.uteis){let e=ee({...o,uteis:!1});return e==="todo dia"?"todo dia \xFAtil":`${e}, em dia \xFAtil`}if(o.tipo==="semana"){let e=o.dias||[];return e.length===7?"todo dia":e.length===1?`${e[0]===0||e[0]===6?"todo":"toda"} ${as[e[0]]}`:nd(e.map(a=>as[a]))}if(o.tipo==="mes")return`todo dia ${o.dia}`;if(o.tipo==="ano")return`todo dia ${o.dia} de ${ho[o.mes-1]}`;if(o.tipo==="meses")return`a cada ${o.cada} meses, no dia ${o.dia}`;let t=o.days;return t===1?"todo dia":t===7?"toda semana":t===14?"a cada 2 semanas":t===30?"todo m\xEAs":`a cada ${t} dias`}function Tr(o){return o?o.tipo==="semana"?Math.max(1,Math.round(7/((o.dias||[]).length||1))):o.tipo==="mes"?30:o.tipo==="ano"?365:o.tipo==="meses"?30*o.cada:Number(o.days)||0:0}var mo=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X["list-checks"])}</svg>`,Ve=(o,t)=>JSON.stringify(o??null)===JSON.stringify(t??null),Pr=o=>o.length<2?o.join(""):`${o.slice(0,-1).join(", ")} e ${o.at(-1)}`,ba=(o,t)=>o?`${o}${t?` ${t}`:""}`:"",fo=({date:o,time:t})=>t?`${o}T${t}:00`:o,ss={pointsOrig:0,roomsOrig:[],equipsOrig:[],extOrig:null,photosOrig:[],passosOrig:[]},Dr="Escolha uma lista que aceite itens novos.",Ir=o=>class extends o{_salvaComeca(t="",e=""){let a={faltou:[],fora:e,vez:this._salvaVez=(this._salvaVez||0)+1};return this._salvando=a,t&&this._setForm({busy:t,vez:a.vez,erro:"",aviso:""}),a}_salvaAqui(t){return!!(this._sheet&&this._form&&this._form.vez===t.vez)}async _salvaCerto(t){try{return await t()}catch(e){console.error("ResolvIA:",e),this._salvando&&this._salvaParou(this._salvando,Jt)}}_salvaFim(t){return this._salvando===t&&(this._salvando=null),t.faltou.length?{oque:Pr([...new Set(t.faltou.map(e=>e.oque).filter(Boolean))]),porque:t.faltou[0].porque}:null}_salvaParou(t,e="",a={}){let s=this._salvaFim(t)||{oque:"",porque:""},i=[e,s.oque&&`Faltou salvar ${s.oque}.`,s.porque].filter(Boolean).join(" ")||Jt;this._salvaVolta(t,{...a,erro:i},i)}_salvaVolta(t,e,a=""){this._salvaFim(t),this._salvaAqui(t)?(this._setForm({...e,busy:""}),this._mostraAviso()):this._showToast([t.fora,a].filter(Boolean).join(" ")),this._janelaSalvou(!1,"",()=>{})}_salvaDiz(t){this._setForm({erro:"",aviso:"",...t}),this._mostraAviso()}_mostraAviso(){this.updateComplete&&this.updateComplete.then(()=>{let t=this.renderRoot&&this.renderRoot.querySelector(".sheet .salva-aviso");if(t)for(let e of[t.nextElementSibling,t])e.scrollIntoView({block:"nearest"})})}_avisoSalvar(t){let e=t.erro||t.aviso||(t.sumiu?`${t.sumiu==="lista"?"A lista desse item n\xE3o existe mais.":"Esse item foi apagado em outro aparelho."} O que voc\xEA escreveu est\xE1 aqui.`:"");return e?c`<div class="imp-error salva-aviso ${t.erro?"":"soft"}" role="alert">${mo("circle-alert")}<span>${e}</span></div>`:u}_icSalva(t,e,a){return t.busy===e?mo("loader-circle","ai-spin"):mo(a)}async _call(t,e,a,s=!1,i=null){try{return await this.hass.callService("todo",t,e,{entity_id:a},...i?[i]:[]),!0}catch(r){return console.error("ResolvIA:",t,r),typeof s=="function"&&s(r)||(this._salvando&&!s?qt(this,r):this._inHA()||this._showToast(wt(r))),!1}}_dueFields(t,e,a,s){let i=t.features;return e?a&&Y(i,U.DUE_DATETIME)?{due_datetime:`${e} ${a}:00`}:Y(i,U.DUE_DATE)?{due_date:e}:Y(i,U.DUE_DATETIME)?{due_datetime:`${e} ${a||"09:00"}:00`}:{}:s?Y(i,U.DUE_DATE)?{due_date:null}:Y(i,U.DUE_DATETIME)?{due_datetime:null}:{}:{}}async _addFull(t,{summary:e,description:a,date:s,time:i},r=""){let n={item:e,...this._dueFields(t,s,i,!1)};return a&&Y(t.features,U.DESCRIPTION)&&(n.description=a),this._call("add_item",n,t.id,!1,r?{pedido:r}:null)}async _poe(t,e,a){let s=JSON.stringify([e.id,a]),i=this._indo=this._indo||new Map;return i.has(s)||i.set(s,this._poeUm(t,e,a).finally(()=>i.delete(s))),i.get(s)}async _poeUm(t,e,a){let s=`${e.id}|${a.summary}`,i=(t.tentou||{})[s];if(i)try{let l=await this.hass.callWS({type:"todo/item/list",entity_id:e.id});if((l&&l.items||[]).some(d=>!gt(d)&&d.summary===a.summary&&!i.includes(st(d))))return!0}catch(l){return qt(this,l),!1}t.tentou={...t.tentou,[s]:i||((this._list(e.id)||e).items||[]).map(st)};let r=JSON.stringify([e.id,a]);t.pedido={...t.pedido,[r]:(t.pedido||{})[r]||ma()},t.guarda&&t.guarda();let n=await this._addFull(e,a,t.pedido[r]);return n&&(delete t.tentou[s],delete t.pedido[r]),n}async _esperaFotos(t){for(;this._salvaAqui(t)&&this._form.photosBusy>0&&this.hass.connected!==!1;)await new Promise(e=>setTimeout(e,120));return!t.faltou.length}async _relerDados(){if(this.hass&&this.hass.connected===!1)return;let t=this._pts;await Promise.all([this._loadPoints(),this._loadRooms(),this._loadExternal(),this._loadPassos(),this._loadPhotos()]),this._pts||(this._pts=t)}_dadosDe(t,e){let a=this._rawPoints(t,e),s=this._roomIdsOf(t,e),i=this._equipIdsOf(t,e),r=this._externalRaw(t,e),n=this._photosOf(t,e),l=this._passosOf(t,e);return{points:a,pointsOrig:a,room:s[0]||null,rooms:s,roomsOrig:s,equips:i,equipsOrig:i,ext:r,extOrig:r,photos:n,photosOrig:n,passos:l,passosOrig:l}}_oQueTinha(t,e){let a=this._ruleFor(t,e);return{...this._dadosDe(t,e.summary),regra:a?this._ruleSpec(a):null}}async _gravaDados(t,e,a,s=null){let i=s&&s.list===t?s.summary:null,n=!!s&&i==null?{...a,extOrig:null,photosOrig:[],passosOrig:[],pointsOrig:0}:a;((n.points||0)!==(n.pointsOrig||0)||i!=null&&n.points)&&await this._setTaskPoints(t,e,n.points||0,i),await this._saveTaskPlace(t,e,a,s),await this._saveTaskExternal(t,e,n,i),await this._saveTaskPassos(t,e,n,i),await this._saveTaskPhotos(t,e,n,i)}async _saveItem(t=!1){let e=this._form;if(!e||e.busy)return;let a=this._fraseDe(e),s=(a?a.nome:e.summary||"").trim();return s?this._salvaCerto(()=>e.mode==="add"||e.sumiu?this._adicionaItem(e,s,t):this._salvaItem(e,s)):this._recusar("summary")}_nomeRepetido(t,e,a,s,i=""){if(!t.appDue&&!t.appNotas)return!1;let r=ua(e),n=(t.items||[]).find(p=>!gt(p)&&ua(p.summary)===r&&st(p)!==i),l=n?[t.appDue&&(a.date||n.due)&&"o prazo",t.appNotas&&((a.description||"").trim()||Nt(n.description).trim())&&"as observa\xE7\xF5es"].filter(Boolean):[],d=`${t.id}|${r}`;return!l.length||a.passouNome===d?!1:(this._salvaDiz({passouNome:d,aviso:`J\xE1 h\xE1 \u201C${nt(n.summary,40)}\u201D em ${nt(t.name,28)}, e dois com o mesmo nome dividem ${Pr(l)}. Mude o nome ou toque em ${s} de novo.`}),!0)}async _adicionaItem(t,e,a){let s=this._list(t.target);if(!s||!Y(s.features,U.CREATE))return this._salvaDiz({erro:Dr});if(this._nomeRepetido(s,e,t,t.sumiu?"Adicionar de novo":"Adicionar"))return;let i=this._salvaComeca(a?"outro":"salvar",`\u201C${nt(e,28)}\u201D n\xE3o foi adicionado.`);if(a||this._janelaSalva(),this._haptic("light"),!await this._esperaFotos(i))return this._salvaParou(i);this._salvaAqui(i)&&(t=this._form);let r={summary:e,description:(t.description||"").trim(),date:t.date||null,time:t.time||null},n={tentou:t.tentou,pedido:t.pedido},l=(n.tentou||{})[`${s.id}|${e}`]||(s.items||[]).map(st);if(!(!(this._usaFila()&&this._semSinal())&&await this._poe(n,s,r)))return this._guardaNovo(i,t,s,r,n,a)||this._salvaParou(i,i.faltou.length?"":ue,n);t.daFila&&this._saiDaFila(t.daFila),this._ultimaLista(s.id);let p=this._repSpec(t);if(p&&await this._setRule(s.id,{summary:e,...p}),await this._gravaDados(s.id,e,{...t,...ss}),i.faltou.length){i.fora="";let m={...r,iguais:l};return this._salvaParou(i,`\u201C${nt(e,28)}\u201D foi adicionado.`,{...ss,mode:"edit",sumiu:"",listId:s.id,target:s.id,key:"",de:m,repeatOrig:"null",hadNotes:!!r.description,tentou:null,pedido:null,daFila:"",passou:"*"})}this._salvaFim(i);let h=this._salvaAqui(i);if(h&&a?this._abreOutro(()=>this._openAdd(s.id,{room:t.room||null,rooms:this._pickedRooms(t),equips:t.equips||[]})):h&&this._closeSheet(),a)this._janelaAdicionou(e);else if(this._janelaSalvou(!0,e,()=>{}))return;h&&a?this._showToast("Adicionado. Pode adicionar o pr\xF3ximo."):(!h||this._view().id!==s.id)&&this._showToast(`Adicionado em ${nt(s.name,28)}`)}_abreOutro(t){t();let e=this.renderRoot&&this.renderRoot.querySelector(".sheet");e&&(e.scrollTop=0)}_oItem(t,e){let a=e&&e.items||[],s=t.de;return a.find(i=>st(i)===t.key)||s&&a.find(i=>!gt(i)&&i.summary===s.summary&&!(s.iguais||[]).includes(st(i)))||null}_mudancas(t,e,a,s){let i=t.de||{},r=t.dadosEm||a.summary,n=Ot(a.due),l=this._ruleFor(e.id,a),d=this._dadosDe(e.id,r),p=(q,$,O,M,V)=>{let P=!Ve(O,$);return{oque:q,mudei:P,outro:P&&!Ve(M,$)&&!Ve(M,O),fica:P?O:M,agora:M,diz:V}},h=(q,$)=>q.map($).filter(Boolean).join(", "),m={rooms:this._formRooms(t),equips:this._equipsOn()?t.equips||[]:[]},f={rooms:d.rooms,equips:d.equips},b=!Ve(f.equips,t.equipsOrig||[]),y=Nt(a.description).trim(),_=t.photosOrig||[],g=t.photos||[],w=[...g.filter(q=>!_.includes(q)||d.photos.includes(q)),...d.photos.filter(q=>!_.includes(q)&&!g.includes(q))];return{nome:p("Item",i.summary,s,a.summary,`\u201C${nt(a.summary||"",60)}\u201D`),notas:p("Observa\xE7\xF5es",(i.description||"").trim(),(t.description||"").trim(),y,y?`\u201C${nt(y,120)}\u201D`:"nenhuma"),prazo:p("Prazo",ba(i.date,i.time),ba(t.date,t.time),n?ba(n.date,n.time):"",n?Ct(a.due).text:"sem prazo"),repetir:p("Repete",t.repeatOrig||"null",this._repKey(t),l?this._repKey(this._repForm(l)):"null",l?ee(l):"n\xE3o"),pontos:p("Pontos",t.pointsOrig||0,t.points||0,d.points,String(d.points||"nenhum")),lugar:p(b?"Equipamento":"C\xF4modo",{rooms:t.roomsOrig||[],equips:t.equipsOrig||[]},m,f,(b?h(f.equips,q=>(this._equipOf(q)||{}).nome):h(f.rooms,q=>this._roomName(q)))||"nenhum"),quem:p("Quem faz",t.extOrig,t.ext,d.ext,d.ext?d.ext===!0?"Servi\xE7o externo":d.ext:"N\xF3s mesmos"),anexos:{mudei:!Ve(g,_),outro:!1,fica:w,agora:d.photos},passos:{mudei:!Ve(Tt(t.passos),Tt(t.passosOrig)),outro:!1,fica:gr(Tt(t.passosOrig),Tt(t.passos),d.passos),agora:d.passos}}}async _salvaItem(t,e){let a=this._salvaComeca("salvar",`\u201C${nt(e,28)}\u201D n\xE3o foi salvo.`);if(this._janelaSalva(),!await this._esperaFotos(a))return this._salvaParou(a);this._salvaAqui(a)&&(t=this._form);let s=this._list(t.listId),i=this._oItem(t,s);if(!i)return this._sumiu(a,t,s);let r=this._mudancas(t,s,i,e),n=this._list(t.target)||s,l=n.id!==s.id;if((l||r.nome.mudei||r.prazo.mudei||r.notas.mudei)&&this._nomeRepetido(n,r.nome.fica,t,l?"Mover":"Salvar",l?"":st(i)))return this._salvaVolta(a,{});if(l||r.nome.mudei||r.pontos.mudei||r.lugar.mudei||r.quem.mudei||r.anexos.mudei||r.passos.mudei){if(await this._relerDados(),s=this._list(t.listId)||s,i=this._oItem(t,s),!i)return this._sumiu(a,t,s);r=this._mudancas(t,s,i,e)}let p=Object.values(r).filter(w=>w.outro),h=JSON.stringify(p.map(w=>[w.oque,w.agora]));if(p.length&&t.passou!==h&&t.passou!=="*"){let w=`Tamb\xE9m mudou em outro aparelho. ${p.map(q=>`${q.oque}: ${q.diz}`).join("; ")}. Para ficar com o seu, salve de novo.`;return this._salvaVolta(a,{passou:h,erro:"",aviso:w},w)}let m=r.nome.fica,f=t.dadosEm||i.summary,b={points:r.pontos.fica,pointsOrig:r.pontos.agora,room:r.lugar.fica.rooms[0]||null,rooms:r.lugar.fica.rooms,roomsOrig:r.lugar.agora.rooms,equips:r.lugar.fica.equips,equipsOrig:r.lugar.agora.equips,ext:r.quem.fica,extOrig:r.quem.agora,photos:r.anexos.fica,photosOrig:r.anexos.agora,passos:r.passos.fica,passosOrig:r.passos.agora},y=this._ruleFor(s.id,i),_=r.repetir.mudei?this._repSpec(t):y?this._ruleSpec(y):null;if(l){let w=r.prazo.mudei?t:Ot(i.due)||{},q={tentou:t.tentou,movidos:t.movidos},$=await this._leva(s,i,n,{summary:m,description:r.notas.fica,date:w.date||null,time:w.time||null,regra:_,dados:b,onde:f},q);if(!$||a.faltou.length||!await this._tiraDaLista(s,[i],!0))return this._salvaParou(a,$?`O item j\xE1 est\xE1 em ${nt(n.name,28)}, mas n\xE3o saiu daqui.`:"",{...q,passou:"*"})}else{let w={item:st(i)};if(m!==i.summary&&(w.rename=m),Y(s.features,U.DESCRIPTION)&&r.notas.mudei){let q=yr(i.description);w.description=q?`${r.notas.fica}${r.notas.fica?" ":""}${q}`:r.notas.fica||null}if(r.prazo.mudei&&Object.assign(w,this._dueFields(s,t.date,t.time,!0)),Object.keys(w).length>1){if(!await this._call("update_item",w,s.id))return!a.faltou.some($=>$.rede)&&await this._saiuDaLista(t,s)?this._sumiu(a,t,s):this._salvaParou(a);w.rename&&this._patchItem(s.id,st(i),{summary:m})}if(await this._gravaDados(s.id,m,b,f!==m?{list:s.id,summary:f}:null),r.repetir.mudei&&await this._setRule(s.id,{uid:i.uid,summary:m,..._||{days:null}}),a.faltou.length)return this._salvaParou(a,"",{key:i.uid||m,dadosEm:f,passou:"*",de:{...t.de,summary:e,description:(t.description||"").trim(),date:t.date,time:t.time}})}this._salvaFim(a);let g=this._salvaAqui(a);g&&this._closeSheet(),!this._janelaSalvou(!0,m,()=>{})&&(l?this._showToast(`Movido para ${nt(n.name,28)}`):r.repetir.mudei&&_?this._showToast(`Repete ${ee(_)}${_.tipo?"":" depois de concluir"}`):g||this._showToast(`Salvo: ${nt(m,28)}`))}async _saiuDaLista(t,e){try{let a=await this.hass.callWS({type:"todo/item/list",entity_id:e.id});return!!(a&&a.items)&&!this._oItem(t,a)}catch{return!1}}_sumiu(t,e,a){if(!e.key||a&&(a.unavailable||!a.items))return this._salvaParou(t,"Essa lista n\xE3o respondeu. Espere um pouco e tente de novo.");this._salvaVolta(t,{...ss,photosAt:null,sumiu:a?"item":"lista",target:this._listaPraNovo(e.target)||e.target},a?"Esse item foi apagado em outro aparelho.":"A lista desse item n\xE3o existe mais.")}async _leva(t,e,a,s,i={}){let r=`${t.id}|${st(e)}|${a.id}|${s.summary}`;if(!((this._list(a.id)||a).items||[]).some(l=>!gt(l)&&l.summary===s.summary)||!(i.movidos||[]).includes(r)){if(!await this._poe(i,a,s))return!1;i.movidos=[...i.movidos||[],r]}return s.regra&&await this._setRule(a.id,{summary:s.summary,...s.regra}),await this._gravaDados(a.id,s.summary,s.dados,{list:t.id,summary:s.onde||e.summary}),!0}async _moveItem(t,e,a,s=null,i={}){let r=(s?s.date?s:null:Ot(e.due))||{},{regra:n,...l}=this._oQueTinha(t.id,e);return this._leva(t,e,a,{summary:e.summary||"",description:Nt(e.description),date:r.date||null,time:r.time||null,regra:n,dados:l},i)}async _tiraDaLista(t,e,a=!1){let s=e.map(i=>this._ruleFor(t.id,i)).filter(Boolean);if(!await this._call("remove_item",{item:e.map(st)},t.id,!1,a?{fica:a}:null))return!1;for(let i of s)await this._setRule(t.id,{uid:i.uid,summary:i.match||i.summary,days:null});return!0}async _moveSelected(t){let e=this._list(this._sel.listId),a=this._list(t);if(!e||!a)return;let s=this._bulkRows().map(m=>m.i);this._closeSheet(),this._endSelect();let i=this._salvaComeca();await this._relerDados();let r=this._movendo||{},n=[];for(let m of s){let f=i.faltou.length;if(await this._moveItem(e,m,a,null,r)&&i.faltou.length===f)n.push(m);else if(i.faltou.some(b=>b.rede))break}let l=n.length,d=!l||await this._tiraDaLista(e,n,!0);this._movendo=d&&l===s.length?null:r;let p=this._salvaFim(i)||{porque:""};this._haptic("light");let h=nt(a.name,28);d?l<s.length?this._showToast(`${l?`Movidos ${l} de ${s.length} para ${h}. `:""}${p.porque||Jt}`):this._showToast(`${l} ${l===1?"item movido":"itens movidos"} para ${h}`):this._showToast(`${l===1?"O item j\xE1 est\xE1":"Os itens j\xE1 est\xE3o"} em ${h}, mas n\xE3o ${l===1?"saiu":"sa\xEDram"} daqui. ${p.porque}`)}async _deleteItem(){let t=this._form;if(t.busy)return;let e=this._list(t.listId),a=this._oItem(t,e);if(e&&a&&this._janelaSalva(),this._closeSheet(),!e||!a)return;this._haptic("warning");let[s]=await this._apaga(e,[a]);if(!s)return this._janelaSalvou(!1,"",()=>this._openEdit(e,a));this._janelaSalvou(!0,a.summary)||this._showToast("Item apagado",Y(e.features,U.CREATE)?this._desfazer([{l:e,item:a,tinha:s}]):null)}async _apaga(t,e){let a=new Set(e.map(st));this._setItems(t.id,(t.items||[]).filter(i=>!a.has(st(i)))),await this._relerDados();let s=e.map(i=>this._oQueTinha(t.id,i));return await this._tiraDaLista(t,e)?s:(this._setItems(t.id,t.items),[])}async _apagarSel(t){this._closeSheet(),this._bsel?this._endBulk():this._endSelect(),this._haptic("warning");let e=new Map;for(let{l:i,i:r}of t){let n=e.get(i.id)||{l:i,itens:[]};n.itens.push(r),e.set(i.id,n)}let a=[];for(let{l:i,itens:r}of e.values())(await this._apaga(i,r)).forEach((l,d)=>a.push({l:i,item:r[d],tinha:l}));if(!a.length)return;let s=a.filter(({l:i})=>Y(i.features,U.CREATE));this._showToast(a.length===t.length?W(a.length,"item apagado","itens apagados"):`Apagados ${a.length} de ${t.length}`,s.length?this._desfazer(s):null)}_desfazer(t){return{label:"Desfazer",run:async()=>{let e=this._salvaComeca(),a=[];for(let r of t)(a.length||!await this._devolve(r))&&a.push(r);let s=this._salvaFim(e);if(!s)return;if(!a.length)return this._showToast(`${t.length===1?`\u201C${nt(t[0].item.summary,28)}\u201D voltou`:"Os itens voltaram"}, mas faltou salvar ${s.oque}.`);let i=t.length-a.length;this._showToast(`${i?`Voltaram ${i} de ${t.length}. `:""}${s.porque}`,this._desfazer(a))}}}async _devolve(t){let{l:e,item:a,tinha:s}=t,i=this._list(e.id)||e,r=Ot(a.due)||{};return await this._poe(t,i,{summary:a.summary,description:a.description,date:r.date||null,time:r.time||null})?(s.regra&&await this._setRule(i.id,{summary:a.summary,...s.regra}),await this._gravaDados(i.id,a.summary,{...s,...ss}),gt(a)&&Y(i.features,U.UPDATE)&&!(e.items||[]).some(n=>n!==a&&n.summary===a.summary)&&await this.hass.callService("todo","update_item",{item:a.summary,status:"completed"},{entity_id:i.id}).catch(()=>{}),!0):!1}_podeAdiar(t,e){return this._dueOn()&&Y(t.features,U.UPDATE)&&(Y(t.features,U.DUE_DATE)||Y(t.features,U.DUE_DATETIME))&&!this._mirrored(t.id,e.uid)}_openAdiar(t,e){this._openSheet("adiar",{listId:t.id,key:st(e),nome:e.summary,date:null,cal:null})}async _adia(t){let{listId:e,key:a}=this._form,s=this._list(e),i=(s&&s.items||[]).find(d=>st(d)===a);if(this._closeSheet(),!i)return this._showToast("Esse item n\xE3o est\xE1 mais na lista.");let r=Ot(i.due)||{},n={date:t,time:r.time||null};if(this._haptic("light"),!await this._poePrazo(s,a,n,i.due))return;let l=Ct(fo(n)).text;this._showToast(`Adiado para ${l.charAt(0).toLowerCase()}${l.slice(1)}`,{label:"Desfazer",run:()=>this._poePrazo(s,a,r,fo(n))})}async _poePrazo(t,e,a,s){this._patchItem(t.id,e,{due:fo(a)});let i=await this._call("update_item",{item:e,...this._dueFields(t,a.date,a.time,!0)},t.id,!0);return i||this._patchItem(t.id,e,{due:s}),i}async _importAdd(t=!1){if(!this._form.busy)return this._salvaCerto(()=>this._adicionaItens(t&&!this._parentSheet))}async _adicionaItens(t){this._setForm({items:this._form.items.map((b,y)=>({...b,k:y}))});let e=this._form,a=e.items.filter(b=>b.on&&b.text.trim()).map(b=>({...b,nome:b.text.trim(),dest:this._importListOf(b)})),s=this._list(e.target);if(!a.length)return;if(!s||a.some(b=>!this._list(b.dest)))return this._salvaDiz({erro:Dr});let i=this._salvaComeca(t?"outro":"salvar","Os itens n\xE3o foram adicionados.");t||this._janelaSalva(),this._ultimaLista(s.id);let r={tentou:e.tentou},n=new Set,l=new Set;for(let b of a){if(!await this._poe(r,this._list(b.dest),{summary:b.nome}))break;n.add(b.k),l.add(b.dest),b.room&&this._roomsOn()&&await this._setTaskRoom(b.dest,b.nome,b.room==="*"?this._houseRooms().map(y=>y.id):b.room),b.equip&&this._equipsOn()&&await this._setTaskEquip(b.dest,b.nome,b.equip)}let d=n.size;if(d<a.length){let b=(this._salvaAqui(i)&&this._form.items||e.items).filter(y=>!n.has(y.k));return this._salvaParou(i,d?`${d} de ${a.length} j\xE1 ${d===1?"foi adicionado":"foram adicionados"}.`:"",{...r,items:b,step:"review"})}let p=this._salvaFim(i);this._haptic("success"),this._releaseImages();let h=this._salvaAqui(i);h&&t?(this._importToken=0,this._abreOutro(()=>this._setForm({step:"pick",rec:"off",text:"",images:[],items:[],provider:null,error:null,note:null,tentou:null,busy:""})),this._passo&&history.state&&history.state.rvStep&&history.go(history.state.rvOver?-2:-1)):h&&this._closeSheet();let m=d===1?a[0].nome:W(d,"item","itens");if(t)this._janelaAdicionou(m);else if(this._janelaSalvou(!0,m,()=>{}))return;let f=l.size===1?this._list([...l][0]):null;p?this._showToast(`${W(d,"item adicionado","itens adicionados")}, mas faltou salvar ${p.oque}. Abra o item e salve de novo.`):h&&t?this._showToast("Adicionado. Pode adicionar o pr\xF3ximo."):this._showToast(`${W(d,"item adicionado","itens adicionados")} ${f?`em ${nt(f.name,24)}`:`em ${l.size} listas`}`)}async _applyBulk(){if(!this._form.busy)return this._salvaCerto(()=>this._alteraItens(this._form))}async _alteraItens(t){let e=this._bulkRows(),a=!this._bsel&&!!this._sel,s=()=>{this._closeSheet(),a?this._endSelect():this._endBulk()};if(!e.length)return s();let i=this._salvaComeca("salvar","Os itens n\xE3o foram alterados."),r=t.setPts&&this._ptsActive()?Math.max(0,Math.min(1e3,t.pts||0)):null,n=t.target?this._list(t.target):null,l=t.setDue&&this._dueOn()?{date:t.date||null,time:t.date&&t.time||null}:null,p=this._equipsOn()&&t.setEquips?t.equips||[]:null,h=this._roomsOn()?p&&p.length?this._roomsOfEquips(p):t.setRooms?t.rooms||[]:null:null,m=new Map,f={tentou:t.tentou,movidos:t.movidos},b=e.length,y=0;this._haptic("light"),n&&await this._relerDados();for(let{l:_,i:g}of e){let w=g.summary||"",q=i.faltou.length,$=!1;if(p&&await this._setTaskEquip(_.id,w,p),h){let M=p?[]:this._equipIdsOf(_.id,w),V=this._roomsOfEquips(M);M.length&&V.join("|")!==[...h].join("|")?$=!0:await this._setTaskRoom(_.id,w,h)}t.setExt&&this._extOn()&&await this._setTaskExternal(_.id,w,t.ext||null);let O=Y(_.features,U.DUE_DATE)||Y(_.features,U.DUE_DATETIME);if(l&&!O&&($=!0),n&&n.id!==_.id)Y(_.features,U.DELETE)&&await this._moveItem(_,g,n,l&&O?l:null,f)&&i.faltou.length===q?(r!=null&&await this._setTaskPoints(n.id,w,r),m.has(_.id)||m.set(_.id,{l:_,itens:[]}),m.get(_.id).itens.push(g)):$=!0;else if(r!=null&&r!==this._rawPoints(_.id,w)&&await this._setTaskPoints(_.id,w,r),l&&O&&Y(_.features,U.UPDATE)){let M=Ot(g.due),V=ba(M&&M.date,M&&M.time)!==ba(l.date,l.time)?this._dueFields(_,l.date,l.time,!0):{};Object.keys(V).length&&await this._call("update_item",{item:st(g),...V},_.id)}if(i.faltou.length>q&&($=!0,i.faltou.some(M=>M.rede)))break;$||y++}for(let{l:_,itens:g}of m.values())await this._tiraDaLista(_,g,!0)||(y-=g.length);if(i.faltou.some(_=>_.rede))return this._salvaParou(i,y>0?`${y} de ${b} j\xE1 ${y===1?"foi alterado":"foram alterados"}.`:"",f);this._salvaFim(i),this._salvaAqui(i)&&s(),this._showToast(y===b?`${b} ${b===1?"item alterado":"itens alterados"}`:`${y} de ${b} itens alterados: o resto n\xE3o aceita a mudan\xE7a`)}async _saveNovaLista(t=!1){let e=this._form;if(e.busy)return;let a=(e.name||"").trim();return a?this._salvaCerto(()=>this._criaLista(e,a,t)):this._recusar("name")}async _criaLista(t,e,a){let s=this._salvaComeca(a?"outro":"salvar",`A lista \u201C${nt(e,28)}\u201D n\xE3o foi criada.`);a||this._janelaSalva();let i=t.tentou&&t.tentou.name===e?t.tentou:{name:e,antes:this._L.map(l=>l.id)},r=i===t.tentou&&this._L.some(l=>l.origName===e&&!i.antes.includes(l.id));try{r||await this.hass.callWS({type:"resolvia/lists/create",name:e,color:t.color||null})}catch(l){return qt(this,l),this._salvaParou(s,"",{tentou:i})}await this._loadPrefs(),this._salvaFim(s);let n=this._salvaAqui(s);if(a){n&&this._abreOutro(()=>this._openSheet("lista",{name:"",color:this._corMenosUsada()})),this._janelaAdicionou(e),this._showToast(n?"Adicionado. Pode adicionar o pr\xF3ximo.":`Lista criada: ${nt(e,28)}`);return}n&&this._closeSheet(),!this._janelaSalvou(!0,e,()=>{})&&this._showToast(`Lista criada: ${nt(e,28)}`)}async _saveCustomize(){if(!this._form.busy)return this._salvaCerto(()=>this._personaliza(this._form))}async _personaliza(t){let e=this._list(t.listId),a=this._salvaComeca("salvar","A personaliza\xE7\xE3o n\xE3o foi salva.");if(!await this._saveListPrefs(t.listId,{name:(t.name||"").trim()||null,color:t.color||null,icon:t.icon||null,hidden:t.hidden?!0:null,dates_info:e&&e.canDue&&!t.deadlines?!0:null,...this._ownersOn()?{owner:(t.owner||"").trim()||null}:{}}))return this._salvaParou(a);this._salvaFim(a),this._salvaAqui(a)&&this._closeSheet()}};var Rr="./fonts/barlow-400.woff2";var zr="./fonts/barlow-500.woff2";var Fr="./fonts/barlow-600.woff2";var Lr="./fonts/barlow-condensed-500.woff2";var Nr="./fonts/barlow-condensed-600.woff2";var jr="./fonts/barlow-condensed-700.woff2";var Br='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',Hr=`"RV Barlow", ${Br}`,Ur=`"RV Barlow Condensed", ${Br}`;function Vr(){if(document.getElementById("resolvia-fonts"))return;let o=(e,a,s)=>`@font-face{font-family:"${e}";src:url(${JSON.stringify(a)}) format("woff2");font-weight:${s};font-style:normal;font-display:swap}`,t=document.createElement("style");t.id="resolvia-fonts",t.textContent=[o("RV Barlow",Rr,400),o("RV Barlow",zr,500),o("RV Barlow",Fr,"600 900"),o("RV Barlow Condensed",Lr,500),o("RV Barlow Condensed",Nr,600),o("RV Barlow Condensed",jr,"700 900")].join(`
`),document.head.appendChild(t)}var Wr=()=>c`<svg class="app-ic" viewBox="0 0 32 32" aria-hidden="true">
  <path d="M8 6h16a5 5 0 0 1 5 5v12.5L22.5 30H8a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5z" fill="var(--rv-accent)" />
  <path d="M3 14.2h26M3 19h26M3 23.8h19" stroke="#000" stroke-opacity=".13" stroke-width="1" />
  <path d="M22.5 30v-4.6a1.9 1.9 0 0 1 1.9-1.9H29z" fill="#000" fill-opacity=".28" />
  <path d="M9.6 18.6l4.3 4.3 8.6-9" fill="none" stroke="var(--rv-on-accent, #2a1614)" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M9.5 2.8v6.4M16 2.8v6.4M22.5 2.8v6.4" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" />
</svg>`;(function(){if(typeof window>"u"||window.tecladoComputador)return;let o='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]',t={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,Home:-1/0,End:1/0},e=".btn.primary, .btn.pri, .sair-salvar, [data-principal]",a="rgb(26, 127, 55)",s="form, section, .panel, .card, .sec, [role=dialog]",i='button[aria-label^="Conversar"], [data-conversar]',r="[data-caminho], [role=tab], .tabs > button, .tabbar > button, #nav button",n="nav, aside, .side, #side, #lado",l=/^\s*(?:(?:ver|mostrar) (?:mais|menos)\b|mais \d+\s*$)/i,d='[aria-label="Voltar"], [data-voltar]',p=D=>D.checked===!0||D.classList.contains("on")||D.getAttribute("aria-checked")==="true"||D.getAttribute("aria-pressed")==="true"||D.getAttribute("aria-selected")==="true";function h(D){if(!D.name)return null;let G=[...D.getRootNode().querySelectorAll('input[type="radio"]')].filter(ht=>ht.name===D.name&&ht.form===D.form),ct=D.parentElement;for(;ct&&!G.every(ht=>ct.contains(ht));)ct=ct.parentElement;return ct}let m=()=>typeof matchMedia=="function"&&matchMedia("(hover: hover) and (pointer: fine)").matches;function f(){let D=document.activeElement;for(;D&&D.shadowRoot&&D.shadowRoot.activeElement;)D=D.shadowRoot.activeElement;return D}let b=D=>!!D&&D.getClientRects().length>0&&getComputedStyle(D).visibility!=="hidden";function y(D){return[...D.querySelectorAll(o)].filter(S=>S.tabIndex>=0&&!S.hasAttribute("data-sem-tab")&&!S.closest("[inert]")&&b(S))}function _(D,S){if(!D||!S)return null;let G=[...D.querySelectorAll(S)].filter(b);return G.length?G[G.length-1]:null}let g=(D,S)=>{for(let G=S;G;G=G.parentNode||G.host)if(G===D)return!0;return!1},w=()=>!!document.querySelector(".ss-wrap"),q=D=>!!D&&!!D.matches&&D.matches('textarea, [contenteditable]:not([contenteditable="false"]), input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="range"]):not([type="color"]):not([type="file"])'),$=null,O=D=>{let S=$?$():null;for(let G of[document.documentElement,S&&S.host])G&&G.getAttribute("data-foco")!==D&&G.setAttribute("data-foco",D)};window.tecladoComputador=function(D){let S=Object.assign({raiz:()=>document,janelas:"",grupos:".chip-row, .seg, [role=radiogroup], [role=group]",adicionar:"",principal:e,resultados:"[data-resultados]",conversar:i,abas:r},D||{});$=S.raiz;let G=[],ct=(x,E,R,z=!0)=>{!x||!x.addEventListener||(x.addEventListener(E,R,z),G.push(()=>x.removeEventListener(E,R,z)))},ht=(x,E)=>{if(!E)return null;if(x&&typeof x.getElementById=="function")return x.getElementById(E)||document.getElementById?.(E)||null;let R=typeof CSS<"u"&&CSS.escape?CSS.escape(E):String(E).replace(/[^a-zA-Z0-9_-]/g,"\\$&");try{return x?.querySelector?.(`#${R}`)||document.getElementById?.(E)||null}catch{return document.getElementById?.(E)||null}};window.__teclasFoco||(window.__teclasFoco=!0,window.addEventListener("pointerdown",()=>O("ponteiro"),!0)),ct(window,"keydown",x=>{(x.key==="Tab"||/^(Arrow|Page)|^(Home|End)$/.test(x.key)&&!q(f()))&&O("teclado")},!0);let ut=x=>!!x&&!!x.matches&&x.matches('input[type="search"], input[data-busca], [data-busca] input'),ot=x=>S.janelas&&x.closest&&x.closest(S.janelas)||S.raiz(),L=x=>{let E=ot(x),R=x.closest(n),z=E?[...E.querySelectorAll('input[type="search"], input[data-busca], [data-busca] input')].filter(tt=>b(tt)&&tt.closest(n)===R&&tt.compareDocumentPosition(x)&Node.DOCUMENT_POSITION_FOLLOWING):[];return z.length?z[z.length-1]:null},N="li, [role=listitem], [role=option], tr, [data-resultado]",J=x=>[...x.querySelectorAll(o)].filter(E=>!!E.closest(N)&&g(x,E.closest(N))&&!E.matches("input, select, textarea")),pt=x=>J(x).filter(E=>!E.disabled&&b(E)&&(E.tabIndex>=0||E.hasAttribute("data-res"))),H=x=>{let E=new Map;for(let R of pt(x)){let z=R.closest(N);(!E.has(z)||R.hasAttribute("data-abre")&&!E.get(z).hasAttribute("data-abre"))&&E.set(z,R)}return[...E.values()]},et=x=>{let E=ot(x),R=E?[...E.querySelectorAll(S.resultados)].filter(it=>x.compareDocumentPosition(it)&Node.DOCUMENT_POSITION_FOLLOWING):[],z=[...new Set(R.filter(it=>L(it)===x).flatMap(H))];if(z.length)return z;let tt=R.find(it=>H(it).length);return tt?H(tt):[]},lt=()=>{let x=S.raiz();if(x){for(let E of x.querySelectorAll(S.resultados)){let R=L(E);for(let z of J(E))if(R&&z.tabIndex>=0)z.setAttribute("data-res",z.getAttribute("tabindex")||""),z.tabIndex=-1;else if(!R&&z.hasAttribute("data-res")){let tt=z.getAttribute("data-res");tt?z.setAttribute("tabindex",tt):z.removeAttribute("tabindex"),z.removeAttribute("data-res")}}for(let E of x.querySelectorAll("button, a[href], [role=button]"))E.tabIndex<0||(l.test(E.textContent||"")||S.janelas&&E.matches(d)&&E.closest(S.janelas))&&(E.tabIndex=-1)}},$t=x=>x.matches('input[type="radio"]')?x.closest(S.grupos)||h(x):x.matches("button, [role=radio]")?x.closest(S.grupos):null,k=(x,E)=>E&&E.matches&&E.matches('input[type="radio"]')?[...x.querySelectorAll('input[type="radio"]')].filter(R=>!R.disabled&&R.name===E.name&&b(R)):[...x.querySelectorAll("button:not([disabled]), [role=radio], [role=tab]")].filter(R=>b(R)&&R.closest(S.grupos)===x),C=x=>{let E=S.raiz();if(E)for(let R of E.querySelectorAll(S.grupos)){let z=[...R.querySelectorAll("button, [role=radio]")].filter(it=>it.closest(S.grupos)===R&&!it.disabled&&(it.tabIndex>=0||it.hasAttribute("data-rod")));if(z.length<2)continue;let tt=z.includes(x)?x:z.find(p)||z[0];for(let it of z)if(it===tt){if(!it.hasAttribute("data-rod"))continue;let mt=it.getAttribute("data-rod");mt?it.setAttribute("tabindex",mt):it.removeAttribute("tabindex"),it.removeAttribute("data-rod")}else it.hasAttribute("data-rod")||(it.setAttribute("data-rod",it.getAttribute("tabindex")||""),it.tabIndex=-1)}},I=()=>{if(!S.adicionar||typeof S.adicionar!="string")return null;let x=S.raiz(),E=x?[...x.querySelectorAll(S.adicionar)].filter(R=>!R.disabled):[];return E.find(b)||E[0]||null},B=()=>{let x=S.raiz(),E=_(x,S.janelas);if(!E){let tt=f();if(E=tt&&tt.closest&&tt!==document.body?tt.closest(s):null,!E||!g(x,E))return null}let R=[...E.querySelectorAll(S.principal)].filter(tt=>!tt.disabled&&tt.getAttribute("aria-disabled")!=="true"&&!tt.closest("[inert]")&&b(tt)),z=R.filter(tt=>getComputedStyle(tt).backgroundColor===a);return z[z.length-1]||(E.matches(S.janelas||":not(*)")?R[R.length-1]:null)||null},K='input[type="search"], input[data-busca], [data-busca] input',at=x=>x?[...x.querySelectorAll(K)].filter(E=>!E.disabled&&!E.closest("[inert]")&&b(E)):[],bt=()=>{let x=S.raiz(),E=at(_(x,S.janelas)||x);return E.find(R=>!R.closest(n))||E[0]||null},Z=()=>{let x=S.raiz();return!x||_(x,S.janelas)?null:at(x).find(E=>!E.closest(n))||null},Pt=()=>{if(!S.conversar||typeof S.conversar!="string")return null;let x=S.raiz();return(x?[...x.querySelectorAll(S.conversar)].filter(R=>!R.disabled&&!R.closest("[inert]")):[]).find(b)||null},ne=()=>{let x=S.raiz(),E=_(x,S.janelas),R=E||x,z=R?[...R.querySelectorAll(".dobrar-tudo")].filter(mt=>!mt.hidden&&!mt.disabled&&!mt.closest("[inert]")&&b(mt)):[];if(!z.length)return null;let tt=f(),it=!E&&tt&&tt.closest&&tt!==document.body?tt.closest(s):null;return it&&z.find(mt=>g(it,mt))||z.find(mt=>!mt.closest(n))||z[0]},le=(x,E)=>{let R=(x.getAttribute("aria-label")||x.textContent||"").replace(/\s+/g," ").trim(),z=R?`${R} (${E})`:E;x.title!==z&&(x.title=z)};ct(window,"pointerover",x=>{if(x.pointerType&&x.pointerType!=="mouse")return;let E=x.composedPath().find(z=>z instanceof Element&&z.matches("input")&&ut(z));if(E)return E===bt()&&le(E,"F1");let R=x.composedPath().find(z=>z instanceof Element&&z.matches("button, a[href], [role=button]"));R&&(R===I()?le(R,"F2"):R===B()?le(R,"F4"):R===Pt()?le(R,"F3"):R.matches(".dobrar-tudo")&&R===ne()&&le(R,R.getAttribute("data-estado")==="fechar"?"F6 ou Ctrl+<":"F6 ou Ctrl+>"))},!0);let Zt=0;ct(window,"click",x=>{if(!x.detail||!S.abas||!m())return;let E=x.composedPath().find(it=>it instanceof Element&&it.matches(S.abas));if(!E||E.matches(".fab, .tab-add, [data-sem-procurar], input, textarea, select")||typeof S.adicionar=="string"&&S.adicionar&&E.matches(S.adicionar)||S.janelas&&E.closest(S.janelas))return;let R=++Zt,z=0,tt=()=>{if(R!==Zt)return;let it=S.raiz(),mt=f();if(mt&&mt!==document.body&&mt!==E&&mt!==(it&&it.host)&&mt.isConnected&&!E.contains(mt)&&!(mt.closest&&mt.closest(S.abas)))return;let Ft=Z();if(Ft){f()!==Ft&&Ft.focus({preventScroll:!0});return}++z<10&&setTimeout(tt,60)};setTimeout(tt,0)},!0),ct(window,"keydown",x=>{if(x.defaultPrevented||x.altKey||w())return;if(x.ctrlKey||x.metaKey){let dt=x.key===">"||x.code==="Period"?"abrir":x.key==="<"||x.code==="Comma"?"fechar":"";if(!dt||x.repeat)return;let xt=ne();if(!xt||!window.dobrarTudo)return;x.preventDefault(),x.stopPropagation(),window.dobrarTudo.alternar(xt,dt);return}let E=S.raiz(),R=_(E,S.janelas),z=f();if(x.key==="F6"){let dt=x.shiftKey||x.repeat?null:ne();if(!dt)return;x.preventDefault(),x.stopPropagation(),dt.click();return}if(x.key==="F3"){if(x.shiftKey||x.repeat||R||!S.conversar)return;let dt=typeof S.conversar=="function"?null:Pt();if(typeof S.conversar!="function"&&!dt)return;x.preventDefault(),x.stopPropagation(),dt?dt.click():S.conversar();return}if(x.key==="F1"){let dt=x.shiftKey||x.repeat?null:bt();if(!dt)return;x.preventDefault(),x.stopPropagation(),O("teclado"),dt.focus(),dt.select?.();return}if(x.key==="F2"||x.key==="F4"){if(x.shiftKey||x.repeat)return;if(x.key==="F2"){if(R||!S.adicionar)return;if(x.preventDefault(),typeof S.adicionar=="function")S.adicionar();else{let xt=I();xt&&xt.click()}return}let dt=B();if(!dt)return;x.preventDefault(),x.stopPropagation(),z&&z!==dt&&z.matches&&z.matches("input, textarea, select, [contenteditable]")&&z.blur(),setTimeout(()=>{let xt=B()||dt;xt.isConnected&&xt.click()},0);return}let tt=(dt,xt=!0,Dt=z)=>{let ge=new Set,St=[];for(let It of y(R)){let Ht=$t(It);if(!Ht){St.push(It);continue}if(ge.has(Ht))continue;ge.add(Ht);let oe=y(Ht).filter(ys=>$t(ys)===Ht);St.push(oe.find(p)||oe[0]||It)}if(!St.length)return null;let Yt=g(R,Dt)?$t(Dt):null,Gt=Yt?St.findIndex(It=>$t(It)===Yt):St.indexOf(Dt);return Gt<0&&!g(R,Dt)&&(Gt=dt?0:-1),!xt&&(dt?Gt<=0:Gt>=St.length-1)?null:dt?St[(Gt<=0?St.length:Gt)-1]:St[(Gt+1)%St.length]},it=z&&z.closest&&z.closest(N)?z.closest(S.resultados):null;if(x.key==="Tab"){if(lt(),it){let xt=L(it);if(x.shiftKey&&xt){x.preventDefault(),xt.focus();return}if(!R)return;let Dt=tt(!1,!0,xt||z);if(!Dt)return;x.preventDefault(),Dt.focus();return}if(!R){C(z);return}let dt=tt(x.shiftKey);if(!dt)return;x.preventDefault(),dt.focus();return}if(!(x.key in t)||!z||!z.closest)return;if(x.key==="ArrowDown"&&ut(z)){let dt=et(z);if(!dt.length)return;lt(),x.preventDefault(),x.stopPropagation(),O("teclado"),dt[0].focus();return}if(it&&(x.key==="ArrowUp"||x.key==="ArrowDown"||x.key==="Home"||x.key==="End")){let dt=z.closest(N),xt=Gt=>Gt.closest(N)===dt,Dt=L(it),ge=Dt?et(Dt):[],St=ge.some(xt)?ge:H(it),Yt=St.findIndex(xt);if(Yt<0)return;x.preventDefault(),x.stopPropagation(),x.key==="Home"?St[0].focus():x.key==="End"?St[St.length-1].focus():x.key==="ArrowDown"?St[Math.min(St.length-1,Yt+1)].focus():Yt>0?St[Yt-1].focus():Dt&&Dt.focus();return}if(z.matches('input:not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable]'))return;let mt=$t(z)||z.closest(S.grupos);if(it&&!mt){let dt=pt(it).filter(Dt=>Dt.closest(N)===z.closest(N)),xt=dt.includes(z)&&dt[dt.indexOf(z)+t[x.key]];if(!xt)return;x.preventDefault(),x.stopPropagation(),xt.focus();return}if(!mt||R&&!g(R,mt))return;let Ft=k(mt,z),Vo=Ft.indexOf(z);if(Vo<0||Ft.length<2)return;let Wo=dt=>{dt.focus(),dt.matches('input[type="radio"]')&&!dt.checked&&dt.click()};if(x.key==="ArrowUp"||x.key==="ArrowDown"){let dt=x.key==="ArrowDown",xt=z.getBoundingClientRect(),Dt=xt.top+xt.height/2,ge=xt.left+xt.width/2,St=It=>{let Ht=It.getBoundingClientRect();return[Ht.left+Ht.width/2,Ht.top+Ht.height/2]},Yt=Ft.filter(It=>It!==z).map(It=>[It,...St(It)]).filter(([,,It])=>dt?It>Dt+xt.height/2:It<Dt-xt.height/2);if(Yt.length){let It=dt?Math.min(...Yt.map(oe=>oe[2])):Math.max(...Yt.map(oe=>oe[2])),Ht=Yt.filter(oe=>Math.abs(oe[2]-It)<xt.height/2);Ht.sort((oe,ys)=>Math.abs(oe[1]-ge)-Math.abs(ys[1]-ge)),x.preventDefault(),x.stopPropagation(),Wo(Ht[0][0]);return}if(!R)return;let Gt=tt(!dt,!1);x.preventDefault(),x.stopPropagation(),Gt&&Gt.focus();return}x.preventDefault(),x.stopPropagation();let ws=t[x.key],Pl=ws===-1/0?0:ws===1/0?Ft.length-1:Math.max(0,Math.min(Ft.length-1,Vo+ws));Wo(Ft[Pl])},!0);let Fe=(x,E,R=!0)=>{ct(window,x,E,R);let z=S.raiz();z&&z!==document&&ct(z,x,E,R)};Fe("contentvisibilityautostatechange",x=>{let E=x.target;E&&E.setAttribute&&E.setAttribute("data-offscreen",x.skipped?"true":"false")},!0);let fe=0,Je=0,Bt=null,te="",ce=S.realce!==!1&&typeof MutationObserver=="function"&&typeof requestAnimationFrame=="function"?new MutationObserver(()=>{!fe&&!Je&&(Je=requestAnimationFrame(()=>Ze()))}):null,Ze=x=>{fe=Je=0;let E=S.raiz();Bt&&!Bt.isConnected&&(Bt=Bt.id&&E&&[...E.querySelectorAll(K)].find(z=>z.id===Bt.id)||bt());let R=Bt&&b(Bt)&&Bt.value||"";x&&R===te||(te=R,Q(E,R),ce&&(ce.disconnect(),R.trim()&&E&&ce.observe(E,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["hidden"]})))},ta=x=>{S.realce===!1||!ut(x.target)||(Bt=x.target,clearTimeout(fe),fe=setTimeout(()=>Ze(!0),150))};Fe("input",ta,!0),Fe("search",ta,!0),Fe("click",x=>{if(x.defaultPrevented||typeof HTMLDialogElement<"u"&&"closedBy"in HTMLDialogElement.prototype)return;let E=x.target;if(!E||E.localName!=="dialog"||!E.open||E.getAttribute("closedby")!=="any")return;let R=E.getBoundingClientRect();if(!(R.top<=x.clientY&&x.clientY<=R.top+R.height&&R.left<=x.clientX&&x.clientX<=R.left+R.width)){let tt=typeof CustomEvent=="function"?new CustomEvent("cancel",{cancelable:!0}):null;(!tt||E.dispatchEvent?.(tt)!==!1)&&E.close?.()}},!1);let ka=M(S.raiz());return()=>{$===S.raiz&&($=null);for(let x of G)x();G.length=0,clearTimeout(fe),ce?.disconnect(),ka?.()}};function M(D){if(!(D&&D.host))return A(D);let S=null,G=null,ct=()=>{let ut=D.querySelector?.("main")||null;ut!==S&&(G?.(),G=null,S=ut,ut&&(G=A(D)))},ht=typeof MutationObserver=="function"?new MutationObserver(ct):null;return ht?.observe(D,{childList:!0,subtree:!0}),ct(),()=>{ht?.disconnect?.(),G?.()}}let V="M12 19V5M5 12l7-7 7 7",P="M12 5v14M19 12l-7 7-7-7",T=160;function A(D){let S=!!(D&&D.host),G=S?D.querySelector?.("main"):null;if(S&&!G)return()=>{};let ct=S?D:document.head,ht=S?G:document.body;if(!ht||!ct||(S?D.querySelector?.("#mwg-rolagem-css"):document.getElementById?.("mwg-rolagem-css")))return()=>{};let ut=document.createElement("style");ut.id="mwg-rolagem-css";let ot=x=>document.createElementNS?document.createElementNS("http://www.w3.org/2000/svg",x):document.createElement(x),L=(x,E)=>`.mwg-topo{position:fixed;right:16px;bottom:var(--mwg-baixo,calc(16px + env(safe-area-inset-bottom,0px)));z-index:25;width:44px;height:44px;border-radius:50%;border:1px solid color-mix(in srgb,currentColor 16%,${x});background:${x};color:${E};box-shadow:0 4px 16px rgba(0,0,0,.16);display:grid;place-items:center;cursor:pointer;visibility:hidden;opacity:0;pointer-events:none;translate:0 12px;transition:visibility .22s,opacity .22s ease,translate .22s ease}`,N=[".mwg-topo svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}","@media (min-width:900px){.mwg-topo{bottom:var(--mwg-baixo,24px);right:24px}}","@media (prefers-reduced-motion:reduce){.mwg-topo{transition:none}}"],J=x=>[`${x}[data-rolagem-modo='fim'] .mwg-topo{left:calc(var(--mwg-fim-x,50%) - 22px);right:auto;bottom:var(--mwg-fim-y,24px)}`,`${x}[data-rolagem-modo='fim']:not([data-longe='1']) .mwg-topo{visibility:hidden;opacity:0;pointer-events:none;translate:0 12px}`,`${x}[data-rolagem-modo='fim'][data-longe='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}`];ut.textContent=S?[".mwg-prog{position:sticky;left:0;top:0;width:100%;height:2.5px;margin-bottom:-2.5px;pointer-events:none;z-index:20;transform-origin:0 50%;transform:scaleX(0);background:var(--rv-accent,#1a7f37)}","@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){@keyframes mwg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.mwg-prog{animation:mwg-grow auto linear both;animation-timeline:scroll(nearest block)}}}",".mwg-sentinela{height:0;width:0;visibility:hidden;pointer-events:none}",L("var(--rv-surface,#fff)","var(--rv-text,#111)"),...N,".mwg-topo:focus-visible{outline:2px solid var(--rv-accent,#1a7f37);outline-offset:2px}","main[data-rolado='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}",...J("main"),".root:has(.sheet,.sair-caixa,dialog[open]) .mwg-topo{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"].join(`
`):[".mwg-prog{position:fixed;left:0;top:0;width:100%;height:2.5px;pointer-events:none;z-index:28;transform-origin:0 50%;transform:scaleX(0);background:var(--a,var(--accent,var(--verde,#1a7f37)))}","@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){@keyframes mwg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.mwg-prog{animation:mwg-grow auto linear both;animation-timeline:scroll(root block)}}}","html{container-type:scroll-state}",".mwg-sentinela{position:absolute;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none}",L("var(--surface,var(--card,#fff))","var(--ink,var(--text,#111))"),...N,".mwg-topo:focus-visible{outline:2px solid var(--a,var(--accent,#1a7f37));outline-offset:2px}","html[data-rolado='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}","@supports (container-type:scroll-state){@container scroll-state(scrollable:top){.mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}}}",...J("html"),"body:has(dialog[open],.veu,.folha.on,.chat.on,.janela:not([hidden]),.jn-fundo:not([hidden]),.sair-fundo:not([hidden])) .mwg-topo{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"].join(`
`),ct.appendChild(ut);let pt=document.createElement("div");pt.className="mwg-prog",pt.setAttribute("aria-hidden","true");let H=document.createElement("div");H.className="mwg-sentinela",H.setAttribute("aria-hidden","true"),ht.insertBefore(H,ht.firstChild||null),ht.insertBefore(pt,H);let et=document.createElement("button");et.type="button",et.className="mwg-topo",et.setAttribute("aria-label","Ir para o come\xE7o"),et.setAttribute("title","Ir para o come\xE7o");let lt=ot("svg");lt.setAttribute("viewBox","0 0 24 24"),lt.setAttribute("aria-hidden","true");let $t=ot("path");$t.setAttribute("d",V),lt.appendChild($t),et.appendChild(lt);let k=S?G:window,C=S?G:document.documentElement,I=S?G:document,B=null,K=()=>B||I.querySelector?.('h1, [role="heading"][aria-level="1"]')||(S?G:document.querySelector?.('main, [role="main"], #view'))||null,at=x=>{x&&(x.hasAttribute?.("tabindex")||x.setAttribute("tabindex","-1"),x.focus?.({preventScroll:!0}))},bt=x=>!!x&&(x.scrollHeight||0)>(x.clientHeight||0)+1&&/auto|scroll/.test(String(getComputedStyle(x).overflowY)),Z=()=>S?G:document.scrollingElement||document.documentElement,Pt=()=>{if(bt(B))return B.scrollHeight-(B.scrollTop||0)-B.clientHeight;let x=Z(),E=S?x.scrollTop||0:window.scrollY||0;return(x.scrollHeight||0)-E-((S?x.clientHeight:window.innerHeight)||0)},ne=()=>{try{return Fe(le())}catch{return null}},le=()=>{let x=window.innerHeight||0,E=window.innerWidth||0;if(!x||!E)return 0;if(S){let R=G.getBoundingClientRect?.();return R&&R.height?Math.max(0,Math.round(x-R.bottom)):0}if(typeof getComputedStyle!="function")return 0;for(let R=document.elementFromPoint?.(Math.round(E/2),x-2);R&&R.nodeType===1&&R!==document.body&&R!==document.documentElement;R=R.parentElement){if(!/fixed|sticky/.test(String(getComputedStyle(R).position)))continue;let z=R.getBoundingClientRect();if(z.height>0&&z.height<x*.4&&z.bottom>=x-4)return Math.max(0,Math.round(x-z.top))}return 0},Zt=(x,E,R)=>{for(let z of(S?D:document).elementsFromPoint?.(x,E)||[])if(!(z===et||et.contains?.(z)))for(let tt=z;tt&&tt.nodeType===1&&tt!==G&&tt!==document.body;tt=tt.parentElement){let it=getComputedStyle(tt);if(it.position!=="sticky"||!it.bottom||it.bottom==="auto")continue;let mt=tt.getBoundingClientRect();if(mt.height>0&&mt.height<R*.4)return mt.top}return null},Fe=x=>{let E=window.innerHeight||0,R=window.innerWidth||0;if(!E||!R||typeof getComputedStyle!="function")return x;let z=R>=900?24:16;for(let tt=0;tt<2;tt++){let it=E-(x?x+12:z),mt=[2,22,42].map(Ft=>Zt(R-z-22,it-Ft,E)).filter(Ft=>Ft!==null);if(!mt.length)return x;x=Math.max(x,Math.round(E-Math.min(...mt)))}return x},fe=null,Je=()=>{let x=ne();x!==null&&x!==fe&&(fe=x,x>0?et.style.setProperty("--mwg-baixo",x+12+"px"):et.style.removeProperty("--mwg-baixo")),ht.isConnected!==!1&&!(et.parentNode&&H.parentNode&&pt.parentNode)&&(ht.insertBefore(et,ht.firstChild||null),ht.insertBefore(H,et),ht.insertBefore(pt,H),ce?.observe?.(H));let E=I.querySelector?.('[data-rolagem="fim"]'),R=E&&E.getClientRects().length?E:null;if(R!==B){B=R;let mt=R?"Ir para o fim":"Ir para o come\xE7o";et.setAttribute("aria-label",mt),et.setAttribute("title",mt),$t.setAttribute("d",R?P:V),R?C.setAttribute("data-rolagem-modo","fim"):C.removeAttribute("data-rolagem-modo")}if(!B)return C.removeAttribute("data-longe");C.setAttribute("data-longe",Pt()>T?"1":"0");let z=B.getBoundingClientRect(),tt=I.querySelector?.("[data-rolagem-pe]"),it=tt&&tt.getClientRects().length?tt.getBoundingClientRect():null;et.style.setProperty("--mwg-fim-x",Math.round(z.left+z.width/2)+"px"),et.style.setProperty("--mwg-fim-y",(it?Math.max(0,Math.round((window.innerHeight||0)-it.top))+12:24)+"px")},Bt=!1,te=()=>{if(Bt)return;Bt=!0;let x=()=>{Bt=!1,Je()};typeof requestAnimationFrame=="function"?requestAnimationFrame(x):x()};et.addEventListener("click",()=>{let E=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";if(B)return bt(B)?B.scrollTo?.({top:B.scrollHeight,behavior:E}):k.scrollTo?.({top:Z().scrollHeight||0,behavior:E}),at(B);k.scrollTo?.({top:0,behavior:E}),at(K())}),et.addEventListener("focusout",x=>{x.relatedTarget||at(K()||document.body)}),ht.insertBefore(et,H.nextSibling||null);let ce=null;(S||!(typeof CSS<"u"&&CSS.supports?.("container-type","scroll-state")))&&typeof IntersectionObserver=="function"&&(ce=new IntersectionObserver(x=>{for(let E of x)C?.setAttribute("data-rolado",E.isIntersecting?"0":"1")},S?{root:G}:void 0),ce.observe(H));let Ze=typeof MutationObserver=="function"?new MutationObserver(te):null;Ze?.observe(S?D:document.body,{childList:!0,subtree:!0});let ta=S?G:window;ta.addEventListener?.("scroll",te,{passive:!0});let ka=S?D:document;return ka.addEventListener?.("scroll",te,{passive:!0,capture:!0}),window.addEventListener?.("resize",te),te(),()=>{ce?.disconnect?.(),Ze?.disconnect?.(),ta.removeEventListener?.("scroll",te,{passive:!0}),ka.removeEventListener?.("scroll",te,{passive:!0,capture:!0}),window.removeEventListener?.("resize",te),C.removeAttribute?.("data-rolagem-modo"),C.removeAttribute?.("data-longe");for(let x of[ut,pt,H,et])x.parentNode&&x.parentNode.removeChild(x)}}let F="script, style, input, textarea, .busca-rapida, .busca, .search-box, [data-busca-fora], nav, aside, .side, #side, .brand-head, .top-acts, #tabbar",j=D=>D.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function Q(D,S,G="busca-rapida"){if(typeof CSS>"u"||!CSS.highlights||typeof Highlight>"u"||typeof Range>"u")return 0;CSS.highlights.delete(G);let ct=j(String(S||"")).replace(/\s+/g," ").trim();if(!ct||!D||!document.createTreeWalker)return 0;let ht=document.createTreeWalker(D,4),ut=[];for(let ot=ht.nextNode();ot;ot=ht.nextNode()){let L=ot.nodeValue||"";if(L.length<ct.length||!j(L).includes(ct))continue;let N=ot.parentElement;if(!N||N.closest(F))continue;let J=[],pt=[];for(let lt=0;lt<L.length;lt++){let $t=j(L[lt]);for(let k=0;k<$t.length;k++)J.push($t[k]),pt.push(lt)}let H=J.join(""),et=H.indexOf(ct);for(;et!==-1;){let lt=new Range;lt.setStart(ot,pt[et]),lt.setEnd(ot,pt[et+ct.length-1]+1),ut.push(lt),et=H.indexOf(ct,et+ct.length)}}return ut.length&&CSS.highlights.set(G,new Highlight(...ut)),ut.length}window.realcarBusca=Q})();(function(){if(typeof window>"u"||window.abaNova)return;let o=/^\/(?:(?:app|hassio\/ingress)\/[^/]+|[a-z0-9]+_[a-z0-9_.-]+(?=\/|$))/,t=/^\/api\/hassio_ingress\//;function e(){let n=[];try{window.parent&&window.parent!==window&&n.push(window.parent)}catch{}try{window.top&&window.top!==window&&window.top!==window.parent&&n.push(window.top)}catch{}for(let l of n){let d;try{d=String(l.location.pathname)}catch{continue}if(t.test(d))return null;let p=o.exec(d);if(p)return l.location.origin+p[0]}return null}function a(n){let l=e();if(!l)return null;let d=String(n||"").trim();return!d||d==="/"?l:l+(d[0]==="/"?d:"/"+d)}function s(n){let l=n.composedPath?n.composedPath():[];for(let d of l)if(d&&d.nodeType===1&&d.hasAttribute("data-caminho"))return d;return null}function i(n){let l=a(n.getAttribute("data-caminho"));return l?(window.open(l,"_blank","noopener"),!0):!1}function r(n){n=n||document,!n.__abaNova&&(n.__abaNova=!0,n.addEventListener("mousedown",l=>{l.button===1&&s(l)&&e()&&l.preventDefault()},!0),n.addEventListener("auxclick",l=>{if(l.button!==1)return;let d=s(l);d&&i(d)&&(l.preventDefault(),l.stopPropagation())},!0),n.addEventListener("click",l=>{if(l.button!==0||!(l.ctrlKey||l.metaKey))return;let d=s(l);d&&i(d)&&(l.preventDefault(),l.stopImmediatePropagation())},!0))}window.abaNova={ligar:r,endereco:a}})();(function(){if(typeof window>"u"||window.dobrarTudo)return;let o=g=>`<svg class="dt-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${g}</svg>`,t=o('<path d="m7 20 5-5 5 5"/><path d="m7 4 5 5 5-5"/>'),e=o('<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>'),a=g=>g.getClientRects().length>0,s=g=>g.getAttribute("aria-expanded")!=="false",i=g=>g.getRootNode();function r(g,w){for(let q=g.parentElement;q;q=q.parentElement){if(q.matches(w))return q;let $=q.querySelector(":scope > "+w);if($)return $}return null}function n(g,w=i(g),q=null){let $=g.getAttribute("data-escopo"),O=$&&$[0]==="^"?q||r(g,$.slice(1)):$&&w.querySelector&&w.querySelector($)||w;return!O||!O.querySelectorAll?[]:[...O.querySelectorAll(g.getAttribute("data-cabecas")||"[aria-expanded]")].filter(M=>M!==g&&M.hasAttribute("aria-expanded")&&a(M))}function l(g,w){return w.cabeca?g.querySelector(w.cabeca):!w.topo||!g.parentElement?null:[...g.parentElement.children].find(q=>q!==g&&q.matches(w.topo))||null}function d(g){let w=document.createElement("button");return w.type="button",w.className="dobrar-tudo",w.tabIndex=-1,w.hidden=!0,w.setAttribute("data-cabecas",g.cabecas),w.setAttribute("data-escopo","^"+g.janela),w}function p(g){for(let w of h.get(g)||[])for(let q of g.querySelectorAll(w.janela)){if(q.hasAttribute("data-sem-dobrar"))continue;let $=q.querySelector(".dobrar-linha > .dobrar-tudo");if($&&!$.parentElement.classList.contains("dt-janela"))continue;let O=l(q,w);if(O){$&&$.parentElement.remove();for(let T of q.querySelectorAll(".dobrar-tudo.dt-cab"))T.parentElement!==O&&T.remove();if(O.querySelector(":scope > .dobrar-tudo"))continue;let V=d(w);V.classList.add("dt-cab");let P=O.children[O.children.length-1];P&&P.tagName==="BUTTON"?O.insertBefore(V,P):O.appendChild(V);continue}if($){if($.parentElement.parentElement===q)continue;$.parentElement.remove()}let M=document.createElement("div");M.className="dobrar-linha dt-janela",M.appendChild(d(w)),q.prepend(M)}}let h=new WeakMap;function m(g){if(!(!g||!g.querySelectorAll)){p(g);for(let w of g.querySelectorAll(".dobrar-tudo")){let q=n(w,g),$=q.some(s),O=$?"Fechar tudo":"Abrir tudo",M=q.length<(Number(w.getAttribute("data-min"))||1);w.hidden!==M&&(w.hidden=M),w.getAttribute("tabindex")!=="-1"&&w.setAttribute("tabindex","-1"),w.getAttribute("data-estado")!==($?"fechar":"abrir")&&(w.setAttribute("data-estado",$?"fechar":"abrir"),w.innerHTML=`${$?t:e}<span class="dt-l">${O}</span>`),w.title!==O&&(w.title=O),(w.classList.contains("dt-cab")||w.classList.contains("dt-rot"))&&w.getAttribute("aria-label")!==O&&w.setAttribute("aria-label",O)}}}async function f(g,w){let q=i(g),$=g.getAttribute("data-escopo")||"",O=$[0]==="^"?$.slice(1):"",M=O?[...q.querySelectorAll(O)].indexOf(r(g,O)):-1,V=()=>O?g.isConnected?r(g,O):q.querySelectorAll(O)[M]||null:null,P=w==="fechar"||w==="abrir"?w==="fechar":n(g,q).some(s),T=g.hasAttribute("data-todas");T&&await b(q,!0);let A=new Set;for(let F=0;F<400;F++){let j=V();if(O&&!j)break;let Q=n(g,q,j).find(D=>s(D)===P&&!A.has(D));if(!Q)break;A.add(Q),Q.click()}T&&await b(q,!1),m(q),setTimeout(()=>m(q),80)}async function b(g,w){let q=new CustomEvent("dobrartudo-todas",{detail:{liga:w,espera:null}});g.dispatchEvent(q),q.detail.espera&&await q.detail.espera}let y=new WeakSet;function _(g,w={}){if(!g)return;if(w.janelas&&h.set(g,[...h.get(g)||[],...w.janelas]),y.has(g))return m(g);y.add(g);let q=!1,$=()=>{q||(q=!0,requestAnimationFrame(()=>{q=!1,m(g)}))};new MutationObserver($).observe(g,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-expanded","hidden"]}),g.addEventListener("click",O=>{let M=O.target&&O.target.closest&&O.target.closest(".dobrar-tudo");M&&(O.preventDefault(),f(M))}),g.addEventListener("beforematch",O=>{let M=O.target&&O.target.closest&&O.target.closest(".fechada")?.querySelector('[aria-expanded="false"]');M&&M.click()}),$()}window.dobrarTudo={observar:_,rotular:m,alternar:f}})();(()=>{if(window.semPular)return;let o=1e3,t=null,e=null,a=!1,s=0,i=_=>_===document.scrollingElement||_===document.documentElement||_===document.body;function r(_){for(let g=_;g&&(g=g.parentElement||g.parentNode&&g.parentNode.host||null,!(!g||i(g)));){let w=getComputedStyle(g).overflowY;if((w==="auto"||w==="scroll")&&g.scrollHeight>g.clientHeight)return g}return document.scrollingElement||document.documentElement}let n=_=>i(_)?window:_,l=()=>!!t&&t.el.isConnected&&performance.now()<=t.ate;function d(_,g){if(e&&e.p!==_&&p(),!e){let w=i(_)?document.body:_;e={p:_,c:w,alvo:n(_),base:parseFloat(getComputedStyle(w).paddingBottom)||0,px:0},e.alvo.addEventListener("scroll",b,{passive:!0})}e.px=Math.max(0,Math.round(g)),e.px?e.c.style.paddingBottom=`${e.base+e.px}px`:p()}function p(){e&&(e.c.style.removeProperty("padding-bottom"),t&&t.alvo===e.alvo||e.alvo.removeEventListener("scroll",b),e=null)}function h(){if(!e||l())return;let _=e.p,g=Math.floor(_.scrollHeight-_.clientHeight-_.scrollTop);g>0&&d(_,e.px-g)}function m(){t&&(t.alvo!==(e&&e.alvo)&&t.alvo.removeEventListener("scroll",b),t=null,clearTimeout(s),h())}function f(){if(!t)return;if(!l())return m();let _=Math.round(t.el.getBoundingClientRect().top-t.y0);if(Math.abs(_)<2)return;let g=t.p,w=g.scrollTop+_-(g.scrollHeight-g.clientHeight);w>0&&d(g,(e&&e.p===g?e.px:0)+w),g.scrollTop+=_}function b(){f(),h()}function y(_){if(!_||!_.getBoundingClientRect||a)return;a=!0,queueMicrotask(()=>a=!1),t&&m();let g=r(_);t={el:_,y0:_.getBoundingClientRect().top,ate:performance.now()+o,p:g,alvo:n(g)},t.alvo.addEventListener("scroll",b,{passive:!0}),clearTimeout(s),s=setTimeout(m,o+50),requestAnimationFrame(()=>{f(),requestAnimationFrame(f)})}for(let _ of["wheel","touchmove","pointerdown"])window.addEventListener(_,()=>t&&m(),{capture:!0,passive:!0});window.semPular={segurar:y,acertar:f,solta:m,_estado:()=>({s:t,folga:e})}})();(function(){"use strict";if(typeof window>"u"||window.semCorte)return;var o=".seg > button, .btn, .chip, .pick, .pk, .escolha",t=.8,e=.05,a=12,s=["sc-sem-ic","sc-quebra","sc-parte"],i="(min-width: 1000px)",r=8,n=6,l=.9,d=".btn, .ghost, .ic-btn",p=`.sc-linha { grid-template-columns: repeat(var(--sc-n), minmax(0, 1fr)) !important; }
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
`,h=new WeakMap,m=new WeakSet,f=new WeakMap;function b(k){return!!(k.textContent||"").trim()}function y(k){if(!k.ownerDocument||!k.ownerDocument.createRange)return!1;var C=getComputedStyle(k);if(C.textOverflow!=="ellipsis"||C.overflowX==="visible"||C.whiteSpace==="normal"||/flex|grid/.test(String(C.display)))return!1;var I=k.ownerDocument.createRange();if(I.selectNodeContents(k),!I.getBoundingClientRect)return!1;var B=["paddingLeft","paddingRight","borderLeftWidth","borderRightWidth"].reduce(function(K,at){return K+(parseFloat(C[at])||0)},0);return I.getBoundingClientRect().width>k.getBoundingClientRect().width-B+.05}function _(k){function C(){return k.scrollWidth>k.clientWidth+1||k.scrollHeight>k.clientHeight+2}if(!C())return!1;if(getComputedStyle(k,"::before").position!=="absolute")return!0;k.classList.add("sc-mede");var I=C();return k.classList.remove("sc-mede"),I}function g(k){if(!k.getClientRects().length)return!1;if(_(k)||y(k))return!0;var C=f.get(k);if(C&&C.alto&&k.classList.contains("sc-quebra")&&k.offsetHeight>C.alto+1)return!0;for(var I=k.querySelectorAll("*"),B=0;B<I.length;B++){var C=I[B];if(!(C.closest("svg")||C.closest("[data-sc-fora]"))){var K=C.clientWidth;if(K&&(C.scrollWidth>K+1||y(C)))return!0}}return!1}function w(k){return!k||k==="transparent"||/^rgba\(.*,\s*0\)$/.test(k)||/\/\s*0\)$/.test(k)}function q(k){return parseFloat(k.borderLeftWidth)>0&&k.borderLeftStyle!=="none"&&!w(k.borderLeftColor)?!0:!w(k.backgroundColor)||!!k.backgroundImage&&k.backgroundImage!=="none"}function $(k){var C=k.ownerDocument.createRange(),I=1/0,B=-1/0;function K(bt){for(var Z=0;Z<bt.length;Z++)bt[Z].width>0&&(I=Math.min(I,bt[Z].left),B=Math.max(B,bt[Z].right))}function at(bt){for(var Z=bt.firstChild;Z;Z=Z.nextSibling)if(Z.nodeType===3){if(!String(Z.nodeValue||"").trim()||!C.getClientRects)continue;C.selectNodeContents(Z),K(C.getClientRects())}else if(Z.nodeType===1){var Pt=getComputedStyle(Z);if(Pt.display==="none"||Pt.visibility==="hidden"||/absolute|fixed/.test(String(Pt.position)))continue;!Z.firstChild||String(Z.localName).toLowerCase()==="svg"?K([Z.getBoundingClientRect()]):at(Z)}}return at(k),B>I?[I,B]:null}function O(k){if(!k.getClientRects().length||!k.ownerDocument||!k.ownerDocument.createRange)return!1;var C=getComputedStyle(k);if(!q(C))return!1;var I=$(k);if(!I)return!1;var B=k.getBoundingClientRect(),K=Math.min(n,(parseFloat(C.paddingLeft)||0)+(parseFloat(C.borderLeftWidth)||0)),at=Math.min(n,(parseFloat(C.paddingRight)||0)+(parseFloat(C.borderRightWidth)||0));return I[0]-B.left<K-.5||B.right-I[1]<at-.5}function M(k,C){C.antes||(C.antes=["font-size","min-height"].map(function(I){return[I,k.style.getPropertyValue(I),k.style.getPropertyPriority(I)]}))}function V(k){var C=f.get(k);C&&(s.forEach(function(I){k.classList.contains(I)&&k.classList.remove(I)}),C.antes&&C.antes.forEach(function(I){I[1]?k.style.setProperty(I[0],I[1],I[2]):k.style.removeProperty(I[0])}),f.delete(k))}function P(k,C,I,B){var K=f.get(k);if(K||(K={n:0,k:1,letra:0,antes:null},f.set(k,K)),C>=1&&!k.classList.contains("sc-quebra")){M(k,K);var at=B||k.offsetHeight;at&&(k.style.setProperty("min-height",at+"px","important"),K.alto=at),k.classList.add("sc-quebra")}C>=2&&K.k!==I&&(M(k,K),K.letra||(K.letra=parseFloat(getComputedStyle(k).fontSize)||0),K.letra&&k.style.setProperty("font-size",(K.letra*I).toFixed(2)+"px","important"),K.k=I),C>=3&&!k.classList.contains("sc-sem-ic")&&k.classList.add("sc-sem-ic"),C>=4&&!k.classList.contains("sc-parte")&&k.classList.add("sc-parte"),C>K.n&&(K.n=C)}function T(k,C,I){var B=k.map(function(K){return C>=1&&!K.classList.contains("sc-quebra")?K.offsetHeight:0});k.forEach(function(K,at){P(K,C,I,B[at])})}function A(k){return k.some(g)}function F(k){return k.some(O)}function j(){return typeof window.matchMedia=="function"&&window.matchMedia(i).matches}function Q(k){k.classList.remove("sc-linha"),k.style.removeProperty("--sc-n")}function D(k){return Math.max.apply(null,k.map(function(C){return C.offsetHeight}))}function S(k,C){if(!j()||C.length<2||C.length>r||!k.classList||k.hasAttribute("data-sc-grade"))return!1;var I=Array.prototype.filter.call(k.children,function(K){return K.getClientRects().length});if(I.length!==C.length||I.some(function(K){return C.indexOf(K)<0}))return!1;var B=getComputedStyle(k).display;return B==="grid"||B==="inline-grid"}function G(k,C){var I=k.classList&&k.classList.contains("sc-linha");if(!S(k,C))return I&&Q(k),!1;if(I)return k.style.setProperty("--sc-n",String(C.length)),!A(C)&&!F(C)?!0:(Q(k),!1);var B={};if(C.forEach(function(at){B[Math.round(at.getBoundingClientRect().top)]=1}),Object.keys(B).length<2)return!1;var K=D(C);return k.style.setProperty("--sc-n",String(C.length)),k.classList.add("sc-linha"),!A(C)&&!F(C)&&D(C)<=K+1?!0:(Q(k),!1)}function ct(k){if(!k.getClientRects().length||!k.ownerDocument||!k.ownerDocument.createRange)return!1;var C=k.ownerDocument.createRange();C.selectNodeContents(k);var I=C.getBoundingClientRect().width;return I>0&&I+2*n>k.getBoundingClientRect().width+.5}function ht(k){k.classList.remove("sc-duas"),k.style.removeProperty("--sc-h")}function ut(k,C){if(C.length<4||!k.classList||k.classList.contains("sc-linha")||k.hasAttribute("data-sc-grade"))return!1;var I=k.getAttribute("role")||"";if(I==="tablist")return!1;var B=getComputedStyle(k).display;if(!(B==="grid"||B==="inline-grid"||(B==="flex"||B==="inline-flex")&&(I==="radiogroup"||I==="group")))return!1;var K=Array.prototype.filter.call(k.children,function(Z){return Z.getClientRects().length});if(K.length!==C.length||K.some(function(Z){return C.indexOf(Z)<0}))return!1;var at=Math.round(C[0].getBoundingClientRect().top),bt=0;return C.forEach(function(Z){Math.abs(Math.round(Z.getBoundingClientRect().top)-at)<=1&&bt++}),bt>=3}function ot(k,C){if(k.classList&&k.classList.contains("sc-duas"))return!0;var I=window.innerWidth<=600;if(!ut(k,C)||!C.some(function(K){return g(K)||I&&ct(K)}))return!1;var B=Math.round(C[0].getBoundingClientRect().height);return B>=30&&k.style.setProperty("--sc-h",B+"px"),k.classList.add("sc-duas"),!0}var L=new WeakMap;function N(k,C){var I=C.filter(function(Z){return Z.getClientRects().length}),B=I[I.length-1];if(!(B&&L.get(k)===I.length&&B.classList.contains("sc-so"))&&(C.forEach(function(Z){Z.classList.contains("sc-so")&&Z.classList.remove("sc-so")}),!(I.length<3||!k.classList||k.hasAttribute("data-sc-grade")||k.getAttribute("role")==="tablist")&&!(k.classList.contains("sc-linha")||k.classList.contains("sc-duas")||C.some(function(Z){return Z.matches(d)})))){var K=getComputedStyle(k).display;if(!(K!=="grid"&&K!=="inline-grid")&&!Array.prototype.some.call(k.children,function(Z){return Z.getClientRects().length&&I.indexOf(Z)<0})){var at=I.map(function(Z){return Math.round(Z.getBoundingClientRect().top)}),bt=at[at.length-1];Math.abs(at[1]-at[0])>1||Math.abs(at[at.length-2]-bt)<=1||(B.classList.add("sc-so"),L.set(k,I.length))}}}function J(k){var C=Math.min.apply(null,k.map(function(I){var B=f.get(I);return B&&B.letra||parseFloat(getComputedStyle(I).fontSize)||1/0}));return Math.min(1,Math.max(t,a/C))}function pt(k,C,I){var B=J(k);for(T(k,C,I);C<4&&(A(k)||I-e>=Math.max(l,B)-1e-9&&F(k));){var K=C<3?B:t;C===1?(C=2,I===1&&(I=Math.max(1-e,K))):I>K+1e-9?I=Math.max(Math.round((I-e)*100)/100,K):C===2?(C=3,I=1):C=4,T(k,C,I)}}function H(k){var C=h.get(k);return C||(C={botoes:o,pedido:!1,tudo:!0,mo:null,folha:null,tag:null,largura:-1},h.set(k,C)),C}function et(k,C){if(k.nodeType!==9&&"adoptedStyleSheets"in k&&typeof CSSStyleSheet=="function"){if(C.folha&&k.adoptedStyleSheets.indexOf(C.folha)>=0)return;try{var I=C.folha||new CSSStyleSheet;C.folha||I.replaceSync(p),C.folha=I,k.adoptedStyleSheets=k.adoptedStyleSheets.concat([I]);return}catch{C.folha=null}}var B=k.nodeType===9?k.head||k.documentElement:k;if(!(C.tag&&C.tag.parentNode===B)){var K=k.nodeType===9?k:k.ownerDocument||document;C.tag=K.createElement("style"),C.tag.setAttribute("data-semcorte",""),C.tag.textContent=p,B.appendChild(C.tag)}}function lt(k,C){C===void 0&&(C=!0);var I=H(k);et(k,I),C&&(Array.prototype.forEach.call(k.querySelectorAll(".sc-linha"),Q),Array.prototype.forEach.call(k.querySelectorAll(".sc-duas"),ht),Array.prototype.forEach.call(k.querySelectorAll(".sc-so"),function(at){at.classList.remove("sc-so")}));var B=new Map;Array.prototype.forEach.call(k.querySelectorAll(I.botoes),function(at){if(at.closest("[data-sc-fora]")||!b(at))return V(at);C&&V(at);var bt=at.parentNode;B.has(bt)||B.set(bt,[]),B.get(bt).push(at)});var K=0;return B.forEach(function(at,bt){var Z=0,Pt=1;if(at.forEach(function(le){var Zt=f.get(le);Zt&&Zt.n>Z&&(Z=Zt.n),Zt&&Zt.k<Pt&&(Pt=Zt.k)}),!(!Z&&G(bt,at))){var ne=!Z&&ot(bt,at);if(N(bt,at),Z)pt(at,Z,Pt);else if(A(at)||!ne&&F(at))pt(at,1,1);else{ne&&K++;return}K++}}),I.mo&&I.mo.takeRecords(),K}function $t(k,C){if(!k||m.has(k))return;var I=H(k);C&&C.botoes&&(I.botoes=C.botoes),m.add(k);var B=window.requestAnimationFrame?function(Z){window.requestAnimationFrame(Z)}:function(Z){setTimeout(Z,16)};function K(Z){Z&&(I.tudo=!0),!I.pedido&&(I.pedido=!0,B(function(){var Pt=I.tudo;I.pedido=!1,I.tudo=!1;try{lt(k,Pt)}catch{I.tudo=!0}}))}typeof MutationObserver=="function"&&(I.mo=new MutationObserver(function(){K(!1)}),I.mo.observe(k,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["class","hidden","open","aria-pressed","aria-expanded"]}));var at=k.host||k.documentElement;typeof ResizeObserver=="function"&&at&&new ResizeObserver(function(Z){var Pt=Math.round(Z[0].contentRect.width);Pt!==I.largura&&(I.largura=Pt,K(!0))}).observe(at);var bt=k.nodeType===9?k:k.ownerDocument;bt&&bt.fonts&&bt.fonts.ready&&bt.fonts.ready.then(function(){K(!0)},function(){}),K(!0)}window.semCorte={observar:$t,conferir:lt,corta:g,encosta:O,SELETOR:o}})();var md=typeof HTMLElement>"u"?class{}:HTMLElement,go=class extends md{set html(t){let e=String(t??"");this.shadowRoot||this.attachShadow({mode:"open"}),this._html!==e&&(this._html=e,this.shadowRoot.innerHTML=e)}get html(){return this._html||""}};typeof customElements<"u"&&!customElements.get("rel-corpo")&&customElements.define("rel-corpo",go);function Yr(o){let t=o&&o.currentTarget;if(!t||!t.href)return!1;try{let e=window.top.document,a=e.createElement("a");return a.href=t.href,a.download=t.getAttribute("download")||"",a.target="_blank",a.style.display="none",e.body.appendChild(a),a.dispatchEvent(new MouseEvent("click")),e.body.removeChild(a),o.preventDefault(),!0}catch{return!1}}function Gr(o,t=new Date){let e=a=>String(a).padStart(2,"0");return`${o}-${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())}.pdf`}var fd="(min-width: 1000px)";function Kr(o,t=""){if(!o.touches||o.touches.length!==1||window.matchMedia&&window.matchMedia(fd).matches)return null;let e=o.touches[0];if(e.clientX<24||e.clientX>window.innerWidth-24)return null;let a=`input, textarea, select, [contenteditable], .grip, [data-noswipe]${t?`, ${t}`:""}`;for(let s of o.composedPath()){if(s===o.currentTarget)break;if(!(s instanceof Element))continue;if(s.matches(a))return null;let i=getComputedStyle(s);if((i.overflowX==="auto"||i.overflowX==="scroll")&&s.scrollWidth>s.clientWidth+2)return null}return{x:e.clientX,y:e.clientY,at:Date.now()}}function Xr(o,t){if(!t||!o.changedTouches||!o.changedTouches.length)return 0;let e=o.changedTouches[0],a=e.clientX-t.x,s=e.clientY-t.y;return Math.abs(a)<70||Math.abs(a)<Math.abs(s)*2||Date.now()-t.at>800?0:a<0?1:-1}async function os(o,t,e){for(let s=0;s<30&&o._view().name!==t;s++)await new Promise(i=>setTimeout(i,16));await o.updateComplete;let a=o.renderRoot.querySelector("main > .page, main > section");!a||!a.animate||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||a.animate([{opacity:0,transform:`translateX(${e>0?40:-40}px)`},{opacity:1,transform:"none"}],{duration:280,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"})}var Qr=La`
  :host {
    --rv-body: ${Et(Hr)};
    --rv-display: ${Et(Ur)};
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
  /* 2.188.0: o campo que diz o próprio resumo (os Passos: «3 de 7»), só fechado */
  .fl-val {
    display: none;
    order: 1;
    color: var(--rv-muted);
  }
  .sheet .field.dobravel.shut > .flabel > .fl-val {
    display: inline;
  }
  .passos-linhas.imp-list {
    margin-bottom: 0;
  }
  .passos-linhas > .add-row {
    width: 100%;
    justify-content: center;
  }
  /* 2.188.0: a janela Passos: uma linha para cada um, o círculo do Selecionar à esquerda, com 44 px de toque ou mais */
  .passos-n {
    margin: 0 0 8px;
    color: var(--rv-muted);
    font-size: 15px;
    font-variant-numeric: tabular-nums;
  }
  .passos-lista {
    margin-bottom: 18px;
  }
  .passo-l {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 50px;
    padding: 10px 0;
    border: 0;
    border-bottom: 1px solid var(--rv-line);
    background: none;
    color: var(--rv-text);
    font: inherit;
    font-size: 16px;
    line-height: 1.35;
    text-align: left;
    cursor: pointer;
    overflow-wrap: anywhere;
  }
  .passo-l.feito > span:last-child {
    color: var(--rv-muted);
    text-decoration: line-through;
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
  /* 2.184.0 (RE-R03): o que espera a conexão (fila.js): a linha do item, com o que é no lugar do círculo e o X no fim */
  .fila > .item {
    flex-wrap: nowrap;
  }
  .fila-ic {
    display: grid;
    place-items: center;
    flex: none;
    width: 24px;
    height: 24px;
    margin-top: -1px;
    color: var(--rv-muted);
  }
  .fila-ic .i {
    width: 18px;
    height: 18px;
  }
  .fila > .item > .icon-btn {
    margin: -9px -10px -9px -4px;
  }
  .fila .it-why .i {
    color: var(--rv-late);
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
  .sheet .btn.lembrar {
    width: 100%;
    margin-bottom: 10px;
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
  ${Et(cr)}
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
    /* 2.185.0: a folga de baixo, uma só para a janela e para o pé preso */
    --pe-baixo: calc(22px + env(safe-area-inset-bottom, 0px));
    padding: 10px 20px var(--pe-baixo);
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
  .field [aria-invalid="true"] ~ .field-hint,
  .field .com-marca:has([aria-invalid="true"]) ~ .field-hint {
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
     trás. A folga de baixo da janela (os 22 px e a borda do aparelho) vai para dentro dele: o grudado conta a partir dela,
     como no título */
  .sheet > .sheet-actions {
    position: sticky;
    bottom: calc(-1 * var(--pe-baixo));
    z-index: 3;
    margin: 8px -20px calc(-1 * var(--pe-baixo));
    padding: 0 20px var(--pe-baixo);
    background: var(--rv-surface);
    /* o respiro em cima dos botões é uma sombra: o vão até o último campo continua o de sempre (18 px) */
    --pe-alto: -12px;
    box-shadow: 0 var(--pe-alto) 0 var(--rv-surface), 0 calc(var(--pe-alto) - 1px) 0 transparent;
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
        box-shadow: 0 var(--pe-alto) 0 var(--rv-surface), 0 calc(var(--pe-alto) - 1px) 0 var(--rv-line);
      }
      100% {
        box-shadow: 0 var(--pe-alto) 0 var(--rv-surface), 0 calc(var(--pe-alto) - 1px) 0 transparent;
      }
    }
  }
  /* 2.185.0: depois de uma nota, de um aviso, da lista da revisão, dos cartões da Ordem dos cartões ou do Falar, os mesmos 18 px de
     depois de um campo; depois do Mais detalhes fechado, o respiro acaba na linha dele */
  .sheet > :is(.sheet-note, .imp-error, .imp-loading, .imp-list, .now-cards, .mais-fotos, .voice) + .sheet-actions {
    margin-top: 18px;
  }
  .det-campos[hidden] + .sheet-actions {
    --pe-alto: -8px;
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
    min-height: 0; /* 2.188.0: a altura do texto, no meio da linha com o círculo e o X */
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
    width: 100%;
    justify-content: center;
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
    --pe-baixo: calc(22px + env(safe-area-inset-bottom, 0px));
    padding: 10px 20px var(--pe-baixo);
  }
  /* 2.185.0: a janela é a página toda: o aviso, no alto, em qualquer largura */
  .root.janela .toast,
  .root.janela .toast.has-sheet {
    left: 50%;
    top: calc(16px + env(safe-area-inset-top, 0px));
    bottom: auto;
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
  .fila > .sec-actions .btn,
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
    .fila > .sec-actions .btn,
    #dados .opts .btn,
    #dados .sec-actions .btn {
      flex: none;
      width: 280px;
      max-width: 100%;
    }
    .fila > .sec-actions,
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
      max-height: min(86%, calc(100% - 120px)); /* 2.185.0: numa tela baixa, 60 px livres embaixo: o aviso de duas linhas não cobre os botões */
      margin: auto;
      border-radius: 24px;
      --pe-baixo: 22px;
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
  rel-corpo + .now-order {
    margin-top: 18px; /* 2.185.0: a 18 px da marca do fim, como do último cartão no Agora e nos Gráficos */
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
`;var Jr=["dom","seg","ter","qua","qui","sex","s\xE1b"],gd={mensagem:"Mensagens",fotos:"Fotos",sugestao:"Sugest\xF5es",conversa:"Conversa por chat",anexo:"Anexos",arquivo:"Arquivos pelo CorrerIA"},Zr={erro:"erro",cota:"recusado pelo limite",formato:"resposta fora do formato"},ke=o=>String(o).padStart(2,"0"),bo=o=>`${o.getFullYear()}-${ke(o.getMonth()+1)}-${ke(o.getDate())}`,is=o=>{let[t,e,a]=o.split("-").map(Number);return new Date(t,e-1,a)},vd=o=>c`<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||"")}</svg>`,on=c`<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>`,rn=o=>String(Math.round(o*10)/10).replace(".",","),bd=o=>c`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||"")}</svg>`,xd=(o,t)=>c`<div class="uso-sub">${bd(o)}<span>${t}</span></div>`,vo=(o,t)=>c`<div class="uso-tile din"><span class="k">${o}</span>${t>0&&t<.01?c`<span class="v">US$\u00a00</span><span class="s">menos de 1 centavo</span>`:c`<span class="v">US$\u00a0${(Math.round((t||0)*100)/100).toFixed(2).replace(".",",")}</span>`}</div>`,tn=o=>o>=1e3?`${rn(o/1e3)} mil`:String(Math.round(o||0)),en=o=>`${o} ${o===1?"pedido":"pedidos"}`,xa={"correria.claude":"Claude pelo CorrerIA","correria.gemini":"Gemini pelo CorrerIA"},ns=o=>xa[o]||String(o||"").replace(/^[^.]*\./,"").split("_").map(t=>t==="ai"?"AI":t.charAt(0).toUpperCase()+t.slice(1)).join(" "),_d=(o,t={})=>xa[o]||t[o]||ns(o)||"padr\xE3o do Home Assistant",wd=o=>`US$\xA0${(o>=.01?o.toFixed(2):o.toFixed(4)).replace(".",",")}`,yd=(o,t)=>{let e=new Date(o);if(!Number.isFinite(e.getTime()))return"";let a=`${ke(e.getHours())}:${ke(e.getMinutes())}`;return bo(e)===bo(t)?`hoje ${a}`:`${ke(e.getDate())}/${ke(e.getMonth()+1)} ${a}`},rs=(o,t)=>c`<a href=${o} target="_blank" rel="noopener">${t}</a>`,$d=[[/google|gemini/,()=>c`Gemini: veja o consumo e o limite no ${rs("https://aistudio.google.com/","Google AI Studio")}, em Dashboard › Usage. O saldo fica em Billing.`],[/openai|chatgpt|gpt/,()=>c`OpenAI: veja o consumo e o custo em ${rs("https://platform.openai.com/usage","platform.openai.com/usage")}.`],[/anthropic|claude/,()=>c`Claude: veja o consumo e o custo no ${rs("https://platform.claude.com/usage","Claude Console")}. O saldo fica em ${rs("https://platform.claude.com/settings/billing","Billing")}.`]],an=!1,sn=null,kd="(min-width: 1000px)";function Ad(o,t={}){let e=o.filter(s=>!xa[s]).map(s=>`${s} ${t[s]||""}`).join(" ").toLowerCase(),a=$d.filter(([s])=>s.test(e)).map(([,s])=>c`<p class="uso-note">${s()}</p>`);return o.some(s=>xa[s])&&a.push(c`<p class="uso-note">Claude e Gemini pelo CorrerIA: o consumo e o custo ficam no Uso da IA do CorrerIA; o limite de cada app, em Chaves para os apps.</p>`),a.length?c`<details class="uso-ult uso-onde" ?open=${an} @toggle=${s=>an=s.target.open}>
    <summary>${on}${vd("info")}Onde ver o consumo e o saldo</summary>
    ${a}
  </details>`:u}function nn({u:o,day:t,onDay:e,head:a,app:s,using:i="",names:r={},kinds:n={}}){let l=$=>n[$]||gd[$]||$;if(!o||!o.hoje)return c`<div class="panel uso-panel" id="uso-ia">${a}<p class="panel-lead">Carregando…</p></div>`;let d=new Date,p=bo(d),h=$=>$.cota?c`<span class="s alert">${$.cota} ${$.cota>1?"recusados":"recusado"} pelo limite</span>`:$.erros?c`<span class="s alert">${$.erros} com erro</span>`:c`<span class="s">≈ ${tn($.tokens)} tokens</span>`,m=($,O)=>c`<div class="uso-tile"><span class="k">${$}</span><span class="v">${O.chamadas||0}</span>${h(O)}</div>`,f=o.dias||[],b=Math.max(1,...f.map($=>$.chamadas||0)),y=f.find($=>$.dia===t)||f.find($=>$.dia===p)||{dia:p,chamadas:0,erros:0,cota:0},_=$=>$.dia===p?"hoje":Jr[is($.dia).getDay()],g=[].concat(i).filter(Boolean),w=g.length&&g.every($=>xa[$])?g:[...Object.keys(o.mes&&o.mes.ias||{}),...Object.keys(o.semana&&o.semana.ias||{}),...g].filter(Boolean),q=o.ultimas||[];return c`<div class="panel uso-panel" id="uso-ia">
    ${a}
    <div class="uso-cols"><div class="uso-hist">
    <div class="uso-tiles">${m("Hoje",o.hoje)}${m("7 dias",o.semana)}${m("Este m\xEAs",o.mes)}</div>
    <div class="uso-chart" role="group" aria-label="Pedidos à IA nos últimos 7 dias">
      ${f.map($=>{let O=$.chamadas?Math.max(4,Math.round($.chamadas/b*100)):0;return c`<button type="button" class="uso-bar ${$.dia===p?"today":""}" aria-pressed=${$.dia===y.dia?"true":"false"} aria-label="${_($)}: ${en($.chamadas)}" @click=${()=>e($.dia)}><i style="height:${O}%"></i></button>`})}
    </div>
    <div class="uso-days" aria-hidden="true">${f.map($=>c`<span>${_($)}</span>`)}</div>
    ${y.dia===p?u:c`<p class="uso-cap" aria-live="polite">${Jr[is(y.dia).getDay()]}, ${ke(is(y.dia).getDate())}/${ke(is(y.dia).getMonth()+1)}: <b>${en(y.chamadas)}</b>${y.erros?`, ${y.erros} com erro`:""}${y.cota?`, ${y.cota} ${y.cota>1?"recusados":"recusado"} pelo limite`:""}.</p>`}
    ${o.mes&&o.mes.custo_usd>0?c`${xd("wallet","Custo pelo CorrerIA")}
          <div class="uso-tiles">${vo("Hoje",o.hoje.custo_usd)}${vo("7 dias",o.semana&&o.semana.custo_usd)}${vo("Este m\xEAs",o.mes.custo_usd)}</div>`:u}
    ${Ad(w,r)}
    </div><div class="uso-cons">
    <details class="uso-ult" ?open=${sn??(typeof matchMedia=="function"&&matchMedia(kd).matches)} @toggle=${$=>sn=$.target.open}>
      <summary>${on}<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>Últimos pedidos${q.length?` (${q.length})`:""}</summary>
      <ul>
        ${q.length?q.map($=>c`<li><b>${l($.tipo)}</b><span>${_d($.ia,r)}</span>${Zr[$.resultado]?c`<span class="r-err">${Zr[$.resultado]}</span>`:u}
                <span class="t">${rn($.segundos)} s · ≈ ${tn($.tokens)} tokens${$.imagens?` \xB7 ${$.imagens} ${$.imagens>1?"imagens":"imagem"}`:""}${$.custo_usd>0?` \xB7 ${wd($.custo_usd)}`:""} · ${yd($.quando,d)}</span></li>`):c`<li>Nenhum pedido.</li>`}
      </ul>
    </details>
    </div></div>
  </div>`}var ln=`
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
`;var cn={mensagem:"Ler mensagem colada",fotos:"Ler fotos e PDF",anexo:"Ler anexo da tarefa",arquivo:"Ler arquivo pelo CorrerIA",sugestao:"Sugest\xF5es de tarefas para come\xE7ar",voz:"Passar a fala para texto",conversa:"Conversa por chat"};var xo="M8 0h20a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8L0 13V7z",Sd="M9.7 10a2.7 2.7 0 1 0-5.4 0a2.7 2.7 0 1 0 5.4 0z";function dn(o,t=new Date){let e=o.filter(s=>s.id!=="grafite"),a=Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5);return e[(a%e.length+e.length)%e.length]}function pn({theme:o,onTheme:t,icon:e}){return c`<div class="seg themes" role="radiogroup" aria-label="Tema">
    ${[["auto","Sistema","smartphone"],["light","Claro","sun"],["dark","Escuro","moon"]].map(([a,s,i])=>c`<button type="button" class=${o===a?"on":""} role="radio" aria-checked=${o===a?"true":"false"} @click=${()=>t(a)}>${e(i)}<span>${s}</span></button>`)}
  </div>`}function ls({palette:o,value:t,onPick:e,rotulo:a="Cor do app"}){return c`<div class="tag-swatches" role="radiogroup" aria-label=${a}>
    ${o.map(s=>c`<button type="button" class="tsw ${t===s.id?"on":""}" role="radio" aria-checked=${t===s.id?"true":"false"} style="--a:${s.fill}" @click=${()=>e(s.id)}>
        <svg viewBox="-5 -5 40 30" aria-hidden="true"><path class="sw-ring" d=${xo}></path><path class="sw-gap" d=${xo}></path><path class="sw-fill" d=${xo+Sd}></path><path class="sw-check" d="m14.6 10.3 3.2 3.2 6.5-6.9"></path></svg>
        <span>${s.label}</span>
      </button>`)}
  </div>`}var hn=`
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
`;var kt=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X["list-checks"])}</svg>`,qd=o=>o>1048576?`${(o/1048576).toFixed(1).replace(".",",")} MB`:`${Math.max(1,Math.round(o/1024))} KB`,Cd=500*1024*1024,Ed=o=>(o.length>3?[o.slice(0,2).join(", "),`mais ${o.length-2} listas`]:[o.slice(0,-1).join(", "),o.at(-1)]).filter(Boolean).join(" e "),Md={"antes-de-importar":"antes de importar","antes-de-restaurar":"antes de restaurar","antes-de-apagar":"antes de come\xE7ar do zero"},un=o=>class extends o{_data(){return this.hass&&this.hass.resolvia&&this.hass.resolvia.data||null}_dateTime(t){let e=new Date(t),a=s=>String(s).padStart(2,"0");return`${a(e.getDate())}/${a(e.getMonth()+1)}/${e.getFullYear()} \xE0s ${a(e.getHours())}:${a(e.getMinutes())}`}async _dadosTrocados(){this._hist=null,this._histAt=0,await this._loadPrefs()}async _loadBackups(){let t=this._data();if(t){try{this._backups=await t.backups()}catch(e){this._backups={error:he(e,"ResolvIA"),backups:[]}}this.requestUpdate()}}_backupsDeNovo(){return this._backups=null,this.requestUpdate(),this._loadBackups()}async _createBackup(){this._dataBusy="backup",this.requestUpdate();try{let t=await this._data().createBackup();this._showToast("Backup criado"),this._haptic("success"),await this._loadBackups()}catch(t){this._showToast(yt("N\xE3o consegui criar o backup.",t))}this._dataBusy=null,this.requestUpdate()}_exportData(t,e){let a=this._data();(!a||!a.url(t))&&(e.preventDefault(),this._showToast("Na pr\xE9via os arquivos n\xE3o s\xE3o baixados."))}_restoredText(t,e){let a=t.added||t.added===0?`${e}: ${t.added?W(t.added,"item voltou","itens voltaram")+" para as listas":"nenhum item faltava nas listas"}, ${W(t.rules,"repeti\xE7\xE3o","repeti\xE7\xF5es")}`:`${e}: ${W(t.rules,"repeti\xE7\xE3o","repeti\xE7\xF5es")}`;return t.missing&&t.missing.length&&(a+=`. ${t.missing.length===1?"Lista n\xE3o encontrada":"Listas n\xE3o encontradas"}: ${t.missing.join(", ")}`),t.unsupported&&(a+=`. ${W(t.unsupported,"item ficou","itens ficaram")} de fora (a lista n\xE3o aceita itens novos)`),t.failed&&(a+=`. ${W(t.failed,"item falhou","itens falharam")}`),a}_pickDataImport(){let t=this.renderRoot.querySelector("#rv-data-import");t&&(t.value="",t.click())}_onDataImport(t){let e=t.target.files&&t.target.files[0];if(t.target.value="",!!e){if(e.size>Cd)return this._showToast("O arquivo passa de 500 MB, o m\xE1ximo para importar. Copie o .zip para a pasta share/resolvia do Home Assistant e use Ver backups.");this._openSheet("confirm",{title:"Importar arquivo?",text:`Os nomes, as cores e os \xEDcones das listas e as repeti\xE7\xF5es passam a ser os de \u201C${nt(e.name,40)}\u201D. Os itens pendentes que faltarem voltam, sem duplicar. Antes, o app guarda uma c\xF3pia de hoje em Vers\xF5es anteriores.`,label:"Importar",run:async()=>{this._closeSheet(),this._showToast("Importando\u2026");try{let a=await this._data().import(e);await this._dadosTrocados(),this._haptic("success"),this._showToast(this._restoredText(a,"Importado"))}catch(a){this._showToast(yt("N\xE3o consegui importar.",a))}}})}}_confirmRestoreBackup(t){this._openSheet("confirm",{title:"Restaurar este backup?",text:`Os ajustes do app voltam a ser os do backup de ${this._dateTime(t.date)}. Os itens pendentes que faltarem voltam, sem duplicar. Antes, o app guarda uma c\xF3pia de hoje.`,label:"Restaurar",run:async()=>{this._closeSheet(),this._showToast("Restaurando\u2026");try{let e=await this._data().restoreBackup(t.name);await this._dadosTrocados(),this._haptic("success"),this._showToast(this._restoredText(e,"Backup restaurado"))}catch(e){this._showToast(yt("N\xE3o consegui restaurar.",e))}}})}_ficamNoZerar(){return(this._L||[]).filter(t=>!t.hidden&&!t.unavailable&&t.items&&t.items.length&&!Y(t.features,U.CREATE|U.DELETE)).map(t=>t.name)}_confirmErase(){let t=this._ficamNoZerar(),e=t.length?` Os itens de ${Ed(t)} ficam: ${t.length>1?"essas listas n\xE3o deixam":"essa lista n\xE3o deixa"} o app apagar e devolver.`:"";this._openSheet("confirm",{title:"Come\xE7ar do zero?",text:`Apaga os itens das listas ligadas aqui e o que o app guarda deles: repeti\xE7\xF5es, pontos, c\xF4modos, equipamentos, quem faz, passos e o hist\xF3rico dos Gr\xE1ficos.${e} As configura\xE7\xF5es continuam. Antes, o app guarda uma c\xF3pia em Vers\xF5es anteriores, e restaurar traz de volta os itens pendentes.`,label:"Apagar tudo",run:async()=>{this._closeSheet();try{await this._data().erase(),await this._dadosTrocados(),this._haptic("warning"),this._showToast("Pronto: come\xE7ando do zero. A c\xF3pia est\xE1 em Vers\xF5es anteriores.")}catch(a){this._showToast(yt("N\xE3o consegui apagar.",a))}}})}async _openVersions(){this._openSheet("versions",{list:null,error:null});try{let t=await this._data().versions();this._sheet==="versions"&&(this._form={...this._form,list:t})}catch(t){this._sheet==="versions"&&(this._form={...this._form,error:he(t,"ResolvIA")})}}_confirmRestoreVersion(t){this._openSheet("confirm",{title:"Restaurar esta vers\xE3o?",text:t.items!=null?`Os ajustes do app e as repeti\xE7\xF5es voltam a ser os de ${this._dateTime(t.when)}. Os itens pendentes que faltarem voltam, sem duplicar. Antes, o app guarda uma c\xF3pia de hoje.`:`Os ajustes do app e as repeti\xE7\xF5es voltam a ser os de ${this._dateTime(t.when)}. Os itens das listas n\xE3o mudam. Antes, o app guarda uma c\xF3pia de hoje.`,label:"Restaurar",run:async()=>{this._closeSheet();try{let e=await this._data().restoreVersion(t.name);await this._dadosTrocados(),this._haptic("success"),this._showToast(t.items!=null?this._restoredText(e,"Vers\xE3o restaurada"):"Vers\xE3o restaurada")}catch(e){this._showToast(yt("N\xE3o consegui restaurar.",e))}}})}async _openBackups(){this._openSheet("backups",{}),await this._loadBackups(),this._sheet==="backups"&&this.requestUpdate()}_renderBackups(){let t=this._backups;return c`
        <div class="sheet-head">
          <h3 class="display">${kt("archive","sh-ic")}Backups</h3>
          <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${kt("x")}</button>
        </div>
        ${t?t.error?we(t.error,()=>this._backupsDeNovo()):t.available===!1?c`<div class="imp-error">${kt("circle-alert")}<span>O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o ResolvIA em Configurações › Aplicativos do Home Assistant.</span></div>`:!t.backups||!t.backups.length?c`<p class="sheet-note top">Nenhum backup. Toque em Criar backup.</p>`:c`<div class="data-list">
                  ${t.backups.slice(0,10).map(e=>c`<div class="data-item">
                      <div><b>${this._dateTime(e.date)}</b><span title=${e.name}>${qd(e.size)} · ${e.name}</span></div>
                      <button class="btn outline sm" @click=${()=>this._confirmRestoreBackup(e)}>${kt("archive-restore")}Restaurar</button>
                    </div>`)}
                </div>`:c`<div class="imp-loading"><span class="spin">${kt("loader-circle")}</span><span>Carregando…</span></div>`}
      `}_oQueTem(t){let e=[t.items&&W(t.items,"item","itens"),t.lists&&W(t.lists,"lista personalizada","listas personalizadas"),t.rules&&W(t.rules,"repeti\xE7\xE3o","repeti\xE7\xF5es"),Md[t.reason]||"autom\xE1tica"].filter(Boolean).join(" \xB7 ");return e.charAt(0).toUpperCase()+e.slice(1)}_renderVersions(){let t=this._form;return c`
        <div class="sheet-head">
          <h3 class="display">${kt("archive-restore","sh-ic")}Versões anteriores</h3>
          <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${kt("x")}</button>
        </div>
        ${t.error?we(t.error,()=>this._openVersions()):t.list==null?c`<div class="imp-loading"><span class="spin">${kt("loader-circle")}</span><span>Carregando…</span></div>`:t.list.length?c`<div class="data-list">
                  ${t.list.map(e=>c`<div class="data-item">
                      <div><b>${this._dateTime(e.when)}</b><span>${this._oQueTem(e)}</span></div>
                      <button class="btn outline sm" @click=${()=>this._confirmRestoreVersion(e)}>${kt("archive-restore")}Restaurar</button>
                    </div>`)}
                </div>`:c`<p class="sheet-note top">Nenhuma versão anterior. A primeira aparece depois que você mudar alguma coisa.</p>`}
      `}async _openApagados(){this._openSheet("apagados",{list:null,error:null}),await this._lerApagados()}async _lerApagados(){try{let t=(await this._data().apagados()).map(e=>({...e,tinha:{...e.tinha,room:(e.tinha.rooms||[])[0]||null}}));this._sheet==="apagados"&&this._setForm({list:t,error:null})}catch(t){this._sheet==="apagados"&&this._setForm({error:he(t,"ResolvIA")})}}async _trazDeVolta(t){if(this._form.busy)return;let e=this._salvaComeca(t.id);t.l=this._list(t.lista);let a=await this._devolve(t),s=this._salvaFim(e);this._salvaAqui(e)&&this._setForm({busy:""}),a&&this._haptic("success"),this._showToast(a?s?`\u201C${nt(t.item.summary,28)}\u201D voltou, mas faltou salvar ${s.oque}.`:`De volta em ${nt(t.l.name,28)}`:s&&s.porque||Jt),this._sheet==="apagados"&&await this._lerApagados()}_renderApagados(){let t=this._form,e=a=>{let s=this._list(a.lista);return!!s&&!s.unavailable&&Y(s.features,U.CREATE)};return c`
        <div class="sheet-head">
          <h3 class="display">${kt("rotate-ccw","sh-ic")}Apagados</h3>
          <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${kt("x")}</button>
        </div>
        ${t.error?we(t.error,()=>this._openApagados()):t.list==null?c`<div class="imp-loading"><span class="spin">${kt("loader-circle")}</span><span>Carregando…</span></div>`:t.list.length?c`<div class="data-list apagados">
                  ${t.list.map(a=>c`<div class="data-item">
                      <div><b>${kt("square-check-big","lbl-ic")}${a.item.summary}</b><span>${e(a)?(this._list(a.lista)||{}).name:`A lista ${a.nome} n\xE3o est\xE1 mais aqui`} · ${this._dateTime(a.em)}</span></div>
                      ${e(a)?c`<button class="btn outline sm" aria-label="Trazer de volta: ${a.item.summary}" ?disabled=${!!t.busy} @click=${()=>this._trazDeVolta(a)}>${this._icSalva(t,a.id,"rotate-ccw")}Trazer de volta</button>`:u}
                    </div>`)}
                </div>`:c`<p class="sheet-note top">Nada apagado nos últimos 30 dias.</p>`}
      `}_renderDataPanel(){let t=this._data();if(!t)return u;let e=this._backups,a={csv:"sheet",json:"braces",zip:"archive"},s=this._dadosNaoAbriu(),i=this._administra(),r=(n,l,d,p)=>c`<li>
        <div class="ot"><b>${kt(a[n],"lbl-ic")}${l}</b><span>${d}</span></div>
        ${s?c`<button class="btn outline sm" disabled>${kt("download")}${p}</button>`:c`<a class="btn outline sm" href=${t.url(n)||"#"} download @click=${h=>this._exportData(n,h)}>${kt("download")}${p}</a>`}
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
            <button class="btn primary sm" ?disabled=${s||this._dataBusy==="backup"||e&&e.available===!1} @click=${()=>this._createBackup()}>${kt("archive")}${this._dataBusy==="backup"?"Criando\u2026":"Criar backup"}</button>
            ${i?c`<button class="btn outline sm" @click=${()=>this._openBackups()}>${kt("archive-restore")}Ver backups</button>`:u}
          </div>
          ${e&&e.available===!1?c`<p class="data-note">O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o ResolvIA em Configurações › Aplicativos do Home Assistant.</p>`:u}
          ${e&&e.sem_espaco&&this._app("backup_auto",!0)!==!1?c`<p class="data-note">O backup sozinho está parado: há menos de 2 GB livres no Home Assistant. Libere espaço.</p>`:u}
          <div class="row switch-row">
            <div class="grow"><div class="label">${kt("calendar-clock","lbl-ic")}Criar backup sozinho</div><div class="hint" style="white-space:normal">Um por semana. Ficam os 10 últimos.</div></div>
            <label class="switch"><input type="checkbox" switch role="switch" .checked=${this._app("backup_auto",!0)!==!1} @change=${n=>this._saveAppPrefs({backup_auto:n.target.checked?null:!1})} aria-label="Criar backup sozinho" /><span class="track"></span></label>
          </div>
        </div>
        <div class="panel" id="apagados">
          ${this._secHead("rotate-ccw","Apagados","Os itens apagados ficam aqui por 30 dias.")}
          <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openApagados()}>${kt("rotate-ccw")}Ver apagados</button></div>
        </div>
        ${i?c`<div class="panel">
                ${this._secHead("upload","Importar","Um .zip ou .json exportado pelo ResolvIA, sem duplicar.")}
                <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._pickDataImport()}>${kt("upload")}Escolher arquivo</button></div>
              </div>
              <div class="panel">
                ${this._secHead("archive-restore","Vers\xF5es anteriores","O app guarda uma c\xF3pia sozinho enquanto voc\xEA usa e antes de importar, restaurar ou come\xE7ar do zero.")}
                <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openVersions()}>${kt("archive-restore")}Ver versões</button></div>
              </div>`:u}
        <div class="panel">
          ${this._secHead("database","Onde ficam os dados","Os backups do Home Assistant guardam os itens e os ajustes.")}
        </div>
        ${i?c`<div class="panel" id="zerar">
                ${this._secHead("trash","Come\xE7ar do zero","Apaga os itens das listas ligadas aqui, as repeti\xE7\xF5es, os pontos, os c\xF4modos, os equipamentos, quem faz, os passos e o hist\xF3rico dos Gr\xE1ficos. As configura\xE7\xF5es ficam. Antes, o app guarda uma c\xF3pia em Vers\xF5es anteriores.")}
                <div class="btn-row sec-actions"><button class="btn danger sm" @click=${()=>this._confirmErase()}>${kt("trash")}Apagar tudo</button></div>
              </div>
              <input id="rv-data-import" class="sr" type="file" accept=".zip,.json,application/zip,application/json" tabindex="-1" aria-hidden="true" @change=${n=>this._onDataImport(n)} />`:u}
      </div>`}};var jt=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X["list-checks"])}</svg>`,wo=()=>c`<div class="panel"><div class="empty"><p>Todos os cartões estão escondidos. Mostre algum em Ordem dos cartões.</p></div></div>`,Od=864e5,_o="Faltam 2 para zerar a lista",mn=5,Td=2;function fn(o){return o<14?W(o,"dia","dias"):o<60?W(Math.floor(o/7),"semana","semanas"):o<730?W(Math.floor(o/30),"m\xEAs","meses"):W(Math.floor(o/365),"ano","anos")}var Se=[{id:"late",title:"Atrasados",icon:"triangle-alert",test:o=>o.overdue},{id:"today",title:"Hoje",icon:"calendar",test:o=>o.diff===0},{id:"tomorrow",title:"Amanh\xE3",icon:"sunrise",test:o=>o.diff===1},{id:"week",title:"Pr\xF3ximos 7 dias",icon:"calendar-days",test:o=>o.diff>1&&o.diff<7},{id:"later",title:"Mais adiante",icon:"hourglass",test:()=>!0}],Ae=["late","today","start","tomorrow","week","later","coming"];function Pd(o){let t=(Array.isArray(o)?o:[]).filter((e,a,s)=>Ae.includes(e)&&s.indexOf(e)===a);for(let e of Ae){if(t.includes(e))continue;let a=Ae.slice(0,Ae.indexOf(e)).reverse().find(s=>t.includes(s));t.splice(a?t.indexOf(a)+1:0,0,e)}return t}var gn={late:["triangle-alert","Atrasados"],today:["calendar","Hoje"],start:["flag","Comece por aqui"],tomorrow:["sunrise","Amanh\xE3"],week:["calendar-days","Pr\xF3ximos 7 dias"],later:["hourglass","Mais adiante"],coming:["repeat","Voltam sozinhas"]},vn=o=>class extends o{async _loadSuggest(){if(this._suggestAt=Date.now(),!(!this.hass||!this.hass.resolvia)){try{let t=await this.hass.callWS({type:"resolvia/suggest/get"});this._ages=t.ages||{},this._aiAsking||(this._aiPick=t.ai||null),this._aiBusy=!!t.busy||!!this._aiAsking,clearTimeout(this._aiPoll),t.busy&&!this._aiAsking&&(this._aiPoll=setTimeout(()=>this._loadSuggest(),3e3))}catch{this._ages=this._ages||{}}this.requestUpdate()}}_ageOf(t,e,a=new Date){if(this._sinceDate(t,e))return Math.max(0,-Xa(Ot(e.due).date,a));let s=this._ages&&this._ages[t.id]&&e.uid?this._ages[t.id][e.uid]:null;return s?Math.max(0,Math.floor((a.getTime()-s)/Od)):null}_sinceDate(t,e){return!t.canDue&&!!e.due&&!!Ot(e.due)}_suggestLists(){return this._visible().filter(t=>!t.unavailable&&t.items&&Y(t.features,U.UPDATE))}_suggestions(t=new Set){let e=new Date,a=[],s=0,i=0;for(let d of this._suggestLists()){let p=d.items.filter(h=>h.status!=="completed");p.length&&(s+=p.length,i++,p.forEach((h,m)=>{if(t.has(h))return;let f=[],b=0,y=this._ageOf(d,h,e);y!=null&&y>=3&&(b+=Math.min(y,60)/3,f.push(this._sinceDate(d,h)?`Assim h\xE1 ${fn(y)}`:`Na lista h\xE1 ${fn(y)}`)),p.length===1?(b+=8,f.push("\xC9 o \xFAltimo da lista")):p.length===2&&(b+=4,f.push(_o));let _=this._pointsOf(d.id,h.summary,h.uid);_&&(b+=3+Math.min(_,50)/10),this._ruleFor(d.id,h)&&(b+=4,f.push("Voltou para fazer"));let g=!d.noDue&&d.canDue&&h.due?Ct(h.due,e):null;if(g&&g.diff<=0){b+=g.diff<0?6:5;let w=this._mirrored(d.id,h.uid);f.push(w?`${w.tipo==="rotina"?"Rotina":"Manuten\xE7\xE3o"} do CronologIA ${g.diff<0?"atrasada":"para hoje"}`:g.diff<0?"A data j\xE1 passou":"Tem data para hoje")}m===0&&(b+=1.5),a.push({l:d,i:h,idx:m,score:b,why:f,resto:_?"Vale pontos":m===0?"Primeiro da lista":`${m+1}\xBA da lista`})}))}a.sort((d,p)=>p.score-d.score||d.idx-p.idx);let r=[],n=new Map;for(let d of a){if(d.score<=0)continue;let p=n.get(d.l.id)||0;if(!(p>=Td)&&(n.set(d.l.id,p+1),r.push(d),r.length>=mn))break}for(let d of a){if(r.length>=mn)break;r.includes(d)||r.push(d)}let l=r.find(d=>d.why.includes(_o));return{top:r.map(({resto:d,...p})=>({...p,why:p.why.filter(h=>h!==_o||p.i===l.i).join(" \xB7 ")||d})),pending:s,lists:i}}async _askAi(){if(this._aiBusy)return;let t=new Date,e=[];for(let a of this._suggestLists())for(let s of a.items){if(s.status==="completed"||!s.uid)continue;let i=this._ruleFor(a.id,s);e.push({key:`${a.id}|${s.uid}`,lista:a.name,texto:s.summary||"",dias:this._ageOf(a,s,t),pontos:this._pointsOf(a.id,s.summary,s.uid)||0,repete:i?Tr(i):0,comodo:this._roomIdsOf(a.id,s.summary).map(r=>this._roomName(r)).filter(Boolean).join(", "),equipamento:this._equipIdsOf(a.id,s.summary).map(r=>(this._equipOf(r)||{}).nome).filter(Boolean).join(", "),externo:(r=>r===!0?"sim":r||"")(this._externalOf(a.id,s.summary)),prazo:!a.noDue&&a.canDue&&s.due&&Ot(s.due)?Xa(Ot(s.due).date,t):null})}if(e.length){this._aiBusy=!0,this._aiAsking=!0,this._aiErr=null,this.requestUpdate();try{this._aiPick=await this.hass.callWS({type:"resolvia/ai/suggest",items:e.slice(0,150)}),this._haptic("light")}catch(a){this._aiErr=wt(a,"N\xE3o consegui falar com a IA. Tente de novo.")}this._aiAsking=!1,this._aiBusy=!1,this.requestUpdate()}}async _clearAi(){this._aiPick=null,this._aiErr=null,this.requestUpdate();try{await this.hass.callWS({type:"resolvia/ai/suggest/clear"})}catch{}}_aiRows(){let t=this._aiPick,e=[];for(let a of t&&t.picks||[]){let s=a.key.indexOf("|"),i=this._list(a.key.slice(0,s)),r=i&&i.items&&i.items.find(n=>n.uid===a.key.slice(s+1));i&&r&&!i.hidden&&(r.status!=="completed"||this._recent.has(r.uid))&&e.push({l:i,i:r,why:a.motivo||"Escolhido pela IA",ai:!0})}return e}_startRows(t){let e=this._aiOn()&&this.hass.resolvia&&this._aiPick?this._aiRows():[];return{byAi:e.length>0,rows:e.length?e:t.top}}_agoraAtencao(){let t=this._nowHidden(),e=this._visible(),a=this._dueOn(),s=this._filaParados()+(a?e.reduce((r,n)=>r+(t.has("late")?0:n.late||0)+(t.has("today")?0:n.today||0),0):0);if(s||t.has("start"))return s;let i=this._suggestions(new Set(a?this._dueRows(e).map(r=>r.i):[]));return this._startRows(i).rows.filter(r=>r.i.status!=="completed").length}_renderStart(t){let e=this._aiOn()&&!!this.hass.resolvia,a=e?this._aiInfo():null,s=e?this._aiPick:null,{byAi:i,rows:r}=this._startRows(t);if(!r.length&&!e)return u;let n=!!this._aiBusy;return c`<div class="panel items start ${i?"by-ai":""}">
        <div class="mais-head"><span class="mais-ic" aria-hidden="true">${jt(i?"sparkles":"flag")}</span><h2>Comece por aqui</h2><small class="mh-count">${r.length}</small></div>
        ${i?c`<p class="start-by">${jt("sparkles")}<span>Escolhidos pela IA.</span></p>`:u}
        ${Ut(r,l=>l.l.id+(l.i.uid||l.i.summary),l=>this._renderItem(l.l,l.i,{showList:!0,why:l.why,whyIcon:l.ai?"sparkles":null}))}
        ${s&&!i?c`<p class="ai-note">Tudo o que a IA sugeriu foi concluído.</p>`:u}
        ${e&&!a.ready&&a.reason?c`<p class="ai-note">${a.reason}</p>`:u}
        ${this._aiErr?c`<p class="ai-note err">${this._aiErr}</p>`:u}
        ${e?c`<div class="ai-actions start-acts">
              <button class="btn ${i?"outline":"primary"} sm ai-ask" ?disabled=${n||!a.ready} @click=${()=>this._askAi()}>
                ${jt(n?"loader-circle":"sparkles",n?"ai-spin":"")}${n?"Pensando\u2026":i?"Sugerir de novo":"Sugerir com IA"}
              </button>
              ${s&&!n?c`<button class="btn outline sm" @click=${()=>this._clearAi()}>${jt("rotate-ccw")}Voltar ao automático</button>`:u}
            </div>`:u}
      </div>`}_nowKey(){let t=this.hass&&this.hass.user;return t&&(t.id||t.name)||""}_nowOrder(){return Pd((this._app("now_order",null)||{})[this._nowKey()])}_saveNowOrder(t){let e={...this._app("now_order",null)||{}};t&&t.join()!==Ae.join()?e[this._nowKey()]=t:delete e[this._nowKey()],this._saveAppPrefs({now_order:Object.keys(e).length?e:null})}_nowHidden(){let t=(this._app("now_hidden",null)||{})[this._nowKey()];return new Set(Array.isArray(t)?t.filter(e=>Ae.includes(e)):[])}_showNowCard(t,e){let a=[...this._nowHidden()].filter(i=>i!==t);e||a.push(t);let s={...this._app("now_hidden",null)||{}};a.length?s[this._nowKey()]=a:delete s[this._nowKey()],this._saveAppPrefs({now_hidden:Object.keys(s).length?s:null})}_moveNowCard(t,e){let a=this._nowOrder(),s=a.indexOf(t),i=typeof e=="number"?s+e:a.indexOf(e);s<0||i<0||i>=a.length||([a[s],a[i]]=[a[i],a[s]],this._saveNowOrder(a))}_dropNowCard(t,e){let a=this._nowOrder(),s=a.indexOf(t),i=a.indexOf(e);s<0||i<0||s===i||(a.splice(s,1),a.splice(i,0,t),this._saveNowOrder(a))}_cardDragStart(t,e=(a,s)=>this._dropNowCard(a,s)){if(t.button>0)return;t.preventDefault();let a=t.currentTarget,s=a.closest(".nc-row"),i=[...s.parentElement.querySelectorAll(":scope > .nc-row")],r=i.indexOf(s);if(r<0||i.length<2)return;let n=s.closest(".sheet"),[l,d]=[".sheet-head",".sheet-actions"].map(q=>n.querySelector(`:scope > ${q}`)),p=n.scrollTop,h=n.scrollHeight-n.clientHeight,m=i.map(q=>q.getBoundingClientRect()),f=m.map(q=>q.top+q.height/2),b={y:t.clientY,lastY:t.clientY,target:r,raf:0};try{a.setPointerCapture(t.pointerId)}catch{}s.classList.add("dragging"),i.forEach((q,$)=>$!==r&&q.classList.add("shifting"));let y=()=>{let q=b.lastY-b.y+(n.scrollTop-p);s.style.transform=`translateY(${q}px)`;let $=0;for(let O=0;O<i.length;O++)O!==r&&f[O]<f[r]+q&&$++;b.target=$,i.forEach((O,M)=>{if(M===r)return;let V=r<$&&M>r&&M<=$?-1:$<r&&M>=$&&M<r?1:0;O.style.transform=V?`translateY(${V*m[r].height}px)`:""})},_=()=>{let q=n.getBoundingClientRect(),$=48,O=Math.max(q.top,l.getBoundingClientRect().bottom)+$,M=Math.min(q.bottom,d.getBoundingClientRect().top)-$,V=b.lastY<Math.min(b.y,O)?b.lastY-O:b.lastY>Math.max(b.y,M)?b.lastY-M:0,P=Math.max(0,Math.min(h,n.scrollTop+Math.sign(V)*Math.min(10,Math.ceil(Math.abs(V)/6))));V&&P!==n.scrollTop&&(n.scrollTop=P,y()),b.raf=requestAnimationFrame(_)};b.raf=requestAnimationFrame(_);let g=q=>{b.lastY=q.clientY,y()},w=()=>{cancelAnimationFrame(b.raf),a.removeEventListener("pointermove",g),a.removeEventListener("pointerup",w),a.removeEventListener("pointercancel",w),i.forEach(q=>{q.style.transform="",q.classList.remove("dragging","shifting")}),b.target!==r&&e(s.dataset.card,i[b.target].dataset.card)};a.addEventListener("pointermove",g),a.addEventListener("pointerup",w),a.addEventListener("pointercancel",w)}_renderOrderSheet({note:t,rows:e,drop:a,reset:s=null,show:i=null}){return c`
        <div class="sheet-head">
          <h3 class="display">${jt("grip-vertical","sh-ic")}Ordem dos cartões</h3>
          <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${jt("x")}</button>
        </div>
        <p class="sheet-note top">${t}</p>
        <ol class="now-cards">
          ${e.map(r=>c`<li class="row nc-row ${r.sub||r.off?"off":""}" data-card=${r.id}>
              <span class="mais-ic ${r.late?"late":""}" aria-hidden="true">${jt(r.ic)}</span>
              <div class="grow"><div class="label">${r.name}</div>${r.sub?c`<div class="hint">${r.sub}</div>`:u}</div>
              ${e.length>1?c`<button class="grip" tabindex="-1" aria-label="Arrastar ${r.name}" title="Arrastar para mudar a ordem" @pointerdown=${n=>this._cardDragStart(n,a)} @click=${n=>n.preventDefault()}>${jt("grip-vertical")}</button>`:u}
              ${i?c`<label class="switch"><input type="checkbox" switch role="switch" .checked=${!r.off} @change=${n=>i(r.id,n.target.checked)} aria-label="Mostrar ${r.name}" /><span class="track"></span></label>`:u}
            </li>`)}
        </ol>
        ${""}
        <div class="sheet-actions"><button class="btn outline now-reset" ?disabled=${!s} @click=${()=>s&&s()}>${jt("rotate-ccw")}Voltar à ordem de sempre</button></div>
      `}_renderCardsSheet(){let t=this._nowOrder(),e=this._nowShown||{},a=!this._dueOn(),s=n=>a&&(n==="coming"||Se.some(l=>l.id===n))||n==="coming"&&this._repeatOn&&!this._repeatOn(),i=t.join()!==Ae.join(),r=this._nowHidden();return this._renderOrderSheet({note:"A ordem do Agora e quais cart\xF5es aparecem, s\xF3 para voc\xEA.",rows:t.filter(n=>!s(n)).map(n=>({id:n,ic:gn[n][0],name:gn[n][1],sub:r.has(n)||e[n]?"":"Sem nada agora",late:n==="late",off:r.has(n)})),drop:(n,l)=>this._dropNowCard(n,l),reset:i?()=>this._saveNowOrder(null):null,show:(n,l)=>this._showNowCard(n,l)})}_renderHomeFacts(t){let e=this._dueOn()?this._dueRows(t):[],a=e.filter(h=>h.d.overdue),s=e.filter(h=>!h.d.overdue&&h.d.diff===0),i=e.find(h=>!h.d.overdue&&h.d.diff>0),r=[...t].filter(h=>h.pending>0).sort((h,m)=>m.pending-h.pending)[0],n=t.reduce((h,m)=>h+m.done,0),l=[],d=(h,m,f,b,y,_)=>l.push({ic:h,tone:m,label:f,value:b,right:y,go:_}),p=this._nowHidden();return this._dueOn()&&(d("circle-alert",a.length?"late":"","Atrasados",a.length?a[0].i.summary:"Nada atrasado",a.length?String(a.length):"",a.length&&!p.has("late")?()=>this._toCard("late"):null),d("clock",s.length?"today":"","Para hoje",s.length?s[0].i.summary:"Nada para hoje",s.length?String(s.length):"",s.length&&!p.has("today")?()=>this._toCard("today"):null),d("calendar-clock","","Pr\xF3ximo prazo",i?i.i.summary:"Sem prazos marcados",i?i.d.text:"",i?()=>this._go(`/lista/${i.l.id}`):null)),d("list-checks","","Mais cheia",r?r.name:"Nada pendente",r?W(r.pending,"pendente","pendentes"):"",r?()=>this._go(`/lista/${r.id}`):null),this._dueOn()||d("circle-check","","Conclu\xEDdos",W(n,"item","itens"),"",null),c`<section class="panel home-resumo" id="home-resumo">
        <div class="mais-head"><span class="mais-ic" aria-hidden="true">${jt("chart-pie")}</span><h2>Resumo</h2></div>
        <dl class="facts">
        ${l.map(h=>c`<div class="fact-row ${h.go?"go":""}" role=${h.go?"link":"group"} tabindex=${h.go?"0":"-1"} @click=${h.go||(()=>{})} @keydown=${m=>h.go&&m.key==="Enter"&&h.go()}>
            <dt><span class="sec-ic ${h.tone}" aria-hidden="true">${jt(h.ic)}</span>${h.label}</dt>
            <dd>${h.value}</dd>
            <dd class="fv ${h.tone}">${h.right}</dd>
          </div>`)}
      </dl>
      </section>`}_toCard(t){let e=this.renderRoot&&this.renderRoot.querySelector(`.now-cards > .due-group[data-card="${t}"]`);if(!e)return;let a=e.querySelector(":scope > .mais-head");a&&e.classList.contains("fechada")&&this._toggleFold(a),window.semPular?.solta(),e.scrollIntoView({block:"start",behavior:"smooth"})}_semLista(t=""){if(this._visible().length)return null;let e=(a,s,i,r=u)=>c`<div class="panel sem-lista">
        <div class="empty"><div class="em-icon">${jt(a)}</div><h3>${s}</h3>${i?c`<p>${i}</p>`:u}</div>${r}
      </div>`;return this._L.length?e("eye-off","Nenhuma lista ativa","Ligue as que voc\xEA usa em Mais \u203A Listas.",c`<div class="btn-row sec-actions"><button class="btn outline" @click=${()=>this._go("/listas")}>${jt("list-checks")}Listas</button></div>`):this.hass.connected===!1||this.hass.ha===!1?u:t?e(t,"Nenhuma lista ainda","Os n\xFAmeros aparecem com a primeira lista.",this._renderNewList()):e("list-plus","Crie a primeira lista",this._canNewList()?"":"Quem administra o Home Assistant pode criar.",this._renderNewList())}_comecar(){if(this._L.length&&!this._nuncaTeve()||this.hass.connected===!1||this.hass.ha===!1||this._dadosNaoAbriu())return null;let t=a=>["list-plus","Nova lista",()=>this._newList(),a],e=this._administra()?[["upload","Importar backup",()=>this._go("/config/dados")]]:[];return this._L.length?Us("Escreva a primeira tarefa da casa.",[["plus","Nova tarefa",()=>this._openAdd(null),"nova"],...this._canNewList()?[t()]:[],...e]):this._canNewList()?Us("Crie a primeira lista da casa.",[t("nova"),...e]):null}_nuncaTeve(){let t=this._visible();if(!t.length||!t.every(a=>a.items&&!a.items.length))return!1;this._histLoad();let e=this._hist;return!!e&&!(e.feitas||[]).length&&!Object.values(e.dias||{}).some(a=>Object.values(a.l||{}).some(s=>s.p||s.c||s.f))}_renderSuggest(){let t=this._comecar()||this._semLista();if(t)return c`<section class="page">${this._renderPageHead("Agora",null)}${t}</section>`;let e=this._dueSections(),a=this._suggestions(new Set(e.rows.map(h=>h.i))),s=a.pending||e.comingN,r={...e.cards||{},start:a.pending?this._renderStart(a):u,coming:e.coming||u};this._nowShown=Object.fromEntries(Ae.map(h=>[h,!!r[h]&&r[h]!==u]));let n=this._nowHidden(),l=this._nowOrder().filter(h=>!n.has(h)).map(h=>r[h]||u),d=l.every(h=>h===u)&&[...n].some(h=>this._nowShown[h]),p=this._renderFila();return c`
        <section class="page">
          ${this._renderPageHead("Agora",null,!1,!1)}
          ${""}
          ${""}
          ${""}
          <div class="home-top">${this._renderHero()}${s||p!==u?c`<div class="busca-linha agora-linha">${this._renderHomeSearch()}${this._dobrarTudo(".home-resumo > .mais-head, .fila > .mais-head, .now-cards .panel > .mais-head",!1,1)}</div>`:this._renderHomeSearch()}${this._renderHomeFacts(this._visible())}</div>
          ${p}
          ${s?c`${""}${d?wo():c`<div class="now-cards">${l}</div>`}
                <button class="add-line now-order" @click=${()=>this._openSheet("cards")}>${jt("sliders-horizontal")}Ordem dos cartões</button>`:u}
        </section>
      `}};var Mt={quick:!1,editing:null,menu:!1,fonte:""},cs=()=>Object.assign(Mt,{quick:!1,editing:null,menu:!1}),_n=()=>!!(Mt.quick||Mt.editing||Mt.menu),bn=()=>typeof matchMedia=="function"&&matchMedia("(hover: none) and (pointer: coarse)").matches,Ie=6;function wn(o){let t=Array.from(o&&o.clipboardData&&o.clipboardData.files||[]).filter(e=>/^image\//.test(e.type)||e.type==="application/pdf");return t.length?(o.preventDefault(),Mt.fonte||(Mt.fonte="arquivo"),t):null}async function ds(o,t=[]){let e=t.slice(),a=i=>new Promise((r,n)=>{let l=new FileReader;l.onload=()=>r(String(l.result).split(",")[1]||""),l.onerror=()=>n(l.error),l.readAsDataURL(i)}),s=[];for(let i of Array.from(o||[])){let r=i.type==="application/pdf"||/\.pdf$/i.test(i.name||"");if(!r&&i.type&&!/^image\//.test(i.type)){s.push("Escolha uma foto ou um PDF.");continue}if(e.length>=Ie){s.push(`At\xE9 ${Ie} arquivos por mensagem.`);break}if(r){if(i.size>15*1024*1024){s.push("Arquivo grande demais (at\xE9 15 MB).");continue}e.push({nome:i.name||"arquivo.pdf",pdf:!0,mime:"application/pdf",data:await a(i),url:""});continue}try{let n=await createImageBitmap(i,{imageOrientation:"from-image"}),l=Math.min(1,1600/Math.max(n.width,n.height)),d=document.createElement("canvas");d.width=Math.max(1,Math.round(n.width*l)),d.height=Math.max(1,Math.round(n.height*l));let p=d.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,d.width,d.height),p.drawImage(n,0,0,d.width,d.height),n.close&&n.close();let h=await new Promise(m=>d.toBlob(m,"image/jpeg",.86));e.push({nome:i.name||`Foto ${e.length+1}.jpg`,pdf:!1,mime:"image/jpeg",data:await a(h),url:URL.createObjectURL(h)})}catch{s.push("N\xE3o consegui abrir essa foto. Use JPG ou PNG.")}}return{files:e,error:s[0]||""}}function Dd(o,t=[]){try{let e=JSON.parse(localStorage.getItem(`${o}-perguntas`)||"null");if(Array.isArray(e))return e.filter(a=>typeof a=="string"&&a.trim())}catch{}return t}function xn(o,t){try{t==null?localStorage.removeItem(`${o}-perguntas`):localStorage.setItem(`${o}-perguntas`,JSON.stringify(t))}catch{}}function yn(o){try{let t=JSON.parse(localStorage.getItem(`${o}-perguntas-fechadas`)||"[]");return new Set(Array.isArray(t)?t:[])}catch{return new Set}}function Id(o,t){let e=yn(o);e.has(t)?e.delete(t):e.add(t);try{localStorage.setItem(`${o}-perguntas-fechadas`,JSON.stringify([...e]))}catch{}}function $n({lit:o,icon:t,app:e="",messages:a=[],draft:s="",busy:i=!1,error:r="",voice:n=null,examples:l=[],models:d=[],files:p=[],onDraft:h,onSend:m,onMic:f,onMicCancel:b,onAction:y,onAll:_,onClear:g,onClose:w,onAttach:q=null,onFileRemove:$=()=>{},onRedraw:O=()=>{}}){let{html:M,nothing:V}=o,P=()=>{let L=(s||"").trim();(L||p.length)&&!i&&m(L)},T=e?Dd(e,l):l,A=L=>(Object.assign(Mt,L),O()),F=L=>{A({quick:!1}),m(L)},j=()=>{let L=Mt.editing;if(L){let N=H=>{let et=(L.draft||"").trim(),lt=H&&H.closest(".chat-ed-new")&&H.closest(".chat-ed-new").querySelector("input");lt&&(lt.value=""),et&&A({editing:{list:[...L.list,et],draft:""}})},J=yn(e),pt=(H,et,lt,$t="")=>M`<button type="button" class="chat-ed-h chat-ed-dobra ${$t}" data-dobra=${H} aria-expanded=${J.has(H)?"false":"true"} @click=${()=>(Id(e,H),A({}))}>${t(et)}<span>${lt}</span><span class="chat-ed-seta">${t("chevron-down")}</span></button>`;return M`<div class="chat-ed">
        ${pt("prontas","pencil",`Perguntas prontas (${L.list.length})`)}
        ${J.has("prontas")?V:M`${L.list.map((H,et)=>M`<div class="chat-ed-row">
            <textarea class="chat-ed-txt" rows=${Math.min(4,Math.max(1,Math.ceil(H.length/32)))} maxlength="120" data-size="off" enterkeyhint="done" aria-label=${`Mudar \u201C${H}\u201D`} .value=${H}
              @input=${lt=>L.list[et]=lt.target.value} @keydown=${lt=>{lt.key==="Enter"&&!lt.isComposing&&lt.keyCode!==229&&(lt.preventDefault(),lt.target.blur())}}></textarea>
            <button type="button" class="icon-btn" aria-label=${`Tirar \u201C${H}\u201D`} @click=${()=>A({editing:{...L,list:L.list.filter((lt,$t)=>$t!==et)}})}>${t("x")}</button></div>`)}
        <div class="chat-ed-new">
          <input type="text" maxlength="120" .value=${L.draft||""} placeholder="Nova pergunta" aria-label="Nova pergunta" enterkeyhint="done"
            @input=${H=>L.draft=H.target.value} @keydown=${H=>{H.key==="Enter"&&!H.isComposing&&H.keyCode!==229&&(H.preventDefault(),N(H.target))}} />
          <button type="button" class="btn nova sm" @click=${H=>N(H.currentTarget)}>${t("plus")}Adicionar</button>
        </div>`}
        ${(H=>H.length?M`${pt("mais","sparkles",`Mais perguntas (${H.length})`,"chat-ed-mais")}
          ${J.has("mais")?V:H.map(et=>M`<button type="button" class="chat-ed-row chat-ed-modelo" aria-label=${`P\xF4r \u201C${et}\u201D`} @click=${()=>A({editing:{...L,list:[...L.list,et]}})}><span>${et}</span><span class="chat-ed-mais-ic">${t("plus")}</span></button>`)}`:V)(d.filter((H,et)=>d.indexOf(H)===et&&!L.list.includes(H)))}
        <div class="chat-ed-acts">
          <button type="button" class="btn outline sm" @click=${()=>(xn(e,null),A({editing:{list:l.slice(),draft:""}}))}>${t("rotate-ccw")}Padrão</button>
          <button type="button" class="btn primary sm" @click=${()=>{let H=L.list.map(et=>String(et||"").trim()).filter(Boolean).concat((L.draft||"").trim()?[(L.draft||"").trim()]:[]);xn(e,H.join(`
`)===l.join(`
`)?null:H),A({editing:null})}}>${t("check")}Pronto</button>
        </div>
      </div>`}return M`<div class="chat-ex">${T.map(N=>M`<button type="button" class="pick" @click=${()=>F(N)}>${t("sparkles")}<span>${N}</span></button>`)}</div>
      ${e?M`<button type="button" class="text-btn chat-ed-open" @click=${()=>A({editing:{list:T.slice(),draft:""}})}>${t("pencil")}Editar perguntas</button>`:V}`},Q=(L,N,J,pt)=>M`<div class="chat-act ${J.state||"todo"}">
    <span class="chat-act-ic">${t(J.state==="done"?"check":J.state==="failed"?"circle-alert":J.icon||"sparkles")}</span>
    <span class="chat-act-tx">${J.label}${J.note?M`<small>${J.note}</small>`:V}</span>
    ${J.state==="done"?M`<span class="chat-act-ok">Feito</span>`:J.state==="doing"?M`<span class="chat-act-ok">…</span>`:M`<button type="button" class="btn primary sm" @click=${()=>y(N,pt)}>${t(J.state==="failed"?"rotate-ccw":"check")}${J.state==="failed"?"Tentar de novo":"Fazer"}</button>`}
  </div>`,D=(L,N)=>{let J=(L.actions||[]).filter(H=>H.state!=="done"&&H.state!=="doing").length,pt=L.role==="user"&&Array.isArray(L.anexos)?L.anexos:[];return M`<div class="chat-msg ${L.role==="user"?"me":"ia"}">
      ${L.text||pt.length?M`<div class="chat-bubble">${pt.map(H=>M`<span class="chat-arq">${t("paperclip")}${H}</span>`)}${L.text||""}</div>`:V}
      ${(L.actions||[]).length?M`<div class="chat-acts">
            ${L.actions.map((H,et)=>Q(L,N,H,et))}
            ${J>1?M`<button type="button" class="btn outline sm chat-all" @click=${()=>_(N)}>${t("check")}Fazer todas (${J})</button>`:V}
          </div>`:V}
    </div>`},S=n&&n.on,G=!!q&&!S,ct=G&&Mt.menu,ht=L=>(A({menu:!1,fonte:L}),q(L)),ut=!!(n&&n.ready)&&(S||!(s||"").trim()&&!p.length),ot=!!(n&&n.ready)&&!S&&p.length>0&&!(s||"").trim();return M`<div class="chat">
    <div class="chat-head">
      <h3 class="chat-title">${t("message-circle")}Conversa</h3>
      ${a.length?M`<button type="button" class="text-btn chat-nova" aria-label="Nova conversa" @click=${()=>g()}>${t("plus")}<span>Nova conversa</span></button>`:V}
      <button type="button" class="icon-btn" tabindex="-1" aria-label="Fechar" @click=${()=>w()}>${t("x")}</button>
    </div>
    <div class="chat-log">
      ${a.length?a.map(D):T.length||e?M`<div class="chat-empty">${j()}</div>`:V}
      ${i?M`<div class="chat-msg ia"><div class="chat-bubble typing"><i></i><i></i><i></i></div></div>`:V}
      ${r?M`<div class="chat-error">${t("circle-alert")}<span>${r}</span></div>`:V}
    </div>
    ${a.length&&(Mt.quick||Mt.editing)?M`<div class="chat-quick">${j()}</div>`:V}
    ${ct?M`<div class="chat-menu" role="menu">
          <button type="button" class="chat-op" role="menuitem" @click=${()=>ht("camera")}>${t("camera")}Tirar foto</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>ht("fotos")}>${t("images")}Escolher fotos</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>ht("arquivo")}>${t("file-text")}Escolher arquivo</button>
        </div>`:V}
    ${p.length?M`<div class="chat-files">${p.map((L,N)=>M`<div class="chat-file">${L.pdf?M`<span class="chat-pdf">${t("file-text")}</span>`:M`<img src=${L.url} alt="" width="36" height="36" decoding="async" />`}<span class="chat-file-n">${L.nome}</span><button type="button" class="icon-btn" aria-label=${`Tirar ${L.nome}`} @click=${()=>$(N)}>${t("x")}</button></div>`)}${G&&p.length<Ie?M`<button type="button" class="chat-mais" @click=${()=>q(Mt.fonte||"fotos")}>${t("plus")}<span>Adicionar mais</span></button>`:V}</div>`:V}
    <form class="chat-input" @submit=${L=>(L.preventDefault(),P())}>
      ${G?M`<button type="button" class="icon-btn chat-clip ${ct?"on":""}" aria-label="Anexar" title="Anexar" aria-expanded=${ct?"true":"false"} ?disabled=${i} @click=${()=>A({menu:!Mt.menu,quick:!1,editing:null})}>${t("paperclip")}<span class="cb-n">Anexar</span></button>`:V}
      ${S&&b?M`<button type="button" class="icon-btn chat-cancel" aria-label="Cancelar: não enviar o que falei" title="Cancelar" @click=${()=>b()}>${t("x")}<span class="cb-n">Cancelar</span></button>`:V}
      <textarea rows="1" data-size="off" .value=${s} placeholder=${S?"Ouvindo\u2026":"Pergunte o que quiser"} aria-label="Mensagem para a IA" ?disabled=${S}
        enterkeyhint=${bn()?"enter":"send"}
        @input=${L=>h(L.target.value)}
        @keydown=${L=>{L.key==="Enter"&&!L.shiftKey&&!L.isComposing&&L.keyCode!==229&&!bn()&&(L.preventDefault(),P())}}></textarea>
      ${a.length&&(T.length||e)&&!S&&!p.length?M`<button type="button" class="icon-btn chat-qbtn ${Mt.quick||Mt.editing?"on":""}" aria-label="Perguntas prontas" aria-expanded=${Mt.quick||Mt.editing?"true":"false"} title="Perguntas prontas" @click=${()=>A({quick:!(Mt.quick||Mt.editing),editing:null,menu:!1})}>${t("sparkles")}<span class="cb-n">Perguntas prontas</span></button>`:V}
      ${ot?M`<button type="button" class="icon-btn chat-mic chat-falar2" aria-label="Falar: junto com os arquivos" title="Falar" ?disabled=${i||n.starting} @click=${()=>f()}>${t("mic")}<span class="cb-n">Falar</span></button>`:V}
      ${ut?M`<button type="button" class="icon-btn chat-mic ${S?"on":""}" aria-label=${S?"Pronto: enviar o que falei":"Falar"} ?disabled=${i||n.starting} @click=${()=>f()}>${t(S?"check":"mic")}<span class="cb-n">${S?"Pronto":"Falar"}</span></button>`:M`<button type="submit" class="icon-btn chat-send" aria-label="Enviar" ?disabled=${i||S||!((s||"").trim()||p.length)}>${t("send")}<span class="cb-n">Enviar</span></button>`}
    </form>
  </div>`}var kn=`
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
`;var We=class{constructor(t){this.onLevel=t,this.chunks=[],this.length=0,this.rate=16e3}async start(){let t=navigator.mediaDevices;if(!t||!t.getUserMedia)throw Object.assign(new Error("no_api"),{name:"NoApi"});this.stream=await t.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});let e=window.AudioContext||window.webkitAudioContext;try{this.ctx=new e({sampleRate:16e3})}catch{this.ctx=new e}this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{}),this.rate=this.ctx.sampleRate,this.src=this.ctx.createMediaStreamSource(this.stream),this.node=this.ctx.createScriptProcessor(4096,1,1),this.node.onaudioprocess=a=>{let s=a.inputBuffer.getChannelData(0);this.chunks.push(new Float32Array(s)),this.length+=s.length;let i=0;for(let r=0;r<s.length;r+=4)i+=s[r]*s[r];this.onLevel&&this.onLevel(Math.min(1,Math.sqrt(i/(s.length/4))*5))},this.src.connect(this.node),this.node.connect(this.ctx.destination)}seconds(){return this.length/this.rate}stop(){this._close();let t=new Float32Array(this.length),e=0;for(let r of this.chunks)t.set(r,e),e+=r.length;this.chunks=[];let a=this.rate/16e3,s=Math.floor(t.length/a),i=new Int16Array(s);for(let r=0;r<s;r++){let n=Math.floor(r*a),l=Math.max(n+1,Math.min(t.length,Math.floor((r+1)*a))),d=0;for(let h=n;h<l;h++)d+=t[h];let p=Math.max(-1,Math.min(1,d/(l-n)));i[r]=p<0?p*32768:p*32767}return i}cancel(){this._close(),this.chunks=[],this.length=0}_close(){try{this.node&&(this.node.onaudioprocess=null),this.src&&this.src.disconnect(),this.node&&this.node.disconnect()}catch{}if(this.stream)for(let t of this.stream.getTracks())t.stop();this.ctx&&this.ctx.state!=="closed"&&this.ctx.close().catch(()=>{}),this.stream=null,this.node=null,this.src=null}};function ps(o){let t=o&&o.name||"";return t==="NotAllowedError"||t==="SecurityError"?"O microfone est\xE1 bloqueado para o Home Assistant. Libere no cadeado ao lado do endere\xE7o ou, no celular, nas permiss\xF5es do app.":t==="NotFoundError"||t==="OverconstrainedError"?"N\xE3o achei um microfone neste aparelho.":t==="NotReadableError"?"O microfone est\xE1 sendo usado por outro app. Feche o outro e tente de novo.":t==="NoApi"?window.isSecureContext===!1?"O microfone s\xF3 funciona com o Home Assistant num endere\xE7o seguro (https), como o do Home Assistant Cloud.":"Este navegador n\xE3o deixa usar o microfone aqui.":(console.warn("microfone:",o),"N\xE3o consegui abrir o microfone. Tente de novo.")}var An=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X["list-checks"])}</svg>`,yo=o=>o.status==="completed",Sn="resolvia-conversa",qn=o=>class extends o{_chatState(){if(!this._chat){let t=[];try{t=JSON.parse(sessionStorage.getItem(Sn)||"[]")}catch{}this._chat={messages:Array.isArray(t)?t:[],draft:"",busy:!1,error:"",rec:null,files:[]}}return this._chat}_setChat(t){if(this._chat={...this._chatState(),...t},"messages"in t)try{sessionStorage.setItem(Sn,JSON.stringify(this._chat.messages.slice(-30)))}catch{}this.requestUpdate()}_renderChatBtn(){return!this._aiOn()||!this.hass.resolvia?u:c`<button class="mic-top chat-top" aria-label="Conversar com a IA" title="Conversar com a IA" @click=${()=>this._openChat()}>${An("message-circle")}<span class="top-lbl">Conversar</span></button>`}_openChat(){cs(),this._colar||(this._colar=t=>{let e=this._chatState();if(this._sheet!=="chat"||e.busy||e.rec)return;let a=wn(t);a&&this._chatAddFiles(a)},document.addEventListener?.("paste",this._colar)),this._f3||(this._f3=t=>{t.key!=="F3"||t.shiftKey||t.ctrlKey||t.altKey||t.metaKey||t.repeat||t.defaultPrevented||this._sheet!=="chat"||(t.preventDefault(),t.stopPropagation(),this._closeSheet())},document.addEventListener?.("keydown",this._f3)),this._openSheet("chat",{}),this._chatScroll=!0,this.updateComplete.then(()=>{let t=this.renderRoot.querySelector(".chat-input textarea");t&&window.matchMedia&&window.matchMedia("(hover: hover) and (pointer: fine)").matches&&t.focus()})}_renderChatSheet(){let t=this._chatState(),e=this._voice||{};return $n({lit:{html:c,nothing:u},icon:An,app:"resolvia",onRedraw:()=>this.requestUpdate(),messages:t.messages,draft:t.draft,busy:t.busy,error:t.error,voice:{ready:!!e.ready&&this._micOk(),on:t.rec==="on",starting:t.rec==="starting"},examples:this._chatExamples(),models:this._chatModels(),onDraft:a=>this._setChat({draft:a}),onSend:a=>this._chatSend(a),onMic:()=>this._chatMic(),onMicCancel:()=>this._chatMicCancel(),onAction:(a,s)=>this._chatDo(a,s),onAll:a=>this._chatDoAll(a),onClear:()=>this._setChat({messages:[],error:""}),onClose:()=>this._closeSheet(),files:t.files||[],onAttach:a=>this._chatAttach(a),onFileRemove:a=>this._setChat({files:(t.files||[]).filter((s,i)=>i!==a)})})}_chatAttach(t){if(t==="camera")return this._openCamera({chat:!0});let e=document.createElement("input");e.type="file",e.accept=t==="fotos"?"image/*":"image/*,application/pdf",e.multiple=!this._isHaAndroid(),e.style.display="none",e.addEventListener("change",()=>{let a=Array.from(e.files||[]);e.remove(),a.length&&this._chatAddFiles(a)}),document.body.appendChild(e),e.click()}async _chatAddFiles(t){let{files:e,error:a}=await ds(t,this._chatState().files||[]);this._setChat({files:e,error:a}),this._chatScroll=!0}_chatAddShots(t){let e=this._chatState().files||[],a=[...e,...t.map((s,i)=>({nome:`Foto ${e.length+i+1}.jpg`,pdf:!1,mime:s.mime||"image/jpeg",data:s.data,url:s.url}))];this._setChat({files:a.slice(0,Ie),error:a.length>Ie?`At\xE9 ${Ie} arquivos por mensagem.`:""}),this._sheet!=="chat"&&this._openChat()}_micOk(){return!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)}_chatPool(){let t={due:!!(this._dueOn&&this._dueOn()),points:!!(this._ptsActive&&this._ptsActive()),rooms:!!(this._roomsOn&&this._roomsOn()),equips:!!(this._equipsOn&&this._equipsOn()),ext:!!(this._extOn&&this._extOn()),repeat:!!(this._repeatOn&&this._repeatOn())},e=(a,s=!0)=>s?[a]:[];return{examples:[...e("Por onde eu come\xE7o hoje?"),...e("O que est\xE1 atrasado?",t.due),...e("O que vence esta semana?",t.due),...e("Quais tarefas d\xE3o mais pontos?",t.points),...e("Quais c\xF4modos t\xEAm mais tarefas?",t.rooms),...e("Quantas tarefas eu tenho?"),...e("Qual lista tem mais itens pendentes?"),...e("Resume as minhas listas"),...e("O que eu conclu\xED esta semana?")],models:[...e("O que posso fazer em 15 minutos?"),...e("Quais s\xE3o as tarefas mais importantes?"),...e("Monta um plano para o fim de semana"),...e("Me ajuda a planejar a semana"),...e("Quais tarefas est\xE3o sem prazo?",t.due),...e("O que est\xE1 mais perto de vencer?",t.due),...e("Quem tem mais pontos?",t.points),...e("Quantos pontos eu tenho?",t.points),...e("Separa as tarefas por c\xF4modo",t.rooms),...e("Quais tarefas s\xE3o de equipamentos?",t.equips),...e("Quais tarefas precisam de algu\xE9m de fora?",t.ext),...e("Quais tarefas se repetem?",t.repeat),...e("O que eu conclu\xED hoje?"),...e("Quais listas s\xE3o minhas?"),...e("O que d\xE1 para resolver fora de casa?"),...e("O que fazer antes de sair de casa?"),...e("Quais tarefas s\xE3o r\xE1pidas?"),...e("Que tarefas posso fazer \xE0 noite?"),...e("Tem alguma tarefa repetida nas listas?"),...e("Divide as tarefas de hoje entre as pessoas da casa"),...e("O que ficou parado h\xE1 mais tempo?"),...e("Quais tarefas eu posso apagar?"),...e("O que eu esqueci?"),...e("Reorganiza as tarefas de hoje por prioridade"),...e("Escolhe tr\xEAs tarefas para eu fazer agora"),...e("O que \xE9 mais f\xE1cil de resolver hoje?"),...e("Resume cada lista em uma frase"),...e("Quanto falta para terminar tudo?"),...e("Quais tarefas s\xE3o da casa toda?")]}}_chatExamples(){let t=this._view(),{examples:e,models:a}=this._chatPool(),s=t.name==="list"?this._list(t.id):null,i=s?[`O que \xE9 mais urgente em ${s.name}?`]:[];return[...new Set([...i,...e,...a])].slice(0,6)}_chatModels(){let{examples:t,models:e}=this._chatPool();return[...new Set([...t,...e])].filter(a=>!this._chatExamples().includes(a)).slice(0,20)}_chatScreen(){let t=this._view();if(t.name==="list"){let e=this._list(t.id);return e?`a lista "${e.name}"`:"uma lista"}return t.name==="search"?this._query?`Tarefas, procurando "${this._query}"`:"Tarefas":t.name==="lists"?"Listas (todas as listas, com o que falta em cada uma)":t.name==="more"?"Mais (o menu: Listas, Gr\xE1ficos, Relat\xF3rio, Configura\xE7\xF5es e Sobre)":t.name==="sobre"?"Mais \u203A Sobre (CorrerIA Code, quem faz o app, os outros apps da fam\xEDlia e o GitHub)":t.name==="listas"?"Mais \u203A Listas (nome, cor, \xEDcone e quais listas aparecem)":t.name==="graficos"?`Mais \u203A Gr\xE1ficos (gr\xE1ficos dos ${this._chartsLine().replace(/\.$/,"").toLowerCase()})`:t.name==="relatorio"?"Mais \u203A Relat\xF3rio (o que falta fazer nas listas: os n\xFAmeros, os gr\xE1ficos e os itens, para imprimir ou salvar em PDF)":t.name==="config"?"Mais \u203A Configura\xE7\xF5es (integra\xE7\xF5es, dados, apar\xEAncia e op\xE7\xF5es do app: prazos, exibi\xE7\xE3o, quem faz e repeti\xE7\xE3o)":this._dueOn()?"Agora, o in\xEDcio (o que est\xE1 atrasado, o que vence hoje e nos pr\xF3ximos dias e por onde come\xE7ar)":"Agora, o in\xEDcio (por onde come\xE7ar)"}_chatContext(){let t=this._view(),e=this._visible().slice(),a=t.name==="list"?this._list(t.id):null;a&&!e.includes(a)&&e.unshift(a),e.sort((n,l)=>+(l===a)-+(n===a));let s=new Date,i=this._pts&&this._pts.placar,r=i&&i.eu||(this.hass&&this.hass.user&&this.hass.user.name||"").trim();return{tela:this._chatScreen(),eu:r,listas:e.map(n=>{let l=(n.items||[]).filter(p=>!yo(p)),d=(n.items||[]).filter(p=>yo(p));return{id:n.id,nome:n.name,de:n.owner||"",concluidas:d.length,concluidas_itens:d.slice(-15).map(p=>p.summary||"").filter(Boolean),adicionar:Y(n.features,U.CREATE)&&!n.unavailable,prazos:!n.noDue&&Y(n.features,U.DUE_DATE),pendentes:l.length,itens:l.slice(0,n===a?120:40).map(p=>{let h=Ot(p.due),m=h?Ct(p.due,s):null;return{texto:p.summary||"",prazo:h&&!n.noDue?h.date:null,atrasado:!!(m&&m.tone==="late"&&!n.noDue),pontos:this._pointsOf&&this._pointsOf(n.id,p.summary,p.uid)||0,comodo:this._roomIdsOf(n.id,p.summary).map(f=>this._roomName(f)).filter(Boolean).join(", "),equipamento:this._equipIdsOf(n.id,p.summary).map(f=>(this._equipOf(f)||{}).nome).filter(Boolean).join(", "),externo:(f=>f===!0?"sim":f||"")(this._externalOf(n.id,p.summary)),notas:nt(String(p.description||"").replace(/\s+/g," ").trim(),200),repete:(f=>f&&f.tipo?`repete ${ee(f)}`:f&&f.days?`volta ${f.days} ${f.days===1?"dia":"dias"} depois de conclu\xEDda`:"")(this._ruleFor?this._ruleFor(n.id,p):null)}})}})}}async _chatSend(t){let e=this._chatState();if(e.busy)return;let a=e.files||[],s=a.length?{role:"user",text:t,anexos:a.map(r=>r.nome)}:{role:"user",text:t},i=[...e.messages,s];this._setChat({messages:i,draft:"",busy:!0,error:"",files:[]}),this._chatScroll=!0;try{let r={messages:i.map(d=>({role:d.role,text:d.text||(d.actions||[]).map(p=>p.label).join("; "),...d.anexos?{anexos:d.anexos}:{}})),context:this._chatContext()},n=a.length?await this.hass.resolvia.chat({...r,files:a.map(d=>({data:d.data,mime:d.mime,nome:d.nome}))}):await this.hass.callWS({type:"resolvia/ai/chat",...r});for(let d of a)d.url&&URL.revokeObjectURL(d.url);let l=(n.actions||[]).map(d=>({...d,label:this._chatLabel(d),icon:d.tipo==="concluir"?"check":"plus",state:"todo"}));this._setChat({messages:[...this._chatState().messages,{role:"ia",text:n.reply||"",actions:l}],busy:!1})}catch(r){this._setChat({busy:!1,error:wt(r,"A IA n\xE3o respondeu. Tente de novo."),...a.length?{files:a,messages:this._chatState().messages.filter(n=>n!==s)}:{}})}this._chatScroll=!0}_chatLabel(t){return t.tipo==="concluir"?`Concluir "${nt(t.item,60)}" em ${nt(t.nome,30)}`:`Adicionar "${nt(t.item,60)}" em ${nt(t.nome,30)}${t.prazo?` \xB7 prazo ${t.prazo.slice(8,10)}/${t.prazo.slice(5,7)}`:""}`}_setAction(t,e,a){let s=this._chatState().messages.map((i,r)=>r===t?{...i,actions:i.actions.map((n,l)=>l===e?{...n,...a}:n)}:i);this._setChat({messages:s})}async _chatDo(t,e){let a=((this._chatState().messages[t]||{}).actions||[])[e];if(!a||a.state==="done"||a.state==="doing")return;this._setAction(t,e,{state:"doing",note:""});let s=this._list(a.lista),i=!1,r="";if(!s)r="Lista n\xE3o encontrada.";else if(a.tipo==="adicionar")i=await this._addFull(s,{summary:a.item,description:"",date:a.prazo||null,time:null});else{let n=(s.items||[]).find(l=>!yo(l)&&vt(l.summary)===vt(a.item));n?(await this._toggle(s,n),i=!0):r="Esse item n\xE3o est\xE1 mais pendente."}this._setAction(t,e,{state:i?"done":"failed",note:i?"":r||"N\xE3o deu certo."})}async _chatDoAll(t){let e=(this._chatState().messages[t]||{}).actions||[];for(let a=0;a<e.length;a++)e[a].state!=="done"&&await this._chatDo(t,a)}async _chatMic(){let t=this._chatState();if(t.rec==="on"){let a=this._chatRec;if(this._chatRec=null,clearTimeout(this._chatRecTimer),!a)return this._setChat({rec:null});let s=a.stop();if(this._setChat({rec:null}),s.length<16e3*.4)return this._setChat({error:"N\xE3o ouvi nada. Toque no microfone e fale."});this._setChat({busy:!0,error:""});try{let i=await this.hass.resolvia.voiceText(s);this._setChat({busy:!1}),i&&i.text&&this._chatSend(i.text)}catch(i){this._setChat({busy:!1,error:wt(i,"N\xE3o consegui transcrever. Tente de novo.")})}return}if(t.rec)return;let e=new We(()=>{});this._chatRec=e,this._setChat({rec:"starting",error:""});try{await e.start()}catch(a){return e.cancel(),this._chatRec=null,this._setChat({rec:null,error:ps(a)})}if(this._chatRec!==e)return e.cancel();this._setChat({rec:"on"}),this._chatRecTimer=setTimeout(()=>this._chatState().rec==="on"&&this._chatMic(),120*1e3)}_chatMicCancel(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._setChat({rec:null,error:""})}_chatStop(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._chat&&this._chat.rec&&(this._chat={...this._chat,rec:null})}_chatAfterRender(){if(!this._chatScroll||this._sheet!=="chat")return;this._chatScroll=!1;let t=this.renderRoot.querySelector(".chat-log");t&&(t.scrollTop=t.scrollHeight)}};var _a=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X["list-checks"])}</svg>`,Ye=o=>o===!0?!0:typeof o=="string"&&o.trim()?o.replace(/\s+/g," ").trim().slice(0,60):null,Cn=o=>class extends o{async _loadExternal(){if(!(!this.hass||!this.hass.resolvia)){try{this._ext=(await this.hass.callWS({type:"resolvia/external/get"})).ext||{}}catch{this._ext=this._ext||{}}this.requestUpdate()}}_extOn(){return!this._app("ext_off",!1)}_externalRaw(t,e){let a=this._ext&&this._ext[t];return Ye(a&&a[Wt(e)])}_externalOf(t,e){return this._extOn()?this._externalRaw(t,e):null}_externalText(t,e){let a=this._externalOf(t,e);return a?a===!0?"Servi\xE7o externo":`Servi\xE7o externo ${a}`:""}async _setTaskExternal(t,e,a,s=null){if(!(!this.hass||!this.hass.resolvia))try{this._ext=(await this.hass.callWS({type:"resolvia/external/set",entity_id:t,summary:e,value:Ye(a),...s!=null?{previous_summary:s}:{}})).ext||{},this.requestUpdate()}catch(i){qt(this,i,"quem faz",yt("N\xE3o consegui guardar quem faz.",i))}}async _saveTaskExternal(t,e,a,s=null){let i=Ye(a.ext),r=Ye(a.extOrig);(i!==r||s&&r)&&await this._setTaskExternal(t,e,i,s)}_renderExternalOption(t){let e=this._extOn();return c`<div class="panel" id="quem-faz">
        ${this._secHead("hard-hat","Quem faz")}
        <div class="row switch-row">
          <div class="grow"><div class="label">${_a("hard-hat","lbl-ic")}Serviços externos</div><div class="hint" style="white-space:normal">Quem faz cada item: vocês ou alguém de fora.</div></div>
          ${t(e,"Servi\xE7os externos",a=>this._saveAppPrefs({ext_off:a.target.checked?null:!0}))}
        </div>
      </div>`}_renderExternalTag(t,e){let a=this._externalOf(t,e.summary);return a?c`<span class="tag ext">${_a("hard-hat")}${a===!0?"Servi\xE7o externo":nt(a,26)}</span>`:u}_renderExternalField(t,e=U.DUE_DATE|U.DESCRIPTION){if(!this._extOn())return u;let a=Ye(t.ext);return c`<div class="field">
        <span class="flabel">${_a("hard-hat","lbl-ic")}Quem faz</span>
        <div class="chip-row ext-row">
          <button class="pick ${a?"":"on"}" @click=${()=>this._setForm({ext:null})}>${_a("house")}<span>Nós mesmos</span></button>
          <button class="pick ${a?"on":""}" @click=${()=>this._setForm({ext:a||!0})}>${_a("hard-hat")}<span>Serviço externo</span></button>
        </div>
        ${a?c`<input type="text" class="ext-who" maxlength="60" .value=${a===!0?"":a} placeholder="Quem? Eletricista, assistência técnica…" aria-label="Quem vai fazer"
              @input=${s=>this._setForm({ext:Ye(s.target.value)||!0})} />`:u}
      </div>`}};var qe=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X["list-checks"])}</svg>`,Rd=o=>o.length>1?`${o.slice(0,-1).join(", ")} e ${o.at(-1)}`:o[0],En=o=>class extends o{_itemDaJanela(t){let e=t&&t.mode==="edit"&&this._list(t.listId),a=e&&(e.items||[]).find(s=>st(s)===t.key);return a&&!gt(a)&&a.uid?{l:e,i:a}:null}_botaoLembrar(t){return!this._prefsRemote||!this._itemDaJanela(t)?u:c`<button type="button" class="btn outline lembrar" ?disabled=${!!t.busy} @click=${()=>this._abreLembrar()}>${qe("bell")}Lembrar alguém</button>`}_abreLembrar(){let t=this._itemDaJanela(this._form);t&&(this._alertPeople=void 0,this._openSubSheet("lembrar",{listId:t.l.id,uid:t.i.uid,nome:t.i.summary,indo:""}),this._loadAlertPeople())}_renderLembrar(){let t=this._form,e=this._alertPeople,a=(e||[]).filter(i=>i.phone),s=(e||[]).filter(i=>!i.phone).map(i=>i.name);return c`
        <div class="sheet-head">
          <h3 class="display">${qe("bell","sh-ic")}Lembrar alguém</h3>
          <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${qe("x")}</button>
        </div>
        <p class="confirm-text">${t.nome}</p>
        <div class="field">
          ${e===void 0?c`<p class="field-hint">Procurando as pessoas da casa…</p>`:e===null?c`<p class="field-hint">Não consegui ver as pessoas da casa.</p><button type="button" class="btn outline" @click=${()=>(this._alertPeople=void 0,this._loadAlertPeople())}>${qe("rotate-ccw")}Tentar de novo</button>`:a.length?c`<div class="who-grid" role="group" aria-label="Quem recebe o lembrete">${a.map(i=>c`<button type="button" class="who-btn" style=${this._pessoaCor(i.name)} ?disabled=${!!t.indo} @click=${()=>this._lembra(i)}><span class="who-av">${t.indo===i.id?qe("loader-circle","spin"):i.name.trim().charAt(0).toUpperCase()}</span><b>${i.name}</b></button>`)}</div>`:c`<p class="field-hint">${qe("info")}<span>${s.length?"Ningu\xE9m da casa tem o celular ligado no Home Assistant.":"Nenhuma pessoa da casa no Home Assistant."}</span></p>`}
          ${a.length&&s.length?c`<p class="field-hint">${qe("info")}<span>Sem celular para ${Rd(s)}: ligue o celular à pessoa no Home Assistant.</span></p>`:u}
          ${t.falhou?c`<p class="field-hint" role="alert">${qe("circle-alert")}<span>${t.falhou}</span></p>`:u}
        </div>
      `}async _lembra(t){let e=this._form;if(!e.indo){this._haptic("light"),this._setForm({indo:t.id,falhou:""});try{await this.hass.callWS({type:"resolvia/lembrar",entity_id:e.listId,uid:e.uid,para:t.id}),this._showToast(t.me?"O lembrete foi para o seu celular.":`O lembrete foi para o celular de ${t.name}.`),this._sheet==="lembrar"&&this._fechar()}catch(a){this._sheet==="lembrar"&&this._setForm({indo:"",falhou:wt(a)})}}}};var Rt=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X.circle)}</svg>`,Ge=6,zd=15*1024*1024,Fd=/^[a-f0-9]{16}\.(?:jpg|png|pdf)$/,ae=o=>(Array.isArray(o)?o.filter(t=>typeof t=="string"&&(Fd.test(t)||t.startsWith("blob:"))):[]).slice(0,Ge),Ld=(o,t)=>o.length===t.length&&o.every((e,a)=>e===t[a]),Mn=o=>!!o&&(o.type==="application/pdf"||/\.pdf$/i.test(o.name||""));function Nd(o){return o>0?o>=1024*1024?`${(o/1024/1024).toFixed(1).replace(".",",")} MB`:`${Math.max(1,Math.round(o/1024))} KB`:""}var On=o=>String(o).padStart(2,"0");function jd(o){if(!(o>0))return"";let t=new Date(o);return`${On(t.getDate())}/${On(t.getMonth()+1)}/${t.getFullYear()}`}var Bd=o=>String(o||"").split("-").reverse().join("/");async function Hd(o,t=1600,e=.82){let a=URL.createObjectURL(o);try{let s=await new Promise((l,d)=>{let p=new Image;p.onload=()=>l(p),p.onerror=()=>d(new Error("Essa foto n\xE3o abriu. Use uma foto JPG ou PNG, ou um PDF.")),p.src=a}),i=Math.min(1,t/Math.max(s.naturalWidth,s.naturalHeight,1)),r=document.createElement("canvas");r.width=Math.max(1,Math.round(s.naturalWidth*i)),r.height=Math.max(1,Math.round(s.naturalHeight*i));let n=r.getContext("2d");return n.fillStyle="#fff",n.fillRect(0,0,r.width,r.height),n.drawImage(s,0,0,r.width,r.height),await new Promise((l,d)=>r.toBlob(p=>p?l(p):d(new Error("Essa foto n\xE3o abriu. Tente outra.")),"image/jpeg",e))}finally{URL.revokeObjectURL(a)}}var Tn=o=>class extends o{_takePhotos(t){this._photos=t&&t.photos||{},t&&t.info&&(this._anexoInfo={...this._anexoInfo||{},...t.info}),t&&t.notebook&&(this._nb=t.notebook)}async _loadPhotos(){if(!(!this.hass||!this.hass.resolvia)){try{this._takePhotos(await this.hass.callWS({type:"resolvia/photos/get"}))}catch{this._photos=this._photos||{}}this.requestUpdate()}}_photosOf(t,e){let a=this._photos&&this._photos[t];return ae(a&&a[Wt(e)])}_photoUrl(t){if(String(t).startsWith("blob:"))return t;let e=this.hass&&this.hass.resolvia;return e&&e.photoUrl?e.photoUrl(t):""}_anexo(t){return this._anexoInfo&&this._anexoInfo[t]||{}}_isPdfFile(t){return/\.pdf$/.test(t)||this._anexo(t).tipo==="PDF"}async _setTaskPhotos(t,e,a,s=null,i=null){if(!this.hass||!this.hass.resolvia)return!0;try{return this._takePhotos(await this.hass.callWS({type:"resolvia/photos/set",entity_id:t,summary:e,photos:ae(a),...s!=null?{previous_summary:s}:{},...i?{antes:ae(i)}:{}})),this.requestUpdate(),!0}catch(r){return qt(this,r,"os anexos",yt("N\xE3o consegui guardar os anexos.",r)),!1}}async _saveTaskPhotos(t,e,a,s=null){let i=ae(a.photos),r=ae(a.photosOrig);(!Ld(i,r)||s)&&await this._setTaskPhotos(t,e,i,s,r)}async _addPhotos(t){let e=t.target,a=[...e.files||[]];return e.value="",this._addPhotoFiles(a)}async _addPhotoFiles(t){let e=[...t||[]].filter(l=>Mn(l)||/^image\//.test(l.type||"image/")),a=this._form;if(!a||!e.length)return;let s=Ge-ae(a.photos).length;if(s<=0)return this._showToast(`No m\xE1ximo ${Ge} anexos por item`);let i=this.hass&&this.hass.resolvia,r=a.fotosDe||(this._fotosDe=(this._fotosDe||0)+1);this._setForm({fotosDe:r,photosBusy:(a.photosBusy||0)+Math.min(s,e.length)});let n=l=>{let d=this._parentSheet;this._form&&this._form.fotosDe===r?this._setForm(l(this._form)):d&&d.form&&d.form.fotosDe===r&&(this._parentSheet={...d,form:{...d.form,...l(d.form)}})};for(let l of e.slice(0,s)){try{let d=Mn(l);if(d&&l.size>zd)throw new Error("O arquivo \xE9 grande demais (at\xE9 15 MB).");let p=d?l:await Hd(l),h=String(l.name||"").slice(0,120),m=i&&i.uploadPhoto?await i.uploadPhoto(p,h):URL.createObjectURL(p);this._anexoInfo={...this._anexoInfo||{},[m]:{nome:h,tipo:d?"PDF":"JPG",tam:p.size||0,em:Date.now()}},n(f=>({photos:[...ae(f.photos),m].slice(0,Ge)}))}catch(d){qt(this,d,"um anexo",wt(d,"N\xE3o consegui guardar o arquivo. Tente de novo."))}n(d=>({photosBusy:Math.max(0,(d.photosBusy||1)-1)}))}e.length>s&&this._showToast(`No m\xE1ximo ${Ge} anexos por item`)}_taskPhotoCamera(){return this._camOk&&this._camOk()?this._openCamera({fotos:!0}):this._taskPhotoInput(!0)}_taskPhotoInput(t=!1){let e=document.createElement("input");e.type="file",e.accept=t?"image/*":"image/*,application/pdf,.pdf",t?e.setAttribute("capture","environment"):e.multiple=!(this._isHaAndroid&&this._isHaAndroid()),e.style.display="none",e.addEventListener("change",()=>{let a=[...e.files||[]];e.remove(),this._addPhotoFiles(a)}),document.body.appendChild(e),e.click()}async _addTaskShots(t){let e=[];for(let a of t||[]){try{e.push(await(await fetch(a.url)).blob())}catch{}a.url&&URL.revokeObjectURL(a.url)}return this._addPhotoFiles(e)}_renderPhotoTag(t,e){let a=this._photosOf(t,e.summary).length;return a?c`<span class="tag fotos" title="${a===1?"1 anexo":`${a} anexos`}">${Rt("paperclip")}${a}</span>`:u}async _apagarAnexo(t){let e=this._form;if(!e)return;let a=ae(e.photosOrig),s=a.includes(t);if(this._setForm({photos:ae(e.photos).filter(i=>i!==t),anexoApagar:null,...s?{photosOrig:a.filter(i=>i!==t)}:{},...e.anexoSug&&e.anexoSug.file===t?{anexoSug:null}:{}}),s&&e.photosAt){if(!await this._setTaskPhotos(e.photosAt.list,e.photosAt.summary,a.filter(i=>i!==t),null,a)){this._form&&this._form.photosAt===e.photosAt&&this._setForm({photos:e.photos,photosOrig:e.photosOrig});return}}else if(!String(t).startsWith("blob:")&&this.hass&&this.hass.resolvia)try{await this.hass.callWS({type:"resolvia/anexos/apagar",file:t})}catch{}this._showToast("Anexo apagado")}async _lerAnexo(t){let e=this._form;if(!(!e||e.anexoLendo)){this._setForm({anexoLendo:t,anexoSug:null});try{let a=await this.hass.callWS({type:"resolvia/anexos/ler",file:t}),s=a&&a.sugestoes||{},i={file:t,...s.titulo?{titulo:s.titulo}:{},...s.prazo&&(!this._dueOn||this._dueOn())?{prazo:s.prazo}:{}};!i.titulo&&!i.prazo&&this._showToast("A IA n\xE3o achou o nome nem o prazo nesse anexo"),this._form&&this._setForm({anexoLendo:null,anexoSug:i.titulo||i.prazo?i:null})}catch(a){this._form&&this._setForm({anexoLendo:null}),this._showToast(wt(a,"A IA n\xE3o conseguiu ler o anexo. Tente de novo."))}}}_usarSugestao(t){let e=this._form,a=e&&e.anexoSug;if(!a||!a[t])return;let s={...a};delete s[t];let i=s.titulo||s.prazo?s:null;t==="titulo"?this._setForm({summary:a.titulo,anexoSug:i}):this._setForm({date:a.prazo,cal:null,anexoSug:i})}async _mandarAnexo(t){let e=this._form;try{let a=await this.hass.callWS({type:"resolvia/notebook/mandar",file:t,titulo:e&&e.summary||""});a&&a.notebook&&(this._nb=a.notebook),this._showToast("Na fila do CorrerIA para o Gemini Notebook"),this.requestUpdate()}catch(a){this._showToast(wt(a,"N\xE3o consegui mandar ao Gemini Notebook. Tente de novo."))}}_renderAnexo(t,e,a){let s=this._anexo(e),i=this._isPdfFile(e),r=i?"PDF":s.tipo||"JPG",n=s.nome||`${i?"PDF":"Foto"} ${a+1}`,l=this._photoUrl(e),d=String(e).startsWith("blob:"),p=d?l:l?`${l}?baixar=1`:"",h=[r,Nd(s.tam),jd(s.em)].filter(Boolean).join(" \xB7 "),m=ae(t.photosOrig).includes(e),f=this._nb||{},b=f.anexos&&f.anexos[e],y=t.anexoLendo===e,_=t.anexoSug&&t.anexoSug.file===e?t.anexoSug:null;return c`<div class="anexo" data-file=${e}>
        ${i?c`<a class="anexo-thumb pdf" href=${l} target="_blank" rel="noopener" aria-label="Abrir ${n}">${Rt("file-text")}</a>`:c`<button class="anexo-thumb photo-open" @click=${g=>this._abrirFoto(e,g)} aria-label="Abrir a foto ${a+1}"><img src=${l} alt="Foto ${a+1}" width="56" height="56" loading="lazy" decoding="async" /></button>`}
        <div class="anexo-txt">
          <span class="anexo-nome" title=${n}>${n}</span>
          <span class="anexo-meta">${h}</span>
          ${b?c`<span class="anexo-nb ${b.estado==="erro"?"erro":""}">${b.texto}</span>`:u}
        </div>
        <div class="anexo-acts">
          ${p?c`<a class="text-btn" href=${p} download=${n}>${Rt("download")}Baixar</a>`:u}
          ${this._aiOn&&this._aiOn()&&!d&&this.hass&&this.hass.resolvia?c`<button class="text-btn" ?disabled=${!!t.anexoLendo} @click=${()=>this._lerAnexo(e)}>${Rt(y?"loader-circle":"sparkles",y?"ai-spin":"")}${y?"Lendo\u2026":"Ler com a IA"}</button>`:u}
          ${f.conectado&&m?c`<button class="text-btn" @click=${()=>this._mandarAnexo(e)}>${Rt("send")}Mandar ao Gemini Notebook</button>`:u}
          <button class="text-btn perigo" @click=${()=>this._setForm({anexoApagar:e})} aria-label="Apagar o anexo ${a+1}">${Rt("trash")}Apagar</button>
        </div>
        ${t.anexoApagar===e?c`<div class="anexo-confirma" role="alert">
              <span>Apagar ${n}? ${m?"O anexo sai do item agora.":"O anexo ainda n\xE3o foi salvo."}</span>
              <button class="btn outline sm" @click=${()=>this._setForm({anexoApagar:null})}>${Rt("x")}Cancelar</button>
              <button class="btn danger sm" @click=${()=>this._apagarAnexo(e)}>${Rt("trash")}Apagar</button>
            </div>`:u}
        ${_?c`<div class="anexo-sug">
              <span class="anexo-sug-t">${Rt("sparkles")}Sugestões da IA</span>
              ${_.titulo?c`<div class="anexo-sug-l"><span>Item: <b>${_.titulo}</b></span><button class="btn outline sm" @click=${()=>this._usarSugestao("titulo")} aria-label="Usar o item sugerido">${Rt("check")}Usar</button></div>`:u}
              ${_.prazo?c`<div class="anexo-sug-l"><span>Prazo: <b>${Bd(_.prazo)}</b></span><button class="btn outline sm" @click=${()=>this._usarSugestao("prazo")} aria-label="Usar o prazo sugerido">${Rt("check")}Usar</button></div>`:u}
              <button class="text-btn" @click=${()=>this._setForm({anexoSug:null})}>${Rt("x")}Fechar</button>
            </div>`:u}
      </div>`}_renderPhotosField(t){if(t.mirrored)return u;let e=ae(t.photos),a=e.length+(t.photosBusy||0)>=Ge,s=e.length||t.photosBusy?c`<div class="anexo-list">
              ${e.map((i,r)=>this._renderAnexo(t,i,r))}
              ${Array.from({length:t.photosBusy||0},()=>c`<div class="anexo busy" aria-label="Enviando">${Rt("loader-circle","ai-spin")}<span>Enviando…</span></div>`)}
            </div>`:u;return c`<div class="field photos-field">
        <span class="flabel">${Rt("paperclip","lbl-ic")}Anexos${e.length?c` <span class="count">(${e.length})</span>`:u}</span>
        <div class="chip-row photo-acts">
          <button class="pick" ?disabled=${a} @click=${()=>this._taskPhotoCamera()}>${Rt("camera")}<span>Tirar foto</span></button>
          <button class="pick" ?disabled=${a} @click=${()=>this._taskPhotoInput()}>${Rt("upload")}<span>Escolher arquivo</span></button>
        </div>
        ${s}
      </div>`}_abrirFoto(t,e){this._fotoDe=e&&e.currentTarget||null,this._photoView=t,this._fotoNao="";try{history.pushState({...history.state||{},rvFoto:!0},"")}catch{}this._fotoFoco(()=>this.renderRoot.querySelector(".photo-view .photo-close"))}_fecharFoto(t=!1){if(!this._photoView)return;let e=this._fotoDe;if(this._photoView=null,this._fotoDe=null,!t)try{history.state&&history.state.rvFoto&&(this._fotoVolta=!0,history.back())}catch{}this._fotoFoco(()=>e)}_fotoFoco(t){this.updateComplete&&this.updateComplete.then(()=>{let e=t();e&&e.isConnected&&e.focus({preventScroll:!0})})}_fotoPop(){return this._fotoVolta?(this._fotoVolta=!1,!0):!this._photoView||history.state&&history.state.rvFoto?!1:(this._fecharFoto(!0),!0)}async _fotoNaoAbriu(t){let e=await fetch(this._photoUrl(t),{method:"HEAD"}).catch(a=>a);this._photoView===t&&(this._fotoNao=e.status===404?"Esta foto n\xE3o est\xE1 mais guardada.":yt("N\xE3o consegui abrir a foto.",e instanceof Error?e:null))}_renderPhotoView(){let t=this._photoView;if(!t)return u;let e=()=>this._fecharFoto();return c`<div class="photo-view" role="dialog" aria-modal="true" aria-label="Foto" tabindex="-1" @click=${e} @keydown=${s=>{s.key==="Escape"&&(s.stopPropagation(),e())}}>
        ${this._fotoNao?c`<p class="photo-falta" role="status">${this._fotoNao}</p>`:c`<img src=${this._photoUrl(t)} alt="Foto do item" decoding="async" fetchpriority="high" @error=${()=>this._fotoNaoAbriu(t)} />`}
        <button class="icon-btn photo-close" @click=${e} aria-label="Fechar">${Rt("x")}</button>
      </div>`}};var Ao=(o,t,e)=>`${o} ${o===1?t:e}`,So=(o,t,e="")=>[e,o?Ao(o,"atrasado","atrasados"):"",t?`${Math.abs(t)} a ${t>0?"mais":"menos"} em 7 dias`:""].filter(Boolean).join(" \xB7 ");function hs(o){let t=o.reduce((r,n)=>r+n,0);if(!t)return o.map(()=>0);let e=o.map(r=>r/t*100),a=e.map(r=>r?Math.max(1,Math.floor(r)):0),s=100-a.reduce((r,n)=>r+n,0),i=e.map((r,n)=>[r-a[n],n]).filter(([,r])=>a[r]).sort((r,n)=>n[0]-r[0]);if(s>0)for(let[,r]of i.slice(0,s))a[r]++;else a[a.indexOf(Math.max(...a))]+=s;return a}var qo=o=>o&&Object.keys(o).length?Object.values(o).reduce((t,e)=>t+(Number(e)||0),0):null,Pn=o=>{let t=[...o].sort((e,a)=>Math.abs(a.d7)-Math.abs(e.d7));return t.slice(0,3).map(e=>`${e.name} ${e.d7>0?`+${e.d7}`:`\u2212${-e.d7}`}`).join(", ")+(t.length>3?` e mais ${t.length-3}`:"")};function Co(o,t){let e=o.filter(a=>a.d7>0);if(t>0&&e.length)return{sinal:"ruim",frase:`Crescendo em 7 dias: ${Pn(e)}`};if(t<0){let a=o.filter(s=>s.d7<0);return{sinal:"bom",frase:`Diminuindo em 7 dias${a.length?`: ${Pn(a)}`:""}`}}return t===0?{sinal:"neutro",frase:"Igual a 7 dias atr\xE1s"}:{sinal:"neutro",frase:""}}function Dn(o){let t=s=>(o.find(i=>i.key===s)||{n:0}).n,e=t("late");if(e){let s=o.reduce((i,r)=>i+(r.key==="none"?0:r.n),0);return{sinal:"ruim",frase:`${Ao(e,"atrasado","atrasados")}: ${Math.max(1,Math.round(e/s*100))}% dos que t\xEAm prazo`}}let a=t("today")+t("week");return{sinal:"bom",frase:a?`Nada atrasado; ${a} ${a===1?"vence":"vencem"} nos pr\xF3ximos 7 dias`:"Nada atrasado"}}function In(o,t=!0){return o?{sinal:"ruim",frase:Ao(o,"servi\xE7o externo atrasado","servi\xE7os externos atrasados")}:t?{sinal:"bom",frase:"Nenhum servi\xE7o externo atrasado"}:{sinal:"neutro",frase:""}}var Ce=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X["list-checks"])}</svg>`,Ud=6,Rn=[{key:"late",label:"Atrasados",icon:"circle-alert"},{key:"today",label:"Hoje",icon:"clock"},{key:"week",label:"Pr\xF3ximos 7 dias",icon:"calendar-days"},{key:"later",label:"Mais adiante",icon:"calendar"},{key:"none",label:"Sem prazo",icon:"calendar-off"}],gs=[{id:"resumo",ic:"chart-column",name:"Resumo"},{id:"atrasadas-tempo",ic:"activity",name:"Atrasados ao longo do tempo"},{id:"semanas",ic:"chart-column",name:"Criados \xD7 conclu\xEDdos por semana"},{id:"idades",ic:"hourglass",name:"Idade dos itens pendentes"},{id:"listas",ic:"list-checks",name:"Por lista"},{id:"rooms",ic:"door-open",name:"Por c\xF4modo"},{id:"equips",ic:"package",name:"Por equipamento"},{id:"prazos",ic:"calendar-clock",name:"Por prazo"},{id:"pessoas",ic:"users",name:"Conclu\xEDdos por pessoa"},{id:"repetidas",ic:"repeat",name:"Repetidos: em dia \xD7 atrasados"},{id:"quem",ic:"hard-hat",name:"Quem faz"}],Vd=["atrasadas-tempo","semanas","idades","pessoas","repetidas"];function us(o,t=gs.map(e=>e.id)){let e=(Array.isArray(o)?o:[]).filter((a,s,i)=>t.includes(a)&&i.indexOf(a)===s);return[...e,...t.filter(a=>!e.includes(a))]}function zn(o,t,e){let a=[...o],s=a.indexOf(t),i=a.indexOf(e);return s<0||i<0||s===i||(a.splice(s,1),a.splice(i,0,t)),a}var Wd=o=>o.status==="completed",Eo=o=>Math.round(Date.UTC(+o.slice(0,4),+o.slice(5,7)-1,+o.slice(8,10))/864e5),Ke=o=>`${Number(o.slice(8,10))}/${Number(o.slice(5,7))}`;function ms(o){return o.map((t,e)=>[t,e]).filter(([t])=>t.n>0).sort((t,e)=>e[0].n-t[0].n||t[1]-e[1]).map(([t])=>t)}function fs(o,t=Ud){if(o.length<=t+1)return{shown:o,more:0,moreN:0};let e=o.slice(t);return{shown:o.slice(0,t),more:e.length,moreN:e.reduce((a,s)=>a+s.n,0)}}function Fn(o,t=new Date){let e=Ct(o,t);return e?e.overdue?"late":e.diff===0?"today":e.diff<7?"week":"later":"none"}var Mo=(o,t)=>o&&t?Math.max(1,Math.round(o/t*100)):0;function Yd({lists:o=[],due:t=!0,rooms:e=null,equips:a=null,roomsOf:s=()=>[],equipsOf:i=()=>[],extOf:r=()=>null,now:n=new Date}={}){let l=new Set((e||[]).map(A=>A.id)),d=new Map((a||[]).map(A=>[A.id,A])),p=new Map,h=new Map,m=new Map,f=new Map,b=new Map,y=Object.fromEntries(Rn.map(A=>[A.key,0])),_=(A,F)=>A.set(F,(A.get(F)||0)+1),g=0,w=0,q=0,$=0,O=0,M=0,V=0,P=!1,T=o.map(A=>{let F=(A.items||[]).filter(S=>!Wd(S)),j=A.items?F.length:Number(A.pending)||0;g+=j,w+=(A.items||[]).length-F.length;let Q=t&&!A.noDue;Q&&F.length&&(P=!0);let D=0;for(let S of F){let G=Q&&Fn(S.due,n)==="late";G&&D++;let ct=a?[...new Set(i(A.id,S.summary))].filter(ut=>d.has(ut)):[];if(a){for(let ut of ct)_(h,ut),G&&_(f,ut);ct.length||$++}if(e){let ut=new Set([...s(A.id,S.summary),...ct.map(ot=>d.get(ot).comodo)].filter(ot=>l.has(ot)));for(let ot of ut)_(p,ot),G&&_(m,ot);ut.size||q++}let ht=r(A.id,S.summary);if(!ht)O++;else if(M++,G&&V++,typeof ht=="string"){let ut=b.get(vt(ht))||{name:ht,n:0};ut.n++,b.set(vt(ht),ut)}t&&y[Q?Fn(S.due,n):"none"]++}return{id:A.id,name:A.name,color:A.color,icon:A.icon,n:j,late:D}});return{pending:g,done:w,lists:ms(T),rooms:e?{rows:ms(e.map(A=>({id:A.id,name:A.nome,n:p.get(A.id)||0,late:m.get(A.id)||0}))),none:q}:null,equips:a?{rows:ms(a.map(A=>({id:A.id,name:A.nome,room:A.room||"",n:h.get(A.id)||0,late:f.get(A.id)||0}))),none:$}:null,due:P?Rn.map(A=>({...A,n:y[A.key]})).filter(A=>A.n):null,ext:M?{house:O,ext:M,late:V,prazos:P,who:ms([...b.values()])}:null}}var Gd=o=>o.length>1?`${o.slice(0,-1).join(", ")} e ${o[o.length-1]}`:o[0],Ln=o=>class extends o{_chartsLine(){return`Itens pendentes por ${Gd(["lista",this._roomsOn()&&"c\xF4modo",this._equipsOn()&&"equipamento",this._dueOn()&&"prazo"].filter(Boolean))}.`}_chartsData(t=new Date){let e=this._roomsOn();return Yd({lists:this._visible(),due:this._dueOn(),rooms:e?this._roomList():null,equips:this._equipsOn()?this._equipList().map(a=>({...a,room:e&&this._roomName(a.comodo)||""})):null,roomsOf:(a,s)=>this._roomIdsOf(a,s),equipsOf:(a,s)=>this._equipIdsOf(a,s),extOf:(a,s)=>this._externalOf(a,s),now:t})}_chartsPref(t){let e=this._app?this._app(t,null):null;return Array.isArray(e)?e:null}_chartsHidden(){return new Set(this._chartsPref("charts_hidden")||[])}_chartsAvail(t){return t==="atrasadas-tempo"||t==="prazos"?this._dueOn():t==="rooms"?this._roomsOn():t==="equips"?this._equipsOn():t==="repetidas"?!this._repeatOn||this._repeatOn():t==="quem"?!this._extOn||this._extOn():!0}_dropChartCard(t,e){this._saveAppPrefs({charts_order:zn(us(this._chartsPref("charts_order")),t,e)})}_showChartCard(t,e){let a=[...this._chartsHidden()].filter(s=>s!==t);e||a.push(t),this._saveAppPrefs({charts_hidden:a.length?a:null})}_renderChartsSheet(){let t=this._chartsHidden(),e=us(this._chartsPref("charts_order"));return this._renderOrderSheet({note:"A ordem dos Gr\xE1ficos e quais cart\xF5es aparecem, para todos da casa.",rows:e.filter(a=>this._chartsAvail(a)).map(a=>({...this._chartInfo(a),off:t.has(a)})),drop:(a,s)=>this._dropChartCard(a,s),reset:e.join()!==gs.map(a=>a.id).join()?()=>this._saveAppPrefs({charts_order:null}):null,show:(a,s)=>this._showChartCard(a,s)})}_chartInfo(t){let e=gs.find(a=>a.id===t);return t==="equips"&&this._soBens&&this._soBens()?{...e,ic:"car",name:"Por bens"}:e}_repCards(){let t=new Map([...this._L].sort((l,d)=>l.name.localeCompare(d.name,"pt-BR")).map(l=>[l.id,l])),e=[...gs.map(l=>l.id),...t.keys()],a=us(this._chartsPref("relatorio_ordem"),e),s=this._chartsPref("relatorio_ocultos")||[],i=this._repItens(),r=l=>t.has(l)?i&&!t.get(l).hidden:this._chartsAvail(l),n=l=>t.has(l)?{id:l,ic:"list-todo",name:t.get(l).name}:this._chartInfo(l);return{sempre:e,ordem:a,ocultos:s,rows:a.filter(r).map(l=>({...n(l),off:s.includes(l)}))}}_renderRepSheet(){let{sempre:t,ordem:e,ocultos:a,rows:s}=this._repCards();return this._renderOrderSheet({note:"A ordem do Relat\xF3rio e do PDF e quais cart\xF5es aparecem, para todos da casa.",rows:s,drop:(i,r)=>this._saveRep({relatorio_ordem:zn(e,i,r)}),reset:e.join()!==t.join()?()=>this._saveRep({relatorio_ordem:null}):null,show:(i,r)=>{let n=a.filter(l=>l!==i);r||n.push(i),this._saveRep({relatorio_ocultos:n.length?n:null})}})}_gPanel(t,e,a,s){return c`<div class="panel g-panel" id="g-${t}">
        <div class="mais-head"><span class="mais-ic" aria-hidden="true">${Ce(e)}</span><h2>${a}</h2></div>
        ${s}
      </div>`}_gResumo(t,e=this._hist){let a=n=>((t.due||[]).find(l=>l.key===n)||{n:0}).n,s=this._visible().length,i=e?e.feitas7:null,r=[{ic:"list-todo",n:t.pending,t:t.pending===1?"Pendente":"Pendentes",sub:`em ${W(t.lists.length,"lista","listas")}`},{ic:"circle-check",n:e?i:"\u2013",t:i===1?"Conclu\xEDdo":"Conclu\xEDdos",sub:e?e.historico<7?`desde ${Ke(e.inicio)}`:`em 7 dias \xB7 ${W(e.criadas7,"criado","criados").replace(" ","\xA0")}`:"em 7 dias",cls:e&&i&&i>=e.criadas7?"bom":""},...this._dueOn()?[{ic:"triangle-alert",n:a("late"),t:a("late")===1?"Atrasado":"Atrasados",cls:a("late")?"late":""},{ic:"calendar-clock",n:a("today"),t:"Para hoje"}]:[{ic:"layout-list",n:s,t:s===1?"Lista":"Listas"},...t.ext?[{ic:"hard-hat",n:t.ext.ext,t:"Servi\xE7o externo"}]:[]]];return c`<div class="panel g-panel g-full" id="g-resumo">
        <div class="mais-head"><span class="mais-ic" aria-hidden="true">${Ce("chart-column")}</span><h2>Resumo</h2></div>
        <div class="g-kpis" style="--k:${r.length}">
          ${r.map(n=>c`<div class="g-kpi ${n.cls||""}"><span class="g-kpi-ic">${Ce(n.ic)}</span><b>${n.n}</b><span class="g-kpi-t">${n.t}</span>${n.sub?c`<small>${n.sub}</small>`:u}</div>`)}
        </div>
      </div>`}_gSplit(t,e){return e.length<2?u:c`<div class="g-split" role="img" aria-label="${t}: ${e.map(a=>`${a.name} ${a.n}`).join(", ")}">
        ${e.map(a=>c`<i class=${a.cls||""} style="flex:${a.n} 1 0;${a.style||""}" title="${a.name}: ${a.n}"></i>`)}
      </div>`}_gRow({name:t,sub:e="",n:a,max:s,pct:i=null,tile:r="",cls:n="",style:l=""}){return c`<div class="g-row ${r?"":"bare"} ${i!=null?"with-pct":""} ${n}" style=${l}>${r?c`<span class="g-tile">${Ce(r)}</span>`:u}
        <span class="g-name"><b>${t}</b>${e?c`<small>${e}</small>`:u}</span>
        <span class="g-n">${a}</span>
        <span class="g-bar"><i style="width:${Mo(a,s)}%"></i></span>
        ${i!=null?c`<span class="g-pct">${i}%</span>`:u}</div>`}_gMore(t,e){return t.more?c`<div class="g-more"><span class="g-more-t">+${W(t.more,e[0],e[1])}</span><span class="g-n">${t.moreN}</span></div>`:u}_gLists(t,e=this._hist){let a=fs(t),s=d=>_t(d.color,this._dark),i=d=>e&&e.listas&&e.listas[d.id]?e.listas[d.id].d7:0,r=d=>So(d.late,i(d)),n=Co(t.map(d=>({...d,d7:i(d)})),e&&e.listas?qo(Object.fromEntries(Object.entries(e.listas).map(([d,p])=>[d,p.d7]))):null),l=[...a.shown.map(d=>({name:d.name,n:d.n,style:s(d)})),...a.more?[{name:`+${W(a.more,"lista","listas")}`,n:a.moreN,cls:"k-rest"}]:[]];return this._gPanel("listas","list-checks","Por lista",c`${n.frase?this._gSinal(n.sinal,n.frase):u}${this._gSplit("Pendentes por lista",l)}
          ${a.shown.map(d=>this._gRow({name:d.name,sub:r(d),n:d.n,max:t[0].n,tile:d.icon,style:s(d),cls:d.late?"tem-late":""}))}
          ${this._gMore(a,["lista","listas"])}`)}_gPlaces(t,e,a,s,i,r=this._hist){let[n,l,d]=i;if(!s.rows.length)return this._gPanel(t,e,a,c`<p class="panel-lead g-empty">${l}</p>`);let p=fs(s.rows),h=r&&r.lugares?r.lugares[t==="rooms"?"comodos":"equipamentos"]:null,m=b=>h&&h[b.id]||0,f=Co(s.rows.map(b=>({...b,d7:m(b)})),qo(h));return this._gPanel(t,e,a,c`${f.frase?this._gSinal(f.sinal,f.frase):u}${p.shown.map(b=>this._gRow({name:b.name,sub:So(b.late,m(b),b.room||""),n:b.n,max:s.rows[0].n,cls:b.late?"tem-late":"",style:t==="rooms"?this._comodoCor(b.id):""}))}
          ${this._gMore(p,d)}
          ${s.none?c`<p class="g-foot">${n}: <b>${s.none}</b></p>`:u}`)}_gDue(t){let e=hs(t.map(i=>i.n)),a=Math.max(...t.map(i=>i.n)),s=Dn(t);return this._gPanel("prazos","calendar-clock","Por prazo",c`${this._gSinal(s.sinal,s.frase)}${this._gSplit("Pendentes por prazo",t.map(i=>({name:i.label,n:i.n,cls:`k-${i.key}`})))}
          ${t.map((i,r)=>this._gRow({name:i.label,n:i.n,max:a,pct:e[r],tile:i.icon,cls:`k-${i.key}`}))}`)}_gWho(t){let e=t.who.length?t.who[0].name+(t.who.length>1?` +${t.who.length-1}`:""):"",a=[{key:"house",name:"N\xF3s mesmos",n:t.house,icon:"house"},{key:"ext",name:"Servi\xE7o externo",n:t.ext,icon:"hard-hat",sub:e}].filter(r=>r.n),s=hs(a.map(r=>r.n)),i=In(t.late||0,!!t.prazos);return this._gPanel("quem","hard-hat","Quem faz",c`${i.frase?this._gSinal(i.sinal,i.frase):u}${this._gSplit("Quem faz",a.map(r=>({name:r.name,n:r.n,cls:`k-${r.key}`})))}
          ${a.map((r,n)=>this._gRow({name:r.name,sub:r.sub,n:r.n,max:Math.max(t.house,t.ext),pct:s[n],tile:r.icon,cls:`k-${r.key}`}))}`)}_histLoad(t=Date.now()){let e=this._visible().map(s=>s.id),a=e.join(",");this._histBusy||this._histIds===a&&t-this._histAt<6e4||(this._histBusy=!0,this.hass.callWS({type:"resolvia/historico/get",ids:e}).then(s=>{this._hist=s,this._histErro=""}).catch(s=>{this._histErro=he(s,"ResolvIA")}).finally(()=>{this._histBusy=!1,this._histAt=Date.now(),this._histIds=a,this.requestUpdate()}))}_histDeNovo(){this._histErro="",this._histAt=0,this.requestUpdate()}_gAinda(t){return c`<p class="panel-lead g-empty g-ainda">${Ce("hourglass")}<span>${t}</span></p>`}_gSinal(t,e){return c`<p class="g-sinal ${t}">${Ce(t==="ruim"?"triangle-alert":t==="bom"?"circle-check":"activity")}<span>${e}</span></p>`}_gAtrasadasTempo(t){let e=t.atrasadas;if(!e.pronto)return this._gPanel("atrasadas-tempo","activity","Atrasados ao longo do tempo",this._gAinda("O gr\xE1fico aparece com 1 semana de hist\xF3rico."));let a=e.serie,s=300,i=90,r=Math.max(1,...a.map(h=>h.n)),n=Eo(a[0].dia),l=Math.max(1,Eo(a[a.length-1].dia)-n),p=a.map(h=>[(Eo(h.dia)-n)/l*s,i-h.n/r*(i-6)-3]).map(([h,m])=>`${h.toFixed(1)},${m.toFixed(1)}`).join(" ");return this._gPanel("atrasadas-tempo","activity","Atrasados ao longo do tempo",c`${this._gSinal(e.sinal,e.frase)}
          <div class="g-linha ${e.sinal}" role="img" aria-label="Atrasados por dia: ${a.map(h=>`${Ke(h.dia)} ${h.n}`).join(", ")}">
            <span class="g-max">${r}</span>
            <svg viewBox="0 0 ${s} ${i}" preserveAspectRatio="none" aria-hidden="true">
              ${Fs`<polygon class="g-area" points="0,${i} ${p} ${s},${i}"></polygon><polyline class="g-traco" points=${p}></polyline>`}
            </svg>
          </div>
          <div class="g-eixo"><span>${Ke(a[0].dia)}</span><span>Hoje</span></div>`)}_gSemanas(t){let e=t.semanas;if(!e.pronto)return this._gPanel("semanas","chart-column","Criados \xD7 conclu\xEDdos por semana",this._gAinda("O gr\xE1fico aparece com 2 semanas de hist\xF3rico."));let a=Math.max(1,...e.serie.map(n=>Math.max(n.criadas,n.feitas))),s=n=>n?Math.max(4,Math.round(n/a*100)):0,i=e.serie.reduce((n,l)=>n+l.criadas,0),r=e.serie.reduce((n,l)=>n+l.feitas,0);return this._gPanel("semanas","chart-column","Criados \xD7 conclu\xEDdos por semana",c`${this._gSinal(e.sinal,e.frase)}
          <div class="g-cols" role="img" aria-label="Por semana: ${e.serie.map(n=>`at\xE9 ${Ke(n.ate)} ${n.criadas} criados e ${n.feitas} conclu\xEDdos`).join("; ")}">
            ${e.serie.map(n=>c`<div class="g-col">
                <div class="g-col-bars"><i class="k-criadas" style="height:${s(n.criadas)}%"></i><i class="k-feitas" style="height:${s(n.feitas)}%"></i></div>
                <small>${Ke(n.de)}</small>
              </div>`)}
          </div>
          <div class="g-leg"><span><i class="k-criadas"></i>Criados <b>${i}</b></span><span><i class="k-feitas"></i>Concluídos <b>${r}</b></span></div>
          <p class="g-foot">Criados conta também os repetidos que voltaram.</p>`)}_gIdades(t){let e=t.idades,a=e.faixas.filter(r=>r.n);if(!a.length)return u;let s=Math.max(...a.map(r=>r.n)),i=hs(a.map(r=>r.n));return this._gPanel("idades","hourglass","Idade dos itens pendentes",c`${e.frase?this._gSinal(e.sinal,e.frase):u}
          ${a.map((r,n)=>this._gRow({name:r.nome,n:r.n,max:s,pct:i[n],cls:`k-${r.key}`}))}
          ${e.desde?c`<p class="g-foot">Desde ${Ke(e.desde.dia)}: <b>${e.desde.n}</b> já estavam nas listas quando o app começou a contar.</p>`:u}`)}_gPessoas(t){let e=t.pessoas,a=e.linhas.map(i=>({name:i.nome,n:i.n,style:i.cor?_t(Vt(i.cor),this._dark):""}));if(!a.length)return this._gPanel("pessoas","users","Conclu\xEDdos por pessoa",this._gAinda("O gr\xE1fico aparece quando o app souber quem concluiu um item."));let s=fs(a);return this._gPanel("pessoas","users","Conclu\xEDdos por pessoa",c`<p class="g-lead">Nas últimas 4 semanas.</p>
          ${s.shown.map(i=>this._gRow({...i,max:a[0].n}))}
          ${this._gMore(s,["pessoa","pessoas"])}
          ${e.sem?c`<p class="g-foot">Sem saber quem: <b>${e.sem}</b></p>`:u}`)}_gRepetidas(t){let e=t.repetidas;if(!e.linhas.length)return this._gPanel("repetidas","repeat","Repetidos: em dia \xD7 atrasados",this._gAinda("O gr\xE1fico aparece quando um item que se repete for conclu\xEDdo."));let a=e.linhas.map(i=>({...i,n:i.ok+i.late+i.sem})),s=fs(a);return this._gPanel("repetidas","repeat","Repetidos: em dia \xD7 atrasados",c`${this._gSinal(e.sinal,e.frase)}
          ${s.shown.map(i=>c`<div class="g-row bare duo">
              <span class="g-name"><b>${i.nome}</b><small>${[i.ok?`${i.ok} em dia`:"",i.late?`${i.late} ${i.late===1?"atrasado":"atrasados"}`:"",i.sem?`${i.sem} sem prazo`:""].filter(Boolean).join(" \xB7 ")}</small></span>
              <span class="g-n">${i.n}</span>
              <span class="g-bar"><i class="k-feitas" style="width:${Mo(i.ok,i.n)}%"></i><i class="k-late" style="width:${Mo(i.late,i.n)}%"></i></span>
            </div>`)}
          ${this._gMore(s,["item","itens"])}
          <p class="g-foot">Nos últimos 90 dias.</p>`)}_renderCharts(){let t=this._semLista("chart-column");if(t)return c`<section class="page">${this._renderPageHead("Gr\xE1ficos",null,"lateral")}${t}</section>`;let e=this._chartsData(),a=this._hist,s={text:e.pending?`${W(e.pending,"pendente","pendentes")} em ${W(e.lists.length,"lista","listas")}`:"Nada pendente"},i={resumo:()=>e.pending?this._gResumo(e):u,"atrasadas-tempo":()=>a&&this._dueOn()?this._gAtrasadasTempo(a):u,semanas:()=>a?this._gSemanas(a):u,idades:()=>a&&e.pending?this._gIdades(a):u,listas:()=>e.pending?this._gLists(e.lists):u,rooms:()=>e.pending&&e.rooms?this._gPlaces("rooms","door-open","Por c\xF4modo",e.rooms,["Sem c\xF4modo","Nenhum item pendente com c\xF4modo.",["c\xF4modo","c\xF4modos"]]):u,equips:()=>e.pending&&e.equips?this._soBens()?this._gPlaces("equips","car","Por bens",e.equips,["Sem bem","Nenhum item pendente com bem.",["bem","bens"]]):this._gPlaces("equips","package","Por equipamento",e.equips,["Sem equipamento","Nenhum item pendente com equipamento.",["equipamento","equipamentos"]]):u,prazos:()=>e.pending&&e.due?this._gDue(e.due):u,pessoas:()=>a?this._gPessoas(a):u,repetidas:()=>a&&a.repetidas?this._gRepetidas(a):u,quem:()=>e.pending&&e.ext?this._gWho(e.ext):u},r=this._chartsHidden(),n=us(this._chartsPref("charts_order")).filter(h=>!r.has(h)).map(h=>i[h]()),l=!a&&Vd.some(h=>!r.has(h)&&this._chartsAvail(h)),d=l&&this._histErro,p=r.size>0&&!l&&n.every(h=>h===u);return c`<section class="page">
        ${this._renderPageHead("Gr\xE1ficos",s,"lateral")}
        ${d?we(`Alguns gr\xE1ficos n\xE3o abriram. ${this._histErro}`,()=>this._histDeNovo()):u}
        ${e.pending?p?wo():c`${this._dobrarTudo(".g-grid > .panel > .mais-head")}<div class="g-grid">${n}</div>`:c`<div class="panel">
                <div class="empty">
                  <div class="em-icon">${Ce("chart-column")}</div>
                  <h3>Nada pendente</h3>
                </div>
              </div>
              ${a?c`<div class="g-grid">${n}</div>`:u}`}
        ${""}
        ${e.pending||a?c`<button class="add-line now-order" @click=${()=>this._openSheet("graficos")}>${Ce("sliders-horizontal")}Ordem dos cartões</button>`:u}
      </section>`}},Nn=`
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
`;var Kd=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X["list-checks"])}</svg>`,vs=o=>String(o).padStart(2,"0"),bs=o=>`${o.getFullYear()}-${o.getMonth()}-${o.getDate()}`;function Xd(o,t=new Date){let e=new Date(o&&o.em);if(!o||Number.isNaN(e.getTime()))return"";let a=new Date(t.getFullYear(),t.getMonth(),t.getDate()-1),s=bs(e)===bs(t)?"hoje":bs(e)===bs(a)?"ontem":`em ${vs(e.getDate())}/${vs(e.getMonth()+1)}`;return`${o.cliente} usou ${s} \xE0s ${vs(e.getHours())}:${vs(e.getMinutes())}.`}var jn=o=>class extends o{async _loadCorreria(){if(!(!this.hass||!this.hass.resolvia)){try{this._correria=await this.hass.callWS({type:"resolvia/correria/get"})}catch{this._correria=null}this.requestUpdate()}}async _setCorreria(t){this._haptic("light"),await this._saveAppPrefs({correria_on:t?!0:null}),await this._loadCorreria(),this._aiOn()&&await Promise.all([this._refreshAi(),this._loadVoice()])}_renderCorreriaPanel(){if(!this.hass.resolvia)return u;let t=this._app("correria_on",!1)===!0,e=Xd(this._correria&&this._correria.ultimo);return c`<div class="panel" id="correria">
        ${this._secHead("zap","CorrerIA")}
        <div class="row switch-row">
          <div class="grow"><div class="label">${Kd("zap","lbl-ic")}Usar com o CorrerIA</div><div class="hint" style="white-space:normal">Veja e mude as suas listas pela Conversa do CorrerIA, pelo WhatsApp ou por outra IA.</div></div>
          <label class="switch"><input type="checkbox" switch role="switch" .checked=${t} @change=${a=>this._setCorreria(a.target.checked)} aria-label="Usar com o CorrerIA" /><span class="track"></span></label>
        </div>
        ${t?c`<div class="sub-op"><div class="sub-box"><div class="ai-state ${e?"ok":""}"><span class="dot"></span><div>${e?c`<b>${e}</b>`:c`<b>Nenhum pedido</b><span>Faça um pedido na Conversa do CorrerIA.</span>`}</div></div></div></div>`:u}
      </div>`}};var Hn=["janeiro","fevereiro","mar\xE7o","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"],Bn=["D","S","T","Q","Q","S","S"],Qd=["domingo","segunda","ter\xE7a","quarta","quinta","sexta","s\xE1bado"],Jd=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],Re=o=>String(o).padStart(2,"0"),Un=(o,t,e)=>`${o}-${Re(t)}-${Re(e)}`;function Vn(o,t=new Date){return/^\d{4}-\d{2}/.test(o||"")?o.slice(0,7):`${t.getFullYear()}-${Re(t.getMonth()+1)}`}function Oo(o,t){let[e,a]=o.split("-").map(Number),s=new Date(e,a-1+t,1);return`${s.getFullYear()}-${Re(s.getMonth()+1)}`}function To(o){let[t,e]=o.split("-").map(Number),a=Hn[e-1];return`${a.charAt(0).toUpperCase()}${a.slice(1)} de ${t}`}function Zd(o){let[t,e,a]=o.split("-").map(Number);return`${Qd[new Date(t,e-1,a).getDay()]}, ${a} de ${Hn[e-1]} de ${t}`}function tp(o,t=0){let[e,a]=o.split("-").map(Number),s=(new Date(e,a-1,1).getDay()-t+7)%7,i=new Date(e,a,0).getDate(),r=Array.from({length:s},()=>null);for(let n=1;n<=i;n++)r.push(Un(e,a,n));for(;r.length%7;)r.push(null);return r}function Wn({icon:o,month:t,value:e,today:a,onPick:s,onMonth:i,min:r="",max:n="",weekStart:l=0,months:d=!1,onMonths:p=null}){let[h]=t.split("-").map(Number),m=g=>(!r||g>=r)&&(!n||g<=n),f=(g,w,q)=>c`<button type="button" class="icon-btn cal-nav" aria-label=${w} ?disabled=${!q} @click=${()=>i(Oo(t,g))}>${o(g<0?"chevron-left":"chevron-right")}</button>`;if(d&&p){let g=w=>(!n||`${h}-${Re(w+1)}-01`<=n)&&(!r||Un(h,w+1,new Date(h,w+1,0).getDate())>=r);return c`<div class="cal" role="group" aria-label="Escolher o mês">
      <div class="cal-head">
        ${f(-12,"Ano anterior",!r||Number(r.slice(0,4))<h)}
        <button type="button" class="cal-title" aria-label="Voltar aos dias" @click=${()=>p(!1)}>${h}</button>
        ${f(12,"Pr\xF3ximo ano",!n||Number(n.slice(0,4))>h)}
      </div>
      <div class="cal-months">
        ${Jd.map((w,q)=>{let $=`${h}-${Re(q+1)}`,O=!!e&&e.slice(0,7)===$;return c`<button type="button" class="cal-month ${O?"on":""} ${a&&a.slice(0,7)===$?"today":""}" aria-pressed=${O?"true":"false"} ?disabled=${!g(q)} @click=${()=>(i($),p(!1))}>${w}</button>`})}
      </div>
    </div>`}let b=Oo(t,-1),y=`${b}-${Re(new Date(Number(b.slice(0,4)),Number(b.slice(5,7)),0).getDate())}`,_=`${Oo(t,1)}-01`;return c`<div class="cal" role="group" aria-label="Escolher a data">
    <div class="cal-head" data-month=${t}>
      ${f(-1,"M\xEAs anterior",!r||y>=r)}
      ${p?c`<button type="button" class="cal-title" aria-live="polite" aria-label=${`${To(t)}: escolher o m\xEAs`} @click=${()=>p(!0)}>${To(t)}</button>`:c`<b class="cal-title" aria-live="polite">${To(t)}</b>`}
      ${f(1,"Pr\xF3ximo m\xEAs",!n||_<=n)}
    </div>
    <div class="cal-grid">
      ${Bn.map((g,w)=>c`<span class="cal-wd" aria-hidden="true">${Bn[(w+l)%7]}</span>`)}
      ${tp(t,l).map(g=>g?c`<button type="button" class="cal-day ${g===e?"on":""} ${g===a?"today":""}" data-d=${g} aria-pressed=${g===e?"true":"false"} aria-current=${g===a?"date":u} aria-label=${Zd(g)} ?disabled=${!m(g)} @click=${()=>s(g)}>${Number(g.slice(8))}</button>`:c`<span class="cal-gap"></span>`)}
    </div>
  </div>`}var Yn=`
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
`;var _s=o=>String(o).padStart(2,"0"),ep=o=>`${o.getFullYear()}-${_s(o.getMonth()+1)}-${_s(o.getDate())}`,ze=(o,t)=>new Date(o.getFullYear(),o.getMonth(),o.getDate()+t),xs=o=>[...String(o||"")].map(t=>(e=>e.length===t.length?e:t)(t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase())).join(""),Io=["domingo","segunda","terca","quarta","quinta","sexta","sabado"],Qn=["janeiro","fevereiro","marco","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"],Jn={um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,quinze:15,vinte:20,trinta:30},ap=`\\d{1,2}|${Object.keys(Jn).join("|")}`,Gn=`${Qn.join("|")}|jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez`,sp=o=>/^\d/.test(o)?Number(o):Qn.findIndex(t=>t.startsWith(o.slice(0,3)))+1,Zn="(?<![\\p{L}\\d/])",Ro="(?![\\p{L}\\d/]|[-,.:]\\d)",tl=new RegExp("(?<![\\p{L}\\d])(?:(?:(?:ate|para|pra|pro)(?: [oa])?|n[oa]|em|nest[ea]|ness[ea]|est[ea]|ess[ea]) +){1,2}$","u"),Kn=/(?:^|[^\p{L}\d])(?:d[eao]s?|tod[ao]s?(?: [oa]s?)?|cada|[ao]s?|u(?:m|ma)|e|ou|entre|desde|menos|exceto|pel[ao]s?|sem|dest[ea]|dess[ea])[ ,]+$/u,op=new RegExp("^(?:$|\\s*[,.;:!?)\u2013\u2014-]|\\s+(?:as? \\d|\\d{1,2}(?:h|:\\d)|ao meio|ate |de (?:manha|tarde|noite)|a (?:tarde|noite)|cedo|com |para |pra |n[oa] |em |sem falta|\\p{L}{2,}(?:ar|er|ir)(?![\\p{L}])))","u"),Xn=new RegExp(`^ +(?:e|ou|a|ate|ao?) +(?:o? *dia +)?(?:\\d|amanha|${Io.join("|")})`,"u"),el="(?:(?:da|de|a) (manha|tarde|noite|madrugada))",ip=[["depois de amanha",(o,t)=>ze(t,2)],["amanha",(o,t)=>ze(t,1)],["hoje(?! em dia)",(o,t)=>t],[`(?:proxim[oa] )?(${Io.join("|")})([- ]feira)?( que vem| proxim[oa])?`,(o,t,{antes:e,depois:a})=>{let s=Io.indexOf(o[1]);return!(o[2]||o[3]||o[0].startsWith("proxim"))&&!(op.test(a)&&(e.trim()||s===0||s>=5||/^\s*[,:–—-]/.test(a)))&&s%6!==0?null:ze(t,(s-t.getDay()+7)%7||7)}],[`dia (\\d{1,2})(?:(?:/| de )(\\d{1,2}|${Gn})(?:(?:/| de )(\\d{4}|\\d{2}))?)?`,(o,t)=>{if(o[2])return Po(o[1],o[2],o[3],t);let e=Number(o[1]);if(e<1||e>31)return null;for(let a=0;a<3;a++){let s=new Date(t.getFullYear(),t.getMonth()+a,e);if(s.getDate()===e&&s>=t)return s}return null}],["(\\d{1,2})/(\\d{1,2})(?:/(\\d{4}|\\d{2}))?",(o,t,{antes:e})=>o[2].length===2||o[3]||tl.test(e)||Number(o[1])>12&&o[0]!=="24/7"?Po(o[1],o[2],o[3],t):null],[`(\\d{1,2}|primeiro)[o\xBA\xB0]? de (${Gn})(?: de (\\d{4}))?`,(o,t)=>Po(o[1]==="primeiro"?1:o[1],o[2],o[3],t)],[`daqui (?:a |ha )?(${ap}) (dias?|semanas?|mes(?:es)?)`,(o,t)=>{let e=Jn[o[1]]||Number(o[1]);if(!e)return null;if(!o[2].startsWith("mes"))return ze(t,e*(o[2][0]==="s"?7:1));let a=new Date(t.getFullYear(),t.getMonth()+e+1,0);return new Date(a.getFullYear(),a.getMonth(),Math.min(t.getDate(),a.getDate()))}],["semana que vem|proxima semana",(o,t)=>ze(t,(8-t.getDay())%7||7)],["mes que vem|proximo mes",(o,t)=>new Date(t.getFullYear(),t.getMonth()+1,1)],["(?:proximo )?fi(?:m|nal) de semana",(o,t)=>t.getDay()===0?t:ze(t,6-t.getDay())],["fi(?:m|nal) do mes",(o,t)=>new Date(t.getFullYear(),t.getMonth()+1,0)]].map(([o,t])=>[new RegExp(`${Zn}(?:${o})${Ro}`,"gu"),t]);function Po(o,t,e,a){let s=Number(o),i=sp(String(t));if(i<1||i>12||s<1)return null;let r=n=>(l=>l.getDate()===s?l:null)(new Date(n,i-1,s));if(e)return(n=>n&&n>=a?n:null)(r(Number(e)+(Number(e)<100?2e3:0)));for(let n=0;n<9;n++){let l=r(a.getFullYear()+n);if(l&&l>=a)return l}return null}var zo=`(\\d{1,2})(?:(?: ?h(?:oras?|s)?|:)(\\d{2})?(?:min)?)?( e meia)?(?: ${el})?`,rp=new RegExp(`^(?: ${el}| cedo)?,? +(?:(?:ate )?(as? )?${zo}|(?:ao |ate o? ?)?(meio[- ]dia))${Ro}`,"u"),np=new RegExp(`(?:^|(?<=[^\\p{L}\\d]))(?:ate )?(?:as? ${zo}|(?:ao )?(meio[- ]dia)),?(?: +d[eao])? +$`,"u"),lp=new RegExp(`${Zn}(?:ate )?(?:as? ${zo}|(?:ao|ate o?) ?(meio[- ]dia))${Ro}`,"gu");function Do([o,t,e,a,s],i){if(s)return{hora:"12:00",escrita:!0};let r=Number(o),n=e?30:Number(t||0);return o==null||r>23||n>59?null:(((a==="tarde"||a==="noite")&&r<12||!a&&r>=1&&r<=5&&o.length===1)&&(r+=12),{hora:`${_s(r)}:${_s(n)}`,escrita:!!(t||e||a||/\d ?h|\d:/.test(i))})}function cp(o,t,e){let a=`${o.slice(0,t)} ${o.slice(e)}`.replace(/\s+/g," ").replace(/ ([,.;:!?])/g,"$1").replace(/,+([.;:!?])/g,"$1").replace(/^[\s,;:.–—-]+|[\s,;:–—-]+$/g,"");return t===0||!o.slice(0,t).trim()?a.charAt(0).toUpperCase()+a.slice(1):a}function Fo(o,{now:t=new Date,hora:e=!0,nao:a=""}={}){let s=String(o||""),i=xs(s);if(i.length!==s.length)return null;let r=new Date(t.getFullYear(),t.getMonth(),t.getDate()),n=null,l=!0,d=(p,h,m,f)=>{let b=cp(s,p,h),y=s.slice(p,h),_=xs(a);if(!new RegExp("\\p{L}{2}","u").test(b)||_&&(xs(y).includes(_)||_.includes(xs(y))))return void(l=!1);(!n||h>n.fim||h===n.fim&&p<n.ini)&&(n={ini:p,fim:h,trecho:y,date:ep(m),time:f,nome:b})};for(let[p,h]of ip)for(let m of i.matchAll(p)){let f=m.index,b=f+m[0].length,y=i.slice(b);if(Xn.test(y))continue;let _=h(m,r,{antes:i.slice(0,f),depois:y});if(!_)continue;let g=null,w=i.slice(0,f).match(tl);w&&(f-=w[0].length);let q=e&&i.slice(0,f).match(np),$=q&&Do(q.slice(1),q[0]);if($&&$.escrita)[f,g]=[q.index,$.hora];else if(Kn.test(i.slice(0,f)))continue;let O=!g&&e&&y.match(rp),M=O&&Do([O[3],O[4],O[5],O[6]||O[1],O[7]],O[0]);M&&(M.escrita||O[2])&&([b,g]=[b+O[0].length,M.hora]),d(f,b,_,g)}if(n||!e||!l)return n;for(let p of i.matchAll(lp)){let h=Do(p.slice(1),p[0]),m=i.slice(0,p.index);if(!h||!h.escrita||Kn.test(m)||/\d\s?h?\s*$/.test(m)||/^a (?!1(?:h|:))/.test(p[0])||Xn.test(i.slice(p.index+p[0].length)))continue;let[f,b]=h.hora.split(":").map(Number),y=t.getHours()*60+t.getMinutes()>=f*60+b;d(p.index,p.index+p[0].length,ze(r,y?1:0),h.hora)}return n}function al(o,t,e){if(!e)return o`<div class="marca-fundo" aria-hidden="true"></div>`;let a=String(t||"");return o`<div class="marca-fundo" aria-hidden="true">${a.slice(0,e.ini)}<mark>${a.slice(e.ini,e.fim)}</mark>${a.slice(e.fim)} </div>`}var sl=o=>{let t=o.target.previousElementSibling;t&&(t.scrollTop=o.target.scrollTop)},ol=({cor:o,fundo:t,canto:e,letra:a="16px",peso:s="inherit"})=>`
  .com-marca { position: relative; display: grid; border-radius: ${e}; background: ${t}; }
  .com-marca > textarea, .field .com-marca > textarea { position: relative; background: transparent; }
  .marca-fundo {
    position: absolute;
    inset: 0;
    padding: 12px 14px;
    border: 1.5px solid transparent;
    font-size: ${a};
    font-weight: ${s};
    line-height: 1.4;
    white-space: pre-wrap;
    overflow-wrap: break-word;
    hyphens: manual;
    overflow: hidden;
    color: transparent;
    pointer-events: none;
  }
  .marca-fundo mark { color: transparent; border-radius: 4px; background: ${o}; box-shadow: 0 0 0 2px ${o}; }
  /* o Safari do iPhone p\xF5e 3 px a mais dos lados dentro de um campo de texto */
  @supports (-webkit-touch-callout: none) {
    .marca-fundo { padding-inline: 17px; }
  }
  .marca-acao { width: 100%; }
  .marca-acao > span { flex: 1; min-width: 0; text-align: left; }
`;var dp=/^\/(minhas-listas|buscar|mais|listas|graficos|relatorio|sobre|config(\/(integracoes|dados|aparencia|opcoes))?|lista\/todo\.[^/]+)$/,Lo="2.188.0",il="resolvia.theme",No="resolvia.prefs",jo="resolvia.lastList",rl="resolvia.relatorioItens",v=(o,t="")=>c`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rt(X[o]||X["list-checks"])}</svg>`,nl={Agora:"clock",Tarefas:"square-check-big",Cat\u00E1logo:"list-todo",Mais:"ellipsis",Listas:"list-checks",Gr\u00E1ficos:"chart-column",Configura\u00E7\u00F5es:"settings-2",Sobre:"info",Relat\u00F3rio:"clipboard-list"},ft={get(o,t){try{let e=localStorage.getItem(o);return e==null?t:JSON.parse(e)}catch{return t}},set(o,t){try{localStorage.setItem(o,JSON.stringify(t))}catch{}}},pp=new Set(["item","customize","bulk","lista","import","crono"]),ll=[{days:1,label:"Todo dia"},{days:2,label:"2 dias"},{days:3,label:"3 dias"},{days:7,label:"1 semana"},{days:14,label:"2 semanas"},{days:30,label:"1 m\xEAs"}],hp=[{id:"nao",label:"N\xE3o",ic:"x"},{id:"depois",label:"Depois de concluir",ic:"repeat"},{id:"semana",label:"Dias da semana",ic:"calendar-days"},{id:"mes",label:"Todo m\xEAs",ic:"calendar"},{id:"ano",label:"Todo ano",ic:"calendar-clock"},{id:"meses",label:"De meses em meses",ic:"clock-fading"}],up=["D","S","T","Q","Q","S","S"],cl=o=>`${W(o,"item precisa","itens precisam")} de aten\xE7\xE3o`,dl="resolvia-fechadas",pl="resolvia-lado-curto",hl=o=>{if(!o)return"";let t=o.querySelector(":scope > .mais-head h2");return o.id||o.dataset&&o.dataset.card||(t?t.textContent.trim():"")},ul="resolvia-campos",mp={Nota:"Observa\xE7\xF5e",Repetir:"Repete"},ml="resolvia-mais-detalhes",fl="resolvia-incluir-fechado",gl="resolvia-relatorio-filtros-fechado",vl="resolvia-buscar-agrupar",bl="resolvia-agrupar-fechado",xl="resolvia-lista-agrupar",_l="resolvia-lista-agrupar-fechado",wl="resolvia-lista-grupos",yl="resolvia-listas-agrupar",$l="resolvia-listas-agrupar-fechado",kl="resolvia-listas-grupos",fp="resolvia-busca-quem",gp=["/graficos","/relatorio"],Al=o=>{let t=o&&o.querySelector(":scope > .flabel");return t?t.textContent.trim().replace(/\s*\(.*\)$/,"").replace(/s$/,""):""},vp=(o="")=>/^Apagar/.test(o)?"trash":/^Restaurar/.test(o)?"archive-restore":/^Importar/.test(o)?"upload":/^Limpar/.test(o)?"brush-cleaning":/^Desligar/.test(o)?"toggle-right":"circle-alert",Bo=o=>({Hoje:"sun",Amanh\u00E3:"sunrise",Ontem:"undo-2"})[o]||"calendar-days",wa=["listas","graficos","relatorio","config","sobre"],se="08:00",Sl=o=>`<style>p{margin:16px 0;color:var(--rv-text-2,#888)}</style><p>${o}</p>`,Ho=class extends xr(Ir(dr(Wi(ji(En(vr(Ni(zi(Ii(jn(Ln(Tn(Cn(qn(fr(vn($r(un(_e))))))))))))))))))){static properties={_ladoCurto:{state:!0},_photoView:{state:!0},_fotoNao:{state:!0},_busca:{state:!0},_sair:{state:!0},hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},panel:{attribute:!1},_items:{state:!0},_prefs:{state:!0},_path:{state:!0},_alertPeople:{state:!0},_people:{state:!0},_sheet:{state:!0},_form:{state:!0},_toast:{state:!0},_query:{state:!0},_sideQ:{state:!0},_falta:{state:!0},_searchDone:{state:!0},_searchRooms:{state:!0},_searchEquips:{state:!0},_searchExt:{state:!0},_theme:{state:!0},_doneOpen:{state:!0},_sel:{state:!0},_bsel:{state:!0},_rules:{state:!0},_cam:{state:!0},_rooms:{state:!0},_rulesOk:{state:!0},_pts:{state:!0},_aiState:{state:!0},env:{attribute:!1}};static styles=[Qr,Pi,Et(ln),Et(hn),Et(ur),Et(kn),Et(Nn),Et(Yn),Et(ol({cor:"var(--rv-accent-soft)",fundo:"var(--rv-bg)",canto:"var(--rv-r-ctl)"})),Et(Di),Et(Ri),Et(Li),Et(Bi),Et(Ui),Et(pr)];constructor(){super(),this._busca={},this._searchShut=new Set,this._incluirShut=je(ft.get(fl)),this._agruparShut=je(ft.get(bl)),this._searchWho=null,ft.set(fp,null),this._items=new Map,this._subs=new Map,this._polling=new Set,this._recent=new Map,this._prefs={lists:{},app:{}},this._prefsLoaded=!1,this._prefsRemote=!1,this._janelaLer(),this._prefsPronto=new Promise(t=>{this._prefsFim=t}),this._path=history.state&&history.state.rvPath||"",this._sheet=null,this._form=null,this._toast=null,this._query="",this._searchDone=!1,this._searchRooms=!0,this._searchEquips=!0,this._searchExt=!0,this._theme=ft.get(il,"auto"),this._doneOpen={},this._lastTodoStates=null,this._L=[],this._rules=[],this._cam=null,this._rulesOk=!1,this._rulesUnsub=null,this._dataUnsub=null,this._aiState=null,this._aiAt=0,this.env=null,this._onPopState=this._onPopState.bind(this),this._onResize=this._checkHeight.bind(this),this._mql=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null,this._onScheme=()=>this.requestUpdate()}connectedCallback(){super.connectedCallback(),this._ladoCurto=ft.get(pl,!1)===!0,this.toggleAttribute("lado-curto",this._ladoCurto),Vr(),this._today=new Date().toDateString(),this._dayTimer=setInterval(()=>{let t=new Date().toDateString();t!==this._today&&(this._today=t,this.requestUpdate())},6e4),window.addEventListener("popstate",this._onPopState),window.addEventListener("resize",this._onResize),window.addEventListener("keydown",this._onKey),this._mql&&this._mql.addEventListener&&this._mql.addEventListener("change",this._onScheme),this.hass&&this._syncSubscriptions()}_onKey=t=>{if(t.key!=="/"||t.ctrlKey||t.metaKey||t.altKey||this._sheet)return;let e=t.composedPath&&t.composedPath()[0]||t.target;if(e&&e.closest&&e.closest("input, textarea, select, [contenteditable]"))return;t.preventDefault();let a=this.renderRoot,s=a&&a.querySelectorAll?[...a.querySelectorAll(".page .search-box input, .page .busca-rapida input")].find(i=>i.offsetWidth):null;s?s.focus():this._toSearch()};_toSearch(){this._focusSearch=!0,this._view().name==="search"?this._focusSearchBox():this._go("/buscar")}_focusSearchBox(){let t=this.renderRoot&&this.renderRoot.querySelector("input[data-q='buscar']");if(t){this._focusSearch=!1,t.focus({preventScroll:!0});try{t.setSelectionRange(t.value.length,t.value.length)}catch{}}}disconnectedCallback(){super.disconnectedCallback(),this._stopHaPath&&this._stopHaPath(),this._stopTeclas&&this._stopTeclas(),this._bsel=null,this._sel=null,clearInterval(this._dayTimer),window.removeEventListener("popstate",this._onPopState),window.removeEventListener("resize",this._onResize),window.removeEventListener("keydown",this._onKey),this._mql&&this._mql.removeEventListener&&this._mql.removeEventListener("change",this._onScheme);for(let[,t]of this._subs)this._unsub(t);this._subs.clear();for(let[,t]of this._recent)clearTimeout(t);this._recent.clear(),clearTimeout(this._toastTimer),this._stopStream(),this._rulesUnsub&&this._rulesUnsub.then(t=>t&&t()).catch(()=>{}),this._rulesUnsub=null,this._dataUnsub&&this._dataUnsub.then(t=>t&&t()).catch(()=>{}),this._dataUnsub=null,clearTimeout(this._dadosTimer)}shouldUpdate(t){if(t.size!==1||!t.has("hass"))return!0;let e=t.get("hass");if(!e||!this.hass||e.themes!==this.hass.themes||e.entities!==this.hass.entities||e.devices!==this.hass.devices||e.user!==this.hass.user||e.connected!==this.hass.connected||e.ha!==this.hass.ha||e.dados!==this.hass.dados)return!0;let a=Object.keys(this.hass.states).filter(i=>i.startsWith("todo.")),s=Object.keys(e.states).filter(i=>i.startsWith("todo."));return a.length!==s.length?!0:a.some(i=>e.states[i]!==this.hass.states[i])}willUpdate(t){if(t.has("route")&&this.route&&(this._path=this.route.path||""),this._bsel&&this._bsel.path!==this._path&&(this._bsel=null),this._sel&&this._sel.path!==this._path&&(this._sel=null),t.has("hass")&&this.hass){this._dados=this.hass.dados,this._prefsLoaded||(this._prefsLoaded=!0,this._loadPrefs(),this._loadPoints(),this._loadRooms(),this._loadExternal(),this._loadPassos(),this._loadPhotos()),this._filaAberta||(this._filaAberta=!0,this._filaDepois(1500)),!this._rulesUnsub&&this.isConnected&&this._subscribeRules(),!this._dataUnsub&&this.isConnected&&this._subscribeData(),!this._voiceAsked&&this.hass.resolvia&&this.hass.resolvia.voiceStatus&&(this._voiceAsked=!0,this._loadVoice()),this._syncSubscriptions();let e=t.get("hass");this._refreshPolled(e),e&&e.ha===!1&&this.hass.ha&&(this._refreshAi(),this._loadVoice(!0)),e&&(e.ha===!1&&this.hass.ha||e.connected===!1&&this.hass.connected)&&this._voltou()}this._dark=this._isDark(),this._L=this.hass?this._computeLists():[]}_dadosEntendido(){return this._data().entendi()}_markTabs(){let t=this.renderRoot&&this.renderRoot.querySelector(".tabs-wrap > .more-tabs");if(t&&(t.parentElement.classList.toggle("tem-esq",t.scrollLeft>2),t.parentElement.classList.toggle("tem-dir",t.scrollLeft+t.clientWidth<t.scrollWidth-2),window.ResizeObserver&&(!this._tabsRo||this._tabsRo.t!==t))){this._tabsRo&&this._tabsRo.ro.disconnect();let e=new ResizeObserver(()=>this._markTabs());e.observe(t),t.querySelectorAll("button").forEach(a=>e.observe(a)),this._tabsRo={t,ro:e}}}updated(t){this.toggleAttribute("dark",this._dark),this._overSync(),this._buscaConfig(),this._cfgPares(),this._realcarDepois(this._query),this._markTabs(),this._applyFolds(),this._applyFieldFolds(),requestAnimationFrame(()=>ks(this.renderRoot)),this._chatAfterRender(),this._repLoad(),this._janelaVer();let e=this._view();if(e.name==="graficos"&&this.hass&&this._histLoad(),e.old!=null&&t.has("_path")){this._go(e.old,!0,history.state&&history.state.rvUp?{rvUp:!0}:null);return}if(t.has("_path")&&e.name==="config"){let a=this.renderRoot.querySelector(".more-tabs"),s=a&&a.querySelector("button.on");if(s){let r=s.offsetLeft,n=r+s.offsetWidth;r<a.scrollLeft?a.scrollLeft=r-8:n>a.scrollLeft+a.clientWidth&&(a.scrollLeft=n-a.clientWidth+8)}let i=this._configTab();i==="integracoes"&&(this._refreshAi(!1),this._loadPoints(),this._loadRooms(),this._loadExternal(),this._loadPassos(),this._loadPhotos(),this._loadUsage(),this._loadCorreria()),i==="dados"&&this._loadBackups()}t.has("_path")&&e.name==="sobre"&&this._loadNovidades(),t.has("_path")&&this._view().name!=="search"&&(this._openRoom=""),t.has("_path")&&this._view().name==="search"&&this._searchShut.size&&(this._searchShut.clear(),this.requestUpdate()),this._view().name==="search"&&(this._focusSearch||t.has("_path")&&window.matchMedia&&window.matchMedia("(hover: hover) and (pointer: fine)").matches)&&this._focusSearchBox(),this._view().name==="home"&&Date.now()-(this._suggestAt||0)>6e4&&this._loadSuggest()}_closedCards(){if(!this._fechadas)try{this._fechadas=new Set(JSON.parse(localStorage.getItem(dl)||"[]"))}catch{this._fechadas=new Set}return this._fechadas}_applyFolds(){let t=this.renderRoot;if(!t||!t.querySelectorAll)return;let e=this._closedCards();for(let a of t.querySelectorAll(".panel > .mais-head")){let s=a.parentElement,i=hl(s);if(!i)continue;let r=e.has(i)!==s.hasAttribute("data-inicio-fechado")&&!s.classList.contains("buscando");s.classList.add("dobra"),s.classList.toggle("fechada",r),a.setAttribute("role","button"),a.setAttribute("tabindex","-1"),a.setAttribute("aria-expanded",r?"false":"true")}}_closedFields(){if(!this._camposFechados)try{this._camposFechados=new Set(JSON.parse(localStorage.getItem(ul)||"[]").map(t=>mp[t]||t))}catch{this._camposFechados=new Set}return this._camposFechados}_applyFieldFolds(){let t=this.renderRoot;if(!t||!t.querySelectorAll)return;let e=this._closedFields();for(let a of t.querySelectorAll(".sheet .field")){let s=a.querySelector(":scope > .flabel");if(!s||!a.querySelector(":scope > .chip-row, :scope > .eq-pick, :scope > .tag-swatches, :scope > .icon-grid, :scope > .opt-rows, :scope > .seg, :scope > textarea[data-fold], :scope > .passos-linhas"))continue;let i=Al(a);if(!i)continue;let r=e.has(i);a.classList.add("dobravel"),a.classList.toggle("shut",r),s.setAttribute("role","button"),s.setAttribute("tabindex","-1"),s.setAttribute("aria-expanded",r?"false":"true")}ks(t)}_toggleField(t){let e=Al(t.parentElement);if(!e)return;let a=this._closedFields();a.has(e)?a.delete(e):a.add(e);try{localStorage.setItem(ul,JSON.stringify([...a]))}catch{}this._haptic("light"),this._applyFieldFolds()}_toggleFold(t){let e=hl(t.parentElement);if(!e)return;let a=this._closedCards();a.has(e)?a.delete(e):a.add(e);try{localStorage.setItem(dl,JSON.stringify([...a]))}catch{}this._haptic("light"),window.semPular.segurar(t),this._applyFolds(),window.semPular.acertar()}firstUpdated(){this._checkHeight(),this._stopTeclas&&this._stopTeclas(),this._stopTeclas=window.tecladoComputador({raiz:()=>this.renderRoot,realce:!1,janelas:".sheet, .sair-caixa, .photo-view",adicionar:".tab.fab"}),window.dobrarTudo.observar(this.renderRoot,{janelas:[{janela:".sheet",cabeca:".sheet-head",cabecas:".field > .flabel[aria-expanded], .det-linha"}]}),this.renderRoot.addEventListener("dobrartudo-todas",s=>{this._cfgTodas=!!s.detail.liga,this.requestUpdate(),s.detail.espera=this.updateComplete}),window.semCorte&&window.semCorte.observar(this.renderRoot,{botoes:".seg > button, .btn, .pick, .chip"}),window.abaNova.ligar(this.renderRoot);let t=s=>{let i=s.target.closest&&s.target.closest(".panel.dobra > .mais-head");return i&&!s.target.closest("button, a, input, select, textarea, label")?i:null},e=s=>s.target.closest&&s.target.closest(".sheet .field.dobravel > .flabel")||null;if(this.renderRoot.addEventListener("click",s=>{let i=t(s);i&&this._toggleFold(i);let r=e(s);r&&this._toggleField(r)}),this.renderRoot.addEventListener("keydown",s=>{if(s.key!=="Enter"&&s.key!==" ")return;let i=t(s),r=!i&&e(s);!i&&!r||(s.preventDefault(),i?this._toggleFold(i):this._toggleField(r))}),this._janela){this._janelaComeca();return}let a=Ko();a&&!this._inHA()&&this._go(a,a==="/prazos"),this._openRoom=Go(),this._openRoom&&(this._searchGroup="comodo"),this._inHA()||(this._stopHaPath=Xo(s=>{let i=Qo(s)||(s==="/agora"?{path:"",room:""}:dp.test(s)?{path:s,room:""}:null);if(i){if(i.novo)return void this._novoPeloCaminho(i.novo);i.room&&(this._openRoom=i.room,this._searchGroup="comodo"),(i.room?this._view().name!=="search"||this._path!==i.path:this._path!==i.path)?this._go(i.path):this.requestUpdate()}}))}_checkHeight(){if(this.hasAttribute("vh"))return;let t=this.getBoundingClientRect().height;(t>window.innerHeight+4||t<100)&&this.setAttribute("vh","")}_isDark(){return this._theme==="dark"?!0:this._theme==="light"?!1:this.hass&&this.hass.themes&&typeof this.hass.themes.darkMode=="boolean"?this.hass.themes.darkMode:!!(this._mql&&this._mql.matches)}_todoIds(){return Object.keys(this.hass.states).filter(t=>t.startsWith("todo."))}_syncSubscriptions(){if(!this.hass||!this.hass.connection||!this.isConnected)return;let t=this._todoIds();for(let e of t)this._subs.has(e)||this._subscribe(e);for(let[e,a]of[...this._subs])if(!t.includes(e)){this._unsub(a),this._subs.delete(e),this._polling.delete(e);let s=new Map(this._items);s.delete(e),this._items=s}}_subscribe(t){let e=this.hass.connection.subscribeMessage(a=>this._setItems(t,a&&a.items||[]),{type:"todo/item/subscribe",entity_id:t}).catch(()=>(this._polling.add(t),this._fetchItems(t),null));this._subs.set(t,e)}_unsub(t){Promise.resolve(t).then(e=>typeof e=="function"&&e()).catch(()=>{})}async _fetchItems(t){try{let e=await this.hass.callWS({type:"todo/item/list",entity_id:t});this._setItems(t,e&&e.items||[])}catch{this._setItems(t,this._items.get(t)||[])}}_refreshPolled(t){if(!(!t||!this._polling.size))for(let e of this._polling)t.states[e]!==this.hass.states[e]&&this._fetchItems(e)}_setItems(t,e){let a=new Map(this._items);a.set(t,this._pintaFila(t,e)),this._items=a}_patchItem(t,e,a){let s=this._items.get(t);s&&this._setItems(t,s.map(i=>st(i)===e?{...i,...a}:i))}_computeLists(){let t=this._prefs&&this._prefs.lists||{},e=!this._dueOn(),s=this._todoIds().map(i=>{let r=this.hass.states[i],n=ir(this.hass,i);return{id:i,st:r,meta:n}});return s.sort((i,r)=>(i.meta.group||"").localeCompare(r.meta.group||"","pt-BR")||i.meta.name.localeCompare(r.meta.name,"pt-BR")),s.map(({id:i,st:r,meta:n},l)=>{let d=t[i]||{},p=this._items.get(i),h=p?p.filter($=>!gt($)):null,m=h?h.length:Number(r.state)||0,f=p?p.length-h.length:0,b=d.color==="sem"?Js:Vt(d.color)||Xs(l),y=r.attributes.supported_features||0,_=Y(y,U.DUE_DATE)||Y(y,U.DUE_DATETIME),g=!_||d.dates_info===!0,w=g||e,q=h&&!w?h.map($=>Ct($.due)).filter(Boolean):[];return{id:i,name:d.name||n.name,origName:n.name,group:n.group,color:b,colorId:d.color||null,autoColor:Xs(l),icon:d.icon==="sem"?null:d.icon||to(`${n.name} ${n.group||""} ${i}`),iconPref:d.icon||null,hidden:!!d.hidden,owner:this._ownersOn()&&d.owner||null,features:y,canDue:_,appDue:!!r.attributes.resolvia_prazo,appNotas:!!r.attributes.resolvia_notas,datesInfo:g,noDue:w,hasDates:!!(p&&p.some($=>$.due)),unavailable:r.state==="unavailable"||r.state==="unknown",items:p,pending:m,done:f,late:q.filter($=>$.overdue).length,today:q.filter($=>!$.overdue&&$.diff===0).length}})}_list(t){return this._L.find(e=>e.id===t)}_visible(){return this._L.filter(t=>!t.hidden)}_app(t,e){let a=this._prefs&&this._prefs.app?this._prefs.app[t]:void 0;return a===void 0?e:a}_accentDaily(){return this._app("accent_daily",!0)!==!1}_accent(){return this._accentDaily()?dn(Qt,new Date):Vt(this._app("accent","vermelho"))||Qt[0]}async _loadPrefs(){try{let t=await this.hass.callWS({type:"resolvia/prefs/get"});this._prefs={lists:t.lists||{},app:t.app||{}},this._prefsRemote=!0}catch{this._prefs=ft.get(No,{lists:{},app:{}}),this._prefsRemote=!1}this._prefsFim()}async _novoPronto(){await this._prefsPronto;for(let e=0;e<40&&this._janela&&this._janela.equip&&this._rooms===void 0&&this.hass&&this.hass.resolvia;e++)await new Promise(a=>setTimeout(a,100));let t=this._rooms;this._janela&&this._janela.equip&&t&&(t.equips_on||t.bens_on)&&!this._equipOf(this._janela.equip)&&await Promise.race([this._loadRooms("resolvia/rooms/refresh"),new Promise(e=>setTimeout(e,4e3))]);for(let e=0;e<40&&this._janela&&this._janela.editar&&this.hass&&!(this._list(this._janela.lista)||{}).items;e++)await new Promise(a=>setTimeout(a,100));await this.updateComplete}_novoAbre(t){if(t==="lista")return this._openNovaLista();if(this._janela&&this._janela.editar){let i=this._list(this._janela.lista),r=this._tarefaDaJanela(i,this._janela.editar);r&&Y(i.features,U.UPDATE)&&this._openEdit(i,r);return}let e=this._view(),a=this._janela&&this._janela.equip,s=a&&this._equipsOn()&&this._equipOf(a)?{equips:[a]}:{};this._openAdd(e.name==="list"?e.id:null,s)}_tarefaDaJanela(t,e){let a=(t&&t.items||[]).filter(s=>s.status!=="completed");return a.find(s=>s.uid===e)||a.find(s=>s.summary===e)||null}_openNovaLista(){!this._canNewList()||!this._prefsRemote||this._openSheet("lista",{name:"",color:this._corMenosUsada()})}_corMenosUsada(){let t=new Map(Qt.map(e=>[e.id,0]));for(let e of this._L)e.color&&t.has(e.color.id)&&t.set(e.color.id,t.get(e.color.id)+1);return Qt.reduce((e,a)=>t.get(a.id)<t.get(e.id)?a:e).id}async _saveListPrefs(t,e){let a=this._prefs,s={...this._prefs.lists},i={...s[t]||{}};for(let[r,n]of Object.entries(e))n===null||n===""?delete i[r]:i[r]=n;if(Object.keys(i).length?s[t]=i:delete s[t],this._prefs={...this._prefs,lists:s},this._prefsRemote)try{let r=await this.hass.callWS({type:"resolvia/prefs/set_list",entity_id:t,prefs:e});this._prefs={lists:r.lists||{},app:r.app||{}}}catch(r){return this._prefs=a,qt(this,r,"",me(r)?"":"N\xE3o consegui salvar a personaliza\xE7\xE3o"),!1}else ft.set(No,this._prefs);return!0}async _saveAppPrefs(t){let e=this._prefs,a={...this._prefs.app};for(let[s,i]of Object.entries(t))i===null||i===""?delete a[s]:a[s]=i;if(this._prefs={...this._prefs,app:a},this._prefsRemote)try{let s=await this.hass.callWS({type:"resolvia/prefs/set_app",prefs:t});this._prefs={lists:s.lists||{},app:s.app||{}}}catch(s){this._prefs=e,this._showToast(me(s)?ue:"N\xE3o consegui salvar a prefer\xEAncia")}else ft.set(No,this._prefs)}_setTheme(t){this._theme=t,ft.set(il,t)}_inHA(){return!!this.route}_view(){let t=(this._path||"").replace(/\/+$/,""),e;if(e=t.match(/^\/lista\/(todo\.[^/]+)$/))return{name:"list",id:decodeURIComponent(e[1])};if(t==="/minhas-listas")return{name:"lists"};if(t==="/prazos"||t==="/sugestoes")return{name:"home",old:""};if(t==="/buscar")return{name:"search"};if(t==="/mais")return{name:"more"};if(t==="/listas")return{name:"listas"};if(t==="/graficos")return{name:"graficos"};if(t==="/relatorio")return{name:"relatorio"};if(t==="/sobre")return{name:"sobre"};if(e=t.match(/^\/config(?:\/(integracoes|dados|aparencia|opcoes))?$/))return{name:"config",tab:e[1]||"integracoes"};if(t==="/repeticoes")return{name:"config",tab:"opcoes",old:"/config/opcoes"};if(e=t.match(/^\/mais\/(repeticoes|integracoes|ia|dados|aparencia|opcoes)$/)){let a=e[1]==="ia"?"integracoes":e[1]==="repeticoes"?"opcoes":e[1];return{name:"config",tab:a,old:this._configPath(a)}}return{name:"home"}}_configPath(t){return t==="integracoes"?"/config":`/config/${t}`}_go(t,e=!1,a=null){this._sheet&&this._closeSheet(!0),this._buscaSaiu(),history.state&&history.state.rvSel&&!this._sheet&&(this._sel=null,this._bsel=null,e=!0);let s=(history.state&&history.state.rvDepth||0)+(e?0:1),i={...a||{},rvDepth:s};if(this._inHA()){let n=`/${this.panel&&this.panel.url_path||"resolvia"}${t}`;e?history.replaceState(i,"",n):history.pushState(i,"",n),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:e}}))}else i.rvPath=t,e?history.replaceState(i,""):history.pushState(i,""),this._path=t;let r=this.renderRoot&&this.renderRoot.querySelector("main");r&&r.scrollTo({top:0,behavior:"instant"})}_back(){history.state&&history.state.rvDepth>0?history.back():this._go("",!0)}_fromMenu(){return wa.includes(this._view().name)&&!!(history.state&&history.state.rvUp)}_toMenu(){this._fromMenu()?history.back():this._go("/mais",!0)}_openFromMenu(t){this._haptic("light"),this._go(t,!1,{rvUp:!0})}_openReport(){this._view().name!=="relatorio"&&this._go("/relatorio")}_repQuery(t){let e=new URLSearchParams;return t&&e.set("parte","1"),this._repLista&&e.set("lista",this._repLista),t&&e.set("tema",this._dark?"escuro":"claro"),e.set("cor",this._accent().fill),e.set("itens",this._repItens()?"1":"0"),e.toString()}_repItens(){return ft.get(rl,!1)===!0}_setRepItens(t){ft.set(rl,!!t),this.requestUpdate()}_repLoad(){if(this._view().name!=="relatorio"){this._repChave=null,this._repErro="";return}let t=this.hass&&this.hass.resolvia;if(!t||!t.report){this._repChave!=="previa"&&(this._repChave="previa",this._repHtml=Sl("Na pr\xE9via, o relat\xF3rio n\xE3o abre."),this.requestUpdate());return}if(this._dadosNaoAbriu()){this._repChave=null,this._repErro=this._repHtml="",this._repVeio=!1;return}if(this._repGravando)return;let e=this._repQuery(!0),a=JSON.stringify([e,this._app("relatorio_ordem",null),this._app("relatorio_ocultos",null)]);this._repChave!==a&&(this._repChave=a,this._repHtml||(this._repHtml=Sl("Abrindo o relat\xF3rio\u2026")),fetch(t.report(e)).then(s=>s.ok?s.text():Promise.reject(Ga(s))).then(s=>{this._repChave===a&&(this._repErro="",this._repHtml=s,this._repVeio=!0,this.requestUpdate())}).catch(s=>{this._repChave===a&&(this._repErro=s.code==="sessao"?s.message:he(s,"ResolvIA"),this.requestUpdate())}))}async _saveRep(t){this._repGravando=(this._repGravando||0)+1,await this._saveAppPrefs(t),this._repGravando--,this.requestUpdate()}_repDeNovo(){this._repErro="",this._repChave=null,this.requestUpdate()}_voltou(){this._filaDepois(400),this._repErro&&this._repDeNovo(),this._histErro&&this._histDeNovo()}_baixarPdf(t){let e=this.hass&&this.hass.resolvia;if(!e||!e.report)return t.preventDefault(),this._showToast("Na pr\xE9via o PDF n\xE3o \xE9 baixado.");Yr(t)&&this._showToast("Baixando o PDF\u2026")}_renderReport(){let t=this._semLista("clipboard-list");if(t)return c`<section class="page relatorio-tela">${this._renderPageHead("Relat\xF3rio",null,"lateral")}${t}</section>`;let e=this.hass&&this.hass.resolvia,a=this._L.filter(p=>!p.hidden),s=e&&e.report?e.report(this._repQuery(!1)).replace(/\/relatorio\?/,"/relatorio.pdf?"):"#",i=je(ft.get(gl)),r=[(a.find(p=>p.id===this._repLista)||{}).name||"Todas as listas marcadas",this._repItens()&&"com os itens"].filter(Boolean).join(", "),n=(p,h,m="")=>{let f=(this._repLista||"")===p;return c`<button type="button" class="pick ${m?"list":""} ${f?"on":""}" style=${m} role="radio" aria-checked=${f?"true":"false"} @click=${()=>{this._haptic("light"),this._repLista=p,this.requestUpdate()}}>${m?c`<span class="dot"></span>`:v("layers")}<span>${h}</span></button>`},l=this._dadosNaoAbriu(),d=l||this._repCards().rows.every(p=>p.off);return c`<section class="page relatorio-tela">
      ${this._renderPageHead("Relat\xF3rio",null,"lateral")}
      ${""}
      <div class="rep-tools">
        <div class="panel alto-lista">
        <button type="button" class="filters-label" id="rep-filtros" tabindex="-1" aria-expanded=${i?"false":"true"} @click=${()=>{this._haptic("light"),ft.set(gl,!i),this.requestUpdate()}}>${v("sliders-horizontal","lbl-ic")}Filtros${i?c`<span class="filters-val">· ${r}</span>`:u}</button>
        <div class="incluir ${i?"shut":""}"><div class="rep-fil">
        <div class="field"><span class="flabel" id="rep-lista">${v("list-todo","lbl-ic")}Lista</span>
          <div class="chip-row grid" role="radiogroup" aria-labelledby="rep-lista">${n("","Todas")}${a.map(p=>n(p.id,p.name,_t(p.color,this._dark)))}</div>
        </div>
        <label class="btn outline rep-sw"><span class="rep-sw-l">${v("list")}<span>Mostrar itens</span></span><span class="switch"><input type="checkbox" switch role="switch" .checked=${this._repItens()} @change=${p=>this._setRepItens(p.target.checked)} aria-label="Mostrar itens" /><span class="track"></span></span></label>
        </div></div>
        </div>
        ${d?c`<button class="btn primary" disabled>${v("download")}Baixar PDF</button>`:c`<a class="btn primary" href=${s} download=${Gr("pendencias")} @click=${p=>this._baixarPdf(p)}>${v("download")}Baixar PDF</a>`}
      </div>
      ${l?this._dadosCard():this._repErro?we(this._repErro,()=>this._repDeNovo()):c`<rel-corpo class="rep-corpo" .html=${this._repHtml||""}></rel-corpo>
            ${""}
            ${this._repVeio&&a.length?c`<button class="add-line now-order" @click=${()=>this._openSheet("relatorio")}>${v("sliders-horizontal")}Ordem dos cartões</button>`:u}`}
    </section>`}_onSwipeStart(t){this._sw=this._sheet||this._cam?null:Kr(t)}_onSwipeEnd(t){let e=Xr(t,this._sw);if(this._sw=null,!e||this._sheet)return;let a=[["home",""],["search","/buscar"],["lists","/minhas-listas"],["more","/mais"]],s=this._view().name;if(s==="list"){if(e>0)return;this._haptic("light"),this._back(),os(this,"lists",e);return}if(wa.includes(s)){if(e>0)return;this._haptic("light"),this._toMenu(),os(this,"more",e);return}let i=a.findIndex(([n])=>n===s),r=i+e;i<0||r<0||r>=a.length||(this._haptic("light"),this._goTab(a[r][1]),os(this,a[r][0],e))}_goTab(t){let e=this._view().name;if(wa.includes(e)){if(t==="/mais")return this._toMenu();if(this._fromMenu())return t===""?history.go(-2):(this._afterPop=t,history.back())}if(t===""){if(e==="home"){let s=this.renderRoot.querySelector("main");s&&s.scrollTo({top:0});return}let a=history.state&&history.state.rvDepth||0;a>0?(this._afterPop="",history.go(-a)):this._go("",!0);return}this._go(t,e!=="home"&&e!=="list")}_overWant(){return!!(this._sheet&&(this._rec||this._chatRec||this._sheet==="chat"&&_n()))}_overSync(){if(!this._sheet||this._cam)return;let t=!!(history.state&&history.state.rvOver),e=this._overWant();if(e&&!t)try{history.pushState({...history.state||{},rvOver:!0},"")}catch{}else!e&&t&&!this._overPop&&(this._overPop=!0,history.back())}_buscaConfig(){let t=this.renderRoot&&this.renderRoot.querySelector(".config-page .config-tudo"),e=this.renderRoot&&this.renderRoot.querySelector("#config-nada"),a=!t||this._buscaCartoes(t,"config");e&&(e.hidden=a||!this._buscando("config"))}_onPopState(){if(this._fotoPop())return;if(this._sobra=!1,this._overPop){this._overPop=!1;return}if(this._passo&&!(history.state&&history.state.rvStep)&&(this._passo=!1,this._sheet==="import"&&history.state&&history.state.rvSheet&&!this._cam)){this._stopVoice(),this._importToken=0,this._setForm({step:"pick",error:null,note:null});return}if(this._sheet&&history.state&&history.state.rvSheet&&!history.state.rvOver&&!this._cam&&this._overWant()){let e=!!this._rec;e&&this._stopVoice(),this._chatRec&&this._chatMicCancel(),cs(),e&&this._form&&this._form.step==="voice"&&this._setForm({rec:"off"}),this.requestUpdate();return}if(this._parentSheet&&!(history.state&&history.state.rvSub)&&!this._cam){let e=this._parentSheet;if(this._parentSheet=null,this._sheet&&history.state&&history.state.rvSheet){this._stopVoice(),this._sheet=e.sheet,this._form=e.form,this._guarda=e.guarda,this._sair=!1;return}}if(this._sheet&&(this._guardaPula||!(history.state&&history.state.rvSheet))&&!this._cam&&this._guardaPop())return;if(this._selPopAfter&&!(history.state&&history.state.rvSheet)&&(this._selPopAfter=!1,this._sheet&&(this._sheet=null,this._form=null),history.state&&history.state.rvSel)){this._selPop=!0,history.back();return}if(!(history.state&&history.state.rvSel)&&(this._sel||this._bsel||this._selPop)&&!this._sheet){this._sel=null,this._bsel=null,this._selPop=!1;return}this._cam&&!(history.state&&history.state.rvCam)&&this._closeCamera(!0),this._sheet&&!(history.state&&history.state.rvSheet)&&(this._stopVoice(),this._chatStop(),this._sheet=null,this._form=null),this._inHA()||(this._path=history.state&&history.state.rvPath||"");let t=this._afterPop;this._afterPop=null,t!=null&&this._go(t,!0)}_openSheet(t,e=null){let a=!!this._sheet;if(this._sheet=t,this._form=e,this._falta="",this._guardaAbriu(),!a&&matchMedia("(hover: hover) and (pointer: fine)").matches&&this.updateComplete.then(()=>{let s=this.renderRoot&&this.renderRoot.querySelector(".sheet");s&&s.focus({preventScroll:!0})}),!a)try{history.pushState({...history.state||{},rvSheet:!0},"")}catch{}}_closeSheet(t=!1){if(!this._sheet)return;this._stopVoice(),this._chatStop();let e=!!this._parentSheet&&!!(history.state&&history.state.rvSub),a=!!(history.state&&history.state.rvStep),s=this._sobra&&!a&&!e;this._sobra=!1,this._parentSheet=null,this._passo=!1,this._sheet=null,this._form=null,history.state&&history.state.rvSheet&&(t?history.replaceState({...history.state,rvSheet:!1,rvSub:!1,rvStep:!1,rvOver:!1},""):history.go(-((e?2:1)+(a||s?1:0)+(history.state.rvOver?1:0))))}_passoEntra(t=!1){if(this._sheet!=="import"||this._parentSheet||history.state&&history.state.rvStep)return;let e={...history.state||{},rvStep:!0,rvOver:!1,rvCam:!1};try{t||this._sobra?history.replaceState(e,""):history.pushState(e,""),this._passo=!0}catch{}this._sobra=!1}_sobraSai(){this._sobra&&(this._sobra=!1,history.state&&history.state.rvSheet&&!history.state.rvStep&&!history.state.rvSub&&history.back())}_openSubSheet(t,e,a=!1){if(!this._sheet)return this._openSheet(t,e);this._parentSheet={sheet:this._sheet,form:this._form,guarda:this._guarda},this._sheet=t,this._form=e,this._falta="",this._guardaAbriu();let s={...history.state||{},rvSheet:!0,rvSub:!0,rvOver:!1,rvCam:!1};try{a||this._sobra?history.replaceState(s,""):history.pushState(s,"")}catch{}this._sobra=!1}_importDaqui(t=!1){let e=this._form;return this._sheet==="item"&&e&&e.mode==="add"?this._openImport(e.target,"pick",!0,t):this._openImport(null,"pick")}_fechar(){if(this._sheet==="crono")return this._cronoFechar();if(this._parentSheet&&history.state&&history.state.rvSub&&!this._mudou()){let t=this._parentSheet,e=!!history.state.rvOver;this._stopVoice(),this._chatStop(),this._parentSheet=null,this._sheet=t.sheet,this._form=t.form,this._guarda=t.guarda,e&&(this._overPop=!0),history.go(e?-2:-1);return}return super._fechar()}_goAiSettings(){this._closeSheet(!0),this._go("/config"),this.updateComplete.then(()=>{let t=this.renderRoot.querySelector("#leitura-ia");t&&t.scrollIntoView({block:"start",behavior:"smooth"})})}_toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}_openInHA(t){if(this._closeSheet(!0),this.env&&this.env.openInHA)return this.env.openInHA(t);history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}_haptic(t){if(this.env&&this.env.haptic)return this.env.haptic(t);window.dispatchEvent(new CustomEvent("haptic",{detail:t}))}_subscribeRules(){!this.hass||!this.hass.connection||(this._rulesUnsub=this.hass.connection.subscribeMessage(t=>this._rules=t&&t.rules||[],{type:"resolvia/recurring/subscribe"}).then(t=>(this._rulesOk=!0,t)).catch(()=>(this._rulesOk=!1,null)))}_subscribeData(){!this.hass||!this.hass.connection||(this._dataUnsub=this.hass.connection.subscribeMessage(()=>this._dadosMudaram(),{type:"resolvia/data/subscribe"}).catch(()=>null))}_dadosMudaram(){clearTimeout(this._dadosTimer),this._dadosTimer=setTimeout(()=>{this._loadPrefs(),this._loadPoints(),this._loadRooms(),this._loadExternal(),this._loadPassos(),this._loadPhotos()},300)}_repeatOn(){let t=this._app("repeat_on",void 0);return t===void 0?this._rules.length>0:t===!0}_ruleFor(t,e){return!e||!this._repeatOn()?null:this._rules.find(a=>a.entity_id===t&&a.uid&&a.uid===e.uid)||e.status!=="completed"&&this._rules.find(a=>a.entity_id===t&&!a.uid&&a.match===e.summary)||null}_everyLabel(t){return t===1?"todo dia":t===7?"toda semana":t===14?"a cada 2 semanas":t===30?"todo m\xEAs":`a cada ${t} dias`}_returnLabel(t){let e=new Date(t),a=Ct(Xt(e));return a?a.diff<=0?"hoje":a.diff===1?"amanh\xE3":a.diff<7?a.text.toLowerCase():a.text:""}_reopenAt(t,e=Date.now()){let a=new Date(e);return new Date(a.getFullYear(),a.getMonth(),a.getDate()+t).getTime()}_setRule(t,{uid:e,summary:a,days:s,tipo:i,dias:r,dia:n,mes:l,cada:d,desde:p,uteis:h}){return this._rulesOk?this.hass.callWS({type:"resolvia/recurring/set",entity_id:t,uid:e||void 0,summary:a,days:s||null,tipo:i,dias:r,dia:n,mes:l,cada:d,desde:p,uteis:!!h}).catch(m=>qt(this,m,"a repeti\xE7\xE3o",me(m)?"":"N\xE3o consegui salvar a repeti\xE7\xE3o")):Promise.resolve()}_showToast(t,e=null){clearTimeout(this._toastTimer),this._toast={text:t,action:e,id:Date.now()},this._toastTimer=setTimeout(()=>this._toast=null,e?4500:Math.min(8e3,Math.max(2600,t.length*55)))}async _toggle(t,e){if(!Y(t.features,U.UPDATE))return;let a=st(e),s=!gt(e),i=s?"completed":"needs_action";this._haptic(s?"success":"light"),s?(clearTimeout(this._recent.get(a)),this._recent.set(a,setTimeout(()=>{this._recent.delete(a),this.requestUpdate()},950))):(clearTimeout(this._recent.get(a)),this._recent.delete(a));let r=this._tiraMarca(t.id,a);if(this._patchItem(t.id,a,{status:i}),this._semSinal()&&this._marcaNaFila(t,e,i,r))return;let n=!1,l=await this._call("update_item",{item:a,status:i},t.id,m=>n=Be(m)&&this._marcaNaFila(t,e,i,r,m.code==="timeout"));if(n)return;if(!l){this._patchItem(t.id,a,{status:e.status});return}let d=this._pts;await this._loadPoints(),this._pts||(this._pts=d);let p=this._pointsOf(t.id,e.summary,e.uid),h=this._mirrored(t.id,e.uid);if(s){let m=this._ruleFor(t.id,e),f=m?` \xB7 ${this._voltaTexto(m,e)}`:"",b={label:"Desfazer",run:async()=>{if(this._patchItem(t.id,a,{status:"needs_action"}),!await this._call("update_item",{item:a,status:"needs_action"},t.id,!0))return this._patchItem(t.id,a,{status:i});(p||h)&&this._takePoints(t,e)}};p?this._givePoints(t,e,`Conclu\xEDdo: ${nt(e.summary,18)}`,b):this._showToast(`Conclu\xEDdo: ${nt(e.summary,m?22:30)}${f}${h?" \xB7 volta com a pr\xF3xima data":""}`,b)}else(p||h)&&this._takePoints(t,e)}_listaPraNovo(t){let e=t&&this._list(t);if(e&&Y(e.features,U.CREATE))return t;let a=this._visible().filter(r=>Y(r.features,U.CREATE)&&!r.unavailable),s=ft.get(jo,null),i=a.find(r=>r.id===s)||a[0];return i?i.id:""}_ultimaLista(t){ft.set(jo,t)}_openAdd(t,e={}){let a=this._listaPraNovo(t);if(!a){if(!this._janela&&this._addLista(this._view()))return this._newList();this._showToast("Nenhuma lista aceita itens novos");return}this._openSheet("item",{mode:"add",listId:a,target:a,summary:"",description:"",date:null,time:null,...this._repForm(null),room:null,rooms:e.room?[e.room]:[],equips:[],ext:null,points:0,photos:[],passos:[],...e}),this.updateComplete.then(()=>{let s=this.renderRoot.querySelector(".sheet textarea");s&&s.focus({preventScroll:!0})})}_aiInfo(){return this._aiState||this.hass&&this.hass.resolvia&&this.hass.resolvia.ai||{ready:!1,images:!1,entities:[]}}async _refreshAi(t=!0){let e=this.hass&&this.hass.resolvia;if(!(!e||!e.aiStatus)&&!(!t&&Date.now()-this._aiAt<6e4)){this._aiChecking=!0,this.requestUpdate();try{this._aiState=await e.aiStatus()}catch(a){this._aiState={...this._aiInfo(),ready:!1,images:!1,reason:wt(a)}}this._aiAt=Date.now(),this._aiChecking=!1,this.requestUpdate()}}async _chooseAi(t,e="ai_entity"){await this._saveAppPrefs({[e]:t||null}),await this._refreshAi(),this._showToast("IA do app atualizada")}async _loadUsage(){if(!(!this.hass||!this.hass.resolvia)){try{this._usage=await this.hass.callWS({type:"resolvia/ai/usage"}),this._usageErro=""}catch(t){this._usageErro=he(t,"ResolvIA")}this.requestUpdate()}}async _loadNovidades(){if(!(this._novidades||!this.hass)){try{this._novidades=(await this.hass.callWS({type:"resolvia/novidades"})).versoes}catch{return}this.requestUpdate()}}_renderUsage(){let t=this._aiInfo(),e=this._secHead("chart-column","Uso da IA","Quantas vezes o app usou a IA, dia a dia.");return this._usageErro&&!this._usage?c`<div class="panel uso-panel nao-veio" id="uso-ia">${e}<p>${this._usageErro}</p><button type="button" class="btn outline" @click=${()=>{this._usageErro="",this.requestUpdate(),this._loadUsage()}}>${v("rotate-ccw")}Tentar de novo</button></div>`:nn({u:this._usage,day:this._usageDay,onDay:a=>(this._usageDay=a,this.requestUpdate()),head:e,app:"ResolvIA",using:[t.using&&t.using.id,t.photos&&t.photos.id],names:Object.fromEntries((t.entities||[]).map(a=>[a.id,a.name])),kinds:cn})}_dueOn(){return!this._app("due_off",!1)}_notesOn(){return!this._app("notes_off",!1)}_aiOn(){return!this._app("ai_off",!1)}_canImport(){return this._aiOn()&&!!(this.hass&&this.hass.resolvia&&this.hass.resolvia.extract)}_importTarget(t){let e=s=>{let i=s&&this._list(s);return i&&Y(i.features,U.CREATE)&&!i.unavailable?s:null},a=this._visible().filter(s=>Y(s.features,U.CREATE)&&!s.unavailable);return e(t)||e(ft.get(jo,null))||a[0]&&a[0].id||null}_openImport(t,e="pick",a=!1,s=!1){let i=this._importTarget(t);if(!i){this._showToast("Nenhuma lista aceita itens novos");return}this._releaseImages(),this._importToken=0,this[a?"_openSubSheet":"_openSheet"]("import",{target:i,step:e==="text"?"text":e==="voice"?"voice":"pick",rec:e==="voice"?"starting":"off",text:"",images:[],items:[],provider:null,error:null,note:null},s),e==="photos"&&this._pickFiles("photos"),e==="scan"&&this._openCamera(),e==="text"&&this._focusImportText(),e==="voice"&&this.updateComplete.then(()=>this._startVoice())}async _loadVoice(t=!1){try{this._voice=await this.hass.resolvia.voiceStatus(t)}catch(e){this._voice={ready:!1,fora:!0,reason:wt(e)}}this.requestUpdate()}async _chooseVoice(t){await this._saveAppPrefs({voice_engine:t||null}),await this._loadVoice(!0),this._showToast("Fala para texto atualizada")}_renderVoicePanel(){let t=this._voice,e=this._app("voice_engine","")||"",a=t&&t.options||[],s=!t||this._voiceChecking,i=s?"off":t.ready&&!t.missing?"ok":t.ready?"warn":"bad",r=!s&&!t.ready&&t.fora,[,n,l]=r&&t.reason.match(/^(.+?)\. (.+)$/)||[],d=s?"Verificando\u2026":t.ready?"Pronto para ouvir":n||"Sem fala para texto",p=s?"":t.ready?`Transcreve com ${t.name}.${t.missing?" O escolhido n\xE3o foi encontrado: usando o autom\xE1tico.":""}`:l||t.reason||"",h=async()=>{this._voiceChecking=!0,this.requestUpdate(),await this._loadVoice(!0),this._voiceChecking=!1,this.requestUpdate()};return c`<div class="panel" id="falar">
      ${this._secHead("mic","Falar","Quem transforma a sua fala em texto, na Conversa.")}
      <div class="ai-state ${i}"><span class="dot"></span><div><b>${d}</b>${p?c`<span>${p}</span>`:u}</div></div>
      ${a.length||e?c`<label class="field">
            <span class="flabel">${v("mic","lbl-ic")}Fala para texto</span>
            <select class="select" aria-label="Fala para texto" @change=${m=>this._chooseVoice(m.target.value)}>
              <option value="" ?selected=${!e}>Automático${t&&t.auto?`: ${t.auto.name}`:""}</option>
              ${a.map(m=>c`<option value=${m.id} ?selected=${m.id===e}>${m.name}</option>`)}
              ${e&&!a.some(m=>m.id===e)?c`<option value=${e} selected>${e==="correria.gemini"?"Gemini (pelo CorrerIA)":e} (não encontrado)</option>`:u}
            </select>
            ${e==="correria.gemini"&&t&&!t.missing?c`<span class="field-hint">${v("info")}<span>O áudio vai para o Google. No nível grátis, o Google usa o áudio para melhorar os produtos dele.</span></span>`:u}
          </label>`:u}
      <div class="ai-actions"><button class="btn outline" ?disabled=${s} @click=${h}>${v("rotate-ccw")}${r?"Tentar de novo":"Verificar de novo"}</button></div>
      ${t&&!t.ready&&!t.fora?c`<div class="steps-box">
            <b>Como configurar</b>
            <ol class="steps">
              <li>Com o <a class="site" href="https://www.nabucasa.com/" target="_blank" rel="noopener noreferrer">Home Assistant Cloud</a>, a fala para texto já vem pronta.</li>
              <li>Sem ele, instale o app Whisper e aceite a integração que o Home Assistant oferecer. Ele é de graça e roda em casa.</li>
              <li>Volte aqui, toque em Verificar de novo e escolha o motor na lista.</li>
            </ol>
          </div>`:u}
    </div>`}_renderMicBtn(t=null){return!this._aiOn()||!this._voice||!this._voice.ready?u:c`<button class="mic-top" aria-label="Falar: adicionar itens falando" title="Falar" @click=${()=>this._openImport(t,"voice")}>${v("mic")}<span class="top-lbl">Falar</span></button>`}async _startVoice(){if(this._rec||!this._form)return;this._setForm({step:"voice",rec:"starting",secs:0,level:0,error:null,heard:""});let t=new We(e=>this._voiceLevel=e);this._rec=t;try{await t.start()}catch(e){t.cancel(),this._rec===t&&(this._rec=null),this._form&&this._form.step==="voice"&&this._setForm({rec:"off",error:ps(e)});return}if(this._rec!==t||!this._form||this._form.step!=="voice")return t.cancel();this._setForm({rec:"on"}),clearInterval(this._recTimer),this._recTimer=setInterval(()=>{if(this._rec!==t)return clearInterval(this._recTimer);let e=t.seconds();this._setForm({secs:e,level:this._voiceLevel||0}),e>=120&&this._finishVoice()},120)}_stopVoice(){clearInterval(this._recTimer),this._rec&&this._rec.cancel(),this._rec=null}async _finishVoice(){let t=this._rec;if(!t)return;clearInterval(this._recTimer),this._rec=null;let e=t.stop();if(e.length<16e3*.4){this._setForm({rec:"off",error:"N\xE3o ouvi nada. Toque no microfone e fale."});return}let a=this._importToken=(this._importToken||0)+1;this._setForm({step:"loading",error:null,prevStep:"voice",loadingText:"Transcrevendo o que voc\xEA disse\u2026"});try{let s=await this.hass.resolvia.voiceText(e);if(this._importToken!==a||!this._form)return;this._setForm({text:s.text,heard:s.text}),this._readText()}catch(s){if(this._importToken!==a||!this._form)return;this._setForm({step:"voice",rec:"off",error:wt(s,"N\xE3o consegui transcrever. Tente de novo.")})}}_renderVoiceStep(t){let e=this._form,a=this._voice||{},s=e.rec==="on",i=Math.floor((e.secs||0)/60),r=String(Math.floor((e.secs||0)%60)).padStart(2,"0"),n=this._list(e.target);return c`
      ${t("Falar")}
      <div class="voice ${s?"on":""}">
        <button class="voice-mic" style="--lvl:${s?(e.level||0).toFixed(2):0}" aria-label=${s?"Pronto: enviar o que falei":"Come\xE7ar a falar"} @click=${()=>s?this._finishVoice():this._startVoice()}>
          <span class="voice-ring"></span>${v(s?"check":"mic")}
        </button>
        <div class="voice-state">${s?c`<b>Ouvindo…</b> <span class="voice-time">${i}:${r}</span>`:e.rec==="starting"?"Abrindo o microfone\u2026":"Toque no microfone e fale"}</div>
        <p class="voice-hint">${s?"Toque de novo quando terminar.":c`Por exemplo: <i>“Comprar pilhas, trocar a lâmpada da sala e ligar para o encanador”</i>.`}</p>
        ${n?c`<p class="voice-hint">Vai para <b>${n.name}</b>. Você troca a lista na revisão.</p>`:u}
      </div>
      ${e.error?c`<div class="imp-error">${v("circle-alert")}<span>${e.error}</span></div>`:u}
      ${a.ready?u:c`<p class="sheet-note">${a.reason||""}</p>`}
      <div class="sheet-actions">
        <button class="btn primary" ?disabled=${!s} @click=${()=>this._finishVoice()}>${v("sparkles")}Pronto</button>
      </div>
    `}_focusImportText(){this.updateComplete.then(()=>{let t=this.renderRoot.querySelector(".sheet textarea");t&&t.focus({preventScroll:!0})})}_pickFiles(t){let e=this.renderRoot.querySelector(t==="scan"?"#rv-scan":"#rv-photos");e&&(e.value="",e.click())}_releaseImages(){let t=this._form;if(t&&t.images)for(let e of t.images)e.url&&URL.revokeObjectURL(e.url)}_camOk(){return!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)}_isHaAndroid(){return/Home Assistant\//.test(navigator.userAgent)&&/Android/.test(navigator.userAgent)}async _onFiles(t){let e=r=>r.type==="application/pdf"||/\.pdf$/i.test(r.name||""),a=[...t.target.files||[]].filter(r=>!r.type||r.type.startsWith("image/")||e(r)).slice(0,6);if(t.target.value="",a.some(e)&&(a=[a.find(e)]),!a.length)return this._sobraSai();this._sheet!=="import"&&this._importDaqui();let s=this._form.step==="review";this._setForm({step:"loading",error:null,loadingText:"Preparando as fotos\u2026",prevStep:s?"review":"pick"});let i=[];for(let r of a)if(e(r)){let{files:n}=await ds([r]);n[0]&&i.push({mime:"application/pdf",data:n[0].data,url:"",pdf:!0,nome:n[0].nome})}else i.push(await io(r));this._readImages(i,s)}_readImages(t,e){if(this._sheet!=="import"||!t.length)return;e||this._passoEntra();let a=e?[...this._form.images||[],...t]:(this._releaseImages(),t);this._setForm({step:"loading",images:a,prevStep:e?"review":"pick",loadingText:t.some(s=>s.pdf)?"Lendo o PDF com IA\u2026":t.length>1?`Lendo ${t.length} fotos com IA\u2026`:"Lendo a foto com IA\u2026"}),this._runExtract({images:t,appending:e})}async _runExtract({text:t,images:e,appending:a=!1}){let s=this._importToken=Date.now(),i=this._list(this._form.target),r=()=>s===this._importToken&&this._sheet==="import",n=a?this._form.items||[]:[],l=(d,p=[],h=[],m=[])=>{let f=new Set(n.map(_=>_.text.trim().toLowerCase())),b=(_,g)=>g||_&&this._roomsOn()&&(this._equipOf(_)||{}).comodo||null,y=d.map((_,g)=>({text:_,on:!0,list:p[g]||null,room:b(m[g],h[g]),equip:m[g]||null})).filter(_=>!f.has(_.text.trim().toLowerCase()));return[...n,...y]};try{let d=await this.hass.resolvia.extract({text:t,images:e?e.map(({data:h,mime:m})=>({data:h,mime:m})):void 0,list_name:i?i.name:void 0,lists:this._importTargets().map(h=>({id:h.id,name:h.name}))});if(!r())return;let p=d.items||[];if(!p.length){let h=t?"N\xE3o encontrei itens nessa mensagem.":"N\xE3o consegui achar itens nessa foto. Tente mais de perto e com boa luz.";a?this._setForm({step:"review",note:h}):this._setForm({step:t?"text":"pick",error:h});return}this._haptic("success"),this._setForm({step:"review",items:l(p,d.lists||[],d.rooms||[],d.equips||[]),provider:d.provider||null,note:null,error:null})}catch(d){if(!r())return;if(t){let h=oo(t);if(h.length){this._setForm({step:"review",items:l(h),provider:"local",note:"A IA n\xE3o respondeu, ent\xE3o separei por linhas e v\xEDrgulas."});return}}let p=wt(d,"A IA n\xE3o respondeu. Tente de novo.");a?this._setForm({step:"review",note:p}):this._setForm({step:t?"text":"pick",error:p})}}async _openCamera(t={}){let e=navigator.mediaDevices,a=!!t.chat,s=!!t.fotos,i=!a&&!s&&!!(this._form&&this._form.step==="review");if(!e||!e.getUserMedia){this._cam={status:"error",shots:[],chat:a,fotos:s,appending:i,flash:0,error:window.isSecureContext===!1?"A c\xE2mera n\xE3o abre aqui. Escolha uma foto.":"Este navegador n\xE3o deixa o app usar a c\xE2mera. Escolha uma foto: d\xE1 para tirar na hora pela c\xE2mera do celular e depois escolher."};try{history.pushState({...history.state||{},rvCam:!0},"")}catch{}return}this._cam={status:"starting",shots:[],torch:!1,torchOk:!1,appending:i,chat:a,fotos:s,flash:0};try{history.pushState({...history.state||{},rvCam:!0},"")}catch{}try{let r=await e.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1440}}});if(!this._cam){r.getTracks().forEach(p=>p.stop());return}this._stream=r;let n=r.getVideoTracks()[0],l=n&&n.getCapabilities?n.getCapabilities():{};this._cam={...this._cam,status:"live",torchOk:!!l.torch},await this.updateComplete;let d=this.renderRoot.querySelector(".cam video");d&&(d.srcObject=r,d.play().catch(()=>{}))}catch(r){if(!this._cam)return;let n=r&&(r.name==="NotAllowedError"||r.name==="SecurityError");this._cam={...this._cam,status:"error",error:n?"Sem permiss\xE3o para usar a c\xE2mera. Libere a c\xE2mera para o app do Home Assistant nas configura\xE7\xF5es do celular, ou escolha uma foto.":"N\xE3o consegui abrir a c\xE2mera. Voc\xEA pode escolher uma foto da galeria."}}}_stopStream(){this._stream&&this._stream.getTracks().forEach(t=>t.stop()),this._stream=null}_closeCamera(t=!1){if(!this._cam)return;this._stopStream();let e=this._cam.shots||[];if(!this._cam.used)for(let a of e)URL.revokeObjectURL(a.url);this._cam=null,!t&&history.state&&history.state.rvCam&&history.back()}async _toggleTorch(){let t=this._stream&&this._stream.getVideoTracks()[0];if(!t)return;let e=!this._cam.torch;try{await t.applyConstraints({advanced:[{torch:e}]}),this._cam={...this._cam,torch:e}}catch{this._cam={...this._cam,torchOk:!1}}}async _shoot(){let t=this.renderRoot.querySelector(".cam video");if(!t||!t.videoWidth||!this._cam||this._cam.shots.length>=6)return;let e=1800,a=Math.min(1,e/Math.max(t.videoWidth,t.videoHeight)),s=document.createElement("canvas");s.width=Math.round(t.videoWidth*a),s.height=Math.round(t.videoHeight*a),s.getContext("2d").drawImage(t,0,0,s.width,s.height);let i=await new Promise(n=>s.toBlob(n,"image/jpeg",.86));if(!i||!this._cam)return;let r=await io(i,e);this._haptic("light"),this._cam={...this._cam,shots:[...this._cam.shots,r],flash:Date.now()}}_useShots(){if(!this._cam||!this._cam.shots.length)return;let t=this._cam.shots,e=this._cam.appending,a=this._cam.chat,s=this._cam.fotos;if(this._cam={...this._cam,used:!0},!a&&!s&&this._sheet==="item"&&this._form&&this._form.mode==="add"&&history.state&&history.state.rvCam)return this._closeCamera(!0),this._importDaqui(!0),this._readImages(t,!1);if(!a&&!s&&!e&&this._sheet==="import"&&!this._parentSheet&&history.state&&history.state.rvCam&&!history.state.rvStep)return this._closeCamera(!0),this._passoEntra(!0),this._readImages(t,!1);if(this._closeCamera(),a)return this._chatAddShots(t);if(s)return this._addTaskShots(t);this._sheet!=="import"&&this._openImport(null,"pick"),this._readImages(t,e&&this._form.step==="review")}_cameraFallback(){let t=this._cam&&this._cam.appending;if(this._cam&&this._cam.chat)return this._closeCamera(),this._chatAttach("fotos");if(this._cam&&this._cam.fotos)return this._closeCamera(),this._taskPhotoInput();let e=this._sheet==="item"&&this._form&&this._form.mode==="add"||this._sheet==="import"&&!this._parentSheet;if(!t&&e&&history.state&&history.state.rvCam&&!history.state.rvStep){this._closeCamera(!0);try{history.replaceState({...history.state,rvCam:!1},""),this._sobra=!0}catch{}return this._pickFiles("scan")}this._closeCamera(),t&&this._form&&this._setForm({step:"review"}),this._pickFiles("scan")}_renderCamera(){let t=this._cam;if(!t)return u;let e=t.shots.length;return c`
      <div class="cam" role="dialog" aria-label=${t.chat||t.fotos?"Tirar foto":"Digitalizar com IA"}>
        <video playsinline muted autoplay></video>
        ${t.flash?c`<div class="cam-flash" .key=${t.flash}></div>`:u}
        <div class="cam-top">
          <button class="cam-btn" aria-label="Fechar" @click=${()=>this._closeCamera()}>${v("x")}</button>
          <span class="cam-title">${t.chat||t.fotos?"Tirar foto":"Digitalizar com IA"}</span>
          ${t.torchOk?c`<button class="cam-btn ${t.torch?"on":""}" aria-label="Lanterna" @click=${()=>this._toggleTorch()}>${v("zap")}</button>`:c`<span class="cam-btn ghost"></span>`}
        </div>
        ${t.status==="error"?c`<div class="cam-msg">
              ${v("camera")}
              <p>${t.error}</p>
              <button class="btn primary" @click=${()=>this._cameraFallback()}>${v("images")}Escolher foto</button>
            </div>`:c`<div class="cam-frame"><i></i><i></i><i></i><i></i></div>
              <p class="cam-hint">${t.status==="starting"?"Abrindo a c\xE2mera\u2026":e?`${t.fotos?W(e,"foto","fotos"):W(e,"p\xE1gina","p\xE1ginas")}. Fotografe outra ou toque em Pronto.`:t.fotos?"Enquadre e toque no bot\xE3o":"Enquadre a lista e toque no bot\xE3o"}</p>`}
        <div class="cam-bottom">
          <div class="cam-shots">${t.shots.slice(-3).map(a=>c`<img src=${a.url} alt="" width="44" height="44" decoding="async" />`)}${e>3?c`<span>+${e-3}</span>`:u}</div>
          <button class="cam-shutter" aria-label="Fotografar" ?disabled=${t.status!=="live"||e>=6} @click=${()=>this._shoot()}><span></span></button>
          <button class="cam-done" ?disabled=${!e} @click=${()=>this._useShots()}>${v("check")}Pronto${e?` (${e})`:""}</button>
        </div>
      </div>
    `}_readText(){let t=(this._form.text||"").trim();if(!t){this._focusImportText();return}if(this._aiInfo().ready){this._setForm({step:"loading",error:null,note:null,loadingText:"Separando os itens com IA\u2026"}),this._runExtract({text:t});return}let e=oo(t);e.length?this._setForm({step:"review",items:e.map(a=>({text:a,on:!0})),provider:"local",error:null}):this._setForm({error:"N\xE3o encontrei itens nesse texto."})}_clipOk(){return!!(navigator.clipboard&&navigator.clipboard.readText)&&!this._clipFailed}async _pasteClipboard(){let t="";try{t=await navigator.clipboard.readText()}catch{this._clipFailed=!0,this._focusImportText(),this._showToast("Este aparelho n\xE3o deixa o app ler o que foi copiado. Toque e segure no campo e escolha Colar."),this.requestUpdate();return}if(!t){this._focusImportText(),this._showToast("N\xE3o h\xE1 nada copiado.");return}this._setForm({text:t,error:null})}_setImportItem(t,e){let a=this._form.items.slice();a[t]={...a[t],...e},this._setForm({items:a})}_importTargets(){let t=this._form||{};return this._L.filter(e=>Y(e.features,U.CREATE)&&!e.unavailable&&(!e.hidden||e.id===t.target))}_importListOf(t){let e=this._importTargets();return t.list&&e.some(a=>a.id===t.list)&&t.list||this._form.target}_openEdit(t,e,a=!1){if(!a&&this._mirrored(t.id,e.uid)&&this._abrirCrono(t,e))return;let s=Ot(e.due),i=this._ruleFor(t.id,e);this._openSheet("item",{mode:"edit",listId:t.id,key:st(e),target:t.id,summary:e.summary||"",description:Nt(e.description),hadNotes:!!Nt(e.description).trim(),mirrored:this._mirrored(t.id,e.uid),due:e.due||null,date:s?s.date:null,time:s?s.time:null,de:{summary:e.summary||"",description:Nt(e.description).trim(),date:s?s.date:null,time:s?s.time:null,iguais:(t.items||[]).filter(r=>r!==e&&!gt(r)&&r.summary===e.summary).map(st)},...this._repForm(i),points:this._rawPoints(t.id,e.summary),pointsOrig:this._rawPoints(t.id,e.summary),room:this._roomIdOf(t.id,e.summary),rooms:this._roomIdsOf(t.id,e.summary),roomsOrig:this._roomIdsOf(t.id,e.summary),equips:this._equipIdsOf(t.id,e.summary),equipsOrig:this._equipIdsOf(t.id,e.summary),ext:this._externalRaw(t.id,e.summary),extOrig:this._externalRaw(t.id,e.summary),passos:this._passosOf(t.id,e.summary),passosOrig:this._passosOf(t.id,e.summary),photos:this._photosOf(t.id,e.summary),photosOrig:this._photosOf(t.id,e.summary),photosAt:{list:t.id,summary:e.summary}}),this._loadPoints()}async _recusar(t){this._falta=t,await this.updateComplete,ea(this.renderRoot&&this.renderRoot.querySelector(`.sheet [data-obrigatorio="${t}"]`))}_oQueFalta(t,e){return this._falta===t?c`<span class="field-hint" id="falta-${t}" role="alert">${e}</span>`:u}_setForm(t){"date"in t&&!("dateAuto"in t)&&(t={...t,dateAuto:!1});let e=this._form;e&&(e.erro||e.aviso)&&!["busy","erro","aviso"].some(a=>a in t)&&Object.keys(t).some(a=>!this._guarda||this._guarda.chaves.includes(a))&&(t={...t,erro:"",aviso:""}),this._form={...e,...t}}_guardaPrazo(t){let e=(this._list(t.target)||{}).features;return{dia:this._dueOn()&&(Y(e,U.DUE_DATE)||Y(e,U.DUE_DATETIME)),hora:Y(e,U.DUE_DATETIME)}}_dataDoNome(t){let e=this._form,{dia:a,hora:s}=this._guardaPrazo(e);if(e.mode!=="add"||!a||e.date&&!e.frase)return{summary:t};let i=Fo(t,{hora:s,nao:e.fraseNao||""});return i?e.frase===i.trecho?{summary:t}:{summary:t,frase:i.trecho,date:i.date,time:i.time,cal:null}:e.frase?{summary:t,frase:null,date:null,time:null,cal:null}:{summary:t}}_fraseDe(t){let{dia:e,hora:a}=t.frase&&t.date?this._guardaPrazo(t):{},s=e?Fo(t.summary,{hora:a}):null,i=s&&Ct(t.time&&a?`${t.date}T${t.time}:00`:t.date).text;return s&&{...s,diz:i.charAt(0).toLowerCase()+i.slice(1)}}_repForm(t){let e=t&&!t.tipo&&t.days||0,a={rmodo:t?t.tipo||"depois":"nao",repeat:e,repeatCustom:!!e&&!ll.some(s=>s.days===e),rdias:t&&t.tipo==="semana"?[...t.dias]:[],rdia:t&&t.dia||null,rmes:t&&t.mes||null,rcada:t&&t.cada||null,rdesde:t&&t.desde||null,ruteis:!!(t&&t.uteis)};return{...a,repeatOrig:this._repKey(a)}}_repSpec(t){let e=t.ruteis?{uteis:!0}:{};return t.rmodo==="depois"&&t.repeat>0?{days:t.repeat,...e}:t.rmodo==="semana"&&(t.rdias||[]).length?{tipo:"semana",dias:t.rdias.toSorted((a,s)=>a-s),...e}:t.rmodo==="mes"&&t.rdia>=1&&t.rdia<=31?{tipo:"mes",dia:t.rdia,...e}:t.rmodo==="ano"&&t.rdia&&t.rmes?{tipo:"ano",dia:t.rdia,mes:t.rmes,...e}:t.rmodo==="meses"&&t.rdia&&t.rcada===1?{tipo:"mes",dia:t.rdia,...e}:t.rmodo==="meses"&&t.rdia&&t.rcada?{tipo:"meses",cada:t.rcada,dia:t.rdia,desde:t.rdesde||(t.date&&!t.dateAuto?t.date.slice(0,7):Er(t.rdia,Xt(new Date))),...e}:null}_repKey(t){return JSON.stringify(this._repSpec(t))}_ruleSpec(t){let e=t.tipo?Object.fromEntries(["tipo","dias","dia","mes","cada","desde"].filter(a=>t[a]!=null).map(a=>[a,t[a]])):{days:t.days};return t.uteis?{...e,uteis:!0}:e}_repDate(t,e){let a=this._repSpec(t),s=this._dueOn()&&(Y(e,U.DUE_DATE)||Y(e,U.DUE_DATETIME));return a&&a.tipo&&s&&(!t.date||t.dateAuto)?{date:uo(a,Xt(new Date)),dateAuto:!0}:(!a||!a.tipo)&&t.dateAuto?{date:null,time:null,dateAuto:!1}:{}}_setRepModo(t,e){let a=this._form,s=a.date?new Date(`${a.date}T12:00:00`):new Date,i={...a,rmodo:t};t==="depois"&&!a.repeat&&(i.repeat=7),t==="semana"&&!(a.rdias||[]).length&&(i.rdias=[s.getDay()]),(t==="mes"||t==="meses")&&!a.rdia&&(i.rdia=s.getDate()),t==="meses"&&!a.rcada&&(i.rcada=6),t==="ano"&&!a.rmes&&([i.rdia,i.rmes]=[s.getDate(),s.getMonth()+1]),this._setForm({rmodo:t,repeat:i.repeat,rdias:i.rdias,rdia:i.rdia,rmes:i.rmes,rcada:i.rcada,...this._repDate(i,e)})}_setRepData(t,e){let a={...this._form,...t},s=a.rmodo==="ano"?po(2024,a.rmes-1):31,i={rmes:a.rmes,rdia:Math.max(0,Math.min(s,a.rdia||0))||null,rcada:Math.max(0,Math.min(120,a.rcada||0))||null};"rcada"in t&&(i.rdesde=null),this._setForm({...i,...this._repDate({...a,...i},e)})}_setRepUteis(t,e){this._setForm({ruteis:t,...this._repDate({...this._form,ruteis:t},e)})}_toggleRepDia(t,e){let a=this._form,s=(a.rdias||[]).includes(t)?a.rdias.filter(i=>i!==t):[...a.rdias||[],t].sort((i,r)=>i-r);this._setForm({rdias:s,...this._repDate({...a,rdias:s},e)})}_setRepDia(t,e){let a=Math.max(0,Math.min(31,t||0))||null;this._setForm({rdia:a,...this._repDate({...this._form,rdia:a},e)})}_voltaTexto(t,e){if(!t.tipo){let s=Xt(new Date);return`volta ${this._returnLabel(this._reopenAt(t.uteis?Or(s,qr(t,s)):t.days))}`}let a=Ot(e&&e.due);return`pr\xF3xima ${this._returnLabel(this._diaMs(Mr(t,a&&a.date,Xt(new Date))))}`}_voltaDe(t){return t.next_due?`pr\xF3xima ${this._returnLabel(this._diaMs(t.next_due))}`:`volta ${this._returnLabel(t.reopen_at)}`}_diaMs(t){let[e,a,s]=String(t).split("-").map(Number);return new Date(e,a-1,s).getTime()}_confirmClearDone(t){this._openSheet("confirm",{title:"Limpar conclu\xEDdos?",text:`${W(t.done,"item conclu\xEDdo vai","itens conclu\xEDdos v\xE3o")} ser apagado${t.done===1?"":"s"} de \u201C${t.name}\u201D.`,label:"Limpar",run:async()=>{this._closeSheet(),this._haptic("warning"),await this._call("remove_completed_items",{},t.id)&&this._showToast("Conclu\xEDdos apagados")}})}_formColor(t,e){return t.color==="sem"?Js:Vt(t.color)||e.autoColor||e.color}_ownersOn(){return this._app("owners_on",!1)===!0}_openCustomize(t){this._openSheet("customize",{listId:t.id,name:t.name===t.origName?"":t.name,color:t.colorId,icon:t.iconPref,hidden:t.hidden,deadlines:!t.datesInfo,owner:t.owner||""}),this._people===void 0&&this._loadPeople()}async _loadPeople(){if(!this._peopleLoading){this._peopleLoading=!0;try{this._people=this._prefsRemote?await this.hass.callWS({type:"resolvia/people"}):[]}catch{this._people=[]}this._peopleLoading=!1,this.requestUpdate()}}_dragStart(t,e,a){if(t.pointerType==="mouse"&&t.button!==0)return;t.preventDefault();let s=t.currentTarget,i=s.closest(".item"),r=i.parentElement,n=[...r.querySelectorAll(":scope > .item[data-drag]")],l=n.indexOf(i);if(l<0)return;let d=this.renderRoot.querySelector("main"),p=n.map($=>$.getBoundingClientRect()),h=d.scrollTop,m=p.map($=>$.top+$.height/2+h),f=p[l].height,b=new Set(p.map($=>Math.round($.left))).size>1,y={y:t.clientY,x:t.clientX,target:l,raf:0,lastY:t.clientY,lastX:t.clientX};try{s.setPointerCapture(t.pointerId)}catch{}i.classList.add("dragging"),n.forEach(($,O)=>O!==l&&$.classList.add("shifting")),this._haptic("selection");let _=()=>{let $=y.lastY-y.y+(d.scrollTop-h),O=b?y.lastX-y.x:0;i.style.transform=b?`translate(${O}px, ${$}px)`:`translateY(${$}px)`;let M=0;if(b){let V=p[l].left+p[l].width/2+O,P=m[l]+$,T=1/0;p.forEach((A,F)=>{let j=Math.hypot(A.left+A.width/2-V,m[F]-P);j<T&&([T,M]=[j,F])})}else{let V=m[l]+$;for(let P=0;P<n.length;P++)P!==l&&m[P]<V&&M++}M!==y.target&&(y.target=M,this._haptic("selection")),n.forEach((V,P)=>{if(P===l)return;let T=l<M&&P>l&&P<=M?-1:M<l&&P>=M&&P<l?1:0;T?b?V.style.transform=`translate(${p[P+T].left-p[P].left}px, ${p[P+T].top-p[P].top}px)`:V.style.transform=`translateY(${T*f}px)`:V.style.transform=""})},g=()=>{let $=d.getBoundingClientRect(),O=70,M=0;y.lastY<$.top+O?M=-Math.ceil(($.top+O-y.lastY)/6):y.lastY>$.bottom-O&&(M=Math.ceil((y.lastY-($.bottom-O))/6)),M&&(d.scrollTop+=M,_()),y.raf=requestAnimationFrame(g)};y.raf=requestAnimationFrame(g);let w=$=>{y.lastY=$.clientY,y.lastX=$.clientX,_()},q=()=>{cancelAnimationFrame(y.raf),s.removeEventListener("pointermove",w),s.removeEventListener("pointerup",q),s.removeEventListener("pointercancel",q),n.forEach($=>{$.classList.remove("shifting","dragging"),$.style.transform=""}),y.target!==l&&this._commitMove(e,a,n.map($=>$.dataset.key),l,y.target,r.classList.contains("list-grp"))};s.addEventListener("pointermove",w),s.addEventListener("pointerup",q),s.addEventListener("pointercancel",q)}async _commitMove(t,e,a,s,i,r=!1){let n=a.slice(),[l]=n.splice(s,1);n.splice(i,0,l);let d=t.items.slice(),p=d.findIndex(y=>st(y)===l),[h]=d.splice(p,1),m=i===0?void 0:n[i-1];if(r&&i===0&&n.length>1){let y=d.findIndex(_=>st(_)===n[1]);m=y>0?st(d[y-1]):void 0}let f=m?d.findIndex(y=>st(y)===m):-1;d.splice(f+1,0,h),this._setItems(t.id,d);let b={type:"todo/item/move",entity_id:t.id,uid:l};m&&(b.previous_uid=m);try{await this.hass.callWS(b)}catch{this._setItems(t.id,t.items),this._showToast("N\xE3o deu para reordenar esta lista")}}render(){if(!this.hass)return u;let t=this._dark,e=this._accent(),a=this._view(),s=`--rv-accent:${e.fill};--rv-accent-ink:${t?e.claro||e.fill:e.ink};--rv-accent-soft:${Qs(e.fill,t?.18:.14)};--rv-accent-ink-light:${e.ink};`,i=this._janela||this._dadosNaoAbriu()?0:this._agoraAtencao(),r=c`${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()} ${this._renderPhotoView()}
        ${this._canImport()?c`<input id="rv-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${l=>this._onFiles(l)} @cancel=${()=>this._sobraSai()} />
              <input id="rv-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${l=>this._onFiles(l)} @cancel=${()=>this._sobraSai()} />`:u}`;if(this._janela)return c`<div class="root janela" style=${s}>${this._renderJanelaVazia()} ${r}</div>`;let n;return a.name==="list"?n=this._renderList(a.id):a.name==="lists"?n=this._renderLists():a.name==="search"?n=this._renderSearch():a.name==="more"?n=this._renderMore():a.name==="listas"?n=this._renderMoreScreen("Listas",this._listsStatus(),this._renderListsTab()):a.name==="graficos"?n=this._dadosNaoAbriu()?c`<section class="page">${this._renderPageHead("Gr\xE1ficos",null,"lateral")}${this._dadosCard()}</section>`:this._renderCharts():a.name==="relatorio"?n=this._renderReport():a.name==="sobre"?n=this._renderMoreScreen("Sobre",null,Ti({app:"ResolvIA",version:Lo,novidades:this._novidades})):a.name==="config"?n=this._renderConfig():n=this._dadosNaoAbriu()?c`<section class="page">${this._renderPageHead("Agora",null)}</section>`:this._renderSuggest(),c`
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
    `}_canNewList(){return!!(this.hass.user&&this.hass.user.is_admin)}_administra(){let t=this.hass&&this.hass.user;return!t||t.is_admin!==!1}_newList(){if(this._prefsRemote)return this._openNovaLista();this._openInHA("/config/integrations/dashboard/add?domain=local_todo")}_renderNewList(){return this._canNewList()?c`<div class="btn-row sec-actions nova-fim"><button class="btn nova" @click=${()=>this._newList()}>${v("list-plus")}Nova lista</button></div>`:u}_dobrarTudo(t,e=!0,a=1,s=!1){let i=c`<button type="button" class="dobrar-tudo" data-cabecas=${t} data-escopo=".page" data-min=${a} ?data-todas=${s} hidden></button>`;return e?c`<div class="dobrar-linha">${i}</div>`:i}_addHere(t){return this._addLista(t)?this._newList():this._openAdd(t.name==="list"?t.id:null)}_addLista(t){return(t.name==="listas"||!this._L.length)&&this._canNewList()}_addNome(t){return this._addLista(t)?"Nova lista":"Novo item"}_addRotulo(t){return`Adicionar: ${this._addNome(t).toLowerCase()}`}_renderNav(t,e=this._agoraAtencao()){let a=t.name==="list"?"lists":wa.includes(t.name)?"more":t.name,s=(i,r,n,l,d=0)=>c`
      <button class="tab ${a===i?"on":""}" @click=${()=>this._goTab(r)} aria-label=${d?`${n}: ${cl(d)}`:n}>
        ${v(l)}<span>${n}</span>
        ${d?c`<span class="badge">${d>99?"99+":d}</span>`:u}
      </button>
    `;return c`
      <nav>
        <div class="tabs">
          ${s("home","","Agora","clock",e)} ${s("search","/buscar","Tarefas","square-check-big")}
          <button class="tab fab" @click=${()=>this._addHere(t)} aria-label=${this._addRotulo(t)} title=${this._addNome(t)}>
            <span class="pill">${v("plus")}</span>
          </button>
          ${""}${s("lists","/minhas-listas","Cat\xE1logo","list-checks")} ${s("more","/mais","Mais","ellipsis")}
        </div>
      </nav>
    `}_renderSide(t,e=this._agoraAtencao()){let a=this._byPending(this._visible()),s=vt((this._sideQ||"").trim()),i=a.filter(l=>pa(l.name,s)),r=t.name==="graficos"||t.name==="relatorio"?t.name:wa.includes(t.name)?"more":t.name,n=(l,d,p,h,m=0,f="")=>c`<button class="side-link" data-caminho=${d||"/"} aria-current=${r===l?"page":"false"} @click=${()=>this._goTab(d)} title=${this._ladoCurto?p:u}>
      ${v(h)}<span>${p}</span>${m?c`<span class="side-badge" aria-label=${cl(m)}>${m>99?"99+":m}</span>`:u}${f?c`<kbd>${f}</kbd>`:u}
    </button>`;return c`<aside class="side" aria-label="Navegação">
      <div class="side-alto">${this._marca("side-brand",this._ladoCurto)}${this._dobraLado()}</div>
      <div class="side-nav">
        ${n("home","","Agora","clock",e)} ${n("search","/buscar","Tarefas","square-check-big",0,"/")}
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
              ${i.length?u:c`<p class="side-vazio">${Bs}</p>`}
              ${i.map(l=>c`<button class="side-list" data-resultado data-caminho=${`/lista/${l.id}`} aria-current=${t.name==="list"&&t.id===l.id?"page":"false"} style=${_t(l.color,this._dark)} @click=${()=>this._go(`/lista/${l.id}`)}>
                  ${l.icon?c`<span class="side-tile">${v(l.icon)}</span>`:c`<span class="side-tile sem"></span>`}<span class="sl-name">${l.name}</span><span class="sl-num">${l.pending||""}</span>
                </button>`)}
            </div>`:u}
      <div class="side-foot">ResolvIA ${Lo}</div>
    </aside>`}_renderTopActs(){return c`<div class="top-acts">
      ${this._renderChatBtn()}${this._renderMicBtn()}
      ${""}
      <button class="btn nova sm" aria-label=${this._addRotulo(this._view())} title=${this._addNome(this._view())} @click=${()=>this._addHere(this._view())}>${v("plus")}Adicionar</button>
    </div>`}_renderPageHead(t,e,a=!1,s=!0){let i=s?(this.hass.user&&this.hass.user.name||"").trim().split(/\s+/)[0]:"";return c`<header class="brand-head">
      ${this._renderBrandRow(i)}
      ${a?c`<button class="uplink ${a==="lateral"?"na-lateral":""}" @click=${()=>this._toMenu()}>${v("chevron-left")}Mais</button>`:u}
      <h1 class="page-title">${nl[t]?c`<span class="mais-ic page-ic" aria-hidden="true">${v(nl[t])}</span>`:u}${t}</h1>
    </header>${t==="Agora"?this._dadosCard():u}`}_marca(t,e=!1){return c`<button type="button" class="${t} marca" tabindex="-1" aria-label="Ir para o Agora" title="Agora" @click=${()=>this._goTab("")}>${Wr()}${e?u:c`Resolv<span>IA</span>`}</button>`}_dobraLado(){let t=this._ladoCurto?"Abrir o menu":"Recolher o menu";return c`<button type="button" class="side-dobra" tabindex="-1" aria-label=${t} title=${t} @click=${()=>this._dobrarLado()}>${v(this._ladoCurto?"panel-left-open":"panel-left-close")}</button>`}_dobrarLado(){this._ladoCurto=!this._ladoCurto,ft.set(pl,this._ladoCurto),this.toggleAttribute("lado-curto",this._ladoCurto),this.updateComplete.then(()=>window.dispatchEvent(new Event("resize")))}_renderBrandRow(t,e=void 0){return c`<div class="head-row"><p class="eyebrow">${this._marca("brand")}${t?c`<span class="sep"> · </span>Olá, ${t}`:""}</p>${this._renderChatBtn()}${this._renderMicBtn(e)}${this._renderTopActs()}</div>`}_renderHero(){let t=this._visible(),e=t.reduce((n,l)=>n+l.pending,0),a=t.reduce((n,l)=>n+l.late,0),s=t.reduce((n,l)=>n+l.today,0),i=t.filter(n=>n.pending>0).length,r=[];return e&&r.push(`em ${W(i,"lista","listas")}`),s&&r.push(`${s} para hoje`),a&&r.push(`${W(a,"atrasado","atrasados")}`),c`<div class="hero now-hero">
      <div class="rings">${Array.from({length:9},()=>c`<span class="ring"></span>`)}</div>
      <div class="hero-card">
        <div class="hero-kicker">${nr(this.hass.user&&this.hass.user.name)}</div>
        ${e?c`<div class="hero-big">${e}<small>${e===1?"pendente":"pendentes"}</small></div>
              <div class="hero-sub">${r.join(" \xB7 ")}</div>`:c`<div class="hero-big">Tudo<small>resolvido</small></div>
              <div class="stamp">RESOLVIDO</div>`}
        <div class="hero-fold"></div>
      </div>
    </div>`}_byPending(t){return t.toSorted((e,a)=>a.pending-e.pending)}_listasAgruparOps(){return[...this._ownersOn()?[["quem","De quem \xE9","user-round"]]:[],...this._app("group_by_device",!0)?[["dispositivo","De onde vem","layers"]]:[],["nenhum","Nenhum","layout-grid"]]}_listasAgruparNow(t=this._listasAgruparOps()){let e=ft.get(yl,"")||"";return t.some(([a])=>a===e)?e:t[0][0]}_renderListasAgrupar(t,e){if(t.length<2)return u;let a=je(ft.get($l)),s=(t.find(([r])=>r===e)||t[0])[1],i=r=>{this._haptic("light"),ft.set(yl,r),this.requestUpdate()};return c`<button type="button" class="filters-label agrupar-l" id="listas-agrupar" tabindex="-1" aria-expanded=${a?"false":"true"} @click=${()=>{this._haptic("light"),ft.set($l,!a),this.requestUpdate()}}>${v("layers","lbl-ic")}Agrupar por${a?c`<span class="filters-val">· ${s}</span>`:u}</button>
      <div class="incluir ${a?"shut":""}">
        <div class="seg agrupar-seg" role="radiogroup" aria-labelledby="listas-agrupar" style="--n:${t.length}">
          ${t.map(([r,n,l])=>c`<button type="button" class=${e===r?"on":""} role="radio" aria-checked=${e===r?"true":"false"} @click=${()=>i(r)}>${v(l)}<span>${n}</span></button>`)}
        </div>
      </div>`}_renderLists(){let t=this._semLista();if(t)return c`<section class="page">${this._renderPageHead("Cat\xE1logo",null)}${t}</section>`;let e=l=>this._casa("minhas",l.name),a=this._byPending(this._visible()).filter(e),s=this._listasAgruparOps(),i=this._listasAgruparNow(s),r=ar(a,[],i),n=new Set(ft.get(kl,[])||[]);return c`
      <section class="page">
        ${this._renderPageHead("Cat\xE1logo",null)}

        ${""}
        ${this._buscaCampo("minhas","Procurar nas listas",!a.length,this._dobrarTudo(".panel.grp > .grp-head",!1))}
        ${s.length>1?c`<div class="panel alto-lista">${this._renderListasAgrupar(s,i)}</div>`:u}
        <div class="groups ${r.length>1?"two":""}" data-resultados>
        ${r.map(l=>{let d=r.length>1||i==="dispositivo"&&l.key,p=`${i}:${l.key}`,h=n.has(p);return c`
            <div class="panel grp ${h?"fechada":""}" data-grupo=${p}>
              <button type="button" class="grp-head ${d?"":"desk-only"}" tabindex="-1" aria-expanded=${h?"false":"true"} @click=${()=>{this._haptic("light"),h?n.delete(p):n.add(p),ft.set(kl,[...n]),this.requestUpdate()}}><span class="sec-ic" aria-hidden="true">${v(l.icon)}</span><span class="grp-t"><h2>${l.name}</h2><small>${W(l.lists.length,"lista","listas")}</small></span></button>
              ${h?u:c`${l.lists.map(m=>this._renderListCard(m,i!=="dispositivo"))}`}
            </div>
          `})}
        </div>
      </section>
    `}_renderHomeSearch(){let t=this._visible().reduce((e,a)=>e+(a.items&&a.items.length||0),0);return c`<form class="search-box home-search" role="search" @submit=${e=>{e.preventDefault(),this._query=e.target.q.value.trim(),this._toSearch()}}>
      ${v("search")}
      <input type="search" name="q" placeholder="Procurar" aria-label=${t?`Procurar entre ${W(t,"item","itens")}`:"Procurar nas listas"} autocomplete="off" enterkeyhint="search" @input=${e=>{e.target.value.trim()&&(this._query=e.target.value,e.target.value="",this._toSearch())}} />
      <kbd>/</kbd>
    </form>`}_listCardLabel(t,e){if(t.unavailable||!t.items)return`${t.name}: ${t.unavailable?"indispon\xEDvel":"carregando"}`;let a=[e&&t.group?t.group:"",t.pending?W(t.pending,"pendente","pendentes"):"nada pendente",t.done?W(t.done,"conclu\xEDdo","conclu\xEDdos"):""];return t.late&&a.push(`${t.late} ${t.late===1?"atrasado":"atrasados"}`),t.today&&a.push(`${t.today} ${t.today===1?"vence":"vencem"} hoje`),`${t.name}: ${a.filter(Boolean).join(", ")}`}_renderListCard(t,e){let a=t.pending+t.done,s=a?Math.round(t.done/a*100):0,i=[],r=[e&&t.group];t.unavailable?r.push("Indispon\xEDvel"):t.items?(r.push(t.pending?"":"Nada pendente",t.done?W(t.done,"conclu\xEDdo","conclu\xEDdos"):""),t.late&&i.push(c`<span class="tag late">${v("circle-alert")}${W(t.late,"atrasado","atrasados")}</span>`),t.today&&i.push(c`<span class="tag today">${v("clock")}${t.today} hoje</span>`)):r.push("Carregando\u2026");let n=r.filter(Boolean).join("\xA0\xB7\xA0");n&&i.unshift(c`<span>${n}</span>`);let l=t.unavailable?"\u2013":t.pending||(t.items?"":"\u2013");return c`
      <button class="list-card ${t.unavailable?"off":""}" data-resultado style=${_t(t.color,this._dark)} aria-label=${this._listCardLabel(t,e)} @click=${()=>this._go(`/lista/${t.id}`)}>
        ${t.icon?c`<span class="tile">${v(t.icon)}</span>`:u}
        <span class="lc-main">
          <span class="lc-title">${t.name}</span>
          ${i.length?c`<span class="lc-meta">${i}</span>`:u}
          ${a?c`<span class="bar"><i style="width:${s}%"></i></span>`:u}
        </span>
        <span class="lc-num ${l?"":"zero"}">${l||v("circle-check")}</span>
      </button>
    `}_renderList(t){let e=this._list(t);if(!e)return c`<section class="page">
        <div class="panel">
          <div class="empty">
            <div class="em-icon">${v("circle-alert")}</div>
            <h3>Lista não encontrada</h3>
            <p>A lista pode ter sido apagada ou renomeada no Home Assistant.</p>
          </div>
        </div>
        <button class="btn outline" style="width:100%" @click=${()=>this._go("",!0)}>${v("house")}Voltar ao Agora</button>
      </section>`;let a=Y(e.features,U.CREATE)&&!e.unavailable,s=Y(e.features,U.UPDATE),i=Y(e.features,U.MOVE),r=Y(e.features,U.DELETE),n=e.items?e.items.filter(w=>this._casa("itens",w.summary,Nt(w.description||""))):e.items,l=this._selOn(t)&&!!e.items&&e.items.some(w=>!gt(w)),d=n?n.filter(w=>!gt(w)||!l&&this._recent.has(st(w))):[],p=n&&!l?n.filter(w=>gt(w)&&!this._recent.has(st(w))):[],h=e.items?e.items.length:0,m=this._doneOpen[t]!==void 0?this._doneOpen[t]:this._app("show_done",!1),f=_t(e.color,this._dark),b=i&&s&&!this._buscando("itens"),y=(w,q=!0)=>l?this._renderItem(e,w,{selecting:!0,selected:this._sel.keys.has(st(w)),locked:this._bulkLocked(e,w)}):this._renderItem(e,w,{draggable:b&&q&&!gt(w),selectable:r&&!gt(w)&&!this._bulkLocked(e,w)}),_=l?u:this._renderFila(t),g=()=>l?u:this._dobrarTudo(".grp-h, .fila > .mais-head",!1,1);return c`
      <section class="page ${l?"selecting-page":""}">
        <header class="brand-head list-brand">${this._renderBrandRow((this.hass.user&&this.hass.user.name||"").trim().split(/\s+/)[0],e.id)}</header>
        <div class="detail-head">
          <button class="icon-btn" @click=${()=>this._back()} aria-label="Voltar">${v("chevron-left")}</button>
          ${e.icon?c`<span class="mais-ic page-ic" style=${f} aria-hidden="true">${v(e.icon)}</span>`:u}
          <div class="dh-text">
            ${""}
            <h1 class="display">${e.name}</h1>
          </div>
        </div>
        ${""}
        <div class="progress" role="img" style=${f} aria-label=${h?`${e.done} de ${h} conclu\xEDdos`:"Nenhum item"}>
          <span class="bar"><i style="width:${h?Math.round(e.done/h*100):0}%"></i></span>
        </div>
        ${""}
        ${""}
        ${""}
        ${e.items&&e.items.length>1?this._buscaCampo("itens","Procurar item",!!n&&!n.length,g()):u}
        ${_}
        ${e.unavailable?c`<div class="panel"><div class="empty"><div class="em-icon">${v("circle-alert")}</div><h3>Lista indisponível</h3><p>O Home Assistant não está conseguindo falar com a integração desta lista agora. Confira a integração em Configurações › Dispositivos e serviços do Home Assistant.</p></div></div>`:n?d.length?c`${this._renderListAgrupar(e,d)}
                  ${l?this._renderSelHead(this._sel.keys,d.filter(w=>!this._bulkLocked(e,w)).map(st),w=>this._sel={...this._sel,keys:w},()=>this._endSelect()):c`<div class="res-head">
                    <p class="page-sub">${W(d.filter(w=>!gt(w)).length,"pendente","pendentes")}</p>
                    ${e.items&&e.items.length>1?u:g()}
                    ${r?c`<button class="text-btn" @click=${()=>this._startSelect(e)}>${v("list-checks")}Selecionar</button>`:u}
                  </div>`}${this._listGroupNow(d)?this._renderListGroups(e,d,y):c`<div class="panel items" data-resultados>${Ut(d,st,w=>y(w,Zs(d)))}</div>`}
                  ${l?c`<div class="sel-bar ${r?"tres":"dois"}">
                        ${r?this._renderSelApagar():u}
                        <button class="btn outline" ?disabled=${!this._bulkRows().length} @click=${()=>this._openSheet("move",{listId:e.id})}>${v("arrow-right-left")}Mover</button>
                        ${this._renderSelAlterar()}
                      </div>`:u}`:this._buscando("itens")||!h&&_!==u?u:c`<div class="panel">
                  <div class="empty">
                    ${h?c`<div class="big-stamp">RESOLVIDO</div>
                          <h3>Nada pendente</h3>`:c`<div class="em-icon">${v(e.icon)}</div>
                          <h3>Lista vazia</h3>
                          <p>${a?"Toque em Adicionar para p\xF4r o primeiro item.":"Esta lista n\xE3o aceita itens novos por aqui."}</p>`}
                  </div>
                </div>`:c`<div class="panel">${[70,52,84].map(w=>c`<div class="skeleton" style="width:${w}%"></div>`)}</div>`}
        ${""}
        ${p.length?c`<div class="panel items search-list list-grp feitos" data-resultados data-group="feitos">
              <button type="button" class="grp-h" tabindex="-1" aria-expanded=${m?"true":"false"} @click=${()=>{this._haptic("light"),this._doneOpen={...this._doneOpen,[t]:!m}}}><span class="tile">${v("circle-check")}</span><span class="grp-t"><b>Concluídos</b><span class="grp-n">${W(p.length,"item","itens")}</span></span></button>
              ${m?c`${Ut(p,st,w=>this._renderItem(e,w))}
                    ${r?c`<button class="btn outline danger limpar" @click=${()=>this._confirmClearDone(e)}>${v("trash")}Limpar</button>`:u}`:u}
            </div>`:u}
        ${!s&&n&&n.length?c`<p class="foot">Esta lista é só leitura: o Home Assistant não deixa editar os itens dela.</p>`:u}
      </section>
    `}_listGroupOps(){return[...this._dueOn()?[["prazo","Prazo","calendar-days"]]:[],...this._rooms&&this._rooms.encontrado&&this._roomsOn()?[["comodo","C\xF4modo","door-open"]]:[],...this._extOn()?[["quem","Quem faz","hard-hat"]]:[]]}_listGroupNow(t=null){if(t&&!t.length)return"";let e=this._listGroupOps();if(!e.length)return"";let a=ft.get(xl,"prazo")||"prazo";return e.some(([s])=>s===a)?a:e[0][0]}_renderListAgrupar(t,e){let a=this._listGroupOps();if(!e.length||a.length<2)return u;let s=this._listGroupNow(e),i=je(ft.get(_l)),r=(a.find(([l])=>l===s)||a[0])[1],n=l=>{this._haptic("light"),ft.set(xl,l),this.requestUpdate()};return c`<div class="panel alto-lista"><button type="button" class="filters-label agrupar-l" id="lista-agrupar" tabindex="-1" aria-expanded=${i?"false":"true"} @click=${()=>{this._haptic("light"),ft.set(_l,!i),this.requestUpdate()}}>${v("layers","lbl-ic")}Agrupar por${i?c`<span class="filters-val">· ${r}</span>`:u}</button>
      <div class="incluir ${i?"shut":""}">
        <div class="seg agrupar-seg" role="radiogroup" aria-labelledby="lista-agrupar" style="--n:${a.length}">
          ${a.map(([l,d,p])=>c`<button type="button" class=${s===l?"on":""} role="radio" aria-checked=${s===l?"true":"false"} @click=${()=>n(l)}>${v(p)}<span>${d}</span></button>`)}
        </div>
      </div></div>`}_listGroups(t,e,a){let s=new Map,i=(l,d)=>(s.has(l)?s.get(l):s.set(l,[]).get(l)).push(d);if(a==="prazo"){let l=new Date;for(let p of e){let h=t.noDue?null:Ct(p.due,l);i(h?Se.find(m=>m.test(h)).id:"none",{i:p,at:h?h.at.getTime():0})}return[...Se.map(p=>[p.id,p.title,p.icon]),["none","Sem prazo","calendar-off"]].filter(([p])=>s.has(p)).map(([p,h,m])=>({id:`prazo:${p}`,name:h,icon:m,rows:s.get(p).sort((f,b)=>f.at-b.at).map(f=>f.i)}))}if(a==="comodo"){for(let d of e)i(this._roomIdOf(t.id,d.summary)||"",d);return[...this._roomList().map(d=>d.id).filter(d=>s.has(d)).map(d=>({id:`comodo:${d}`,name:this._roomName(d),icon:this._comodoIc(d),tile:this._comodoCor(d),rows:s.get(d)})),...s.has("")?[{id:"comodo:",name:"Sem c\xF4modo",icon:"ban",rows:s.get("")}]:[]]}let r=new Map;for(let l of e){let d=this._externalOf(t.id,l.summary),p=d?d===!0?"ext":`ext:${vt(d)}`:"casa";typeof d=="string"&&!r.has(p)&&r.set(p,d),i(p,l)}let n=[...r.entries()].sort((l,d)=>l[1].localeCompare(d[1],"pt-BR"));return[...s.has("casa")?[{id:"quem:casa",name:"N\xF3s mesmos",icon:"house",rows:s.get("casa")}]:[],...n.map(([l,d])=>({id:`quem:${l}`,name:d,icon:"hard-hat",rows:s.get(l)})),...s.has("ext")?[{id:"quem:ext",name:"Servi\xE7o externo",icon:"hard-hat",rows:s.get("ext")}]:[]]}_renderListGroups(t,e,a){let s=new Set(ft.get(wl,[])||[]),i=this._listGroupNow(e);return this._listGroups(t,e,i).map(r=>{let n=(i!=="prazo"||r.id==="prazo:none")&&Zs(r.rows),l=`${t.id}|${r.id}`,d=s.has(l);return c`<div class="panel items search-list list-grp" data-resultados data-group=${r.id}>
        <button type="button" class="grp-h" tabindex="-1" aria-expanded=${d?"false":"true"} @click=${()=>{this._haptic("light"),d?s.delete(l):s.add(l),ft.set(wl,[...s]),this.requestUpdate()}}><span class="tile" style=${r.tile||""}>${v(r.icon)}</span><span class="grp-t"><b>${r.name}</b><span class="grp-n">${W(r.rows.length,"item","itens")}</span></span></button>
        ${d?u:Ut(r.rows,st,p=>a(p,n))}
      </div>`})}_selOn(t){return!!(this._sel&&this._sel.listId===t&&this._sel.path===this._path)}_startSelect(t,e=null){this._sel={listId:t.id,path:this._path,keys:new Set(e?[st(e)]:[])},this._haptic("light"),this._selEntry()}_selEntry(){try{history.state&&history.state.rvSel||history.pushState({...history.state||{},rvSel:!0},"")}catch{}}_selExit(){if(history.state&&history.state.rvSel){if(history.state.rvSheet){this._selPopAfter=!0;return}this._selPop=!0,history.back()}}_toggleSel(t){let e=new Set(this._sel.keys),a=st(t);e.has(a)?e.delete(a):e.add(a),this._sel={...this._sel,keys:e}}_endSelect(){this._sel=null,this._selExit()}_renderSelHead(t,e,a,s){let i=this._bulkRows().length,r=e.length>0&&e.every(n=>t.has(n));return c`<div class="res-head sel-head">
      <button class="icon-btn" @click=${s} aria-label="Cancelar seleção">${v("x")}</button>
      <b class="res-n">${i?`${i} ${i===1?"selecionado":"selecionados"}`:"Selecionar"}</b>
      <button class="text-btn" ?disabled=${!e.length} @click=${()=>a(r?new Set:new Set([...t,...e]))}>${v(r?"x":"list-checks")}${r?"Nenhum":"Todos"}</button>
    </div>`}_renderSelApagar(){return c`<button class="btn outline danger sel-apagar" ?disabled=${!this._apagaveis().length} @click=${()=>this._confirmApagarSel()}>${v("trash")}Apagar</button>`}_renderSelAlterar(){return c`<button class="btn primary" ?disabled=${!this._bulkRows().length} @click=${()=>this._openBulk()}>${v("pencil")}Alterar</button>`}_renderAdiarSheet(){let t=this._form;return c`
      <div class="sheet-head">
        <h3 class="display">${v("calendar-clock","sh-ic")}Adiar para</h3>
        <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${v("x")}</button>
      </div>
      <p class="confirm-text">${t.nome}</p>
      <div class="field">
        <div class="chip-row grid">
          ${Ja().filter(e=>e.label!=="Hoje").map(e=>c`<button class="pick" @click=${()=>this._adia(e.date)}>${v(Bo(e.label))}<span>${e.label}</span></button>`)}
          <button class="pick" aria-expanded=${t.cal?"true":"false"} @click=${()=>this._toggleCal()}>${v("calendar")}<span>Outra data</span></button>
        </div>
        ${t.cal?this._renderCal(null,e=>this._adia(e)):u}
      </div>
    `}_renderMoveSheet(){let t=this._list(this._form.listId);if(!t||!this._sel)return u;let e=this._bulkRows().length,a=this._L.filter(s=>s.id!==t.id&&Y(s.features,U.CREATE)&&!s.unavailable&&!s.hidden);return c`
      <div class="sheet-head">
        <h3 class="display">${v("arrow-right-left","sh-ic")}Mover ${e} ${e===1?"item":"itens"} para</h3>
        <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${v("x")}</button>
      </div>
      ${a.length?c`<div class="field"><div class="chip-row grid">${a.map(s=>c`<button class="pick list" style=${_t(s.color,this._dark)} @click=${()=>this._moveSelected(s.id)}><span class="dot"></span><span>${s.name}</span></button>`)}</div></div>`:c`<p class="page-sub">Nenhuma outra lista aceita itens novos.</p>`}
    `}_renderText(t,e){return so(t).map(a=>a.url?c`<a class="lnk" href=${a.url} target="_blank" rel="noopener noreferrer" @click=${s=>s.stopPropagation()} title=${a.url}>${v(a.icon)}<span>${a.label}</span></a>`:this._highlight(a.text,e))}_highlight(t,e){let a=e?er(t,e):[];if(!a.length)return t;let s=[],i=0;for(let[r,n]of a)r>i&&s.push(t.slice(i,r)),s.push(c`<mark>${t.slice(r,n)}</mark>`),i=n;return i<t.length&&s.push(t.slice(i)),s}_tecla(t,e){t.target!==t.currentTarget||t.key!=="Enter"&&t.key!==" "||(t.preventDefault(),t.stopPropagation(),e())}_renderItem(t,e,a={}){let s=gt(e),i=!s&&this._dueOn()&&Ct(e.due),r=Y(t.features,U.UPDATE),n=this._ruleFor(t.id,e),l=n?s&&n.reopen_at?c`<span class="tag rep">${v("repeat")}${this._voltaDe(n)}</span>`:c`<span class="tag rep">${v("repeat")}${ee(n)}</span>`:u,d=i||a.showList||n||this._roomIdOf(t.id,e.summary)||this._equipIdOf(t.id,e.summary)||this._externalOf(t.id,e.summary)||this._photosOf(t.id,e.summary).length||this._passosOf(t.id,e.summary).length?c`<div class="chips">
            ${a.showList?c`<span class="tag list">${t.icon?v(t.icon):u}${t.name}</span>`:u}
            ${this._renderExternalTag(t.id,e)} ${this._renderRoomTag(t.id,e)} ${this._renderEquipTag(t.id,e)} ${this._renderPhotoTag(t.id,e)} ${this._renderPassosTag(t.id,e)}
            ${i?t.noDue?c`<span class="tag info" title=${t.canDue?"Prazos desligados: a data \xE9 s\xF3 informa\xE7\xE3o":"Data da integra\xE7\xE3o, n\xE3o \xE9 prazo"}>${v("clock-fading")}${i.text}</span>`:c`<span class="tag ${i.tone==="late"?"late":i.tone==="today"?"today":""}">${v(i.time?"clock":"calendar")}${i.text}</span>`:u}
            ${l}
          </div>`:u;if(a.selecting){let m=!!a.selected,f=()=>a.locked?this._showToast(a.locked):a.onToggle?a.onToggle():this._toggleSel(e);return c`
        <div class="item selecting ${m?"picked":""} ${a.locked?"locked":""}" data-resultado data-key=${st(e)} style=${a.showList?_t(t.color,this._dark):""} title=${a.locked||""}
          role="checkbox" tabindex="0" aria-checked=${m?"true":"false"} aria-disabled=${a.locked?"true":"false"} aria-label="Selecionar ${e.summary||""}"
          @click=${f} @keydown=${b=>this._tecla(b,f)}>
          <span class="sel-mark ${m?"on":""}" aria-hidden="true">${v(a.locked?"lock":"check")}</span>
          <div class="it-body">
            ${""}
            <div class="it-text">${e.summary||""}</div>
            ${Nt(e.description)?c`<div class="it-desc">${Nt(e.description)}</div>`:u}
            ${d}
          </div>
          ${this._renderPointsTag(t.id,e)}
        </div>
      `}let p=r?()=>this._abreTarefa(t,e):null,h=!!p&&so(e.summary||"").some(m=>m.url);return c`
      <div class="item ${s?"done":""}" data-resultado data-key=${st(e)} ?data-drag=${a.draggable} style=${a.showList?_t(t.color,this._dark):""} @contextmenu=${a.onHold?m=>(m.preventDefault(),a.onHold()):a.selectable?m=>(m.preventDefault(),this._startSelect(t,e)):null}>
        <button class="check ${s?"on":""}" role="checkbox" aria-checked=${s?"true":"false"} aria-label=${s?"Marcar como pendente":"Marcar como conclu\xEDdo"} ?disabled=${!r} @click=${()=>this._toggle(t,e)}>
          ${v("check")}
        </button>
        <div class="it-body" @click=${()=>p&&p()}>
          <div class="it-text" ?data-abre=${!!p} role=${p?h?"group":"button":u} tabindex=${p?"0":u} aria-label=${h?`Abrir ${e.summary}`:u} @keydown=${m=>p&&this._tecla(m,p)}>${this._renderText(e.summary||"",a.query)}</div>
          ${Nt(e.description)?c`<div class="it-desc">${this._renderText(Nt(e.description),a.query)}</div>`:u}
          ${a.why?c`<div class="it-why">${v(a.whyIcon||"lightbulb")}<span>${a.why}</span></div>`:u}
          ${d}
        </div>
        ${""}${this._renderPointsTag(t.id,e)}
        ${a.adiar&&!s&&this._podeAdiar(t,e)?c`<button type="button" class="adiar" aria-label="Adiar ${e.summary||""}" @click=${()=>this._openAdiar(t,e)}>${v("calendar-clock")}<span>Adiar</span></button>`:u}
        ${a.draggable?c`<button class="grip" tabindex="-1" aria-label="Arrastar para reordenar" @pointerdown=${m=>this._dragStart(m,t,e)} @click=${m=>m.preventDefault()}>${v("grip-vertical")}</button>`:u}
      </div>
    `}_dueRows(t=this._visible()){let e=[];for(let a of t)if(!a.noDue)for(let s of a.items||[]){if(gt(s)&&!this._recent.has(st(s)))continue;let i=Ct(s.due);i&&e.push({l:a,i:s,d:i})}return e.sort((a,s)=>a.d.at-s.d.at)}_cardHead(t,e,a,s=""){return c`<div class="mais-head due-head"><span class="mais-ic ${s}" aria-hidden="true">${v(t)}</span><h2>${e}</h2><small class="mh-count">${a}</small></div>`}_dueSections(){let t=this._visible(),e=this._dueOn()?this._dueRows(t):[],a=new Set,s=Se.map(d=>{let p=e.filter(h=>!a.has(h)&&d.test(h.d));return p.forEach(h=>a.add(h)),{...d,rows:p}}),i=d=>d.rows.length?c`<div class="panel items due-group" data-card=${d.id}>
            ${this._cardHead(d.icon,d.title,d.rows.length,d.id==="late"?"late":"")}
            ${Ut(d.rows,p=>p.l.id+st(p.i),p=>this._renderItem(p.l,p.i,{showList:!0,adiar:d.id==="late"}))}
          </div>`:u,n=((!t.length||t.some(d=>d.items!==void 0)||t.every(d=>d.unavailable))&&this._dueOn()&&this._repeatOn()?this._rules:[]).filter(d=>d.reopen_at).map(d=>{let p=this._list(d.entity_id),h=p&&p.items&&d.uid?p.items.find(m=>m.uid===d.uid):null;return{r:d,l:p,item:h}}).filter(d=>d.l&&!d.l.hidden).sort((d,p)=>d.r.reopen_at-p.r.reopen_at),l=n.length?c`<div class="panel items due-group" data-card="coming">
          ${this._cardHead("repeat","Voltam sozinhas",n.length)}
          ${Ut(n,d=>d.r.id,d=>d.item?this._renderItem(d.l,d.item,{showList:!0}):c`<div class="item done" style=${_t(d.l.color,this._dark)}>
                    <span class="check on">${v("repeat")}</span>
                    <div class="it-body" @click=${()=>this._go(`/lista/${d.l.id}`)}>
                      <div class="it-text">${d.r.summary}</div>
                      <div class="chips">
                        <span class="tag list">${d.l.icon?v(d.l.icon):u}${d.l.name}</span>
                        <span class="tag rep">${v("repeat")}${this._voltaDe(d.r)}</span>
                      </div>
                    </div>
                  </div>`)}
        </div>`:u;return{cards:Object.fromEntries(s.map(d=>[d.id,i(d)])),coming:l,comingN:n.length,rows:e,late:e.filter(d=>d.d.overdue).length,today:e.filter(d=>!d.d.overdue&&d.d.diff===0).length}}_renderSearchWho(){let t=this._searchPeople();if(!t.length)return u;let e=this._searchWhoNow(),a=s=>{this._haptic("light"),this._searchWho=s,this.requestUpdate()};return c`<span class="filters-sub" id="incluir-quem">${v("user-round","lbl-ic")}De quem é</span>
      <div class="filters who-filter" role="radiogroup" aria-labelledby="incluir-quem" style="--n:${t.length+1}">${["",...t].map(s=>{let i=s?vt(e)===vt(s):!e,r=s?this._pessoaCor(s):"";return c`<button class="pick ${r?"list":""} ${i?"on":""}" style=${r} role="radio" aria-checked=${i?"true":"false"} @click=${()=>a(s)}>${r?c`<span class="dot"></span>`:v(s?"user-round":"users")}<span>${s||"Todos"}</span></button>`})}</div>`}_searchGroupNow(){let t=this._searchGroup??ft.get(vl,"lista");return t==="prazo"&&this._dueOn()?"prazo":t==="quem"&&this._ownersOn()?"quem":t==="comodo"&&this._roomsOn()&&this._rooms&&this._rooms.encontrado?"comodo":"lista"}_renderSearchGroup(){let t=this._rooms&&this._rooms.encontrado&&this._roomsOn(),e=this._searchGroupNow(),a=l=>{this._haptic("light"),this._searchGroup=l,this._openRoom="",ft.set(vl,l),this._searchShut.clear(),this.requestUpdate()},s=(l,d,p)=>c`<button type="button" class=${e===l?"on":""} role="radio" aria-checked=${e===l?"true":"false"} @click=${()=>a(l)}>${v(d)}<span>${p}</span></button>`,i={lista:"Lista",prazo:"Prazo",comodo:"C\xF4modo",quem:"De quem \xE9"}[e],r=this._dueOn(),n=this._ownersOn();return!r&&!t&&!n?u:c`<button type="button" class="filters-label agrupar-l" id="agrupar-por" tabindex="-1" aria-expanded=${this._agruparShut?"false":"true"} @click=${()=>{this._haptic("light"),this._agruparShut=!this._agruparShut,ft.set(bl,this._agruparShut),this.requestUpdate()}}>${v("layers","lbl-ic")}Agrupar por${this._agruparShut?c`<span class="filters-val">· ${i}</span>`:u}</button>
      <div class="incluir ${this._agruparShut?"shut":""}">
        <div class="seg agrupar-seg" role="radiogroup" aria-labelledby="agrupar-por" style="--n:${1+(r?1:0)+(t?1:0)+(n?1:0)}">${s("lista","list-checks","Lista")}${r?s("prazo","calendar-days","Prazo"):u}${t?s("comodo","door-open","C\xF4modo"):u}${n?s("quem","user-round","De quem \xE9"):u}</div>
      </div>`}_byDue(t){let e=new Date,a=new Map,s=(n,l)=>(a.has(n)?a.get(n):a.set(n,[]).get(n)).push(l);for(let{l:n,hits:l}of t)for(let d of l){let p=gt(d)||n.noDue?null:Ct(d.due,e);s(gt(d)?"done":p?Se.find(h=>h.test(p)).id:"none",{l:n,i:d,at:p?p.at.getTime():0})}let i=[...Se.map(n=>[n.id,n.title]),["none","Sem prazo"],["done","Conclu\xEDdos"]],r={...Object.fromEntries(Se.map(n=>[n.id,n.icon])),none:"calendar-off",done:"circle-check"};return i.filter(([n])=>a.has(n)).map(([n,l])=>({id:`prazo:${n}`,name:l,icon:r[n],rows:a.get(n).sort((d,p)=>d.at-p.at)}))}_byRoom(t){let e=new Map;for(let{l:s,hits:i}of t)for(let r of i){let n=this._roomIdOf(s.id,r.summary)||"";e.has(n)||e.set(n,[]),e.get(n).push({l:s,i:r})}return[...this._roomList().map(s=>s.id).filter(s=>e.has(s)).map(s=>({id:`comodo:${s}`,name:this._roomName(s),icon:this._comodoIc(s),tile:this._comodoCor(s),rows:e.get(s)})),...e.has("")?[{id:"comodo:",name:"Sem c\xF4modo",icon:"ban",rows:e.get("")}]:[]]}_filtrosVal(t){let e=this._rooms&&this._rooms.encontrado;return[this._searchWhoNow(),!t&&this._searchDone&&"Conclu\xEDdos",this._extOn()&&this._searchExt&&"Servi\xE7os externos",e&&this._roomsOn()&&this._searchRooms&&"C\xF4modos",e&&this._equipsOn()&&this._searchEquips&&"Equipamentos"].filter(Boolean).join(", ")}_searchToggle(t,e,a,s){return c`<button class="pick ${a?"on":""}" aria-pressed=${a?"true":"false"} @click=${s}>${v(t)}<span>${e}</span></button>`}_searchPeople(){let t=new Map;for(let e of this._visible())e.owner&&!t.has(vt(e.owner))&&t.set(vt(e.owner),e.owner);return[...t.values()].sort((e,a)=>e.localeCompare(a,"pt-BR"))}_searchWhoNow(){let t=this._searchPeople();if(this._searchWho==null){let a=vt((this.hass&&this.hass.user&&this.hass.user.name||"").trim());return t.find(s=>vt(s)===a||a.split(/\s+/)[0]===vt(s).split(/\s+/)[0])||""}let e=this._searchWho;return e&&t.some(a=>vt(a)===vt(e))?e:""}_searchLists(){let t=this._searchWhoNow();return this._visible().filter(e=>!t||!e.owner||vt(e.owner)===vt(t))}_renderSearch(){let t=this._semLista();if(t)return c`<section class="page">${this._renderPageHead("Tarefas",null)}${t}</section>`;let e=this._query.trim(),a=vt(e),s=this._bselOn(),i=[],r=0,n=this._roomsOn()&&this._searchRooms,l=this._equipsOn()&&this._searchEquips,d=this._extOn()&&this._searchExt,p=(g,w)=>!a||pa([w.summary,Nt(w.description),n||l?this._placeText(g.id,w.summary,{rooms:n,equips:l}):"",d?this._externalText(g.id,w.summary):""].join(" "),e);for(let g of this._searchLists()){let w=(g.items||[]).filter(q=>(this._searchDone&&!s||!gt(q))&&p(g,q));w.length&&(w.sort((q,$)=>Number(gt(q))-Number(gt($))),i.push({l:g,hits:w}),r+=w.length)}let h=this._searchGroupNow(),m=h==="comodo"?this._byRoom(i):h==="prazo"?this._byDue(i):h==="quem"?sr(i).map(g=>g.id==="quem:"?g:{...g,tile:this._pessoaCor(g.name)}):i.map(({l:g,hits:w})=>({id:g.id,name:`${g.name}${g.group?` \xB7 ${g.group}`:""}`,color:g.color,icon:g.icon||"list-checks",rows:w.map(q=>({l:g,i:q}))})),f=this._openRoom&&h==="comodo"&&m.some(g=>vt(g.name)===vt(this._openRoom))?vt(this._openRoom):"",b=i.flatMap(({l:g,hits:w})=>w.filter(q=>!this._bulkLocked(g,q)).map(q=>this._bkey(g,q))),y=h!=="lista",_=s?this._renderSelHead(this._bsel.keys,b,g=>this._bsel={...this._bsel,keys:g},()=>this._endBulk()):c`<div class="res-head">
          <p class="page-sub">${a?W(r,"resultado","resultados"):this._searchDone?W(r,"item","itens"):W(r,"pendente","pendentes")}</p>
          ${r?c`<button class="text-btn" @click=${()=>this._startBulk()}>${v("list-checks")}Selecionar</button>`:u}
        </div>`;return c`
      <section class="page ${s?"selecting-page":""}">
        ${""}${this._renderPageHead("Tarefas",null)}
        ${""}
        <div class="busca-linha">
        <label class="search-box">
          ${v("search")}
          <input type="search" data-q="buscar" placeholder="Procurar" .value=${this._query} @input=${g=>this._query=g.target.value} enterkeyhint="search" aria-label="Procurar em todas as listas" /><kbd aria-hidden="true">/</kbd>
          ${this._query?c`<button class="icon-btn" @click=${()=>this._query=""} aria-label="Limpar">${v("x")}</button>`:u}
        </label>
        ${s?u:this._dobrarTudo(".grp-h, .fila > .mais-head",!1)}
        </div>
        ${s?u:this._renderFila()}
        ${""}
        <div class="panel alto-lista">
        <button type="button" class="filters-label" id="incluir" tabindex="-1" aria-expanded=${this._incluirShut?"false":"true"} @click=${()=>{this._haptic("light"),this._incluirShut=!this._incluirShut,ft.set(fl,this._incluirShut),this.requestUpdate()}}>${v("sliders-horizontal","lbl-ic")}Filtros${this._incluirShut?c`<span class="filters-val">· ${this._filtrosVal(s)||"S\xF3 pendentes"}</span>`:u}</button>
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
        ${i.length?c`${_}
              <div class="grp-cols" data-resultados>${m.map(g=>{let w=f?vt(g.name)!==f:this._searchShut.has(g.id);return c`
                  <div class="panel items search-list" data-group=${g.id} style=${g.color?_t(g.color,this._dark):""}>
                    <button type="button" class="grp-h" tabindex="-1" aria-expanded=${w?"false":"true"} @click=${()=>{this._haptic("light"),f&&(this._searchShut=new Set(m.filter(q=>vt(q.name)!==f).map(q=>q.id)),this._openRoom=""),w?this._searchShut.delete(g.id):this._searchShut.add(g.id),this.requestUpdate()}}><span class="tile" style=${g.tile||""}>${v(g.icon)}</span><span class="grp-t"><b>${g.name}</b><span class="grp-n">${W(g.rows.length,"item","itens")}</span></span></button>
                    ${w?u:Ut(g.rows,({l:q,i:$})=>this._bkey(q,$),({l:q,i:$})=>s?this._renderItem(q,$,{showList:y,selecting:!0,selected:this._bsel.keys.has(this._bkey(q,$)),locked:this._bulkLocked(q,$),onToggle:()=>this._toggleBulk(q,$)}):this._renderItem(q,$,{showList:y,query:e,onHold:gt($)||this._bulkLocked(q,$)?null:()=>this._startBulk(q,$)}))}
                  </div>
                `})}</div>
              ${s?c`<div class="sel-bar dois">${this._renderSelApagar()}${this._renderSelAlterar()}</div>`:u}`:a?this._buscaNada("","",()=>this._query=""):c`<div class="panel"><div class="empty"><div class="em-icon">${v("circle-check")}</div><h3>Nada pendente</h3><p>Tudo concluído nas listas.</p></div></div>`}
      </section>
    `}_bkey(t,e){return`${t.id}|${st(e)}`}_bselOn(){return!!(this._bsel&&this._bsel.path===this._path)}_bulkLocked(t,e){return this._mirrored(t.id,e.uid)?"Vem do CronologIA: mude por l\xE1.":""}_startBulk(t=null,e=null){this._bsel={path:this._path,keys:new Set(t&&e?[this._bkey(t,e)]:[])},this._haptic("light"),this._selEntry()}_toggleBulk(t,e){let a=new Set(this._bsel.keys),s=this._bkey(t,e);a.has(s)?a.delete(s):a.add(s),this._bsel={...this._bsel,keys:a}}_endBulk(){this._bsel=null,this._selExit()}_bulkRows(){if(!this._bsel&&this._sel){let e=this._list(this._sel.listId);return e?(e.items||[]).filter(a=>!gt(a)&&this._sel.keys.has(st(a))&&!this._bulkLocked(e,a)).map(a=>({l:e,i:a})):[]}if(!this._bsel)return[];let t=[];for(let e of this._visible())for(let a of e.items||[])!gt(a)&&this._bsel.keys.has(this._bkey(e,a))&&!this._bulkLocked(e,a)&&t.push({l:e,i:a});return t}_apagaveis(){return this._bulkRows().filter(({l:t})=>Y(t.features,U.DELETE))}_confirmApagarSel(){let t=this._apagaveis(),e=t.length;if(!e)return;let a=new Set(t.map(({l:s})=>s.id)).size;this._openSheet("confirm",{title:e===1?`Apagar \u201C${nt(t[0].i.summary,28)}\u201D?`:`Apagar ${e} itens?`,text:`${e===1?"Sai":"Saem"} da${a>1?"s listas":" lista"}, com a repeti\xE7\xE3o. Depois, o Desfazer p\xF5e de volta.`,label:"Apagar",run:()=>this._apagarSel(t)})}_openBulk(){this._openSheet("bulk",{where:null,setDue:!1,date:null,time:null,setRooms:!1,rooms:[],setEquips:!1,equips:[],equipQ:"",equipMore:!1,equipAdding:!1,setExt:!1,ext:null,target:null,setPts:!1,pts:0,ptsCustom:!1})}_renderBulkSheet(){let t=this._form,e=this._bulkRows(),a=e.length;if(!t||!a)return u;let s=this._dueOn()&&e.some(({l:P})=>Y(P.features,U.DUE_DATE)||Y(P.features,U.DUE_DATETIME)),i=e.some(({l:P})=>Y(P.features,U.DUE_DATETIME)),r=Ja(),n=r.some(P=>P.date===t.date),l=(P,T)=>c`<button class="pick keep ${P?"on":""}" aria-pressed=${P?"true":"false"} @click=${T}>${v("lock")}<span>Manter</span></button>`,d=this._equipsOn(),p=t.setEquips?t.equips||[]:[],h=d&&p.length>0,m=h?this._roomsOfEquips(p):t.rooms||[],f=this._houseRooms().map(P=>P.id),b=!h&&t.setRooms&&this._allRooms(m),y=P=>{let T=m.includes(P)?m.filter(A=>A!==P):[...m,P];this._setForm({setRooms:!0,rooms:T})},_=t.setExt?t.ext:null,g=this._L.filter(P=>Y(P.features,U.CREATE)&&!P.unavailable&&!P.hidden),w=t.setDue||t.setRooms||t.setEquips||t.setExt||!!t.target||!!t.setPts,q=this._roomsOn()||d?this._bensId():null,$=q?t.where||null:"casa",O=P=>{if(P===(t.where||null))return;let T={where:P,equipQ:"",equipMore:!1,equipAdding:!1};P?P==="nenhum"?this._setForm({...T,setRooms:!0,rooms:[],setEquips:!0,equips:[]}):P==="bens"?this._setForm({...T,setRooms:!0,rooms:[q],setEquips:!0,equips:[]}):this._setForm({...T,setRooms:!1,rooms:[],setEquips:!1,equips:[]}):this._setForm({...T,setRooms:!1,rooms:[],setEquips:!1,equips:[]})},M=(P,T,A)=>c`<button class="pick ${(t.where||null)===P?"on":""}" aria-pressed=${(t.where||null)===P?"true":"false"} @click=${()=>O(P)}>${v(T)}<span>${A}</span></button>`,V=q?this._equipItems().filter(P=>P.roomId===q==($==="bens")):this._equipItems();return c`
      <div class="sheet-head">
        <h3 class="display">${v("pencil","sh-ic")}Alterar ${a} ${a===1?"item":"itens"}</h3>
        <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${v("x")}</button>
      </div>
      ${s?c`<div class="field" data-f="prazo">
            <span class="flabel">${v("calendar","lbl-ic")}Prazo</span>
            <div class="chip-row grid">
              ${l(!t.setDue,()=>this._setForm({setDue:!1,date:null,time:null,cal:null}))}
              ${r.map(P=>c`<button class="pick ${t.setDue&&t.date===P.date?"on":""}" @click=${()=>this._setForm({setDue:!0,date:P.date,cal:null})}>${v(Bo(P.label))}<span>${P.label}</span></button>`)}
              <button class="pick ${t.setDue&&t.date&&!n?"on":""}" aria-expanded=${t.cal?"true":"false"} @click=${()=>this._toggleCal()}>
                ${v("calendar")}<span>${t.setDue&&t.date&&!n?Qa(t.date):"Outra data"}</span>
              </button>
              <button class="pick ${t.setDue&&!t.date?"on":""}" @click=${()=>this._setForm({setDue:!0,date:null,time:null,cal:null})}>${v("x")}<span>Sem prazo</span></button>
            </div>
            ${t.cal?this._renderCal(t.setDue?t.date:null,P=>this._setForm({setDue:!0,date:P,cal:null})):u}
          </div>`:u}
      ${s&&i&&t.setDue&&t.date?c`<div class="field" data-f="horario">
            <span class="flabel">${v("clock","lbl-ic")}Horário</span>
            <div class="chip-row grid">
              <button class="pick ${t.time?"":"on"}" @click=${()=>this._setForm({time:null})}>${v("sun")}<span>Dia todo</span></button>
              <button class="pick ${t.time===se?"on":""}" @click=${()=>this._setForm({time:se})}>${v("clock")}<span>${se}</span></button>
              <button class="pick time-other ${t.time&&t.time!==se?"on":""}" @click=${()=>this._pickTime("#rv-bulk-time")}>
                ${v("clock-fading")}<span>${t.time&&t.time!==se?t.time:"Outro hor\xE1rio"}</span>
              </button>
            </div>
            ${this._timeBox("rv-bulk-time",t.time)}
          </div>`:u}
      ${q?c`<div class="field where-field" data-f="onde">
            <span class="flabel">${v("pin","lbl-ic")}Onde</span>
            <div class="chip-row where four" role="group" aria-label="Manter, Nenhum, Casa ou Bens">${M(null,"lock","Manter")}${M("nenhum","x","Nenhum")}${M("casa","house","Casa")}${M("bens","car","Bens")}</div>
          </div>`:u}
      ${this._roomsOn()&&$==="casa"?c`<div class="field" data-f="comodo">
            <span class="flabel">${v("door-open","lbl-ic")}Cômodo</span>
            <div class="chip-row grid ${h?"locked":""}">
              ${l(!t.setRooms&&!h,()=>this._setForm({setRooms:!1,rooms:[]}))}
              <button class="pick ${t.setRooms&&!m.length&&!h?"on":""}" ?disabled=${h} @click=${()=>this._setForm({setRooms:!0,rooms:[]})}>${v("x")}<span>Nenhum</span></button>
              ${f.length>1?c`<button class="pick room all-rooms ${b?"on":""}" ?disabled=${h} @click=${()=>this._setForm(b?{setRooms:!0,rooms:[]}:{setRooms:!0,rooms:f})}>${v("house")}<span>Todos</span></button>`:u}
              ${this._houseRooms().map(P=>this._roomPick(P,(t.setRooms||h)&&m.includes(P.id),h,()=>y(P.id)))}
            </div>
            ${h?c`<span class="field-hint">${v("lock")}<span>Vem ${p.length>1?"dos equipamentos":"do equipamento"}.</span></span>`:u}
          </div>`:u}
      ${d&&($==="casa"||$==="bens")?c`<div class="field" data-f="equipamento">
            <span class="flabel">${v("package","lbl-ic")}${p.length>1?"Equipamentos":"Equipamento"}</span>
            <div class="chip-row grid">
              ${$==="bens"?u:l(!t.setEquips,()=>this._setForm({setEquips:!1,equips:[],equipAdding:!1}))}
              <button class="pick ${t.setEquips&&!p.length?"on":""}" @click=${()=>this._setForm({setEquips:!0,equips:[],equipAdding:!1})}>${v("x")}<span>Nenhum</span></button>
            </div>
            ${ga({lit:{html:c,nothing:u},icon:v,items:V,room:p.length?this._roomsOfEquips(p)[0]||null:this._roomsOn()&&t.setRooms&&m.length===1?m[0]:null,roomName:p.length?this._roomName(this._roomsOfEquips(p)[0])||"":this._roomsOn()&&t.setRooms&&m.length===1&&this._roomName(m[0])||"",value:p,query:t.equipQ||"",more:!!t.equipMore,adding:!!t.equipAdding,autofocus:!!t.equipAdding,onQuery:P=>this._setForm({equipQ:P,equipMore:!1}),onMore:()=>this._setForm({equipMore:!0}),onAdd:()=>this._setForm({equipAdding:!0,equipQ:"",equipMore:!1}),onPick:P=>this._setForm({setEquips:!0,equips:[...p,P],equipQ:"",equipMore:!1,equipAdding:!1}),onRemove:P=>this._setForm({equips:p.filter(T=>T!==P)})})}
          </div>`:u}
      ${this._extOn()?c`<div class="field" data-f="quem-faz">
            <span class="flabel">${v("hard-hat","lbl-ic")}Quem faz</span>
            <div class="chip-row ext-row bulk-ext">
              ${l(!t.setExt,()=>this._setForm({setExt:!1,ext:null}))}
              <button class="pick ${t.setExt&&!_?"on":""}" @click=${()=>this._setForm({setExt:!0,ext:null})}>${v("house")}<span>Nós mesmos</span></button>
              <button class="pick ${t.setExt&&_?"on":""}" @click=${()=>this._setForm({setExt:!0,ext:_||!0})}>${v("hard-hat")}<span>Serviço externo</span></button>
            </div>
            ${t.setExt&&_?c`<input type="text" class="ext-who" maxlength="60" .value=${_===!0?"":_} placeholder="Quem? Eletricista, assistência técnica…" aria-label="Quem vai fazer"
                  @input=${P=>this._setForm({ext:P.target.value.replace(/\s+/g," ").trim().slice(0,60)||!0})} />`:u}
          </div>`:u}
      ${g.length>1?c`<div class="field" data-f="lista">
            <span class="flabel">${v("list-todo","lbl-ic")}Lista</span>
            <div class="chip-row grid">
              ${l(!t.target,()=>this._setForm({target:null}))}
              ${g.map(P=>c`<button class="pick list ${t.target===P.id?"on":""}" style=${_t(P.color,this._dark)} @click=${()=>this._setForm({target:P.id})}><span class="dot"></span><span>${P.name}</span></button>`)}
            </div>
          </div>`:u}
      ${this._ptsActive()?c`<div class="field" data-f="pontos">
            <span class="flabel">${v("trophy","lbl-ic")}Pontos para quem concluir</span>
            <div class="chip-row grid pts-row">
              ${l(!t.setPts,()=>this._setForm({setPts:!1,pts:0,ptsCustom:!1}))}
              <button class="pick ${t.setPts&&!t.pts&&!t.ptsCustom?"on":""}" @click=${()=>this._setForm({setPts:!0,pts:0,ptsCustom:!1})}>${v("x")}<span>Sem pontos</span></button>
              ${es.map(P=>c`<button class="pick ${t.setPts&&t.pts===P&&!t.ptsCustom?"on":""}" @click=${()=>this._setForm({setPts:!0,pts:P,ptsCustom:!1})}>${v("trophy")}<span>+${P}</span></button>`)}
              <button class="pick ${t.setPts&&t.ptsCustom?"on":""}" @click=${()=>this._setForm({setPts:!0,ptsCustom:!0,pts:t.pts||15})}>${v("trophy")}<span>Outro</span></button>
            </div>
            ${t.setPts&&t.ptsCustom?c`<div class="time-row">
                  <input type="text" inputmode="numeric" maxlength="4" class="num" aria-label="Pontos" .value=${String(t.pts||"")} @input=${P=>this._setForm({pts:Math.max(0,Math.min(1e3,parseInt(ie(P),10)||0))})} />
                  <span class="tl">pontos</span>
                </div>`:u}
          </div>`:u}
      ${this._avisoSalvar(t)}
      <div class="sheet-actions">
        <button class="btn primary" ?disabled=${!w||!!t.busy} @click=${()=>this._applyBulk()}>${this._icSalva(t,"salvar","check")}Aplicar</button>
      </div>
    `}_configTabs(){return[...this.hass.resolvia?[["integracoes","Integra\xE7\xF5es","blocks","integra\xE7\xF5es"]]:[],...this._data()?[["dados","Dados","archive","dados e backup"]]:[],["aparencia","Apar\xEAncia","palette","apar\xEAncia"],["opcoes","Op\xE7\xF5es","toggle-right","op\xE7\xF5es"]]}_configTab(){let t=this._configTabs(),e=this._view().tab;return t.some(a=>a[0]===e)?e:t[0][0]}_moreRows(){let t=this._configTabs().map(a=>a[3]),e=`${t.slice(0,-1).join(", ")} e ${t[t.length-1]}.`;return[["/listas","list-checks","Listas","Nome, cor, \xEDcone e quais aparecem."],["/graficos","chart-column","Gr\xE1ficos",this._chartsLine()],["/relatorio","clipboard-list","Relat\xF3rio","O que falta fazer, para imprimir ou salvar em PDF."],["/config","settings-2","Configura\xE7\xF5es",e[0].toUpperCase()+e.slice(1)],["/sobre","info","Sobre","CorrerIA Code, os apps e o GitHub."]]}_memoriaIaCall(t,e={}){return this.hass.callWS({type:`resolvia/memoria_ia/${t}`,...e})}_secHead(t,e,a=null){return c`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${v(t)}</span><h2>${e}</h2></div>${a?c`<p class="panel-lead">${a}</p>`:u}`}_renderFoot(){return c`<p class="foot"><b>Resolv<span class="ia">IA</span></b><br />v${Lo} · Listas de tarefas com prazos, pontos e repetição.</p>`}_renderMore(){return c`
      <section class="page">
        ${this._renderPageHead("Mais",null)}
        <div class="panel more-menu" role="navigation" aria-label="Mais">
          <ul>
            ${this._moreRows().map(([t,e,a,s])=>c`<li class=${gp.includes(t)?"na-lateral":""}>
                <button class="more-row" @click=${()=>this._openFromMenu(t)}>
                  <span class="mais-ic" aria-hidden="true">${v(e)}</span>
                  <span class="mb"><b>${a}</b><span>${s}</span></span>
                  ${v("chevron-right","chev")}
                </button>
              </li>`)}
          </ul>
        </div>
        ${this._renderFoot()}
      </section>
    `}_renderMoreScreen(t,e,a){return c`
      <section class="page">
        ${this._renderPageHead(t,e,!0)}
        ${a}
      </section>
    `}_listsStatus(){let t=this._L.filter(e=>e.hidden).length;return{text:this._L.length?`${W(this._L.length,"lista","listas")}${t?` \xB7 ${W(t,"oculta","ocultas")}`:""}`:"Nenhuma lista"}}_renderConfig(){let t=this._configTabs(),e=this._configTab(),a=l=>{l!==e&&(this._haptic("light"),this._go(this._configPath(l),!0,history.state&&history.state.rvUp?{rvUp:!0}:null))},s=()=>c`${this._renderRewardsPanel()} ${this._renderRoomsPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this.hass.resolvia&&this._aiOn()?this._renderMemoriaIa():u} ${this.hass.resolvia&&this.hass.resolvia.voiceStatus&&this._aiOn()?this._renderVoicePanel():u} ${this.hass.resolvia&&this._aiOn()?this._renderUsage():u} ${this._renderSensorsPanel()}`,i=this._buscando("config"),r={integracoes:s,dados:()=>this._renderDataPanel(),aparencia:()=>this._renderAppearanceTab(),opcoes:()=>this._renderOptionsTab()},n=i||this._cfgTodas?t.map(([l])=>(r[l]||r.opcoes)()):(r[e]||r.opcoes)();return c`
      <section class="page config-page">
        ${this._renderPageHead("Configura\xE7\xF5es",null,!0)}
        ${this._buscaCampo("config","Procurar",!1,this._dobrarTudo(".panel > .mais-head",!1,1,!0))}${this._buscaNada("config","config-nada")}
        ${i?c`<div class="config-tudo cfg-pares">${n}</div>`:c`<div class="tabs-wrap"><div class="seg compact more-tabs" role="tablist" aria-label="Seções de Configurações" @scroll=${()=>this._markTabs()}>
          ${t.map(([l,d,p])=>c`<button class=${e===l?"on":""} role="tab" aria-selected=${e===l?"true":"false"} @click=${()=>a(l)}>${v(p)}<span>${d}</span></button>`)}
        </div><span class="tabs-fim esq" aria-hidden="true">${v("chevron-left")}</span><span class="tabs-fim dir" aria-hidden="true">${v("chevron-right")}</span></div>
        <div class="cfg-pares" role="tabpanel" aria-label=${t.find(l=>l[0]===e)[1]}>${n}</div>`}
      </section>
    `}_renderListsTab(){let t=(d,p,h)=>c`<label class="switch"><input type="checkbox" switch role="switch" .checked=${d} @change=${h} aria-label=${p} /><span class="track"></span></label>`,e=d=>this._casa("listas",d.name,d.group||""),a=this._L.filter(d=>d.hidden&&e(d)),s=this._L.filter(d=>!d.hidden&&e(d)),i=d=>c`
      <div class="row ${d.hidden?"inact":""}" data-resultado style=${_t(d.color,this._dark)}>
        <button class="tile ${d.icon?"":"sem"}" @click=${()=>this._openCustomize(d)} aria-label="Personalizar ${d.name}">${d.icon?v(d.icon):u}</button>
        <button class="grow" data-abre style="text-align:left" @click=${()=>this._openCustomize(d)}>
          <div class="label">${d.name}</div>
          ${d.group?c`<div class="hint">${d.group}</div>`:u}
        </button>
        <span class="abre-sep" aria-hidden="true"></span>${t(!d.hidden,`Mostrar ${d.name}`,p=>this._saveListPrefs(d.id,{hidden:p.target.checked?null:!0}))}
      </div>
    `,r=this._buscando("listas"),n=(d,p,h)=>c`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${v(d)}</span><h2>${p}</h2><small class="mh-count">${h}</small></div>`,l=this._dobrarTudo(".lists-panel > .mais-head",this._L.length<2);return c`
        ${this._L.length>1?this._buscaCampo("listas","Procurar lista",!s.length&&!a.length,l):l}
        ${s.length||!r?c`<section class="panel lists-panel" id="listas-ativas" data-resultados>
              ${n("list-checks","Ativas",s.length)}
              ${s.length?Ut(s,d=>d.id,i):c`<div class="row"><div class="hint">${this._L.length?"Nenhuma lista ativa.":"Nenhuma lista encontrada."}</div></div>`}
              ${""}
              ${this._L.length?u:this._renderNewList()}
            </section>`:u}
        ${a.length?c`<section class="panel lists-panel inativas ${r?"buscando":""}" id="listas-inativas" data-inicio-fechado data-resultados>${n("eye-off","Inativas",a.length)}${Ut(a,d=>d.id,i)}</section>`:u}

        ${this.hass.user&&this.hass.user.is_admin?c`<div class="panel">
              <button class="row" @click=${()=>this._openInHA("/todo")}>
                <span class="tile" style=${_t(Vt("grafite"),this._dark)}>${v("external-link")}</span>
                <span class="grow"><div class="label">Abrir as Tarefas do Home Assistant</div></span>
                ${v("chevron-right")}
              </button>
            </div>`:u}

    `}_renderRulesPanels(){if(!this._rulesOk)return u;let t=this._repeatOn(),e=this._rules.length;return c`<div class="panel" id="repeticao">
              ${this._secHead("repeat","Repeti\xE7\xE3o")}
              <div class="row switch-row">
                <div class="grow">
                  <div class="label">${v("repeat","lbl-ic")}Repetir tarefas</div>
                  <div class="hint" style="white-space:normal">Depois de concluído, o item volta sozinho: alguns dias depois, em dias da semana, num dia do mês ou do ano.</div>
                </div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${t} @change=${a=>this._toggleRepeat(a)} aria-label="Repetir tarefas" /><span class="track"></span></label>
              </div>
              ${!t&&!e?u:c`<div class="sub-op"><div class="sub-box rep-list ${t?"":"paused"}" id="repetem">
                    <div class="sub-tit">${v("rotate-ccw","lbl-ic")}<span>Tarefas que se repetem</span>${e?c`<small>${e}</small>`:u}</div>
                    ${e<2?u:this._buscaCampo("repete","Procurar tarefa",e>0&&!this._rules.some(a=>this._casa("repete",a.summary||a.match,(this._list(a.entity_id)||{}).name||"")))}
                    ${!t&&e?c`<p class="panel-lead">Não voltam mais sozinhas. Apague para limpar.</p>
                          <div class="btn-row sec-actions"><button class="btn danger sm" @click=${()=>this._confirmClearRules(!1)}>${v("trash")}Apagar ${W(e,"repeti\xE7\xE3o","repeti\xE7\xF5es")}</button></div>`:u}
                    ${e?c`<div data-resultados>${this._rules.map(a=>{let s=this._list(a.entity_id);return!s||!this._casa("repete",a.summary||a.match,s.name)?u:c`<div class="row" data-resultado style=${_t(s.color,this._dark)}>
                            <span class="tile">${v("repeat")}</span>
                            <button class="grow" data-abre style="text-align:left" @click=${()=>this._go(`/lista/${s.id}`)}>
                              <div class="label">${a.summary||a.match}</div>
                              <div class="hint">${s.name} · ${ee(a)}${t?a.reopen_at?` \xB7 ${this._voltaDe(a)}`:"":" \xB7 desligada"}</div>
                            </button>
                            <button class="icon-btn" style="color:var(--rv-muted)" aria-label="Parar de repetir" @click=${()=>this._setRule(a.entity_id,{uid:a.uid,summary:a.match||a.summary,days:null})}>${v("x")}</button>
                          </div>`})}</div>`:c`<div class="row"><div class="hint" style="white-space:normal">Nenhum item se repete. Abra um item e escolha em Repete.</div></div>`}
                  </div></div>`}
            </div>`}_toggleRepeat(t){let e=t.target.checked;if(e||!this._rules.length)return this._saveAppPrefs({repeat_on:e});t.target.checked=!0,this._confirmClearRules(!0)}_confirmClearRules(t){let e=this._rules.length;this._openSheet("confirm",{title:t?"Desligar a repeti\xE7\xE3o?":"Apagar as repeti\xE7\xF5es?",text:`${W(e,"item se repete","itens se repetem")}. ${t?"Ao desligar, o app apaga as repeti\xE7\xF5es":"O app apaga as repeti\xE7\xF5es"}. Os itens continuam nas listas, mas n\xE3o voltam mais sozinhos depois de conclu\xEDdos.`,label:t?"Apagar e desligar":`Apagar ${W(e,"repeti\xE7\xE3o","repeti\xE7\xF5es")}`,run:async()=>{this._closeSheet();try{await this.hass.callWS({type:"resolvia/recurring/clear"}),t&&await this._saveAppPrefs({repeat_on:!1}),this._haptic("warning"),this._showToast(`${W(e,"repeti\xE7\xE3o apagada","repeti\xE7\xF5es apagadas")}${t?" \xB7 repeti\xE7\xE3o desligada":""}`)}catch(a){this._showToast(yt("N\xE3o consegui apagar as repeti\xE7\xF5es.",a))}}})}_renderOptionsTab(){let t=(a,s,i)=>c`<label class="switch"><input type="checkbox" switch role="switch" .checked=${a} @change=${i} aria-label=${s} /><span class="track"></span></label>`,e=this._dueOn();return c`
        <div class="panel">
          ${this._secHead("calendar-clock","Prazos")}
          <div class="row">
            <div class="grow"><div class="label">${v("calendar-clock","lbl-ic")}Controlar prazos</div><div class="hint" style="white-space:normal">O que vence fica vermelho e aparece no Agora.</div></div>
            ${t(e,"Controlar prazos",a=>this._saveAppPrefs({due_off:a.target.checked?null:!0}))}
          </div>
          ${e?this._renderDueAlert(t):u}
        </div>
        <div class="panel">
          ${this._secHead("layout-list","Exibi\xE7\xE3o")}
          <div class="row">
            <div class="grow"><div class="label">${v("layers","lbl-ic")}De onde vem</div><div class="hint" style="white-space:normal">Junta as listas que vêm do mesmo lugar, como as da Alexa.</div></div>
            ${t(this._app("group_by_device",!0),"De onde vem",a=>this._saveAppPrefs({group_by_device:a.target.checked}))}
          </div>
          <div class="row">
            <div class="grow"><div class="label">${v("list-checks","lbl-ic")}Mostrar os concluídos</div><div class="hint">Ficam à vista no fim da lista.</div></div>
            ${t(this._app("show_done",!1),"Mostrar os conclu\xEDdos",a=>this._saveAppPrefs({show_done:a.target.checked}))}
          </div>
          <div class="row">
            <div class="grow"><div class="label">${v("notebook-pen","lbl-ic")}Observações</div><div class="hint" style="white-space:normal">Cada item ganha um campo para os detalhes.</div></div>
            ${t(this._notesOn(),"Observa\xE7\xF5es",a=>this._saveAppPrefs({notes_off:a.target.checked?null:!0}))}
          </div>
          <div class="row">
            <div class="grow"><div class="label">${v("user-round","lbl-ic")}De quem é</div><div class="hint" style="white-space:normal">Cada lista pode ser de uma pessoa.</div></div>
            ${t(this._ownersOn(),"De quem \xE9",a=>this._saveAppPrefs({owners_on:!!a.target.checked}))}
          </div>
        </div>
        ${this._renderExternalOption(t)}
        ${this._renderRulesPanels()}
        ${this._renderShortcut()}
    `}_renderShortcut(){let t=this.hass&&this.hass.resolvia&&this.hass.resolvia.atalho;return t?c`<div class="panel shortcut">
      ${this._secHead("smartphone","Atalho no celular","Um \xEDcone na tela inicial do celular que abre o ResolvIA direto.")}
      <ol class="steps">
        <li>No app do Home Assistant: <b>Configurações › Aplicativo complementar › Gerenciar atalhos</b>.</li>
        <li>Em <b>Atalho fixado</b>, escolha o tipo <b>Painel</b> e cole o <b>Caminho</b> abaixo.</li>
      </ol>
      <label class="field">
        <span class="flabel">${v("smartphone","lbl-ic")}Caminho</span>
        <span class="copy-row"
          ><input type="text" id="rv-atalho" readonly .value=${t} @focus=${e=>e.target.select()} /><button
            type="button"
            class="btn outline"
            @click=${()=>this._copyShortcut()}
          >
            ${v("copy")}Copiar
          </button></span
        >
      </label>
    </div>`:u}async _copyShortcut(){let t=this.renderRoot.querySelector("#rv-atalho");try{await navigator.clipboard.writeText(t.value),this._showToast("Caminho copiado")}catch{t.focus(),t.select(),this._showToast("Toque e segure no texto para copiar")}}_renderDueAlert(t){let e=this._app("due_alert",!1)===!0,a=/^\d{2}:\d{2}$/.test(this._app("due_alert_time",""))?this._app("due_alert_time"):"08:00",s=this._alertPeople;e&&s===void 0&&this._loadAlertPeople();let i=(s||[]).find(f=>f.me),r=f=>f.length>1?`${f.slice(0,-1).join(", ")} e ${f.at(-1)}`:f[0],n=this._alertChosen(),l=f=>!n||n.includes(f.id),d=(s||[]).filter(f=>l(f)&&!f.phone).map(f=>f.name),p=this._app("due_alert_days",0)||0,h=this._antesOutro||p&&p!==1&&p!==3,m=s?i?i.phone?"":"Nenhum celular ligado a voc\xEA no Home Assistant.":"Sua conta n\xE3o est\xE1 ligada a uma pessoa no Home Assistant.":"";return c`<div class="row">
        <div class="grow"><div class="label">${v("bell","lbl-ic")}Avisar o que vence hoje</div><div class="hint" style="white-space:normal">Cada pessoa recebe no celular os itens das listas dela e das listas de todos.</div></div>
        ${t(e,"Avisar o que vence hoje",f=>this._saveAppPrefs({due_alert:f.target.checked?!0:null}))}
      </div>
      ${e?c`<div class="sub-op"><div class="sub-box due-alert">
            <div class="alert-when">
              <label class="field">
                <span class="flabel">${v("clock","lbl-ic")}Horário</span>
                <select class="select remind-time" aria-label="Horário do aviso" .value=${Ba(a)} @change=${f=>/^\d{2}:\d{2}$/.test(f.target.value)&&this._saveAppPrefs({due_alert_time:f.target.value})}>
                  ${ao(a).map(f=>c`<option value=${f} ?selected=${f===a}>${f}</option>`)}
                </select>
              </label>
            </div>
            ${""}
            <div class="field">
              <span class="flabel" id="alerta-antes">${v("calendar-clock","lbl-ic")}Quando avisar</span>
              <div class="due-who" role="radiogroup" aria-labelledby="alerta-antes">
                ${[[0,"No dia","sun"],[1,"Na v\xE9spera","sunrise"],[3,"3 dias antes","calendar-days"]].map(([f,b,y])=>c`<button type="button" class="pick ${!h&&p===f?"on":""}" role="radio" aria-checked=${!h&&p===f?"true":"false"} @click=${()=>this._mudaAntes(f)}>${v(y)}<span>${b}</span></button>`)}
                <button type="button" class="pick ${h?"on":""}" role="radio" aria-checked=${h?"true":"false"} @click=${()=>this._mudaAntes(p||7,!0)}>${v("pencil")}<span>Outro</span></button>
              </div>
              ${h?c`<div class="time-row">
                    <input type="text" inputmode="numeric" maxlength="2" class="num" aria-label="Quantos dias antes" .value=${Ba(String(p))} @input=${ie} @change=${f=>this._mudaAntes(Math.max(1,Math.min(30,parseInt(f.target.value,10)||p)),!0)} />
                    <span class="tl">${p===1?"dia":"dias"} antes</span>
                  </div>`:u}
              ${p?c`<div class="field-hint">${v("info")}<span>Um aviso só, com o que vence hoje e o que vence ${p===1?"amanh\xE3":`em ${p} dias`}.</span></div>`:u}
            </div>
            <div class="field">
              <span class="flabel">${v("users","lbl-ic")}Quem recebe</span>
              ${s===null?c`<p class="field-hint">Não consegui ver as pessoas da casa.</p><button type="button" class="btn outline" @click=${()=>{this._alertPeople=void 0}}>${v("rotate-ccw")}Tentar de novo</button>`:s===void 0?c`<p class="field-hint">Procurando as pessoas da casa…</p>`:s.length?c`<div class="due-who" role="group" aria-label="Quem recebe">${s.map(f=>c`<button type="button" class="dw ${l(f)?"on":""} ${f.phone?"":"off"} ${this._pessoaCor(f.name)?"cor":""}" style=${this._pessoaCor(f.name)} aria-pressed=${l(f)?"true":"false"} @click=${()=>this._toggleAlertPerson(f)}>${v("user-round")}<b>${f.name}</b>${f.phone?u:c`<span>sem celular</span>`}</button>`)}</div>
                    ${d.length?c`<p class="field-hint">${v("info")}<span>Sem celular para ${r(d)}: ligue o celular à pessoa no Home Assistant.</span></p>`:u}`:c`<p class="field-hint">${v("info")}<span>Nenhuma pessoa da casa no Home Assistant.</span></p>`}
            </div>
            <button class="btn outline remind-test" ?disabled=${!i||!i.phone} @click=${()=>this._testDueAlert()}>${v("send")}Testar no meu celular</button>
            ${""}${m?c`<p class="field-hint test-why">${v("info")}<span>${m}</span></p>`:u}
          </div></div>`:u}`}_mudaAntes(t,e=!1){this._haptic("light"),this._antesOutro=e,this.requestUpdate(),t!==(this._app("due_alert_days",0)||0)&&this._saveAppPrefs({due_alert_days:t||null})}_alertChosen(){let t=this._app("due_alert_people",null);return Array.isArray(t)?t:null}_toggleAlertPerson(t){let e=(this._alertPeople||[]).map(i=>i.id).filter(Boolean),a=this._alertChosen()||e,s=a.includes(t.id)?a.filter(i=>i!==t.id):[...a,t.id];this._haptic("light"),this._saveAppPrefs({due_alert_people:e.every(i=>s.includes(i))?null:s})}async _loadAlertPeople(){if(this._alertPeopleLoading)return this._alertPeople;this._alertPeopleLoading=!0;try{this._alertPeople=this._prefsRemote?await this.hass.callWS({type:"resolvia/due_alert/people"}):[]}catch{this._alertPeople=null}return this._alertPeopleLoading=!1,this.requestUpdate(),this._alertPeople}async _testDueAlert(){try{let t=await this.hass.callWS({type:"resolvia/due_alert/test"});this._showToast(t&&(t.today||t.soon)?"Aviso enviado para o seu celular. Toque no aviso para abrir o Agora.":"Aviso enviado para o seu celular (nada vence hoje).")}catch(t){this._showToast(yt("N\xE3o consegui enviar o aviso.",t))}}_renderAppearanceTab(){let t=this._accentDaily(),e=t?this._accent().id:(Vt(this._app("accent","vermelho"))||Qt[0]).id;return c`
        <div class="panel">
          ${this._secHead("contrast","Tema","Cada aparelho guarda a sua escolha.")}
          ${pn({theme:this._theme,onTheme:a=>this._setTheme(a),icon:v})}
        </div>
        <div class="panel">
          ${this._secHead("palette","Cor do app","Vale para todos os aparelhos.")}
          <div class="row switch-row daily-row">
            <div class="grow"><div class="label">${v("calendar","lbl-ic")}Cor do dia</div><div class="hint">Muda a cor do app todo dia.</div></div>
            <label class="switch"><input type="checkbox" switch role="switch" .checked=${t} @change=${a=>this._saveAppPrefs({accent_daily:a.target.checked?null:!1})} aria-label="Cor do dia" /><span class="track"></span></label>
          </div>
          ${ls({palette:Qt,value:e,onPick:a=>this._saveAppPrefs({accent:a==="vermelho"?null:a,accent_daily:!1})})}
        </div>
    `}_renderSensorsPanel(){if(!this.hass.resolvia)return u;let t=this._app("sensors_on",!1)===!0;return c`<div class="panel" id="sensores">
      ${this._secHead("activity","Sensores no Home Assistant")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${v("activity","lbl-ic")}Criar sensores</div><div class="hint" style="white-space:normal">O que o ResolvIA acompanha aparece no Home Assistant, para usar em painéis e automações.</div></div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${t} @change=${e=>this._saveAppPrefs({sensors_on:e.target.checked?!0:null})} aria-label="Criar sensores" /><span class="track"></span></label>
      </div>
      ${t?c`<div class="sub-op"><div class="sub-box sensor-list">
            ${[["sensor.resolvia_atrasados","itens atrasados"],["sensor.resolvia_vence_hoje","o que vence hoje"],["sensor.resolvia_paradas","itens parados h\xE1 mais de 30 dias"],["binary_sensor.resolvia_compras","ligado com algo para comprar"],...this._aiOn()?[["sensor.resolvia_ia_hoje","pedidos \xE0 IA hoje"]]:[]].map(([e,a])=>c`<div class="sensor-row"><code>${e}</code><span>${a}</span></div>`)}
          </div></div>`:u}
    </div>`}_renderAiPanel(){if(!this.hass.resolvia)return u;let t=this._aiOn(),e=c`<div class="row switch-row">
        <div class="grow"><div class="label">${v("sparkles","lbl-ic")}Usar IA</div><div class="hint" style="white-space:normal">A IA lê fotos e mensagens, escolhe o Comece por aqui e conversa com você.</div></div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${t} @change=${p=>this._saveAppPrefs({ai_off:p.target.checked?null:!0})} aria-label="Usar IA" /><span class="track"></span></label>
      </div>`;if(!t)return c`<div class="panel" id="leitura-ia">
        ${this._secHead("sparkles","IA","Usa a IA do Home Assistant ou o Claude e o Gemini pelo CorrerIA.")}
        ${e}
      </div>`;let a=this._aiInfo(),s=a.entities||[],i=this._app("ai_entity",""),r=this._app("ai_photos",""),n=this._aiChecking?"off":a.ready&&a.images?"ok":a.ready?"warn":"bad",l=this._aiChecking?"Verificando\u2026":a.ready&&a.images?"Pronta para ler fotos":a.ready?"S\xF3 l\xEA mensagens":a.sem_ia?"N\xE3o configurada":"A IA n\xE3o est\xE1 pronta",d="";return a.ready&&a.using&&(d=`Usando ${a.using.name}${i?"":", a IA padr\xE3o do Home Assistant"}.`,a.photos&&(d+=` Para fotos, ${a.photos.name}.`)),a.sem_ia?d=`Nenhuma IA no Home Assistant. ${s.length?"Escolha uma na lista abaixo.":"Siga os passos abaixo."}`:a.reason&&(d=`${d} ${a.reason}`.trim()),c`<div class="panel" id="leitura-ia">
      ${this._secHead("sparkles","IA","Usa a IA do Home Assistant ou o Claude e o Gemini pelo CorrerIA.")}
      ${e}
      <div class="sub-op"><div class="sub-box">
      <div class="ai-state ${n}"><span class="dot"></span><div><b>${l}</b>${d?c`<span>${d}</span>`:u}</div></div>
      ${s.length||i||r?c`<label class="field">
              <span class="flabel">${v("message-circle","lbl-ic")}Para conversar</span>
              <select class="select" aria-label="IA para conversar" @change=${p=>this._chooseAi(p.target.value)}>
                <option value="" ?selected=${!i}>Padrão do Home Assistant</option>
                ${s.map(p=>c`<option value=${p.id} ?selected=${p.id===i}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${""}
                ${i&&!s.some(p=>p.id===i)?c`<option value=${i} selected>${ns(i)}</option>`:u}
              </select>
            </label>
            <label class="field">
              <span class="flabel">${v("scan-text","lbl-ic")}Para ler fotos e PDFs</span>
              <select class="select" aria-label="IA para ler fotos e PDFs" @change=${p=>this._chooseAi(p.target.value,"ai_photos")}>
                <option value="" ?selected=${!r}>Igual à de conversar</option>
                ${s.filter(p=>p.images||p.id===r).map(p=>c`<option value=${p.id} ?selected=${p.id===r}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${r&&!s.some(p=>p.id===r)?c`<option value=${r} selected>${ns(r)}</option>`:u}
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
    </div>`}_renderJanelaVazia(){if(this._janela.fase!=="vazia")return u;let t=this._janela.tipo==="lista",e=!!this._janela.editar,a=e?"Editar item":t?"Nova lista":"Novo item",s=e?"Esse item n\xE3o est\xE1 mais aberto nessa lista.":t?"S\xF3 quem administra o Home Assistant cria listas.":"Nenhuma lista aceita itens novos.";return c`<div class="janela-vazia">
      <div class="sheet-head"><h3 class="display">${v(e?"pencil":t?"list-plus":"plus","sh-ic")}${a}</h3></div>
      <p class="sheet-note with-icon">${v("circle-alert")}<span>${s}</span></p>
      <div class="sheet-actions"><button class="btn outline" @click=${()=>this._janelaOrdem()}>${v("x")}Fechar</button></div>
    </div>`}_passoFalar(){let t=this._form||{};return this._sheet==="import"&&(t.step==="voice"||t.step==="loading"&&t.prevStep==="voice")}_renderSheet(){if(!this._sheet)return u;let t=u;this._sheet==="item"?t=this._renderItemSheet():this._sheet==="customize"?t=this._renderCustomize():this._sheet==="confirm"?t=this._renderConfirm():this._sheet==="backups"?t=this._renderBackups():this._sheet==="import"?t=this._renderImportSheet():this._sheet==="versions"?t=this._renderVersions():this._sheet==="who"?t=this._renderWhoSheet():this._sheet==="move"?t=this._renderMoveSheet():this._sheet==="adiar"?t=this._renderAdiarSheet():this._sheet==="lembrar"?t=this._renderLembrar():this._sheet==="passos"?t=this._renderPassos():this._sheet==="apagados"?t=this._renderApagados():this._sheet==="bulk"?t=this._renderBulkSheet():this._sheet==="chat"?t=this._renderChatSheet():this._sheet==="cards"?t=this._renderCardsSheet():this._sheet==="graficos"?t=this._renderChartsSheet():this._sheet==="relatorio"?t=this._renderRepSheet():this._sheet==="lista"?t=this._renderNovaLista():this._sheet==="crono"&&(t=this._renderCrono());let e=this._sheet==="crono"?`sheet-cr ${this._cq&&this._cq.pronto?"pronto":""}`:"",a=this._passoFalar();return c`
      <div class="scrim ${this._sheet==="chat"?"chat-scrim":""}" @click=${()=>this._fechar()}></div>
      <div class="sheet ${pp.has(this._sheet)&&!a?"larga":""} ${a?"falar":""} ${this._sheet==="chat"?"sheet-chat":""} ${e}" tabindex="-1" role="dialog" aria-modal="true" style=${this._cronoAltura()} @keydown=${s=>s.key==="Escape"&&this._fechar()}>
        ${t}
      </div>
      ${this._renderSair()}
    `}_guardaSalvar(t){return{item:"_saveItem",customize:"_saveCustomize",bulk:"_applyBulk",lista:"_saveNovaLista"}[t]||""}_renderNovaLista(){let t=this._form;return c`
      <div class="sheet-head">
        <h3 class="display">${v("list-plus","sh-ic")}Nova lista</h3>
        <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${v("x")}</button>
      </div>
      <label class="field">
        <span class="flabel">${v("pencil","lbl-ic")}Nome</span>
        <textarea rows="1" data-obrigatorio="name" aria-required="true" aria-invalid=${this._falta==="name"?"true":"false"} aria-describedby="falta-name" .value=${t.name} @input=${e=>(this._falta="",this._setForm({name:e.target.value}))} @keydown=${e=>e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229&&(e.preventDefault(),this._saveNovaLista())} placeholder="Nome da lista"></textarea>
        ${this._oQueFalta("name","Escreva o nome da lista.")}
      </label>
      <div class="field">
        <span class="flabel">${v("palette","lbl-ic")}Cor</span>
        ${ls({palette:Qt,value:t.color,rotulo:"Cor",onPick:e=>this._setForm({color:e})})}
      </div>
      ${this._avisoSalvar(t)}
      <div class="sheet-actions">
        <button class="btn outline outro" ?disabled=${!!t.busy} @click=${()=>this._saveNovaLista(!0)}>${this._icSalva(t,"outro","plus")}Adicionar e abrir outro</button>
        <button class="btn primary" ?disabled=${!!t.busy} @click=${()=>this._saveNovaLista()}>${this._icSalva(t,"salvar","plus")}Adicionar</button>
      </div>
    `}_renderMirroredSheet(t){let e=this._form,a=e.mirrored,s=this._pointsOf(t.id,e.summary,e.key),i=Ct(e.due),r=Y(t.features,U.DELETE);return c`
      <div class="sheet-head">
        <h3 class="display">${v(a.tipo==="rotina"?"house":"wrench","sh-ic")}${a.tipo==="rotina"?"Rotina da casa":"Manuten\xE7\xE3o"}</h3>
        <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${v("x")}</button>
      </div>
      <div class="ro-item">
        <b>${e.summary}</b>
        <div class="ro-tags">
          ${i?c`<span class="tag ${t.noDue?"info":i.tone}">${v("calendar")}${i.text}</span>`:u}
          ${s?c`<span class="tag pts">${v("trophy")}+${s}</span>`:u}
          <span class="tag">${t.name}</span>
        </div>
        ${e.description?c`<p>${e.description}</p>`:u}
      </div>
      ${this._botaoLembrar(e)}
      <p class="sheet-note with-icon">${v("calendar-clock")}<span>Vem do CronologIA: concluir aqui marca como feito lá${s?` (${s} pontos)`:""}. Para editar, use o CronologIA.</span></p>
      <div class="sheet-actions">
        ${r?c`<button class="btn danger" @click=${()=>this._deleteItem()} aria-label="Apagar">${v("trash")}</button>`:u}
        <button class="btn primary" @click=${()=>this._closeSheet()}>${v("check")}Fechar</button>
      </div>
    `}_toggleCal(){let t=this._form;t&&(this._setForm({cal:t.cal?null:Vn(t.date),calMonths:!1}),this._form.cal&&this.updateComplete.then(()=>{let e=this.renderRoot.querySelector(".sheet .cal");e&&e.scrollIntoView({block:"nearest",behavior:"smooth"})}))}_renderCal(t,e){let a=this._form;return Wn({icon:v,month:a.cal,value:t,today:Xt(new Date),onPick:e,onMonth:s=>this._setForm({cal:s}),months:!!a.calMonths,onMonths:s=>this._setForm({calMonths:s})})}_timeBox(t,e){return c`<select id=${t} class="time-box" tabindex="-1" aria-label="Horário" @focus=${a=>{let s=a.target.parentNode.querySelector(".time-other");s&&s.focus({preventScroll:!0})}} @change=${a=>this._setForm({time:a.target.value||null})}>
      <option value="" hidden></option>
      ${ao(e).map(a=>c`<option value=${a}>${a}</option>`)}
    </select>`}_pickTime(t){let e=this.renderRoot.querySelector(t),a=window.__selectSheet;!e||!a||!a.open||(e.value=this._form&&this._form.time||"",a.open(e),!e.value&&requestAnimationFrame(()=>requestAnimationFrame(()=>{let s=[...document.querySelectorAll(".ss-wrap .ss-opt")].find(i=>i.textContent.trim()===se);s&&s.scrollIntoView({block:"center"})})))}_renderItemSheet(){let t=this._form,e=this._list(t.listId)||(this._srcVista&&this._srcVista.id===t.listId?this._srcVista:null),a=this._list(t.target)||e;if(!e||!a)return u;if(this._srcVista=e,t.mirrored&&t.mode==="edit")return this._renderMirroredSheet(e);let s=t.mode==="add"||!!t.sumiu,i=a.features,r=Y(i,U.DESCRIPTION),n=this._dueOn()&&(Y(i,U.DUE_DATE)||Y(i,U.DUE_DATETIME)),l=Y(i,U.DUE_DATETIME),d=!s&&Y(e.features,U.DELETE),p=Ja(),h=p.some(T=>T.date===t.date),m=this._fraseDe(t),f=s?this._L.filter(T=>Y(T.features,U.CREATE)&&!T.unavailable&&(!T.hidden||T.id===t.target)):Y(e.features,U.DELETE)?this._L.filter(T=>T.id===e.id||Y(T.features,U.CREATE)&&!T.unavailable&&!T.hidden):[],b=(T=>T&&["ano","meses"].includes(T.tipo)&&{tipo:T.tipo,diz:ee(T).replace(/^./,A=>A.toUpperCase())})(this._repSpec(t)),y=t.mode==="add"&&this._canImport()?this._renderImportTiles({text:()=>this._openImport(t.target,"text",!0),photos:()=>this._pickFiles("photos"),scan:()=>this._openCamera()}):u,_=this._renderPhotosField(t),g=this._renderWhere(t),w=this._rulesOk&&this._repeatOn()&&!t.mirrored&&(Y(i,U.UPDATE)||Y(i,U.CREATE))?c`<div class="field">
          <span class="flabel">${v("repeat","lbl-ic")}Repete</span>
          <div class="chip-row grid rep-modos">
            ${hp.map(T=>c`<button class="pick ${(t.rmodo||"nao")===T.id?"on":""}" data-valor=${b&&b.tipo===T.id?b.diz:u} @click=${()=>this._setRepModo(T.id,i)}>${v(T.ic)}<span>${T.label}</span></button>`)}
          </div>
          ${t.rmodo==="depois"?c`<div class="chip-row grid rep-sub">
                  ${ll.map(T=>c`<button class="pick ${t.repeat===T.days&&!t.repeatCustom?"on":""}" @click=${()=>this._setForm({repeat:T.days,repeatCustom:!1})}>${v("repeat")}<span>${T.label}</span></button>`)}
                  <button class="pick ${t.repeatCustom?"on":""}" @click=${()=>this._setForm({repeatCustom:!0,repeat:t.repeat||4})}>${v("pencil")}<span>Outro</span></button>
                </div>
                ${t.repeatCustom?c`<div class="time-row">
                      <span class="tl">A cada</span>
                      <input type="text" inputmode="numeric" maxlength="3" class="num" .value=${String(t.repeat||"")} @input=${T=>this._setForm({repeat:Math.max(0,Math.min(365,parseInt(ie(T),10)||0))})} />
                      <span class="tl">dias</span>
                    </div>`:u}`:u}
          ${t.rmodo==="semana"?c`<div class="wdp-row" role="group" aria-label="Dias da semana">
                  ${[0,1,2,3,4,5,6].map(T=>{let A=(t.rdias||[]).includes(T);return c`<button type="button" class="wdp ${A?"on":""}" aria-pressed=${A?"true":"false"} aria-label=${as[T]} @click=${()=>this._toggleRepDia(T,i)}>${up[T]}</button>`})}
                </div>`:u}
          ${t.rmodo==="mes"?c`<div class="time-row">
                  <span class="tl">Todo dia</span>
                  <input type="text" inputmode="numeric" maxlength="2" class="num" aria-label="Dia do mês" .value=${String(t.rdia||"")} @input=${T=>this._setRepDia(parseInt(ie(T),10),i)} />
                </div>
                ${t.rdia>28?c`<div class="field-hint">${v("info")}<span>Num mês mais curto, no último dia.</span></div>`:u}`:u}
          ${""}
          ${t.rmodo==="ano"?c`<div class="time-row">
                  <span class="tl">Todo dia</span>
                  <input type="text" inputmode="numeric" maxlength="2" class="num" aria-label="Dia" .value=${String(t.rdia||"")} @input=${T=>this._setRepData({rdia:parseInt(ie(T),10)},i)} />
                  <span class="tl">de</span>
                  <select class="select rep-mes" aria-label="Mês" .value=${Ba(String(t.rmes))} @change=${T=>this._setRepData({rmes:Number(T.target.value)},i)}>
                    ${ho.map((T,A)=>c`<option value=${A+1} ?selected=${t.rmes===A+1}>${T}</option>`)}
                  </select>
                </div>
                ${t.rdia===29&&t.rmes===2?c`<div class="field-hint">${v("info")}<span>Nos anos sem 29 de fevereiro, no dia 28.</span></div>`:u}`:u}
          ${t.rmodo==="meses"?c`<div class="time-row">
                  <span class="tl">A cada</span>
                  <input type="text" inputmode="numeric" maxlength="3" class="num" aria-label="De quantos em quantos meses" .value=${String(t.rcada||"")} @input=${T=>this._setRepData({rcada:parseInt(ie(T),10)},i)} />
                  <span class="tl">${t.rcada===1?"m\xEAs":"meses"}, no dia</span>
                  <input type="text" inputmode="numeric" maxlength="2" class="num" aria-label="Dia do mês" .value=${String(t.rdia||"")} @input=${T=>this._setRepData({rdia:parseInt(ie(T),10)},i)} />
                </div>
                ${t.rdia>28?c`<div class="field-hint">${v("info")}<span>Num mês mais curto, no último dia.</span></div>`:u}`:u}
          ${t.rmodo&&t.rmodo!=="nao"?c`<div class="row switch-row rep-uteis">
                <div class="grow"><div class="label">Somente dias úteis</div><div class="hint" style="white-space:normal">No fim de semana ou feriado, volta no dia útil seguinte.</div></div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!t.ruteis} @change=${T=>this._setRepUteis(T.target.checked,i)} aria-label="Somente dias úteis" /><span class="track"></span></label>
              </div>`:u}
        </div>`:u,q=n?c`<div class="field" data-vazio="Sem prazo">
          <span class="flabel">${v("calendar","lbl-ic")}Prazo</span>
          <div class="chip-row grid">
            ${p.map(T=>c`<button class="pick ${t.date===T.date?"on":""}" @click=${()=>this._setForm({date:t.date===T.date?null:T.date,cal:null})}>${v(Bo(T.label))}<span>${T.label}</span></button>`)}
            <button class="pick ${t.date&&!h?"on":""}" aria-expanded=${t.cal?"true":"false"} @click=${()=>this._toggleCal()}>
              ${v("calendar")}<span>${t.date&&!h?Qa(t.date):"Outra data"}</span>
            </button>
            ${t.date?c`<button class="pick ghost" @click=${()=>this._setForm({date:null,time:null,cal:null})}>${v("x")}<span>Sem prazo</span></button>`:u}
          </div>
          ${t.cal?this._renderCal(t.date,T=>this._setForm({date:T,cal:null})):u}
        </div>`:u,$=n&&l&&t.date?c`<div class="field">
          <span class="flabel">${v("clock","lbl-ic")}Horário</span>
          <div class="chip-row grid">
            <button class="pick ${t.time?"":"on"}" @click=${()=>this._setForm({time:null})}>${v("sun")}<span>Dia todo</span></button>
            <button class="pick ${t.time===se?"on":""}" @click=${()=>this._setForm({time:se})}>${v("clock")}<span>${se}</span></button>
            <button class="pick time-other ${t.time&&t.time!==se?"on":""}" @click=${()=>this._pickTime("#rv-time")}>
              ${v("clock-fading")}<span>${t.time&&t.time!==se?t.time:"Outro hor\xE1rio"}</span>
            </button>
          </div>
          ${this._timeBox("rv-time",t.time)}
        </div>`:u,O=[this._renderRoomField(t,!1),this._renderEquipField(t),this._renderExternalField(t,a.appDue?i&~(U.DUE_DATE|U.DUE_DATETIME):i),this._renderPointsField(t)],M=r&&(this._notesOn()||t.hadNotes)?c`<div class="field notes-field">
          <span class="flabel">${v("notebook-pen","lbl-ic")}Observações</span>
          <textarea rows="3" data-fold aria-label="Observações" .value=${t.description} @input=${T=>this._setForm({description:T.target.value})} placeholder="Detalhes, links…"></textarea>
        </div>`:u,V=this._renderPassosField(t),P=f.length>1?c`<div class="field">
          <span class="flabel">${v("list-todo","lbl-ic")}Lista</span>
          <div class="chip-row grid">
            ${f.map(T=>c`<button class="pick list ${t.target===T.id?"on":""}" style=${_t(T.color,this._dark)} @click=${()=>this._setForm({target:T.id})}><span class="dot"></span><span>${T.name}</span></button>`)}
          </div>
        </div>`:u;return c`
      <div class="sheet-head">
        <h3 class="display">${v(t.mode==="add"?"plus":"pencil","sh-ic")}${t.mode==="add"?"Novo item":"Editar item"}</h3>
        <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${v("x")}</button>
      </div>
      <label class="field">
        <span class="flabel">${v("pencil","lbl-ic")}Item</span>
        <span class="com-marca">${al(c,t.summary,m)}<textarea rows="2" data-obrigatorio="summary" aria-required="true" aria-invalid=${this._falta==="summary"?"true":"false"} aria-describedby="falta-summary" .value=${t.summary} @scroll=${sl} @input=${T=>(this._falta="",this._setForm(this._dataDoNome(T.target.value)))} @keydown=${T=>T.key==="Enter"&&!T.shiftKey&&!T.isComposing&&T.keyCode!==229&&(T.preventDefault(),this._saveItem())} placeholder="O que precisa ser resolvido?"></textarea></span>
        ${m?c`<button type="button" class="pick marca-acao" aria-label="Prazo: ${m.diz}. Tirar o prazo e deixar “${m.trecho}” no nome" @click=${T=>(T.preventDefault(),this._setForm({frase:null,fraseNao:m.trecho,date:null,time:null,cal:null}))}>${v("calendar")}<span>Prazo: ${m.diz}</span>${v("x")}</button>`:u}
        ${this._oQueFalta("summary","Escreva o nome do item.")}
      </label>
      ${t.mode==="add"?c`${P}${q}${$}${this._renderDetalhes(t,[y,_,V,g,w,...O,M])}`:c`${_}${V}${g}${w}${q}${$}${O}${M}${P}${this._botaoLembrar(t)}`}
      ${this._avisoSalvar(t)}
      <div class="sheet-actions">
        ${d?c`<button class="btn danger" ?disabled=${!!t.busy} @click=${()=>this._deleteItem()} aria-label="Apagar">${v("trash")}</button>`:u}
        ${t.mode==="add"?c`<button class="btn outline outro" ?disabled=${!!t.busy} @click=${()=>this._saveItem(!0)}>${this._icSalva(t,"outro","plus")}Adicionar e abrir outro</button>`:u}
        <button class="btn primary" ?disabled=${!!t.busy} @click=${()=>this._saveItem()}>${this._icSalva(t,"salvar",s?"plus":t.target!==t.listId?"arrow-right-left":"check")}${t.sumiu?"Adicionar de novo":s?"Adicionar":t.target!==t.listId?"Mover":"Salvar"}</button>
      </div>
    `}_renderDetalhes(t,e){if(e.every(i=>i===u))return u;let a=ft.get(ml,!1)===!0,s=a?"":this._detalhesDiz(t);return c`<button type="button" class="filters-label agrupar-l det-linha" tabindex="-1" aria-expanded=${a?"true":"false"} @click=${i=>this._alternaDetalhes(i.currentTarget)}>${v("sliders-horizontal","lbl-ic")}Mais detalhes${s?c`<span class="filters-val">· ${s}</span>`:u}</button>
      <div class="det-campos" ?hidden=${!a}>${e}</div>`}_alternaDetalhes(t){let e=t.getAttribute("aria-expanded")!=="true";this._haptic("light"),ft.set(ml,e),t.setAttribute("aria-expanded",e?"true":"false"),t.nextElementSibling.hidden=!e,this.requestUpdate()}_detalhesDiz(t){let e=this._rulesOk&&this._repeatOn()&&this._repSpec(t),a=[(t.photos||[]).length&&W(t.photos.length,"anexo","anexos"),Tt(t.passos).length&&W(Tt(t.passos).length,"passo","passos"),e&&`repete ${ee(e)}`,...this._roomsOn()?this._formRooms(t).map(s=>this._roomName(s)):[],...this._equipsOn()?(t.equips||[]).map(s=>(this._equipOf(s)||{}).nome):[],this._extOn()&&t.ext&&(t.ext===!0?"Servi\xE7o externo":t.ext),t.points&&W(t.points,"ponto","pontos"),(t.description||"").trim()&&"observa\xE7\xF5es"].filter(Boolean).join(", ");return a.charAt(0).toUpperCase()+a.slice(1)}_renderImportTiles(t,{label:e=!0}={}){let a=this._aiInfo(),s=(i,r,n,l=!1,d="")=>c`<button type="button" class="pick ${d?"no-cam":""}" ?disabled=${l} @click=${t[i]}>${v(r)}<span>${n}${d?c`<small>${d}</small>`:u}</span></button>`;return c`<div class="field imp-field">
        ${e?c`<span class="flabel">${v("sparkles","lbl-ic")}Fotos e mensagens</span>`:u}
        <div class="chip-row grid imp-acts">
          ${s("text","clipboard-paste","Colar mensagem")}
          ${s("photos","images","Escolher fotos ou PDF",!a.images)}
          ${s("scan","scan-text","Digitalizar com\xA0IA",!a.images,this._camOk()?"":"Precisa de endere\xE7o seguro")}
        </div>
      </div>
      ${a.ready?u:c`<div class="ai-box">${v("scan-text")}<span>Cada linha ou vírgula vira um item.${e?" Para ler fotos, configure a IA em Mais \u203A Configura\xE7\xF5es \u203A Integra\xE7\xF5es.":""}</span></div>`}`}_renderImportSheet(){let t=this._form,e=this._aiInfo(),a=(n,l)=>c`<div class="sheet-head">
      ${l?c`<button class="icon-btn back" @click=${l} aria-label="Voltar">${v("chevron-left")}</button>`:u}
      <h3 class="display">${v({Falar:"mic","Lendo\u2026":"scan-text","Revisar itens":"list-checks"}[n]||"list-plus","sh-ic")}${n}</h3>
      <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${v("x")}</button>
    </div>`,s=()=>{if(this._importToken=0,this._parentSheet)return this._fechar();if(this._passo&&history.state&&history.state.rvStep)return history.go(history.state.rvOver?-2:-1);this._setForm({step:"pick",error:null,note:null})},i=t.error?c`<div class="imp-error">${v("circle-alert")}<span>${t.error}</span></div>`:u,r=t.images&&t.images.length?c`<div class="thumbs">${t.images.map(n=>n.pdf?c`<span class="thumb-pdf" title=${n.nome||"PDF"}>${v("file-text")}</span>`:c`<img src=${n.url} alt="" width="72" height="72" decoding="async" />`)}</div>`:u;if(t.step==="voice")return this._renderVoiceStep(a);if(t.step==="text")return c`
        ${a(t.heard?"O que voc\xEA disse":"Colar mensagem",s)}
        <label class="field">
          <span class="flabel">${v("message-square-text","lbl-ic")}Mensagem</span>
          <textarea rows="7" .value=${t.text} placeholder="Cole aqui a mensagem do WhatsApp, e-mail ou anotação…" @input=${n=>this._setForm({text:n.target.value,error:null})}></textarea>
        </label>
        ${e.ready?u:c`<p class="sheet-note">Sem IA configurada: separo por linhas, vírgulas e “e”.</p>`}
        ${i}
        <div class="sheet-actions">
          ${this._clipOk()?c`<button class="btn outline" @click=${()=>this._pasteClipboard()}>${v("clipboard-paste")}Colar</button>`:u}
          <button class="btn primary" ?disabled=${!(t.text||"").trim()} @click=${()=>this._readText()}>${v(e.ready?"sparkles":"list-checks")}Separar itens</button>
        </div>
      `;if(t.step==="loading")return c`
        ${a("Lendo\u2026")}
        ${r}
        <div class="imp-loading">
          <span class="spin">${v("loader-circle")}</span>
          <span>${t.loadingText||"Lendo\u2026"}</span>
        </div>
        <div class="sheet-actions"><button class="btn outline" @click=${()=>t.prevStep==="review"?(this._importToken=0,this._setForm({step:"review"})):s()}>${v("x")}Cancelar</button></div>
      `;if(t.step==="review"){let n=this._list(t.target),l=t.items.filter(m=>m.on&&m.text.trim()).length,d=this._importTargets(),p=d.length>1,h=new Set(t.items.filter(m=>m.on&&m.text.trim()).map(m=>this._importListOf(m)));return c`
        ${a("Revisar itens",s)}
        ${r}
        ${t.heard?c`<p class="heard">${v("mic")}<span>“${t.heard}”</span></p>`:u}
        <p class="sheet-note top">${W(t.items.length,"item encontrado","itens encontrados")}.</p>
        ${t.note?c`<div class="imp-error soft">${v("sparkles")}<span>${t.note}</span></div>`:u}
        <div class="imp-list">
          ${t.items.map((m,f)=>{let b=this._list(this._importListOf(m));return c`<div class="imp-row ${m.on?"":"off"} ${p||this._roomsOn()||this._equipsOn()?"has-dest":""}">
              <button class="check ${m.on?"on":""}" role="checkbox" aria-checked=${m.on?"true":"false"} aria-label="Incluir" @click=${()=>this._setImportItem(f,{on:!m.on})}>${v("check")}</button>
              <textarea class="imp-text" rows="1" data-size="off" .value=${m.text} placeholder="Novo item" aria-label="Item" @keydown=${y=>y.key==="Enter"&&!y.shiftKey&&!y.isComposing&&y.keyCode!==229&&y.preventDefault()} @input=${y=>this._setImportItem(f,{text:y.target.value})}></textarea>
              <button class="icon-btn mini" aria-label="Tirar item" @click=${()=>this._setForm({items:t.items.filter((y,_)=>_!==f)})}>${v("x")}</button>
              ${p||this._roomsOn()||this._equipsOn()?c`<div class="imp-chips">
              ${p&&b?c`<label class="imp-dest" style=${_t(b.color,this._dark)}>
                    <span class="dot"></span><span class="dname">${b.name}</span>${v("chevron-down")}
                    <select aria-label="Lista de ${m.text}" @change=${y=>this._setImportItem(f,{list:y.target.value})}>
                      ${d.map(y=>c`<option value=${y.id} ?selected=${y.id===b.id}>${y.name}</option>`)}
                    </select>
                  </label>`:u}
              ${this._roomsOn()?c`<label class="imp-dest imp-room ${m.room?"":"none"}" style=${this._comodoCor(m.room)}>
                    ${v(this._comodoIc(m.room))}<span class="dname">${m.room==="*"?"Todos os c\xF4modos":m.room?this._roomName(m.room)||"":"C\xF4modo"}</span>${v("chevron-down")}
                    <select aria-label="Cômodo de ${m.text}" @change=${y=>this._setImportItem(f,{room:y.target.value||null})}>
                      <option value="" ?selected=${!m.room}>Nenhum</option>
                      ${this._houseRooms().length>1?c`<option value="*" ?selected=${m.room==="*"}>Todos os cômodos</option>`:u}
                      ${this._houseRooms().map(y=>c`<option value=${y.id} ?selected=${y.id===m.room}>${y.nome}</option>`)}
                    </select>
                  </label>`:u}
              ${this._equipsOn()?c`<button type="button" class="imp-dest imp-room imp-equip ${m.equip?"":"none"} ${t.eqFor===f?"open":""}" aria-expanded=${t.eqFor===f?"true":"false"} aria-label="Equipamento de ${m.text}" @click=${()=>this._setForm({eqFor:t.eqFor===f?null:f,eqQ:"",eqMore:!1})}>
                    ${v("package")}<span class="dname">${m.equip?(this._equipOf(m.equip)||{}).nome||"":"Equipamento"}</span>${v("chevron-down")}
                  </button>`:u}
                  </div>`:u}
              ${t.eqFor===f&&this._equipsOn()?c`<div class="imp-eq">${ga({lit:{html:c,nothing:u},icon:v,items:this._equipItems(),room:this._roomsOn()&&m.room!=="*"?m.room:null,roomName:this._roomsOn()&&m.room&&m.room!=="*"&&this._roomName(m.room)||"",value:null,query:t.eqQ||"",more:!!t.eqMore,autofocus:!0,onQuery:y=>this._setForm({eqQ:y,eqMore:!1}),onMore:()=>this._setForm({eqMore:!0}),onPick:y=>{let _=this._equipOf(y),g=_&&_.comodo&&this._roomsOn()&&this._roomList().some(w=>w.id===_.comodo)?_.comodo:m.room;this._setImportItem(f,{equip:y,room:g}),this._setForm({eqFor:null,eqQ:""})}})}
                  ${m.equip?c`<button type="button" class="eq-more" @click=${()=>(this._setImportItem(f,{equip:null}),this._setForm({eqFor:null}))}>${v("x")}Sem equipamento</button>`:u}
                </div>`:u}
            </div>`})}
          <button class="pick ghost add-row" @click=${()=>{this._setForm({items:[...t.items,{text:"",on:!0}]}),this.updateComplete.then(()=>ea([...this.renderRoot.querySelectorAll(".imp-row .imp-text")].at(-1)))}}>${v("plus")}<span>Adicionar linha</span></button>
        </div>
        ${e.images?c`<div class="mais-fotos">
              <button class="pick" @click=${()=>this._pickFiles("photos")}>${v("images")}<span>Mais fotos</span></button>
              <button class="pick" @click=${()=>this._openCamera()}>${v("scan-text")}<span>Digitalizar mais</span></button>
            </div>`:u}
        ${p?c`<div class="field">
              <span class="flabel">${v("list-todo","lbl-ic")}Todos em</span>
              <div class="chip-row grid">
                ${d.map(m=>c`<button class="pick list ${h.size===1&&h.has(m.id)?"on":""}" style=${_t(m.color,this._dark)} @click=${()=>this._setForm({target:m.id,items:t.items.map(f=>({...f,list:m.id}))})}><span class="dot"></span><span>${m.name}</span></button>`)}
              </div>
            </div>`:u}
        ${this._avisoSalvar(t)}
        <div class="sheet-actions">
          ${this._parentSheet?u:c`<button class="btn outline outro" ?disabled=${!l||!!t.busy} @click=${()=>this._importAdd(!0)}>${this._icSalva(t,"outro","plus")}Adicionar e abrir outro</button>`}
          <button class="btn primary" ?disabled=${!l||!!t.busy} @click=${()=>this._importAdd()}>
            ${this._icSalva(t,"salvar","plus")}${l?`Adicionar ${W(l,"item","itens")}`:"Nenhum item marcado"}${l&&h.size>1?` em ${h.size} listas`:""}
          </button>
        </div>
      `}return c`
      ${a("Importar itens")}
      ${this._renderImportTiles({text:()=>(this._passoEntra(),this._setForm({step:"text",error:null}),this._focusImportText()),photos:()=>this._pickFiles("photos"),scan:()=>this._openCamera()},{label:!1})}
      ${e.images?u:c`<div class="imp-error soft">${v("sparkles")}<span>${e.reason||"Para ler fotos, o Home Assistant precisa de uma integra\xE7\xE3o de IA com tarefa de IA que entenda imagens."}
            <button class="text-btn inline" @click=${()=>this._goAiSettings()}>${v("sparkles")}Ver IA</button></span></div>`}
      ${i}
    `}_renderCustomize(){let t=this._form,e=this._list(t.listId);if(!e)return u;let a=this._formColor(t,e),s=t.icon==="sem"?null:t.icon||to(`${e.origName} ${e.group||""} ${e.id}`);return c`
      <div class="sheet-head">
        <h3 class="display">${v("sliders-horizontal","sh-ic")}Personalizar</h3>
        <button class="icon-btn" tabindex="-1" @click=${()=>this._fechar()} aria-label="Fechar">${v("x")}</button>
      </div>
      <label class="field">
        <span class="flabel">${v("pencil","lbl-ic")}Nome</span>
        <textarea rows="1" .value=${t.name} placeholder=${e.origName} @input=${i=>this._setForm({name:i.target.value})} @keydown=${i=>i.key==="Enter"&&!i.shiftKey&&!i.isComposing&&i.keyCode!==229&&i.preventDefault()}></textarea>
      </label>
      <div class="field">
        <span class="flabel">${v("palette","lbl-ic")}Cor</span>
        <div class="chip-row grid"><button type="button" class="pick ${a.none?"on":""}" aria-pressed=${a.none?"true":"false"} @click=${()=>this._setForm({color:"sem"})}>${v("ban")}<span>Sem cor</span></button></div>
        ${ls({palette:Qt,value:a.none?"":a.id,rotulo:"Cor",onPick:i=>this._setForm({color:i})})}
      </div>
      <div class="field">
        <span class="flabel">${v("blocks","lbl-ic")}Ícone</span>
        <div class="icon-grid" style=${_t(a,this._dark)}>
          <button class="ig none ${s?"":"on"}" aria-label="Sem ícone" title="Sem ícone" @click=${()=>this._setForm({icon:"sem"})}>${v("ban")}</button>
          ${rr.map(i=>c`<button class="ig ${s===i?"on":""}" aria-label=${eo[i]||i} title=${eo[i]||i} @click=${()=>this._setForm({icon:i})}>${v(i)}</button>`)}
        </div>
      </div>
      ${this._renderOwnerPick(t)}
      <div class="field" data-f="opcoes">
        <span class="flabel">${v("sliders-horizontal","lbl-ic")}Opções</span>
        <div class="opt-rows">
      <div class="row">
        <div class="grow">
          <div class="label">${v("eye","lbl-ic")}Mostrar a lista</div>
          ${""}
          <div class="hint" style="white-space:normal">Aparece no Agora, nas Tarefas e na barra lateral.</div>
        </div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${!t.hidden} @change=${i=>this._setForm({hidden:!i.target.checked})} aria-label="Mostrar a lista" /><span class="track"></span></label>
      </div>
      ${this._dueOn()?e.canDue?c`<div class="row">
            <div class="grow">
              <div class="label">${v("calendar-clock","lbl-ic")}Controlar prazos</div>
              <div class="hint" style="white-space:normal">O que vence fica vermelho e aparece no Agora.</div>
            </div>
            <label class="switch"><input type="checkbox" switch role="switch" .checked=${t.deadlines} @change=${i=>this._setForm({deadlines:i.target.checked})} aria-label="Controlar prazos" /><span class="track"></span></label>
          </div>`:e.hasDates?c`<p class="sheet-note with-icon">${v("info")}<span>Esta lista não aceita prazo. A data que aparece veio de fora e é só para você ver.</span></p>`:u:u}
        </div>
      </div>
      ${this._avisoSalvar(t)}
      <div class="sheet-actions">
        <button class="btn outline" @click=${()=>this._setForm({name:"",color:null,icon:null,hidden:!1,deadlines:e.canDue,owner:""})}>${v("rotate-ccw")}Padrão</button>
        <button class="btn primary" ?disabled=${!!t.busy} @click=${()=>this._saveCustomize()}>${this._icSalva(t,"salvar","check")}Salvar</button>
      </div>
    `}_renderOwnerPick(t){if(!this._ownersOn())return u;let e=this._people||[],a=t.owner&&!e.some(s=>vt(s)===vt(t.owner))?[...e,t.owner]:e;return a.length?c`<div class="field">
      <span class="flabel">${v("user-round","lbl-ic")}De quem é</span>
      <div class="chip-row grid owner-pick" role="radiogroup" aria-label="De quem é">
        ${["",...a].map(s=>{let i=s?vt(t.owner||"")===vt(s):!t.owner,r=s?this._pessoaCor(s):"";return c`<button class="pick ${r?"list":""} ${i?"on":""}" style=${r} role="radio" aria-checked=${i?"true":"false"} @click=${()=>this._setForm({owner:s})}>${r?c`<span class="dot"></span>`:v(s?"user-round":"users")}<span>${s||"Todos"}</span></button>`})}
      </div>
      ${""}
    </div>`:u}_renderConfirm(){let t=this._form,e=t.icon||vp(t.label);return c`
      <div class="sheet-head"><h3 class="display">${v(e,"sh-ic")}${t.title}</h3></div>
      <p class="confirm-text">${t.text}</p>
      <div class="sheet-actions">
        <button class="btn outline" @click=${()=>this._fechar()}>${v("x")}Cancelar</button>
        <button class="btn ${/^Apagar/.test(t.label)?"danger":"primary"}" @click=${()=>t.run()}>${v(e)}${t.label}</button>
      </div>
    `}_renderToast(){if(!this._toast)return u;let t=this._toast;return c`<div class="toast ${this._sheet?"has-sheet":""}" role="status">
      <span>${t.text}</span>
      ${t.action?c`<button @click=${()=>{this._toast=null,t.action.run()}}>${v(t.action.icon||(t.action.label==="Desfazer"?"undo-2":"arrow-right"))}${t.action.label}</button>`:u}
    </div>`}};customElements.get("resolvia-panel")||customElements.define("resolvia-panel",Ho);var bp=3e3,xp=5e3,ql=1e3,_p=15e3,wp=/^(call_service|todo\/item\/list|resolvia\/(lists\/create|place\/move|points\/done|[a-z]+\/(get|set(_app|_list)?)))$/,Xe=(o,t)=>Object.assign(new Error(o),{code:t});async function ya(o,t){let e;try{e=await fetch(new URL(o,location.href),{method:"POST",...t})}catch{throw Xe(ue,"disconnected")}let a=await e.json().catch(()=>null);if(e.ok&&a)return a;throw a&&a.error?Xe(a.error,a.code):Ga(e)}var Uo=class{constructor(t,e,a,s){this.url=t,this.onStatus=e,this.onHa=a,this.onDados=s,this.haUp=!0,this.nextId=1,this.pending=new Map,this.subs=new Set,this.byId=new Map,this.queue=[],this.open=!1,this.everOpened=!1,this.backoff=1e3,this.reconnectHandlers=[],this._connect()}_connect(){this._volta=null;let t=new WebSocket(this.url);this.ws=t,t.onopen=()=>{this.open=!0,this.backoff=1e3;let e=this.everOpened;this.everOpened=!0;for(let a of this.subs)this._startSub(a);for(let a of this.queue.splice(0))t.send(a.text),this._limite(a.id);if(this.haUp||(this._haT=setTimeout(()=>this._ha(!0),1e3)),this.onDados&&this.onDados(null),this.onStatus&&this.onStatus(!0),e)for(let a of this.reconnectHandlers)a()},t.onmessage=e=>{let a;try{a=JSON.parse(e.data)}catch{return}if(a.type==="result"){let s=this.pending.get(a.id);if(!s)return;this.pending.delete(a.id),clearTimeout(s.t),a.success?s.resolve(a.result):s.reject(Xe(a.error&&a.error.message||Jt,a.error&&a.error.code))}else if(a.type==="event"){let s=this.byId.get(a.id);s&&s.cb(a.event)}else a.type==="ha"?this._ha(a.up!==!1):a.type==="dados"&&this.onDados&&this.onDados({voltou:a.voltou,nao_abriu:a.nao_abriu,falha:a.falha})},t.onclose=()=>{let e=this.open;this.open=!1,clearTimeout(this._haT),this.byId.clear(),this.queue=this.queue.filter(a=>!this.pending.has(a.id));for(let[,a]of this.pending)clearTimeout(a.t),a.reject(Xe(ue,"disconnected"));this.pending.clear(),e&&this.onStatus&&this.onStatus(!1),this._espera(this.backoff),this.backoff=Math.min(this.backoff*2,15e3)}}_espera(t){clearTimeout(this._volta),this._voltaMs=t,this._volta=setTimeout(()=>this._connect(),t)}onReconnect(t){this.reconnectHandlers.push(t)}_ha(t){if(clearTimeout(this._haT),t===this.haUp)return;let e=()=>{this.haUp=t,this.onHa&&this.onHa(t)};t?e():this._haT=setTimeout(e,bp)}_send(t){let e=JSON.stringify(t);this.open?this.ws.send(e):(this.queue.push({id:t.id,text:e}),this._volta&&this._voltaMs>ql&&this._espera(ql))}sendMessagePromise(t){let e=this.nextId++;return new Promise((a,s)=>{let i={resolve:a,reject:s,type:t.type,t:null};this.pending.set(e,i),this._send({...t,id:e}),this.open?this._limite(e):this.everOpened&&(i.t=setTimeout(()=>this._desiste(e,Xe(ue,"disconnected")),xp))})}_limite(t){let e=this.pending.get(t);e&&(clearTimeout(e.t),e.t=wp.test(e.type)?setTimeout(()=>this._desiste(t,Xe(or,"timeout")),_p):null)}_desiste(t,e){let a=this.pending.get(t);a&&(this.pending.delete(t),this.queue=this.queue.filter(s=>s.id!==t),a.reject(e))}subscribeMessage(t,e){let a={cb:t,msg:e,id:null,first:null};this.subs.add(a);let s=new Promise((i,r)=>{a.first={resolve:i,reject:r}});return this.open&&this._startSub(a),s.then(()=>async()=>{this.subs.delete(a),a.id!=null&&(this.byId.delete(a.id),this.open&&this.sendMessagePromise({type:"unsubscribe_events",subscription:a.id}).catch(()=>{}))})}_startSub(t){let e=this.nextId++;t.id=e,this.byId.set(e,t),this.pending.set(e,{resolve:()=>{t.first&&t.first.resolve(),t.first=null},reject:a=>{a.code!=="disconnected"&&(this.byId.delete(e),this.subs.delete(t),t.first&&t.first.reject(a),t.first=null)}}),this.ws.send(JSON.stringify({...t.msg,id:e}))}};function El(){try{for(let o=window;o.parent!==o;){o=o.parent;let t=o.document.querySelector("home-assistant");if(t&&t.hass)return t.hass}}catch{}return null}var $a=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null;function Cl(){let o=El();return o&&o.themes&&typeof o.themes.darkMode=="boolean"?o.themes.darkMode:!!($a&&$a.matches)}function Ml(){return{topbar:!(window.parent!==window),haptic(t){try{let e=window.parent;e!==window&&e.dispatchEvent(new e.CustomEvent("haptic",{detail:t}))}catch{}},openInHA(t){try{let e=window.parent;if(e!==window&&e.document){e.history.pushState(null,"",t),e.dispatchEvent(new e.CustomEvent("location-changed",{detail:{replace:!1}}));return}}catch{}window.open(t,"_top")}}}var Ol=(o,t=null)=>o?"Carregando ResolvIA\u2026":t&&!me(t)?"N\xE3o consegui abrir o ResolvIA. Tentando de novo\u2026":"Sem conex\xE3o com o Home Assistant. Reconectando\u2026",yp=3e3;async function Tl(o,t){let e=new URL("ws",location.href);e.protocol=location.protocol==="https:"?"wss:":"ws:";let a=null,s=null,i=p=>{a={...a,...p},o(a)},r=new Uo(e.href,p=>a&&i({connected:p}),p=>a?i({ha:p}):t&&t(p),p=>{let h=p!==s;s=p,a&&h&&i({dados:s})}),n=null;for(;!n;)n=await r.sendMessagePromise({type:"resolvia/bootstrap"}).catch(p=>(console.warn(p),t&&t(!1,p),new Promise(h=>setTimeout(()=>h(null),yp))));Ys(n.feriados);let l=El();a={states:n.states||{},entities:n.entities||{},devices:n.devices||{},user:{name:l&&l.user&&l.user.name||n.user&&n.user.name||"",is_admin:l&&l.user?!!l.user.is_admin:!0},themes:{darkMode:Cl()},language:"pt-BR",connected:!0,ha:!0,dados:s,version:n.version,resolvia:{ai:n.ai||{ready:!1,images:!1,entities:[]},atalho:n.atalho||null,aiStatus:()=>r.sendMessagePromise({type:"resolvia/ai/status"}),voiceStatus:(p=!1)=>r.sendMessagePromise({type:"resolvia/voice/status",...p?{fresh:!0}:{}}),voiceText:p=>ya("api/voice",{headers:{"content-type":"application/octet-stream"},body:p.buffer.slice(p.byteOffset,p.byteOffset+p.byteLength)}),chat:p=>ya("api/chat",{headers:{"content-type":"application/json"},body:JSON.stringify(p)}),extract:p=>ya("api/extract",{headers:{"content-type":"application/json"},body:JSON.stringify(p)}),async uploadPhoto(p,h=""){let m={"content-type":p&&p.type||"image/jpeg"};h&&(m["x-nome"]=encodeURIComponent(String(h).slice(0,120)));let{file:f}=await ya("api/photo",{headers:m,body:p});if(!f)throw new Error("N\xE3o consegui guardar o arquivo. Tente de novo.");return f},photoUrl:p=>new URL(`api/photo/${encodeURIComponent(p)}`,location.href).href,report:p=>new URL(`relatorio?${p}`,location.href).href,data:{url:p=>new URL(`api/export/${p}`,location.href).href,entendi:()=>r.sendMessagePromise({type:"resolvia/dados/entendi"}),import:p=>ya("api/import",{headers:{"content-type":"application/octet-stream","x-file-name":encodeURIComponent(p.name||"")},body:p}),versions:()=>r.sendMessagePromise({type:"resolvia/versions/list"}),restoreVersion:p=>r.sendMessagePromise({type:"resolvia/versions/restore",name:p}),backups:()=>r.sendMessagePromise({type:"resolvia/backups/list"}),createBackup:()=>r.sendMessagePromise({type:"resolvia/backups/create"}),restoreBackup:p=>r.sendMessagePromise({type:"resolvia/backups/restore",name:p}),erase:()=>r.sendMessagePromise({type:"resolvia/data/erase"}),apagados:()=>r.sendMessagePromise({type:"resolvia/apagados/list"})}},connection:r,callWS:p=>r.sendMessagePromise(p),callService:(p,h,m,f,b={})=>r.sendMessagePromise({type:"call_service",domain:p,service:h,service_data:m||{},target:f,...b})},r.subscribeMessage(p=>{let h={...a.states};p.new_state?h[p.entity_id]=p.new_state:delete h[p.entity_id],i({states:h})},{type:"resolvia/subscribe_lists"}),r.onReconnect(async()=>{try{let p=await r.sendMessagePromise({type:"resolvia/bootstrap"});Ys(p.feriados),i({states:p.states||{},entities:p.entities||{},devices:p.devices||{}})}catch{}});let d=()=>{let p=Cl();a&&p!==a.themes.darkMode&&i({themes:{...a.themes,darkMode:p}})};return setInterval(d,1500),$a&&$a.addEventListener&&$a.addEventListener("change",d),a}Yo();var $p=document.getElementById("app"),Qe=document.createElement("resolvia-panel");Qe.env=Ml();Qe.narrow=window.innerWidth<870;window.addEventListener("resize",()=>Qe.narrow=window.innerWidth<870);Tl(o=>{Qe.hass=o},(o,t)=>document.getElementById("boot").textContent=Ol(o,t)).then(o=>{Qe.hass=o,$p.replaceChildren(Qe)});})();
