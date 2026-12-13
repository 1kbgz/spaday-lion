import{a as A}from"./chunk-ABPV33IS.js";import{a as R,b as x}from"./chunk-47RFO7VT.js";import{f as W}from"./chunk-RA3L3DEB.js";import{a as E}from"./chunk-G7OXZUGX.js";import{b as k,d as S}from"./chunk-D2G323VL.js";function V(){if(!x.has("@lion/ui::overlays::0.x")){let t=new A;x.set("@lion/ui::overlays::0.x",t)}return x.get("@lion/ui::overlays::0.x")}var T=R(V);function m(t,e,i={}){function o(d){return"getAttribute"in d}function n(d){if(!o(d))return null;let a=d.getAttribute("slot"),c=null;if(a){let h=i[a];h&&(c=h.filter(p=>p?.element===d)[0]||null)}return c}let r=n(t);if(r)return r.deepContains;function s(d){if(!o(t))return;let a=t.getAttribute("slot");a&&(i[a]=i[a]||[],i[a].push({element:t,deepContains:d}))}let l=t.contains(e);if(l)return s(!0),!0;function _(d){return d.tagName==="SLOT"}function g(d){return _(d)?d.assignedElements():[]}function w(d){return d.nodeType===Node.DOCUMENT_FRAGMENT_NODE}function u(d){let a=!1;for(let c=0;c<d.length;c+=1){let h=d[c];if(h&&(o(h)||w(h))&&m(h,e,i)){a=!0;break}}return a}function b(d){for(let a=0;a<d.children.length;a+=1){let c=d.children[a],h=n(c);if(h){l=h.deepContains||l;break}let p=g(c),f=[c.shadowRoot,...p];if(u(f)){l=!0;break}c.children.length>0&&b(c)}}return t instanceof HTMLElement&&t.shadowRoot&&(l=m(t.shadowRoot,e,i),l)?(s(!0),!0):(b(t),s(l),l)}var M=k`
  .overlays {
    position: fixed;
    z-index: 200;
  }

  .overlays__overlay-container {
    display: flex;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  .overlays__overlay-container::backdrop {
    display: none;
  }

  .overlays__overlay-container--top-left {
    justify-content: flex-start;
    align-items: flex-start;
  }

  .overlays__overlay-container--top {
    justify-content: center;
    align-items: flex-start;
  }

  .overlays__overlay-container--top-right {
    justify-content: flex-end;
    align-items: flex-start;
  }

  .overlays__overlay-container--right {
    justify-content: flex-end;
    align-items: center;
  }

  .overlays__overlay-container--bottom-left {
    justify-content: flex-start;
    align-items: flex-end;
  }

  .overlays__overlay-container--bottom {
    justify-content: center;
    align-items: flex-end;
  }

  .overlays__overlay-container--bottom-right {
    justify-content: flex-end;
    align-items: flex-end;
  }

  .overlays__overlay-container--left {
    justify-content: flex-start;
    align-items: center;
  }

  .overlays__overlay-container--center {
    justify-content: center;
    align-items: center;
  }

  .overlays__overlay--bottom-sheet {
    width: 100%;
  }

  ::slotted(.overlays__overlay),
  .overlays__overlay {
    pointer-events: auto;
  }

  .overlays__backdrop {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
    background-color: #333333;
    display: none;
  }

  .overlays__backdrop--visible {
    display: block;
  }

  .overlays__backdrop--animation-in {
    animation: overlays-backdrop-fade-in 300ms;
    opacity: 0.3;
  }

  .overlays__backdrop--animation-out {
    animation: overlays-backdrop-fade-out 300ms;
    opacity: 0;
  }

  @keyframes overlays-backdrop-fade-in {
    from {
      opacity: 0;
    }
  }

  @keyframes overlays-backdrop-fade-out {
    from {
      opacity: 0.3;
    }
  }

  @media screen and (prefers-reduced-motion: reduce) {
    .overlays__backdrop--animation-in {
      animation: overlays-backdrop-fade-in 1ms;
    }

    .overlays__backdrop--animation-out {
      animation: overlays-backdrop-fade-out 1ms;
    }
  }

  dialog[data-overlay-outer-wrapper] {
    background-image: none;
    border-style: none;
    padding: 0px;
  }

  /** 
   * We don't want to use pseudo el ::backdrop.  
   * We have our own, that creates more flexibility wrt scrolling etc.
   */
  dialog[data-overlay-outer-wrapper]::backdrop {
    display: none;
  }
`;var v={supportsAdoptingStyleSheets:window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,adoptStyle:void 0,adoptStyles:void 0},L=new WeakMap;function $(t){return Array.from(t.cssRules).map(e=>e.cssText).join("")}function Z(t,e,{teardown:i=!1}={}){let o=t===document?document.body:t,n=e.cssText||$(e);if(i){let r=Array.from(o.querySelectorAll("style"));for(let s of r)if(s.textContent===n){s.remove();break}}else{let r=document.createElement("style"),s=window.litNonce;s!==void 0&&r.setAttribute("nonce",s),r.textContent=n,o.appendChild(r)}}function Y(t,e,{teardown:i=!1}={}){let o=!1;t&&!L.has(t)&&L.set(t,[]);let n=L.get(t)??[],r=n.find(s=>e===s);return r&&i?n.splice(n.indexOf(e),1):!r&&!i?n.push(e):(r&&!i||!r&&i)&&(o=!0),{haltFurtherExecution:o}}function G(t,e,{teardown:i=!1}={}){let{haltFurtherExecution:o}=Y(t,e,{teardown:i});if(o)return;if(!v.supportsAdoptingStyleSheets||W.isIOS){Z(t,e,{teardown:i});return}let n=e instanceof CSSStyleSheet?e:e.styleSheet;if(!n)throw new Error("Please provide a CSSResultOrNative style");i?t.adoptedStyleSheets.includes(n)&&(t.adoptedStyleSheets=t.adoptedStyleSheets.filter(r=>r!==n)):t.adoptedStyleSheets=[...t.adoptedStyleSheets||[],n]}function J(t,e,{teardown:i=!1}={}){for(let o of e)v.adoptStyle(t,o,{teardown:i})}v.adoptStyle=G;v.adoptStyles=J;var K=({visibility:t,display:e})=>t!=="hidden"&&e!=="none",Q=({display:t})=>t==="contents";function z(t){if(!t||!t.isConnected||!K(t.style))return!1;let e=window.getComputedStyle(t);return K(e)?Q(e)?!0:!!(t.offsetWidth||t.offsetHeight||t.getClientRects().length):!1}function X(t,e){let i=Math.max(t.tabIndex,0),o=Math.max(e.tabIndex,0);return i===0||o===0?o>i:i>o}function ee(t,e){let i=[];for(;t.length>0&&e.length>0;)X(t[0],e[0])?i.push(e.shift()):i.push(t.shift());return[...i,...t,...e]}function O(t){let e=t.length;if(e<2)return t;let i=Math.ceil(e/2),o=O(t.slice(0,i)),n=O(t.slice(i));return ee(o,n)}var te="matches"in Element.prototype?"matches":"msMatchesSelector";function H(t,e){return t[te](e)}function oe(t){return H(t,"input, select, textarea, button, object")?H(t,":not([disabled])"):H(t,"a[href], area[href], iframe, [tabindex], [contentEditable]")}function ie(t){return oe(t)?Number(t.getAttribute("tabindex")||0):-1}function ne(t){if(t.localName==="slot")return t.assignedNodes({flatten:!0});let{children:e}=t.shadowRoot||t;return e||[]}function re(t){return t.nodeType!==Node.ELEMENT_NODE?!1:t.localName==="slot"?!0:z(t)}function j(t,e){if(!re(t))return!1;let i=t,o=ie(i),n=o>0;o>=0&&e.push(i);let r=ne(i);for(let s=0;s<r.length;s+=1)n=j(r[s],e)||n;return n}function I(t){let e=[];return j(t,e)?O(e):e}function B(t,e){if(typeof t!="object"||typeof e!="object"||t===null||e===null)return typeof t=="function"&&typeof e=="function"?t.toString()===e.toString():t===e;if(t instanceof Node&&e instanceof Node)return t===e;let i=Object.keys(t),o=Object.keys(e);return i.length!==o.length?!1:i.every(n=>Object.prototype.hasOwnProperty.call(e,n)&&B(t[n],e[n]))}function se({wrappingDialogNodeL1:t,contentWrapperNodeL2:e,contentNodeL3:i}){let o=!!e.parentNode,n=!!i.parentNode;if(!o&&!n)throw new Error("[OverlayController] Could not find a render target, makes sure contentNode has a parent element (or contentWrapperNode is connected)");let r,s=document.createComment("overlay-insertion-marker"),l=i.assignedSlot||i;return o?(r=e.parentElement||e.getRootNode(),r.insertBefore(s,e),t.appendChild(e)):(r=l.parentElement||l.getRootNode(),r.insertBefore(s,l),t.appendChild(e),e.appendChild(l)),r.insertBefore(t,s),function(){o?r?.insertBefore(e,s):(r?.insertBefore(l,s),r.contains(e)&&e.remove()),r?.removeChild(s),r.contains(t)&&r?.removeChild(t)}}async function ae(){return import("./popper-QQAR7GJ5.js")}var q=new WeakMap;function U(t,e){return t&&t!==document&&t!==window&&t.closest(e)||U(t.getRootNode().host,e)}var N=class t extends EventTarget{static popperModule=void 0;#e=!1;__sharedConfig;__activeElementRightBeforeHide;_defaultConfig;_contentId;__originalAttrs;__hasActiveBackdrop;__escKeyHandlerCalled;__prevConfig=void 0;__elementToFocusAfterHide=void 0;constructor(e={},i=T){super(),this.manager=i,this.__sharedConfig=e,this.__activeElementRightBeforeHide=null,this.config={},this._defaultConfig={placementMode:void 0,contentNode:e.contentNode,contentWrapperNode:e.contentWrapperNode,invokerNode:e.invokerNode,backdropNode:e.backdropNode,referenceNode:void 0,elementToFocusAfterHide:e.invokerNode,inheritsReferenceWidth:"none",hasBackdrop:!1,isBlocking:!1,preventsScroll:!1,trapsKeyboardFocus:!1,hidesOnEsc:!1,hidesOnOutsideEsc:!1,hidesOnOutsideClick:!1,isTooltip:!1,isAlertDialog:!1,invokerRelation:"description",visibilityTriggerFunction:void 0,handlesAccessibility:!1,popperConfig:{placement:"top",strategy:"fixed",modifiers:[{name:"preventOverflow",enabled:!0,options:{boundariesElement:"viewport",padding:8}},{name:"flip",options:{boundariesElement:"viewport",padding:16}},{name:"offset",enabled:!0,options:{offset:[0,8]}},{name:"arrow",enabled:!1}]},viewportConfig:{placement:"center"},zIndex:9999,isActivated:!0,elementToFocusOnShow:!1,hideVisually:!1,requireConnectedNodes:!0,syncChildrenCloseState:!1},this._contentId=`overlay-content--${Math.random().toString(36).slice(2,10)}`,this.__originalAttrs=new Map,this.__escKeyHandler=this.__escKeyHandler.bind(this),this.updateConfig({}),this.__hasActiveBackdrop=!0,this.__cancelHandler=this.__cancelHandler.bind(this),this.__escKeyHandlerCalled=!1}__hasSetup=!1;get invoker(){return this.invokerNode}get content(){return this.__wrappingDialogNode||this.contentNode}get placementMode(){return this.config?.placementMode}get invokerNode(){return this.config?.invokerNode}get referenceNode(){return this.config?.referenceNode}get contentNode(){return this.config?.contentNode}get contentWrapperNode(){return this.__contentWrapperNode||this.config?.contentWrapperNode}get backdropNode(){return this.__backdropNode||this.config?.backdropNode}get elementToFocusAfterHide(){return this.__elementToFocusAfterHide||this.config?.elementToFocusAfterHide}get hasBackdrop(){return!!this.backdropNode||this.config?.hasBackdrop}get isBlocking(){return this.config?.isBlocking}get preventsScroll(){return this.config?.preventsScroll}get trapsKeyboardFocus(){return this.config?.trapsKeyboardFocus}get hidesOnEsc(){return this.config?.hidesOnEsc}get hidesOnOutsideClick(){return this.config?.hidesOnOutsideClick}get hidesOnOutsideEsc(){return this.config?.hidesOnOutsideEsc}get inheritsReferenceWidth(){return this.config?.inheritsReferenceWidth}get handlesAccessibility(){return this.config?.handlesAccessibility}get isTooltip(){return this.config?.isTooltip}get isAlertDialog(){return this.config?.isAlertDialog}get invokerRelation(){return this.config?.invokerRelation}get popperConfig(){return this.config?.popperConfig}get viewportConfig(){return this.config?.viewportConfig}get visibilityTriggerFunction(){return this.config?.visibilityTriggerFunction}get _referenceNode(){return this.referenceNode||this.invokerNode}set elevation(e){this.__wrappingDialogNode.style.zIndex=`${this.config.zIndex+e}`}get elevation(){return Number(this.contentWrapperNode?.style.zIndex)}updateConfig(e){let i=this.config,o={...this._defaultConfig,...this.__sharedConfig,...e,popperConfig:{...this._defaultConfig.popperConfig||{},...this.__sharedConfig.popperConfig||{},...e.popperConfig||{},modifiers:[...this._defaultConfig.popperConfig?.modifiers||[],...this.__sharedConfig.popperConfig?.modifiers||[],...e.popperConfig?.modifiers||[]]}};(!this.__hasSetup||!B(i,o))&&(this.teardown(),this.config=o,this.__validateConfiguration(this.config),this._init(),this.#t()||this.manager.add(this))}#t(){return!!this.manager.list.find(e=>this===e)}__validateConfiguration(e){if(!e.placementMode)throw new Error('[OverlayController] You need to provide a .placementMode ("global"|"local")');if(!["global","local","custom"].includes(e.placementMode))throw new Error(`[OverlayController] "${e.placementMode}" is not a valid .placementMode, use ("global"|"local")`);if(!e.contentNode)throw new Error("[OverlayController] You need to provide a .contentNode");if(e.isTooltip&&!e.handlesAccessibility)throw new Error("[OverlayController] .isTooltip only takes effect when .handlesAccessibility is enabled")}_init(){this.config.isActivated&&(this.__initContentDomStructure(),this.__initVisibility(),this.contentWrapperNode!==this.contentNode&&(this.contentWrapperNode.removeAttribute("style"),this.contentWrapperNode.removeAttribute("class")),this.placementMode==="local"&&(t.popperModule||(t.popperModule=ae())),this.__handleOverlayStyles({phase:"init"}),this._handleFeatures({phase:"init"}),this.__elementToFocusAfterHide=void 0,this.contentNode.dataset.content="",this.contentNode.addEventListener("click",this.#i),this.__hasSetup=!0)}#i=e=>{e.target.hasAttribute("data-close")&&U(e.target,"[data-content]")===this.contentNode&&this.hide()};__handleOverlayStyles({phase:e}){let i=this.contentWrapperNode?.getRootNode();e==="init"?v.adoptStyle(i,M):e==="teardown"&&v.adoptStyle(i,M,{teardown:!0})}__initContentDomStructure(){if(this.placementMode!=="custom"){let e=document.createElement("dialog");e.setAttribute("role","none"),e.setAttribute("data-overlay-outer-wrapper",""),e.style.cssText=`display:none; z-index: ${this.config.zIndex}; padding: 0;`,this.config.placementMode==="custom"&&(e.style.cssText+="position: static;"),this.__wrappingDialogNode=e,this.config?.contentWrapperNode||(this.__contentWrapperNode=document.createElement("div")),this.contentWrapperNode.setAttribute("data-id","content-wrapper"),this.contentWrapperNode.style.transform="translateZ(0px)",this.__rearrangeNodesCleanup=se({wrappingDialogNodeL1:e,contentWrapperNodeL2:this.contentWrapperNode,contentNodeL3:this.contentNode}),e.open=!0,this.isTooltip&&e.setAttribute("tabindex","-1"),this.contentWrapperNode.style.zIndex="1",getComputedStyle(this.contentNode).position==="absolute"&&(this.contentNode.style.position="static"),HTMLDialogElement&&"closedBy"in HTMLDialogElement.prototype?e.closedBy="none":(e.addEventListener("keydown",o=>{o.key==="Escape"&&o.preventDefault()}),e.addEventListener("keyup",o=>{o.key==="Escape"&&o.preventDefault()}),e.addEventListener("cancel",o=>{o.stopPropagation()}),e.addEventListener("close",o=>{o.stopPropagation()}))}else this.__contentWrapperNode=this.contentNode,this.__wrappingDialogNode=this.contentNode}__initVisibility(){this.__wrappingDialogNode.style.display="none"}__teardownVisibility(){this.__wrappingDialogNode.style.display=""}_handleZIndex({phase:e}){if(this.placementMode==="local"&&e==="setup"){let i=Number(getComputedStyle(this.contentNode).zIndex);(i<1||Number.isNaN(i))&&(this.contentNode.style.zIndex="1")}}__setupTeardownAccessibility({phase:e}){if(e==="init"){this.__storeOriginalAttrs(this.contentNode,["role","id"]);let i=this.trapsKeyboardFocus;if(this.invokerNode){let o=["aria-labelledby","aria-describedby"];i||o.push("aria-expanded"),this.__storeOriginalAttrs(this.invokerNode,o)}this.contentNode.id||this.contentNode.setAttribute("id",this._contentId),this.isTooltip?(this.invokerNode&&this.invokerNode.setAttribute(this.invokerRelation==="label"?"aria-labelledby":"aria-describedby",this._contentId),this.contentNode.setAttribute("role","tooltip")):(this.invokerNode&&!i&&this.invokerNode.setAttribute("aria-expanded",`${this.isShown}`),this.isAlertDialog?this.contentNode.setAttribute("role","alertdialog"):this.contentNode.getAttribute("role")||this.contentNode.setAttribute("role","dialog"))}else e==="teardown"&&this.__restoreOriginalAttrs()}__storeOriginalAttrs(e,i){let o={};i.forEach(n=>{o[n]=e.getAttribute(n)}),this.__originalAttrs.set(e,o)}__restoreOriginalAttrs(){for(let[e,i]of this.__originalAttrs)Object.entries(i).forEach(([o,n])=>{n!==null?e.setAttribute(o,n):e.removeAttribute(o)});this.__originalAttrs.clear()}get isShown(){return!!(this.__wrappingDialogNode&&this.__wrappingDialogNode.style.display!=="none")}async show(e=this.elementToFocusAfterHide){if(this._showComplete&&await this._showComplete,this._showComplete=new Promise(o=>{this._showResolve=o}),this.__wrappingDialogNode||this._init(),this.manager&&this.manager.show(this),this.isShown){this._showResolve();return}let i=new CustomEvent("before-show",{cancelable:!0});this.dispatchEvent(i),i.defaultPrevented||("HTMLDialogElement"in window&&this.__wrappingDialogNode instanceof HTMLDialogElement&&(this.__wrappingDialogNode.open=!0),this.__wrappingDialogNode.style.display="",this._keepBodySize({phase:"before-show"}),await this._handleFeatures({phase:"show"}),this._keepBodySize({phase:"show"}),await this._handlePosition({phase:"show"}),this.__elementToFocusAfterHide=e,this.dispatchEvent(new Event("show")),await this._transitionShow({backdropNode:this.backdropNode,contentNode:this.contentNode})),this.contentNode.setAttribute("data-open",""),this.config.elementToFocusOnShow&&this.contentNode.focus({preventScroll:!0}),this._showResolve()}async _handlePosition({phase:e}){if(this.placementMode==="global"){let i=`overlays__overlay-container--${this.viewportConfig.placement}`;e==="show"?(this.contentWrapperNode.classList.add("overlays__overlay-container"),this.contentWrapperNode.classList.add(i),this.contentNode.classList.add("overlays__overlay")):e==="hide"&&(this.contentWrapperNode.classList.remove("overlays__overlay-container"),this.contentWrapperNode.classList.remove(i),this.contentNode.classList.remove("overlays__overlay"))}else this.placementMode==="local"&&e==="show"&&(await this.__createPopperInstance(),this._popper.forceUpdate())}_keepBodySize({phase:e}){this.preventsScroll&&this.manager.requestToKeepBodySize({phase:e})}async hide(){if(!this.config.isActivated)return;if(this._hideComplete=new Promise(i=>{this._hideResolve=i}),this.__activeElementRightBeforeHide=this.contentNode.getRootNode().activeElement,this.manager&&this.#t()&&this.manager.hide(this),!this.isShown){this._hideResolve();return}let e=new CustomEvent("before-hide",{cancelable:!0});this.dispatchEvent(e),e.defaultPrevented||(await this._transitionHide({backdropNode:this.backdropNode,contentNode:this.contentNode}),"HTMLDialogElement"in window&&this.__wrappingDialogNode instanceof HTMLDialogElement&&this.__wrappingDialogNode.close(),this.__wrappingDialogNode.style.display="none",this._handleFeatures({phase:"hide"}),this._keepBodySize({phase:"hide"}),this.dispatchEvent(new Event("hide")),this._restoreFocus()),this._hideResolve(),this.contentNode.removeAttribute("data-open")}async transitionHide(e){}async _transitionHide({backdropNode:e,contentNode:i}){await this.transitionHide({backdropNode:e,contentNode:i}),this._handlePosition({phase:"hide"}),e&&e.classList.remove("overlays__backdrop--animation-in")}async transitionShow(e){}async _transitionShow(e){await this.transitionShow({backdropNode:this.backdropNode,contentNode:this.contentNode}),e.backdropNode&&e.backdropNode.classList.add("overlays__backdrop--animation-in")}_restoreFocus(){this.__activeElementRightBeforeHide instanceof HTMLElement&&this.contentNode.contains(this.__activeElementRightBeforeHide)&&(this.elementToFocusAfterHide instanceof HTMLElement?(this.elementToFocusAfterHide.focus(),this.elementToFocusAfterHide.scrollIntoView({block:"nearest"})):this.__activeElementRightBeforeHide.blur())}async toggle(){return this.isShown?this.hide():this.show()}_handleFeatures({phase:e}){this._handleZIndex({phase:e}),this.preventsScroll&&this._handlePreventsScroll({phase:e}),this.isBlocking&&this._handleBlocking({phase:e}),this.hasBackdrop&&this._handleBackdrop({phase:e}),this.trapsKeyboardFocus&&this._handleTrapsKeyboardFocus({phase:e}),this.hidesOnEsc&&this._handleHidesOnEsc({phase:e}),this.hidesOnOutsideEsc&&this._handleHidesOnOutsideEsc({phase:e}),this.hidesOnOutsideClick&&this._handleHidesOnOutsideClick({phase:e}),this.handlesAccessibility&&this._handleAccessibility({phase:e}),this.inheritsReferenceWidth&&this._handleInheritsReferenceWidth(),this.visibilityTriggerFunction&&this._handleVisibilityTriggers({phase:e}),this.config.syncChildrenCloseState&&this._handleSyncChildrenCloseState({phase:e}),this.config.elementToFocusOnShow&&this._handleElementToFocusOnShow({phase:e})}_handleElementToFocusOnShow({phase:e}){e==="init"?this.contentNode?.setAttribute("tabindex","-1"):e==="teardown"&&this.contentNode?.removeAttribute("tabindex")}_handleSyncChildrenCloseState({phase:e}){if(e!=="hide")return;this.manager.shownList.filter(o=>o!==this&&m(this.contentNode,o.contentNode)).forEach(o=>o.hide())}_handleVisibilityTriggers({phase:e}){typeof this.visibilityTriggerFunction=="function"&&(e==="init"&&(this.__visibilityTriggerHandler=this.visibilityTriggerFunction({controller:this})),this.__visibilityTriggerHandler[e]?.())}_handlePreventsScroll({phase:e}){switch(e){case"show":this.manager.requestToPreventScroll();break;case"hide":this.manager.requestToEnableScroll();break;case"teardown":this.manager.requestToEnableScroll(this);break}}_handleBlocking({phase:e}){switch(e){case"show":this.manager.requestToShowOnly(this);break;case"hide":this.manager.retractRequestToShowOnly(this);break}}get hasActiveBackdrop(){return this.__hasActiveBackdrop}_handleBackdrop({phase:e}){switch(e){case"init":{this.__backdropInitialized||(this.config?.backdropNode||(this.__backdropNode=document.createElement("div"),this.__backdropNode.classList.add("overlays__backdrop")),this.__wrappingDialogNode.prepend(this.backdropNode),this.__backdropInitialized=!0);break}case"show":this.config.hasBackdrop&&this.backdropNode.classList.add("overlays__backdrop--visible"),this.__hasActiveBackdrop=!0;break;case"hide":case"teardown":this.backdropNode.classList.remove("overlays__backdrop--visible"),this.__hasActiveBackdrop=!1;break}}#n=e=>{e.key==="Shift"&&(this.#e=!0)};#r=e=>{e.key==="Shift"&&(this.#e=!1)};#d=()=>{window.addEventListener("keydown",this.#n),window.addEventListener("keyup",this.#r)};#l=()=>{window.removeEventListener("keydown",this.#n),window.removeEventListener("keyup",this.#r)};#s=()=>I(this.contentNode).find(i=>i.hasAttribute("autofocus"))||this.contentNode;#h=()=>{this.__wrappingDialogNode?.addEventListener("focus",()=>{this.#e||this.#s().focus()})};_handleTrapsKeyboardFocus({phase:e}){e==="init"&&(this.contentNode.style.outline="none",this.contentNode.tabIndex=-1,this.contentNode.shadowRoot&&console.warn("[overlays]: For best accessibility (compatibility with Safari + VoiceOver), provide a contentNode that is not a host for a shadow root")),e==="show"&&(this.#d(),this.#h(),this.__wrappingDialogNode?.close(),this.__wrappingDialogNode?.showModal(),this.#s().focus()),e==="hide"&&this.#l()}__cancelHandler(e){e.preventDefault()}__escKeyHandler(e){e.key!=="Escape"||q.has(e)||!this.isShown&&this.__escKeyHandlerCalled||this.#a(e)&&(this.__escKeyHandlerCalled=!0,this.hide(),q.set(e,this))}#a=e=>e.composedPath().includes(this.__wrappingDialogNode)||this.invokerNode&&e.composedPath().includes(this.invokerNode)||m(this.contentNode,e.target);#o=e=>{e.key==="Escape"&&(this.#a(e)||this.hide())};_handleHidesOnEsc({phase:e}){e==="init"&&(this.contentNode.removeEventListener("keyup",this.__escKeyHandler),this.contentNode.addEventListener("keyup",this.__escKeyHandler),this.invokerNode&&this.invokerNode.addEventListener("keyup",this.__escKeyHandler)),e==="show"&&(this.__escKeyHandlerCalled=!1),e==="teardown"&&(this.contentNode.removeEventListener("keyup",this.__escKeyHandler),this.invokerNode&&this.invokerNode.removeEventListener("keyup",this.__escKeyHandler))}_handleHidesOnOutsideEsc({phase:e}){e==="init"?(document.removeEventListener("keyup",this.#o),document.addEventListener("keyup",this.#o)):e==="teardown"&&document.removeEventListener("keyup",this.#o)}_handleInheritsReferenceWidth(){if(!this._referenceNode||this.placementMode==="global")return;let e=`${this._referenceNode.getBoundingClientRect().width}px`;switch(this.inheritsReferenceWidth){case"max":this.contentWrapperNode.style.maxWidth=e;break;case"full":this.contentWrapperNode.style.width=e;break;case"min":this.contentWrapperNode.style.minWidth=e,this.contentWrapperNode.style.width="auto";break}}_handleHidesOnOutsideClick({phase:e}){let i=e==="show"?"addEventListener":"removeEventListener";if(e==="show"){let o=!1,n=!1;this.__onInsideMouseDown=()=>{o=!0},this.__onInsideMouseUp=()=>{n=!0},this.__onDocumentMouseUp=()=>{setTimeout(()=>{!o&&!n&&this.hide(),o=!1,n=!1})},this.__onWindowBlur=()=>{setTimeout(()=>{this.hide()})}}this.contentWrapperNode[i]("mousedown",this.__onInsideMouseDown,!0),this.contentWrapperNode[i]("mouseup",this.__onInsideMouseUp,!0),this.invokerNode&&(this.invokerNode[i]("mousedown",this.__onInsideMouseDown,!0),this.invokerNode[i]("mouseup",this.__onInsideMouseUp,!0)),document.documentElement[i]("mouseup",this.__onDocumentMouseUp,!0),window[i]("blur",this.__onWindowBlur)}_handleAccessibility({phase:e}){(e==="init"||e==="teardown")&&this.__setupTeardownAccessibility({phase:e});let i=this.trapsKeyboardFocus;this.invokerNode&&!this.isTooltip&&!i&&this.invokerNode.setAttribute("aria-expanded",`${e==="show"}`)}teardown(){this.__hasSetup&&(this.__handleOverlayStyles({phase:"teardown"}),this.isShown&&this._keepBodySize({phase:"teardown"}),this._handleFeatures({phase:"teardown"}),this.#t()&&this.manager.remove(this),this.contentNode?.removeEventListener("click",this.#i),this.__rearrangeNodesCleanup?.(),this.__rearrangeNodesCleanup=void 0,this.__teardownVisibility(),this.contentWrapperNode!==this.contentNode&&(this.contentWrapperNode?.removeAttribute("style"),this.contentWrapperNode?.removeAttribute("class"),this.__contentWrapperNode=void 0,this.__wrappingDialogNode=void 0),this.__hasSetup=!1)}async __createPopperInstance(){if(this._popper&&(this._popper.destroy(),this._popper=void 0),t.popperModule!==void 0){let{createPopper:e}=await t.popperModule;this._popper=e(this._referenceNode,this.contentWrapperNode,{...this.config?.popperConfig})}}_hasDisabledInvoker(){return this.invokerNode?this.invokerNode.disabled||this.invokerNode.getAttribute("aria-disabled")==="true":!1}};var de=[];var le=t=>{class e extends t{static get properties(){return{opened:{type:Boolean,reflect:!0}}}#e=!1;constructor(){super(),this.opened=!1,this.config={},this.toggle=this.toggle.bind(this),this.open=this.open.bind(this),this.close=this.close.bind(this)}get config(){return this.__config}set config(o){this._overlayCtrl&&this._overlayCtrl.updateConfig(o),this.__config=o,this._overlayCtrl&&this.__syncToOverlayController()}requestUpdate(o,n,r){super.requestUpdate(o,n,r),o==="opened"&&this.opened!==n&&this.dispatchEvent(new CustomEvent("opened-changed",{detail:{opened:this.opened}}))}_defineOverlay({contentNode:o,invokerNode:n,referenceNode:r,backdropNode:s,contentWrapperNode:l}){let _=this._defineOverlayConfig()||{};return new N({contentNode:o,invokerNode:n,referenceNode:r,backdropNode:s,contentWrapperNode:l,..._,...this.config,popperConfig:{..._.popperConfig||{},...this.config?.popperConfig||{},modifiers:[..._.popperConfig?.modifiers||[],...this.config?.popperConfig?.modifiers||[]]}})}_defineOverlayConfig(){return{placementMode:"local"}}updated(o){super.updated(o),o.has("opened")&&this._overlayCtrl&&!this.__blockSyncToOverlayCtrl&&this.__syncToOverlayController()}_setupOpenCloseListeners(){this.__closeEventInContentNodeHandler=o=>{o.stopPropagation(),this._overlayCtrl.hide()},this._overlayContentNode&&this._overlayContentNode.addEventListener("close-overlay",this.__closeEventInContentNodeHandler)}_teardownOpenCloseListeners(){this._overlayContentNode&&this._overlayContentNode.removeEventListener("close-overlay",this.__closeEventInContentNodeHandler)}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this.isConnected&&(this.#e||(this._setupOverlayCtrl(),this.#e=!0))})}async disconnectedCallback(){super.disconnectedCallback(),await this._isPermanentlyDisconnected()&&(this._teardownOverlayCtrl(),this.#e=!1)}static enabledWarnings=super.enabledWarnings?.filter(o=>o!=="change-in-update")||[];get _overlayReferenceNode(){}get _overlayBackdropNode(){return this.__cachedOverlayBackdropNode||(this.__cachedOverlayBackdropNode=Array.from(this.children).find(o=>o.slot==="backdrop")),this.__cachedOverlayBackdropNode}get _overlayContentNode(){return this._cachedOverlayContentNode||(this._cachedOverlayContentNode=Array.from(this.children).find(o=>o.slot==="content")||this.config.contentNode),this._cachedOverlayContentNode}get _overlayContentWrapperNode(){return this.shadowRoot?.querySelector("#overlay-content-node-wrapper")}static _getFocusableInvokerEl(o){if(!o)return null;let n="[tabindex], button, a[href], [role=button]";return o.matches(n)?o:o.querySelector(n)||o}get _overlayInvokerNode(){return this.__invokerNode||(this.__invokerNode=this._getInvokerNode()),this.__invokerNode}_getInvokerNode(){let o=this.constructor,n=Array.from(this.children).find(s=>s.slot==="invoker");if(n)return o._getFocusableInvokerEl(n);if(this.id){let l=this.getRootNode().querySelector?.(`[data-invoker][for="${this.id}"]`);if(l)return o._getFocusableInvokerEl(l)}let{previousElementSibling:r}=this;return r&&r.hasAttribute("data-invoker")?o._getFocusableInvokerEl(r):null}_setupOverlayCtrl(){if(this.#e)return;let o=this._overlayInvokerNode,n={contentNode:this._overlayContentNode,contentWrapperNode:this._overlayContentWrapperNode,invokerNode:o&&o instanceof HTMLElement?o:void 0,referenceNode:this._overlayReferenceNode,backdropNode:this._overlayBackdropNode};this._overlayCtrl?this._overlayCtrl.updateConfig(n):this._overlayCtrl=this._defineOverlay(n),this.__syncToOverlayController(),this.__setupSyncFromOverlayController(),this._setupOpenCloseListeners()}_teardownOverlayCtrl(){this.#e=!1,this._overlayCtrl&&(this._teardownOpenCloseListeners(),this.__teardownSyncFromOverlayController(),this._overlayCtrl.teardown())}async _setOpenedWithoutPropertyEffects(o){this.__blockSyncToOverlayCtrl=!0,this.opened=o,await this.updateComplete,this.__blockSyncToOverlayCtrl=!1}__setupSyncFromOverlayController(){this.__onOverlayCtrlShow=()=>{this.opened=!0},this.__onOverlayCtrlHide=()=>{this.opened=!1},this.__onBeforeShow=o=>{let n=new CustomEvent("before-opened",{cancelable:!0});this.dispatchEvent(n),n.defaultPrevented&&(this._setOpenedWithoutPropertyEffects(this._overlayCtrl.isShown),o.preventDefault())},this.__onBeforeHide=o=>{let n=new CustomEvent("before-closed",{cancelable:!0});this.dispatchEvent(n),n.defaultPrevented&&(this._setOpenedWithoutPropertyEffects(this._overlayCtrl.isShown),o.preventDefault())},this._overlayCtrl.addEventListener("show",this.__onOverlayCtrlShow),this._overlayCtrl.addEventListener("hide",this.__onOverlayCtrlHide),this._overlayCtrl.addEventListener("before-show",this.__onBeforeShow),this._overlayCtrl.addEventListener("before-hide",this.__onBeforeHide)}__teardownSyncFromOverlayController(){this._overlayCtrl.removeEventListener("show",this.__onOverlayCtrlShow),this._overlayCtrl.removeEventListener("hide",this.__onOverlayCtrlHide),this._overlayCtrl.removeEventListener("before-show",this.__onBeforeShow),this._overlayCtrl.removeEventListener("before-hide",this.__onBeforeHide)}__syncToOverlayController(){this.opened?this._overlayCtrl.show():this._overlayCtrl.hide()}async toggle(){await this._overlayCtrl.toggle()}async open(){await this._overlayCtrl.show()}async close(){await this._overlayCtrl.hide()}repositionOverlay(){let o=this._overlayCtrl;o.placementMode==="local"&&o._popper&&o._popper.update()}async _isPermanentlyDisconnected(){return await this.updateComplete,!this.isConnected}}for(let i of de)i(e);return e},F=E(le);var he=t=>class extends F(t){static get properties(){return{hasArrow:{type:Boolean,reflect:!0,attribute:"has-arrow"}}}static get styles(){return[...super.styles||[],k`
          :host {
            --tooltip-arrow-width: 12px;
            --tooltip-arrow-height: 8px;
          }

          .arrow svg {
            display: block;
          }

          .arrow {
            position: absolute;
            width: var(--tooltip-arrow-width);
            height: var(--tooltip-arrow-height);
          }

          .arrow__graphic {
            display: block;
          }

          [data-popper-placement^='top'] .arrow {
            bottom: calc(-1 * var(--tooltip-arrow-height));
          }

          [data-popper-placement^='bottom'] .arrow {
            top: calc(-1 * var(--tooltip-arrow-height));
          }

          [data-popper-placement^='bottom'] .arrow__graphic {
            transform: rotate(180deg);
          }

          [data-popper-placement^='left'] .arrow {
            right: calc(
              -1 *
                (
                  var(--tooltip-arrow-height) +
                    (var(--tooltip-arrow-width) - var(--tooltip-arrow-height)) / 2
                )
            );
          }

          [data-popper-placement^='left'] .arrow__graphic {
            transform: rotate(270deg);
          }

          [data-popper-placement^='right'] .arrow {
            left: calc(
              -1 *
                (
                  var(--tooltip-arrow-height) +
                    (var(--tooltip-arrow-width) - var(--tooltip-arrow-height)) / 2
                )
            );
          }

          [data-popper-placement^='right'] .arrow__graphic {
            transform: rotate(90deg);
          }

          :host(:not([has-arrow])) .arrow {
            display: none;
          }
        `]}constructor(){super(),this.hasArrow=!0,this.__setupRepositionCompletePromise()}render(){return S`
        <slot name="invoker"></slot>
        <div id="overlay-content-node-wrapper">
          <slot name="content"></slot>
          ${this._arrowNodeTemplate()}
        </div>
      `}_arrowNodeTemplate(){return S`
        <div class="arrow" aria-hidden="true" data-popper-arrow>${this._arrowTemplate()}</div>
      `}_arrowTemplate(){return S`
        <svg viewBox="0 0 12 8" class="arrow__graphic">
          <path d="M 0,0 h 12 L 6,8 z"></path>
        </svg>
      `}_defineOverlayConfig(){let i=super._defineOverlayConfig()||{};return this.hasArrow?{...i,popperConfig:{...this._getPopperArrowConfig(i.popperConfig)}}:i}_getPopperArrowConfig(i){return{...i||{},placement:"top",modifiers:[{name:"arrow",enabled:!0,options:{padding:8}},{name:"offset",enabled:!0,options:{offset:[0,8]}},...i&&i.modifiers||[]],onFirstUpdate:n=>{this.__syncFromPopperState(n)},afterWrite:n=>{this.__syncFromPopperState(n)}}}__setupRepositionCompletePromise(){this.repositionComplete=new Promise(i=>{this.__repositionCompleteResolver=i})}get _arrowNode(){return this.shadowRoot.querySelector("[data-popper-arrow]")}__syncFromPopperState(i){i&&this._arrowNode&&i.placement!==this._arrowNode.placement&&(this.__repositionCompleteResolver(i.placement),this.__setupRepositionCompletePromise())}},ce=E(he);function y(){return{visibilityTriggerFunction:({controller:t})=>{function e(){t._hasDisabledInvoker()||t.toggle()}return{init:()=>{t.invokerNode?.addEventListener("click",e)},teardown:()=>{t.invokerNode?.removeEventListener("click",e)}}}}}var pe=()=>({hasBackdrop:!0,preventsScroll:!0,trapsKeyboardFocus:!0,hidesOnEsc:!0,placementMode:"global",viewportConfig:{placement:"bottom"},handlesAccessibility:!0,...y()});var fe=()=>({placementMode:"global",viewportConfig:{placement:"center"},hasBackdrop:!0,preventsScroll:!0,trapsKeyboardFocus:!0,hidesOnEsc:!0,handlesAccessibility:!0,...y()});var P=({horizontalFallback:t=!0,placement:e="auto"}={})=>({placementMode:"local",inheritsReferenceWidth:"min",hidesOnOutsideClick:!0,hidesOnEsc:!0,popperConfig:{placement:e,modifiers:[{name:"offset",enabled:!1},{name:"flip",options:{fallbackPlacements:t?["bottom","top","right","left"]:["bottom","top"]}}]},handlesAccessibility:!0,...y()});var ue=()=>P({horizontalFallback:!1,placement:"bottom-start"});function _e(t){return t&&(t.hasAttribute("disabled")||t.getAttribute("aria-disabled")==="true")}function D({isHoverSupported:t=window.matchMedia("(hover: hover)").matches,longpressDuration:e=500,delayOut:i=300,delayIn:o=0}={}){return{visibilityTriggerFunction:({controller:n})=>{let r=!1,s=!1,l,_,g=!1,w=!1,u=null;function b(){r=!1,s=!1,g=!1,u&&(n.invokerNode?.removeEventListener("click",u,{capture:!0}),u=null)}function d({shouldOpen:p,openTimeout:f=0,closeTimeout:C=0}){clearTimeout(l),p&&!_e(n.invokerNode)?l=setTimeout(()=>n.show(),f):l=setTimeout(()=>n.hide(),C)}function a(p){let{type:f}=p;if(r=f==="focusout"?!1:r||f==="focusin",s=f==="mouseleave"?!1:s||f==="mouseenter",!t&&f==="focusin"){if(w){w=!1;return}if(!n.invokerNode?.matches(":focus-visible"))return}d({shouldOpen:r||s,openTimeout:o,closeTimeout:i})}function c(p){p.preventDefault()}function h(p){if(clearTimeout(_),p.pointerType!=="touch")return;let{type:f}=p;f==="pointerdown"?(g=!1,w=!0,_=setTimeout(()=>{g=!0,u=C=>C.stopImmediatePropagation(),n.invokerNode?.addEventListener("click",u,{once:!0,capture:!0}),d({shouldOpen:!0})},e)):d({shouldOpen:!1,closeTimeout:g?e:0})}return{init:()=>{n.addEventListener("hide",b),n.invokerNode?.addEventListener("focusin",a),n.invokerNode?.addEventListener("focusout",a),t?(n.contentNode?.addEventListener("mouseenter",a),n.contentNode?.addEventListener("mouseleave",a),n.invokerNode?.addEventListener("mouseenter",a),n.invokerNode?.addEventListener("mouseleave",a)):(n.invokerNode?.style.setProperty("-webkit-touch-callout","none"),n.invokerNode?.style.setProperty("user-select","none"),n.invokerNode?.style.setProperty("-webkit-user-select","none"),n.invokerNode?.addEventListener("contextmenu",c),n.invokerNode?.addEventListener("pointerdown",h),n.invokerNode?.addEventListener("pointerup",h),n.invokerNode?.addEventListener("pointerleave",h))},teardown:()=>{n.removeEventListener("hide",b),n.invokerNode?.removeEventListener("focusin",a),n.invokerNode?.removeEventListener("focusout",a),t?(n.contentNode?.removeEventListener("mouseenter",a),n.contentNode?.removeEventListener("mouseleave",a),n.invokerNode?.removeEventListener("mouseenter",a),n.invokerNode?.removeEventListener("mouseleave",a)):(n.invokerNode?.style.removeProperty("-webkit-touch-callout"),n.invokerNode?.style.removeProperty("user-select"),n.invokerNode?.style.removeProperty("-webkit-user-select"),n.invokerNode?.removeEventListener("contextmenu",c),n.invokerNode?.removeEventListener("pointerdown",h),n.invokerNode?.removeEventListener("pointerup",h),n.invokerNode?.removeEventListener("pointerleave",h),u&&(n.invokerNode?.removeEventListener("click",u,{capture:!0}),u=null))}}}}}var ve=({invokerRelation:t="description",delayIn:e=300,delayOut:i=300}={})=>({placementMode:"local",elementToFocusAfterHide:void 0,hidesOnEsc:!0,handlesAccessibility:!0,isTooltip:!0,invokerRelation:t,popperConfig:{strategy:"absolute"},...D({delayIn:e,delayOut:i})});function ye(t){let e=t.parentElement?.children;for(let i=0;i<e.length;i+=1){let o=e[i];o!==t&&(o.setAttribute("inert",""),o.setAttribute("aria-hidden","true"))}}function ge(t){let e=t.parentElement?.children;for(let i=0;i<e.length;i+=1){let o=e[i];o!==t&&(o.removeAttribute("inert"),o.removeAttribute("aria-hidden"))}}export{T as a,m as b,I as c,N as d,F as e,ce as f,y as g,pe as h,fe as i,P as j,ue as k,D as l,ve as m,ye as n,ge as o};
