import{a as p}from"../../../../chunks/chunk-LT33TTI6.js";import{a as R}from"../../../../chunks/chunk-5BGSFJHN.js";import"../../../../chunks/chunk-YWSVDPVV.js";import{a as I}from"../../../../chunks/chunk-IQP4ULSK.js";import{a as T}from"../../../../chunks/chunk-4NBZ6XBK.js";import{a as N,b as F}from"../../../../chunks/chunk-AU2CKKHT.js";import{a as g,c as A,d as _}from"../../../../chunks/chunk-AECLYKFR.js";import{q}from"../../../../chunks/chunk-PFY2UBZS.js";import"../../../../chunks/chunk-HNG43TKY.js";import"../../../../chunks/chunk-X5F65XKF.js";import"../../../../chunks/chunk-XZBM657I.js";import"../../../../chunks/chunk-5G3K6R3U.js";import"../../../../chunks/chunk-47RFO7VT.js";import"../../../../chunks/chunk-RA3L3DEB.js";import"../../../../chunks/chunk-JK7PRD3U.js";import"../../../../chunks/chunk-G7OXZUGX.js";import"../../../../chunks/chunk-MUI3SEJC.js";import{h as E,k as y}from"../../../../chunks/chunk-D2G323VL.js";import{aTimeout as D,defineCE as L,expect as t,fixture as k,html as n,nextFrame as P,unsafeStatic as v}from"@open-wc/testing";import{sendKeys as B}from"@web/test-runner-commands";import d from"sinon";import{defineCE as z,fixture as K,html as S,unsafeStatic as H}from"@open-wc/testing";async function O(b){class f extends y{static properties={_show:{type:Boolean}};constructor(){super(),this._show=!0,this.ref=N()}async show(){return this._show=!0,this.updateComplete}async hide(){return this._show=!1,this.updateComplete}render(){return S`${R(this._show?b(this.ref):E)}`}}let V=z(f),x=H(V),w=await K(S`<${x}></${x}>`);return{wrapper:w,el:w.ref.value,show:async()=>w.show(),hide:async()=>w.hide()}}var c=k;function l(b,f,V=""){b.dispatchEvent(new KeyboardEvent("keydown",{key:f,code:V})),b.dispatchEvent(new KeyboardEvent("keyup",{key:f,code:V}))}function W({classes:{host:b=A,option:f=_}={},tagString:V,optionTagString:x}={}){let w=I(b,V),m=I(f,x),C=I(g),e={host:v(w),option:v(m),options:v(C)};describe("ListboxMixin",()=>{it("updates grouped option positions and navigation after one microtask",async()=>{let o=await c(n`
        <${e.host} opened autocomplete="none" show-all-on-empty>
          <div><${e.option} .choiceValue=${"one"}>One</${e.option}></div>
          <div>
            <${e.option} .choiceValue=${"two"}>Two</${e.option}>
            <${e.option} .choiceValue=${"three"}>Three</${e.option}>
          </div>
        </${e.host}>
      `),{_listboxNode:i,_activeDescendantOwnerNode:a}=p(o),s=[...i.children],h=document.createElement("div");i.appendChild(h),s.forEach(u=>h.appendChild(u)),await Promise.resolve();let r=[...h.querySelectorAll(m)];t([...o.formElements]).to.deep.equal(r),r.forEach((u,$)=>{t(u.getAttribute("aria-posinset")).to.equal(String($+1)),t(u.getAttribute("aria-setsize")).to.equal("3")}),o.activeIndex=0,l(a,"ArrowDown"),t(o.formElements[1]).to.equal(r[1]),t(o.formElements[1].active).to.be.true,r[1].remove(),await Promise.resolve(),t(r[2].getAttribute("aria-posinset")).to.equal("2"),t(r[2].getAttribute("aria-setsize")).to.equal("2")}),describe("FormControl (Field / ChoiceGroup) functionality",()=>{it("has a single modelValue representing the currently checked option",async()=>{let o=await c(n`
        <${e.host} name="foo">
          <${e.option} .choiceValue=${"10"} checked>Item 1</${e.option}>
          <${e.option} .choiceValue=${"20"}>Item 2</${e.option}>
        </${e.host}>
      `);t(o.modelValue).to.equal("10")}),it("should dispatch model-value-changed 1 time on first paint",async()=>{let o=d.spy();await c(n`
          <${e.host} @model-value-changed="${o}">
            <${e.option} .choiceValue="${"10"}">Item 1</${e.option}>
            <${e.option} .choiceValue="${"20"}">Item 2</${e.option}>
            <${e.option} .choiceValue="${"30"}">Item 3</${e.option}>
          </${e.host}>
        `),t(o.callCount).to.equal(1)}),it("should dispatch model-value-changed 1 time on interaction",async()=>{let o=d.spy(),i=await c(n`
          <${e.host}>
            <${e.option} .choiceValue="${"10"}">Item 1</${e.option}>
            <${e.option} .choiceValue="${"20"}">Item 2</${e.option}>
            <${e.option} .choiceValue="${"30"}">Item 3</${e.option}>
          </${e.host}>
        `);i.addEventListener("model-value-changed",o),i.formElements[1].checked=!0,t(o.callCount).to.equal(1),o.resetHistory(),i.formElements[2].checked=!0,t(o.callCount).to.equal(1)}),it("should not dispatch model-value-changed on reappend checked child",async()=>{let o=d.spy(),i=await c(n`
          <${e.host}>
            <${e.option} .choiceValue="${"10"}">Item 1</${e.option}>
            <${e.option} .choiceValue="${"20"}">Item 2</${e.option}>
            <${e.option} .choiceValue="${"30"}">Item 3</${e.option}>
          </${e.host}>
        `);i.addEventListener("model-value-changed",o),i.formElements[1].checked=!0,t(o.callCount).to.equal(1),i.appendChild(i.formElements[1]),t(o.callCount).to.equal(1)}),it("automatically sets the name attribute of child checkboxes to its own name",async()=>{let o=await c(n`
        <${e.host} name="foo">
          <${e.option} .choiceValue=${10} checked>Item 1</${e.option}>
          <${e.option} .choiceValue=${20}>Item 2</${e.option}>
        </${e.host}>
      `);t(o.formElements[0].name).to.equal("foo"),t(o.formElements[1].name).to.equal("foo");let i=await c(n` <${e.option} .choiceValue=${30}>Item 3</${e.option}> `);o.appendChild(i),t(o.formElements[2].name).to.equal("foo")}),it('throws if a child element without a modelValue like { value: "foo", checked: false } tries to register',async()=>{let o=await c(n`
        <${e.host} name="foo">
          <${e.option} .choiceValue=${10} checked>Item 1</${e.option}>
          <${e.option} .choiceValue=${20}>Item 2</${e.option}>
        </${e.host}>
      `),i=await c(n` <${e.option} .modelValue=${"Lara"}></${e.option}> `);t(()=>{o.addFormElement(i)}).to.throw(`The ${w} name="foo" does not allow to register ${m} with .modelValue="Lara" - The modelValue should represent an Object { value: "foo", checked: false }`)}),it("can set initial modelValue on creation",async()=>{let o=await c(n`
        <${e.host} name="gender" .modelValue=${"other"}>
          <${e.option} .choiceValue=${"male"}></${e.option}>
          <${e.option} .choiceValue=${"female"}></${e.option}>
          <${e.option} .choiceValue=${"other"}></${e.option}>
        </${e.host}>
      `);t(o.modelValue).to.equal("other"),t(o.formElements[2].checked).to.be.true}),it("requests update for modelValue when checkedIndex changes",async()=>{let o=await c(n`
          <${e.host} name="gender" .modelValue=${"other"}>
            <${e.option} .choiceValue=${"male"}></${e.option}>
            <${e.option} .choiceValue=${"female"}></${e.option}>
            <${e.option} .choiceValue=${"other"}></${e.option}>
          </${e.host}>
        `);t(o.checkedIndex).to.equal(2);let i=d.spy(o,"requestUpdate"),a=d.spy(o,"updated");o.setCheckedIndex(1),await o.updateComplete,t(i).to.have.been.calledWith("modelValue","other"),t(a).to.have.been.calledWith(d.match.map.contains(new Map([["modelValue","other"]])))}),it("requests update for modelValue after click",async()=>{let o=await c(n`
          <${e.host} name="gender" .modelValue=${"other"}>
            <${e.option} .choiceValue=${"male"}></${e.option}>
            <${e.option} .choiceValue=${"female"}></${e.option}>
            <${e.option} .choiceValue=${"other"}></${e.option}>
          </${e.host}>
        `);t(o.checkedIndex).to.equal(2);let i=d.spy(o,"requestUpdate"),a=d.spy(o,"updated");o.formElements[0].click(),await o.updateComplete,t(i).to.have.been.calledWith("modelValue","other"),t(a).to.have.been.calledWith(d.match.map.contains(new Map([["modelValue","other"]])))}),it("requests update for modelValue when checkedIndex changes for multiple choice",async()=>{let o=await c(n`
          <${e.host} name="gender" multiple-choice .modelValue=${["other"]}>
            <${e.option} .choiceValue=${"male"}></${e.option}>
            <${e.option} .choiceValue=${"female"}></${e.option}>
            <${e.option} .choiceValue=${"other"}></${e.option}>
          </${e.host}>
        `);t(o.checkedIndex).to.eql([2]);let i=d.spy(o,"requestUpdate"),a=d.spy(o,"updated");o.setCheckedIndex(1),await o.updateComplete,t(i).to.have.been.calledWith("modelValue",d.match.array.deepEquals(["other"])),t(a).to.have.been.calledOnce,t([...a.args[0][0].entries()]).to.deep.include(["modelValue",["other"]])}),it("requests update for modelValue after click for multiple choice",async()=>{let o=await c(n`
          <${e.host} name="gender" multiple-choice .modelValue=${["other"]}>
            <${e.option} .choiceValue=${"male"}></${e.option}>
            <${e.option} .choiceValue=${"female"}></${e.option}>
            <${e.option} .choiceValue=${"other"}></${e.option}>
          </${e.host}>
        `);t(o.checkedIndex).to.eql([2]);let i=d.spy(o,"requestUpdate"),a=d.spy(o,"updated");o.formElements[0].click(),await o.updateComplete,t(i).to.have.been.calledWith("modelValue",d.match.array.deepEquals(["other"])),t(a).to.have.been.calledOnce,t([...a.args[0][0].entries()]).to.deep.include(["modelValue",["other"]])}),it("has a fieldName based on the label",async()=>{let o=await c(n`
        <${e.host} label="foo"></${e.host}>
      `),{_labelNode:i}=p(o);t(o.fieldName).to.equal(i.textContent);let a=await c(n`
        <${e.host}>
          <label slot="label">bar</label>
        </${e.host}>
      `),{_labelNode:s}=p(a);t(a.fieldName).to.equal(s.textContent)}),it("has a fieldName based on the name if no label exists",async()=>{let o=await c(n`
        <${e.host} name="foo"></${e.host}>
      `);t(o.fieldName).to.equal(o.name)}),it("can override fieldName",async()=>{let o=await c(n`
        <${e.host} label="foo" .fieldName="${"bar"}"></${e.host}>
      `);t(o.__fieldName).to.equal(o.fieldName)}),it("supports validation",async()=>{let o=await c(n`
        <${e.host}
          id="color"
          name="color"
          label="Favorite color"
          .validators="${[new q]}"
        >
          <${e.option} .choiceValue=${null}>select a color</${e.option}>
          <${e.option} .choiceValue=${"red"}>Red</${e.option}>
          <${e.option} .choiceValue=${"hotpink"} disabled>Hotpink</${e.option}>
          <${e.option} .choiceValue=${"teal"}>Teal</${e.option}>
        </${e.host}>
      `);t(o.hasFeedbackFor.includes("error")).to.be.true,t(o.showsFeedbackFor.includes("error")).to.be.false,o.submitted=!0,await o.updateComplete,t(o.showsFeedbackFor.includes("error")).to.be.true,o.formElements[1].checked=!0,await o.updateComplete,t(o.hasFeedbackFor.includes("error")).to.be.false,t(o.showsFeedbackFor.includes("error")).to.be.false,o.formElements[0].checked=!0,await o.updateComplete,t(o.hasFeedbackFor.includes("error")).to.be.true,t(o.showsFeedbackFor.includes("error")).to.be.true})}),describe("Selection",()=>{it("supports changing the selection through serializedValue setter",async()=>{let o=await c(n`
        <${e.host} id="color" name="color" label="Favorite color" has-no-default-selected>
          <${e.option} .choiceValue=${"red"}>Red</${e.option}>
          <${e.option} .choiceValue=${"hotpink"}>Hotpink</${e.option}>
          <${e.option} .choiceValue=${"teal"}>Teal</${e.option}>
        </${e.host}>
      `);t(o.checkedIndex).to.equal(-1),t(o.serializedValue).to.equal(""),o.serializedValue="hotpink",t(o.checkedIndex).to.equal(1),t(o.serializedValue).to.equal("hotpink")}),it("scrolls active element into view when necessary, takes into account sticky/fixed elements",async()=>{let o=await c(n`
          <div id="scrolling-element" style="position: relative;  overflow-y: scroll; height: 570px;">
            <div style="position: sticky; top: 0px; width: 100%; height: 100px; background-color: purple; z-index: 1;">Header 1</div>
            <div style="position: relative">
              <div style="position: sticky; top: 100px; width: 100%; height: 50px; background-color: beige; z-index: 1;">Header 2</div>
              <${e.host} id="color" name="color" has-no-default-selected>
                <${e.option} style="height: 50px; scroll-margin-top: 150px;" .choiceValue=${"red"}>Red</${e.option}>
                <${e.option} style="height: 50px; scroll-margin-top: 150px;" .choiceValue=${"hotpink"}>Hotpink</${e.option}>
                <${e.option} style="height: 50px; scroll-margin-top: 150px;" .choiceValue=${"teal"}>Teal</${e.option}>
                <${e.option} style="height: 50px; scroll-margin-top: 150px;" .choiceValue=${"1"}>1</${e.option}>
                <${e.option} style="height: 50px; scroll-margin-top: 150px;" .choiceValue=${"2"}>2</${e.option}>
                <${e.option} style="height: 50px; scroll-margin-top: 150px;" .choiceValue=${"3"}>3</${e.option}>
                <${e.option} style="height: 50px; scroll-margin-top: 150px;" .choiceValue=${"4"}>4</${e.option}>
                <${e.option} style="height: 50px; scroll-margin-top: 150px;" .choiceValue=${"5"}>5</${e.option}>
                <${e.option} style="height: 50px; scroll-margin-top: 150px;" .choiceValue=${"5"}>6</${e.option}>
                <${e.option} style="height: 50px; scroll-margin-top: 150px;" .choiceValue=${"6"}>7</${e.option}>
              </${e.host}>
            </div>
          </div>
        `),i=o.querySelector("#color");if(i._listboxReceivesNoFocus||i._overlayCtrl)return;Object.defineProperty(i,"_scrollTargetNode",{get:()=>o});let a=i.formElements[2],s=i.formElements[i.formElements.length-1];await i.updateComplete,await P(),s.active=!0,await D(1e3),a.active=!0,await D(1e3),t(o.scrollTop).to.equal(116)})}),describe("Accessibility",()=>{it("[axe]: is accessible when opened",async()=>{let o=await c(n`
          <${e.host} label="age" opened>
            <${e.option} .choiceValue=${10}>Item 1</${e.option}>
            <${e.option} .choiceValue=${20}>Item 2</${e.option}>
          </${e.host}>
        `);await o.updateComplete,await o.updateComplete,await t(o).to.be.accessible({ignoredRules:["aria-allowed-role"]})}),it("[axe]: is accessible when closed",async()=>{let o=await c(n`
          <${e.host} label="age">
            <${e.option} .choiceValue=${10}>Item 1</${e.option}>
            <${e.option} .choiceValue=${20}>Item 2</${e.option}>
          </${e.host}>
        `);await t(o).to.be.accessible({ignoredRules:["aria-allowed-role"]})}),it("does not have a tabindex",async()=>{let o=await c(n`<${e.host}></${e.host}>`);t(o.hasAttribute("tabindex")).to.be.false}),it("creates unique ids for all children",async()=>{let o=await c(n`
          <${e.host}>
            <${e.option} .choiceValue=${10}>Item 1</${e.option}>
            <${e.option} .choiceValue=${20} selected>Item 2</${e.option}>
            <${e.option} .choiceValue=${30} id="predefined">Item 3</${e.option}>
          </${e.host}>
        `);t(o.querySelectorAll(m)[0].id).to.exist,t(o.querySelectorAll(m)[1].id).to.exist,t(o.querySelectorAll(m)[2].id).to.equal("predefined")}),it("has a reference to the active option",async()=>{let o=await c(n`
          <${e.host} opened has-no-default-selected autocomplete="none" show-all-on-empty>
            <${e.option} .choiceValue=${"10"} id="first">Item 1</${e.option}>
            <${e.option} .choiceValue=${"20"} id="second">Item 2</${e.option}>
          </${e.host}>
        `),{_activeDescendantOwnerNode:i}=p(o);t(i.getAttribute("aria-activedescendant")).to.be.null,await o.updateComplete,o.activeIndex=0,await o.updateComplete,t(i.getAttribute("aria-activedescendant")).to.equal("first"),l(i,"ArrowDown"),await o.updateComplete,t(i.getAttribute("aria-activedescendant")).to.equal("second")}),it('puts "aria-setsize" on all options to indicate the total amount of options',async()=>{(await c(n`
          <${e.host} autocomplete="none" show-all-on-empty>
            <${e.option} .choiceValue=${10}>Item 1</${e.option}>
            <${e.option} .choiceValue=${20}>Item 2</${e.option}>
            <${e.option} .choiceValue=${30}>Item 3</${e.option}>
          </${e.host}>
        `)).formElements.forEach(i=>{t(i.getAttribute("aria-setsize")).to.equal("3")})}),it('puts "aria-posinset" on all options to indicate their position in the listbox',async()=>{(await c(n`
          <${e.host} autocomplete="none" show-all-on-empty>
            <${e.option} .choiceValue=${10}>Item 1</${e.option}>
            <${e.option} .choiceValue=${20}>Item 2</${e.option}>
            <${e.option} .choiceValue=${30}>Item 3</${e.option}>
          </${e.host}>
        `)).formElements.forEach((i,a)=>{t(i.getAttribute("aria-posinset")).to.equal(`${a+1}`)})})}),describe("Values",()=>{it("registers options",async()=>{let o=await c(n`
          <${e.host}>
            <${e.option} .choiceValue=${10}>Item 1</${e.option}>
            <${e.option} .choiceValue=${20}>Item 2</${e.option}>
          </${e.host}>
        `);t(o.formElements.length).to.equal(2),t(o.formElements).to.eql([o.querySelectorAll(m)[0],o.querySelectorAll(m)[1]])}),it("allows null choiceValue",async()=>{let o=await c(n`
          <${e.host}>
            <${e.option} checked .choiceValue=${null}>Please select value</${e.option}>
            <${e.option} .choiceValue=${20}>Item 2</${e.option}>
          </${e.host}>
        `);if(o._comboboxNode){t(o.modelValue).to.equal("");return}t(o.modelValue).to.be.null}),it("should reset selected value to initial value",async()=>{let o=await c(n`
          <${e.host}>
            <${e.option} .choiceValue=${"10"}>Item 1</${e.option}>
            <${e.option} .choiceValue=${"20"} checked>Item 2</${e.option}>
          </${e.host}>
        `);t(o.modelValue).to.equal("20"),o.setCheckedIndex(0),t(o.modelValue).to.equal("10"),o.reset(),t(o.modelValue).to.equal("20")}),it('should reset selected value to "Please select account" with has-no-default-selected attribute',async()=>{let o=await c(n`
          <${e.host} has-no-default-selected>
            <${e.option} .choiceValue=${"10"}>Item 1</${e.option}>
            <${e.option} .choiceValue=${"20"}>Item 2</${e.option}>
          </${e.host}>
        `);o.setCheckedIndex(1),t(o.modelValue).to.equal("20"),o.reset(),t(o.modelValue).to.equal("")}),it("should reset selected value to initial values when multiple-choice",async()=>{let o=await c(n`
          <${e.host} multiple-choice has-no-default-selected>
            <${e.option} .choiceValue=${"10"}>Item 1</${e.option}>
            <${e.option} .choiceValue=${"20"} checked>Item 2</${e.option}>
            <${e.option} .choiceValue=${"30"} checked>Item 3</${e.option}>
          </${e.host}>
        `);o.setCheckedIndex(0),t(o.modelValue).to.deep.equal(["10","20","30"]),o.reset(),t(o.modelValue).to.deep.equal(["20","30"])}),it("has an activeIndex",async()=>{let o=await c(n`
          <${e.host} has-no-default-selected autocomplete="list">
            <${e.option} .choiceValue=${10}>Item 1</${e.option}>
            <${e.option} .choiceValue=${20}>Item 2</${e.option}>
          </${e.host}>
        `),i=o.formElements;t(o.activeIndex).to.equal(-1),i[1].active=!0,t(i[0].active).to.be.false,t(o.activeIndex).to.equal(1)}),it("should reset activeIndex value",async()=>{let o=await c(n`
          <${e.host} has-no-default-selected>
            <${e.option} .choiceValue=${"10"}>Item 1</${e.option}>
            <${e.option} .choiceValue=${"20"}>Item 2</${e.option}>
          </${e.host}>
        `),i=o.formElements;t(o.activeIndex).to.equal(-1),i[1].active=!0,t(o.activeIndex).to.equal(1),o.reset(),t(o.activeIndex).to.equal(-1)}),it("clears modelValue on clear()",async()=>{let o=await c(n`
          <${e.host} has-no-default-selected>
            <${e.option} .choiceValue=${"10"}>Item 1</${e.option}>
            <${e.option} .choiceValue=${"20"}>Item 2</${e.option}>
          </${e.host}>
        `);o.setCheckedIndex(0),await o.updateComplete,t(o.modelValue).to.deep.equal("10"),o.clear(),await o.updateComplete,t(o.modelValue).to.equal("")}),it("clears modelValue on clear() when multiple-choice",async()=>{let o=await c(n`
          <${e.host} has-no-default-selected multiple-choice>
            <${e.option} .choiceValue=${"10"}>Item 1</${e.option}>
            <${e.option} .choiceValue=${"20"}>Item 2</${e.option}>
          </${e.host}>
        `);o.setCheckedIndex(0),await o.updateComplete,t(o.modelValue).to.eql(["10"]),o.clear(),t(o.modelValue).to.eql([])}),it("keeps interaction states on clear()",async()=>{let o=await c(n`
          <${e.host} has-no-default-selected>
            <${e.option} .choiceValue=${"10"}>Item 1</${e.option}>
            <${e.option} .choiceValue=${"20"}>Item 2</${e.option}>
          </${e.host}>
        `);o.setCheckedIndex(0),await o.updateComplete,t(o.dirty).to.equal(!0),o.clear(),await o.updateComplete,t(o.dirty).to.equal(!0)})}),describe("Interactions",()=>{describe("Keyboard navigation",()=>{describe("Rotate Keyboard Navigation",()=>{it("stops navigation by default at end of option list",async()=>{let o=await c(n`
                <${e.host} opened name="foo" .rotateKeyboardNavigation="${!1}">
                  <${e.option} .choiceValue="${"Artichoke"}">Artichoke</${e.option}>
                  <${e.option} .choiceValue="${"Bla"}">Bla</${e.option}>
                  <${e.option} .choiceValue="${"Chard"}">Chard</${e.option}>
                </${e.host}>
              `),{_listboxNode:i}=p(o);o.activeIndex=0;let a=o.formElements;l(i,"ArrowUp"),t(a[0].active).to.be.true,t(a[1].active).to.be.false,t(a[2].active).to.be.false,o.activeIndex=2,l(i,"ArrowDown"),t(a[0].active).to.be.false,t(a[1].active).to.be.false,t(a[2].active).to.be.true}),it('when "rotate-navigation" provided, selects first option after navigated to next from last and vice versa',async()=>{let o=await c(n`
                <${e.host} opened name="foo" rotate-keyboard-navigation autocomplete="inline">
                  <${e.option} checked .choiceValue="${"Artichoke"}">Artichoke</${e.option}>
                  <${e.option} .choiceValue="${"Bla"}">Bla</${e.option}>
                  <${e.option} .choiceValue="${"Chard"}">Chard</${e.option}>
                </${e.host}>
              `),{_inputNode:i}=p(o);i.dispatchEvent(new Event("focusin",{bubbles:!0,composed:!0})),await o.updateComplete,o.activeIndex=0,t(o.activeIndex).to.equal(0),l(i,"ArrowUp"),await o.updateComplete,t(o.activeIndex).to.equal(2),l(i,"ArrowDown"),t(o.activeIndex).to.equal(0),l(i,"ArrowDown"),t(o.activeIndex).to.equal(1)})}),describe("Enter",()=>{it("[Enter] selects active option",async()=>{let o=await c(n`
              <${e.host} opened name="foo" autocomplete="none" show-all-on-empty>
                <${e.option} .choiceValue="${"Artichoke"}">Artichoke</${e.option}>
                <${e.option} .choiceValue="${"Bla"}">Bla</${e.option}>
                <${e.option} .choiceValue="${"Chard"}">Chard</${e.option}>
              </${e.host}>
            `),{_listboxNode:i}=p(o);o.activeIndex=0;let a=o.formElements;o.checkedIndex=0,l(i,"ArrowDown"),l(i,"Enter"),t(a[1].checked).to.be.true}),it("submits form on [Enter] when inputNode is an instance of HTMLInputNode",async()=>{let o=d.spy(h=>h.preventDefault()),a=(await k(n`
              <form @submit=${o}>
                <${e.host} name="foo">
                  <${e.option} .choiceValue="${"Artichoke"}">Artichoke</${e.option}>
                  <${e.option} .choiceValue="${"Bla"}">Bla</${e.option}>
                  <${e.option} .choiceValue="${"Chard"}">Chard</${e.option}>
                </${e.host}>
                <button type="submit">submit</button>
              </form>
            `)).querySelector('[name="foo"]'),{_inputNode:s}=p(a);s instanceof HTMLInputElement&&(await a.updateComplete,s.focus(),await B({press:"Enter"}),t(o.callCount).to.equal(1))})}),describe("Space",()=>{it('selects active option when "_listboxReceivesNoFocus" is true',async()=>{let o=await c(n`
                <${e.host} opened name="foo" ._listboxReceivesNoFocus="${!1}" autocomplete="none" show-all-on-empty>
                  <${e.option} .choiceValue="${"Artichoke"}">Artichoke</${e.option}>
                  <${e.option} .choiceValue="${"Bla"}">Bla</${e.option}>
                  <${e.option} .choiceValue="${"Chard"}">Chard</${e.option}>
                </${e.host}>
              `),{_listboxNode:i}=p(o);o.activeIndex=0;let a=o.formElements;o.checkedIndex=0,l(i,"ArrowDown"),l(i," "),t(a[1].checked).to.be.true,o.checkedIndex=0,o._listboxReceivesNoFocus=!0,l(i,"ArrowDown"),l(i," "),t(a[1].checked).to.be.false})}),describe("Typeahead",()=>{it("activates a value with single [character] key",async()=>{let o=await c(n`
            <${e.host} opened id="color" name="color" label="Favorite color">
              <${e.option} .choiceValue=${"red"}>Red</${e.option}>
              <${e.option} .choiceValue=${"teal"}>Teal</${e.option}>
              <${e.option} .choiceValue=${"turquoise"}>Turquoise</${e.option}>
            </${e.host}>
          `);if(o._noTypeAhead)return;let{_listboxNode:i}=p(o);o.activeIndex=0,l(i,"t","KeyT"),t(o.activeIndex).to.equal(1)}),it("activates a value with multiple [character] keys",async()=>{let o=await c(n`
            <${e.host} opened id="color" name="color" label="Favorite color">
              <${e.option} .choiceValue=${"red"}>Red</${e.option}>
              <${e.option} .choiceValue=${"teal"}>Teal</${e.option}>
              <${e.option} .choiceValue=${"turquoise"}>Turquoise</${e.option}>
            </${e.host}>
          `);if(o._noTypeAhead)return;let{_listboxNode:i}=p(o);o.activeIndex=0,l(i,"t","KeyT"),t(o.activeIndex).to.equal(1),l(i,"u","KeyU"),t(o.activeIndex).to.equal(2)}),it("selects a value with [character] keys and selectionFollowsFocus",async()=>{let o=await c(n`
            <${e.host} opened id="color" name="color" label="Favorite color" selection-follows-focus>
              <${e.option} .choiceValue=${"red"}>Red</${e.option}>
              <${e.option} .choiceValue=${"teal"}>Teal</${e.option}>
              <${e.option} .choiceValue=${"turquoise"}>Turquoise</${e.option}>
            </${e.host}>
          `);if(o._noTypeAhead)return;let{_listboxNode:i}=p(o);o.checkedIndex=0,l(i,"t","KeyT"),t(o.checkedIndex).to.equal(1),l(i,"u","KeyU"),t(o.checkedIndex).to.equal(2)}),it("clears typedChars after _typeAheadTimeout",async()=>{let o=await c(n`
            <${e.host} opened id="color" name="color" label="Favorite color">
              <${e.option} .choiceValue=${"red"}>Red</${e.option}>
              <${e.option} .choiceValue=${"teal"}>Teal</${e.option}>
              <${e.option} .choiceValue=${"turquoise"}>turquoise</${e.option}>
            </${e.host}>
          `);if(o._noTypeAhead)return;let i=d.useFakeTimers(),{_listboxNode:a}=p(o);l(a,"t","KeyT"),t(o.__typedChars).to.deep.equal(["t"]),l(a,"u","KeyU"),t(o.__typedChars).to.deep.equal(["t","u"]),i.tick(1e3),t(o.__typedChars).to.deep.equal([]),i.restore()}),it("clears scheduled timeouts",async()=>{let o=await c(n`
            <${e.host} opened id="color" name="color" label="Favorite color">
              <${e.option} .choiceValue=${"red"}>Red</${e.option}>
              <${e.option} .choiceValue=${"teal"}>Teal</${e.option}>
              <${e.option} .choiceValue=${"turquoise"}>Turquoise</${e.option}>
            </${e.host}>
          `);if(o._noTypeAhead)return;let{_listboxNode:i}=p(o);o.activeIndex=0,l(i,"t","KeyT");let a=o.__pendingTypeAheadTimeout,s=d.spy(window,"clearTimeout");l(i,"u","KeyU"),t(s.args[0][0]).to.equal(a)})}),it("navigates to first and last option with [Home] and [End] keys",async()=>{let o=await c(n`
              <${e.host} opened>
                <${e.option} .choiceValue=${"10"}>Item 1</${e.option}>
                <${e.option} .choiceValue=${"20"}>Item 2</${e.option}>
                <${e.option} .choiceValue=${"30"} checked>Item 3</${e.option}>
                <${e.option} .choiceValue=${"40"}>Item 4</${e.option}>
              </${e.host}>
            `),{_listboxNode:i}=p(o);o._listboxReceivesNoFocus||(o.activeIndex=2,l(i,"Home"),t(o.activeIndex).to.equal(0),l(i,"End"),t(o.activeIndex).to.equal(3))}),it("navigates through open lists with [ArrowDown] [ArrowUp] keys activates the option",async()=>{let o=await c(n`
              <${e.host} opened has-no-default-selected autocomplete="none" show-all-on-empty>
                <${e.option} .choiceValue=${"Item 1"}>Item 1</${e.option}>
                <${e.option} .choiceValue=${"Item 2"}>Item 2</${e.option}>
                <${e.option} .choiceValue=${"Item 3"}>Item 3</${e.option}>
              </${e.host}>
            `),{_listboxNode:i}=p(o);o.activeIndex=0,o.selectionFollowsFocus=!1,t(o.activeIndex).to.equal(0),t(o.checkedIndex).to.equal(-1),l(i,"ArrowDown"),t(o.activeIndex).to.equal(1),t(o.checkedIndex).to.equal(-1),l(i,"ArrowUp"),t(o.activeIndex).to.equal(0),t(o.checkedIndex).to.equal(-1)})}),describe("Orientation",()=>{it('has a default value of "vertical"',async()=>{let o=await c(n`
            <${e.host} opened name="foo" autocomplete="none" show-all-on-empty>
              <${e.option} .choiceValue="${"Artichoke"}">Artichoke</${e.option}>
              <${e.option} .choiceValue="${"Chard"}">Chard</${e.option}>
            </${e.host}>
          `),{_listboxNode:i}=p(o);t(o.orientation).to.equal("vertical");let a=o.formElements;o.activeIndex=0,await o.updateComplete,t(a[0].active).to.be.true,t(a[1].active).to.be.false,l(i,"ArrowDown"),t(a[0].active).to.be.false,t(a[1].active).to.be.true,l(i,"ArrowUp"),t(a[0].active).to.be.true,t(a[1].active).to.be.false,l(i,"ArrowRight"),t(a[0].active).to.be.true,t(a[1].active).to.be.false,o.activeIndex=1,l(i,"ArrowLeft"),t(a[0].active).to.be.false,t(a[1].active).to.be.true}),it('uses [ArrowLeft] and [ArrowRight] keys when "horizontal"',async()=>{let o=await c(n`
            <${e.host} ._listboxReceivesNoFocus="${!1}" opened name="foo" orientation="horizontal" autocomplete="none" show-all-on-empty>
              <${e.option} .choiceValue="${"Artichoke"}">Artichoke</${e.option}>
              <${e.option} .choiceValue="${"Chard"}">Chard</${e.option}>
            </${e.host}>
          `),{_listboxNode:i}=p(o);t(o.orientation).to.equal("horizontal"),o.activeIndex=0,await o.updateComplete,l(i,"ArrowRight"),t(o.activeIndex).to.equal(1),l(i,"ArrowLeft"),t(o.activeIndex).to.equal(0),l(i,"ArrowDown"),t(o.activeIndex).to.equal(0),o.activeIndex=1,l(i,"ArrowUp"),t(o.activeIndex).to.equal(1),o._listboxReceivesNoFocus=!0,l(i,"ArrowLeft"),t(o.activeIndex).to.equal(1),l(i,"ArrowRight"),t(o.activeIndex).to.equal(1)}),describe("Accessibility",()=>{it("adds aria-orientation attribute to listbox node",async()=>{let o=await c(n`
              <${e.host} name="foo" orientation="horizontal">
                <${e.option} checked .choiceValue="${"Artichoke"}">Artichoke</${e.option}>
                <${e.option} .choiceValue="${"Chard"}">Chard</${e.option}>
              </${e.host}>
            `),{_listboxNode:i}=p(o);t(i.getAttribute("aria-orientation")).to.equal("horizontal")})})}),describe("Multiple Choice",()=>{it("does not uncheck siblings",async()=>{let o=await c(n`
            <${e.host} name="foo" multiple-choice>
              <${e.option} .choiceValue="${"Artichoke"}">Artichoke</${e.option}>
              <${e.option} .choiceValue="${"Chard"}">Chard</${e.option}>
              <${e.option} .choiceValue="${"Chicory"}">Chicory</${e.option}>
              <${e.option} .choiceValue="${"Victoria Plum"}">Victoria Plum</${e.option}>
            </${e.host}>
          `),i=o.formElements;i[0].checked=!0,i[1].checked=!0,t(i[0].checked).to.equal(!0),t(o.modelValue).to.eql(["Artichoke","Chard"])}),it("works via different interaction mechanisms (click, enter, spaces)",async()=>{let o=await c(n`
            <${e.host} name="foo" multiple-choice>
              <${e.option} .choiceValue="${"Artichoke"}">Artichoke</${e.option}>
              <${e.option} .choiceValue="${"Chard"}">Chard</${e.option}>
              <${e.option} .choiceValue="${"Chicory"}">Chicory</${e.option}>
              <${e.option} .choiceValue="${"Victoria Plum"}">Victoria Plum</${e.option}>
            </${e.host}>
          `),{_listboxNode:i}=p(o),a=o.formElements;o.navigateWithinInvoker===void 0&&(a[0].click(),a[1].click(),t(a[0].checked).to.equal(!0),t(o.modelValue).to.eql(["Artichoke","Chard"]),a[1].click(),t(a[0].checked).to.equal(!0),t(o.modelValue).to.eql(["Artichoke"]),o._uncheckChildren(),o.activeIndex=0,l(i,"Enter"),o.activeIndex=1,l(i,"Enter"),t(a[0].checked).to.equal(!0),t(o.modelValue).to.eql(["Artichoke","Chard"]),l(i,"Enter"),t(a[0].checked).to.equal(!0),t(o.modelValue).to.eql(["Artichoke"]),!o._listboxReceivesNoFocus&&(o._uncheckChildren(),o.activeIndex=0,l(i," "),o.activeIndex=1,l(i," "),t(a[0].checked).to.equal(!0),t(o.modelValue).to.eql(["Artichoke","Chard"]),l(i," "),t(a[0].checked).to.equal(!0),t(o.modelValue).to.eql(["Artichoke"])))}),describe("Accessibility",()=>{it('adds aria-multiselectable="true" to listbox node',async()=>{let o=await c(n`
              <${e.host} name="foo" multiple-choice>
                <${e.option} .choiceValue="${"Artichoke"}">Artichoke</${e.option}>
                <${e.option} .choiceValue="${"Chard"}">Chard</${e.option}>
              </${e.host}>
            `),{_listboxNode:i}=p(o);t(i.getAttribute("aria-multiselectable")).to.equal("true")}),it('does not allow "selectionFollowsFocus"',async()=>{let o=await c(n`
              <${e.host} name="foo" multiple-choice>
                <${e.option} checked .choiceValue="${"Artichoke"}">Artichoke</${e.option}>
                <${e.option} .choiceValue="${"Chard"}">Chard</${e.option}>
              </${e.host}>
            `),{_listboxNode:i,_inputNode:a}=p(o);a.focus(),i.dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowDown"})),t(i.getAttribute("aria-multiselectable")).to.equal("true")})})}),describe("Selection Follows Focus",()=>{it("navigates through list with [ArrowDown] [ArrowUp] keys: activates and checks the option",async()=>{function o(h,r){h.forEach((u,$)=>{$===r?t(u.checked).to.be.true:t(u.checked).to.be.false})}let i=await c(n`
              <${e.host} opened selection-follows-focus autocomplete="none" show-all-on-empty>
                  <${e.option} .choiceValue=${10}>Item 1</${e.option}>
                  <${e.option} .choiceValue=${20}>Item 2</${e.option}>
                  <${e.option} .choiceValue=${30}>Item 3</${e.option}>
              </${e.host}>
            `),{_listboxNode:a}=p(i),s=i.formElements;i.activeIndex=0,i.checkedIndex=0,t(i.activeIndex).to.equal(0),t(i.checkedIndex).to.equal(0),o(s,0),l(a,"ArrowDown"),t(i.activeIndex).to.equal(1),t(i.checkedIndex).to.equal(1),o(s,1),l(a,"ArrowUp"),t(i.activeIndex).to.equal(0),t(i.checkedIndex).to.equal(0),o(s,0)}),it("navigates through list with [ArrowLeft] [ArrowRight] keys when horizontal: activates and checks the option",async()=>{function o(h,r){h.forEach((u,$)=>{$===r?t(u.checked).to.be.true:t(u.checked).to.be.false})}let i=await c(n`
              <${e.host} ._listboxReceivesNoFocus="${!1}" opened selection-follows-focus orientation="horizontal" autocomplete="none" show-all-on-empty>
                  <${e.option} .choiceValue=${10}>Item 1</${e.option}>
                  <${e.option} .choiceValue=${20}>Item 2</${e.option}>
                  <${e.option} .choiceValue=${30}>Item 3</${e.option}>
              </${e.host}>
            `),{_listboxNode:a}=p(i),s=i.formElements;i.activeIndex=0,i.checkedIndex=0,t(i.activeIndex).to.equal(0),t(i.checkedIndex).to.equal(0),o(s,0),l(a,"ArrowRight"),t(i.activeIndex).to.equal(1),t(i.checkedIndex).to.equal(1),o(s,1),l(a,"ArrowLeft"),t(i.activeIndex).to.equal(0),t(i.checkedIndex).to.equal(0),o(s,0)}),it("checks first and last option with [Home] and [End] keys",async()=>{let o=await c(n`
              <${e.host} opened selection-follows-focus>
                <${e.option} .choiceValue=${"10"}>Item 1</${e.option}>
                <${e.option} .choiceValue=${"20"}>Item 2</${e.option}>
                <${e.option} .choiceValue=${"30"} checked>Item 3</${e.option}>
                <${e.option} .choiceValue=${"40"}>Item 4</${e.option}>
              </${e.host}>
            `),{_listboxNode:i}=p(o);o._listboxReceivesNoFocus||(t(o.modelValue).to.equal("30"),l(i,"Home"),t(o.modelValue).to.equal("10"),l(i,"End"),t(o.modelValue).to.equal("40"))})}),describe("Disabled Host",()=>{it("cannot be navigated with keyboard if disabled",async()=>{let o=await c(n`
            <${e.host} disabled>
              <${e.option} .choiceValue=${"10"}>Item 1</${e.option}>
              <${e.option} checked .choiceValue=${"20"}>Item 2</${e.option}>
            </${e.host}>
          `),{_listboxNode:i}=p(o);await o.updateComplete;let{checkedIndex:a}=o;l(i,"ArrowDown"),t(o.checkedIndex).to.equal(a)}),it("sync its disabled state to all options",async()=>{let o=await c(n`
            <${e.host} opened>
              <${e.option} .choiceValue=${10} disabled>Item 1</${e.option}>
              <${e.option} .choiceValue=${20}>Item 2</${e.option}>
            </${e.host}>
          `),i=o.formElements;o.disabled=!0,await o.updateComplete,t(i[0].disabled).to.be.true,t(i[1].disabled).to.be.true,o.disabled=!1,await o.updateComplete,t(i[0].disabled).to.be.true,t(i[1].disabled).to.be.false}),it("can be enabled (incl. its options) even if it starts as disabled",async()=>{let o=await c(n`
            <${e.host} disabled>
              <${e.option} .choiceValue=${10} disabled>Item 1</${e.option}>
              <${e.option} .choiceValue=${20}>Item 2</${e.option}>
            </${e.host}>
          `),i=o.formElements;t(i[0].disabled).to.be.true,t(i[1].disabled).to.be.true,o.disabled=!1,await o.updateComplete,t(i[0].disabled).to.be.true,t(i[1].disabled).to.be.false})}),describe("Disabled Options",()=>{it("does not skip disabled options but prevents checking them",async()=>{let o=await c(n`
            <${e.host} opened autocomplete="inline" .selectionFollowsFocus="${!1}">
              <${e.option} .choiceValue=${"Item 1"} checked>Item 1</${e.option}>
              <${e.option} .choiceValue=${"Item 2"} disabled>Item 2</${e.option}>
              <${e.option} .choiceValue=${"Item 3"}>Item 3</${e.option}>
            </${e.host}>
          `),{_listboxNode:i}=p(o);o.activeIndex=0,l(i,"ArrowDown"),t(o.activeIndex).to.equal(1),t(o.checkedIndex).to.equal(0),l(i,"Enter"),t(o.checkedIndex).to.equal(0)}),it("does not check disabled options when selection-follow-focus is enabled",async()=>{let o=await c(n`
            <${e.host} opened autocomplete="inline" .selectionFollowsFocus="${!0}">
              <${e.option} .choiceValue=${"Item 1"} checked>Item 1</${e.option}>
              <${e.option} .choiceValue=${"Item 2"} disabled>Item 2</${e.option}>
              <${e.option} .choiceValue=${"Item 3"}>Item 3</${e.option}>
            </${e.host}>
          `),{_listboxNode:i}=p(o);o.activeIndex=0,l(i,"ArrowDown"),t(o.activeIndex).to.equal(1),t(o.checkedIndex).to.equal(-1),l(i,"ArrowDown"),t(o.activeIndex).to.equal(2),t(o.checkedIndex).to.equal(2)})}),describe("Programmatic interaction",()=>{it("can set active state",async()=>{let o=await c(n`
            <${e.host}>
              <${e.option} .choiceValue=${10}>Item 1</${e.option}>
              <${e.option} .choiceValue=${20} id="myId">Item 2</${e.option}>
            </${e.host}>
          `),{_activeDescendantOwnerNode:i}=p(o),a=o.formElements[1];a.active=!0,t(i.getAttribute("aria-activedescendant")).to.equal("myId")}),it("can set checked state",async()=>{let o=await c(n`
            <${e.host}>
              <${e.option} .choiceValue=${10}>Item 1</${e.option}>
              <${e.option} .choiceValue=${20}>Item 2</${e.option}>
            </${e.host}>
          `),i=o.formElements[1];i.checked=!0,t(o.modelValue).to.equal(20)}),it("does not allow to set checkedIndex or activeIndex to be out of bound",async()=>{let o=await c(n`
            <${e.host} has-no-default-selected autocomplete="list">
              <${e.option} .choiceValue=${10}>Item 1</${e.option}>
            </${e.host}>
          `);t(()=>{o.activeIndex=-1,o.activeIndex=1,o.checkedIndex=-1,o.checkedIndex=1}).to.not.throw(),t(o.checkedIndex).to.equal(-1),t(o.activeIndex).to.equal(-1)}),it("unsets checked on other options when option becomes checked",async()=>{let i=(await c(n`
            <${e.host}>
              <${e.option} .choiceValue=${10}>Item 1</${e.option}>
              <${e.option} .choiceValue=${20}>Item 2</${e.option}>
            </${e.host}>
          `)).formElements;i[0].checked=!0,t(i[0].checked).to.be.true,t(i[1].checked).to.be.false,i[1].checked=!0,t(i[0].checked).to.be.false,t(i[1].checked).to.be.true}),it("unsets active on other options when option becomes active",async()=>{let i=(await c(n`
            <${e.host}>
              <${e.option} active .choiceValue=${10}>Item 1</${e.option}>
              <${e.option} .choiceValue=${20}>Item 2</${e.option}>
            </${e.host}>
          `)).formElements;t(i[0].active).to.be.true,i[1].active=!0,t(i[0].active).to.be.false})}),describe("Interaction states",()=>{it("becomes dirty if value changed once",async()=>{let o=await c(n`
            <${e.host}>
              <${e.option} .choiceValue=${10}>Item 1</${e.option}>
              <${e.option} .choiceValue=${20}>Item 2</${e.option}>
            </${e.host}>
          `);t(o.dirty).to.be.false,o.modelValue=20,t(o.dirty).to.be.true}),it("is prefilled if there is a value on init",async()=>{let o=await c(n`
            <${e.host}>
              <${e.option} checked .choiceValue=${"10"}>Item 1</${e.option}>
            </${e.host}>
          `);t(o.prefilled).to.be.true;let i=await c(n`
            <${e.host}>
              <${e.option} .choiceValue=${null}>Please select a value</${e.option}>
              <${e.option} .choiceValue=${"10"}>Item 1</${e.option}>
            </${e.host}>
          `);t(i.prefilled).to.be.false})}),describe("Validation",()=>{it("can be required",async()=>{let o=await c(n`
            <${e.host} .validators=${[new q]}>
              <${e.option} .choiceValue=${null}>Please select a value</${e.option}>
              <${e.option} .choiceValue=${20}>Item 2</${e.option}>
            </${e.host}>
          `);t(o.hasFeedbackFor).to.include("error"),t(o.validationStates).to.have.a.property("error"),t(o.validationStates.error).to.have.a.property("Required"),o.modelValue=20,t(o.hasFeedbackFor).not.to.include("error"),t(o.validationStates).to.have.a.property("error"),t(o.validationStates.error).not.to.have.a.property("Required")})})}),describe("Complex Data",()=>{it("works for complex array data",async()=>{let o=[{type:"mastercard",label:"Master Card",amount:12e3,active:!0},{type:"visacard",label:"Visa Card",amount:0,active:!1}],i=await c(n`
          <${e.host} label="Favorite color" name="color">
            ${o.map(a=>n`
                <${e.option} .modelValue=${{value:a,checked:!1}}
                  >${a.label}</${e.option}
                >
              `)}
          </${e.host}>
        `);i.setCheckedIndex(0),t(i.modelValue).to.deep.equal({type:"mastercard",label:"Master Card",amount:12e3,active:!0}),i.setCheckedIndex(1),t(i.modelValue).to.deep.equal({type:"visacard",label:"Visa Card",amount:0,active:!1})})}),describe("Instantiation methods",()=>{it('can be instantiated via "document.createElement"',async()=>{let o=!1;try{let i=document.createElement(w),a=document.createElement(C);a.slot="input";let s=document.createElement(m);a.appendChild(s),i.appendChild(a),o=!0}catch(i){throw Error(i.message)}t(o).to.be.true}),it("can be instantiated without options",async()=>{let o=await c(n`
          <${e.host} name="foo">
            <${e.option} .choiceValue=${10} checked>Item 1</${e.option}>
            <${e.option} .choiceValue=${20}>Item 2</${e.option}>
          </${e.host}>
        `),{_listboxNode:i}=p(o);t(i).to.exist,t(i).to.be.instanceOf(g),t(o.querySelector("[role=listbox]")).to.equal(i),t(o.formElements.length).to.equal(2);let a=Array.from(i.children).filter(s=>s.nodeName!=="STYLE");t(a.length).to.equal(2),t(a[0].tagName).to.equal(m.toUpperCase())})}),describe("Href Options",()=>{it("allows anchors to be clicked when a [href] attribute is present",async()=>{let o=await c(n`
          <${e.host}>
            <${e.option}>Google</${e.option}>
            <${e.option} .href=${"https://duckduckgo.com"}>DuckDuck Go</${e.option}>
          </${e.host}>
        `),{_listboxNode:i}=p(o);o.activeIndex=1;let a=o.formElements[1],s=d.spy(a,"click");l(i,"Enter"),t(s).to.have.been.calledOnce}),it("does not allow anchors to be clicked when a [href] attribute is not present",async()=>{let o=await c(n`
          <${e.host}>
            <${e.option}>Google</${e.option}>
            <${e.option} .href=${"https://duckduckgo.com"}>DuckDuck Go</${e.option}>
          </${e.host}>
        `),{_listboxNode:i}=p(o);o.activeIndex=0;let a=o.formElements[0],s=d.spy(a,"click");l(i,"Enter"),t(s).to.not.have.been.called})}),describe("Dynamically adding options",()=>{class o extends y{constructor(){super(),this.options=["option 1","option 2"]}clearOptions(){this.options=[],this.requestUpdate()}addOption(){this.options.push(`option ${this.options.length+1}`),this.requestUpdate()}get withMap(){return this.shadowRoot?.querySelector("#withMap")}get withRepeat(){return this.shadowRoot?.querySelector("#withRepeat")}get registrationComplete(){return Promise.all([this.withMap.registrationComplete,this.withRepeat.registrationComplete])}render(){return n`
            <${e.host} id="withMap">
              ${this.options.map(h=>n` <${e.option} .choiceValue="${h}">${h}</${e.option}> `)}
            </${e.host}>
            <${e.host} id="withRepeat">
              ${T(this.options,h=>h,h=>n`
                  <${e.option} .choiceValue="${h}">${h}</${e.option}>
                `)}
            </${e.host}>
          `}}let i=L(o),a=v(i);it("works with array map and repeat directive",async()=>{let s=u=>u.formElements.map($=>$.choiceValue),h=u=>u.formElements.filter($=>u._listboxNode.contains($)).length===u.formElements.length,r=await k(n`<${a}></${a}>`);t(s(r.withMap)).to.eql(r.options),t(r.withMap.formElements.length).to.equal(2),t(h(r.withMap)).to.be.true,t(s(r.withRepeat)).to.eql(r.options),t(r.withRepeat.formElements.length).to.equal(2),t(h(r.withRepeat)).to.be.true,r.addOption(),await r.updateComplete,t(s(r.withMap)).to.eql(r.options),t(r.withMap.formElements.length).to.equal(3),t(h(r.withMap)).to.be.true,t(s(r.withRepeat)).to.eql(r.options),t(r.withRepeat.formElements.length).to.equal(3),t(h(r.withRepeat)).to.be.true,r.clearOptions(),await r.updateComplete,t(s(r.withMap)).to.eql(r.options),t(r.withMap.formElements.length).to.equal(0),t(h(r.withMap)).to.be.true,t(s(r.withRepeat)).to.eql(r.options),t(r.withRepeat.formElements.length).to.equal(0),t(h(r.withRepeat)).to.be.true})}),describe("Subclassers",()=>{class o extends y{constructor(){super(),this.options=["option 1","option 2"]}clearOptions(){this.options=[],this.requestUpdate()}addOption(){this.options.push(`option ${this.options.length+1}`),this.requestUpdate()}get listbox(){return this.shadowRoot?.querySelector("#listbox")}render(){return n`
            <${e.host} id="listbox">
              ${this.options.map(h=>n` <${e.option} .choiceValue="${h}">${h}</${e.option}> `)}
            </${e.host}>
          `}}let i=L(o),a=v(i);it('calls "_onListboxContentChanged" after externally changing options',async()=>{let s=await k(n`<${a}></${a}>`);await s.listbox.registrationComplete;let h=d.spy(s.listbox,"_onListboxContentChanged");s.addOption(),await s.updateComplete,t(h).to.have.been.calledOnce,s.clearOptions(),await s.updateComplete,t(h).to.have.been.calledTwice}),it('does not calls "_onListboxContentChanged" during connect and disconnected',async()=>{let s=U=>n`<${a} ${F(U)}></${a}>`,{el:h,show:r,hide:u}=await O(s),$=h;await $?.listbox.registrationComplete;let M=d.spy($.listbox,"_onListboxContentChanged");await u(),await r(),t(M).not.to.have.been.called})})})}export{W as runListboxMixinSuite};
