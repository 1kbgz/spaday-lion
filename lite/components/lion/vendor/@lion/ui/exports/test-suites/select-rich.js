import{a as fe}from"../../../../chunks/chunk-NXFKPIV4.js";import{a as we}from"../../../../chunks/chunk-ZZRL77R7.js";import{a as se}from"../../../../chunks/chunk-5BGSFJHN.js";import"../../../../chunks/chunk-LLS3QP6Q.js";import{a as M}from"../../../../chunks/chunk-S722I2EP.js";import{a as J}from"../../../../chunks/chunk-IXIMMPUC.js";import{a as c}from"../../../../chunks/chunk-J2VZFOXO.js";import{a as F}from"../../../../chunks/chunk-TU77VI6J.js";import{a as me}from"../../../../chunks/chunk-AMFUDVK2.js";import{a as Y,b as Z}from"../../../../chunks/chunk-URBGGHVI.js";import{a as he}from"../../../../chunks/chunk-TMIMGIDF.js";import{a as $e,d as ie}from"../../../../chunks/chunk-7GML2CHE.js";import{d as be}from"../../../../chunks/chunk-FEWK5MCP.js";import"../../../../chunks/chunk-VQTPMJX3.js";import"../../../../chunks/chunk-25C6RVSY.js";import{q as pe}from"../../../../chunks/chunk-VXCBJ62E.js";import"../../../../chunks/chunk-T6X7VM3O.js";import"../../../../chunks/chunk-AIXFGWXK.js";import"../../../../chunks/chunk-XZBM657I.js";import"../../../../chunks/chunk-5G3K6R3U.js";import"../../../../chunks/chunk-47RFO7VT.js";import{f as G}from"../../../../chunks/chunk-NSVB4NQX.js";import"../../../../chunks/chunk-JK7PRD3U.js";import"../../../../chunks/chunk-G7OXZUGX.js";import"../../../../chunks/chunk-MUI3SEJC.js";import{h as j,k as ne}from"../../../../chunks/chunk-D2G323VL.js";function r(A){return{...we(A),_invokerNode:A._invokerNode,_overlayCtrl:A._overlayCtrl}}import{fixture as ee,aTimeout as re,defineCE as z,expect as t,nextFrame as ge,unsafeStatic as L,waitUntil as S}from"@open-wc/testing";import xe from"sinon";var p=ee;function Ce({classes:{host:A=Z,option:O=ie,tabs:T=me}={},tagString:V,optionTagString:Q,tabsTagString:k,optionValue:o=d=>d,getInvokerLabel:I=d=>d.shadowRoot?.querySelector("#content-wrapper")?.textContent?.trim(),modalOverlay:h=!1,invokerUsesModelValue:le=!1,hidesOnOutsideClick:f=!0,trapsKeyboardFocus:ce=!1,noSelectionReferenceWidth:l=h?"none":"min",selectedReferenceWidth:s=h?"none":"full"}={}){let d=F(A,V),i=L(d),q=F(O,Q),a=L(q),ve=F(T,k),X=L(ve);describe("lion-select-rich",()=>{it("clicking the label should focus the invoker",async()=>{let e=await p(c` <${i} label="foo"> </${i}> `);t(M(document.body)).to.be.true;let{_labelNode:n,_invokerNode:u}=r(e);n.click(),t(M(u)).to.be.true}),it("has an attribute focused when focused",async()=>{let e=await p(c` <${i} label="foo"> </${i}> `);e.focus(),await e.updateComplete,t(e.hasAttribute("focused")).to.be.true,e.blur(),await e.updateComplete,t(e.hasAttribute("focused")).to.be.false}),it("checks the first enabled option",async()=>{let e=await p(c`
        <${i}>
          <${a} .choiceValue=${o("Red")}></${a}>
          <${a} .choiceValue=${o("Hotpink")}></${a}>
          <${a} .choiceValue=${o("Blue")}></${a}>
        </${i}>
      `);t(e.activeIndex).to.equal(0),t(e.checkedIndex).to.equal(0)}),it("still has a checked value while disabled",async()=>{let e=await p(c`
        <${i} disabled>
          <${a} .choiceValue=${o("Red")}>Red</${a}>
          <${a} .choiceValue=${o("Hotpink")}>Hotpink</${a}>
          <${a} .choiceValue=${o("Blue")}>Blue</${a}>
        </${i}>
      `);t(e.modelValue).to.equal(o("Red"))}),it("supports having no default selection initially",async()=>{let e=await p(c`
        <${i} id="color" name="color" label="Favorite color" has-no-default-selected>
          <${a} .choiceValue=${o("red")}>Red</${a}>
          <${a} .choiceValue=${o("hotpink")}>Hotpink</${a}>
          <${a} .choiceValue=${o("teal")}>Teal</${a}>
        </${i}>
      `),{_invokerNode:n}=r(e);t(n.selectedElement).to.be.undefined,t(e.modelValue).to.equal("")}),describe("Invoker",()=>{it("generates an lion-select-invoker if no invoker is provided",async()=>{let e=await p(c` <${i}> </${i}> `),{_invokerNode:n}=r(e);t(n).to.exist,t(n).to.be.instanceOf(Y)}),it("sets the first option as the selectedElement if no option is checked",async()=>{let e=await p(c`
          <${i} name="foo">
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)}>Item 2</${a}>
          </${i}>
        `),{_invokerNode:n}=r(e),u=e.formElements;t(n.selectedElement).dom.to.equal(u[0])}),it("syncs the selected element to the invoker",async()=>{let e=await p(c`
          <${i} name="foo">
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)} checked>Item 2</${a}>
          </${i}>
        `),{_invokerNode:n}=r(e),u=e.querySelectorAll(q);t(n.selectedElement).dom.to.equal(u[1]),e.checkedIndex=0,await e.updateComplete,t(n.selectedElement).dom.to.equal(u[0])}),it("delegates readonly to the invoker",async()=>{let e=await p(c`
          <${i} readonly>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)}>Item 2</${a}>
          </${i}>
        `),{_invokerNode:n}=r(e);t(e.hasAttribute("readonly")).to.be.true,t(n.hasAttribute("readonly")).to.be.true}),it("delegates singleOption to the invoker",async()=>{let e=await p(c`
          <${i}>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
          </${i}>
        `),{_invokerNode:n}=r(e);t(e.singleOption).to.be.true,t(n.hasAttribute("single-option")).to.be.true}),it("does not initialize the overlay for a single option and hides its listbox",async()=>{let e=await p(c`
          <${i}>
            <${a} .choiceValue=${10}>Item 1</${a}>
          </${i}>
        `),{_overlayCtrl:n,_invokerNode:u,_inputNode:b}=r(e);await e.updateComplete,t(e.singleOption).to.be.true,t(n.config.isActivated).to.be.false,t(n.__hasSetup).to.be.false,t(u.hasAttribute("aria-expanded")).to.be.false,t(getComputedStyle(b).display).to.equal("none")}),it("activates the overlay when a second option is added",async()=>{let e=await p(c`
          <${i}>
            <${a} .choiceValue=${10}>Item 1</${a}>
          </${i}>
        `),{_overlayCtrl:n,_invokerNode:u,_inputNode:b}=r(e),m=document.createElement(q);m.choiceValue=20,e.appendChild(m),await e.updateComplete,t(e.singleOption).to.be.false,t(n.config.isActivated).to.be.true,t(n.__hasSetup).to.be.true,t(u.getAttribute("aria-expanded")).to.equal(h?null:"false"),t(getComputedStyle(b).display).to.not.equal("none"),m.remove(),e.requestUpdate(),await e.updateComplete,t(e.singleOption).to.be.true,t(n.config.isActivated).to.be.false,t(n.__hasSetup).to.be.false,t(u.hasAttribute("aria-expanded")).to.be.false,G.isMacSafari||t(getComputedStyle(b).display).to.equal("none")}),it("does not activate the overlay when multiple options have been configured inactive",async()=>{let e=await p(c`
          <${i} .config=${{isActivated:!1}}>
            <${a} .choiceValue=${10}>Item 1</${a}>
            <${a} .choiceValue=${20}>Item 2</${a}>
          </${i}>
        `),{_overlayCtrl:n,_invokerNode:u}=r(e);t(n.config.isActivated).to.be.false,t(n.__hasSetup).to.be.false,t(u.getAttribute("aria-expanded")).to.equal(h?null:"false")}),it("sets and removes the button role and aria attributes on change of singleOption",async()=>{let e=await p(c`
          <${i}>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)}>Item 2</${a}>
          </${i}>
        `),{_invokerNode:n}=r(e);t(n.hasAttribute("role")).to.be.true,t(n.hasAttribute("aria-haspopup")).to.be.true,t(n.hasAttribute("aria-expanded")).to.equal(!h),e.singleOption=!0,await e.updateComplete,t(n.hasAttribute("role")).to.be.false,t(n.hasAttribute("aria-haspopup")).to.be.false,t(n.hasAttribute("aria-expanded")).to.be.false,e.singleOption=!1,await e.updateComplete,t(n.hasAttribute("role")).to.be.true,t(n.hasAttribute("aria-haspopup")).to.be.true,t(n.hasAttribute("aria-expanded")).to.equal(!h)}),it("updates the invoker when the selected element is the same but the modelValue was updated asynchronously",async()=>{if(le){let w=await p(c`
            <${i}>
              <${a} checked .choiceValue=${o("red")}>Red</${a}>
              <${a} .choiceValue=${o("blue")}>Blue</${a}>
            </${i}>
          `),{_invokerNode:E}=r(w),_=w.formElements[0];await E.updateComplete,t(I(E)).to.equal("Red"),_.modelValue={value:o("teal"),checked:!0},await w.updateComplete,await E.updateComplete,t(E.selectedElement).to.equal(_),t(I(E)).to.equal("Teal");return}let e=z(class extends ie{render(){return c`${this.modelValue.value}`}createRenderRoot(){return this}}),n=L(e),u=await ee(c`<${n} checked .choiceValue=${10}></${n}>`),b=await p(c`
          <${i}>
            ${u}
            <${n} .choiceValue=${20}></${n}>
          </${i}>
        `),{_invokerNode:m}=r(b),y=m.shadowRoot.firstElementChild;t(y.textContent).to.equal("10"),u.modelValue={value:30,checked:!0},await b.updateComplete,t(y.textContent).to.equal("30")}),it.skip("inherits the content width including arrow width",async()=>{let e=await p(c`
          <${i}>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(10)}>Item 2 with long label</${a}>
          </${i}>
        `);e.opened=!0;let n=e.formElements;await e.updateComplete;let{_invokerNode:u,_inputNode:b}=r(e);t(u.clientWidth).to.equal(n[1].clientWidth);let m=document.createElement(q);m.choiceValue=o(30),m.textContent="30 with longer label",b.appendChild(m),await e.updateComplete,t(u.clientWidth).to.equal(n[2].clientWidth),b.removeChild(m),await e.updateComplete,t(u.clientWidth).to.equal(n[1].clientWidth)})}),describe("overlay",()=>{it("should be closed by default",async()=>{let e=await p(c` <${i}></${i}> `);t(e.opened).to.be.false}),it("shows/hides the listbox via opened attribute",async()=>{let e=await p(c` <${i}></${i}> `),{_overlayCtrl:n}=r(e);e.opened=!0,await e.updateComplete,t(n.isShown).to.be.true,e.opened=!1,await e.updateComplete,await e.updateComplete,t(n.isShown).to.be.false}),it("syncs opened state with overlay shown",async()=>{let e=await p(c` <${i} .opened=${!0}></${i}> `),{_overlayCtrl:n}=r(e),u=await ee("<button>somewhere</button>");t(e.opened).to.be.true,fe(u),await re(0),t(e.opened).to.equal(!f),e.opened&&await n.hide(),t(e.opened).to.be.false}),it("will focus the listbox on open and invoker on close",async()=>{let e=await p(c` <${i}></${i}> `),{_overlayCtrl:n,_listboxNode:u,_invokerNode:b}=r(e);await n.show(),await e.updateComplete,t(M(u)).to.be.true,t(M(b)).to.be.false,e.opened=!1,await e.updateComplete,await e.updateComplete,t(M(u)).to.be.false,t(M(b)).to.be.true}),it("opens the listbox with checked option as active",async()=>{let e=await p(c`
          <${i}>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)} checked>Item 2</${a}>
          </${i}>
        `),{_overlayCtrl:n}=r(e);await n.show(),await e.updateComplete;let u=e.formElements;t(u[1].active).to.be.true,t(u[1].checked).to.be.true}),it("stays closed on click if it is disabled or readonly or has a single option",async()=>{let e=await p(c`
          <${i} readonly>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)} checked>Item 2</${a}>
          </${i}>
        `),{_invokerNode:n}=r(e),u=await p(c`
          <${i} disabled>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)} checked>Item 2</${a}>
          </${i}>
        `),{_invokerNode:b}=r(u),m=await p(c`
          <${i}>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
          </${i}>
        `),{_invokerNode:y}=r(m);n.click(),await e.updateComplete,t(e.opened).to.be.false,b.click(),await u.updateComplete,t(u.opened).to.be.false,y.click(),await m.updateComplete,t(m.opened).to.be.false}),it("stays closed with [ArrowUp] or [ArrowDown] key in readonly mode or has a single option",async()=>{let e=await p(c`
          <${i} readonly>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)} checked>Item 2</${a}>
          </${i}>
        `),n=await p(c`
          <${i}>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
          </${i}>
        `);e.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowDown"})),t(e.opened).to.be.false,e.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowUp"})),t(e.opened).to.be.false,n.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowDown"})),t(n.opened).to.be.false,n.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowUp"})),t(n.opened).to.be.false}),it("sets inheritsReferenceWidth to min by default",async()=>{let e=await p(c`
          <${i} name="favoriteColor" label="Favorite color">
            <${a} .choiceValue=${o("red")}>Red</${a}>
            <${a} .choiceValue=${o("hotpink")}>Hotpink</${a}>
            <${a} .choiceValue=${o("teal")}>Teal</${a}>
          </${i}>
        `),{_overlayCtrl:n}=r(e);t(n.inheritsReferenceWidth).to.equal(h?"none":"min"),e.opened=!0,await e.updateComplete,t(n.inheritsReferenceWidth).to.equal(h?"none":"min")}),it("should override the inheritsWidth prop when no default selected feature is used",async()=>{let e=await p(c`
          <${i} name="favoriteColor" label="Favorite color" has-no-default-selected>
            <${a} .choiceValue=${o("red")}>Red</${a}>
            <${a} .choiceValue=${o("hotpink")}>Hotpink</${a}>
            <${a} .choiceValue=${o("teal")}>Teal</${a}>
          </${i}>
        `),{_overlayCtrl:n}=r(e);n.updateConfig({inheritsReferenceWidth:"full"}),e._initialInheritsReferenceWidth="full",t(n.inheritsReferenceWidth).to.equal("full"),e.opened=!0,await e.updateComplete,t(n.inheritsReferenceWidth).to.equal(l),e.modelValue=o("hotpink"),e.opened=!1,await e.updateComplete,await e.updateComplete,e.opened=!0,await e.updateComplete,await e.updateComplete,await n._showComplete,t(n.inheritsReferenceWidth).to.equal(s)}),it("should have singleOption only if there is exactly one option",async()=>{let e=await p(c`
          <${i}>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)}>Item 2</${a}>
          </${i}>
        `),{_inputNode:n,_invokerNode:u}=r(e);t(e.singleOption).to.be.false,t(u.singleOption).to.be.false;let b=e.formElements[0];b.parentNode.removeChild(b),e.requestUpdate(),await e.updateComplete,t(e.singleOption).to.be.true,t(u.singleOption).to.be.true;let m=document.createElement(q);m.choiceValue=o(30),n.appendChild(m),e.requestUpdate(),await e.updateComplete,t(e.singleOption).to.be.false,t(u.singleOption).to.be.false}),it("should have singleOption only if one option and no hasNoDefaultSelected",async()=>{let e=await p(c`
          <${i} has-no-default-selected>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
          </${i}>
        `),{_invokerNode:n}=r(e);t(e.singleOption).to.be.false,t(n.singleOption).to.be.false}),it("adds/removes the autofocus attribute to/from _listboxNode",async()=>{let e=await p(c` <${i}></${i}> `),{_listboxNode:n}=r(e);t(n.hasAttribute("autofocus")).to.be.false,e.opened=!0,await e.updateComplete,t(n.hasAttribute("autofocus")).to.be.true,e.opened=!1,await e.updateComplete,await e.updateComplete,t(n.hasAttribute("autofocus")).to.be.false}),it("adds focus to element with [role=listbox] when trapsKeyboardFocus is true",async()=>{let e=await p(c`
          <${i} .config=${{trapsKeyboardFocus:!0}}></${i}>
        `),{_listboxNode:n}=r(e);t(M(n)).to.be.false,e.opened=!0,await e.updateComplete,t(M(n)).to.be.true,e.opened=!1,await e.updateComplete,await e.updateComplete,t(M(n)).to.be.false})}),describe("interaction-mode",()=>{it("allows to specify an interaction-mode which determines other behaviors",async()=>{let e=await p(c`
          <${i} interaction-mode="mac"> </${i}>
        `);t(e.interactionMode).to.equal("mac")})}),describe("Keyboard navigation",()=>{it("opens the listbox with [Enter] key via click handler",async()=>{let e=await p(c` <${i}> </${i}> `),{_invokerNode:n}=r(e);n.click(),await re(0),t(e.opened).to.be.true}),it("opens the listbox with [ ](Space) key via click handler",async()=>{let e=await p(c` <${i}> </${i}> `),{_invokerNode:n}=r(e);n.click(),await re(0),t(e.opened).to.be.true}),it("closes the listbox with [Escape] key once opened",async()=>{let e=await p(c` <${i} opened> </${i}> `),{_listboxNode:n}=r(e);n.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape"})),t(e.opened).to.be.false}),it("closes the listbox with [Tab] key once opened",async()=>{let e=await p(c` <${i} opened> </${i}> `),{_listboxNode:n}=r(e);n.dispatchEvent(new KeyboardEvent("keydown",{key:"Tab"})),t(e.opened).to.equal(ce)}),it("does not close the listbox with [Tab] key once opened when trapsKeyboardFocus is true",async()=>{let e=await p(c`
          <${i} opened .config=${{trapsKeyboardFocus:!0}}> </${i}>
        `),{_listboxNode:n}=r(e);n.dispatchEvent(new KeyboardEvent("keydown",{key:"Tab"})),t(e.opened).to.be.true})}),describe("Mouse navigation",()=>{it("opens the listbox via click on invoker",async()=>{let e=await p(c` <${i}> </${i}> `);t(e.opened).to.be.false;let{_invokerNode:n}=r(e);n.click(),await ge(),t(e.opened).to.be.true}),it("closes the listbox when an option gets clicked",async()=>{let e=await p(c`
          <${i} opened>
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
          </${i}>
        `);t(e.opened).to.be.true,e.formElements[0].click(),t(e.opened).to.be.false})}),describe("Keyboard navigation Windows",()=>{it("closes the listbox with [Enter] key once opened",async()=>{let e=await p(c` <${i} opened> </${i}> `),{_listboxNode:n}=r(e);n.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter"})),t(e.opened).to.be.false})}),describe("Keyboard navigation Mac",()=>{it("checks active item and closes the listbox with [Enter] key via click handler once opened",async()=>{let e=await p(c`
          <${i} opened interaction-mode="mac">
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)}>Item 2</${a}>
          </${i}>
        `),{_listboxNode:n}=r(e);e.activeIndex=1,t(e.checkedIndex).to.equal(0),n.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter"})),t(e.opened).to.be.false,t(e.checkedIndex).to.equal(1)}),it("opens the listbox with [ArrowUp] key",async()=>{let e=await p(c`
          <${i} interaction-mode="mac"> </${i}>
        `);e.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowUp"})),await e.updateComplete,t(e.opened).to.be.true}),it("opens the listbox with [ArrowDown] key",async()=>{let e=await p(c`
          <${i} interaction-mode="mac"> </${i}>
        `);e.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowDown"})),await e.updateComplete,t(e.opened).to.be.true})}),describe("Accessibility",()=>{it("has the right references to its inner elements",async()=>{let e=await p(c`
          <${i} label="age">
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)}>Item 2</${a}>
          </${i}>
        `),{_invokerNode:n,_feedbackNode:u,_labelNode:b,_helpTextNode:m}=r(e);t(n.getAttribute("aria-labelledby")).to.contain(b.id),t(n.getAttribute("aria-labelledby")).to.contain(n.id),t(n.getAttribute("aria-describedby")).to.contain(m.id),t(n.getAttribute("aria-describedby")).to.contain(u.id),t(n.getAttribute("aria-haspopup")).to.equal("listbox")}),it("notifies when the listbox is expanded or not",async()=>{let e=await p(c`
          <${i}>
            ${ce?c`<${a} .choiceValue=${o("red")}>Red</${a}>
                  <${a} .choiceValue=${o("blue")}>Blue</${a}>`:j}
          </${i}>
        `),{_invokerNode:n,_overlayCtrl:u}=r(e);t(n.getAttribute("aria-expanded")).to.equal(h?null:"false"),e.opened=!0,await u._showComplete,await S(()=>n.getAttribute("aria-expanded")===(h?null:"true")),t(n.getAttribute("aria-expanded")).to.equal(h?null:"true"),h&&t(u.contentNode.getAttribute("aria-modal")).to.equal("true")})}),describe("Use cases",()=>{it("keeps showing the selected item after a new item has been added in the selectedIndex position",async()=>{let e=z(class extends ne{static get properties(){return{colorList:Array}}constructor(){super(),this.colorList=[{label:"Red",value:"red",checked:!1},{label:"Hotpink",value:"hotpink",checked:!0},{label:"Teal",value:"teal",checked:!1}]}render(){return c`
                <${i} label="Favorite color" name="color">
                  ${this.colorList.map(_=>c`
                      <${a}
                        .modelValue=${{value:o(_.value),checked:_.checked}}
                        >${_.label}</${a}
                      >
                    `)}
                </${i}>
              `}}),n=L(e),b=(await p(c`
          <${n}></${n}>
        `)).shadowRoot.querySelector(d),{_invokerNode:m,_listboxNode:y}=r(b);t(b.checkedIndex).to.equal(1),t(b.modelValue).to.equal(o("hotpink")),t(m.selectedElement.modelValue.value).to.equal(o("hotpink")),typeof o("hotpink")=="string"&&t(m.selectedElement.value).to.equal(o("hotpink"));let w=document.createElement(q);w.modelValue={checked:!1,value:o("blue")},w.textContent="Blue",y.children[1].insertAdjacentElement("beforebegin",w),t(b.checkedIndex).to.equal(2),t(b.modelValue).to.equal(o("hotpink")),t(m.selectedElement.modelValue.value).to.equal(o("hotpink")),typeof o("hotpink")=="string"&&t(m.selectedElement.value).to.equal(o("hotpink"))})}),describe("Render from `lit` `cache`",()=>{describe("when `lion-option` is set by `.choiceValue` property with and no `checked` attribute",()=>{it("should display the second option",async()=>{let e=[{label:"Red",value:"red"},{label:"Blue",value:"blue"}];class n extends ne{static properties={...super.properties,activeTabIndex:{type:Number}};constructor(){super(),this.activeTabIndex=0}changeActiveTabIndex(v){this.activeTabIndex=v}render(){let v=this.changeActiveTabIndex.bind(this);return c`
                <${X}>
                  <button
                    slot="tab"
                    class="first-button"
                    @click=${()=>v(0)}
                  >
                    Info
                  </button>
                  <p slot="panel">
                    ${se(this.activeTabIndex===0?c`<${i} name="favoriteColor" label="Favorite color">
                            ${e.map(K=>c`<${a} .choiceValue="${o(K.value)}"
                                  >${K.label}</${a}
                                >`)}
                          </${i}>`:j)}
                  </p>
                  <button
                    slot="tab"
                    class="second-button"
                    @click=${()=>v(1)}
                  >
                    Work
                  </button>
                  <p slot="panel">Info page with lots of information about us.</p>
                </${X}>
              `}}let u=ee,b=z(n),m=L(b),y=await u(c`<${m}></${m}>`);await y.updateComplete;let w=y.shadowRoot,E=()=>w?.querySelector(".first-button"),_=()=>w?.querySelector(".second-button"),N=()=>{let x=w?.querySelector(d);return x?r(x)._invokerNode:void 0},B=()=>!!N()?.shadowRoot?.childNodes.length,U=()=>N()?I(N()):void 0,H=()=>{let x=w?.querySelector(d),v=x?r(x)._overlayCtrl:void 0;return!!v?.isShown&&J(v.contentNode)};await S(B),N()?.click(),await S(H);let g=w?.querySelector(d);await r(g)._overlayCtrl._showComplete,await g.updateComplete;let P=g.formElements[1];t(P,`expected two registered options, got ${g.formElements.length}`).to.exist,P.click(),t(g.opened).to.be.false,await S(()=>!H()),t(J(r(g)._overlayCtrl.contentNode)).to.be.false;let oe=U();t(oe).to.equal("Blue"),_()?.click(),await S(()=>!B()),E()?.click(),await S(B);let ae=U();t(ae).to.equal("Blue")})}),describe("when `lion-option` is set by `.choiceValue` property and `checked` attribute",()=>{it("should display the second option",async()=>{let e=[{label:"Red",value:"red",checked:!0},{label:"Blue",value:"blue",checked:!1}];class n extends ne{static properties={...super.properties,activeTabIndex:{type:Number}};constructor(){super(),this.activeTabIndex=0}changeActiveTabIndex(v){this.activeTabIndex=v}render(){let v=this.changeActiveTabIndex.bind(this);return c`
                <${X}>
                  <button
                    slot="tab"
                    class="first-button"
                    @click=${()=>v(0)}
                  >
                    Info
                  </button>
                  <p slot="panel">
                    ${se(this.activeTabIndex===0?c`<${i} name="favoriteColor" label="Favorite color">
                            ${e.map(K=>c`<${a}
                                  .choiceValue="${o(K.value)}"
                                  checked="${K.checked||j}"
                                  >${K.label}</${a}
                                >`)}
                          </${i}>`:j)}
                  </p>
                  <button
                    slot="tab"
                    class="second-button"
                    @click=${()=>v(1)}
                  >
                    Work
                  </button>
                  <p slot="panel">Info page with lots of information about us.</p>
                </${X}>
              `}}let u=ee,b=z(n),m=L(b),y=await u(c`<${m}></${m}>`);await y.updateComplete;let w=y.shadowRoot,E=()=>w?.querySelector(".first-button"),_=()=>w?.querySelector(".second-button"),N=()=>{let x=w?.querySelector(d);return x?r(x)._invokerNode:void 0},B=()=>!!N()?.shadowRoot?.childNodes.length,U=()=>N()?I(N()):void 0,H=()=>{let x=w?.querySelector(d),v=x?r(x)._overlayCtrl:void 0;return!!v?.isShown&&J(v.contentNode)};await S(B),N()?.click(),await S(H);let g=w?.querySelector(d);await r(g)._overlayCtrl._showComplete,await g.updateComplete;let P=g.formElements[1];t(P,`expected two registered options, got ${g.formElements.length}`).to.exist,P.click(),t(g.opened).to.be.false,await S(()=>!H()),t(J(r(g)._overlayCtrl.contentNode)).to.be.false;let oe=U();t(oe).to.equal("Blue"),_()?.click(),await S(()=>!B()),E()?.click(),await S(B);let ae=U();t(ae).to.equal("Blue")})}),describe("when `lion-option` is set by `.modelValue` property",()=>{it("should display the second option",async()=>{let e=[{label:"Red",value:"red",checked:!0},{label:"Blue",value:"blue",checked:!1}];class n extends ne{static properties={...super.properties,activeTabIndex:{type:Number}};constructor(){super(),this.activeTabIndex=0}changeActiveTabIndex(v){this.activeTabIndex=v}render(){let v=this.changeActiveTabIndex.bind(this);return c`
                <${X}>
                  <button
                    slot="tab"
                    class="first-button"
                    @click=${()=>v(0)}
                  >
                    Info
                  </button>
                  <p slot="panel">
                    ${se(this.activeTabIndex===0?c`<${i} name="favoriteColor" label="Favorite color">
                            ${e.map(K=>c`<${a}
                                  @model-value-changed=${ye=>{let ke=ye.target;K.checked=ke.modelValue.checked}}
                                  .modelValue=${{value:o(K.value),checked:K.checked}}
                                  >${K.label}</${a}
                                >`)}
                          </${i}>`:j)}
                  </p>
                  <button
                    slot="tab"
                    class="second-button"
                    @click=${()=>v(1)}
                  >
                    Work
                  </button>
                  <p slot="panel">Info page with lots of information about us.</p>
                </${X}>
              `}}let u=ee,b=z(n),m=L(b),y=await u(c`<${m}></${m}>`);await y.updateComplete;let w=y.shadowRoot,E=()=>w?.querySelector(".first-button"),_=()=>w?.querySelector(".second-button"),N=()=>{let x=w?.querySelector(d);return x?r(x)._invokerNode:void 0},B=()=>!!N()?.shadowRoot?.childNodes.length,U=()=>N()?I(N()):void 0,H=()=>{let x=w?.querySelector(d),v=x?r(x)._overlayCtrl:void 0;return!!v?.isShown&&J(v.contentNode)};await S(B),N()?.click(),await S(H);let g=w?.querySelector(d);await r(g)._overlayCtrl._showComplete,await g.updateComplete;let P=g.formElements[1];t(P,`expected two registered options, got ${g.formElements.length}`).to.exist,P.click(),t(g.opened).to.be.false,await S(()=>!H()),t(J(r(g)._overlayCtrl.contentNode)).to.be.false;let oe=U();t(oe).to.equal("Blue"),_()?.click(),await S(()=>!B()),E()?.click(),await S(B);let ae=U();t(ae).to.equal("Blue")})})}),describe("Teardown",()=>{it("does not throw when tearing down before the overlay controller is set up",()=>{let e=document.createElement(d);t(()=>e._teardownOverlayCtrl()).not.to.throw()}),it("correctly removes event listeners when disconnected from dom",async()=>{let e=await p(c`
          <${i} label="age">
            <${a} .choiceValue=${o(10)}>Item 1</${a}>
            <${a} .choiceValue=${o(20)}>Item 2</${a}>
          </${i}>
        `),{_overlayCtrl:n}=r(e),u=xe.spy(n,"removeEventListener");e.parentNode?.removeChild(e),t(u.callCount).to.equal(0),await e.updateComplete,t(u.callCount).to.equal(0),await e.updateComplete;let b=(m,y,w)=>!!y.filter(([E,_])=>E===m&&_===w).length;t(b("show",u.args,e.__overlayOnShow)).to.be.true,t(b("before-show",u.args,e.__overlayBeforeShow)).to.be.true,t(b("hide",u.args,e.__overlayOnHide)).to.be.true})}),describe("Subclassers",()=>{it("allows to override the type of overlay",async()=>{let e=z(class extends Z{_defineOverlay({invokerNode:y,contentNode:w,contentWrapperNode:E}){let _=new be({placementMode:"global",contentNode:w,contentWrapperNode:E,invokerNode:y});return this.addEventListener("switch",()=>{_.updateConfig({placementMode:"local"})}),_}}),n=L(e),u=await p(c`
          <${n} label="Favorite color" name="color">

              ${Array(2).map((m,y)=>c`
                  <${a} .modelValue="${{value:y,checked:!1}}"
                    >value ${y}</${a}
                  >
                `)}

          </${n}>
        `);await u.updateComplete;let{_overlayCtrl:b}=r(u);t(b.placementMode).to.equal("global"),u.dispatchEvent(new Event("switch")),t(b.placementMode).to.equal("local")}),it("supports putting a placeholder template when there is no default selection initially",async()=>{let e=z(class extends Y{_noSelectionTemplate(){return c` Please select an option.. `}}),n=z(class extends Z{get slots(){return{...super.slots,invoker:()=>document.createElement(e)}}}),u=L(n),b=await p(c`
          <${u} id="color" name="color" label="Favorite color" has-no-default-selected>

              <${a} .choiceValue=${o("red")}>Red</${a}>
              <${a} .choiceValue=${o("hotpink")} disabled>Hotpink</${a}>
              <${a} .choiceValue=${o("teal")}>Teal</${a}>

          </${u}>
        `),{_invokerNode:m}=r(b);t(m.shadowRoot.getElementById("content-wrapper")).dom.to.equal('<div id="content-wrapper">Please select an option..</div>'),t(b.modelValue).to.equal("")})})})}import{unsafeStatic as de,expect as $,triggerBlurFor as Ie,triggerFocusFor as _e,fixture as C}from"@open-wc/testing";import ue from"sinon";function te(A,O,T=""){A.dispatchEvent(new KeyboardEvent("keydown",{key:O,code:T})),A.dispatchEvent(new KeyboardEvent("keyup",{key:O,code:T}))}function R(A,O){A.forEach((T,V)=>{V===O?$(T.checked).to.be.true:$(T.checked).to.be.false})}function qe({classes:{host:A=Z,option:O=ie,options:T=$e}={},tagString:V,optionsTagString:Q,optionTagString:k,optionValue:o=h=>h,supportsEmptyOption:I=!0}={}){let h=de(F(A,V)),le=F(T,Q),f=de(le),ce=F(O,k),l=de(ce);describe("lion-select-rich interactions",()=>{describe("Scrolling active options",()=>{afterEach(()=>{ue.restore()}),it("does not scroll while typing a selection from the closed invoker",async()=>{let s=await C(c`
            <${h} interaction-mode="windows/linux">
              <${l} .choiceValue=${o("red")}>Red</${l}>
              <${l} .choiceValue=${o("teal")}>Teal</${l}>
            </${h}>
          `),d=ue.spy(Element.prototype,"scrollIntoView");te(s,"t","KeyT"),await s.updateComplete,$(s.opened).to.be.false,$(s.checkedIndex).to.equal(1),$(d.callCount).to.equal(0)}),it("scrolls the selected option on opening and the active option on keyboard navigation",async()=>{let s=await C(c`
            <${h} interaction-mode="mac">
              <${l} .choiceValue=${o(10)}>Item 1</${l}>
              <${l} .choiceValue=${o(20)} checked>Item 2</${l}>
              <${l} .choiceValue=${o(30)}>Item 3</${l}>
            </${h}>
          `),{_overlayCtrl:d,_listboxNode:i}=r(s),q=ue.spy(Element.prototype,"scrollIntoView");await d.show(),await s.updateComplete,$(s.opened).to.be.true,$(q.calledOn(s.formElements[1])).to.be.true,q.resetHistory(),te(i,"ArrowDown"),await s.updateComplete,$(s.activeIndex).to.equal(2),$(q.calledOn(s.formElements[2])).to.be.true})}),describe("Interaction mode",()=>{it("autodetects interactionMode if not defined",async()=>{let s=G.isMac;G.isMac=!0;let d=await C(c`
            <${h}><${l} .choiceValue=${o(10)}>Item 1</${l}></${h}>
          `);$(d.interactionMode).to.equal("mac");let i=await C(c`
            <${h} interaction-mode="windows/linux"
              ><${l} .choiceValue=${o(10)}>Item 1</${l}></${h}
            >
          `);$(i.interactionMode).to.equal("windows/linux"),G.isMac=!1;let q=await C(c`
            <${h}><${l} .choiceValue=${o(10)}>Item 1</${l}></${h}>
          `);$(q.interactionMode).to.equal("windows/linux");let a=await C(c`
            <${h} interaction-mode="mac"
              ><${l} .choiceValue=${o(10)}>Item 1</${l}></${h}
            >
          `);$(a.interactionMode).to.equal("mac"),G.isMac=s}),it("derives selectionFollowsFocus and navigateWithinInvoker from interactionMode",async()=>{let s=await C(c`
            <${h} interaction-mode="windows/linux"
              ><${l} .choiceValue=${o(10)}>Item 1</${l}></${h}
            >
          `);$(s.selectionFollowsFocus).to.be.true,$(s.navigateWithinInvoker).to.be.true;let d=await C(c`
            <${h} interaction-mode="mac"
              ><${l} .choiceValue=${o(10)}>Item 1</${l}></${h}
            >
          `);$(d.selectionFollowsFocus).to.be.false,$(d.navigateWithinInvoker).to.be.false})}),describe("Invoker Keyboard navigation Mac",()=>{it("opens dropdown with [ArrowDown] [ArrowUp] keys or navigates through the listbox options",async()=>{let s=await C(c`
            <${h} interaction-mode="mac">
              <${f} slot="input">
                <${l} .choiceValue=${o(10)}>Item 1</${l}>
                <${l} .choiceValue=${o(20)}>Item 2</${l}>
                <${l} .choiceValue=${o(30)}>Item 3</${l}>
              </${f}>
            </${h}>
          `),d=s.formElements;$(s.checkedIndex).to.equal(0),R(d,0),s.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowDown"})),$(s.opened).to.be.true,$(s.checkedIndex).to.equal(0),R(d,0),s.opened=!1,s.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowUp"})),$(s.opened).to.be.true,$(s.checkedIndex).to.equal(0),R(d,0)}),it("does not open dropdown with [ArrowLeft] [ArrowRight] keys or navigates through the listbox options",async()=>{let s=await C(c`
            <${h} interaction-mode="mac">
              <${f} slot="input">
                <${l} .choiceValue=${o(10)}>Item 1</${l}>
                <${l} .choiceValue=${o(20)}>Item 2</${l}>
                <${l} .choiceValue=${o(30)}>Item 3</${l}>
              </${f}>
            </${h}>
          `),d=s.formElements;$(s.checkedIndex).to.equal(0),R(d,0),s.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowLeft"})),$(s.opened).to.be.false,$(s.checkedIndex).to.equal(0),R(d,0),s.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowRight"})),$(s.opened).to.be.false,$(s.checkedIndex).to.equal(0),R(d,0)}),it("checks a value with [character] keys while listbox unopened",async()=>{let s=await C(c`
            <${h} interaction-mode="mac">
              <${f} slot="input">
                <${l} .choiceValue=${o("red")}>Red</${l}>
                <${l} .choiceValue=${o("teal")}>Teal</${l}>
                <${l} .choiceValue=${o("turquoise")}>Turquoise</${l}>
              </${f}>
            </${h}>
          `);te(s,"t","KeyT"),$(s.checkedIndex).to.equal(1),te(s,"u","KeyU"),$(s.checkedIndex).to.equal(2)})}),describe("Invoker Keyboard navigation Windows/Linux",()=>{it("navigation through list with [ArrowDown] [ArrowUp] keys checks the option while listbox unopened",async()=>{let s,d=await C(c`
            <${h}
              interaction-mode="windows/linux"
              @model-value-changed="${q=>{s=q.detail.isTriggeredByUser}}"
            >
              <${f} slot="input">
                <${l} .choiceValue=${o(10)}>Item 1</${l}>
                <${l} .choiceValue=${o(20)}>Item 2</${l}>
                <${l} .choiceValue=${o(30)}>Item 3</${l}>
              </${f}>
            </${h}>
          `),i=d.formElements;$(d.checkedIndex).to.equal(0),R(i,0),d.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowDown"})),$(d.checkedIndex).to.equal(1),R(i,1),$(s).to.be.true,s=!1,d.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowUp"})),$(d.checkedIndex).to.equal(0),R(i,0),$(s).to.be.true}),it("navigation through list with [ArrowLeft] [ArrowRight] keys checks the option while listbox unopened",async()=>{let s,d=await C(c`
            <${h}
              interaction-mode="windows/linux"
              @model-value-changed="${q=>{s=q.detail.isTriggeredByUser}}"
            >
              <${f} slot="input">
                <${l} .choiceValue=${o(10)}>Item 1</${l}>
                <${l} .choiceValue=${o(20)}>Item 2</${l}>
                <${l} .choiceValue=${o(30)}>Item 3</${l}>
              </${f}>
            </${h}>
          `),i=d.formElements;$(d.checkedIndex).to.equal(0),R(i,0),d.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowRight"})),$(d.checkedIndex).to.equal(1),R(i,1),$(s).to.be.true,s=!1,d.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowLeft"})),$(d.checkedIndex).to.equal(0),R(i,0),$(s).to.be.true}),it("checks a value with [character] keys while listbox unopened",async()=>{let s=await C(c`
            <${h} interaction-mode="windows/linux">
              <${f} slot="input">
                <${l} .choiceValue=${o("red")}>Red</${l}>
                <${l} .choiceValue=${o("teal")}>Teal</${l}>
                <${l} .choiceValue=${o("turquoise")}>Turquoise</${l}>
              </${f}>
            </${h}>
          `);te(s,"t","KeyT"),$(s.checkedIndex).to.equal(1),te(s,"u","KeyU"),$(s.checkedIndex).to.equal(2)})}),describe("Disabled",()=>{it("invoker cannot be focused if disabled",async()=>{let s=await C(c`
            <${h} disabled>
              <${f} slot="input"></${f}>
            </${h}>
          `),{_invokerNode:d}=r(s);$(d.tabIndex).to.equal(-1)}),it("cannot be opened via click if disabled",async()=>{let s=await C(c`
            <${h} disabled>
              <${f} slot="input"></${f}>
            </${h}>
          `),{_invokerNode:d,_overlayCtrl:i}=r(s);d.click(),await i._showComplete,$(s.opened).to.be.false}),it("reflects disabled attribute to invoker",async()=>{let s=await C(c`
            <${h} disabled>
              <${f} slot="input"></${f}>
            </${h}>
          `),{_invokerNode:d}=r(s);$(d.hasAttribute("disabled")).to.be.true,s.removeAttribute("disabled"),await s.updateComplete,$(d.hasAttribute("disabled")).to.be.false})}),describe("Interaction states",()=>{it("becomes touched if blurred once",async()=>{let s=await C(c`
            <${h}>
              <${f} slot="input">
                <${l} .choiceValue=${o(10)}>Item 1</${l}>
                <${l} .choiceValue=${o(20)}>Item 2</${l}>
              </${f}>
            </${h}>
          `),{_invokerNode:d}=r(s);$(s.touched).to.be.false,await _e(d),await Ie(d),$(s.touched).to.be.true})}),describe("Accessibility",()=>{it('sets [aria-invalid="true"] to "._invokerNode" when there is an error',async()=>{let s=await C(c`
            <${h} .validators=${[new pe]} ?has-no-default-selected=${!I}>
              <${f} slot="input">
                ${I?c`<${l} .choiceValue=${null}>Please select a value</${l}>`:j}
                <${l} .modelValue=${{value:o(10),checked:!0}}>Item 1</${l}>
              </${f}>
            </${h}>
          `),{_invokerNode:d}=r(s),i=s.formElements;await s.feedbackComplete,await s.updateComplete,$(d.getAttribute("aria-invalid")).to.equal("false"),I?i[0].checked=!0:s.clear(),await s.feedbackComplete,await s.updateComplete,$(d.getAttribute("aria-invalid")).to.equal("true"),i[I?1:0].checked=!0,await s.feedbackComplete,await s.updateComplete,$(d.getAttribute("aria-invalid")).to.equal("false")})})})}import{unsafeStatic as Ee,defineCE as Se,expect as D,fixture as W}from"@open-wc/testing";function Ae({classes:{host:A=Y}={},tagString:O,configureSelectedElement:T=()=>{},assertSelectedContent:V=(k,o)=>{o==="text"?D(k._contentWrapperNode).lightDom.to.equal("just textContent"):D(k._contentWrapperNode).lightDom.to.equal("Textnode<h2>I am</h2><p>2 lines</p>",{ignoreAttributes:["class"]})},getAfterElement:Q=k=>k.shadowRoot?.querySelector('slot[name="after"]')??null}={}){let k=Ee(F(A,O));describe("lion-select-invoker",()=>{it("should behave as a button",async()=>{let o=await W(c`<${k}></${k}>`);D(o instanceof he).to.be.true}),it("renders invoker info based on selectedElement child elements",async()=>{let o=await W(c`<${k}></${k}>`);o.selectedElement=await W('<div class="option">Textnode<h2>I am</h2><p>2 lines</p></div>'),T(o.selectedElement,"children"),await o.updateComplete,V(o,"children")}),it("renders invoker info based on selectedElement textContent",async()=>{let o=await W(c`<${k}></${k}>`);o.selectedElement=await W('<div class="option">just textContent</div>'),T(o.selectedElement,"text"),await o.updateComplete,V(o,"text")}),it('has tabindex="0"',async()=>{let o=await W(c`<${k}></${k}>`);D(o.tabIndex).to.equal(0),D(o.getAttribute("tabindex")).to.equal("0")}),it("should not render after slot when singleOption is true",async()=>{let o=await W(c` <${k} .singleOption="${!0}"></${k}> `);D(Q(o)).to.not.exist}),it("should render after slot when singleOption is not true",async()=>{let o=await W(c`<${k}></${k}>`);D(Q(o)).to.exist}),describe("Subclassers",()=>{it("supports a custom _contentTemplate",async()=>{let o=Se(class extends Y{_contentTemplate(){return this.selectedElement&&this.selectedElement.textContent==="cat"?c`cat selected `:"no valid selection"}}),I=await W(`<${o}></${o}>`);I.selectedElement=await W('<div class="option">cat</div>'),await I.updateComplete,D(I._contentWrapperNode).lightDom.to.equal("cat selected"),I.selectedElement=await W('<div class="option">dog</div>'),await I.updateComplete,D(I._contentWrapperNode).lightDom.to.equal("no valid selection")})})})}export{Ae as runSelectInvokerSuite,qe as runSelectRichInteractionSuite,Ce as runSelectRichSuite};
