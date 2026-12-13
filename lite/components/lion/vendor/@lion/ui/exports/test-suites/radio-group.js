import{a as t}from"../../../../chunks/chunk-J2VZFOXO.js";import{a as m}from"../../../../chunks/chunk-IQP4ULSK.js";import"../../../../chunks/chunk-ZZMQTJXC.js";import{a as v,b as h}from"../../../../chunks/chunk-OISF3HYX.js";import"../../../../chunks/chunk-NLJYC6X4.js";import{q as u}from"../../../../chunks/chunk-PFY2UBZS.js";import"../../../../chunks/chunk-HNG43TKY.js";import"../../../../chunks/chunk-X5F65XKF.js";import"../../../../chunks/chunk-XZBM657I.js";import"../../../../chunks/chunk-5G3K6R3U.js";import"../../../../chunks/chunk-47RFO7VT.js";import"../../../../chunks/chunk-RA3L3DEB.js";import"../../../../chunks/chunk-JK7PRD3U.js";import"../../../../chunks/chunk-G7OXZUGX.js";import"../../../../chunks/chunk-MUI3SEJC.js";import"../../../../chunks/chunk-D2G323VL.js";import{unsafeStatic as w,expect as s,fixture as f}from"@open-wc/testing";function y({classes:{host:$=h}={},tagString:p}={}){let c=w(m($,p));describe("<lion-radio>",()=>{it("should have type = radio",async()=>{let i=await f(t`
        <${c} name="radio" .choiceValue="${"male"}"></${c}>
      `);s(i.getAttribute("type")).to.equal("radio")}),it("can be reset when unchecked by default",async()=>{let i=await f(t` <${c} name="radio" .choiceValue=${"male"}></${c}> `);s(i._initialModelValue).to.deep.equal({value:"male",checked:!1}),i.checked=!0,s(i.modelValue).to.deep.equal({value:"male",checked:!0}),i.reset(),s(i.modelValue).to.deep.equal({value:"male",checked:!1})}),it("can be reset when checked by default",async()=>{let i=await f(t` <${c} name="radio" .choiceValue=${"male"} checked></${c}> `);s(i._initialModelValue).to.deep.equal({value:"male",checked:!0}),i.checked=!1,s(i.modelValue).to.deep.equal({value:"male",checked:!1}),i.reset(),s(i.modelValue).to.deep.equal({value:"male",checked:!0})})})}import{unsafeStatic as g,expect as o,fixture as q}from"@open-wc/testing";import k from"sinon";var d=q;function V({classes:{host:$=v,radio:p=h}={},tagString:c,childTagString:i}={}){let e={host:g(m($,c)),radio:g(m(p,i))};describe("<lion-radio-group>",()=>{describe("resetGroup",()=>{it("restores to empty modelValue if changes were made",async()=>{let a=await d(t`
          <${e.host} name="gender" label="Gender">
            <${e.radio} label="Male" .choiceValue=${"male"}></${e.radio}>
            <${e.radio} label="Female" .choiceValue=${"female"}></${e.radio}>
          </${e.host}>
        `);a.formElements[0].checked=!0,o(a.modelValue).to.deep.equal("male"),a.resetGroup(),o(a.modelValue).to.deep.equal("")}),it("restores default values if changes were made",async()=>{let a=await d(t`
          <${e.host} name="gender" label="Gender">
            <${e.radio} label="Male" .choiceValue=${"male"}></${e.radio}>
            <${e.radio} label="Female" .modelValue=${{value:"female",checked:!0}}></${e.radio}>
            <${e.radio} label="Other" .choiceValue=${"other"}></${e.radio}>
          </${e.host}>
        `);a.formElements[0].checked=!0,o(a.modelValue).to.deep.equal("male"),a.resetGroup(),o(a.modelValue).to.deep.equal("female"),a.formElements[2].checked=!0,o(a.modelValue).to.deep.equal("other"),a.resetGroup(),await a.formElements[1].updateComplete,await a.updateComplete,o(a.modelValue).to.deep.equal("female")}),it("restores default values if changes were made to a group containing options with formatters",async()=>{let a=r=>r.value.charAt(0),l=await d(t`
          <${e.host} name="gender" label="Gender">
            <${e.radio} label="Male" .formatter=${a} .choiceValue=${"male"}></${e.radio}>
            <${e.radio}
              label="Female"
              .formatter=${a}
              .modelValue=${{value:"female",checked:!0}}
            ></${e.radio}>
            <${e.radio} label="Other" .formatter=${a} .choiceValue=${"other"}></${e.radio}>
          </${e.host}>
        `);l.formElements[0].checked=!0,o(l.modelValue).to.deep.equal("male"),l.resetGroup(),o(l.modelValue).to.deep.equal("female"),l.formElements[2].checked=!0,o(l.modelValue).to.deep.equal("other"),l.resetGroup(),await l.formElements[1].updateComplete,await l.updateComplete,o(l.modelValue).to.deep.equal("female")})}),it("should have role = radiogroup",async()=>{let a=await d(t`
        <${e.host} label="Gender" name="gender">
          <${e.radio} label="male" value="male"></${e.radio}>
          <${e.radio} label="female" value="female" checked></${e.radio}>
        </${e.host}>
      `);o(a.getAttribute("role")).to.equal("radiogroup")}),it('becomes "touched" once a single element of the group changes',async()=>{let a=await d(t`
        <${e.host} name="myGroup">
          <${e.radio}></${e.radio}>
          <${e.radio}></${e.radio}>
        </${e.host}>
      `);a.formElements[1].focus(),o(a.touched).to.equal(!1,"initially, touched state is false"),a.children[1].checked=!0,o(a.touched,"focused via a mouse click, group should be touched").to.be.true}),it("allows selection of only one radio in a named group",async()=>{let a=await d(t`
        <${e.host} name="gender">
          <${e.radio} .modelValue="${{value:"male",checked:!1}}"></${e.radio}>
          <${e.radio} .modelValue="${{value:"female",checked:!1}}"></${e.radio}>
        </${e.host}>
      `),l=a.formElements[0],r=l.querySelector("input"),n=a.formElements[1],b=n.querySelector("input");o(l.checked).to.equal(!1),o(n.checked).to.equal(!1),r.focus(),r.click(),o(l.checked).to.equal(!0),o(n.checked).to.equal(!1),b.focus(),b.click(),o(l.checked).to.equal(!1),o(n.checked).to.equal(!0)}),it("is accessible",async()=>{let a=await d(t`
        <${e.host} label="My group" name="gender">
          <${e.radio} label="male" value="male"></${e.radio}>
          <${e.radio} label="female" value="female" checked></${e.radio}>
        </${e.host}>
      `);await o(a).to.be.accessible()}),it("is accessible when the group is disabled",async()=>{let a=await d(t`
        <${e.host} label="My group" name="gender" disabled>
          <${e.radio} label="male" value="male"></${e.radio}>
          <${e.radio} label="female" value="female" checked></${e.radio}>
        </${e.host}>
      `);await o(a).to.be.accessible()}),it("is accessible when an option is disabled",async()=>{let a=await d(t`
        <${e.host} label="My group" name="gender">
          <${e.radio} label="male" value="male" disabled></${e.radio}>
          <${e.radio} label="female" value="female" checked></${e.radio}>
        </${e.host}>
      `);await o(a).to.be.accessible()}),it("does not invoke feedbackCondition when removed from DOM",async()=>{let a=k.spy(),r=(await d(t`
        <div>
          <${e.host} name="gender" .feedbackCondition="${a}">
            <${e.radio} label="Male" value="male"></${e.radio}>
            <${e.radio} label="Female" value="female"></${e.radio}>
          </${e.host}>
        </div>
      `)).firstElementChild;await r.updateComplete,a.resetHistory(),r.remove(),o(a).to.not.have.been.called}),it("does not invoke feedbackCondition when removed from DOM with validators and touched",async()=>{let a=k.spy(),r=(await d(t`
        <div>
          <${e.host}
            name="gender"
            .validators=${[new u]}
            .feedbackCondition="${a}"
          >
            <${e.radio} label="Male" value="male"></${e.radio}>
            <${e.radio} label="Female" value="female"></${e.radio}>
          </${e.host}>
        </div>
      `)).firstElementChild;r.touched=!0,await r.updateComplete,a.resetHistory(),r.remove(),o(a).to.not.have.been.called}),it("updates validity when a selected option is removed from a connected group",async()=>{let a=await d(t`
        <${e.host} name="gender" .validators=${[new u]}>
          <${e.radio} label="Male" .choiceValue=${"male"}></${e.radio}>
          <${e.radio} label="Female" .choiceValue=${"female"}></${e.radio}>
        </${e.host}>
      `);a.formElements[0].checked=!0,o(a.modelValue).to.equal("male"),o(a.hasFeedbackFor).to.deep.equal([]),a.formElements[0].remove(),o(a.modelValue).to.equal(""),o(a.hasFeedbackFor).to.deep.equal(["error"])}),it("updates validity when a selected option is moved to another connected group",async()=>{let a=await d(t`
        <div>
          <${e.host} id="group1" name="g1" .validators=${[new u]}>
            <${e.radio} id="r1" label="Option 1" .choiceValue=${"1"}></${e.radio}>
          </${e.host}>
          <${e.host} id="group2" name="g2" .validators=${[new u]}>
            <${e.radio} id="r2" label="Option 2" .choiceValue=${"2"}></${e.radio}>
          </${e.host}>
        </div>
      `),l=a.querySelector("#group1"),r=a.querySelector("#group2"),n=a.querySelector("#r1");l.formElements[0].checked=!0,o(l.hasFeedbackFor).to.deep.equal([]),o(r.hasFeedbackFor).to.deep.equal(["error"]),r.appendChild(n),await l.updateComplete,await r.updateComplete,o(l.hasFeedbackFor).to.deep.equal(["error"]),o(r.hasFeedbackFor).to.deep.equal([])})})}export{V as runRadioGroupSuite,y as runRadioSuite};
