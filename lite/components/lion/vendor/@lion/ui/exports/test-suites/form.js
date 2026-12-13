import{a as m}from"../../../../chunks/chunk-MM2ULX4C.js";import{a}from"../../../../chunks/chunk-J2VZFOXO.js";import{a as c}from"../../../../chunks/chunk-IQP4ULSK.js";import{a as w,b as S}from"../../../../chunks/chunk-OISF3HYX.js";import{a as E}from"../../../../chunks/chunk-MFLCX4L4.js";import{a as f}from"../../../../chunks/chunk-CHRHR3YI.js";import{a as p,b as $}from"../../../../chunks/chunk-27KRYXS4.js";import"../../../../chunks/chunk-NLJYC6X4.js";import{c as y,d as g}from"../../../../chunks/chunk-AECLYKFR.js";import"../../../../chunks/chunk-KSBJSVXJ.js";import{l as h,q as u}from"../../../../chunks/chunk-PFY2UBZS.js";import"../../../../chunks/chunk-HNG43TKY.js";import"../../../../chunks/chunk-X5F65XKF.js";import"../../../../chunks/chunk-XZBM657I.js";import"../../../../chunks/chunk-5G3K6R3U.js";import"../../../../chunks/chunk-47RFO7VT.js";import"../../../../chunks/chunk-RA3L3DEB.js";import"../../../../chunks/chunk-JK7PRD3U.js";import"../../../../chunks/chunk-G7OXZUGX.js";import"../../../../chunks/chunk-MUI3SEJC.js";import"../../../../chunks/chunk-D2G323VL.js";import{spy as l}from"sinon";import{fixture as Q,unsafeStatic as b,aTimeout as U,defineCE as W,oneEvent as v,expect as o}from"@open-wc/testing";function X({classes:{host:x=E,"checkbox-group":k=p,"radio-group":N=w,fieldset:q=f,checkbox:F=$,listbox:G=y,option:V=g,radio:L=S}={},tagString:T,checkboxGroupTagString:_,radioGroupTagString:O,fieldsetTagString:C,checkboxTagString:R,listboxTagString:B,optionTagString:A,radioTagString:H}={}){let D=c(k,_),j=c(N,O),z=c(q,C),I=c(F,R),J=c(G,B),K=c(V,A),M=c(L,H),P=W(class extends h{get slots(){return{input:()=>document.createElement("input")}}}),t={host:b(c(x,T)),"checkbox-group":b(D),"radio-group":b(j),fieldset:b(z),checkbox:b(I),listbox:b(J),option:b(K),radio:b(M),child:b(P)},r=Q;describe("<lion-form>",()=>{it("is an instance of LionFieldSet",async()=>{let e=await r(a`
        <${t.host}>
          <form></form>
        </${t.host}>
      `);o(e).to.be.instanceOf(f)}),it("relies on the native form for its accessible role",async()=>{let e=await r(a`
        <${t.host}>
          <form></form>
        </${t.host}>
      `);o(e.getAttribute("role")).to.be.null}),it("has a custom reset that gets triggered by native reset",async()=>{let e=await r(a`
        <${t.host}>
          <form>
            <${t.child} name="firstName" .modelValue="${"Foo"}"></${t.child}>
            <input type="reset" value="reset-button" />
          </form>
        </${t.host}>
      `),s=e.querySelector("input[type=reset]");e.formElements.firstName.modelValue="updatedFoo",o(e.modelValue).to.deep.equal({firstName:"updatedFoo"}),e.reset(),o(e.modelValue).to.deep.equal({firstName:"Foo"}),e.formElements.firstName.modelValue="updatedFoo",o(e.modelValue).to.deep.equal({firstName:"updatedFoo"}),s.click(),o(e.modelValue).to.deep.equal({firstName:"Foo"})}),it("dispatches reset events",async()=>{let e=await r(a`
        <${t.host}>
          <form>
            <${t.child} name="firstName" .modelValue="${"Foo"}"></${t.child}>
          </form>
        </${t.host}>
      `);setTimeout(()=>e.reset());let s=await v(e,"reset");o(s).to.be.instanceOf(Event),o(s.type).to.equal("reset"),o(s.target).to.equal(e),o(s.bubbles).to.be.true,o(s.composed).to.be.false}),it("works with the native submit event (triggered via a button)",async()=>{let e=l();(await r(a`
        <${t.host} @submit=${e}>
          <form>
            <button type="submit">submit</button>
          </form>
        </${t.host}>
      `)).querySelector("button").click(),o(e.callCount).to.equal(1)}),it("dispatches submit events",async()=>{let e=await r(a`
        <${t.host}>
          <form>
            <button type="submit">submit</button>
          </form>
        </${t.host}>
      `),s=e.querySelector("button");setTimeout(()=>s.click());let i=await v(e,"submit");o(i).to.be.instanceOf(Event),o(i.type).to.equal("submit"),o(i.target).to.equal(e),o(i.bubbles).to.be.true,o(i.composed).to.be.false}),it("redispatches a submit event on the native form node when calling submit() imperatively",async()=>{let e=l(),s=await r(a`
        <${t.host}>
          <form @submit=${e}>
            <button type="submit">submit</button>
          </form>
        </${t.host}>
      `),i=l(s,"submit"),n=l(s,"submitGroup");s.submit(),o(i.calledOnce).to.be.true,o(e.calledOnce).to.be.true,o(n.calledOnce).to.be.true}),it("handles internal submit handler before dispatch",async()=>{let e=await r(a`
        <${t.host}>
          <form>
            <button type="submit">submit</button>
          </form>
        </${t.host}>
      `),s=e.querySelector("button"),i=l(e,"submitGroup"),n=l(e,"dispatchEvent");await U(0),s.click(),o(i).to.be.calledBefore(n)}),it("handles internal submit handler before dispatch",async()=>{let e=await r(a`
        <${t.host}>
          <form>
            <button type="submit">submit</button>
          </form>
        </${t.host}>
      `),s=e.querySelector("button"),i=l(e,"submitGroup"),n=l(e,"dispatchEvent");s.click(),o(n.args[0][0].type).to.equal("submit"),o(i).to.be.calledBefore(n)}),it("handles internal reset handler before dispatch",async()=>{let e=await r(a`
        <${t.host}>
          <form>
            <button type="reset">reset</button>
          </form>
        </${t.host}>
      `),s=e.querySelector("button"),i=l(e,"resetGroup"),n=l(e,"dispatchEvent");s.click(),o(n.args[0][0].type).to.equal("reset"),o(i).to.be.calledBefore(n)}),it("sets focus on submit to the first erroneous form element",async()=>{let e=await r(a`
        <${t.host}>
          <form>
            <${t.child} name="firstName" .modelValue=${"Foo"} .validators=${[new u]}></${t.child}>
            <${t.child} name="lastName" .validators=${[new u]}></${t.child}>
            <button type="submit">submit</button>
          </form>
        </${t.host}>
      `);o(e.getAttribute("aria-invalid")).to.equal("false");let s=e.querySelector("button"),i=l(e,"dispatchEvent");s.click(),o(i.args.map(n=>n[0].type)).to.contain("submit"),o(m(e.formElements[1]._inputNode)).to.be.true}),it("sets focus on submit to the first erroneous form element within a fieldset",async()=>{let e=await r(a`
        <${t.host}>
          <form>
            <${t.fieldset} name="name">
              <${t.child} name="firstName" .modelValue=${"Foo"} .validators=${[new u]}></${t.child}>
              <${t.child} name="lastName" .validators=${[new u]}></${t.child}>
            </${t.fieldset}>
            <button type="submit">submit</button>
          </form>
        </${t.host}>
      `),s=e.querySelector("button"),i=l(e,"dispatchEvent");s.click(),o(i.args.map(d=>d[0].type)).to.contain("submit");let n=e.formElements[0];o(m(n.formElements[1]._inputNode)).to.be.true}),it("sets focus on submit to the first form element within a erroneous fieldset",async()=>{let e=await r(a`
        <${t.host}>
          <form>
            <${t.fieldset} name="name" .validators=${[new u]}>
              <${t.child} name="firstName"></${t.child}>
              <${t.child} name="lastName"></${t.child}>
            </${t.fieldset}>
            <button type="submit">submit</button>
          </form>
        </${t.host}>
      `),s=e.querySelector("button"),i=l(e,"dispatchEvent");s.click(),o(i.args.map(d=>d[0].type)).to.contain("submit");let n=e.formElements[0];o(m(n.formElements[0]._inputNode)).to.be.true}),it("sets focus on submit to the first form element within a erroneous fieldset within another fieldset",async()=>{let e=await r(a`
        <${t.host}>
          <form>
            <${t.fieldset} name="parentFieldset">
              <${t.fieldset} name="childFieldset" .validators="${[new u]}">
                <${t.child} name="firstName"></${t.child}>
              </${t.fieldset}>
            </${t.fieldset}>

            <button type="submit">submit</button>
          </form>
        </${t.host}>
      `),s=e.querySelector("button"),d=e.formElements[0].formElements[0].formElements[0];s.click(),o(m(d._focusableNode)).to.be.true}),it("sets focus on submit to the first form element within a erroneous listbox",async()=>{let e=await r(a`
        <${t.host}>
          <form>
            <${t.listbox} name="name" .validators="${[new u]}">
              <${t.option} value="a">a</${t.option}>
              <${t.option} value="b">b</${t.option}>
            </${t.listbox}>
            <button type="submit">submit</button>
          </form>
        </${t.host}>
      `);e.querySelector("button").click();let i=e.formElements[0];o(m(i._inputNode)).to.be.true}),it("sets focus on submit to the first form element within a erroneous listbox within a fieldset",async()=>{let e=await r(a`
        <${t.host}>
          <form>
            <${t.fieldset} name="fieldset">
              <${t.listbox} name="name" .validators="${[new u]}">
                <${t.option} value="a">a</${t.option}>
                <${t.option} value="b">b</${t.option}>
              </${t.listbox}>
            </${t.fieldset}>
            <button type="submit">submit</button>
          </form>
        </${t.host}>
      `);e.querySelector("button").click();let n=e.formElements[0].formElements[0];o(m(n._inputNode)).to.be.true}),it("sets focus on submit to the first form element within a erroneous checkbox-group",async()=>{let e=await r(a`
        <${t.host}>
          <form>
            <${t["checkbox-group"]} name="name" .validators="${[new u]}">
              <${t.checkbox} .choiceValue=${"a"} label="a"></${t.checkbox}>
              <${t.checkbox} .choiceValue=${"b"} label="b"></${t.checkbox}>
            </${t["checkbox-group"]}>
            <button type="submit">submit</button>
          </form>
        </${t.host}>
      `),s=e.querySelector("button"),n=e.formElements[0].formElements[0];s.click(),o(m(n._focusableNode)).to.be.true}),it("sets focus on submit to the first form element within a erroneous radio-group",async()=>{let e=await r(a`
        <${t.host}>
          <form>
              <${t["radio-group"]} name="name" .validators="${[new u]}">
                <${t.radio} .choiceValue=${"a"} label="a"></${t.radio}>
                <${t.radio} .choiceValue=${"b"} label="b"></${t.radio}>
              </${t["radio-group"]}>
            </${t.fieldset}>

            <button type="submit">submit</button>
          </form>
        </${t.host}>
      `),s=e.querySelector("button"),n=e.formElements[0].formElements[0];s.click(),o(m(n._focusableNode)).to.be.true})})}export{X as runFormSuite};
