/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const X=globalThis,_t=X.ShadowRoot&&(X.ShadyCSS===void 0||X.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,xt=Symbol(),wt=new WeakMap;let Ft=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==xt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(_t&&t===void 0){const s=e!==void 0&&e.length===1;s&&(t=wt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&wt.set(e,t))}return t}toString(){return this.cssText}};const re=i=>new Ft(typeof i=="string"?i:i+"",void 0,xt),_=(i,...t)=>{const e=i.length===1?i[0]:t.reduce((s,r,a)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+i[a+1],i[0]);return new Ft(e,i,xt)},ae=(i,t)=>{if(_t)i.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const e of t){const s=document.createElement("style"),r=X.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=e.cssText,i.appendChild(s)}},At=_t?i=>i:i=>i instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return re(e)})(i):i;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:oe,defineProperty:ne,getOwnPropertyDescriptor:le,getOwnPropertyNames:ce,getOwnPropertySymbols:de,getPrototypeOf:he}=Object,T=globalThis,Et=T.trustedTypes,pe=Et?Et.emptyScript:"",ot=T.reactiveElementPolyfillSupport,D=(i,t)=>i,tt={toAttribute(i,t){switch(t){case Boolean:i=i?pe:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,t){let e=i;switch(t){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},$t=(i,t)=>!oe(i,t),St={attribute:!0,type:String,converter:tt,reflect:!1,useDefault:!1,hasChanged:$t};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),T.litPropertyMetadata??(T.litPropertyMetadata=new WeakMap);let M=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=St){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),r=this.getPropertyDescriptor(t,s,e);r!==void 0&&ne(this.prototype,t,r)}}static getPropertyDescriptor(t,e,s){const{get:r,set:a}=le(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:r,set(o){const n=r==null?void 0:r.call(this);a==null||a.call(this,o),this.requestUpdate(t,n,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??St}static _$Ei(){if(this.hasOwnProperty(D("elementProperties")))return;const t=he(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(D("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(D("properties"))){const e=this.properties,s=[...ce(e),...de(e)];for(const r of s)this.createProperty(r,e[r])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[s,r]of e)this.elementProperties.set(s,r)}this._$Eh=new Map;for(const[e,s]of this.elementProperties){const r=this._$Eu(e,s);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const r of s)e.unshift(At(r))}else t!==void 0&&e.push(At(t));return e}static _$Eu(t,e){const s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var t;this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),(t=this.constructor.l)==null||t.forEach(e=>e(this))}addController(t){var e;(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&((e=t.hostConnected)==null||e.call(t))}removeController(t){var e;(e=this._$EO)==null||e.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ae(t,this.constructor.elementStyles),t}connectedCallback(){var t;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(t=this._$EO)==null||t.forEach(e=>{var s;return(s=e.hostConnected)==null?void 0:s.call(e)})}enableUpdating(t){}disconnectedCallback(){var t;(t=this._$EO)==null||t.forEach(e=>{var s;return(s=e.hostDisconnected)==null?void 0:s.call(e)})}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){var a;const s=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,s);if(r!==void 0&&s.reflect===!0){const o=(((a=s.converter)==null?void 0:a.toAttribute)!==void 0?s.converter:tt).toAttribute(e,s.type);this._$Em=t,o==null?this.removeAttribute(r):this.setAttribute(r,o),this._$Em=null}}_$AK(t,e){var a,o;const s=this.constructor,r=s._$Eh.get(t);if(r!==void 0&&this._$Em!==r){const n=s.getPropertyOptions(r),l=typeof n.converter=="function"?{fromAttribute:n.converter}:((a=n.converter)==null?void 0:a.fromAttribute)!==void 0?n.converter:tt;this._$Em=r;const c=l.fromAttribute(e,n.type);this[r]=c??((o=this._$Ej)==null?void 0:o.get(r))??c,this._$Em=null}}requestUpdate(t,e,s,r=!1,a){var o;if(t!==void 0){const n=this.constructor;if(r===!1&&(a=this[t]),s??(s=n.getPropertyOptions(t)),!((s.hasChanged??$t)(a,e)||s.useDefault&&s.reflect&&a===((o=this._$Ej)==null?void 0:o.get(t))&&!this.hasAttribute(n._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:r,wrapped:a},o){s&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,o??e??this[t]),a!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),r===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var s;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[a,o]of this._$Ep)this[a]=o;this._$Ep=void 0}const r=this.constructor.elementProperties;if(r.size>0)for(const[a,o]of r){const{wrapped:n}=o,l=this[a];n!==!0||this._$AL.has(a)||l===void 0||this.C(a,void 0,o,l)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),(s=this._$EO)==null||s.forEach(r=>{var a;return(a=r.hostUpdate)==null?void 0:a.call(r)}),this.update(e)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(e)}willUpdate(t){}_$AE(t){var e;(e=this._$EO)==null||e.forEach(s=>{var r;return(r=s.hostUpdated)==null?void 0:r.call(s)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};M.elementStyles=[],M.shadowRootOptions={mode:"open"},M[D("elementProperties")]=new Map,M[D("finalized")]=new Map,ot==null||ot({ReactiveElement:M}),(T.reactiveElementVersions??(T.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const H=globalThis,It=i=>i,et=H.trustedTypes,Pt=et?et.createPolicy("lit-html",{createHTML:i=>i}):void 0,jt="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,Bt="?"+C,ue=`<${Bt}>`,k=document,U=()=>k.createComment(""),V=i=>i===null||typeof i!="object"&&typeof i!="function",Ct=Array.isArray,fe=i=>Ct(i)||typeof(i==null?void 0:i[Symbol.iterator])=="function",nt=`[ 	
\f\r]`,L=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,kt=/-->/g,Ot=/>/g,S=RegExp(`>|${nt}(?:([^\\s"'>=/]+)(${nt}*=${nt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Rt=/'/g,Mt=/"/g,Wt=/^(?:script|style|textarea|title)$/i,be=i=>(t,...e)=>({_$litType$:i,strings:t,values:e}),b=be(1),w=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),Nt=new WeakMap,I=k.createTreeWalker(k,129);function Gt(i,t){if(!Ct(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Pt!==void 0?Pt.createHTML(t):t}const me=(i,t)=>{const e=i.length-1,s=[];let r,a=t===2?"<svg>":t===3?"<math>":"",o=L;for(let n=0;n<e;n++){const l=i[n];let c,p,d=-1,v=0;for(;v<l.length&&(o.lastIndex=v,p=o.exec(l),p!==null);)v=o.lastIndex,o===L?p[1]==="!--"?o=kt:p[1]!==void 0?o=Ot:p[2]!==void 0?(Wt.test(p[2])&&(r=RegExp("</"+p[2],"g")),o=S):p[3]!==void 0&&(o=S):o===S?p[0]===">"?(o=r??L,d=-1):p[1]===void 0?d=-2:(d=o.lastIndex-p[2].length,c=p[1],o=p[3]===void 0?S:p[3]==='"'?Mt:Rt):o===Mt||o===Rt?o=S:o===kt||o===Ot?o=L:(o=S,r=void 0);const $=o===S&&i[n+1].startsWith("/>")?" ":"";a+=o===L?l+ue:d>=0?(s.push(c),l.slice(0,d)+jt+l.slice(d)+C+$):l+C+(d===-2?n:$)}return[Gt(i,a+(i[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]};class F{constructor({strings:t,_$litType$:e},s){let r;this.parts=[];let a=0,o=0;const n=t.length-1,l=this.parts,[c,p]=me(t,e);if(this.el=F.createElement(c,s),I.currentNode=this.el.content,e===2||e===3){const d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(r=I.nextNode())!==null&&l.length<n;){if(r.nodeType===1){if(r.hasAttributes())for(const d of r.getAttributeNames())if(d.endsWith(jt)){const v=p[o++],$=r.getAttribute(d).split(C),G=/([.?@])?(.*)/.exec(v);l.push({type:1,index:a,name:G[2],strings:$,ctor:G[1]==="."?ye:G[1]==="?"?ge:G[1]==="@"?_e:it}),r.removeAttribute(d)}else d.startsWith(C)&&(l.push({type:6,index:a}),r.removeAttribute(d));if(Wt.test(r.tagName)){const d=r.textContent.split(C),v=d.length-1;if(v>0){r.textContent=et?et.emptyScript:"";for(let $=0;$<v;$++)r.append(d[$],U()),I.nextNode(),l.push({type:2,index:++a});r.append(d[v],U())}}}else if(r.nodeType===8)if(r.data===Bt)l.push({type:2,index:a});else{let d=-1;for(;(d=r.data.indexOf(C,d+1))!==-1;)l.push({type:7,index:a}),d+=C.length-1}a++}}static createElement(t,e){const s=k.createElement("template");return s.innerHTML=t,s}}function N(i,t,e=i,s){var o,n;if(t===w)return t;let r=s!==void 0?(o=e._$Co)==null?void 0:o[s]:e._$Cl;const a=V(t)?void 0:t._$litDirective$;return(r==null?void 0:r.constructor)!==a&&((n=r==null?void 0:r._$AO)==null||n.call(r,!1),a===void 0?r=void 0:(r=new a(i),r._$AT(i,e,s)),s!==void 0?(e._$Co??(e._$Co=[]))[s]=r:e._$Cl=r),r!==void 0&&(t=N(i,r._$AS(i,t.values),r,s)),t}class ve{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,r=((t==null?void 0:t.creationScope)??k).importNode(e,!0);I.currentNode=r;let a=I.nextNode(),o=0,n=0,l=s[0];for(;l!==void 0;){if(o===l.index){let c;l.type===2?c=new j(a,a.nextSibling,this,t):l.type===1?c=new l.ctor(a,l.name,l.strings,this,t):l.type===6&&(c=new xe(a,this,t)),this._$AV.push(c),l=s[++n]}o!==(l==null?void 0:l.index)&&(a=I.nextNode(),o++)}return I.currentNode=k,r}p(t){let e=0;for(const s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class j{get _$AU(){var t;return((t=this._$AM)==null?void 0:t._$AU)??this._$Cv}constructor(t,e,s,r){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=r,this._$Cv=(r==null?void 0:r.isConnected)??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return e!==void 0&&(t==null?void 0:t.nodeType)===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=N(this,t,e),V(t)?t===u||t==null||t===""?(this._$AH!==u&&this._$AR(),this._$AH=u):t!==this._$AH&&t!==w&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):fe(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==u&&V(this._$AH)?this._$AA.nextSibling.data=t:this.T(k.createTextNode(t)),this._$AH=t}$(t){var a;const{values:e,_$litType$:s}=t,r=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=F.createElement(Gt(s.h,s.h[0]),this.options)),s);if(((a=this._$AH)==null?void 0:a._$AD)===r)this._$AH.p(e);else{const o=new ve(r,this),n=o.u(this.options);o.p(e),this.T(n),this._$AH=o}}_$AC(t){let e=Nt.get(t.strings);return e===void 0&&Nt.set(t.strings,e=new F(t)),e}k(t){Ct(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,r=0;for(const a of t)r===e.length?e.push(s=new j(this.O(U()),this.O(U()),this,this.options)):s=e[r],s._$AI(a),r++;r<e.length&&(this._$AR(s&&s._$AB.nextSibling,r),e.length=r)}_$AR(t=this._$AA.nextSibling,e){var s;for((s=this._$AP)==null?void 0:s.call(this,!1,!0,e);t!==this._$AB;){const r=It(t).nextSibling;It(t).remove(),t=r}}setConnected(t){var e;this._$AM===void 0&&(this._$Cv=t,(e=this._$AP)==null||e.call(this,t))}}class it{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,r,a){this.type=1,this._$AH=u,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=a,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=u}_$AI(t,e=this,s,r){const a=this.strings;let o=!1;if(a===void 0)t=N(this,t,e,0),o=!V(t)||t!==this._$AH&&t!==w,o&&(this._$AH=t);else{const n=t;let l,c;for(t=a[0],l=0;l<a.length-1;l++)c=N(this,n[s+l],e,l),c===w&&(c=this._$AH[l]),o||(o=!V(c)||c!==this._$AH[l]),c===u?t=u:t!==u&&(t+=(c??"")+a[l+1]),this._$AH[l]=c}o&&!r&&this.j(t)}j(t){t===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class ye extends it{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===u?void 0:t}}class ge extends it{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==u)}}class _e extends it{constructor(t,e,s,r,a){super(t,e,s,r,a),this.type=5}_$AI(t,e=this){if((t=N(this,t,e,0)??u)===w)return;const s=this._$AH,r=t===u&&s!==u||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,a=t!==u&&(s===u||r);r&&this.element.removeEventListener(this.name,this,s),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var e;typeof this._$AH=="function"?this._$AH.call(((e=this.options)==null?void 0:e.host)??this.element,t):this._$AH.handleEvent(t)}}class xe{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){N(this,t)}}const lt=H.litHtmlPolyfillSupport;lt==null||lt(F,j),(H.litHtmlVersions??(H.litHtmlVersions=[])).push("3.3.2");const $e=(i,t,e)=>{const s=(e==null?void 0:e.renderBefore)??t;let r=s._$litPart$;if(r===void 0){const a=(e==null?void 0:e.renderBefore)??null;s._$litPart$=r=new j(t.insertBefore(U(),a),a,void 0,e??{})}return r._$AI(i),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const P=globalThis;let y=class extends M{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;const t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=$e(e,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),(t=this._$Do)==null||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this._$Do)==null||t.setConnected(!1)}render(){return w}};var Vt;y._$litElement$=!0,y.finalized=!0,(Vt=P.litElementHydrateSupport)==null||Vt.call(P,{LitElement:y});const ct=P.litElementPolyfillSupport;ct==null||ct({LitElement:y});(P.litElementVersions??(P.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const x=i=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(i,t)}):customElements.define(i,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ce={attribute:!0,type:String,converter:tt,reflect:!1,hasChanged:$t},Te=(i=Ce,t,e)=>{const{kind:s,metadata:r}=e;let a=globalThis.litPropertyMetadata.get(r);if(a===void 0&&globalThis.litPropertyMetadata.set(r,a=new Map),s==="setter"&&((i=Object.create(i)).wrapped=!0),a.set(e.name,i),s==="accessor"){const{name:o}=e;return{set(n){const l=t.get.call(this);t.set.call(this,n),this.requestUpdate(o,l,i,!0,n)},init(n){return n!==void 0&&this.C(o,void 0,i,n),n}}}if(s==="setter"){const{name:o}=e;return function(n){const l=this[o];t.call(this,n),this.requestUpdate(o,l,i,!0,n)}}throw Error("Unsupported decorator location: "+s)};function f(i){return(t,e)=>typeof e=="object"?Te(i,t,e):((s,r,a)=>{const o=r.hasOwnProperty(a);return r.constructor.createProperty(a,s),o?Object.getOwnPropertyDescriptor(r,a):void 0})(i,t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function E(i){return f({...i,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const st=(i,t,e)=>(e.configurable=!0,e.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(i,t,e),e);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function rt(i,t){return(e,s,r)=>{const a=o=>{var n;return((n=o.renderRoot)==null?void 0:n.querySelector(i))??null};if(t){const{get:o,set:n}=typeof s=="object"?e:r??(()=>{const l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return st(e,s,{get(){let l=o.call(this);return l===void 0&&(l=a(this),(l!==null||this.hasUpdated)&&n.call(this,l)),l}})}return st(e,s,{get(){return a(this)}})}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Yt(i){return(t,e)=>{const{slot:s,selector:r}=i??{},a="slot"+(s?`[name=${s}]`:":not([name])");return st(t,e,{get(){var l;const o=(l=this.renderRoot)==null?void 0:l.querySelector(a),n=(o==null?void 0:o.assignedElements(i))??[];return r===void 0?n:n.filter(c=>c.matches(r))}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function we(i){return(t,e)=>{const{slot:s}=i??{},r="slot"+(s?`[name=${s}]`:":not([name])");return st(t,e,{get(){var o;const a=(o=this.renderRoot)==null?void 0:o.querySelector(r);return(a==null?void 0:a.assignedNodes(i))??[]}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Kt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Zt=i=>(...t)=>({_$litDirective$:i,values:t});let qt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,s){this._$Ct=t,this._$AM=e,this._$Ci=s}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Jt="important",Ae=" !"+Jt,zt=Zt(class extends qt{constructor(i){var t;if(super(i),i.type!==Kt.ATTRIBUTE||i.name!=="style"||((t=i.strings)==null?void 0:t.length)>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(i){return Object.keys(i).reduce((t,e)=>{const s=i[e];return s==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${s};`},"")}update(i,[t]){const{style:e}=i.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(const s of this.ft)t[s]==null&&(this.ft.delete(s),s.includes("-")?e.removeProperty(s):e[s]=null);for(const s in t){const r=t[s];if(r!=null){this.ft.add(s);const a=typeof r=="string"&&r.endsWith(Ae);s.includes("-")||a?e.setProperty(s,a?r.slice(0,-11):r,a?Jt:""):e[s]=r}}return w}});/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ee=i=>i??u;function Se(i){if(i.__tabbedCardPatched)return;const t=i.define;i.define=function(e,s){if(i.get(e)){console.debug(`[tabbed-card-programmable] Skipping registration of ${e} as it's already defined`);return}try{t.call(i,e,s)}catch(r){console.warn(`[tabbed-card-programmable] Failed to register ${e}:`,r)}},i.__tabbedCardPatched=!0}Se(customElements);var Lt,Dt;(function(i){i.language="language",i.system="system",i.comma_decimal="comma_decimal",i.decimal_comma="decimal_comma",i.space_comma="space_comma",i.none="none"})(Lt||(Lt={})),function(i){i.language="language",i.system="system",i.am_pm="12",i.twenty_four="24"}(Dt||(Dt={}));var Ie=function(i,t,e,s){s=s||{},e=e??{};var r=new Event(t,{bubbles:s.bubbles===void 0||s.bubbles,cancelable:!!s.cancelable,composed:s.composed===void 0||s.composed});return r.detail=e,i.dispatchEvent(r),r},Pe=Object.defineProperty,ke=Object.getOwnPropertyDescriptor,B=(i,t,e,s)=>{for(var r=s>1?void 0:s?ke(t,e):t,a=i.length-1,o;a>=0;a--)(o=i[a])&&(r=(s?o(t,e,r):o(r))||r);return s&&r&&Pe(t,e,r),r};let O=class extends y{constructor(){super(...arguments),this._selectedTabIndex=0}setConfig(i){this._config=i,this.loadCardHelpers()}async loadCardHelpers(){this._helpers=await window.loadCardHelpers()}render(){if(!this.hass||!this._config)return b``;const i=this._config.tabs||[];return b`
      <div class="card-config">
        <!-- Global Configuration Card -->
        <div class="config-card global-card">
          <h3>Global Configuration</h3>
          ${this._renderGlobalConfig()}
        </div>

        <!-- Tabs Configuration -->
        <div class="tabs-container">
          <h3>Tab Configuration</h3>
          <div class="tabs">
            ${i.map((t,e)=>{var s;return b`
                <div
                  class="tab ${this._selectedTabIndex===e?"selected":""}"
                  @click=${()=>this._selectTab(e)}
                >
                  ${(s=t.attributes)!=null&&s.label?t.attributes.label:`Tab ${e+1}`}
                  <ha-icon-button
                    .path=${"M19,13H5V11H19V13Z"}
                    @click=${r=>this._removeTab(e,r)}
                  ></ha-icon-button>
                </div>
              `})}
            <div class="tab add-tab" @click=${this._addTab}>
              <ha-icon-button
                .path=${"M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"}
              ></ha-icon-button>
              Add Tab
            </div>
          </div>

          <div class="tab-content">
            ${i.length>0&&this._selectedTabIndex<i.length?this._renderTabConfig(i[this._selectedTabIndex],this._selectedTabIndex):""}
          </div>
        </div>
      </div>
    `}_renderGlobalConfig(){var t;const i=((t=this._config)==null?void 0:t.options)||{};return b`
      <div class="global-config">
        <ha-textfield
          label="Default Tab Index"
          .value=${i.defaultTabIndex!==void 0?i.defaultTabIndex:""}
          .configValue=${"defaultTabIndex"}
          @input=${this._valueChangedOptions}
          helper-text="Index of the default tab (0-based) or Jinja template"
        ></ha-textfield>

        <h4>Global Styles</h4>
        <ha-textfield
          label="Primary Color"
          .value=${this._getStyleValue("--md-sys-color-primary")}
          .configValue=${"--md-sys-color-primary"}
          @input=${this._valueChangedStyles}
          helper-text="CSS color for active tab (--md-sys-color-primary)"
        ></ha-textfield>

        <ha-textfield
          label="Inactive Tab Color"
          .value=${this._getStyleValue("--md-sys-color-on-surface-variant")}
          .configValue=${"--md-sys-color-on-surface-variant"}
          @input=${this._valueChangedStyles}
          helper-text="CSS color for inactive tabs (--md-sys-color-on-surface-variant)"
        ></ha-textfield>

        <ha-textfield
          label="Icon Color"
          .value=${this._getStyleValue("--md-sys-color-on-surface")}
          .configValue=${"--md-sys-color-on-surface"}
          @input=${this._valueChangedStyles}
          helper-text="CSS color for icons (--md-sys-color-on-surface)"
        ></ha-textfield>

        <ha-textfield
          label="Active Tab Indicator Color"
          .value=${this._getStyleValue("--md-primary-tab-active-indicator-color")}
          .configValue=${"--md-primary-tab-active-indicator-color"}
          @input=${this._valueChangedStyles}
          helper-text="Color of the active tab indicator (--md-primary-tab-active-indicator-color)"
        ></ha-textfield>

        <ha-textfield
          label="Tab Container Color"
          .value=${this._getStyleValue("--md-primary-tab-container-color")}
          .configValue=${"--md-primary-tab-container-color"}
          @input=${this._valueChangedStyles}
          helper-text="Background color of the tab container (--md-primary-tab-container-color)"
        ></ha-textfield>

        <ha-textfield
          label="Tab Font Family"
          .value=${this._getStyleValue("--md-primary-tab-label-text-font")}
          .configValue=${"--md-primary-tab-label-text-font"}
          @input=${this._valueChangedStyles}
          helper-text="Font family for tab labels (--md-primary-tab-label-text-font)"
        ></ha-textfield>

        <ha-textfield
          label="Font Size"
          .value=${this._getStyleValue("--md-primary-tab-label-text-size")}
          .configValue=${"--md-primary-tab-label-text-size"}
          @input=${this._valueChangedStyles}
          helper-text="Font size for tab labels (--md-primary-tab-label-text-size)"
        ></ha-textfield>

        <ha-textfield
          label="Divider Color"
          .value=${this._getStyleValue("--md-divider-color")}
          .configValue=${"--md-divider-color"}
          @input=${this._valueChangedStyles}
          helper-text="Color of the line below tabs, use 'transparent' to hide (--md-divider-color)"
        ></ha-textfield>

        <ha-textfield
          label="Divider Thickness"
          .value=${this._getStyleValue("--md-divider-thickness")}
          .configValue=${"--md-divider-thickness"}
          @input=${this._valueChangedStyles}
          helper-text="Thickness of the line below tabs, e.g. '0px' to hide (--md-divider-thickness)"
        ></ha-textfield>
      </div>
    `}_renderTabConfig(i,t){if(!i)return b``;const e=i.attributes||{};return b`
      <div class="tab-config">
        <h3>Tab ${t+1} Configuration</h3>

        <h4>Tab Properties</h4>
        <ha-textfield
          label="Label"
          .value=${e.label||""}
          .configValue=${"label"}
          @input=${s=>this._valueChangedTabAttribute(s,t)}
          helper-text="Tab label text (supports Jinja templates)"
        ></ha-textfield>

        <ha-textfield
          label="Material Design Icon (e.g., mdi:home)"
          .value=${e.icon||""}
          .configValue=${"icon"}
          @input=${s=>this._valueChangedTabAttribute(s,t)}
          helper-text="Material Design icon (e.g., mdi:home)"
        ></ha-textfield>

        <ha-formfield label="Stacked Icon (Vertical)">
          <ha-switch
            .checked=${e.stacked===!0}
            @change=${s=>{if(!this._config||!this._config.tabs)return;const a=s.target.checked,o=[...this._config.tabs],n={...o[t]},l={...n.attributes||{}};l.stacked=a,n.attributes=l,o[t]=n,this._updateConfig({...this._config,tabs:o})}}
          ></ha-switch>
        </ha-formfield>

        <h4>Dynamic Behavior</h4>
        <ha-textfield
          label="Hide Condition (Jinja-template or true/false)"
          .value=${e.hide!==void 0?e.hide:""}
          .configValue=${"hide"}
          @input=${s=>this._valueChangedTabAttribute(s,t)}
          helper-text="Boolean or Jinja template that evaluates to true/false"
        ></ha-textfield>

        <ha-textfield
          label="Disable Condition (Jinja-template or true/false)"
          .value=${e.disable!==void 0?e.disable:""}
          .configValue=${"disable"}
          @input=${s=>this._valueChangedTabAttribute(s,t)}
          helper-text="Boolean or Jinja template that evaluates to true/false"
        ></ha-textfield>

        <h4>Card Configuration</h4>
        <div class="card-picker">
          <div class="card-options">
            <div class="code-editor">
              <div class="code-editor-container">
                <label>Card Configuration (JSON-only for now)</label>
                <ha-code-editor
                  .hass=${this.hass}
                  .value=${this._cardConfigToYaml(i.card||{})}
                  mode="yaml"
                  @value-changed=${s=>this._handleCodeEditorChanged(s,t)}
                ></ha-code-editor>
              </div>
              <div class="editor-actions">
                <mwc-button @click=${()=>this._validateYaml()}>
                  Validate
                </mwc-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `}_selectTab(i){this._selectedTabIndex=i}_addTab(){if(!this._config)return;const i=[...this._config.tabs||[]];i.push({attributes:{label:`Tab ${i.length+1}`},card:{type:"entities",entities:[]}}),this._updateConfig({...this._config,tabs:i}),this._selectedTabIndex=i.length-1}_removeTab(i,t){if(t.stopPropagation(),!this._config||!this._config.tabs)return;const e=[...this._config.tabs];e.splice(i,1),this._updateConfig({...this._config,tabs:e}),this._selectedTabIndex>=e.length&&(this._selectedTabIndex=Math.max(0,e.length-1))}_getStyleValue(i){return!this._config||!this._config.styles?"":this._config.styles[i]||""}_valueChangedOptions(i){if(!this._config||!this.hass)return;const t=i.target,e=t.configValue,s=t.value,r={...this._config.options||{}};s===""?delete r[e]:r[e]=s,this._updateConfig({...this._config,options:r})}_valueChangedStyles(i){if(!this._config||!this.hass)return;const t=i.target,e=t.configValue,s=t.value,r={...this._config.styles||{}};s===""?delete r[e]:r[e]=s,this._updateConfig({...this._config,styles:r})}_valueChangedTabAttribute(i,t){if(!this._config||!this.hass||!this._config.tabs)return;const e=i.target,s=e.configValue,r=e.type==="checkbox"?e.checked:e.value,a=[...this._config.tabs],o={...a[t]},n={...o.attributes||{}};r===""||r===!1?delete n[s]:n[s]=r,o.attributes=n,a[t]=o,this._updateConfig({...this._config,tabs:a})}_cardConfigToYaml(i){const t={...i};delete t.hass,delete t._helpers;try{return JSON.stringify(t,null,2)}catch(e){return`# Error converting to YAML: ${e}
# Please edit manually`}}_handleCodeEditorChanged(i,t){if(!this._config||!this.hass||!this._config.tabs)return;const e=i.detail.value;try{let s;window.jsyaml&&window.jsyaml.load?s=window.jsyaml.load(e):s=JSON.parse(e);const r=[...this._config.tabs],a={...r[t]};a.card=s,r[t]=a,this._updateConfig({...this._config,tabs:r})}catch(s){console.error("Invalid YAML:",s)}}_handleYamlChanged(i,t){if(!this._config||!this.hass||!this._config.tabs)return;const s=i.target.value;try{let r;window.jsyaml&&window.jsyaml.load?r=window.jsyaml.load(s):r=JSON.parse(s);const a=[...this._config.tabs],o={...a[t]};o.card=r,a[t]=o,this._updateConfig({...this._config,tabs:a})}catch(r){console.error("Invalid YAML:",r)}}_validateYaml(){alert("YAML validation is not yet implemented. Please ensure your YAML is valid.")}_updateConfig(i){this._config=i,Ie(this,"config-changed",{config:i})}};O.styles=_`
    .card-config {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .config-card {
      border: 1px solid var(--divider-color);
      border-radius: 4px;
      padding: 16px;
      margin-bottom: 8px;
    }

    .global-card {
      background-color: var(--card-background-color, #fff);
    }

    .tabs-container {
      display: flex;
      flex-direction: column;
      width: 100%;
      border: 1px solid var(--divider-color);
      border-radius: 4px;
      padding: 16px;
    }

    .tabs {
      display: flex;
      flex-wrap: wrap;
      margin-bottom: 16px;
    }

    .tab {
      padding: 8px 16px;
      border: 1px solid var(--divider-color);
      border-radius: 4px;
      margin-right: 8px;
      margin-bottom: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
    }

    .tab.selected {
      background-color: var(--primary-color);
      color: var(--text-primary-color);
    }

    .tab.add-tab {
      border-style: dashed;
      display: flex;
      align-items: center;
    }

    .tab-content {
      border: 1px solid var(--divider-color);
      padding: 16px;
      border-radius: 4px;
      margin-top: 16px;
      background-color: var(--card-background-color, #fff);
    }

    .global-config,
    .tab-config {
      display: flex;
      flex-direction: column;
    }

    h3 {
      margin-top: 0;
      margin-bottom: 16px;
      font-size: 18px;
    }

    h4 {
      margin-top: 16px;
      margin-bottom: 8px;
      font-size: 16px;
    }

    ha-textfield {
      display: block;
      margin-bottom: 8px;
    }

    ha-formfield {
      display: block;
      margin-bottom: 8px;
    }

    .card-picker {
      margin-top: 8px;
    }

    .card-options {
      margin-top: 8px;
      border: 1px solid var(--divider-color);
      padding: 16px;
      border-radius: 4px;
    }

    .markdown-editor,
    .code-editor,
    .code-editor-container {
      width: 100%;
    }

    .code-editor-container label {
      display: block;
      margin-bottom: 8px;
      color: var(--primary-text-color);
    }

    ha-code-editor {
      --code-mirror-height: 300px;
      width: 100%;
    }

    .editor-actions {
      margin-top: 8px;
      display: flex;
      justify-content: flex-end;
    }
  `;B([f({attribute:!1})],O.prototype,"hass",2);B([E()],O.prototype,"_config",2);B([E()],O.prototype,"_helpers",2);B([E()],O.prototype,"_selectedTabIndex",2);O=B([x("tabbed-card-editor")],O);function h(i,t,e,s){var r=arguments.length,a=r<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(i,t,e,s);else for(var n=i.length-1;n>=0;n--)(o=i[n])&&(a=(r<3?o(a):r>3?o(t,e,a):o(t,e))||a);return r>3&&a&&Object.defineProperty(t,e,a),a}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class at extends y{constructor(){super(...arguments),this.inset=!1,this.insetStart=!1,this.insetEnd=!1}}h([f({type:Boolean,reflect:!0})],at.prototype,"inset",void 0);h([f({type:Boolean,reflect:!0,attribute:"inset-start"})],at.prototype,"insetStart",void 0);h([f({type:Boolean,reflect:!0,attribute:"inset-end"})],at.prototype,"insetEnd",void 0);/**
 * @license
 * Copyright 2024 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Oe=_`:host{box-sizing:border-box;color:var(--md-divider-color, var(--md-sys-color-outline-variant, #cac4d0));display:flex;height:var(--md-divider-thickness, 1px);width:100%}:host([inset]),:host([inset-start]){padding-inline-start:16px}:host([inset]),:host([inset-end]){padding-inline-end:16px}:host::before{background:currentColor;content:"";height:100%;width:100%}@media(forced-colors: active){:host::before{background:CanvasText}}
`;/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let ut=class extends at{};ut.styles=[Oe];ut=h([x("md-divider")],ut);/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class Re extends y{connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}render(){return b`<span class="shadow"></span>`}}/**
 * @license
 * Copyright 2024 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Me=_`:host,.shadow,.shadow::before,.shadow::after{border-radius:inherit;inset:0;position:absolute;transition-duration:inherit;transition-property:inherit;transition-timing-function:inherit}:host{display:flex;pointer-events:none;transition-property:box-shadow,opacity}.shadow::before,.shadow::after{content:"";transition-property:box-shadow,opacity;--_level: var(--md-elevation-level, 0);--_shadow-color: var(--md-elevation-shadow-color, var(--md-sys-color-shadow, #000))}.shadow::before{box-shadow:0px calc(1px*(clamp(0,var(--_level),1) + clamp(0,var(--_level) - 3,1) + 2*clamp(0,var(--_level) - 4,1))) calc(1px*(2*clamp(0,var(--_level),1) + clamp(0,var(--_level) - 2,1) + clamp(0,var(--_level) - 4,1))) 0px var(--_shadow-color);opacity:.3}.shadow::after{box-shadow:0px calc(1px*(clamp(0,var(--_level),1) + clamp(0,var(--_level) - 1,1) + 2*clamp(0,var(--_level) - 2,3))) calc(1px*(3*clamp(0,var(--_level),2) + 2*clamp(0,var(--_level) - 2,3))) calc(1px*(clamp(0,var(--_level),4) + 2*clamp(0,var(--_level) - 4,1))) var(--_shadow-color);opacity:.15}
`;/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let ft=class extends Re{};ft.styles=[Me];ft=h([x("md-elevation")],ft);/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Xt=Symbol("attachableController");let Q;Q=new MutationObserver(i=>{var t;for(const e of i)(t=e.target[Xt])==null||t.hostConnected()});class Qt{get htmlFor(){return this.host.getAttribute("for")}set htmlFor(t){t===null?this.host.removeAttribute("for"):this.host.setAttribute("for",t)}get control(){return this.host.hasAttribute("for")?!this.htmlFor||!this.host.isConnected?null:this.host.getRootNode().querySelector(`#${this.htmlFor}`):this.currentControl||this.host.parentElement}set control(t){t?this.attach(t):this.detach()}constructor(t,e){this.host=t,this.onControlChange=e,this.currentControl=null,t.addController(this),t[Xt]=this,Q==null||Q.observe(t,{attributeFilter:["for"]})}attach(t){t!==this.currentControl&&(this.setCurrentControl(t),this.host.removeAttribute("for"))}detach(){this.setCurrentControl(null),this.host.setAttribute("for","")}hostConnected(){this.setCurrentControl(this.control)}hostDisconnected(){this.setCurrentControl(null)}setCurrentControl(t){this.onControlChange(this.currentControl,t),this.currentControl=t}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Ne=["focusin","focusout","pointerdown"];class Tt extends y{constructor(){super(...arguments),this.visible=!1,this.inward=!1,this.attachableController=new Qt(this,this.onControlChange.bind(this))}get htmlFor(){return this.attachableController.htmlFor}set htmlFor(t){this.attachableController.htmlFor=t}get control(){return this.attachableController.control}set control(t){this.attachableController.control=t}attach(t){this.attachableController.attach(t)}detach(){this.attachableController.detach()}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}handleEvent(t){var e;if(!t[Ht]){switch(t.type){default:return;case"focusin":this.visible=((e=this.control)==null?void 0:e.matches(":focus-visible"))??!1;break;case"focusout":case"pointerdown":this.visible=!1;break}t[Ht]=!0}}onControlChange(t,e){for(const s of Ne)t==null||t.removeEventListener(s,this),e==null||e.addEventListener(s,this)}update(t){t.has("visible")&&this.dispatchEvent(new Event("visibility-changed")),super.update(t)}}h([f({type:Boolean,reflect:!0})],Tt.prototype,"visible",void 0);h([f({type:Boolean,reflect:!0})],Tt.prototype,"inward",void 0);const Ht=Symbol("handledByFocusRing");/**
 * @license
 * Copyright 2024 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const ze=_`:host{animation-delay:0s,calc(var(--md-focus-ring-duration, 600ms)*.25);animation-duration:calc(var(--md-focus-ring-duration, 600ms)*.25),calc(var(--md-focus-ring-duration, 600ms)*.75);animation-timing-function:cubic-bezier(0.2, 0, 0, 1);box-sizing:border-box;color:var(--md-focus-ring-color, var(--md-sys-color-secondary, #625b71));display:none;pointer-events:none;position:absolute}:host([visible]){display:flex}:host(:not([inward])){animation-name:outward-grow,outward-shrink;border-end-end-radius:calc(var(--md-focus-ring-shape-end-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-end-start-radius:calc(var(--md-focus-ring-shape-end-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-start-end-radius:calc(var(--md-focus-ring-shape-start-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-start-start-radius:calc(var(--md-focus-ring-shape-start-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));inset:calc(-1*var(--md-focus-ring-outward-offset, 2px));outline:var(--md-focus-ring-width, 3px) solid currentColor}:host([inward]){animation-name:inward-grow,inward-shrink;border-end-end-radius:calc(var(--md-focus-ring-shape-end-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-end-start-radius:calc(var(--md-focus-ring-shape-end-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-start-end-radius:calc(var(--md-focus-ring-shape-start-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-start-start-radius:calc(var(--md-focus-ring-shape-start-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border:var(--md-focus-ring-width, 3px) solid currentColor;inset:var(--md-focus-ring-inward-offset, 0px)}@keyframes outward-grow{from{outline-width:0}to{outline-width:var(--md-focus-ring-active-width, 8px)}}@keyframes outward-shrink{from{outline-width:var(--md-focus-ring-active-width, 8px)}}@keyframes inward-grow{from{border-width:0}to{border-width:var(--md-focus-ring-active-width, 8px)}}@keyframes inward-shrink{from{border-width:var(--md-focus-ring-active-width, 8px)}}@media(prefers-reduced-motion){:host{animation:none}}
`;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let bt=class extends Tt{};bt.styles=[ze];bt=h([x("md-focus-ring")],bt);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const te=Zt(class extends qt{constructor(i){var t;if(super(i),i.type!==Kt.ATTRIBUTE||i.name!=="class"||((t=i.strings)==null?void 0:t.length)>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(i){return" "+Object.keys(i).filter(t=>i[t]).join(" ")+" "}update(i,[t]){var s,r;if(this.st===void 0){this.st=new Set,i.strings!==void 0&&(this.nt=new Set(i.strings.join(" ").split(/\s/).filter(a=>a!=="")));for(const a in t)t[a]&&!((s=this.nt)!=null&&s.has(a))&&this.st.add(a);return this.render(t)}const e=i.element.classList;for(const a of this.st)a in t||(e.remove(a),this.st.delete(a));for(const a in t){const o=!!t[a];o===this.st.has(a)||(r=this.nt)!=null&&r.has(a)||(o?(e.add(a),this.st.add(a)):(e.remove(a),this.st.delete(a)))}return w}});/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const ee={STANDARD:"cubic-bezier(0.2, 0, 0, 1)",STANDARD_ACCELERATE:"cubic-bezier(.3,0,1,1)",STANDARD_DECELERATE:"cubic-bezier(0,0,0,1)",EMPHASIZED:"cubic-bezier(.3,0,0,1)",EMPHASIZED_ACCELERATE:"cubic-bezier(.3,0,.8,.15)",EMPHASIZED_DECELERATE:"cubic-bezier(.05,.7,.1,1)"};/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Le=450,Ut=225,De=.2,He=10,Ue=75,Ve=.35,Fe="::after",je="forwards";var m;(function(i){i[i.INACTIVE=0]="INACTIVE",i[i.TOUCH_DELAY=1]="TOUCH_DELAY",i[i.HOLDING=2]="HOLDING",i[i.WAITING_FOR_CLICK=3]="WAITING_FOR_CLICK"})(m||(m={}));const Be=["click","contextmenu","pointercancel","pointerdown","pointerenter","pointerleave","pointerup"],We=150,dt=window.matchMedia("(forced-colors: active)");class W extends y{constructor(){super(...arguments),this.disabled=!1,this.hovered=!1,this.pressed=!1,this.rippleSize="",this.rippleScale="",this.initialSize=0,this.state=m.INACTIVE,this.attachableController=new Qt(this,this.onControlChange.bind(this))}get htmlFor(){return this.attachableController.htmlFor}set htmlFor(t){this.attachableController.htmlFor=t}get control(){return this.attachableController.control}set control(t){this.attachableController.control=t}attach(t){this.attachableController.attach(t)}detach(){this.attachableController.detach()}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}render(){const t={hovered:this.hovered,pressed:this.pressed};return b`<div class="surface ${te(t)}"></div>`}update(t){t.has("disabled")&&this.disabled&&(this.hovered=!1,this.pressed=!1),super.update(t)}handlePointerenter(t){this.shouldReactToEvent(t)&&(this.hovered=!0)}handlePointerleave(t){this.shouldReactToEvent(t)&&(this.hovered=!1,this.state!==m.INACTIVE&&this.endPressAnimation())}handlePointerup(t){if(this.shouldReactToEvent(t)){if(this.state===m.HOLDING){this.state=m.WAITING_FOR_CLICK;return}if(this.state===m.TOUCH_DELAY){this.state=m.WAITING_FOR_CLICK,this.startPressAnimation(this.rippleStartEvent);return}}}async handlePointerdown(t){if(this.shouldReactToEvent(t)){if(this.rippleStartEvent=t,!this.isTouch(t)){this.state=m.WAITING_FOR_CLICK,this.startPressAnimation(t);return}this.state=m.TOUCH_DELAY,await new Promise(e=>{setTimeout(e,We)}),this.state===m.TOUCH_DELAY&&(this.state=m.HOLDING,this.startPressAnimation(t))}}handleClick(){if(!this.disabled){if(this.state===m.WAITING_FOR_CLICK){this.endPressAnimation();return}this.state===m.INACTIVE&&(this.startPressAnimation(),this.endPressAnimation())}}handlePointercancel(t){this.shouldReactToEvent(t)&&this.endPressAnimation()}handleContextmenu(){this.disabled||this.endPressAnimation()}determineRippleSize(){const{height:t,width:e}=this.getBoundingClientRect(),s=Math.max(t,e),r=Math.max(Ve*s,Ue),a=this.currentCSSZoom??1,o=Math.floor(s*De/a),l=Math.sqrt(e**2+t**2)+He;this.initialSize=o;const c=(l+r)/o;this.rippleScale=`${c/a}`,this.rippleSize=`${o}px`}getNormalizedPointerEventCoords(t){const{scrollX:e,scrollY:s}=window,{left:r,top:a}=this.getBoundingClientRect(),o=e+r,n=s+a,{pageX:l,pageY:c}=t,p=this.currentCSSZoom??1;return{x:(l-o)/p,y:(c-n)/p}}getTranslationCoordinates(t){const{height:e,width:s}=this.getBoundingClientRect(),r=this.currentCSSZoom??1,a={x:(s/r-this.initialSize)/2,y:(e/r-this.initialSize)/2};let o;return t instanceof PointerEvent?o=this.getNormalizedPointerEventCoords(t):o={x:s/r/2,y:e/r/2},o={x:o.x-this.initialSize/2,y:o.y-this.initialSize/2},{startPoint:o,endPoint:a}}startPressAnimation(t){var o;if(!this.mdRoot)return;this.pressed=!0,(o=this.growAnimation)==null||o.cancel(),this.determineRippleSize();const{startPoint:e,endPoint:s}=this.getTranslationCoordinates(t),r=`${e.x}px, ${e.y}px`,a=`${s.x}px, ${s.y}px`;this.growAnimation=this.mdRoot.animate({top:[0,0],left:[0,0],height:[this.rippleSize,this.rippleSize],width:[this.rippleSize,this.rippleSize],transform:[`translate(${r}) scale(1)`,`translate(${a}) scale(${this.rippleScale})`]},{pseudoElement:Fe,duration:Le,easing:ee.STANDARD,fill:je})}async endPressAnimation(){this.rippleStartEvent=void 0,this.state=m.INACTIVE;const t=this.growAnimation;let e=1/0;if(typeof(t==null?void 0:t.currentTime)=="number"?e=t.currentTime:t!=null&&t.currentTime&&(e=t.currentTime.to("ms").value),e>=Ut){this.pressed=!1;return}await new Promise(s=>{setTimeout(s,Ut-e)}),this.growAnimation===t&&(this.pressed=!1)}shouldReactToEvent(t){if(this.disabled||!t.isPrimary||this.rippleStartEvent&&this.rippleStartEvent.pointerId!==t.pointerId)return!1;if(t.type==="pointerenter"||t.type==="pointerleave")return!this.isTouch(t);const e=t.buttons===1;return this.isTouch(t)||e}isTouch({pointerType:t}){return t==="touch"}async handleEvent(t){if(!(dt!=null&&dt.matches))switch(t.type){case"click":this.handleClick();break;case"contextmenu":this.handleContextmenu();break;case"pointercancel":this.handlePointercancel(t);break;case"pointerdown":await this.handlePointerdown(t);break;case"pointerenter":this.handlePointerenter(t);break;case"pointerleave":this.handlePointerleave(t);break;case"pointerup":this.handlePointerup(t);break}}onControlChange(t,e){for(const s of Be)t==null||t.removeEventListener(s,this),e==null||e.addEventListener(s,this)}}h([f({type:Boolean,reflect:!0})],W.prototype,"disabled",void 0);h([E()],W.prototype,"hovered",void 0);h([E()],W.prototype,"pressed",void 0);h([rt(".surface")],W.prototype,"mdRoot",void 0);/**
 * @license
 * Copyright 2024 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Ge=_`:host{display:flex;margin:auto;pointer-events:none}:host([disabled]){display:none}@media(forced-colors: active){:host{display:none}}:host,.surface{border-radius:inherit;position:absolute;inset:0;overflow:hidden}.surface{-webkit-tap-highlight-color:rgba(0,0,0,0)}.surface::before,.surface::after{content:"";opacity:0;position:absolute}.surface::before{background-color:var(--md-ripple-hover-color, var(--md-sys-color-on-surface, #1d1b20));inset:0;transition:opacity 15ms linear,background-color 15ms linear}.surface::after{background:radial-gradient(closest-side, var(--md-ripple-pressed-color, var(--md-sys-color-on-surface, #1d1b20)) max(100% - 70px, 65%), transparent 100%);transform-origin:center center;transition:opacity 375ms linear}.hovered::before{background-color:var(--md-ripple-hover-color, var(--md-sys-color-on-surface, #1d1b20));opacity:var(--md-ripple-hover-opacity, 0.08)}.pressed::after{opacity:var(--md-ripple-pressed-opacity, 0.12);transition-duration:105ms}
`;/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let mt=class extends W{};mt.styles=[Ge];mt=h([x("md-ripple")],mt);/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Y=Symbol("isFocusable"),ht=Symbol("privateIsFocusable"),K=Symbol("externalTabIndex"),Z=Symbol("isUpdatingTabIndex"),q=Symbol("updateTabIndex");function Ye(i){var t,e,s;class r extends i{constructor(){super(...arguments),this[t]=!0,this[e]=null,this[s]=!1}get[Y](){return this[ht]}set[Y](o){this[Y]!==o&&(this[ht]=o,this[q]())}connectedCallback(){super.connectedCallback(),this[q]()}attributeChangedCallback(o,n,l){if(o!=="tabindex"){super.attributeChangedCallback(o,n,l);return}if(this.requestUpdate("tabIndex",Number(n??-1)),!this[Z]){if(!this.hasAttribute("tabindex")){this[K]=null,this[q]();return}this[K]=this.tabIndex}}[(t=ht,e=K,s=Z,q)](){const o=this[Y]?0:-1,n=this[K]??o;this[Z]=!0,this.tabIndex=n,this[Z]=!1}}return h([f({noAccessor:!0})],r.prototype,"tabIndex",void 0),r}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const se=Symbol("animateIndicator"),Ke=Ye(y);class g extends Ke{get selected(){return this.active}set selected(t){this.active=t}constructor(){super(),this.isTab=!0,this.active=!1,this.hasIcon=!1,this.iconOnly=!1,this.fullWidthIndicator=!1,this.internals=this.attachInternals(),this.internals.role="tab",this.addEventListener("keydown",this.handleKeydown.bind(this))}render(){const t=b`<div class="indicator"></div>`;return b`<div
      class="button"
      role="presentation"
      @click=${this.handleContentClick}>
      <md-focus-ring part="focus-ring" inward .control=${this}></md-focus-ring>
      <md-elevation part="elevation"></md-elevation>
      <md-ripple .control=${this}></md-ripple>
      <div
        class="content ${te(this.getContentClasses())}"
        role="presentation">
        <slot name="icon" @slotchange=${this.handleIconSlotChange}></slot>
        <slot @slotchange=${this.handleSlotChange}></slot>
        ${this.fullWidthIndicator?u:t}
      </div>
      ${this.fullWidthIndicator?t:u}
    </div>`}getContentClasses(){return{"has-icon":this.hasIcon,"has-label":!this.iconOnly}}updated(){this.internals.ariaSelected=String(this.active)}async handleKeydown(t){await 0,!t.defaultPrevented&&(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.click())}handleContentClick(t){t.stopPropagation(),this.click()}[se](t){if(!this.indicator)return;this.indicator.getAnimations().forEach(s=>{s.cancel()});const e=this.getKeyframes(t);e!==null&&this.indicator.animate(e,{duration:250,easing:ee.EMPHASIZED})}getKeyframes(t){var d;const e=Ze();if(!this.active)return e?[{opacity:1},{transform:"none"}]:null;const s={},r=((d=t.indicator)==null?void 0:d.getBoundingClientRect())??{},a=r.left,o=r.width,n=this.indicator.getBoundingClientRect(),l=n.left,c=n.width,p=o/c;return!e&&a!==void 0&&l!==void 0&&!isNaN(p)?s.transform=`translateX(${(a-l).toFixed(4)}px) scaleX(${p.toFixed(4)})`:s.opacity=0,[s,{transform:"none"}]}handleSlotChange(){this.iconOnly=!1;for(const t of this.assignedDefaultNodes){const e=t.nodeType===Node.TEXT_NODE&&!!t.wholeText.match(/\S/);if(t.nodeType===Node.ELEMENT_NODE||e)return}this.iconOnly=!0}handleIconSlotChange(){this.hasIcon=this.assignedIcons.length>0}}h([f({type:Boolean,reflect:!0,attribute:"md-tab"})],g.prototype,"isTab",void 0);h([f({type:Boolean,reflect:!0})],g.prototype,"active",void 0);h([f({type:Boolean})],g.prototype,"selected",null);h([f({type:Boolean,attribute:"has-icon"})],g.prototype,"hasIcon",void 0);h([f({type:Boolean,attribute:"icon-only"})],g.prototype,"iconOnly",void 0);h([rt(".indicator")],g.prototype,"indicator",void 0);h([E()],g.prototype,"fullWidthIndicator",void 0);h([we({flatten:!0})],g.prototype,"assignedDefaultNodes",void 0);h([Yt({slot:"icon",flatten:!0})],g.prototype,"assignedIcons",void 0);function Ze(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class z extends y{get activeTab(){return this.tabs.find(t=>t.active)??null}set activeTab(t){t&&this.activateTab(t)}get activeTabIndex(){return this.tabs.findIndex(t=>t.active)}set activeTabIndex(t){const e=()=>{const s=this.tabs[t];s&&this.activateTab(s)};if(!this.slotElement){this.updateComplete.then(e);return}e()}get focusedTab(){return this.tabs.find(t=>t.matches(":focus-within"))}constructor(){super(),this.autoActivate=!1,this.internals=this.attachInternals(),this.internals.role="tablist",this.addEventListener("keydown",this.handleKeydown.bind(this)),this.addEventListener("keyup",this.handleKeyup.bind(this)),this.addEventListener("focusout",this.handleFocusout.bind(this))}async scrollToTab(t){await this.updateComplete;const{tabs:e}=this;if(t??(t=this.activeTab),!t||!e.includes(t)||!this.tabsScrollerElement)return;for(const v of this.tabs)await v.updateComplete;const s=t.offsetLeft,r=t.offsetWidth,a=this.scrollLeft,o=this.offsetWidth,n=48,l=s-n,c=s+r-o+n,p=Math.min(l,Math.max(c,a)),d=this.focusedTab?"auto":"instant";this.tabsScrollerElement.scrollTo({behavior:d,top:0,left:p})}render(){return b`
      <div class="tabs">
        <slot
          @slotchange=${this.handleSlotChange}
          @click=${this.handleTabClick}></slot>
      </div>
      <md-divider part="divider"></md-divider>
    `}async handleTabClick(t){const e=t.target;await 0,!(t.defaultPrevented||!qe(e)||e.active)&&this.activateTab(e)}activateTab(t){const{tabs:e}=this,s=this.activeTab;if(!(!e.includes(t)||s===t)){for(const r of e)r.active=r===t;if(s){if(!this.dispatchEvent(new Event("change",{bubbles:!0,cancelable:!0}))){for(const a of e)a.active=a===s;return}t[se](s)}this.updateFocusableTab(t),this.scrollToTab(t)}}updateFocusableTab(t){for(const e of this.tabs)e.tabIndex=e===t?0:-1}async handleKeydown(t){await 0;const e=t.key==="ArrowLeft",s=t.key==="ArrowRight",r=t.key==="Home",a=t.key==="End";if(t.defaultPrevented||!e&&!s&&!r&&!a)return;const{tabs:o}=this;if(o.length<2)return;t.preventDefault();let n;if(r||a)n=r?0:o.length-1;else{const p=getComputedStyle(this).direction==="rtl"?e:s,{focusedTab:d}=this;if(!d)n=p?0:o.length-1;else{const v=this.tabs.indexOf(d);n=p?v+1:v-1,n>=o.length?n=0:n<0&&(n=o.length-1)}}const l=o[n];l.focus(),this.autoActivate?this.activateTab(l):this.updateFocusableTab(l)}handleKeyup(){this.scrollToTab(this.focusedTab??this.activeTab)}handleFocusout(){if(this.matches(":focus-within"))return;const{activeTab:t}=this;t&&this.updateFocusableTab(t)}handleSlotChange(){const t=this.tabs[0];!this.activeTab&&t&&this.activateTab(t),this.scrollToTab(this.activeTab)}}h([Yt({flatten:!0,selector:"[md-tab]"})],z.prototype,"tabs",void 0);h([f({type:Number,attribute:"active-tab-index"})],z.prototype,"activeTabIndex",null);h([f({type:Boolean,attribute:"auto-activate"})],z.prototype,"autoActivate",void 0);h([rt(".tabs")],z.prototype,"tabsScrollerElement",void 0);h([rt("slot")],z.prototype,"slotElement",void 0);function qe(i){return i instanceof HTMLElement&&i.hasAttribute("md-tab")}/**
 * @license
 * Copyright 2024 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Je=_`:host{box-sizing:border-box;display:flex;flex-direction:column;overflow:auto;scroll-behavior:smooth;scrollbar-width:none;position:relative}:host([hidden]){display:none}:host::-webkit-scrollbar{display:none}.tabs{align-items:end;display:flex;height:100%;overflow:inherit;scroll-behavior:inherit;scrollbar-width:inherit;justify-content:space-between;width:100%}::slotted(*){flex:1}::slotted([active]){z-index:1}
`;/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let vt=class extends z{};vt.styles=[Je];vt=h([x("md-tabs")],vt);/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class ie extends g{constructor(){super(...arguments),this.inlineIcon=!1}getContentClasses(){return{...super.getContentClasses(),stacked:!this.inlineIcon}}}h([f({type:Boolean,attribute:"inline-icon"})],ie.prototype,"inlineIcon",void 0);/**
 * @license
 * Copyright 2024 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Xe=_`:host{--_active-indicator-color: var(--md-primary-tab-active-indicator-color, var(--md-sys-color-primary, #6750a4));--_active-indicator-height: var(--md-primary-tab-active-indicator-height, 3px);--_active-indicator-shape: var(--md-primary-tab-active-indicator-shape, 3px 3px 0px 0px);--_active-hover-state-layer-color: var(--md-primary-tab-active-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--_active-hover-state-layer-opacity: var(--md-primary-tab-active-hover-state-layer-opacity, 0.08);--_active-pressed-state-layer-color: var(--md-primary-tab-active-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_active-pressed-state-layer-opacity: var(--md-primary-tab-active-pressed-state-layer-opacity, 0.12);--_container-color: var(--md-primary-tab-container-color, var(--md-sys-color-surface, #fef7ff));--_container-elevation: var(--md-primary-tab-container-elevation, 0);--_container-height: var(--md-primary-tab-container-height, 48px);--_with-icon-and-label-text-container-height: var(--md-primary-tab-with-icon-and-label-text-container-height, 64px);--_hover-state-layer-color: var(--md-primary-tab-hover-state-layer-color, var(--md-sys-color-on-surface, #1d1b20));--_hover-state-layer-opacity: var(--md-primary-tab-hover-state-layer-opacity, 0.08);--_pressed-state-layer-color: var(--md-primary-tab-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-opacity: var(--md-primary-tab-pressed-state-layer-opacity, 0.12);--_active-focus-icon-color: var(--md-primary-tab-active-focus-icon-color, var(--md-sys-color-primary, #6750a4));--_active-hover-icon-color: var(--md-primary-tab-active-hover-icon-color, var(--md-sys-color-primary, #6750a4));--_active-icon-color: var(--md-primary-tab-active-icon-color, var(--md-sys-color-primary, #6750a4));--_active-pressed-icon-color: var(--md-primary-tab-active-pressed-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-size: var(--md-primary-tab-icon-size, 24px);--_focus-icon-color: var(--md-primary-tab-focus-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_hover-icon-color: var(--md-primary-tab-hover-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_icon-color: var(--md-primary-tab-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-icon-color: var(--md-primary-tab-pressed-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_label-text-font: var(--md-primary-tab-label-text-font, var(--md-sys-typescale-title-small-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-primary-tab-label-text-line-height, var(--md-sys-typescale-title-small-line-height, 1.25rem));--_label-text-size: var(--md-primary-tab-label-text-size, var(--md-sys-typescale-title-small-size, 0.875rem));--_label-text-weight: var(--md-primary-tab-label-text-weight, var(--md-sys-typescale-title-small-weight, var(--md-ref-typeface-weight-medium, 500)));--_active-focus-label-text-color: var(--md-primary-tab-active-focus-label-text-color, var(--md-sys-color-primary, #6750a4));--_active-hover-label-text-color: var(--md-primary-tab-active-hover-label-text-color, var(--md-sys-color-primary, #6750a4));--_active-label-text-color: var(--md-primary-tab-active-label-text-color, var(--md-sys-color-primary, #6750a4));--_active-pressed-label-text-color: var(--md-primary-tab-active-pressed-label-text-color, var(--md-sys-color-primary, #6750a4));--_focus-label-text-color: var(--md-primary-tab-focus-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_hover-label-text-color: var(--md-primary-tab-hover-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_label-text-color: var(--md-primary-tab-label-text-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-label-text-color: var(--md-primary-tab-pressed-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_container-shape-start-start: var(--md-primary-tab-container-shape-start-start, var(--md-primary-tab-container-shape, var(--md-sys-shape-corner-none, 0px)));--_container-shape-start-end: var(--md-primary-tab-container-shape-start-end, var(--md-primary-tab-container-shape, var(--md-sys-shape-corner-none, 0px)));--_container-shape-end-end: var(--md-primary-tab-container-shape-end-end, var(--md-primary-tab-container-shape, var(--md-sys-shape-corner-none, 0px)));--_container-shape-end-start: var(--md-primary-tab-container-shape-end-start, var(--md-primary-tab-container-shape, var(--md-sys-shape-corner-none, 0px)))}.content.stacked{flex-direction:column;gap:2px}.content.stacked.has-icon.has-label{height:var(--_with-icon-and-label-text-container-height)}
`;/**
 * @license
 * Copyright 2024 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Qe=_`:host{display:inline-flex;align-items:center;justify-content:center;outline:none;padding:0 16px;position:relative;-webkit-tap-highlight-color:rgba(0,0,0,0);vertical-align:middle;user-select:none;font-family:var(--_label-text-font);font-size:var(--_label-text-size);line-height:var(--_label-text-line-height);font-weight:var(--_label-text-weight);color:var(--_label-text-color);z-index:0;--md-ripple-hover-color: var(--_hover-state-layer-color);--md-ripple-hover-opacity: var(--_hover-state-layer-opacity);--md-ripple-pressed-color: var(--_pressed-state-layer-color);--md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity);--md-elevation-level: var(--_container-elevation)}md-focus-ring{--md-focus-ring-shape: 8px}:host([active]) md-focus-ring{margin-bottom:calc(var(--_active-indicator-height) + 1px)}.button::before{background:var(--_container-color);content:"";inset:0;position:absolute;z-index:-1}.button::before,md-ripple,md-elevation{border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-end-radius:var(--_container-shape-end-end);border-end-start-radius:var(--_container-shape-end-start)}.content{position:relative;box-sizing:border-box;display:inline-flex;flex-direction:row;align-items:center;justify-content:center;height:var(--_container-height);gap:8px}.indicator{position:absolute;box-sizing:border-box;z-index:-1;transform-origin:bottom left;background:var(--_active-indicator-color);border-radius:var(--_active-indicator-shape);height:var(--_active-indicator-height);inset:auto 0 0 0;opacity:0}::slotted([slot=icon]){display:inline-flex;position:relative;writing-mode:horizontal-tb;fill:currentColor;color:var(--_icon-color);font-size:var(--_icon-size);width:var(--_icon-size);height:var(--_icon-size)}:host(:hover){color:var(--_hover-label-text-color);cursor:pointer}:host(:hover) ::slotted([slot=icon]){color:var(--_hover-icon-color)}:host(:focus){color:var(--_focus-label-text-color)}:host(:focus) ::slotted([slot=icon]){color:var(--_focus-icon-color)}:host(:active){color:var(--_pressed-label-text-color)}:host(:active) ::slotted([slot=icon]){color:var(--_pressed-icon-color)}:host([active]) .indicator{opacity:1}:host([active]){color:var(--_active-label-text-color);--md-ripple-hover-color: var(--_active-hover-state-layer-color);--md-ripple-hover-opacity: var(--_active-hover-state-layer-opacity);--md-ripple-pressed-color: var(--_active-pressed-state-layer-color);--md-ripple-pressed-opacity: var(--_active-pressed-state-layer-opacity)}:host([active]) ::slotted([slot=icon]){color:var(--_active-icon-color)}:host([active]:hover){color:var(--_active-hover-label-text-color)}:host([active]:hover) ::slotted([slot=icon]){color:var(--_active-hover-icon-color)}:host([active]:focus){color:var(--_active-focus-label-text-color)}:host([active]:focus) ::slotted([slot=icon]){color:var(--_active-focus-icon-color)}:host([active]:active){color:var(--_active-pressed-label-text-color)}:host([active]:active) ::slotted([slot=icon]){color:var(--_active-pressed-icon-color)}:host,::slotted(*){white-space:nowrap}@media(forced-colors: active){.indicator{background:CanvasText}}
`;/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let yt=class extends ie{};yt.styles=[Qe,Xe];yt=h([x("md-primary-tab")],yt);/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class ts extends y{render(){return b`<slot></slot>`}connectedCallback(){if(super.connectedCallback(),this.getAttribute("aria-hidden")==="false"){this.removeAttribute("aria-hidden");return}this.setAttribute("aria-hidden","true")}}/**
 * @license
 * Copyright 2024 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const es=_`:host{font-size:var(--md-icon-size, 24px);width:var(--md-icon-size, 24px);height:var(--md-icon-size, 24px);color:inherit;font-variation-settings:inherit;font-weight:400;font-family:var(--md-icon-font, Material Symbols Outlined);display:inline-flex;font-style:normal;place-items:center;place-content:center;line-height:1;overflow:hidden;letter-spacing:normal;text-transform:none;user-select:none;white-space:nowrap;word-wrap:normal;flex-shrink:0;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;-moz-osx-font-smoothing:grayscale}::slotted(svg){fill:currentColor}::slotted(*){height:100%;width:100%}
`;/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let gt=class extends ts{};gt.styles=[es];gt=h([x("md-icon")],gt);var ss=Object.defineProperty,is=Object.getOwnPropertyDescriptor,R=(i,t,e,s)=>{for(var r=s>1?void 0:s?is(t,e):t,a=i.length-1,o;a>=0;a--)(o=i[a])&&(r=(s?o(t,e,r):o(r))||r);return s&&r&&ss(t,e,r),r};const pt=i=>typeof i=="string"&&(i.includes("{%")||i.includes("{{")),J=i=>i.trim().toLowerCase()==="true";let A=class extends y{constructor(){super(...arguments),this.selectedTabIndex=0,this._liveTemplates=[],this._liveSession=0,this._styles={"--md-sys-color-primary":"var(--primary-text-color)","--md-sys-color-on-surface-variant":"rgba(var(--rgb-primary-text-color), 0.6)","--md-primary-tab-container-color":"transparent","--md-primary-tab-label-text-font":"var(--app-font-family)","--md-primary-tab-active-indicator-color":"var(--primary-text-color)","--md-primary-tab-icon-color":"rgba(var(--rgb-primary-text-color), 0.6)","--md-primary-tab-active-focus-icon-color":"var(--primary-text-color)","--md-primary-tab-active-focus-label-text-color":"var(--primary-text-color)","--md-primary-tab-label-text-size":"var(--ha-font-size-m)","--md-divider-color":"var(--divider-color, #cac4d0)","--md-divider-thickness":"1px"}}async loadCardHelpers(){this._helpers=await window.loadCardHelpers()}static async getConfigElement(){return document.createElement("tabbed-card-editor")}static getStubConfig(){return{options:{},tabs:[{card:{type:"entity",entity:"sun.sun"},attributes:{label:"Sun"}}]}}setConfig(i){if(!i)throw new Error("No configuration.");this._config=i,this._styles={...this._styles,...this._config.styles},this.loadCardHelpers()}connectedCallback(){var i;super.connectedCallback(),(i=this._tabs)!=null&&i.length&&this._subscribeLiveTemplates()}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribeLiveTemplates()}willUpdate(i){var t;i.has("_helpers")&&this._createTabs(this._config),i.has("hass")&&((t=this._tabs)!=null&&t.length)&&this._tabs.forEach(e=>e.card.hass=this.hass)}async _createTabs(i){var s;const t=(s=i==null?void 0:i.options)==null?void 0:s.defaultTabIndex;if(typeof t>"u")this.selectedTabIndex=0;else if(typeof t=="string"){const r=await this._renderTemplateOr(t||"0","0","defaultTabIndex");this.selectedTabIndex=parseInt(r)||0}else this.selectedTabIndex=isFinite(t)?t:0;const e=await Promise.all(i.tabs.map(async r=>{const a={...i.attributes,...r.attributes},o=a.label||"",[n,l,c,p]=await Promise.all([this._resolveFlag(a.hide,"hide"),this._resolveFlag(a.disable,"disable"),pt(o)?this._renderTemplateOr(o,o,"label"):o,this._createCard(r.card)]);return{styles:r==null?void 0:r.styles,attributes:a,card:p,processedLabel:c,hideTab:n,disableTab:l}}));this._tabs=e,this._ensureSelectableTab(),this._subscribeLiveTemplates()}async _resolveFlag(i,t){return pt(i)?J(await this._renderTemplateOr(i,"false",t)):typeof i=="string"?J(i):!!i}_ensureSelectableTab(){var t,e;const i=this._tabs;if((t=i[this.selectedTabIndex])!=null&&t.hideTab){const s=i.findIndex(r=>!r.hideTab);s>=0&&(this.selectedTabIndex=s)}if((e=i[this.selectedTabIndex])!=null&&e.disableTab){const s=i.findIndex(r=>!r.hideTab&&!r.disableTab);s>=0&&(this.selectedTabIndex=s)}}async _createCard(i){const t=await this._helpers.createCardElement(i);return t.hass=this.hass,t.addEventListener("ll-rebuild",e=>{e.stopPropagation(),this._rebuildCard(t,i)},{once:!0}),t}async _rebuildCard(i,t){const e=await this._helpers.createCardElement(t);i.replaceWith(e)}_subscribeTemplate(i,t,e){var s;return this.hass.connection.subscribeMessage(r=>{"error"in r?r.level==="ERROR"&&e(new Error(r.error)):t(String(r.result))},{type:"render_template",template:i,variables:{user:(s=this.hass.user)==null?void 0:s.name},report_errors:!0})}_renderTemplateOnce(i){return new Promise((t,e)=>{let s=!1;const r=o=>{s||(s=!0,o(),a.then(n=>n()).catch(()=>{}))},a=this._subscribeTemplate(i,o=>r(()=>t(o)),o=>r(()=>e(o)));a.catch(e)})}async _renderTemplateOr(i,t,e){try{return await this._renderTemplateOnce(i)}catch(s){return console.error(`[tabbed-card-programmable] Error evaluating ${e} template, using "${t}": ${s}`),t}}_subscribeLiveTemplates(){var i;this._unsubscribeLiveTemplates(),!(!this.isConnected||!this.hass||!((i=this._tabs)!=null&&i.length))&&this._tabs.forEach((t,e)=>{const{hide:s,disable:r,label:a}=t.attributes??{};this._watchTemplate(s,"hide",o=>this._updateTab(e,{hideTab:J(o)})),this._watchTemplate(r,"disable",o=>this._updateTab(e,{disableTab:J(o)})),this._watchTemplate(a,"label",o=>this._updateTab(e,{processedLabel:o}))})}_watchTemplate(i,t,e){if(!pt(i))return;const s=this._liveSession,r=()=>s===this._liveSession;let a;const o=this._subscribeTemplate(i,n=>{r()&&(a=void 0,e(n))},n=>{!r()||n.message===a||(a=n.message,console.error(`[tabbed-card-programmable] Error updating ${t} template, keeping the last value: ${n}`))});o.catch(()=>{}),this._liveTemplates.push(o)}_unsubscribeLiveTemplates(){this._liveSession++;for(const i of this._liveTemplates)i.then(t=>t()).catch(()=>{});this._liveTemplates=[]}_updateTab(i,t){const e=this._tabs[i],s=Object.keys(t).some(r=>(e==null?void 0:e[r])!==t[r]);!e||!s||(this._tabs=this._tabs.map((r,a)=>a===i?{...r,...t}:r),this._ensureSelectableTab())}_onTabChange(i){var a;const t=i.target,e=t.activeTabIndex,s=this._tabs.map((o,n)=>({tab:o,index:n})).filter(({tab:o})=>!o.hideTab),r=(a=s[e])==null?void 0:a.index;if(r!==void 0){if(this._tabs[r].disableTab){const o=s.findIndex(({index:n})=>n===this.selectedTabIndex);o>=0&&setTimeout(()=>{t.activeTabIndex=o},0);return}this.selectedTabIndex=r,this.dispatchEvent(new CustomEvent("tabbed-card-change",{detail:{index:this.selectedTabIndex},bubbles:!0,composed:!0}))}}render(){var e,s;if(!this.hass||!this._config||!this._helpers||!((e=this._tabs)!=null&&e.length))return b``;const i=this._tabs.map((r,a)=>({tab:r,index:a})).filter(({tab:r})=>!r.hideTab);if(i.length===0)return b``;const t=i.findIndex(({index:r})=>r===this.selectedTabIndex);return b`
      <md-tabs
        @change=${this._onTabChange}
        style=${zt(this._styles)}
        .activeTabIndex=${t>=0?t:0}
      >
        ${i.map(({tab:r})=>{var a,o,n;return b`
            <md-primary-tab
              style=${Ee(zt({...(r==null?void 0:r.styles)||{},...r.disableTab?{opacity:"0.5",cursor:"not-allowed","--md-sys-color-primary":"var(--disabled-text-color, rgba(var(--rgb-primary-text-color), 0.5))"}:{}}))}
              ?disabled=${!!r.disableTab}
              ?inline-icon=${!((a=r==null?void 0:r.attributes)!=null&&a.stacked)}
            >
              ${(o=r==null?void 0:r.attributes)!=null&&o.icon?b`<ha-icon
                    slot="icon"
                    icon="${(n=r==null?void 0:r.attributes)==null?void 0:n.icon}"
                  ></ha-icon>`:b``}
              <span>${(r==null?void 0:r.processedLabel)||u}</span>
            </md-primary-tab>
          `})}
      </md-tabs>
      <section>
        <article>
          ${(s=this._tabs.find((r,a)=>a==this.selectedTabIndex))==null?void 0:s.card}
        </article>
      </section>
    `}};R([f({attribute:!1})],A.prototype,"hass",2);R([f()],A.prototype,"selectedTabIndex",2);R([f()],A.prototype,"_helpers",2);R([E()],A.prototype,"_config",2);R([E()],A.prototype,"_tabs",2);R([f()],A.prototype,"_styles",2);A=R([x("tabbed-card-programmable")],A);window.customCards=window.customCards||[];window.customCards.push({type:"tabbed-card-programmable",name:"Tabbed Card Programmable",description:"A tabbed card of cards. Programmable."});
