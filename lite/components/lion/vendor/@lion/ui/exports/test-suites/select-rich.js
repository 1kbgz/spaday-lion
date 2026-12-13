import{a as fe}from"../../../../chunks/chunk-ZVAX3HD3.js";import{a as we}from"../../../../chunks/chunk-LT33TTI6.js";import{a as se}from"../../../../chunks/chunk-5BGSFJHN.js";import"../../../../chunks/chunk-YWSVDPVV.js";import{a as M}from"../../../../chunks/chunk-MM2ULX4C.js";import{a as z}from"../../../../chunks/chunk-PA7BO3RG.js";import{a as c}from"../../../../chunks/chunk-J2VZFOXO.js";import{a as F}from"../../../../chunks/chunk-IQP4ULSK.js";import{a as me}from"../../../../chunks/chunk-CJS3AUVF.js";import{a as X,b as Y}from"../../../../chunks/chunk-XBS3BO5X.js";import{a as he}from"../../../../chunks/chunk-Y6HOZBLF.js";import{a as pe,d as ie}from"../../../../chunks/chunk-AECLYKFR.js";import{d as be}from"../../../../chunks/chunk-MA6OCSSP.js";import"../../../../chunks/chunk-KSBJSVXJ.js";import"../../../../chunks/chunk-ABPV33IS.js";import{q as $e}from"../../../../chunks/chunk-PFY2UBZS.js";import"../../../../chunks/chunk-HNG43TKY.js";import"../../../../chunks/chunk-X5F65XKF.js";import"../../../../chunks/chunk-XZBM657I.js";import"../../../../chunks/chunk-5G3K6R3U.js";import"../../../../chunks/chunk-47RFO7VT.js";import{f as ne}from"../../../../chunks/chunk-RA3L3DEB.js";import"../../../../chunks/chunk-JK7PRD3U.js";import"../../../../chunks/chunk-G7OXZUGX.js";import"../../../../chunks/chunk-MUI3SEJC.js";import{h as j,k as ae}from"../../../../chunks/chunk-D2G323VL.js";function d(N){return{...we(N),_invokerNode:N._invokerNode,_overlayCtrl:N._overlayCtrl}}import ge from"sinon";import{fixture as Z,unsafeStatic as L,nextFrame as xe,aTimeout as re,defineCE as G,expect as t,waitUntil as _}from"@open-wc/testing";var p=Z;function Ce({classes:{host:N=Y,option:B=ie,tabs:A=me}={},tagString:U,optionTagString:J,tabsTagString:k,optionValue:o=r=>r,getInvokerLabel:I=r=>r.shadowRoot?.querySelector("#content-wrapper")?.textContent?.trim(),modalOverlay:h=!1,invokerUsesModelValue:le=!1,hidesOnOutsideClick:f=!0,trapsKeyboardFocus:ce=!1,noSelectionReferenceWidth:l=h?"none":"min",selectedReferenceWidth:s=h?"none":"full"}={}){let r=F(N,U),n=L(r),S=F(B,J),a=L(S),ye=F(A,k),Q=L(ye);describe("lion-select-rich",()=>{it("clicking the label should focus the invoker",async()=>{let e=await p(c` <${n} label="foo"> </${n}> `);t(M(document.body)).to.be.true;let{_labelNode:i,_invokerNode:u}=d(e);i.click(),t(M(u)).to.be.true}),it("has an attribute focused when focused",async()=>{let e=await p(c` <${n} label="foo"> </${n}> `);e.focus(),await e.updateComplete,t(e.hasAttribute("focused")).to.be.true,e.blur(),await e.updateComplete,t(e.hasAttribute("focused")).to.be.false}),it("checks the first enabled option",async()=>{let e=await p(c`
        <${n}>
          <${a} .choiceValue=${o("Red")}></${a}>
          <${a} .choiceValue=${o("Hotpink")}></${a}>
          <${a} .choiceValue=${o("Blue")}></${a}>
        </${n}>
      `);t(e.activeIndex).to.equal(0),t(e.checkedIndex).to.equal(0)}),it("still has a checked value while disabled",async()=>{let e=await p(c`
        <${n} disabled>
          <${a} .choiceValue=${o("Red")}>Red</${a}>
          <${a} .choiceValue=${o("Hotpink")}>Hotpink</${a}>
          <${a} .choiceValue=${o("Blue")}>Blue</${a}>
        </${n}>
      `);t(e.modelValue).to.equal(o("Red"))}),it("supports having no default selection initially",async()=>{let e=await p(c`
        <${n} id="color" name="color" label="Favorite color" has-no-default-selected>
          <${a} .choiceValue=${o("red")}>Red</${a}>
          <${a} .choiceValue=${o("hotpink")}>Hotpink</${a}>
          <${a} .choiceValue=${o("teal")}>Teal</${a}>
        </${n}>
      `),{_invokerNode:i}=d(e);t(i.selectedElement).to.be.undefined,t(e.modelValue).to.equal("")}),describe("Invoker",()=>{it("generates an lion-select-invoker if no invoker is provided",async()=>{let e=await p(c` <${n}> </${n}> `),{_invokerNode:i}=d(e);t(i).to.exist,t(i).to.be.instanceOf(X)}),it("sets the first option as the selectedElement if no option is checked",async()=>{let e=await p(c`
          <${n} name="foo">
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)}>Item 2</${a}>
          </${n}>
        `),{_invokerNode:i}=d(e),u=e.formElements;t(i.selectedElement).dom.to.equal(u[0])}),it("syncs the selected element to the invoker",async()=>{let e=await p(c`
          <${n} name="foo">
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)} checked>Item 2</${a}>
          </${n}>
        `),{_invokerNode:i}=d(e),u=e.querySelectorAll(S);t(i.selectedElement).dom.to.equal(u[1]),e.checkedIndex=0,await e.updateComplete,t(i.selectedElement).dom.to.equal(u[0])}),it("delegates readonly to the invoker",async()=>{let e=await p(c`
          <${n} readonly>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)}>Item 2</${a}>
          </${n}>
        `),{_invokerNode:i}=d(e);t(e.hasAttribute("readonly")).to.be.true,t(i.hasAttribute("readonly")).to.be.true}),it("delegates singleOption to the invoker",async()=>{let e=await p(c`
          <${n}>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
          </${n}>
        `),{_invokerNode:i}=d(e);t(e.singleOption).to.be.true,t(i.hasAttribute("single-option")).to.be.true}),it("sets and removes the button role and aria attributes on change of singleOption",async()=>{let e=await p(c`
          <${n}>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)}>Item 2</${a}>
          </${n}>
        `),{_invokerNode:i}=d(e);t(i.hasAttribute("role")).to.be.true,t(i.hasAttribute("aria-haspopup")).to.be.true,t(i.hasAttribute("aria-expanded")).to.equal(!h),e.singleOption=!0,await e.updateComplete,t(i.hasAttribute("role")).to.be.false,t(i.hasAttribute("aria-haspopup")).to.be.false,t(i.hasAttribute("aria-expanded")).to.be.false,e.singleOption=!1,await e.updateComplete,t(i.hasAttribute("role")).to.be.true,t(i.hasAttribute("aria-haspopup")).to.be.true,t(i.hasAttribute("aria-expanded")).to.equal(!h)}),it("updates the invoker when the selected element is the same but the modelValue was updated asynchronously",async()=>{if(le){let w=await p(c`
            <${n}>
              <${a} checked .choiceValue=${o("red")}>Red</${a}>
              <${a} .choiceValue=${o("blue")}>Blue</${a}>
            </${n}>
          `),{_invokerNode:q}=d(w),E=w.formElements[0];await q.updateComplete,t(I(q)).to.equal("Red"),E.modelValue={value:o("teal"),checked:!0},await w.updateComplete,await q.updateComplete,t(q.selectedElement).to.equal(E),t(I(q)).to.equal("Teal");return}let e=G(class extends ie{render(){return c`${this.modelValue.value}`}createRenderRoot(){return this}}),i=L(e),u=await Z(c`<${i} checked .choiceValue=${10}></${i}>`),b=await p(c`
          <${n}>
            ${u}
            <${i} .choiceValue=${20}></${i}>
          </${n}>
        `),{_invokerNode:m}=d(b),v=m.shadowRoot.firstElementChild;t(v.textContent).to.equal("10"),u.modelValue={value:30,checked:!0},await b.updateComplete,t(v.textContent).to.equal("30")}),it.skip("inherits the content width including arrow width",async()=>{let e=await p(c`
          <${n}>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(10)}>Item 2 with long label</${a}>
          </${n}>
        `);e.opened=!0;let i=e.formElements;await e.updateComplete;let{_invokerNode:u,_inputNode:b}=d(e);t(u.clientWidth).to.equal(i[1].clientWidth);let m=document.createElement(S);m.choiceValue=o(30),m.textContent="30 with longer label",b.appendChild(m),await e.updateComplete,t(u.clientWidth).to.equal(i[2].clientWidth),b.removeChild(m),await e.updateComplete,t(u.clientWidth).to.equal(i[1].clientWidth)})}),describe("overlay",()=>{it("should be closed by default",async()=>{let e=await p(c` <${n}></${n}> `);t(e.opened).to.be.false}),it("shows/hides the listbox via opened attribute",async()=>{let e=await p(c` <${n}></${n}> `),{_overlayCtrl:i}=d(e);e.opened=!0,await e.updateComplete,t(i.isShown).to.be.true,e.opened=!1,await e.updateComplete,await e.updateComplete,t(i.isShown).to.be.false}),it("syncs opened state with overlay shown",async()=>{let e=await p(c` <${n} .opened=${!0}></${n}> `),{_overlayCtrl:i}=d(e),u=await Z("<button>somewhere</button>");t(e.opened).to.be.true,fe(u),await re(0),t(e.opened).to.equal(!f),e.opened&&await i.hide(),t(e.opened).to.be.false}),it("will focus the listbox on open and invoker on close",async()=>{let e=await p(c` <${n}></${n}> `),{_overlayCtrl:i,_listboxNode:u,_invokerNode:b}=d(e);await i.show(),await e.updateComplete,t(M(u)).to.be.true,t(M(b)).to.be.false,e.opened=!1,await e.updateComplete,await e.updateComplete,t(M(u)).to.be.false,t(M(b)).to.be.true}),it("opens the listbox with checked option as active",async()=>{let e=await p(c`
          <${n}>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)} checked>Item 2</${a}>
          </${n}>
        `),{_overlayCtrl:i}=d(e);await i.show(),await e.updateComplete;let u=e.formElements;t(u[1].active).to.be.true,t(u[1].checked).to.be.true}),it("stays closed on click if it is disabled or readonly or has a single option",async()=>{let e=await p(c`
          <${n} readonly>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)} checked>Item 2</${a}>
          </${n}>
        `),{_invokerNode:i}=d(e),u=await p(c`
          <${n} disabled>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)} checked>Item 2</${a}>
          </${n}>
        `),{_invokerNode:b}=d(u),m=await p(c`
          <${n}>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
          </${n}>
        `),{_invokerNode:v}=d(m);i.click(),await e.updateComplete,t(e.opened).to.be.false,b.click(),await u.updateComplete,t(u.opened).to.be.false,v.click(),await m.updateComplete,t(m.opened).to.be.false}),it("stays closed with [ArrowUp] or [ArrowDown] key in readonly mode or has a single option",async()=>{let e=await p(c`
          <${n} readonly>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)} checked>Item 2</${a}>
          </${n}>
        `),i=await p(c`
          <${n}>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
          </${n}>
        `);e.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowDown"})),t(e.opened).to.be.false,e.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowUp"})),t(e.opened).to.be.false,i.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowDown"})),t(i.opened).to.be.false,i.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowUp"})),t(i.opened).to.be.false}),it("sets inheritsReferenceWidth to min by default",async()=>{let e=await p(c`
          <${n} name="favoriteColor" label="Favorite color">
            <${a} .choiceValue=${o("red")}>Red</${a}>
            <${a} .choiceValue=${o("hotpink")}>Hotpink</${a}>
            <${a} .choiceValue=${o("teal")}>Teal</${a}>
          </${n}>
        `),{_overlayCtrl:i}=d(e);t(i.inheritsReferenceWidth).to.equal(h?"none":"min"),e.opened=!0,await e.updateComplete,t(i.inheritsReferenceWidth).to.equal(h?"none":"min")}),it("should override the inheritsWidth prop when no default selected feature is used",async()=>{let e=await p(c`
          <${n} name="favoriteColor" label="Favorite color" has-no-default-selected>
            <${a} .choiceValue=${o("red")}>Red</${a}>
            <${a} .choiceValue=${o("hotpink")}>Hotpink</${a}>
            <${a} .choiceValue=${o("teal")}>Teal</${a}>
          </${n}>
        `),{_overlayCtrl:i}=d(e);i.updateConfig({inheritsReferenceWidth:"full"}),e._initialInheritsReferenceWidth="full",t(i.inheritsReferenceWidth).to.equal("full"),e.opened=!0,await e.updateComplete,t(i.inheritsReferenceWidth).to.equal(l),e.modelValue=o("hotpink"),e.opened=!1,await e.updateComplete,await e.updateComplete,e.opened=!0,await e.updateComplete,await e.updateComplete,await i._showComplete,t(i.inheritsReferenceWidth).to.equal(s)}),it("should have singleOption only if there is exactly one option",async()=>{let e=await p(c`
          <${n}>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)}>Item 2</${a}>
          </${n}>
        `),{_inputNode:i,_invokerNode:u}=d(e);t(e.singleOption).to.be.false,t(u.singleOption).to.be.false;let b=e.formElements[0];b.parentNode.removeChild(b),e.requestUpdate(),await e.updateComplete,t(e.singleOption).to.be.true,t(u.singleOption).to.be.true;let m=document.createElement(S);m.choiceValue=o(30),i.appendChild(m),e.requestUpdate(),await e.updateComplete,t(e.singleOption).to.be.false,t(u.singleOption).to.be.false}),it("should have singleOption only if one option and no hasNoDefaultSelected",async()=>{let e=await p(c`
          <${n} has-no-default-selected>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
          </${n}>
        `),{_invokerNode:i}=d(e);t(e.singleOption).to.be.false,t(i.singleOption).to.be.false}),it("adds/removes the autofocus attribute to/from _listboxNode",async()=>{let e=await p(c` <${n}></${n}> `),{_listboxNode:i}=d(e);t(i.hasAttribute("autofocus")).to.be.false,e.opened=!0,await e.updateComplete,t(i.hasAttribute("autofocus")).to.be.true,e.opened=!1,await e.updateComplete,await e.updateComplete,t(i.hasAttribute("autofocus")).to.be.false}),it("adds focus to element with [role=listbox] when trapsKeyboardFocus is true",async()=>{let e=await p(c`
          <${n} .config=${{trapsKeyboardFocus:!0}}></${n}>
        `),{_listboxNode:i}=d(e);t(M(i)).to.be.false,e.opened=!0,await e.updateComplete,t(M(i)).to.be.true,e.opened=!1,await e.updateComplete,await e.updateComplete,t(M(i)).to.be.false})}),describe("interaction-mode",()=>{it("allows to specify an interaction-mode which determines other behaviors",async()=>{let e=await p(c`
          <${n} interaction-mode="mac"> </${n}>
        `);t(e.interactionMode).to.equal("mac")})}),describe("Keyboard navigation",()=>{it("opens the listbox with [Enter] key via click handler",async()=>{let e=await p(c` <${n}> </${n}> `),{_invokerNode:i}=d(e);i.click(),await re(0),t(e.opened).to.be.true}),it("opens the listbox with [ ](Space) key via click handler",async()=>{let e=await p(c` <${n}> </${n}> `),{_invokerNode:i}=d(e);i.click(),await re(0),t(e.opened).to.be.true}),it("closes the listbox with [Escape] key once opened",async()=>{let e=await p(c` <${n} opened> </${n}> `),{_listboxNode:i}=d(e);i.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape"})),t(e.opened).to.be.false}),it("closes the listbox with [Tab] key once opened",async()=>{let e=await p(c` <${n} opened> </${n}> `),{_listboxNode:i}=d(e);i.dispatchEvent(new KeyboardEvent("keydown",{key:"Tab"})),t(e.opened).to.equal(ce)}),it("does not close the listbox with [Tab] key once opened when trapsKeyboardFocus is true",async()=>{let e=await p(c`
          <${n} opened .config=${{trapsKeyboardFocus:!0}}> </${n}>
        `),{_listboxNode:i}=d(e);i.dispatchEvent(new KeyboardEvent("keydown",{key:"Tab"})),t(e.opened).to.be.true})}),describe("Mouse navigation",()=>{it("opens the listbox via click on invoker",async()=>{let e=await p(c` <${n}> </${n}> `);t(e.opened).to.be.false;let{_invokerNode:i}=d(e);i.click(),await xe(),t(e.opened).to.be.true}),it("closes the listbox when an option gets clicked",async()=>{let e=await p(c`
          <${n} opened>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
          </${n}>
        `);t(e.opened).to.be.true,e.formElements[0].click(),t(e.opened).to.be.false})}),describe("Keyboard navigation Windows",()=>{it("closes the listbox with [Enter] key once opened",async()=>{let e=await p(c` <${n} opened> </${n}> `),{_listboxNode:i}=d(e);i.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter"})),t(e.opened).to.be.false})}),describe("Keyboard navigation Mac",()=>{it("checks active item and closes the listbox with [Enter] key via click handler once opened",async()=>{let e=await p(c`
          <${n} opened interaction-mode="mac">
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)}>Item 2</${a}>
          </${n}>
        `),{_listboxNode:i}=d(e);e.activeIndex=1,t(e.checkedIndex).to.equal(0),i.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter"})),t(e.opened).to.be.false,t(e.checkedIndex).to.equal(1)}),it("opens the listbox with [ArrowUp] key",async()=>{let e=await p(c`
          <${n} interaction-mode="mac"> </${n}>
        `);e.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowUp"})),await e.updateComplete,t(e.opened).to.be.true}),it("opens the listbox with [ArrowDown] key",async()=>{let e=await p(c`
          <${n} interaction-mode="mac"> </${n}>
        `);e.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowDown"})),await e.updateComplete,t(e.opened).to.be.true})}),describe("Accessibility",()=>{it("has the right references to its inner elements",async()=>{let e=await p(c`
          <${n} label="age">
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)}>Item 2</${a}>
          </${n}>
        `),{_invokerNode:i,_feedbackNode:u,_labelNode:b,_helpTextNode:m}=d(e);t(i.getAttribute("aria-labelledby")).to.contain(b.id),t(i.getAttribute("aria-labelledby")).to.contain(i.id),t(i.getAttribute("aria-describedby")).to.contain(m.id),t(i.getAttribute("aria-describedby")).to.contain(u.id),t(i.getAttribute("aria-haspopup")).to.equal("listbox")}),it("notifies when the listbox is expanded or not",async()=>{let e=await p(c`
          <${n}>
            ${ce?c`<${a} .choiceValue=${o("red")}>Red</${a}>
                  <${a} .choiceValue=${o("blue")}>Blue</${a}>`:j}
          </${n}>
        `),{_invokerNode:i,_overlayCtrl:u}=d(e);t(i.getAttribute("aria-expanded")).to.equal(h?null:"false"),e.opened=!0,await u._showComplete,await _(()=>i.getAttribute("aria-expanded")===(h?null:"true")),t(i.getAttribute("aria-expanded")).to.equal(h?null:"true"),h&&t(u.contentNode.getAttribute("aria-modal")).to.equal("true")})}),describe("Use cases",()=>{it("keeps showing the selected item after a new item has been added in the selectedIndex position",async()=>{let e=G(class extends ae{static get properties(){return{colorList:Array}}constructor(){super(),this.colorList=[{label:"Red",value:"red",checked:!1},{label:"Hotpink",value:"hotpink",checked:!0},{label:"Teal",value:"teal",checked:!1}]}render(){return c`
                <${n} label="Favorite color" name="color">
                  ${this.colorList.map(E=>c`
                      <${a}
                        .modelValue=${{value:o(E.value),checked:E.checked}}
                        >${E.label}</${a}
                      >
                    `)}
                </${n}>
              `}}),i=L(e),b=(await p(c`
          <${i}></${i}>
        `)).shadowRoot.querySelector(r),{_invokerNode:m,_listboxNode:v}=d(b);t(b.checkedIndex).to.equal(1),t(b.modelValue).to.equal(o("hotpink")),t(m.selectedElement.modelValue.value).to.equal(o("hotpink")),typeof o("hotpink")=="string"&&t(m.selectedElement.value).to.equal(o("hotpink"));let w=document.createElement(S);w.modelValue={checked:!1,value:o("blue")},w.textContent="Blue",v.children[1].insertAdjacentElement("beforebegin",w),t(b.checkedIndex).to.equal(2),t(b.modelValue).to.equal(o("hotpink")),t(m.selectedElement.modelValue.value).to.equal(o("hotpink")),typeof o("hotpink")=="string"&&t(m.selectedElement.value).to.equal(o("hotpink"))})}),describe("Render from `lit` `cache`",()=>{describe("when `lion-option` is set by `.choiceValue` property with and no `checked` attribute",()=>{it("should display the second option",async()=>{let e=[{label:"Red",value:"red"},{label:"Blue",value:"blue"}];class i extends ae{static properties={...super.properties,activeTabIndex:{type:Number}};constructor(){super(),this.activeTabIndex=0}changeActiveTabIndex(y){this.activeTabIndex=y}render(){let y=this.changeActiveTabIndex.bind(this);return c`
                <${Q}>
                  <button
                    slot="tab"
                    class="first-button"
                    @click=${()=>y(0)}
                  >
                    Info
                  </button>
                  <p slot="panel">
                    ${se(this.activeTabIndex===0?c`<${n} name="favoriteColor" label="Favorite color">
                            ${e.map(K=>c`<${a} .choiceValue="${o(K.value)}"
                                  >${K.label}</${a}
                                >`)}
                          </${n}>`:j)}
                  </p>
                  <button
                    slot="tab"
                    class="second-button"
                    @click=${()=>y(1)}
                  >
                    Work
                  </button>
                  <p slot="panel">Info page with lots of information about us.</p>
                </${Q}>
              `}}let u=Z,b=G(i),m=L(b),v=await u(c`<${m}></${m}>`);await v.updateComplete;let w=v.shadowRoot,q=()=>w?.querySelector(".first-button"),E=()=>w?.querySelector(".second-button"),T=()=>{let x=w?.querySelector(r);return x?d(x)._invokerNode:void 0},O=()=>!!T()?.shadowRoot?.childNodes.length,V=()=>T()?I(T()):void 0,H=()=>{let x=w?.querySelector(r),y=x?d(x)._overlayCtrl:void 0;return!!y?.isShown&&z(y.contentNode)};await _(O),T()?.click(),await _(H);let g=w?.querySelector(r);await d(g)._overlayCtrl._showComplete,await g.updateComplete;let P=g.formElements[1];t(P,`expected two registered options, got ${g.formElements.length}`).to.exist,P.click(),t(g.opened).to.be.false,await _(()=>!H()),t(z(d(g)._overlayCtrl.contentNode)).to.be.false;let te=V();t(te).to.equal("Blue"),E()?.click(),await _(()=>!O()),q()?.click(),await _(O);let oe=V();t(oe).to.equal("Blue")})}),describe("when `lion-option` is set by `.choiceValue` property and `checked` attribute",()=>{it("should display the second option",async()=>{let e=[{label:"Red",value:"red",checked:!0},{label:"Blue",value:"blue",checked:!1}];class i extends ae{static properties={...super.properties,activeTabIndex:{type:Number}};constructor(){super(),this.activeTabIndex=0}changeActiveTabIndex(y){this.activeTabIndex=y}render(){let y=this.changeActiveTabIndex.bind(this);return c`
                <${Q}>
                  <button
                    slot="tab"
                    class="first-button"
                    @click=${()=>y(0)}
                  >
                    Info
                  </button>
                  <p slot="panel">
                    ${se(this.activeTabIndex===0?c`<${n} name="favoriteColor" label="Favorite color">
                            ${e.map(K=>c`<${a}
                                  .choiceValue="${o(K.value)}"
                                  checked="${K.checked||j}"
                                  >${K.label}</${a}
                                >`)}
                          </${n}>`:j)}
                  </p>
                  <button
                    slot="tab"
                    class="second-button"
                    @click=${()=>y(1)}
                  >
                    Work
                  </button>
                  <p slot="panel">Info page with lots of information about us.</p>
                </${Q}>
              `}}let u=Z,b=G(i),m=L(b),v=await u(c`<${m}></${m}>`);await v.updateComplete;let w=v.shadowRoot,q=()=>w?.querySelector(".first-button"),E=()=>w?.querySelector(".second-button"),T=()=>{let x=w?.querySelector(r);return x?d(x)._invokerNode:void 0},O=()=>!!T()?.shadowRoot?.childNodes.length,V=()=>T()?I(T()):void 0,H=()=>{let x=w?.querySelector(r),y=x?d(x)._overlayCtrl:void 0;return!!y?.isShown&&z(y.contentNode)};await _(O),T()?.click(),await _(H);let g=w?.querySelector(r);await d(g)._overlayCtrl._showComplete,await g.updateComplete;let P=g.formElements[1];t(P,`expected two registered options, got ${g.formElements.length}`).to.exist,P.click(),t(g.opened).to.be.false,await _(()=>!H()),t(z(d(g)._overlayCtrl.contentNode)).to.be.false;let te=V();t(te).to.equal("Blue"),E()?.click(),await _(()=>!O()),q()?.click(),await _(O);let oe=V();t(oe).to.equal("Blue")})}),describe("when `lion-option` is set by `.modelValue` property",()=>{it("should display the second option",async()=>{let e=[{label:"Red",value:"red",checked:!0},{label:"Blue",value:"blue",checked:!1}];class i extends ae{static properties={...super.properties,activeTabIndex:{type:Number}};constructor(){super(),this.activeTabIndex=0}changeActiveTabIndex(y){this.activeTabIndex=y}render(){let y=this.changeActiveTabIndex.bind(this);return c`
                <${Q}>
                  <button
                    slot="tab"
                    class="first-button"
                    @click=${()=>y(0)}
                  >
                    Info
                  </button>
                  <p slot="panel">
                    ${se(this.activeTabIndex===0?c`<${n} name="favoriteColor" label="Favorite color">
                            ${e.map(K=>c`<${a}
                                  @model-value-changed=${ve=>{let ke=ve.target;K.checked=ke.modelValue.checked}}
                                  .modelValue=${{value:o(K.value),checked:K.checked}}
                                  >${K.label}</${a}
                                >`)}
                          </${n}>`:j)}
                  </p>
                  <button
                    slot="tab"
                    class="second-button"
                    @click=${()=>y(1)}
                  >
                    Work
                  </button>
                  <p slot="panel">Info page with lots of information about us.</p>
                </${Q}>
              `}}let u=Z,b=G(i),m=L(b),v=await u(c`<${m}></${m}>`);await v.updateComplete;let w=v.shadowRoot,q=()=>w?.querySelector(".first-button"),E=()=>w?.querySelector(".second-button"),T=()=>{let x=w?.querySelector(r);return x?d(x)._invokerNode:void 0},O=()=>!!T()?.shadowRoot?.childNodes.length,V=()=>T()?I(T()):void 0,H=()=>{let x=w?.querySelector(r),y=x?d(x)._overlayCtrl:void 0;return!!y?.isShown&&z(y.contentNode)};await _(O),T()?.click(),await _(H);let g=w?.querySelector(r);await d(g)._overlayCtrl._showComplete,await g.updateComplete;let P=g.formElements[1];t(P,`expected two registered options, got ${g.formElements.length}`).to.exist,P.click(),t(g.opened).to.be.false,await _(()=>!H()),t(z(d(g)._overlayCtrl.contentNode)).to.be.false;let te=V();t(te).to.equal("Blue"),E()?.click(),await _(()=>!O()),q()?.click(),await _(O);let oe=V();t(oe).to.equal("Blue")})})}),describe("Teardown",()=>{it("does not throw when tearing down before the overlay controller is set up",()=>{let e=document.createElement(r);t(()=>e._teardownOverlayCtrl()).not.to.throw()}),it("correctly removes event listeners when disconnected from dom",async()=>{let e=await p(c`
          <${n} label="age">
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)}>Item 2</${a}>
          </${n}>
        `),{_overlayCtrl:i}=d(e),u=ge.spy(i,"removeEventListener");e.parentNode?.removeChild(e),t(u.callCount).to.equal(0),await e.updateComplete,t(u.callCount).to.equal(0),await e.updateComplete;let b=(m,v,w)=>!!v.filter(([q,E])=>q===m&&E===w).length;t(b("show",u.args,e.__overlayOnShow)).to.be.true,t(b("before-show",u.args,e.__overlayBeforeShow)).to.be.true,t(b("hide",u.args,e.__overlayOnHide)).to.be.true})}),describe("Subclassers",()=>{it("allows to override the type of overlay",async()=>{let e=G(class extends Y{_defineOverlay({invokerNode:v,contentNode:w,contentWrapperNode:q}){let E=new be({placementMode:"global",contentNode:w,contentWrapperNode:q,invokerNode:v});return this.addEventListener("switch",()=>{E.updateConfig({placementMode:"local"})}),E}}),i=L(e),u=await p(c`
          <${i} label="Favorite color" name="color">

              ${Array(2).map((m,v)=>c`
                  <${a} .modelValue="${{value:v,checked:!1}}"
                    >value ${v}</${a}
                  >
                `)}

          </${i}>
        `);await u.updateComplete;let{_overlayCtrl:b}=d(u);t(b.placementMode).to.equal("global"),u.dispatchEvent(new Event("switch")),t(b.placementMode).to.equal("local")}),it("supports putting a placeholder template when there is no default selection initially",async()=>{let e=G(class extends X{_noSelectionTemplate(){return c` Please select an option.. `}}),i=G(class extends Y{get slots(){return{...super.slots,invoker:()=>document.createElement(e)}}}),u=L(i),b=await p(c`
          <${u} id="color" name="color" label="Favorite color" has-no-default-selected>

              <${a} .choiceValue=${o("red")}>Red</${a}>
              <${a} .choiceValue=${o("hotpink")} disabled>Hotpink</${a}>
              <${a} .choiceValue=${o("teal")}>Teal</${a}>

          </${u}>
        `),{_invokerNode:m}=d(b);t(m.shadowRoot.getElementById("content-wrapper")).dom.to.equal('<div id="content-wrapper">Please select an option..</div>'),t(b.modelValue).to.equal("")})})})}import{unsafeStatic as de,expect as $,triggerBlurFor as Ie,triggerFocusFor as Ee,fixture as C}from"@open-wc/testing";import ue from"sinon";function ee(N,B,A=""){N.dispatchEvent(new KeyboardEvent("keydown",{key:B,code:A})),N.dispatchEvent(new KeyboardEvent("keyup",{key:B,code:A}))}function R(N,B){N.forEach((A,U)=>{U===B?$(A.checked).to.be.true:$(A.checked).to.be.false})}function qe({classes:{host:N=Y,option:B=ie,options:A=pe}={},tagString:U,optionsTagString:J,optionTagString:k,optionValue:o=h=>h,supportsEmptyOption:I=!0}={}){let h=de(F(N,U)),le=F(A,J),f=de(le),ce=F(B,k),l=de(ce);describe("lion-select-rich interactions",()=>{describe("Scrolling active options",()=>{afterEach(()=>{ue.restore()}),it("does not scroll while typing a selection from the closed invoker",async()=>{let s=await C(c`
            <${h} interaction-mode="windows/linux">
              <${l} .choiceValue=${o("red")}>Red</${l}>
              <${l} .choiceValue=${o("teal")}>Teal</${l}>
            </${h}>
          `),r=ue.spy(Element.prototype,"scrollIntoView");ee(s,"t","KeyT"),await s.updateComplete,$(s.opened).to.be.false,$(s.checkedIndex).to.equal(1),$(r.callCount).to.equal(0)}),it("scrolls the selected option on opening and the active option on keyboard navigation",async()=>{let s=await C(c`
            <${h} interaction-mode="mac">
              <${l} .choiceValue=${o(10)}>Item 1</${l}>
              <${l} .choiceValue=${o(20)} checked>Item 2</${l}>
              <${l} .choiceValue=${o(30)}>Item 3</${l}>
            </${h}>
          `),{_overlayCtrl:r,_listboxNode:n}=d(s),S=ue.spy(Element.prototype,"scrollIntoView");await r.show(),await s.updateComplete,$(s.opened).to.be.true,$(S.calledOn(s.formElements[1])).to.be.true,S.resetHistory(),ee(n,"ArrowDown"),await s.updateComplete,$(s.activeIndex).to.equal(2),$(S.calledOn(s.formElements[2])).to.be.true})}),describe("Interaction mode",()=>{it("autodetects interactionMode if not defined",async()=>{let s=ne.isMac;ne.isMac=!0;let r=await C(c`
            <${h}><${l} .choiceValue=${o(10)}>Item 1</${l}></${h}>
          `);$(r.interactionMode).to.equal("mac");let n=await C(c`
            <${h} interaction-mode="windows/linux"
              ><${l} .choiceValue=${o(10)}>Item 1</${l}></${h}
            >
          `);$(n.interactionMode).to.equal("windows/linux"),ne.isMac=!1;let S=await C(c`
            <${h}><${l} .choiceValue=${o(10)}>Item 1</${l}></${h}>
          `);$(S.interactionMode).to.equal("windows/linux");let a=await C(c`
            <${h} interaction-mode="mac"
              ><${l} .choiceValue=${o(10)}>Item 1</${l}></${h}
            >
          `);$(a.interactionMode).to.equal("mac"),ne.isMac=s}),it("derives selectionFollowsFocus and navigateWithinInvoker from interactionMode",async()=>{let s=await C(c`
            <${h} interaction-mode="windows/linux"
              ><${l} .choiceValue=${o(10)}>Item 1</${l}></${h}
            >
          `);$(s.selectionFollowsFocus).to.be.true,$(s.navigateWithinInvoker).to.be.true;let r=await C(c`
            <${h} interaction-mode="mac"
              ><${l} .choiceValue=${o(10)}>Item 1</${l}></${h}
            >
          `);$(r.selectionFollowsFocus).to.be.false,$(r.navigateWithinInvoker).to.be.false})}),describe("Invoker Keyboard navigation Mac",()=>{it("opens dropdown with [ArrowDown] [ArrowUp] keys or navigates through the listbox options",async()=>{let s=await C(c`
            <${h} interaction-mode="mac">
              <${f} slot="input">
                <${l} .choiceValue=${o(10)}>Item 1</${l}>
                <${l} .choiceValue=${o(20)}>Item 2</${l}>
                <${l} .choiceValue=${o(30)}>Item 3</${l}>
              </${f}>
            </${h}>
          `),r=s.formElements;$(s.checkedIndex).to.equal(0),R(r,0),s.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowDown"})),$(s.opened).to.be.true,$(s.checkedIndex).to.equal(0),R(r,0),s.opened=!1,s.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowUp"})),$(s.opened).to.be.true,$(s.checkedIndex).to.equal(0),R(r,0)}),it("does not open dropdown with [ArrowLeft] [ArrowRight] keys or navigates through the listbox options",async()=>{let s=await C(c`
            <${h} interaction-mode="mac">
              <${f} slot="input">
                <${l} .choiceValue=${o(10)}>Item 1</${l}>
                <${l} .choiceValue=${o(20)}>Item 2</${l}>
                <${l} .choiceValue=${o(30)}>Item 3</${l}>
              </${f}>
            </${h}>
          `),r=s.formElements;$(s.checkedIndex).to.equal(0),R(r,0),s.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowLeft"})),$(s.opened).to.be.false,$(s.checkedIndex).to.equal(0),R(r,0),s.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowRight"})),$(s.opened).to.be.false,$(s.checkedIndex).to.equal(0),R(r,0)}),it("checks a value with [character] keys while listbox unopened",async()=>{let s=await C(c`
            <${h} interaction-mode="mac">
              <${f} slot="input">
                <${l} .choiceValue=${o("red")}>Red</${l}>
                <${l} .choiceValue=${o("teal")}>Teal</${l}>
                <${l} .choiceValue=${o("turquoise")}>Turquoise</${l}>
              </${f}>
            </${h}>
          `);ee(s,"t","KeyT"),$(s.checkedIndex).to.equal(1),ee(s,"u","KeyU"),$(s.checkedIndex).to.equal(2)})}),describe("Invoker Keyboard navigation Windows/Linux",()=>{it("navigation through list with [ArrowDown] [ArrowUp] keys checks the option while listbox unopened",async()=>{let s,r=await C(c`
            <${h}
              interaction-mode="windows/linux"
              @model-value-changed="${S=>{s=S.detail.isTriggeredByUser}}"
            >
              <${f} slot="input">
                <${l} .choiceValue=${o(10)}>Item 1</${l}>
                <${l} .choiceValue=${o(20)}>Item 2</${l}>
                <${l} .choiceValue=${o(30)}>Item 3</${l}>
              </${f}>
            </${h}>
          `),n=r.formElements;$(r.checkedIndex).to.equal(0),R(n,0),r.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowDown"})),$(r.checkedIndex).to.equal(1),R(n,1),$(s).to.be.true,s=!1,r.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowUp"})),$(r.checkedIndex).to.equal(0),R(n,0),$(s).to.be.true}),it("navigation through list with [ArrowLeft] [ArrowRight] keys checks the option while listbox unopened",async()=>{let s,r=await C(c`
            <${h}
              interaction-mode="windows/linux"
              @model-value-changed="${S=>{s=S.detail.isTriggeredByUser}}"
            >
              <${f} slot="input">
                <${l} .choiceValue=${o(10)}>Item 1</${l}>
                <${l} .choiceValue=${o(20)}>Item 2</${l}>
                <${l} .choiceValue=${o(30)}>Item 3</${l}>
              </${f}>
            </${h}>
          `),n=r.formElements;$(r.checkedIndex).to.equal(0),R(n,0),r.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowRight"})),$(r.checkedIndex).to.equal(1),R(n,1),$(s).to.be.true,s=!1,r.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowLeft"})),$(r.checkedIndex).to.equal(0),R(n,0),$(s).to.be.true}),it("checks a value with [character] keys while listbox unopened",async()=>{let s=await C(c`
            <${h} interaction-mode="windows/linux">
              <${f} slot="input">
                <${l} .choiceValue=${o("red")}>Red</${l}>
                <${l} .choiceValue=${o("teal")}>Teal</${l}>
                <${l} .choiceValue=${o("turquoise")}>Turquoise</${l}>
              </${f}>
            </${h}>
          `);ee(s,"t","KeyT"),$(s.checkedIndex).to.equal(1),ee(s,"u","KeyU"),$(s.checkedIndex).to.equal(2)})}),describe("Disabled",()=>{it("invoker cannot be focused if disabled",async()=>{let s=await C(c`
            <${h} disabled>
              <${f} slot="input"></${f}>
            </${h}>
          `),{_invokerNode:r}=d(s);$(r.tabIndex).to.equal(-1)}),it("cannot be opened via click if disabled",async()=>{let s=await C(c`
            <${h} disabled>
              <${f} slot="input"></${f}>
            </${h}>
          `),{_invokerNode:r,_overlayCtrl:n}=d(s);r.click(),await n._showComplete,$(s.opened).to.be.false}),it("reflects disabled attribute to invoker",async()=>{let s=await C(c`
            <${h} disabled>
              <${f} slot="input"></${f}>
            </${h}>
          `),{_invokerNode:r}=d(s);$(r.hasAttribute("disabled")).to.be.true,s.removeAttribute("disabled"),await s.updateComplete,$(r.hasAttribute("disabled")).to.be.false})}),describe("Interaction states",()=>{it("becomes touched if blurred once",async()=>{let s=await C(c`
            <${h}>
              <${f} slot="input">
                <${l} .choiceValue=${o(10)}>Item 1</${l}>
                <${l} .choiceValue=${o(20)}>Item 2</${l}>
              </${f}>
            </${h}>
          `),{_invokerNode:r}=d(s);$(s.touched).to.be.false,await Ee(r),await Ie(r),$(s.touched).to.be.true})}),describe("Accessibility",()=>{it('sets [aria-invalid="true"] to "._invokerNode" when there is an error',async()=>{let s=await C(c`
            <${h} .validators=${[new $e]} ?has-no-default-selected=${!I}>
              <${f} slot="input">
                ${I?c`<${l} .choiceValue=${null}>Please select a value</${l}>`:j}
                <${l} .modelValue=${{value:o(10),checked:!0}}>Item 1</${l}>
              </${f}>
            </${h}>
          `),{_invokerNode:r}=d(s),n=s.formElements;await s.feedbackComplete,await s.updateComplete,$(r.getAttribute("aria-invalid")).to.equal("false"),I?n[0].checked=!0:s.clear(),await s.feedbackComplete,await s.updateComplete,$(r.getAttribute("aria-invalid")).to.equal("true"),n[I?1:0].checked=!0,await s.feedbackComplete,await s.updateComplete,$(r.getAttribute("aria-invalid")).to.equal("false")})})})}import{unsafeStatic as _e,defineCE as Se,expect as D,fixture as W}from"@open-wc/testing";function Ne({classes:{host:N=X}={},tagString:B,configureSelectedElement:A=()=>{},assertSelectedContent:U=(k,o)=>{o==="text"?D(k._contentWrapperNode).lightDom.to.equal("just textContent"):D(k._contentWrapperNode).lightDom.to.equal("Textnode<h2>I am</h2><p>2 lines</p>",{ignoreAttributes:["class"]})},getAfterElement:J=k=>k.shadowRoot?.querySelector('slot[name="after"]')??null}={}){let k=_e(F(N,B));describe("lion-select-invoker",()=>{it("should behave as a button",async()=>{let o=await W(c`<${k}></${k}>`);D(o instanceof he).to.be.true}),it("renders invoker info based on selectedElement child elements",async()=>{let o=await W(c`<${k}></${k}>`);o.selectedElement=await W('<div class="option">Textnode<h2>I am</h2><p>2 lines</p></div>'),A(o.selectedElement,"children"),await o.updateComplete,U(o,"children")}),it("renders invoker info based on selectedElement textContent",async()=>{let o=await W(c`<${k}></${k}>`);o.selectedElement=await W('<div class="option">just textContent</div>'),A(o.selectedElement,"text"),await o.updateComplete,U(o,"text")}),it('has tabindex="0"',async()=>{let o=await W(c`<${k}></${k}>`);D(o.tabIndex).to.equal(0),D(o.getAttribute("tabindex")).to.equal("0")}),it("should not render after slot when singleOption is true",async()=>{let o=await W(c` <${k} .singleOption="${!0}"></${k}> `);D(J(o)).to.not.exist}),it("should render after slot when singleOption is not true",async()=>{let o=await W(c`<${k}></${k}>`);D(J(o)).to.exist}),describe("Subclassers",()=>{it("supports a custom _contentTemplate",async()=>{let o=Se(class extends X{_contentTemplate(){return this.selectedElement&&this.selectedElement.textContent==="cat"?c`cat selected `:"no valid selection"}}),I=await W(`<${o}></${o}>`);I.selectedElement=await W('<div class="option">cat</div>'),await I.updateComplete,D(I._contentWrapperNode).lightDom.to.equal("cat selected"),I.selectedElement=await W('<div class="option">dog</div>'),await I.updateComplete,D(I._contentWrapperNode).lightDom.to.equal("no valid selection")})})})}export{Ne as runSelectInvokerSuite,qe as runSelectRichInteractionSuite,Ce as runSelectRichSuite};
