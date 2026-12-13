import{a as G}from"../../../../chunks/chunk-LT33TTI6.js";import"../../../../chunks/chunk-YWSVDPVV.js";import{a as L}from"../../../../chunks/chunk-MM2ULX4C.js";import{a as r}from"../../../../chunks/chunk-J2VZFOXO.js";import{a as z}from"../../../../chunks/chunk-IQP4ULSK.js";import{b as j}from"../../../../chunks/chunk-AU2CKKHT.js";import{d as q}from"../../../../chunks/chunk-6FW5MVED.js";import{d as R}from"../../../../chunks/chunk-AECLYKFR.js";import"../../../../chunks/chunk-MA6OCSSP.js";import"../../../../chunks/chunk-KSBJSVXJ.js";import"../../../../chunks/chunk-ABPV33IS.js";import{b as S,q as I}from"../../../../chunks/chunk-PFY2UBZS.js";import"../../../../chunks/chunk-HNG43TKY.js";import"../../../../chunks/chunk-X5F65XKF.js";import"../../../../chunks/chunk-XZBM657I.js";import"../../../../chunks/chunk-5G3K6R3U.js";import"../../../../chunks/chunk-47RFO7VT.js";import{e as W,f as F}from"../../../../chunks/chunk-RA3L3DEB.js";import"../../../../chunks/chunk-JK7PRD3U.js";import"../../../../chunks/chunk-G7OXZUGX.js";import"../../../../chunks/chunk-MUI3SEJC.js";import{h as H,k as X}from"../../../../chunks/chunk-D2G323VL.js";import{sendKeys as J}from"@web/test-runner-commands";function p(y){return{...G(y),_invokerNode:y._invokerNode,_overlayCtrl:y._overlayCtrl,_comboboxNode:y._comboboxNode,_inputNode:y._inputNode,_listboxNode:y._listboxNode,_selectionDisplayNode:y._selectionDisplayNode,_activeDescendantOwnerNode:y._activeDescendantOwnerNode,_ariaVersion:y._ariaVersion}}async function u(y,g){let{_inputNode:m}=p(y);m.value="",m.focus(),await J({type:g})}function w(y,g){y.dispatchEvent(new KeyboardEvent("keydown",{key:g})),y.dispatchEvent(new KeyboardEvent("keyup",{key:g}))}async function $(y,g){let{_inputNode:m}=p(y);m.dispatchEvent(new Event("focusin",{bubbles:!0}));let b=m.selectionStart||0;for(let A of g)await new Promise(B=>{let _=m.selectionStart||0,C=m.selectionEnd||0,N=_!==C;A==="Backspace"||A==="Delete"?N?(m.value=m.value.slice(0,_)+m.value.slice(C),b=_):b>0&&A==="Backspace"?(m.value=m.value.slice(0,b-1)+m.value.slice(b),b-=1):b<m.value.length&&A==="Delete"&&(m.value=m.value.slice(0,b)+m.value.slice(b+1)):N?(m.value=m.value.slice(0,_)+A+m.value.slice(C),b=_+A.length):(m.value=m.value.slice(0,b)+A+m.value.slice(b),b+=1),w(m,A),m.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),y.updateComplete.then(()=>{B()})})}function d(y){return y.formElements.filter(b=>b.getAttribute("aria-hidden")!=="true").map(b=>b.value)}import{defineCE as f,expect as t,fixture as h,unsafeStatic as k,waitUntil as T}from"@open-wc/testing";import{sendKeys as M}from"@web/test-runner-commands";import P from"sinon";function Q({classes:y={},tagString:g,optionTagString:m,configureOption:b,showAllOnEmptyByDefault:A=!1,displaysOptionLabel:B=!1,opensOnInputClick:_=!1,getOptionTextNode:C=U=>U,supportsRichOptionContent:N=!0}={}){let U=z(y.host,g,q),D=z(y.option,m,R),o={host:k(U),option:k(D)};function a(e){return j(i=>{i&&b?.(i,e)})}async function v({autocomplete:e,matchMode:i,disabled:c,readonly:l}={}){let n=await h(r`
        <${o.host} label="Search" name="foo">
          <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
          <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
          <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
          <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
        </${o.host}>
      `);return e&&(n.autocomplete=e),i&&(n.matchMode=i),c&&(n.disabled=c),l&&(n.readOnly=l),await n.updateComplete,[n,n.formElements]}describe("lion-combobox",()=>{describe("Rendering on API change",()=>{it("renders when options changed",async()=>{let e=[{id:"1",label:"Apple"},{id:"2",label:"Artichoke"},{id:"3",label:"Asparagus"},{id:"4",label:"Banana"},{id:"5",label:"Pineapple"}];class i extends X{static properties={...super.properties,entries:{type:Array}};constructor(){super(),this.entries=e}render(){return r`<${o.host} name="foo" .showAllOnEmpty=${!1}>
              ${this.entries.map(E=>r`<${o.option} ${a(`${E.label}`)} .choiceValue="${E.id}">${E.label}</${o.option}>`)}
            </${o.host}>`}}let c=f(i),l=k(c),n=await h(r`<${l}></${l}>`),s=n.shadowRoot?.querySelector(U);await T(()=>p(s)._listboxNode?.querySelectorAll(D).length===e.length),n.entries=[{id:"4",label:"Banana"}],await n.updateComplete,await T(()=>p(s)._listboxNode?.querySelectorAll(D).length===n.entries.length&&n.shadowRoot?.querySelector(D)?.textContent==="Banana");let V=n.shadowRoot?.querySelectorAll(D);t(V?.length).to.equal(n.entries.length);let x=V?.item(0);t(x?.textContent).to.equal("Banana")})}),describe("Options visibility",()=>{it("updates options when text in input node is cleared after typing something",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),i=e.formElements,c=()=>i.filter(n=>n.getAttribute("aria-hidden")!=="true");async function l(){await u(e,"c"),await e.updateComplete,t(c().length).to.equal(4,`autocompleteMode is ${e.autocomplete}`),await $(e,["Backspace","Backspace"]),await e.updateComplete,t(c().length).to.equal(A?4:0,`autocompleteMode is ${e.autocomplete}`)}e.autocomplete="none",await l(),e.autocomplete="list",await l(),e.autocomplete="inline",await l(),e.autocomplete="both",await l()}),it("updates visible options on reset()",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),i=e.formElements,c=()=>i.filter(l=>l.style.display!=="none");await u(e,"cha"),await e.updateComplete,t(c().length).to.equal(1),e.reset(),await e.updateComplete,t(c().length).to.equal(A?4:0)}),it("shows all options on reset() when showAllOnEmpty is set to true and overlay was open",async()=>{let e=await h(r`
            <${o.host} name="foo" show-all-on-empty>
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),i=e.formElements,c=()=>i.filter(l=>l.getAttribute("aria-hidden")!=="true");await u(e,"cha"),await e.updateComplete,t(c().length).to.equal(1),t(e.opened).to.be.true,e.reset(),await e.updateComplete,t(c().length).to.equal(4)}),it("hides listbox on click/enter (when multiple-choice is false)",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_listboxNode:i}=p(e);async function c(){return await u(e,"ch"),e.updateComplete}await c(),t(e.opened).to.be.true;let l=e.formElements.filter(n=>n.style.display!=="none");l[0].click(),t(e.opened).to.be.false,await c(),t(e.opened).to.be.true,e.activeIndex=e.formElements.indexOf(l[0]),w(i,"Enter"),await e.updateComplete,t(e.opened).to.be.false}),describe('With ".showAllOnEmpty"',()=>{it("keeps showing options when text in input node is cleared after typing something",async()=>{let e=await h(r`
              <${o.host} name="foo" autocomplete="list" show-all-on-empty>
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
            `),i=e.formElements,c=()=>i.filter(n=>n.getAttribute("aria-hidden")!=="true");async function l(){await u(e,"c"),await e.updateComplete,t(c().length).to.equal(4),await u(e,""),await e.updateComplete,t(c().length).to.equal(i.length)}e.autocomplete="none",await l(),e.autocomplete="list",await l(),e.autocomplete="inline",await l(),e.autocomplete="both",await l()}),it("shows overlay on click",async()=>{let e=await h(r`
              <${o.host} name="foo" .showAllOnEmpty="${!0}">
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
            `),{_inputNode:i}=p(e);t(e.opened).to.be.false,i.dispatchEvent(new Event("click",{bubbles:!0,composed:!0})),await e.updateComplete,t(e.opened).to.be.true}),it("hides overlay on [Escape] after being opened",async()=>{let e=await h(r`
              <${o.host} name="foo" .showAllOnEmpty="${!0}" opened>
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
            `);await e.updateComplete;let{_inputNode:i}=p(e);i.dispatchEvent(new KeyboardEvent("keyup",{key:"Escape"})),await e.updateComplete,t(e.opened).to.be.false}),it("hides listbox on click/enter (when multiple-choice is false)",async()=>{let e=await h(r`
              <${o.host} name="foo" .showAllOnEmpty="${!0}">
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
            `),{_listboxNode:i,_inputNode:c}=p(e);async function l(){return await u(e,"ch"),e.updateComplete}if((()=>{let V=navigator.userAgent.toLowerCase();return V.indexOf("safari")!==-1&&V.indexOf("chrome")===-1})())return;await l(),t(e.opened).to.be.true;let s=e.formElements.filter(V=>V.style.display!=="none");s[0].click(),await e.updateComplete,t(e.opened).to.be.false,c.value="",c.blur(),await l(),await e.updateComplete,e.activeIndex=e.formElements.indexOf(s[0]),w(i,"Enter"),t(e.opened).to.be.false})})}),describe("Structure",()=>{it("has a listbox node",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Item 1")} .choiceValue="${"10"}" checked>Item 1</${o.option}>
              <${o.option} ${a("Item 2")} .choiceValue="${"20"}">Item 2</${o.option}>
            </${o.host}>
          `),{_listboxNode:i}=p(e);t(i).to.exist,t(e.querySelector("[role=listbox]")).to.equal(i)}),it("has a textbox element",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Item 1")} .choiceValue="${"10"}" checked>Item 1</${o.option}>
              <${o.option} ${a("Item 2")} .choiceValue="${"20"}">Item 2</${o.option}>
            </${o.host}>
          `),{_comboboxNode:i}=p(e);t(i).to.exist,t(e.querySelector("[role=combobox]")).to.equal(i)}),it('has validator "MatchesOption" applied by default',async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Item 1")} .choiceValue="${"10"}" checked>Item 1</${o.option}>
              <${o.option} ${a("Item 2")} .choiceValue="${"20"}">Item 2</${o.option}>
            </${o.host}>
          `);await u(e,"30"),await e.updateComplete,t(e.hasFeedbackFor).to.include("error"),t(e.validationStates).to.have.property("error"),t(e.validationStates.error).to.have.property("MatchesOption")}),it("keeps slottable provided in `slots` getter as direct host child",async()=>{class e extends W(q){get slots(){return{...super.slots,_lazyRenderedSlot:()=>({template:this.renderSlot?r`<span id="lazyRenderedSlotId">(Optional)</span>`:r`${H}`,renderAsDirectHostChild:!0})}}_labelTemplate(){return r`
              <div class="form-field__label">
                <slot name="label"></slot>
                <slot name="_lazyRenderedSlot"></slot>
                <slot></slot>
              </div>
            `}constructor(){super(),this.renderSlot=!1}}let i=f(e),c=k(i),l=await h(r`
            <${c} label="my label">
              <${o.option} ${a("one")} .choiceValue="${"1"}">${"one"}</${o.option}>
            </${c}>
          `);await l.registrationComplete,l.renderSlot=!0,await l.updateComplete;let n=l.querySelector("#lazyRenderedSlotId");t(n?.parentElement===l).to.be.true})}),describe("Values",()=>{it("syncs modelValue with textbox",async()=>{let e=await h(r`
            <${o.host} name="foo" .modelValue="${"10"}">
              <${o.option} ${a("Item 1")} .choiceValue="${"10"}" checked>Item 1</${o.option}>
              <${o.option} ${a("Item 2")} .choiceValue="${"20"}">Item 2</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);t(i.value).to.equal(B?"Item 1":"10"),e.modelValue="20",await e.updateComplete,t(i.value).to.equal(B?"Item 2":"20")}),it("sets modelValue to Unparseable if no option is selected",async()=>{let e=await h(r`
            <${o.host} name="foo" .modelValue="${"Artichoke"}">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);t(e.modelValue).to.equal("Artichoke"),t(e.formElements[0].checked).to.be.true,e.setCheckedIndex(-1),e.__shouldAutocompleteNextUpdate=!0,await e.updateComplete,t(e.modelValue instanceof S).to.be.true,t(e.modelValue.viewValue).to.equal("Artichoke"),t(e.formElements[0].checked).to.be.false,e.setCheckedIndex(-1),i.value="Foo",e.__shouldAutocompleteNextUpdate=!0,await e.updateComplete,t(e.modelValue instanceof S).to.be.true,t(e.modelValue.viewValue).to.equal("Foo"),t(e.formElements[0].checked).to.be.false,e.setCheckedIndex(0),e.__shouldAutocompleteNextUpdate=!0,await e.updateComplete,t(e.modelValue instanceof S).to.be.false,t(e.modelValue).to.equal("Artichoke"),t(e.formElements[0].checked).to.be.true}),it("sets modelValue to _inputNode.value if no option is selected when requireOptionMatch is false",async()=>{let e=await h(r`
            <${o.host} name="foo" .modelValue="${"Artichoke"}" .requireOptionMatch="${!1}">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);t(e.modelValue).to.equal("Artichoke"),t(e.formElements[0].checked).to.be.true,e.setCheckedIndex(-1),e.__shouldAutocompleteNextUpdate=!0,await e.updateComplete,t(e.modelValue).to.equal("Artichoke"),t(e.formElements[0].checked).to.be.true,e.setCheckedIndex(-1),i.value="Foo",e.__shouldAutocompleteNextUpdate=!0,await e.updateComplete,t(e.modelValue).to.equal("Foo"),t(e.formElements[0].checked).to.be.false}),it("sets modelValue to empty array if no option is selected for multiple choice",async()=>{let e=await h(r`
            <${o.host} name="foo" multiple-choice .modelValue="${["Artichoke"]}">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);t(e.modelValue).to.deep.equal(["Artichoke"]),t(e.formElements[0].checked).to.be.true,e.setCheckedIndex([]),await e.updateComplete,t(e.modelValue).to.deep.equal([]),t(e.formElements[0].checked).to.be.false}),it("clears modelValue and textbox value on clear()",async()=>{let e=await h(r`
            <${o.host} name="foo" .modelValue="${"Artichoke"}">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);e.clear(),t(e.modelValue).to.equal(""),t(i.value).to.equal("");let c=await h(r`
            <${o.host} name="foo" multiple-choice .modelValue="${["Artichoke"]}">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);c.clear(),t(c.modelValue).to.eql([]),t(c._inputNode.value).to.equal("")}),it("correctly emits event with an empty value when clear() is called",async()=>{let e=await h(r`<${o.host}>
              <${o.option} ${a("Red")} .choiceValue=${"red"}>Red</${o.option}>
              <${o.option} ${a("Green")} .choiceValue=${"green"}>Green</${o.option}>
              <${o.option} ${a("Blue")} .choiceValue=${"blue"}>Blue</${o.option}>
            </${o.host}>`);e.modelValue="red",await e.updateComplete,e.addEventListener("model-value-changed",({target:i})=>{t(i).to.not.be.null;let{modelValue:c,value:l}=i;t(l).to.equal(""),t(c).to.equal("")}),e.clear(),await e.updateComplete}),it("updates option list after clear()",async()=>{let e=await h(r`
            <${o.host} name="foo" multiple-choice>
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),i=e.formElements;await u(e,"a"),await e.updateComplete;let c=()=>i.filter(l=>l.style.display!=="none");t(c().length).to.equal(3,"after input"),e.clear(),await e.updateComplete,t(c().length).to.equal(A?4:0,"after clear")}),it("keeps interaction states on clear()",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);await u(e,"a"),await e.updateComplete,t(e.dirty).to.equal(!0),e.clear(),await e.updateComplete,t(e.dirty).to.equal(!0)}),it("resets modelValue and textbox value on reset()",async()=>{let e=await h(r`
            <${o.host} name="foo" .modelValue="${"Artichoke"}">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);e.modelValue="Chard",e.reset(),t(e.modelValue).to.equal("Artichoke"),t(i.value).to.equal("Artichoke");let c=await h(r`
            <${o.host} name="foo" multiple-choice .modelValue="${["Artichoke"]}">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);c.modelValue=["Artichoke","Chard"],c.reset(),t(c.modelValue).to.deep.equal(["Artichoke"]),t(c._inputNode.value).to.equal("")}),it("syncs textbox to modelValue",async()=>{for(let e of["none","list","inline","both"]){let i=await h(r`
              <${o.host} name="foo" show-all-on-empty .autocomplete="${e}">
                <${o.option} ${a("Aa")} .choiceValue="${"Aa"}" checked>Aa</${o.option}>
                <${o.option} ${a("Bb")} .choiceValue="${"Bb"}">Bb</${o.option}>
              </${o.host}>
            `),{_inputNode:c}=p(i);t(c.value).to.equal("Aa",`autocompleteMode is ${e}`),i.formElements[0].click(),await i.updateComplete,t(c.value).to.equal("Aa",`autocompleteMode is ${e}`),t(i.checkedIndex).to.equal(0,`autocompleteMode is ${e}`),await u(i,"B"),await i.updateComplete,e==="none"||e==="list"?(t(i.modelValue).to.deep.equal({type:"unparseable",viewValue:"B"},`autocompleteMode is ${e}`),await i.updateComplete,t(i.checkedIndex).to.equal(-1,`autocompleteMode is ${e}`)):(t(i.modelValue).to.equal("Bb",`autocompleteMode is ${e}`),t(i.checkedIndex).to.equal(1,`autocompleteMode is ${e}`))}}),it("works with Required validator",async()=>{let e=await h(r`
            <${o.host} name="foo" .validators=${[new I]}>
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);e.submitted=!0,await e.feedbackComplete,t(e.hasFeedbackFor).to.include("error","hasFeedbackFor"),await e.feedbackComplete,t(e.showsFeedbackFor).to.include("error","showsFeedbackFor")}),it("ignores empty string modelValue inputs",async()=>{let e=await h(r`
            <${o.host} name="foo" multiple-choice autocomplete="none">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);e.requireOptionMatch=!1,await e.updateComplete;let{_inputNode:i}=p(e);w(i,"Enter"),await e.updateComplete,t(e.modelValue).to.eql([]),await u(e," "),await e.updateComplete,w(i,"Enter"),await e.updateComplete,t(e.modelValue).to.eql([])}),it("allows a value outside of the option list when requireOptionMatch is false",async()=>{let e=await h(r`
            <${o.host} name="foo" .validators=${[new I]}>
              <${o.option} ${a("Artichoke")} checked .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);e.requireOptionMatch=!1;let{_inputNode:i}=p(e);t(e.checkedIndex).to.equal(0),await u(e,"Foo"),i.dispatchEvent(new Event("input")),await e.updateComplete,t(e.checkedIndex).to.equal(-1),t(e.modelValue).to.equal("Foo"),t(i.value).to.equal("Foo")}),it('fires "model-value-changed" on every textbox change when requireOptionMatch is false and autocomplete is both',async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="both" .requireOptionMatch="${!1}">
              <${o.option} ${a("Artichoke")} checked .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),i=P.fake(c=>c.target.modelValue);e.addEventListener("model-value-changed",i),await u(e,"Foo"),await e.updateComplete,t(i).to.have.been.calledThrice,t(i.firstCall.returnValue).to.equal("F"),t(i.secondCall.returnValue).to.equal("Fo"),t(i.thirdCall.returnValue).to.equal("Foo"),t(e.modelValue).to.equal("Foo")}),it('fires "model-value-changed" on every textbox change when requireOptionMatch is false and autocomplete is none',async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="none" .requireOptionMatch="${!1}">
              <${o.option} ${a("Artichoke")} checked .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),i=P.fake(c=>c.target.modelValue);e.addEventListener("model-value-changed",i),await u(e,"Foo"),await e.updateComplete,t(i.callCount).to.equal(4),t(i.firstCall.returnValue).to.equal(""),t(i.secondCall.returnValue).to.equal("F"),t(i.thirdCall.returnValue).to.equal("Fo"),t(i.getCall(3).returnValue).to.equal("Foo"),t(e.modelValue).to.equal("Foo")}),it('does not fire "model-value-changed" when requireOptionMatch is false but the textbox value did not change',async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="none" .requireOptionMatch="${!1}">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);await u(e,"Foo"),await e.updateComplete;let i=P.spy();e.addEventListener("model-value-changed",i),e.__shouldAutocompleteNextUpdate=!0,await e.updateComplete,t(i).to.not.have.been.called}),it('fires "model-value-changed" via checked option repropagation (not the manual dispatch) when requireOptionMatch is true',async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="both">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),i=P.spy();e.addEventListener("model-value-changed",i),await u(e,"cha"),await e.updateComplete,t(e.modelValue).to.equal("Chard"),t(i).to.have.been.calledOnce,i.resetHistory(),await u(e,"xyz"),await e.updateComplete,t(e.modelValue instanceof S).to.be.true,t(i).to.have.been.calledOnce}),it('fires "model-value-changed" via checked option repropagation (not the manual dispatch) when requireOptionMatch is false and no option matches the input',async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="both">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);e.requireOptionMatch=!1,await e.updateComplete;let i=P.spy();e.addEventListener("model-value-changed",i),await u(e,"Chicorys"),await e.updateComplete,t(e.checkedIndex).to.equal(-1),t(i.args.length).to.equal(3),t(i.args[2][0].target.modelValue).to.equal("Chicorys")}),it("doesn't select any similar options after using delete when requireOptionMatch is false",async()=>{let e=await h(r`
            <${o.host} name="foo" .validators=${[new I]}>
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);e.requireOptionMatch=!1;let{_inputNode:i}=p(e);await u(e,"Art"),await e.updateComplete,await $(e,["Delete"]),await e.updateComplete,await e.updateComplete,w(i,"Enter"),await e.updateComplete,t(e.checkedIndex).to.equal(-1),t(e.modelValue).to.equal("Art"),t(i.value).to.equal("Art")}),it("when removing a letter it won't select the option",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Artichoke")} checked .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);t(e.checkedIndex).to.equal(0),w(i,"Backspace"),i.dispatchEvent(new Event("input"));let c=i.value.split("");c.splice(i.value.length-1,1),i.value=c.join(""),await e.updateComplete,e.dispatchEvent(new Event("blur")),t(e.checkedIndex).to.equal(-1),t(e.modelValue instanceof S).to.be.true,t(e.modelValue.viewValue).to.equal("Artichok")}),it("allows the user to override the parser",async()=>{let e=await h(r`
            <${o.host}
              name="foo"
              .parser="${c=>c.replace(/[0-9]/g,"")}"
            >
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);e.setCheckedIndex(-1),i.value="Foo123",e.__shouldAutocompleteNextUpdate=!0,await e.updateComplete,t(e.modelValue).to.equal("Foo"),t(e.formElements[0].checked).to.be.false}),it("allows custom selections when multi-choice when requireOptionMatch is false",async()=>{let e=await h(r`
            <${o.host}
              name="foo"
              multiple-choice
              .validators=${[new I]}
              autocomplete="none"
            >
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} checked .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);e.requireOptionMatch=!1,await e.updateComplete;let{_inputNode:i}=p(e);t(e.modelValue).to.eql(["Chard"]),t(e.checkedIndex).to.eql([1]),await u(e,"Foo"),await e.updateComplete,w(i,"Enter"),await e.updateComplete,t(e.modelValue).to.eql(["Chard","Foo"]),t(e.checkedIndex).to.eql([1]),await u(e,"Bar"),await e.updateComplete,w(i,"Enter"),await e.updateComplete}),it("allows many custom selections when multi-choice when requireOptionMatch is false",async()=>{let e=await h(r`
            <${o.host}
              name="foo"
              multiple-choice
              .validators=${[new I]}
              autocomplete="none"
            >
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);e.requireOptionMatch=!1,await e.updateComplete;let{_inputNode:i}=p(e);await u(e,"Foo"),await e.updateComplete,w(i,"Enter"),await e.updateComplete,t(e.modelValue).to.eql(["Foo"]),t(e.checkedIndex).to.eql([]),await u(e,"Bar"),await e.updateComplete,w(i,"Enter"),await e.updateComplete,t(e.modelValue).to.eql(["Foo","Bar"]),t(e.checkedIndex).to.eql([])}),it('allows new options when multi-choice when requireOptionMatch=false and autocomplete="both", without selecting similar values',async()=>{let e=await h(r`
            <${o.host}
              name="foo"
              multiple-choice
              .requireOptionMatch=${!1}
              autocomplete="both"
            >
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);await e.updateComplete;let{_inputNode:i}=p(e);await u(e,"Artist"),await e.updateComplete,w(i,"Enter"),await e.updateComplete,t(e.modelValue).to.eql(["Artist"])}),it('allows new options when multi-choice when requireOptionMatch=false and autocomplete="both", when deleting autocomplete values using Backspace',async()=>{let e=await h(r`
            <${o.host}
              name="foo"
              multiple-choice
              .requireOptionMatch=${!1}
              autocomplete="both"
            >
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);await e.updateComplete;let{_inputNode:i}=p(e);await u(e,"Art"),await e.updateComplete,await $(e,["Backspace"]),await e.updateComplete,w(i,"Enter"),await e.updateComplete,t(e.modelValue).to.eql(["Art"])}),it('allows new custom options when multi-choice when requireOptionMatch=false and autocomplete="both", when deleting autocompleted values using Delete',async()=>{let e=await h(r`
            <${o.host}
              name="foo"
              multiple-choice
              .requireOptionMatch=${!1}
              autocomplete="both"
            >
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);await e.updateComplete;let{_inputNode:i}=p(e);e.modelValue=[],await u(e,"Art"),await e.updateComplete,await $(e,["Delete"]),await e.updateComplete,w(i,"Enter"),await e.updateComplete,t(e.modelValue).to.eql(["Art"])}),it("allows prefilling the combobox",async()=>{let e=["inline","none","both","list"];for(let i of e){let c=await h(r`
              <${o.host} autocomplete="${i}" .modelValue="${"Chard"}" name="foo">
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
            `);t(c.modelValue).to.equal("Chard"),t(c._inputNode.value).to.equal("Chard")}}),it("submits form on [Enter] when listbox is closed",async()=>{let e=P.spy(n=>n.preventDefault()),c=(await h(r`
            <form @submit=${e}>
              <${o.host} name="foo">
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
              <button type="submit">submit</button>
            </form>
          `)).querySelector('[name="foo"]'),{_inputNode:l}=p(c);await c.updateComplete,l.focus(),await M({press:"Enter"}),t(e.callCount).to.equal(1)}),it("does not submit form on [Enter] when listbox is opened",async()=>{let e=P.spy(n=>n.preventDefault()),c=(await h(r`
            <form @submit=${e}>
              <${o.host} name="foo">
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
              <button type="submit">submit</button>
            </form>
          `)).querySelector('[name="foo"]'),{_inputNode:l}=p(c);c.opened=!0,await c.updateComplete,l.focus(),await M({press:"Enter"}),t(e.callCount).to.equal(0)})}),describe("Overlay visibility",()=>{it("handles a click on the combobox node with an empty value",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_comboboxNode:i,_inputNode:c}=p(e);t(e.opened).to.equal(!1),i.dispatchEvent(new Event("click",{bubbles:!0,composed:!0})),await e.updateComplete,t(e.opened).to.equal(_&&i===c)}),it('does not flash the menu when _showOverlayCondition returns "false"',async()=>{class e extends q{_showOverlayCondition(){return!1}}let i=f(e),c=k(i),l=await h(r`
            <${c} name="combo" label="Display only the label once selected">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${c}>
          `),n=l.shadowRoot?.querySelector("dialog"),s=!1;new MutationObserver(O=>{for(let E of O)n?.style.display===""&&(s=!0)}).observe(n,{attributeFilter:["style"]});let{_inputNode:x}=p(l);x.focus(),await M({type:"art"}),t(s).to.be.false}),it("handles a click on the combobox node when filled",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_comboboxNode:i,_inputNode:c}=p(e);e.modelValue="Art",t(e.opened).to.equal(!1),i.dispatchEvent(new Event("click",{bubbles:!0,composed:!0})),await e.updateComplete,t(e.opened).to.equal(_&&i===c)}),it("shows overlay again after select and char keyup",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),i=e.formElements,{_inputNode:c}=p(e);t(e.opened).to.equal(!1),c.dispatchEvent(new Event("click",{bubbles:!0,composed:!0})),await e.updateComplete,t(e.opened).to.equal(_),await u(e,"c"),await e.updateComplete,t(e.opened).to.equal(!0),i[0].click(),await e.updateComplete,t(e.opened).to.equal(!1),t(L(c)).to.be.true,await e.updateComplete,await u(e,"c"),await e.updateComplete,t(e.opened).to.equal(!0)}),it("syncs a manually checked selection on overlay close while the input remains focused",async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="list">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);i.focus(),e.opened=!0,await e.updateComplete,t(e.opened).to.equal(!0),t(L(i)).to.be.true,e.setCheckedIndex(0),await e.updateComplete,t(e.modelValue).to.equal("Artichoke"),t(e.checkedIndex).to.equal(0),t(i.value).to.equal(""),e.opened=!1,await e.updateComplete,t(i.value).to.equal("Artichoke"),t(L(i)).to.be.true}),it("hides (and clears) overlay on [Escape]",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);await u(e,"art"),await e.updateComplete,t(e.opened).to.equal(!0),t(i.value).to.equal("Artichoke"),i.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape"})),t(e.opened).to.equal(!1),t(i.value).to.equal("")}),it("hides overlay on [Enter]",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);await u(e,"art"),await e.updateComplete,t(e.opened).to.equal(!0),t(i.value).to.equal("Artichoke"),i.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter"})),t(e.opened).to.equal(!1),t(i.value).to.equal("Artichoke")}),it("hides overlay on [Tab]",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);await u(e,"art"),await e.updateComplete,t(e.opened).to.equal(!0),t(i.value).to.equal("Artichoke"),i.dispatchEvent(new KeyboardEvent("keydown",{key:"Tab"})),await T(()=>!e.opened),t(e.opened).to.equal(!1),t(i.value).to.equal("Artichoke")}),it("keeps overlay open on [Shift]",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);await u(e,"art"),await e.updateComplete,t(e.opened).to.equal(!0),t(i.value).to.equal("Artichoke"),i.dispatchEvent(new KeyboardEvent("keydown",{key:"Shift"})),t(e.opened).to.equal(!0),t(i.value).to.equal("Artichoke")}),it("clears checkedIndex on empty text",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);await u(e,"art"),await e.updateComplete,t(e.opened).to.equal(!0),t(i.value).to.equal("Artichoke"),t(e.checkedIndex).to.equal(0),await M({press:"Backspace"}),await e.updateComplete,e.opened=!1,await e.updateComplete,t(e.checkedIndex).to.equal(-1)}),it("has the correct Overlay Config defined",async()=>{let e=await h(r`
            <${o.host} name="foo" .showAllOnEmpty="${!0}">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),i=e._defineOverlayConfig(),c=l=>l===e._inputNode||l.contains(e._inputNode);t(i.elementToFocusAfterHide).to.equal(void 0),t(c(i.invokerNode)).to.be.true,t(i.visibilityTriggerFunction).to.equal(void 0)}),describe("Subclassers",()=>{it('allows to control overlay visibility via "_showOverlayCondition": should not display overlay if currentValue length condition is not fulfilled',async()=>{class e extends q{_showOverlayCondition(s){return this.__prevCboxValueNonSelected.length>3&&super._showOverlayCondition(s)}}let i=f(e),c=k(i),l=await h(r`
            <${c} name="foo">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${c}>
          `);await u(l,"aaa"),t(l.opened).to.be.false}),it('allows to control overlay visibility via "_showOverlayCondition": should display overlay if currentValue length condition is fulfilled',async()=>{class e extends q{_showOverlayCondition(s){return this.__prevCboxValueNonSelected.length>3&&super._showOverlayCondition(s)}}let i=f(e),c=k(i),l=await h(r`
            <${c} name="foo">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${c}>
          `);await u(l,"aaaa"),t(l.opened).to.be.true}),it('allows to control overlay visibility via "_showOverlayCondition": should not display overlay if currentValue length condition is not fulfilled after once fulfilled',async()=>{class e extends q{_showOverlayCondition(s){return this.__prevCboxValueNonSelected.length>3&&super._showOverlayCondition(s)}}let i=f(e),c=k(i),l=await h(r`
            <${c} name="foo">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${c}>
          `);await u(l,"aaaa"),t(l.opened).to.be.true,await u(l,"aaa"),await l.updateComplete,t(l.opened).to.be.false})}),describe("Accessibility",()=>{it('sets "aria-posinset" and "aria-setsize" on visible entries',async()=>{let e=await h(r`
              <${o.host} name="foo" multiple-choice>
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
            `),i=e.formElements;t(e.opened).to.equal(!1),await u(e,"art"),await e.updateComplete,t(e.opened).to.equal(!0);let c=i.filter(n=>n.style.display!=="none");t(c.length).to.not.equal(0),c.forEach((n,s)=>{t(n.getAttribute("aria-posinset")).to.equal(`${s+1}`),t(n.getAttribute("aria-setsize")).to.equal(`${c.length}`)}),i.filter(n=>n.style.display==="none").forEach(n=>{t(n.hasAttribute("aria-posinset")).to.equal(!1),t(n.hasAttribute("aria-setsize")).to.equal(!1)})}),it('sets aria-hidden="true" on hidden entries',async()=>{let e=await h(r`
              <${o.host} name="foo">
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
            `),i=e.formElements;t(e.opened).to.equal(!1),await u(e,"art"),t(e.opened).to.equal(!0),await e.updateComplete,i.filter(n=>n.style.display!=="none").forEach(n=>{t(n.hasAttribute("aria-hidden")).to.be.false}),i.filter(n=>n.style.display==="none").forEach(n=>{t(n.getAttribute("aria-hidden")).to.equal("true")})}),it("dropdown has a label",async()=>{let e=await h(r`
              <${o.host} name="foo" .validators=${[new I]}>
                <${o.option} ${a("Artichoke")} checked .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
            `),{_overlayCtrl:i}=p(e);t(i.contentWrapperNode.getAttribute("aria-label")).to.equal("Combobox options popup")})})}),describe("Invoker component integration",()=>{describe("Accessibility",()=>{it('sets role="combobox" on textbox wrapper/listbox sibling',async()=>{let e=await h(r`
              <${o.host} name="foo">
                <${o.option} ${a("Item 1")} .choiceValue="${"10"}" checked>Item 1</${o.option}>
                <${o.option} ${a("Item 2")} .choiceValue="${"20"}">Item 2</${o.option}>
              </${o.host}>
            `),{_comboboxNode:i}=p(e);t(i.getAttribute("role")).to.equal("combobox")}),it('sets aria-expanded to element with role="combobox" in wai-aria 1.0 and 1.1',async()=>{let e=await h(r`
              <${o.host} name="foo" ._ariaVersion="${"1.0"}">
                <${o.option} ${a("Item 1")} .choiceValue="${"10"}" checked>Item 1</${o.option}>
                <${o.option} ${a("Item 2")} .choiceValue="${"20"}">Item 2</${o.option}>
              </${o.host}>
            `),{_comboboxNode:i}=p(e);t(i.getAttribute("aria-expanded")).to.equal("false"),e.opened=!0,await e.updateComplete,t(i.getAttribute("aria-expanded")).to.equal("true");let c=await h(r`
              <${o.host} name="foo" ._ariaVersion="${"1.1"}">
                <${o.option} ${a("Item 1")} .choiceValue="${"10"}" checked>Item 1</${o.option}>
                <${o.option} ${a("Item 2")} .choiceValue="${"20"}">Item 2</${o.option}>
              </${o.host}>
            `),{_comboboxNode:l}=p(c);t(l.getAttribute("aria-expanded")).to.equal("false"),c.opened=!0,await c.updateComplete,t(i.getAttribute("aria-expanded")).to.equal("true")}),it("makes sure listbox node is not focusable",async()=>{let e=await h(r`
              <${o.host} name="foo">
                <${o.option} ${a("Item 1")} .choiceValue="${"10"}" checked>Item 1</${o.option}>
                <${o.option} ${a("Item 2")} .choiceValue="${"20"}">Item 2</${o.option}>
              </${o.host}>
            `),{_listboxNode:i}=p(e);t(i.hasAttribute("tabindex")).to.be.false})})}),describe("Selection display",()=>{class e extends X{onComboboxElementUpdated(l){l.has("modelValue")&&this.comboboxElement.multipleChoice}}let i=k(f(e));it("stores internal reference _selectionDisplayNode in LionCombobox",async()=>{let c=await h(r`
          <${o.host} name="foo">
            <${i} slot="selection-display"></${i}>
            <${o.option} ${a("Item 1")} .choiceValue="${"10"}" checked>Item 1</${o.option}>
          </${o.host}>
        `),{_selectionDisplayNode:l}=p(c);t(l).to.equal(c.querySelector("[slot=selection-display]"))}),it("sets a reference to combobox element in _selectionDisplayNode",async()=>{let c=await h(r`
          <${o.host} name="foo">
            <${i} slot="selection-display"></${i}>
            <${o.option} ${a("Item 1")} .choiceValue="${"10"}" checked>Item 1</${o.option}>
          </${o.host}>
        `);t(c._selectionDisplayNode.comboboxElement).to.equal(c)}),it('calls "onComboboxElementUpdated(changedProperties)" on "updated" in _selectionDisplayNode',async()=>{let c=await h(r`
          <${o.host} name="foo">
            <${i} slot="selection-display"></${i}>
            <${o.option} ${a("Item 1")} .choiceValue="${"10"}" checked>Item 1</${o.option}>
          </${o.host}>
        `),l=P.spy(c._selectionDisplayNode,"onComboboxElementUpdated");c.requestUpdate("modelValue",void 0),await c.updateComplete,t(l).to.have.been.calledOnce}),describe.skip("Selected chips display",()=>{})}),describe("Autocompletion",()=>{it('has autocomplete "both" by default',async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Item 1")} .choiceValue="${"10"}" checked>Item 1</${o.option}>
            </${o.host}>
          `);t(e.autocomplete).to.equal("both")}),it('filters options when autocomplete is "both"',async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="both">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);await u(e,"ch"),await e.updateComplete,t(d(e)).to.eql(["Artichoke","Chard","Chicory"])}),it('completes textbox when autocomplete is "both"',async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="both">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);await u(e,"ch"),await e.updateComplete;let{_inputNode:i}=p(e);t(i.value).to.equal("Chard"),t(i.selectionStart).to.equal(2),t(i.selectionEnd).to.equal(i.value.length),await u(e,"c"),t(i.value).to.equal("c"),t(i.selectionStart).to.equal(i.value.length)}),it('filters options when autocomplete is "list"',async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="list">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);await u(e,"ch"),await e.updateComplete,t(d(e)).to.eql(["Artichoke","Chard","Chicory"]),t(i.value).to.equal("ch")}),it('does not filter options when autocomplete is "none"',async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="none">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);await u(e,"ch"),await e.updateComplete,t(d(e)).to.eql(["Artichoke","Chard","Chicory","Victoria Plum"])}),it("does not autocomplete on [Enter] when textbox content does not match options",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Mango")} .choiceValue="${"Mango"}">Mango</${o.option}>
              <${o.option} ${a("Lemon")} .choiceValue="${"Lemon"}">Lemon</${o.option}>
              <${o.option} ${a("Apple")} .choiceValue="${"Apple"}">Apple</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);await $(e,["m","a","k"]),w(i,"Enter"),await e.updateComplete,await e.updateComplete,t(i.value).to.equal("Mak")}),it("does not autocomplete on [Enter] when textbox content does not match options and content was cleared via [Backspace]",async()=>{let e=await h(r`
            <${o.host} name="foo">
              <${o.option} ${a("Mango")} .choiceValue="${"Mango"}">Mango</${o.option}>
              <${o.option} ${a("Lemon")} .choiceValue="${"Lemon"}">Lemon</${o.option}>
              <${o.option} ${a("Apple")} .choiceValue="${"Apple"}">Apple</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);await $(e,["m","o","Backspace","Backspace","m","o"]),w(i,"Enter"),await e.updateComplete,await e.updateComplete,t(i.value).to.equal("Mo")}),it('does not filter options when autocomplete is "inline"',async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="inline">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);await u(e,"ch"),await e.updateComplete,t(d(e)).to.eql(["Artichoke","Chard","Chicory","Victoria Plum"])}),it('resets "checkedIndex" when going from matched to unmatched textbox value',async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="inline">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);await u(e,"ch"),await e.updateComplete,t(e.checkedIndex).to.equal(1),await u(e,"cho"),await e.updateComplete,t(e.checkedIndex).to.equal(-1);let i=await h(r`
            <${o.host} name="foo" autocomplete="both">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);await u(i,"ch"),await i.updateComplete,t(i.checkedIndex).to.equal(1),await u(i,"x"),await i.updateComplete,t(i.checkedIndex).to.equal(-1)}),it('resets "checkedIndex" when going from matched to another matched textbox value',async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="both">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);await u(e,"ch"),await e.updateComplete,t(e.checkedIndex).to.equal(1),await u(e,"chi"),await e.updateComplete,t(e.checkedIndex).to.equal(2);let i=await h(r`
            <${o.host} name="foo" autocomplete="both">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);await u(i,"ch"),await i.updateComplete,t(i.checkedIndex).to.equal(1),await u(i,"cho"),await i.updateComplete,t(i.checkedIndex).to.equal(-1),t(d(i)).to.eql(["Artichoke"])}),it('sets "checkedIndex" only if the match, matches from the beginning of the word',async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="both">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              <${o.option} ${a("Daikon")} .choiceValue="${"Daikon"}">Daikon</${o.option}>
            </${o.host}>
          `);await u(e,"d"),await e.updateComplete,t(e.checkedIndex).to.equal(3),t(d(e)).to.eql(["Chard","Daikon"])}),it("completes chars inside textbox",async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="inline">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);await u(e,"ch"),await e.updateComplete,t(i.value).to.equal("Chard"),t(i.selectionStart).to.equal(2),t(i.selectionEnd).to.equal(5),await $(e,["i","c"]),await e.updateComplete,t(i.value).to.equal("Chicory"),t(i.selectionStart).to.equal(4),t(i.selectionEnd).to.equal(7),await $(e,["Backspace","Backspace","Backspace"]),await e.updateComplete,t(i.value).to.equal("Ch"),t(i.selectionStart).to.equal(2),t(i.selectionEnd).to.equal(2)}),it("synchronizes textbox on overlay close",async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="none">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);await e.updateComplete,t(i.value).to.equal("");async function c(l,n,s){await e.updateComplete,e.opened=!0,e.setCheckedIndex(-1),await e.updateComplete,e.autocomplete=l,e.setCheckedIndex(n),await e.updateComplete,e.opened=!1,await e.updateComplete,t(i.value).to.equal(s,l)}await c("none",0,"Artichoke"),await c("list",0,"Artichoke"),await c("inline",0,"Artichoke"),await c("both",0,"Artichoke"),e.multipleChoice=!0,await c("none",[0,1],""),await c("list",[0,1],""),await c("inline",[0,1],""),await c("both",[0,1],"")}),it("is possible to adjust textbox synchronize condition on overlay close",async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="none" ._syncToTextboxCondition="${()=>!1}">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);t(i.value).to.equal("");async function c(l,n,s){await e.updateComplete,e.opened=!0,e.setCheckedIndex(-1),await e.updateComplete,e.autocomplete=l,e.setCheckedIndex(n),e.opened=!1,await e.updateComplete,t(i.value).to.equal(s)}await c("none",0,""),await c("list",0,""),await c("inline",0,""),await c("both",0,""),e.multipleChoice=!0,await c("none",[0,1],""),await c("list",[0,1],""),await c("inline",[0,1],""),await c("both",[0,1],"")}),it("does inline autocompletion when adding chars",async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="inline">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);await u(e,"ch"),await e.updateComplete,t(e.activeIndex).to.equal(1),t(e.checkedIndex).to.equal(1),await $(e,["i","c"]),await e.updateComplete,t(e.activeIndex).to.equal(2),t(e.checkedIndex).to.equal(2),await $(e,["Backspace","Backspace","Backspace","Backspace","h"]),await e.updateComplete,t(e.activeIndex).to.equal(1),t(e.checkedIndex).to.equal(1)}),it("does inline autocompletion when changing the word",async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="inline">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);await u(e,"ch"),await e.updateComplete,t(e.activeIndex).to.equal(1),t(e.checkedIndex).to.equal(1),await $(e,["i"]),await e.updateComplete,t(e.activeIndex).to.equal(2),t(e.checkedIndex).to.equal(2),await $(e,["Backspace","Backspace","Backspace","Backspace","a"]),await e.updateComplete,t(e.activeIndex).to.equal(0),t(e.checkedIndex).to.equal(0)}),it("filters options correctly when changing the middle of the word",async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="list" match-mode="all">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);await u(e,"char"),t(i.value).to.equal("char"),await e.updateComplete,t(d(e)).to.eql(["Chard"]),i.setSelectionRange(3,3),await $(e,["Backspace","i","c","o"]),await e.updateComplete,t(i.value).to.equal("chicor"),t(d(e)).to.eql(["Chicory"])}),it('computation of "user intends autofill" works correctly afer autofill',async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="inline">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);await u(e,"ch"),await e.updateComplete,t(i.value).to.equal("Chard"),t(i.selectionStart).to.equal(2),t(i.selectionEnd).to.equal(5),await $(e,["Backspace"]),await e.updateComplete,t(i.value).to.equal("Ch"),t(i.selectionStart).to.equal(2),t(i.selectionEnd).to.equal(2)}),describe("Server side completion support",()=>{let e=["lorem","ipsum","dolor","sit","amet"];class i extends X{constructor(){super(),this.options=[...e]}clearOptions(){this.options=[],this.requestUpdate()}addOption(){this.options.push(`option ${this.options.length+1}`),this.requestUpdate()}updateOptions(s){this.options=[...s],this.requestUpdate()}get combobox(){return this.shadowRoot?.querySelector("#combobox")}render(){return r`
              <${o.host} id="combobox" label="Server side completion" allow-custom-choice>
                ${this.options.map(s=>r` <${o.option} ${a(`${s}`)} .choiceValue="${s}">${s}</${o.option}> `)}
              </${o.host}>
            `}}let c=f(i),l=k(c);it('calls "_handleAutocompletion" after externally changing options',async()=>{let n=await h(r`<${l}></${l}>`);await n.combobox.registrationComplete;let s=P.spy(n.combobox,"_handleAutocompletion");n.addOption(),await n.updateComplete,await n.updateComplete,t(s).to.have.been.calledOnce,n.clearOptions(),await n.updateComplete,await n.updateComplete,t(s).to.have.been.calledTwice}),it("should handle dynamic options",async()=>{let n=await h(r`<${l}></${l}>`);await n.combobox.registrationComplete;let{_inputNode:s}=p(n.combobox);await $(n.combobox,["l"]),n.clearOptions(),await n.updateComplete,await n.updateComplete,n.updateOptions(e),await n.combobox.updateComplete,t(s.value).to.equal("lorem"),t(s.selectionStart).to.equal(1),t(s.selectionEnd).to.equal(s.value.length),t(d(n.combobox)).to.eql(["lorem","dolor"]),await $(n.combobox,["o"]),n.clearOptions(),await n.updateComplete,await n.updateComplete,n.updateOptions(e),await n.combobox.updateComplete,t(s.value).to.equal("lorem"),t(s.selectionStart).to.equal(2),t(s.selectionEnd).to.equal(s.value.length),t(d(n.combobox)).to.eql(["lorem","dolor"]),await $(n.combobox,["Backspace","Backspace"]),t(s.value).to.equal("l"),t(s.selectionStart).to.equal(s.value.length)}),it("should handle dynamic options with initial suggestions",async()=>{let n=await h(r`<${l}></${l}>`);await n.combobox.registrationComplete;let{_inputNode:s}=p(n.combobox);n.updateOptions(["particularly long option","other","options"]),await n.updateComplete,await $(n.combobox,["p"]),t(s.value).to.equal("particularly long option"),t(s.selectionStart).to.equal(1),t(s.selectionEnd).to.equal(s.value.length),n.clearOptions(),await n.updateComplete,await n.updateComplete,n.updateOptions(["party","particularly long option","play"]),await n.combobox.updateComplete,t(s.value).to.equal("party"),t(s.selectionStart).to.equal(1),t(s.selectionEnd).to.equal(s.value.length)}),it("should work when dynamic options are updated to without any matching optionswhile inline completing",async()=>{let n=await h(r`<${l}></${l}>`);await n.combobox.registrationComplete;let{_inputNode:s}=p(n.combobox);n.updateOptions(["apple","banana","orange"]),await n.updateComplete,await $(n.combobox,["a"]),t(s.value).to.equal("apple"),t(s.selectionStart).to.equal(1),t(s.selectionEnd).to.equal(s.value.length),n.clearOptions(),await n.updateComplete,await n.updateComplete,t(s.value).to.equal("a"),t(s.selectionStart).to.equal(1),t(s.selectionEnd).to.equal(1),n.updateOptions(["apple","apricot","avocado"]),await n.combobox.updateComplete,t(s.value).to.equal("apple"),t(s.selectionStart).to.equal(1),t(s.selectionEnd).to.equal(s.value.length)})}),describe("Subclassers",()=>{it("allows to configure autoselect",async()=>{class e extends q{_autoSelectCondition(){return!0}}let i=f(e),c=k(i),l=await h(r`
            <${c} name="foo" opened>
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${c}>
          `);await $(l,["v","i"]),await l.updateComplete,t(l.checkedIndex).to.equal(3)})}),it("highlights first occurrence of matching option",async()=>{let e=await h(r`
            <${o.host} name="foo" match-mode="all">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),i=e.formElements;await u(e,"c"),await e.updateComplete,t(C(i[0])).lightDom.to.equal('<span aria-label="Artichoke">Arti<b>c</b>hoke</span>'),t(C(i[1])).lightDom.to.equal('<span aria-label="Chard"><b>C</b>hard</span>'),t(C(i[2])).lightDom.to.equal('<span aria-label="Chicory"><b>C</b>hicory</span>'),t(C(i[3])).lightDom.to.equal('<span aria-label="Victoria Plum">Vi<b>c</b>toria Plum</span>'),await u(e,"ch"),await e.updateComplete,t(C(i[0])).lightDom.to.equal('<span aria-label="Artichoke">Arti<b>ch</b>oke</span>'),t(C(i[1])).lightDom.to.equal('<span aria-label="Chard"><b>Ch</b>ard</span>'),t(C(i[2])).lightDom.to.equal('<span aria-label="Chicory"><b>Ch</b>icory</span>'),t(C(i[3])).lightDom.to.equal("Victoria Plum"),await u(e,"D"),await e.updateComplete,t(C(i[0])).lightDom.to.equal("Artichoke"),t(C(i[1])).lightDom.to.equal('<span aria-label="Chard">Char<b>d</b></span>'),t(C(i[2])).lightDom.to.equal("Chicory"),t(C(i[3])).lightDom.to.equal("Victoria Plum")}),it("highlights matching complex options",async()=>{let e=await h(r`
            <${o.host} name="foo" match-mode="all">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">
                <div>Artichoke</div>
                <small>Cardoon</small>
              </${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">
                <div>Chard</div>
                <small>Beet</small>
              </${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">
                <div>Chicory</div>
                <small>Chicory</small>
              </${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">
                <div>Victoria Plum</div>
                <small>Prunus domestica</small>
              </${o.option}>
            </${o.host}>
          `),i=e.formElements;if(await u(e,"ch"),await e.updateComplete,!N){t(C(i[0])).lightDom.to.equal('<span aria-label="Artichoke">Arti<b>ch</b>oke</span>'),t(C(i[1])).lightDom.to.equal('<span aria-label="Chard"><b>Ch</b>ard</span>'),t(C(i[2])).lightDom.to.equal('<span aria-label="Chicory"><b>Ch</b>icory</span>'),t(C(i[3])).lightDom.to.equal("Victoria Plum");return}t(C(i[0])).lightDom.to.equal('<span aria-label=" Artichoke Cardoon "><div>Arti<b>ch</b>oke</div><small>Cardoon</small>'),t(C(i[1])).lightDom.to.equal('<span aria-label=" Chard Beet "><div><b>Ch</b>ard</div><small>Beet</small>'),t(C(i[2])).lightDom.to.equal('<span aria-label=" Chicory Chicory "><div><b>Ch</b>icory</div><small><b>Ch</b>icory</small>'),t(C(i[3])).lightDom.to.equal("<div>Victoria Plum</div><small>Prunus domestica</small>")}),it("resets removes highlights on reset()",async()=>{let e=await h(r`
            <${o.host} name="foo" match-mode="all">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),i=e.formElements;await u(e,"c"),await e.updateComplete,t(C(i[0])).lightDom.to.equal('<span aria-label="Artichoke">Arti<b>c</b>hoke</span>'),e.reset(),await e.updateComplete,t(C(i[0])).lightDom.to.equal("Artichoke")}),it('synchronizes textbox when autocomplete is "inline" or "both"',async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="none">
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);t(i.value).to.equal(""),e.setCheckedIndex(-1),e.autocomplete="list",await $(e,["a","r","t"]),t(i.value).to.equal("art"),e.setCheckedIndex(-1),e.value="",e.autocomplete="none",await $(e,["a","r","t"]),t(i.value).to.equal("art"),e.setCheckedIndex(-1),e.value="",e.autocomplete="inline",await $(e,["a","r","t"]),t(i.value).to.equal("Artichoke"),e.setCheckedIndex(-1),e.value="",e.autocomplete="both",await $(e,["a","r","t"]),t(i.value).to.equal("Artichoke")}),it('synchronizes last index to textbox when autocomplete is "inline" or "both" when multipleChoice',async()=>{let e=await h(r`
            <${o.host} name="foo" autocomplete="none" multiple-choice>
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);t(i.value).to.eql(""),e.setCheckedIndex(-1),e.setCheckedIndex(-1),e.autocomplete="list",await $(e,["a","r","t"]),t(i.value).to.equal("art"),e.setCheckedIndex(-1),e.value="",e.autocomplete="none",await $(e,["a","r","t"]),t(i.value).to.equal("art"),e.setCheckedIndex(-1),e.value="",e.autocomplete="inline",await $(e,["a","r","t"]),t(i.value).to.equal("Artichoke"),e.setCheckedIndex(-1),e.value="",e.autocomplete="both",await $(e,["a","r","t"]),t(i.value).to.equal("Artichoke")}),describe("Subclassers",()=>{it('allows to override "_syncCheckedWithTextboxMultiple"',async()=>{class e extends q{_syncToTextboxCondition(){return!0}_syncToTextboxMultiple(V,x){this._setTextboxValue(`${V}-${x}-multi`)}}let i=f(e),c=k(i),l=await h(r`
            <${c} name="foo" autocomplete="none" multiple-choice>
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${c}>
          `),{_inputNode:n}=p(l);l.setCheckedIndex(-1),l.autocomplete="none",l.setCheckedIndex([0]),t(n.value).to.equal("Artichoke--multi"),l.setCheckedIndex(-1),l.autocomplete="list",l.setCheckedIndex([0]),t(n.value).to.equal("Artichoke--multi"),l.setCheckedIndex(-1),l.autocomplete="inline",l.setCheckedIndex([0]),t(n.value).to.equal("Artichoke--multi"),l.setCheckedIndex(-1),l.autocomplete="both",l.setCheckedIndex([0]),t(n.value).to.equal("Artichoke--multi")}),describe("Override _getTextboxValueFromOption",()=>{it('allows to override "_getTextboxValueFromOption" and sync to textbox when multiple',async()=>{class e extends q{_getTextboxValueFromOption(V){return V.label}}let i=f(e),c=k(i),l=await h(r`
              <${c} name="foo" autocomplete="both" multiple-choice>
                <${o.option} ${a("Artichoke as label")} .label="${"Artichoke as label"}" .choiceValue="${{value:"Artichoke"}}">Artichoke</${o.option}>
                <${o.option} ${a("Chard as label")} .label="${"Chard as label"}" .choiceValue="${{value:"Chard"}}">Chard</${o.option}>
                <${o.option} ${a("Chicory as label")} .label="${"Chicory as label"}" .choiceValue="${{value:"Chicory"}}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum as label")} .label="${"Victoria Plum as label"}" .choiceValue="${{value:"Victoria Plum"}}">Victoria Plum</${o.option}>
              </${c}>
            `),{_inputNode:n}=p(l);l.setCheckedIndex(-1),l.setCheckedIndex([0]),t(n.value).to.equal("Artichoke as label"),l.setCheckedIndex([3]),t(n.value).to.equal("Victoria Plum as label")}),it('allows to override "_getTextboxValueFromOption" and sync modelValue with textbox',async()=>{class e extends q{_getTextboxValueFromOption(V){return V&&V.label?V.label:this.modelValue}}let i=f(e),c=k(i),l=await h(r`
              <${c} name="foo">
                <${o.option} ${a("Artichoke as label")} .label="${"Artichoke as label"}" .choiceValue="${{value:"Artichoke"}}">Artichoke</${o.option}>
                <${o.option} ${a("Chard as label")} .label="${"Chard as label"}" .choiceValue="${{value:"Chard"}}" checked>Chard</${o.option}>
                <${o.option} ${a("Chicory as label")} .label="${"Chicory as label"}" .choiceValue="${{value:"Chicory"}}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum as label")} .label="${"Victoria Plum as label"}" .choiceValue="${{value:"Victoria Plum"}}">Victoria Plum</${o.option}>
              </${c}>
            `),{_inputNode:n}=p(l);t(n.value).to.equal("Chard as label"),l.modelValue={value:"Chicory"},await l.updateComplete,t(n.value).to.equal("Chicory as label")}),it('allows to override "_getTextboxValueFromOption" and clears modelValue and textbox value on clear()',async()=>{class e extends q{_getTextboxValueFromOption(V){return V&&V.label?V.label:this.modelValue}}let i=f(e),c=k(i),l=await h(r`
              <${c} name="foo" .modelValue="${{value:"Artichoke"}}">
                <${o.option} ${a("Artichoke as label")} .label="${"Artichoke as label"}" .choiceValue="${{value:"Artichoke"}}">Artichoke</${o.option}>
                <${o.option} ${a("Chard as label")} .label="${"Chard as label"}" .choiceValue="${{value:"Chard"}}">Chard</${o.option}>
                <${o.option} ${a("Chicory as label")} .label="${"Chicory as label"}" .choiceValue="${{value:"Chicory"}}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum as label")} .label="${"Victoria Plum as label"}" .choiceValue="${{value:"Victoria Plum"}}">Victoria Plum</${o.option}>
              </${c}>
            `),{_inputNode:n}=p(l);t(n.value).to.equal("Artichoke as label"),l.clear(),t(l.modelValue).to.equal(""),t(n.value).to.equal("")}),it('allows to override "_getTextboxValueFromOption" and syncs textbox to modelValue',async()=>{class e extends q{_getTextboxValueFromOption(x){return x.label}}let i=f(e),c=k(i),l=await h(r`
              <${c} name="foo">
                <${o.option} ${a("Artichoke as label")} .label="${"Artichoke as label"}" .choiceValue="${{value:"Artichoke"}}">Artichoke</${o.option}>
                <${o.option} ${a("Chard as label")} .label="${"Chard as label"}" .choiceValue="${{value:"Chard"}}">Chard</${o.option}>
                <${o.option} ${a("Chicory as label")} .label="${"Chicory as label"}" .choiceValue="${{value:"Chicory"}}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum as label")} .label="${"Victoria Plum as label"}" .choiceValue="${{value:"Victoria Plum"}}">Victoria Plum</${o.option}>
              </${c}>
            `),{_inputNode:n}=p(l);async function s(V){await l.updateComplete,await $(l,["A","r","t","i"]),await l.updateComplete,t(n.value).to.equal("Arti",`autocompleteMode is ${V}`),await l.updateComplete,t(l.checkedIndex).to.equal(-1,`autocompleteMode is ${V}`),n.value=""}l.autocomplete="none",await s("none"),l.autocomplete="list",await s("list")})}),it('allows to override "_onFilterMatch" and "_onFilterUmatch"',async()=>{class e extends q{_onFilterMatch(x,O){Array.from(x.children).forEach(E=>{E.hasAttribute("data-key")&&this._highlightMatchedOption(E,O)})}_onFilterUnmatch(x,O,E){Array.from(x.children).forEach(K=>{K.hasAttribute("data-key")&&this._unhighlightMatchedOption(K)})}}let i=f(e),c=k(i),l=k(f(class extends R{})),n=await h(r`
              <${c} name="foo" autocomplete="both">
                <${l} .choiceValue="${"Artichoke"}">
                  <div data-key>Artichoke</div>
                  <small>Cardoon</small>
                </${l}>
                <${l} .choiceValue="${"Chard"}">
                  <div data-key>Chard</div>
                  <small>Beet</small>
                </${l}>
                <${l} .choiceValue="${"Chicory"}">
                  <div data-key>Chicory</div>
                  <small>Chicory</small>
                </${l}>
                <${l} .choiceValue="${"Victoria Plum"}">
                  <div data-key>Victoria Plum</div>
                  <small>Prunus domestica</small>
                </${l}>
              </${c}>
            `),s=n.formElements;await u(n,"ch"),await n.updateComplete,t(s[0]).lightDom.to.equal('<div data-key><span aria-label="Artichoke">Arti<b>ch</b>oke</span></div><small>Cardoon</small>'),t(s[1]).lightDom.to.equal('<div data-key><span aria-label="Chard"><b>Ch</b>ard</div></span><small>Beet</small>'),t(s[2]).lightDom.to.equal('<div data-key><span aria-label="Chicory"><b>Ch</b>icory</span></div><small>Chicory</small>'),t(s[3]).lightDom.to.equal("<div data-key>Victoria Plum</div><small>Prunus domestica</small>"),await u(n,"D"),await n.updateComplete,t(s[0]).lightDom.to.equal("<div data-key>Artichoke</div><small>Cardoon</small>"),t(s[1]).lightDom.to.equal('<div data-key><span aria-label="Chard">Char<b>d</b></div></span><small>Beet</small>'),t(s[2]).lightDom.to.equal("<div data-key>Chicory</div><small>Chicory</small>"),t(s[3]).lightDom.to.equal("<div data-key>Victoria Plum</div><small>Prunus domestica</small>")})}),describe("Active index behavior",()=>{it("sets the active index to the closest match on open by default",async()=>{let e=await h(r`
              <${o.host} name="foo">
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
            `);await u(e,"cha"),await e.updateComplete,t(e.activeIndex).to.equal(1)}),it("changes whether activeIndex is set to the closest match automatically depending on autocomplete",async()=>{let e=await h(r`
              <${o.host} name="foo" autocomplete="none">
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
            `),{_inputNode:i}=p(e);async function c(l,n){l.autocomplete=n,l.activeIndex=-1,l.setCheckedIndex(-1),l.opened=!0,await l.updateComplete}await c(e,"none"),await u(e,"cha"),await e.updateComplete,t(e.activeIndex).to.equal(-1),t(e.opened).to.be.true,w(i,"Enter"),t(e.opened).to.be.false,t(e.activeIndex).to.equal(-1),await c(e,"list"),await u(e,"cha"),await e.updateComplete,t(e.opened).to.be.true,t(e.activeIndex).to.equal(-1),w(i,"Enter"),t(e.activeIndex).to.equal(-1),t(e.opened).to.be.false,await c(e,"inline"),await u(e,""),await e.updateComplete,await u(e,"cha"),await e.updateComplete,await e.updateComplete,t(e.opened).to.be.true,t(e.activeIndex).to.equal(1),w(i,"Enter"),await e.updateComplete,await e.updateComplete,t(e.activeIndex).to.equal(-1),t(e.opened).to.be.false,await c(e,"both"),await u(e,""),await e.updateComplete,await u(e,"cha"),await e.updateComplete,w(i,"Enter"),t(e.activeIndex).to.equal(1),t(e.opened).to.be.false}),it("sets the active index to the closest match on autocomplete",async()=>{let e=await h(r`
              <${o.host} name="foo" autocomplete="both">
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
            `),{_inputNode:i}=p(e);await u(e,"cha"),await e.updateComplete,t(e.activeIndex).to.equal(1),await u(e,"ch"),await e.updateComplete,await u(e,"chi"),await e.updateComplete,t(e.activeIndex).to.equal(2),await u(e,"artichoke"),await e.updateComplete,w(i,"Enter"),await u(e,""),await e.updateComplete,await u(e,"vic"),await e.updateComplete,t(e.activeIndex).to.equal(3)}),it("supports clearing by [Escape] key and resets active state on all options",async()=>{let e=await h(r`
              <${o.host} name="foo">
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
            `),{_inputNode:i}=p(e);await u(e,"cha"),await e.updateComplete,w(i,"Enter"),t(e.activeIndex).to.equal(1),w(i,"Escape"),await e.updateComplete,t(i.textContent).to.equal(""),e.formElements.forEach(c=>t(c.active).to.be.false),await u(e,"vic"),await e.updateComplete,t(e.activeIndex).to.equal(3)})}),describe("Accessibility",()=>{it("synchronizes autocomplete option to textbox",async()=>{let e;[e]=await v({autocomplete:"both"}),t(p(e)._inputNode.getAttribute("aria-autocomplete")).to.equal("both"),[e]=await v({autocomplete:"list"}),t(p(e)._inputNode.getAttribute("aria-autocomplete")).to.equal("list"),[e]=await v({autocomplete:"none"}),t(p(e)._inputNode.getAttribute("aria-autocomplete")).to.equal("none")}),it("updates aria-activedescendant on textbox node",async()=>{let e=await h(r`
              <${o.host} name="foo" autocomplete="none">
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}" id="artichoke-option"
                  >Artichoke</${o.option}
                >
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}" id="chard-option">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
            `),i=p(e);t(i._activeDescendantOwnerNode.getAttribute("aria-activedescendant")).to.equal(null),t(e.formElements[1].active).to.equal(!1),await u(e,"ch"),await e.updateComplete,t(i._activeDescendantOwnerNode.getAttribute("aria-activedescendant")).to.equal(null),w(i._inputNode,"ArrowDown"),t(i._activeDescendantOwnerNode.getAttribute("aria-activedescendant")).to.equal("artichoke-option"),t(e.formElements[1].active).to.equal(!1);let c=await h(r`
              <${o.host} name="foo" autocomplete="both" match-mode="begin">
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
            `),l=p(c);await u(c,"ch"),await c.updateComplete,t(l._activeDescendantOwnerNode.getAttribute("aria-activedescendant")).to.equal(c.formElements[1].id),t(c.formElements[1].active).to.equal(!0),c.autocomplete="list",await u(e,"ch"),await c.updateComplete,t(l._activeDescendantOwnerNode.getAttribute("aria-activedescendant")).to.equal(c.formElements[1].id),t(c.formElements[1].active).to.equal(!0)}),it("adds aria-label to highlighted options",async()=>{let[e,i]=await v({autocomplete:"both",matchMode:"all"});await u(e,"choke"),await e.updateComplete;let c=C(i[0]).querySelector('span[aria-label="Artichoke"]');if(!(c instanceof HTMLElement))throw new Error("Highlighted option label was not found.");t(c.innerText).to.equal("Artichoke")}),it("adds aria-label to highlighted complex options",async()=>{let e=await h(r`
              <${o.host} name="foo" match-mode="all">
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">
                  <div>Artichoke</div>
                  <small>Cardoon</small>
                </${o.option}>
              </${o.host}>
            `),i=e.formElements;await u(e,"choke"),await e.updateComplete;let c=C(i[0]).querySelector(N?'span[aria-label=" Artichoke Cardoon "]':'span[aria-label="Artichoke"]');if(!(c instanceof HTMLElement))throw new Error("Highlighted complex option label was not found.");t(c.innerText).to.equal(N?`Artichoke
Cardoon`:"Artichoke")})})}),describe("Accessibility",()=>{describe("Aria versions",()=>{it("[role=combobox] wraps input node in v1.1",async()=>{let e=await h(r`
              <${o.host} name="foo" ._ariaVersion="${"1.1"}">
                <${o.option} ${a("Item 1")} .choiceValue="${"10"}" checked>Item 1</${o.option}>
              </${o.host}>
            `),{_comboboxNode:i,_inputNode:c}=p(e);t(i.contains(c)).to.be.true}),it("has one input node with [role=combobox] in v1.0",async()=>{let e=await h(r`
              <${o.host} name="foo" ._ariaVersion="${"1.0"}">
                <${o.option} ${a("Item 1")} .choiceValue="${"10"}" checked>Item 1</${o.option}>
              </${o.host}>
            `),{_comboboxNode:i,_inputNode:c}=p(e);t(i).to.equal(c)}),it("autodetects aria version and sets it to 1.1 on Chromium browsers",async()=>{let e=F.isChromium;F.isChromium=!0;let i=await h(r`
              <${o.host} name="foo">
                <${o.option} ${a("Item 1")} .choiceValue="${"10"}" checked>Item 1</${o.option}>
              </${o.host}>
            `),c=p(i);t(c._ariaVersion).to.equal("1.1"),F.isChromium=!1;let l=await h(r`
              <${o.host} name="foo">
                <${o.option} ${a("Item 1")} .choiceValue="${"10"}" checked>Item 1</${o.option}>
              </${o.host}>
            `),n=p(l);t(n._ariaVersion).to.equal("1.0"),F.isChromium=e})})}),describe("Multiple Choice",()=>{it("does not close listbox on click",async()=>{let e=await h(r`
            <${o.host} name="foo" multiple-choice>
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `);await u(e,"ch"),await e.updateComplete,t(e.opened).to.equal(!0),e.formElements.filter(c=>c.style.display!=="none")[0].click(),t(e.opened).to.equal(!0)}),it("does not close listbox on [Enter]",async()=>{let e=await h(r`
            <${o.host} name="foo" multiple-choice>
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e);await u(e,"art"),await e.updateComplete,t(e.opened).to.equal(!0),i.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter"})),t(e.opened).to.equal(!0)}),it("clears textbox after selection of a new item on [enter]",async()=>{let e=await h(r`
            <${o.host} name="foo" multiple-choice>
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e),c=e.formElements;await u(e,"art"),await e.updateComplete,t(e.opened).to.equal(!0);let l=()=>c.filter(n=>n.style.display!=="none");t(l().length).to.equal(1),i.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter"})),t(e.opened).to.equal(!0),t(l().length).to.equal(A?4:0),t(i.value).to.equal("")}),it("clears textbox after selection of a new item on click",async()=>{let e=await h(r`
            <${o.host} name="foo" multiple-choice>
              <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
              <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
              <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
              <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
            </${o.host}>
          `),{_inputNode:i}=p(e),c=e.formElements;await u(e,"art"),await e.updateComplete,t(e.opened).to.equal(!0);let l=()=>c.filter(n=>n.style.display!=="none");t(l().length).to.equal(1),l()[0].click(),t(e.opened).to.equal(!0),t(l().length).to.equal(A?4:0),t(i.value).to.equal("")}),it("submits form on [Enter] when listbox is closed",async()=>{let e=P.spy(n=>n.preventDefault()),c=(await h(r`
            <form @submit=${e}>
              <${o.host} name="foo" multiple-choice>
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
              <button type="submit">submit</button>
            </form>
          `)).querySelector('[name="foo"]'),{_inputNode:l}=p(c);await c.updateComplete,l.focus(),await M({press:"Enter"}),t(e.callCount).to.equal(1)}),it("does not submit form on [Enter] when listbox is opened",async()=>{let e=P.spy(n=>n.preventDefault()),c=(await h(r`
            <form @submit=${e}>
              <${o.host} name="foo" multiple-choice>
                <${o.option} ${a("Artichoke")} .choiceValue="${"Artichoke"}">Artichoke</${o.option}>
                <${o.option} ${a("Chard")} .choiceValue="${"Chard"}">Chard</${o.option}>
                <${o.option} ${a("Chicory")} .choiceValue="${"Chicory"}">Chicory</${o.option}>
                <${o.option} ${a("Victoria Plum")} .choiceValue="${"Victoria Plum"}">Victoria Plum</${o.option}>
              </${o.host}>
              <button type="submit">submit</button>
            </form>
          `)).querySelector('[name="foo"]'),{_inputNode:l}=p(c);c.opened=!0,await c.updateComplete,l.focus(),await M({press:"Enter"}),t(e.callCount).to.equal(0)})}),describe("Match Mode",()=>{it('has a default value of "all"',async()=>{let[e]=await v();t(e.matchMode).to.equal("all")}),it('will suggest partial matches (in the middle of the word) when set to "all"',async()=>{let[e]=await v();await u(e,"c"),await e.updateComplete,t(d(e)).to.eql(["Artichoke","Chard","Chicory","Victoria Plum"])}),it('will only suggest beginning matches when set to "begin"',async()=>{let[e]=await v({matchMode:"begin"});await u(e,"ch"),await e.updateComplete,t(d(e)).to.eql(["Chard","Chicory"])}),describe("Subclassers",()=>{it("allows for custom matching functions",async()=>{let[e]=await v();function i(c,l){return c.value===l}e.matchCondition=i,await u(e,"Chicory"),await e.updateComplete,t(d(e)).to.eql(["Chicory"]),await u(e,"Chicor"),await e.updateComplete,t(d(e)).to.eql([])})})}),describe("Disabled state",()=>{it("does not open overlay or allow input when disabled",async()=>{let[e]=await v({disabled:!0});t(e.disabled).to.equal(!0);let{_inputNode:i}=p(e);t(e.disabled).to.be.true,t(i.disabled).to.be.true,i.dispatchEvent(new Event("click",{bubbles:!0,composed:!0})),await e.updateComplete,t(e.opened).to.be.false}),it("does open overlay or allow input when disabled state is removed after it was previously disabled",async()=>{let[e]=await v({disabled:!0});t(e.disabled).to.equal(!0);let{_inputNode:i}=p(e);t(e.disabled).to.be.true,t(i.disabled).to.be.true,i.dispatchEvent(new Event("click",{bubbles:!0,composed:!0})),await e.updateComplete,t(e.opened).to.be.false,e.disabled=!1,await e.updateComplete,t(e.disabled).to.be.false,t(i.disabled).to.be.false;async function c(){return await u(e,"ch"),e.updateComplete}await c(),t(e.opened).to.be.true}),it("sets aria-disabled and disables focus when combobox is disabled",async()=>{let[e]=await v({disabled:!0}),{_comboboxNode:i,_inputNode:c}=p(e);t(i.tabIndex).to.equal(-1),t(c.tabIndex).to.equal(-1),t(e.getAttribute("aria-disabled")).to.equal("true"),t(c.getAttribute("aria-disabled")).to.equal("true"),await t(e).to.be.accessible()}),it("ensure focus when combobox is readonly",async()=>{let[e]=await v({readonly:!0}),{_comboboxNode:i,_inputNode:c}=p(e);t(c.tabIndex).to.equal(0),t(i.getAttribute("aria-readonly")).to.equal("true"),t(c.getAttribute("aria-readonly")).to.equal("true"),await t(e).to.be.accessible()})}),describe("Readonly state",()=>{it("does not open overlay or allow input when readonly",async()=>{let[e]=await v({readonly:!0}),{_inputNode:i}=p(e);t(e.readOnly).to.equal(!0),t(e.readOnly).to.be.true,t(i.readOnly).to.be.true,i.dispatchEvent(new Event("click",{bubbles:!0,composed:!0})),await e.updateComplete,t(e.opened).to.be.false}),it("does open overlay or allow input when readonly state is removed after it was previously set",async()=>{let[e]=await v({readonly:!0});t(e.readOnly).to.equal(!0);let{_inputNode:i}=p(e);t(e.readOnly).to.be.true,t(i.readOnly).to.be.true,i.dispatchEvent(new Event("click",{bubbles:!0,composed:!0})),await e.updateComplete,t(e.opened).to.be.false,e.readOnly=!1,await e.updateComplete,t(e.readOnly).to.be.false,t(i.readOnly).to.be.false;async function c(){return await u(e,"ch"),e.updateComplete}await c(),t(e.opened).to.be.true})}),describe("Special Characters in Search",()=>{it("correctly escapes all regex special characters in search queries",async()=>{let e=await h(r`
            <${o.host} label="Search" name="foo">
              <${o.option} ${a("test.com")} .choiceValue="${"test.com"}">test.com</${o.option}>
              <${o.option} ${a("func(arg)")} .choiceValue="${"func(arg)"}">func(arg)</${o.option}>
              <${o.option} ${a("array[0]")} .choiceValue="${"array[0]"}">array[0]</${o.option}>
              <${o.option} ${a("C++")} .choiceValue="${"C++"}">C++</${o.option}>
              <${o.option} ${a("a * b")} .choiceValue="${"a * b"}">a * b</${o.option}>
              <${o.option} ${a("What?")} .choiceValue="${"What?"}">What?</${o.option}>
              <${o.option} ${a("$100")} .choiceValue="${"$100"}">$100</${o.option}>
              <${o.option} ${a("x^2")} .choiceValue="${"x^2"}">x^2</${o.option}>
              <${o.option} ${a("a | b")} .choiceValue="${"a | b"}">a | b</${o.option}>
              <${o.option} ${a("path\\file")} .choiceValue="${"path\\file"}">path\\file</${o.option}>
              <${o.option} ${a("{name}")} .choiceValue="${"{name}"}">{name}</${o.option}>
              <${o.option} ${a("user+tag@example.com")} .choiceValue="${"user+tag@example.com"}">user+tag@example.com</${o.option}>
              <${o.option} ${a("(a+b)*c^2$")} .choiceValue="${"(a+b)*c^2$"}">>(a+b)*c^2$</${o.option}>
              <${o.option} ${a("test|value?[x]")} .choiceValue="${"test|value?[x]"}">test|value?[x]</${o.option}>
              <${o.option} ${a("file.{txt|md}\\n")} .choiceValue="${"file.{txt|md}\\n"}">file.{txt|md}\\n</${o.option}>
              <${o.option} ${a("testXcom")} .choiceValue="${"testXcom"}">testXcom</${o.option}>
              <${o.option} ${a("funcXargX")} .choiceValue="${"funcXargX"}">funcXargX</${o.option}>
              <${o.option} ${a("arrayX0X")} .choiceValue="${"arrayX0X"}">arrayX0X</${o.option}>
            </${o.host}>
          `);await u(e,"test.com"),await e.updateComplete,t(d(e)).to.eql(["test.com"]);function i(c){let{_inputNode:l}=p(e);l.value=c,l.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}i("(arg)"),await e.updateComplete,t(d(e)).to.eql(["func(arg)"]),i("[0]"),await e.updateComplete,t(d(e)).to.eql(["array[0]"]),i("+"),await e.updateComplete,t(d(e)).to.eql(["C++","user+tag@example.com","(a+b)*c^2$"]),i("*"),await e.updateComplete,t(d(e)).to.eql(["a * b","(a+b)*c^2$"]),i("?"),await e.updateComplete,t(d(e)).to.eql(["What?","test|value?[x]"]),i("$"),await e.updateComplete,t(d(e)).to.eql(["$100","(a+b)*c^2$"]),i("^2"),await e.updateComplete,t(d(e)).to.eql(["x^2","(a+b)*c^2$"]),i("|"),await e.updateComplete,t(d(e)).to.eql(["a | b","test|value?[x]","file.{txt|md}\\n"]),i("\\"),await e.updateComplete,t(d(e)).to.eql(["path\\file","file.{txt|md}\\n"]),i("{name}"),await e.updateComplete,t(d(e)).to.eql(["{name}"]),i("(a+b)*c"),await e.updateComplete,t(d(e)).to.eql(["(a+b)*c^2$"]),i("user+tag@example.com"),await e.updateComplete,t(d(e)).to.eql(["user+tag@example.com"]),i("value?[x]"),await e.updateComplete,t(d(e)).to.eql(["test|value?[x]"]),i(".{txt|md}"),await e.updateComplete,t(d(e)).to.eql(["file.{txt|md}\\n"])})})})}export{Q as runComboboxSuite};
