import{e as r,f as s,m as p}from"./chunk-MA6OCSSP.js";import{b as o,k as n}from"./chunk-D2G323VL.js";var t=class extends s(r(n)){static get properties(){return{invokerRelation:{type:String,attribute:"invoker-relation"}}}static get styles(){return[...super.styles,o`
        :host {
          display: inline-block;
        }

        :host([hidden]) {
          display: none;
        }

        ::slotted([slot='content']) {
          width: max-content;
        }
      `]}constructor(){super(),this.hasArrow=!1,this.invokerRelation="description"}static enabledWarnings=super.enabledWarnings?.filter(e=>e!=="change-in-update")||[];_defineOverlayConfig(){let e=super._defineOverlayConfig(),i=p({invokerRelation:this.invokerRelation});return{...e,...i,popperConfig:{...e.popperConfig||{},...i.popperConfig||{},modifiers:[...e.popperConfig?.modifiers||[],...i.popperConfig?.modifiers||[]]}}}};export{t as a};
