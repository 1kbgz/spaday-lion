import{a as K}from"./chunk-ULZKY4SX.js";import{a as le,b as $e,c as He,d as Re}from"./chunk-RQKJ6UAH.js";import{a as xe}from"./chunk-QTL4D3KQ.js";import{a as N}from"./chunk-YWSVDPVV.js";import{a as We}from"./chunk-MM2ULX4C.js";import{a as H}from"./chunk-IQP4ULSK.js";import{a as ft}from"./chunk-CHRHR3YI.js";import{a as ve}from"./chunk-NLJYC6X4.js";import{H as Ee,I as mt,J as Se,K as we,b as _e,c as dt,g as oe,h as Te,i as te,j as De,k as je,l as ze,n as Ae,o as Ue,p as ct,q as X,s as ut,t as z,u as Ne,y as Ie}from"./chunk-PFY2UBZS.js";import{b as rt,i as Ge}from"./chunk-X5F65XKF.js";import{f as Pe}from"./chunk-RA3L3DEB.js";import{k as B}from"./chunk-D2G323VL.js";import{expect as h,fixture as D,fixtureSync as pt,html as G,unsafeStatic as qe}from"@open-wc/testing";import Oe from"sinon";var Xe=class extends Se(ve){},Ye=class extends Se(ve){_syncNameToParentFormGroup(){this.name=this._parentFormGroup?.name||""}},Je=class extends Se(ve){},Ke=class extends mt(we(B)){};function xt({classes:{host:F=Ke,child:_=Je,childFoo:$=Xe,childBar:w=Ye,fieldset:u=ft}={},choiceType:r="single",parentTagString:f,childTagString:a,childTagStringFoo:l,childTagStringBar:i}={}){let e={host:H(F,f),child:H(_,a),childFoo:H($,l),childBar:H(w,i),fieldset:H(u)},t={host:qe(e.host),child:qe(e.child),childFoo:qe(e.childFoo),childBar:qe(e.childBar),fieldset:qe(e.fieldset)},{host:s,child:n}=e;describe(`ChoiceGroupMixin: ${s}`,()=>{r==="single"&&(it("has a single modelValue representing initial checked values",async()=>{let o=await D(G`
          <${t.host} name="gender[]">
            <${t.child} .choiceValue=${"male"}></${t.child}>
            <${t.child} .choiceValue=${"female"} checked></${t.child}>
            <${t.child} .choiceValue=${"other"}></${t.child}>
          </${t.host}>
        `);h(o._initialModelValue).to.eql("female"),h(o.modelValue).to.eql("female"),o.formElements[0].checked=!0,h(o._initialModelValue).to.eql("female"),h(o.modelValue).to.eql("male")}),it("has a single modelValue representing the currently checked radio value",async()=>{let o=await D(G`
          <${t.host} name="gender[]">
            <${t.child} .choiceValue=${"male"}></${t.child}>
            <${t.child} .choiceValue=${"female"} checked></${t.child}>
            <${t.child} .choiceValue=${"other"}></${t.child}>
          </${t.host}>
        `);h(o.modelValue).to.equal("female"),o.formElements[0].checked=!0,h(o.modelValue).to.equal("male"),o.formElements[2].checked=!0,h(o.modelValue).to.equal("other")}),it("has a single formattedValue representing the currently checked radio value",async()=>{let o=await D(G`
          <${t.host} name="gender">
            <${t.child} .choiceValue=${"male"}></${t.child}>
            <${t.child} .choiceValue=${"female"} checked></${t.child}>
            <${t.child} .choiceValue=${"other"}></${t.child}>
          </${t.host}>
        `);h(o.formattedValue).to.equal("female"),o.formElements[0].checked=!0,h(o.formattedValue).to.equal("male"),o.formElements[2].checked=!0,h(o.formattedValue).to.equal("other")})),it('throws if a child element without a modelValue like { value: "foo", checked: false } tries to register',async()=>{let o=await D(G`
        <${t.host} name="gender[]">
          <${t.child} .choiceValue=${"male"}></${t.child}>
          <${t.child} .choiceValue=${"female"} checked></${t.child}>
          <${t.child} .choiceValue=${"other"}></${t.child}>
        </${t.host}>
      `),m=await D(G`
        <${t.child} .modelValue=${"Lara"}></${t.child}>
      `);h(()=>{o.addFormElement(m)}).to.throw(`The ${s} name="gender[]" does not allow to register ${n} with .modelValue="Lara" - The modelValue should represent an Object { value: "foo", checked: false }`)}),it("automatically sets the name property of child fields to its own name",async()=>{let o=await D(G`
        <${t.host} name="gender[]">
          <${t.child} .choiceValue=${"female"} checked></${t.child}>
          <${t.child} .choiceValue=${"other"}></${t.child}>
        </${t.host}>
      `);h(o.formElements[0].name).to.equal("gender[]"),h(o.formElements[1].name).to.equal("gender[]");let m=await D(G`
        <${t.child} .choiceValue=${"male"}></${t.child}>
      `);o.appendChild(m),h(o.formElements[2].name).to.equal("gender[]")}),it("automatically updates the name property of child fields to its own name",async()=>{let o=await D(G`
        <${t.host} name="gender[]">
          <${t.child}></${t.child}>
          <${t.child}></${t.child}>
        </${t.host}>
      `);h(o.formElements[0].name).to.equal("gender[]"),h(o.formElements[1].name).to.equal("gender[]"),o.name="gender2[]",await o.updateComplete,h(o.formElements[0].name).to.equal("gender2[]"),h(o.formElements[1].name).to.equal("gender2[]")}),it("prevents updating the name property of a child if it is different from its parent",async()=>{let o=customElements.get(s),m=customElements.get(n);if(!o||!m)throw new Error("The choice-group fixture requires resolved constructors.");let v=`${n}-scoped`,U=`${s}-${v}-group`,R=qe(v),de=qe(U),ie=await D(G`
            <${de} name="gender[]">
              <${R}></${R}>
              <${R}></${R}>
            </${de}>
          `,{scopedElements:{[U]:class extends o{},[v]:class extends m{}}});h(ie.formElements[0].name).to.equal("gender[]"),h(ie.formElements[1].name).to.equal("gender[]"),ie.formElements[0].name="gender2[]",await ie.formElements[0].updateComplete,h(ie.formElements[0].name).to.equal("gender[]")}),it("allows updating the name property of a child if parent tagName does not include childTagname",async()=>{let o=await D(G`
        <${t.host} name="gender[]">
          <${t.childFoo}></${t.childFoo}>
          <${t.childFoo}></${t.childFoo}>
        </${t.host}>
      `);h(o.formElements[0].name).to.equal("gender[]"),h(o.formElements[1].name).to.equal("gender[]"),o.formElements[0].name="gender2[]",await o.formElements[0].updateComplete,h(o.formElements[0].name).to.equal("gender2[]")}),it("allows setting the condition for syncing the name property of a child to parent",async()=>{let o=await D(G`
        <${t.host} name="gender[]">
          <${t.childBar}></${t.childBar}>
          <${t.childBar}></${t.childBar}>
        </${t.host}>
      `);h(o.formElements[0].name).to.equal("gender[]"),h(o.formElements[1].name).to.equal("gender[]"),o.formElements[0].name="gender2[]",await o.formElements[0].updateComplete,h(o.formElements[0].name).to.equal("gender[]")}),it("adjusts the name of a child element if it has a different name than the group",async()=>{let o=await D(G`
        <${t.host} name="gender[]">
          <${t.child} .choiceValue=${"female"} checked></${t.child}>
          <${t.child} .choiceValue=${"other"}></${t.child}>
        </${t.host}>
      `),m=await D(G`
        <${t.child} name="foo" .choiceValue=${"male"}></${t.child}>
      `);o.addFormElement(m),await m.updateComplete,h(m.name).to.equal("gender[]")}),it("can set initial modelValue on creation",async()=>{let o=await D(G`
        <${t.host} name="gender[]" .modelValue=${"other"}>
          <${t.child} .choiceValue=${"male"}></${t.child}>
          <${t.child} .choiceValue=${"female"}></${t.child}>
          <${t.child} .choiceValue=${"other"}></${t.child}>
        </${t.host}>
      `);r==="single"?h(o.modelValue).to.equal("other"):h(o.modelValue).to.deep.equal(["other"]),h(o.formElements[2].checked).to.be.true}),it("can set initial serializedValue on creation",async()=>{let o=await D(G`
        <${t.host} name="gender[]" .serializedValue=${"other"}>
          <${t.child} .choiceValue=${"male"}></${t.child}>
          <${t.child} .choiceValue=${"female"}></${t.child}>
          <${t.child} .choiceValue=${"other"}></${t.child}>
        </${t.host}>
      `);r==="single"?h(o.serializedValue).to.equal("other"):h(o.serializedValue).to.deep.equal(["other"]),h(o.formElements[2].checked).to.be.true}),it("can set initial formattedValue on creation",async()=>{let o=await D(G`
        <${t.host} name="gender[]" .formattedValue=${"other"}>
          <${t.child} .choiceValue=${"male"}></${t.child}>
          <${t.child} .choiceValue=${"female"}></${t.child}>
          <${t.child} .choiceValue=${"other"}></${t.child}>
        </${t.host}>
      `);r==="single"?h(o.formattedValue).to.equal("other"):h(o.formattedValue).to.deep.equal(["other"]),h(o.formElements[2].checked).to.be.true}),it("correctly handles modelValue being set before registrationComplete",async()=>{let o=pt(G`
        <${t.host} name="gender[]" .modelValue=${null}>
          <${t.child} .choiceValue=${"male"}></${t.child}>
          <${t.child} .choiceValue=${"female"}></${t.child}>
          <${t.child} .choiceValue=${"other"}></${t.child}>
        </${t.host}>
      `);r==="single"?(o.modelValue="other",await o.registrationComplete,h(o.modelValue).to.equal("other")):(o.modelValue=["other"],await o.registrationComplete,h(o.modelValue).to.deep.equal(["other"]))}),it("correctly handles serializedValue being set before registrationComplete",async()=>{let o=pt(G`
        <${t.host} name="gender[]" .serializedValue=${null}>
          <${t.child} .choiceValue=${"male"}></${t.child}>
          <${t.child} .choiceValue=${"female"}></${t.child}>
          <${t.child} .choiceValue=${"other"}></${t.child}>
        </${t.host}>
      `);r==="single"?(o.serializedValue="other",await o.registrationComplete,h(o.serializedValue).to.equal("other")):(o.serializedValue=["other"],await o.registrationComplete,h(o.serializedValue).to.deep.equal(["other"]))}),it("can handle null and undefined modelValues",async()=>{let o=await D(G`
        <${t.host} name="gender[]" .modelValue=${null}>
          <${t.child} .choiceValue=${"male"}></${t.child}>
          <${t.child} .choiceValue=${"female"}></${t.child}>
          <${t.child} .choiceValue=${"other"}></${t.child}>
        </${t.host}>
      `);r==="single"?h(o.modelValue).to.equal(""):h(o.modelValue).to.deep.equal([]),o.modelValue=void 0,await o.updateComplete,r==="single"?h(o.modelValue).to.equal(""):h(o.modelValue).to.deep.equal([])}),it("can handle complex data via choiceValue",async()=>{let o=new Date(2018,11,24,10,33,30,0),m=await D(G`
        <${t.host} name="data[]">
          <${t.child} .choiceValue=${{some:"data"}}></${t.child}>
          <${t.child} .choiceValue=${o} checked></${t.child}>
        </${t.host}>
      `);r==="single"?(h(m.modelValue).to.equal(o),m.formElements[0].checked=!0,h(m.modelValue).to.deep.equal({some:"data"})):(h(m.modelValue).to.deep.equal([o]),m.formElements[0].checked=!0,h(m.modelValue).to.deep.equal([{some:"data"},o]))}),it("can handle 0 and empty string as valid values",async()=>{let o=await D(G`
        <${t.host} name="data[]">
          <${t.child} .choiceValue=${0} checked></${t.child}>
          <${t.child} .choiceValue=${""}></${t.child}>
        </${t.host}>
      `);r==="single"?(h(o.modelValue).to.equal(0),o.formElements[1].checked=!0,h(o.modelValue).to.equal("")):(h(o.modelValue).to.deep.equal([0]),o.formElements[1].checked=!0,h(o.modelValue).to.deep.equal([0,""]))}),it("can check a choice by supplying an available modelValue",async()=>{let o=await D(G`
        <${t.host} name="gender[]">
          <${t.child}
            .modelValue="${{value:"male",checked:!1}}"
          ></${t.child}>
          <${t.child}
            .modelValue="${{value:"female",checked:!0}}"
          ></${t.child}>
          <${t.child}
            .modelValue="${{value:"other",checked:!1}}"
          ></${t.child}>
        </${t.host}>
      `);r==="single"?h(o.modelValue).to.equal("female"):h(o.modelValue).to.deep.equal(["female"]),o.modelValue="other",h(o.formElements[2].checked).to.be.true}),it("can check a choice by supplying an available modelValue even if this modelValue is an array or object",async()=>{let o=await D(G`
        <${t.host} name="gender[]">
          <${t.child}
            .modelValue="${{value:{v:"male"},checked:!1}}"
          ></${t.child}>
          <${t.child}
            .modelValue="${{value:{v:"female"},checked:!0}}"
          ></${t.child}>
          <${t.child}
            .modelValue="${{value:{v:"other"},checked:!1}}"
          ></${t.child}>
        </${t.host}>
      `);r==="single"?h(o.modelValue).to.eql({v:"female"}):h(o.modelValue).to.deep.equal([{v:"female"}]),r==="single"?o.modelValue={v:"other"}:o.modelValue=[{v:"other"}],h(o.formElements[2].checked).to.be.true}),it("expect child nodes to only fire one model-value-changed event per instance",async()=>{let o=0,m=await D(G`
        <${t.host}
          name="gender[]"
          @model-value-changed=${()=>{o+=1}}
        >
          <${t.child} .choiceValue=${"male"}></${t.child}>
          <${t.child}
            .modelValue=${{value:"female",checked:!0}}
          ></${t.child}>
          <${t.child} .choiceValue=${"other"}></${t.child}>
        </${t.host}>
      `);o=0,m.formElements[0].checked=!0,h(o).to.equal(1),m.formElements[0].checked=!0,h(o).to.equal(1),m.formElements[2].checked=!0,h(o).to.equal(2),r==="single"&&(m.modelValue="foo",h(o).to.equal(2),m.modelValue="male",h(o).to.equal(3)),r==="multiple"&&(m.modelValue=["foo","male","female","other"],h(o).to.equal(2),m.modelValue=["female","other"],h(o).to.equal(3))}),it("can be required",async()=>{let o=await D(G`
        <${t.host} name="gender[]" .validators=${[new X]}>
          <${t.child} .choiceValue=${"male"}></${t.child}>
          <${t.child}
            .choiceValue=${{subObject:"satisfies required"}}
          ></${t.child}>
        </${t.host}>
      `);h(o.hasFeedbackFor).to.include("error"),h(o.validationStates.error).to.exist,h(o.validationStates.error.Required).to.exist,o.formElements[0].checked=!0,h(o.hasFeedbackFor).not.to.include("error"),h(o.validationStates.error).to.exist,h(o.validationStates.error.Required).to.not.exist,o.formElements[1].checked=!0,h(o.hasFeedbackFor).not.to.include("error"),h(o.validationStates.error).to.exist,h(o.validationStates.error.Required).to.not.exist}),it("returns serialized value",async()=>{let o=await D(G`
        <${t.host} name="gender[]">
          <${t.child} .choiceValue=${"male"}></${t.child}>
          <${t.child} .choiceValue=${"female"}></${t.child}>
        </${t.host}>
      `);o.formElements[0].checked=!0,r==="single"?h(o.serializedValue).to.deep.equal("male"):h(o.serializedValue).to.deep.equal(["male"])}),it("returns serialized value on unchecked state",async()=>{let o=await D(G`
        <${t.host} name="gender[]">
          <${t.child} .choiceValue=${"male"}></${t.child}>
          <${t.child} .choiceValue=${"female"}></${t.child}>
        </${t.host}>
      `);r==="single"?h(o.serializedValue).to.deep.equal(""):h(o.serializedValue).to.deep.equal([])}),it("can be cleared",async()=>{let o=await D(G`
        <${t.host} name="gender[]">
          <${t.child} .choiceValue=${"male"}></${t.child}>
          <${t.child} .choiceValue=${"female"}></${t.child}>
        </${t.host}>
      `);o.formElements[0].checked=!0,o.clear(),r==="single"?h(o.serializedValue).to.deep.equal(""):h(o.serializedValue).to.deep.equal([])}),describe("multipleChoice",()=>{it("has multiple _initialModelValue representing initial checked values",async()=>{let o=await D(G`
          <${t.host} multiple-choice name="animals[]">
            <${t.child} .choiceValue=${"dog"} checked></${t.child}>
            <${t.child} .choiceValue=${"cat"} checked></${t.child}>
            <${t.child} .choiceValue=${"lion"}></${t.child}>
          </${t.host}>
        `);h(o._initialModelValue).to.eql(["dog","cat"]),h(o.modelValue).to.eql(["dog","cat"]),o.formElements[2].checked=!0,h(o._initialModelValue).to.eql(["dog","cat"]),h(o.modelValue).to.eql(["dog","cat","lion"])}),it("has a single modelValue representing all currently checked values",async()=>{let o=await D(G`
          <${t.host} multiple-choice name="gender[]">
            <${t.child} .choiceValue=${"male"}></${t.child}>
            <${t.child} .choiceValue=${"female"} checked></${t.child}>
            <${t.child} .choiceValue=${"other"}></${t.child}>
          </${t.host}>
        `);h(o.modelValue).to.eql(["female"]),o.formElements[0].checked=!0,h(o.modelValue).to.eql(["male","female"]),o.formElements[2].checked=!0,h(o.modelValue).to.eql(["male","female","other"])}),it("has a single serializedValue representing all currently checked values",async()=>{let o=await D(G`
          <${t.host} multiple-choice name="gender[]">
            <${t.child} .choiceValue=${"male"}></${t.child}>
            <${t.child} .choiceValue=${"female"} checked></${t.child}>
            <${t.child} .choiceValue=${"other"}></${t.child}>
          </${t.host}>
        `);h(o.serializedValue).to.eql(["female"]),o.formElements[0].checked=!0,h(o.serializedValue).to.eql(["male","female"]),o.formElements[2].checked=!0,h(o.serializedValue).to.eql(["male","female","other"])}),it("has a single formattedValue representing all currently checked values",async()=>{let o=await D(G`
          <${t.host} multiple-choice name="gender[]">
            <${t.child} .choiceValue=${"male"}></${t.child}>
            <${t.child} .choiceValue=${"female"} checked></${t.child}>
            <${t.child} .choiceValue=${"other"}></${t.child}>
          </${t.host}>
        `);h(o.formattedValue).to.eql(["female"]),o.formElements[0].checked=!0,h(o.formattedValue).to.eql(["male","female"]),o.formElements[2].checked=!0,h(o.formattedValue).to.eql(["male","female","other"])}),it("can check multiple checkboxes by setting the modelValue",async()=>{let o=await D(G`
          <${t.host} multiple-choice name="gender[]">
            <${t.child} .choiceValue=${"male"}></${t.child}>
            <${t.child} .choiceValue=${"female"}></${t.child}>
            <${t.child} .choiceValue=${"other"}></${t.child}>
          </${t.host}>
        `);o.modelValue=["male","other"],h(o.modelValue).to.eql(["male","other"]),h(o.formElements[0].checked).to.be.true,h(o.formElements[2].checked).to.be.true}),it("unchecks non-matching checkboxes when setting the modelValue",async()=>{let o=await D(G`
          <${t.host} multiple-choice name="gender[]">
            <${t.child} .choiceValue=${"male"} checked></${t.child}>
            <${t.child} .choiceValue=${"female"}></${t.child}>
            <${t.child} .choiceValue=${"other"} checked></${t.child}>
          </${t.host}>
        `);h(o.modelValue).to.eql(["male","other"]),h(o.formElements[0].checked).to.be.true,h(o.formElements[2].checked).to.be.true,o.modelValue=["female"],h(o.formElements[0].checked).to.be.false,h(o.formElements[1].checked).to.be.true,h(o.formElements[2].checked).to.be.false})}),describe("Integration with a parent form/fieldset",()=>{it("will serialize all children with their serializedValue",async()=>{let o=await D(G`
          <${t.fieldset}>
            <${t.host} name="gender[]">
              <${t.child} .choiceValue=${"male"} checked disabled></${t.child}>
              <${t.child} .choiceValue=${"female"} checked></${t.child}>
              <${t.child} .choiceValue=${"other"}></${t.child}>
            </${t.host}>
          </${t.fieldset}>
        `);r==="single"?h(o.serializedValue).to.deep.equal({"gender[]":["female"]}):h(o.serializedValue).to.deep.equal({"gender[]":[["female"]]})})}),describe("Modelvalue event propagation",()=>{it("sends one event for single select choice-groups",async()=>{let o=Oe.spy(),m=Oe.spy(),v=await D(G`
        <${t.fieldset} name="form">
          <${t.host} name="choice-group">
            <${t.child} id="option1" .choiceValue="${"1"}" checked></${t.child}>
            <${t.child} id="option2" .choiceValue="${"2"}"></${t.child}>
          </${t.host}>
        </${t.fieldset}>
      `),U=v.querySelector("[name=choice-group]");if(U.multipleChoice)return;let R=v.querySelector("#option1"),de=v.querySelector("#option2");v.addEventListener("model-value-changed",o),U?.addEventListener("model-value-changed",m),de.checked=!0,R.checked=!1,h(m.callCount).to.equal(1);let ie=m.firstCall.args[0];h(ie.target).to.equal(U),h(ie.detail.formPath).to.eql([U]),h(ie.detail.isTriggeredByUser).to.be.false,h(o.callCount).to.equal(1);let he=o.firstCall.args[0];h(he.target).to.equal(v),h(he.detail.formPath).to.eql([U,v]),h(he.detail.isTriggeredByUser).to.be.false})}),it("does not invoke feedbackCondition when removed from DOM",async()=>{let o=Oe.spy(),v=(await D(G`
        <div>
          <${t.host} name="group" .feedbackCondition="${o}">
            <${t.child} label="Option 1" .choiceValue=${"1"}></${t.child}>
            <${t.child} label="Option 2" .choiceValue=${"2"}></${t.child}>
          </${t.host}>
        </div>
      `)).firstElementChild;await v.updateComplete,o.resetHistory(),v.remove(),h(o).to.not.have.been.called}),it("does not invoke feedbackCondition when removed from DOM with validators and touched",async()=>{let o=Oe.spy(),v=(await D(G`
        <div>
          <${t.host}
            name="group"
            .validators=${[new X]}
            .feedbackCondition="${o}"
          >
            <${t.child} label="Option 1" .choiceValue=${"1"}></${t.child}>
            <${t.child} label="Option 2" .choiceValue=${"2"}></${t.child}>
          </${t.host}>
        </div>
      `)).firstElementChild;v.touched=!0,await v.updateComplete,o.resetHistory(),v.remove(),h(o).to.not.have.been.called})})}import{expect as E,fixture as Q,html as Z,unsafeStatic as Ft}from"@open-wc/testing";import Qe from"sinon";var et=class extends Se(ve){constructor(){super(),this.type="checkbox"}};function Ze(F,_,$){E(F===_,$).to.be.true}function _t({classes:F={},tagString:_}={}){let $=H(F?.host,_,et),w=Ft($);describe(`ChoiceInputMixin: ${$}`,()=>{it("is hidden when attribute hidden is true",async()=>{let u=await Q(Z`<${w} hidden></${w}>`);E(u).not.to.be.displayed}),it("has choiceValue",async()=>{let u=await Q(Z`<${w} .choiceValue=${"foo"}></${w}>`);E(u.choiceValue).to.equal("foo"),E(u.modelValue).to.deep.equal({value:"foo",checked:!1})}),it("can handle complex data via choiceValue",async()=>{let u=new Date(2018,11,24,10,33,30,0),r=await Q(Z`<${w} .choiceValue=${u}></${w}>`);E(r.choiceValue).to.equal(u),E(r.modelValue.value).to.equal(u)}),it('fires one "model-value-changed" event if choiceValue or checked state or modelValue changed',async()=>{let u=0,r=await Q(Z`
      <${w}
        @model-value-changed=${()=>{u+=1}}
        .choiceValue=${"foo"}
      ></${w}>
    `);E(u).to.equal(1),r.checked=!0,E(u).to.equal(2),r.checked=!0,r.choiceValue="foo",r.modelValue={value:"foo",checked:!0},E(u).to.equal(2),r.modelValue={value:"foo",checked:!1},E(u).to.equal(3)}),it('fires one "user-input-changed" event after user interaction',async()=>{let u=0,r=await Q(Z`
      <${w}
        @user-input-changed="${()=>{u+=1}}"
      >
        <input slot="input" />
      </${w}>
    `),{_inputNode:f}=N(r);E(u).to.equal(0);let a=f;a.dispatchEvent(new CustomEvent("input",{bubbles:!0})),E(u).to.equal(0),a.dispatchEvent(new CustomEvent("change",{bubbles:!0})),E(u).to.equal(1)}),it('fires one "click" event when clicking label or input, using the right target',async()=>{let u=Qe.spy(),r=await Q(Z`
        <${w}
          @click="${u}"
        >
          <input slot="input" />
        </${w}>
      `),{_inputNode:f,_labelNode:a}=N(r);r.click(),Ze(u.args[0][0].target,r,"host click event target"),E(u.callCount).to.equal(1),a.click(),Ze(u.args[1][0].target,a,"label click event target"),E(u.callCount).to.equal(2),f.click(),Ze(u.args[2][0].target,f,"input click event target"),E(u.callCount).to.equal(3)}),it('adds "isTriggerByUser" flag on model-value-changed',async()=>{let u,r=await Q(Z`
      <${w}
        @model-value-changed="${a=>{u=a.detail.isTriggeredByUser}}"
      >
        <input slot="input" />
      </${w}>
    `),{_inputNode:f}=N(r);f.dispatchEvent(new CustomEvent("change",{bubbles:!0})),E(u).to.be.true}),it("can be required",async()=>{let u=await Q(Z`
      <${w} .choiceValue=${"foo"} .validators=${[new X]}></${w}>
    `);E(u.hasFeedbackFor).to.include("error"),E(u.validationStates.error).to.exist,E(u.validationStates.error.Required).to.exist,u.checked=!0,E(u.hasFeedbackFor).not.to.include("error"),E(u.validationStates.error).to.exist,E(u.validationStates.error.Required).not.to.exist}),describe("Checked state synchronization",()=>{it("synchronizes checked state initially (via attribute or property)",async()=>{let u=await Q(Z`<${w}></${w}>`);E(u.checked).to.equal(!1,"initially unchecked");let r=await Q(Z`
        <${w} .checked=${!0}></${w}>
      `);E(r.checked).to.equal(!0,"initially checked via attribute")}),it("can be checked and unchecked programmatically",async()=>{let u=await Q(Z`<${w}></${w}>`),{_inputNode:r}=N(u);E(u.checked).to.be.false,u.checked=!0,E(u.checked).to.be.true,await u.updateComplete,E(r.checked).to.be.true}),it("can be checked and unchecked via user interaction",async()=>{let u=await Q(Z`<${w}></${w}>`),{_inputNode:r}=N(u);r.click(),E(u.checked).to.be.true,r.click(),await u.updateComplete,u.type==="checkbox"&&E(u.checked).to.be.false}),it("can not toggle the checked state when disabled via user interaction",async()=>{let u=await Q(Z`<${w} disabled></${w}>`),{_inputNode:r}=N(u);r.dispatchEvent(new CustomEvent("change",{bubbles:!0})),E(u.checked).to.be.false}),it("synchronizes modelValue to checked state and vice versa",async()=>{let u=await Q(Z`<${w} .choiceValue=${"foo"}></${w}>`);E(u.checked).to.be.false,E(u.modelValue).to.deep.equal({checked:!1,value:"foo"}),u.checked=!0,E(u.checked).to.be.true,E(u.modelValue).to.deep.equal({checked:!0,value:"foo"})}),it("ensures optimal synchronize performance by preventing redundant computation steps",async()=>{let u=await Q(Z`<${w} .choiceValue=${"foo"}></${w}>`);E(u.checked).to.be.false;let r=Qe.spy(u,"__syncModelCheckedToChecked"),f=Qe.spy(u,"__syncCheckedToModel");u.checked=!0,E(u.modelValue.checked).to.be.true,E(r.callCount).to.equal(0),E(f.callCount).to.equal(1),u.modelValue={value:"foo",checked:!1},E(u.checked).to.be.false,E(r.callCount).to.equal(1),E(f.callCount).to.equal(1),u.checked=!1,u.modelValue={value:"foo",checked:!1},E(r.callCount).to.equal(1),E(f.callCount).to.equal(1)}),it("synchronizes checked state to [checked] attribute for styling purposes",async()=>{let u=i=>i.hasAttribute("checked"),r=await Q(Z`<${w}></${w}>`),f=await Q(Z`
        <${w} .checked=${!0}>
          <input slot="input" />
        </${w}>
      `),{_inputNode:a}=N(r),{_inputNode:l}=N(f);E(u(r)).to.equal(!1,"initial unchecked element"),E(u(f)).to.equal(!0,"initial checked element"),a.click(),l.click(),await r.updateComplete,E(r.checked).to.be.true,E(u(r)).to.equal(!0,"user click checked"),r.type==="checkbox"&&E(u(f)).to.equal(!1,"user click unchecked"),r.checked=!1,f.checked=!0,r.checked=!0,f.checked=!1,await r.updateComplete,E(u(r)).to.equal(!0,"programmatically checked"),E(u(f)).to.equal(!1,"programmatically unchecked"),r.checked=!1,f.checked=!0,r.modelValue={value:"",checked:!0},f.modelValue={value:"",checked:!1},await r.updateComplete,E(u(r)).to.equal(!0,"modelValue checked"),E(u(f)).to.equal(!1,"modelValue unchecked")})}),describe("Format/parse/serialize loop",()=>{it("creates a modelValue object like { checked: true, value: foo } on init",async()=>{let u=await Q(Z`<${w} .choiceValue=${"foo"}></${w}>`);E(u.modelValue).deep.equal({value:"foo",checked:!1});let r=await Q(Z`
        <${w} .choiceValue=${"foo"} .checked=${!0}></${w}>
      `);E(r.modelValue).deep.equal({value:"foo",checked:!0})}),it("creates a formattedValue based on modelValue.value",async()=>{let u=await Q(Z`<${w}></${w}>`);E(u.formattedValue).to.equal("");let r=await Q(Z`
        <${w} .choiceValue=${"foo"}></${w}>
      `);E(r.formattedValue).to.equal("foo")}),it("can clear the checked state",async()=>{let u=await Q(Z`<${w}></${w}>`);u.modelValue={value:"foo",checked:!0},u.clear(),E(u.modelValue).deep.equal({value:"foo",checked:!1})})}),describe("Interaction states",()=>{it("is considered prefilled when checked and not considered prefilled when unchecked",async()=>{let u=await Q(Z`<${w} .checked=${!0}></${w}>`);E(u.prefilled).equal(!0,"checked element not considered prefilled");let r=await Q(Z`<${w}></${w}>`);E(r.prefilled).equal(!1,"unchecked element not considered prefilled")})})})}import{expect as ne,fixture as ht,html as $t,unsafeStatic as bt}from"@open-wc/testing";function Nt({classes:F={},tagString:_,childTagString:$}={}){let w=class extends ve{get slots(){return{...super.slots,input:()=>document.createElement("input")}}},u=H(F?.child,$,w),r=class extends we(B){constructor(){super(),this._isFormOrFieldset=!0,this._repropagationRole="fieldset"}},f=H(F?.host,_,r),a=bt(f),l=bt(u);beforeEach(()=>{xe()}),describe("FormGroupMixin with LionField",()=>{it('serializes undefined values as "" (nb radios/checkboxes are always serialized)',async()=>{let i=await ht($t`
        <${a}>
          <${l} name="custom[]"></${l}>
          <${l} name="custom[]"></${l}>
        </${a}>
      `);i.formElements["custom[]"][0].modelValue="custom 1",i.formElements["custom[]"][1].modelValue=void 0,ne(i.serializedValue).to.deep.equal({"custom[]":["custom 1",""]})})}),describe("Screen reader relations (aria-describedby) for child inputs and fieldsets",()=>{let i,e;before(()=>{i=async(t="feedback")=>await ht($t`
        <${a} name="l1_g">
          <${l} name="l1_fa">
            <div slot="${t}" id="msg_l1_fa"></div>
            <!-- field referred by: #msg_l1_fa (local), #msg_l1_g (parent/group) -->
          </${l}>

          <${l} name="l1_fb">
            <div slot="${t}" id="msg_l1_fb"></div>
            <!-- field referred by: #msg_l1_fb (local), #msg_l1_g (parent/group) -->
          </${l}>

          <!-- [ INNER FIELDSET ] -->

          <${a} name="l2_g">
            <${l} name="l2_fa">
              <div slot="${t}" id="msg_l2_fa"></div>
              <!-- field referred by: #msg_l2_fa (local), #msg_l2_g (parent/group), #msg_l1_g (grandparent/group.group) -->
            </${l}>

            <${l} name="l2_fb">
              <div slot="${t}" id="msg_l2_fb"></div>
              <!-- field referred by: #msg_l2_fb (local), #msg_l2_g (parent/group), #msg_l1_g (grandparent/group.group) -->
            </${l}>

            <div slot="${t}" id="msg_l2_g"></div>
            <!-- group referred by: #msg_l2_g (local), #msg_l1_g (parent/group)  -->
          </${a}>

          <!-- [ / INNER FIELDSET ] -->

          <div slot="${t}" id="msg_l1_g"></div>
          <!-- group referred by: #msg_l1_g (local) -->
        </${a}>
      `),e=async(t,{cleanupPhase:s=!1}={})=>{let n=t.querySelector("#msg_l1_g"),o=t.querySelector("#msg_l1_fa"),m=t.querySelector("#msg_l1_fb"),v=t.querySelector("#msg_l2_g"),U=t.querySelector("#msg_l2_fa"),R=t.querySelector("#msg_l2_fb"),de=t.querySelector("input[name=l1_fa]"),ie=t.querySelector("input[name=l1_fb]"),he=t.querySelector("input[name=l2_fa]"),fe=t.querySelector("input[name=l2_fb]");if(s){let ce=t.querySelector("[name=l1_fa]"),V=t.querySelector("[name=l1_fb]"),J=t.querySelector("[name=l2_fa]"),p=t.querySelector("[name=l2_fb]");ce._parentFormGroup.removeChild(ce),await ce.updateComplete,V._parentFormGroup.removeChild(V),await V.updateComplete,J._parentFormGroup.removeChild(J),await J.updateComplete,p._parentFormGroup.removeChild(p),await p.updateComplete,ne(de.getAttribute("aria-describedby")).to.not.contain(n.id,"l1 input(a) refers parent/group"),ne(ie.getAttribute("aria-describedby")).to.not.contain(n.id,"l1 input(b) refers parent/group"),ne(de.getAttribute("aria-describedby")).to.contain(o.id,"l1 input(a) refers local field"),ne(ie.getAttribute("aria-describedby")).to.contain(m.id,"l1 input(b) refers local field"),ne(he.getAttribute("aria-describedby")).to.not.contain(n.id,"l2 input(a) refers grandparent/group.group"),ne(fe.getAttribute("aria-describedby")).to.not.contain(n.id,"l2 input(b) refers grandparent/group.group");let y=t.querySelector("[name=l2_g]");ne(y.__descriptionElementsInParentChain.size).to.not.equal(0),y._parentFormGroup.removeChild(y),await y.updateComplete,ne(y.__descriptionElementsInParentChain.size).to.equal(0)}else{ne(de.getAttribute("aria-describedby")).to.contain(n.id,"l1 input(a) refers parent/group"),ne(ie.getAttribute("aria-describedby")).to.contain(n.id,"l1 input(b) refers parent/group"),ne(de.getAttribute("aria-describedby")).to.contain(o.id,"l1 input(a) refers local field"),ne(ie.getAttribute("aria-describedby")).to.contain(m.id,"l1 input(b) refers local field"),ne(he.getAttribute("aria-describedby")).to.contain(n.id,"l2 input(a) refers grandparent/group.group"),ne(fe.getAttribute("aria-describedby")).to.contain(n.id,"l2 input(b) refers grandparent/group.group");let ce=he.getAttribute("aria-describedby");ne(ce.indexOf(U.id)<ce.indexOf(v.id)<ce.indexOf(n.id)).to.equal(!0,"order of ids");let V=fe.getAttribute("aria-describedby");ne(V.indexOf(R.id)<V.indexOf(v.id)<V.indexOf(n.id)).to.equal(!0,"order of ids")}}}),it(`reads feedback message belonging to fieldset when child input is focused
        (via aria-describedby)`,async()=>{await e(await i("feedback"))}),it.skip("cleans up feedback message belonging to fieldset on disconnect",async()=>{let t=await i("feedback");await e(t,{cleanupPhase:!0})})})}import{aTimeout as Mt,defineCE as tt,expect as d,fixture as g,html as b,triggerFocusFor as gt,unsafeStatic as Me}from"@open-wc/testing";import ke from"sinon";function Tt({classes:F={},tagString:_,childTagString:$}={}){class w extends ze{get slots(){return{...super.slots,input:()=>document.createElement("input")}}}let u=H(F?.child,$,w);class r extends we(B){constructor(){super(),this._isFormOrFieldset=!0,this._repropagationRole="fieldset"}}let f=H(F?.host,_,r),a=Me(f),l=Me(u),i=b`
  <${l} name="gender[]"></${l}>
  <${l} name="gender[]"></${l}>
  <${l} name="color"></${l}>
  <${l} name="hobbies[]"></${l}>
  <${l} name="hobbies[]"></${l}>
`;beforeEach(()=>{xe()}),describe("FormGroupMixin",()=>{it("has a fieldName based on the label",async()=>{let e=await g(b`<${a} label="foo">${i}</${a}>`),{_labelNode:t}=N(e);d(e.fieldName).to.equal(t.textContent);let s=await g(b`<${a}><label slot="label">bar</label>${i}</${a}>`),{_labelNode:n}=N(s);d(s.fieldName).to.equal(n.textContent)}),it("has a fieldName based on the name if no label exists",async()=>{let e=await g(b`<${a} name="foo">${i}</${a}>`);d(e.fieldName).to.equal(e.name)}),it("can override fieldName",async()=>{let e=await g(b`
      <${a} label="foo" .fieldName="${"bar"}">${i}</${a}>
    `);d(e.__fieldName).to.equal(e.fieldName)}),it(`${f} has an up to date list of every form element in .formElements`,async()=>{let e=await g(b`<${a}>${i}</${a}>`);d(e.formElements._keys().length).to.equal(3),d(e.formElements["hobbies[]"].length).to.equal(2),e.removeChild(e.formElements["hobbies[]"][0]),d(e.formElements._keys().length).to.equal(3),d(e.formElements["hobbies[]"].length).to.equal(1)}),it("supports in html wrapped form elements",async()=>{let e=await g(b`
      <${a}>
        <div>
          <${l} name="foo"></${l}>
        </div>
      </${a}>
    `);d(e.formElements.length).to.equal(1),e.children[0].removeChild(e.formElements.foo),d(e.formElements.length).to.equal(0)}),it("handles names with ending [] as an array",async()=>{let e=await g(b`<${a}>${i}</${a}>`);e.formElements["gender[]"][0].modelValue={value:"male"},e.formElements["hobbies[]"][0].modelValue={checked:!1,value:"chess"},e.formElements["hobbies[]"][1].modelValue={checked:!1,value:"rugby"},d(e.formElements._keys().length).to.equal(3),d(e.formElements["hobbies[]"].length).to.equal(2),d(e.formElements["hobbies[]"][0].modelValue.value).to.equal("chess"),d(e.formElements["gender[]"][0].modelValue.value).to.equal("male"),d(e.modelValue["hobbies[]"]).to.deep.equal([{checked:!1,value:"chess"},{checked:!1,value:"rugby"}])}),it("throws if name is the same as its parent",async()=>{let e=console.info;console.info=()=>{};let t,s=await g(b`<${a} name="foo"></${a}>`);try{s.addFormElement(Object.assign(document.createElement(u),{name:"foo"}))}catch(n){t=n}d(t).to.be.instanceOf(TypeError),d(t.message).to.equal('You can not have the same name "foo" as your parent'),console.info=e}),it("throws if same name without ending [] is used",async()=>{let e=console.info;console.info=()=>{};let t,s=await g(b`<${a}></${a}>`);try{s.addFormElement(Object.assign(document.createElement(u),{name:"fooBar"})),s.addFormElement(Object.assign(document.createElement(u),{name:"fooBar"}))}catch(n){t=n}d(t).to.be.instanceOf(TypeError),d(t.message).to.equal('Name "fooBar" is already registered - if you want an array add [] to the end'),console.info=e}),it("can dynamically add/remove elements",async()=>{let e=await g(b`<${a}>${i}</${a}>`),t=await g(b`<${l} name="lastName"></${l}>`),{_inputNode:s}=N(e);d(e.formElements._keys().length).to.equal(3),e.appendChild(t),d(e.formElements._keys().length).to.equal(4),s.removeChild(t),d(e.formElements._keys().length).to.equal(3)}),it("can read/write all values (of every input) via this.modelValue",async()=>{let e=await g(b`
      <${a}>
        <${l} name="lastName"></${l}>
        <${a} name="newfieldset">${i}</${a}>
      </${a}>
    `),t=e.querySelector(f);e.formElements.lastName.modelValue="Bar",t.formElements["hobbies[]"][0].modelValue={checked:!0,value:"chess"},t.formElements["hobbies[]"][1].modelValue={checked:!1,value:"football"},t.formElements["gender[]"][0].modelValue={checked:!1,value:"male"},t.formElements["gender[]"][1].modelValue={checked:!1,value:"female"},t.formElements.color.modelValue={checked:!1,value:"blue"},d(e.modelValue).to.deep.equal({lastName:"Bar",newfieldset:{"hobbies[]":[{checked:!0,value:"chess"},{checked:!1,value:"football"}],"gender[]":[{checked:!1,value:"male"},{checked:!1,value:"female"}],color:{checked:!1,value:"blue"}}}),await Mt(0),e.modelValue={lastName:2,newfieldset:{"hobbies[]":[{checked:!0,value:"chess"},{checked:!1,value:"baseball"}],"gender[]":[{checked:!1,value:"male"},{checked:!1,value:"female"}],color:{checked:!1,value:"blue"}}},d(t.formElements["hobbies[]"][0].modelValue).to.deep.equal({checked:!0,value:"chess"}),d(t.formElements["hobbies[]"][1].modelValue).to.deep.equal({checked:!1,value:"baseball"}),d(e.formElements.lastName.modelValue).to.equal(2)}),it("works with document.createElement",async()=>{let e=document.createElement(f),t=document.createElement(u);t.name="planet",t.modelValue="earth",d(e.formElements.length).to.equal(0);let s=await g("<div></div>");e.appendChild(t),s.appendChild(e),d(e.formElements.length).to.equal(1),await e.registrationComplete,d(e.modelValue).to.deep.equal({planet:"earth"})}),it("does not list disabled values in this.modelValue",async()=>{let e=await g(b`
      <${a}>
        <${l} name="a" disabled .modelValue="${"x"}"></${l}>
        <${l} name="b" .modelValue="${"x"}"></${l}>
        <${a} name="newFieldset">
          <${l} name="c" .modelValue="${"x"}"></${l}>
          <${l} name="d" disabled .modelValue="${"x"}"></${l}>
        </${a}>
        <${a} name="disabledFieldset" disabled>
          <${l} name="e" .modelValue="${"x"}"></${l}>
        </${a}>
      </${a}>
    `);d(e.modelValue).to.deep.equal({b:"x",newFieldset:{c:"x"}})}),it("allows overriding whether fields are included in when fetching modelValue/serializedValue etc.",async()=>{class e extends we(B){constructor(){super(),this._isFormOrFieldset=!0,this._repropagationRole="fieldset"}_getFromAllFormElementsFilter(m,v){return v==="serializedValue"?!m.disabled:!0}}let t=tt(e),s=Me(t),n=await g(b`
          <${s}>
            <${l} name="a" disabled .modelValue="${"x"}"></${l}>
            <${l} name="b" .modelValue="${"x"}"></${l}>
            <${s} name="newFieldset">
              <${l} name="c" .modelValue="${"x"}"></${l}>
              <${l} name="d" disabled .modelValue="${"x"}"></${l}>
            </${s}>
            <${s} name="disabledFieldset" disabled>
              <${l} name="e" .modelValue="${"x"}"></${l}>
            </${s}>
          </${s}>
        `);d(n.modelValue).to.deep.equal({a:"x",b:"x",newFieldset:{c:"x",d:"x"},disabledFieldset:{e:"x"}}),d(n.serializedValue).to.deep.equal({b:"x",newFieldset:{c:"x"}})}),it("allows imperatively passing a filter function to _getFromAllFormElements",async()=>{class e extends we(B){constructor(){super(),this._isFormOrFieldset=!0,this._repropagationRole="fieldset"}_getFromAllFormElementsFilter(m,v){return v==="serializedValue"?!m.disabled:!0}}let t=tt(e),s=Me(t),n=await g(b`
          <${s}>
            <${l} name="a" disabled .modelValue="${"x"}"></${l}>
            <${l} name="b" .modelValue="${"x"}"></${l}>
            <${s} name="newFieldset">
              <${l} name="c" .modelValue="${"x"}"></${l}>
              <${l} name="d" disabled .modelValue="${"x"}"></${l}>
            </${s}>
            <${s} name="disabledFieldset" disabled>
              <${l} name="e" .modelValue="${"x"}"></${l}>
            </${s}>
          </${s}>
        `);d(n._getFromAllFormElements("serializedValue")).to.eql({b:"x",newFieldset:{c:"x"}}),d(n._getFromAllFormElements("serializedValue",()=>!0)).to.eql({a:"x",b:"x",newFieldset:{c:"x"},disabledFieldset:{}})}),it("does not throw if setter data of this.modelValue can not be handled",async()=>{let e=await g(b`
      <${a}>
        <${l} name="firstName" .modelValue=${"foo"}></${l}>
        <${l} name="lastName" .modelValue=${"bar"}></${l}>
      </${a}>
    `),t={firstName:"foo",lastName:"bar"};d(e.modelValue).to.deep.equal(t),e.modelValue=void 0,d(e.modelValue).to.deep.equal(t),e.modelValue=null,d(e.modelValue).to.deep.equal(t)}),it("disables/enables all its formElements if it becomes disabled/enabled",async()=>{let e=await g(b`<${a} disabled>${i}</${a}>`);d(e.formElements.color.disabled).to.be.true,d(e.formElements["hobbies[]"][0].disabled).to.be.true,d(e.formElements["hobbies[]"][1].disabled).to.be.true,e.disabled=!1,await e.updateComplete,d(e.formElements.color.disabled).to.equal(!1),d(e.formElements["hobbies[]"][0].disabled).to.equal(!1),d(e.formElements["hobbies[]"][1].disabled).to.equal(!1)}),it("does not propagate/override initial disabled value on nested form elements",async()=>{let e=await g(b`
      <${a}>
        <${a} name="sub" disabled>${i}</${a}>
      </${a}>
    `);d(e.disabled).to.equal(!1),d(e.formElements.sub.disabled).to.be.true,d(e.formElements.sub.formElements.color.disabled).to.be.true,d(e.formElements.sub.formElements["hobbies[]"][0].disabled).to.be.true,d(e.formElements.sub.formElements["hobbies[]"][1].disabled).to.be.true}),it("can set initial modelValue on creation",async()=>{let e=await g(b`
      <${a} .modelValue=${{lastName:"Bar"}}>
        <${l} name="lastName"></${l}>
      </${a}>
    `);d(e.modelValue).to.eql({lastName:"Bar"})}),it("can set initial serializedValue on creation",async()=>{let e=await g(b`
      <${a} .modelValue=${{lastName:"Bar"}}>
        <${l} name="lastName"></${l}>
      </${a}>
    `);d(e.modelValue).to.eql({lastName:"Bar"})}),describe("Validation",()=>{it("validates on init",async()=>{class e extends oe{static get validatorName(){return"IsCat"}execute(n){return n!=="cat"}}let t=await g(b`
        <${a}>
          <${l} name="color" .validators=${[new e]} .modelValue=${"blue"}></${l}>
        </${a}>
      `);d(t.formElements.color.validationStates.error.IsCat).to.be.true}),it("validates when a value changes",async()=>{let e=await g(b`<${a}>${i}</${a}>`),t=ke.spy(e,"validate");e.formElements.color.modelValue={checked:!0,value:"red"},d(t.callCount).to.equal(1)}),it("has a special validator for all children - can be checked via this.error.FormElementsHaveNoError",async()=>{class e extends oe{static get validatorName(){return"IsCat"}execute(n){return n!=="cat"}}let t=await g(b`
        <${a}>
          <${l} name="color" .validators=${[new e]} .modelValue=${"blue"}></${l}>
        </${a}>
      `);d(t.validationStates.error.FormElementsHaveNoError).to.be.true,d(t.formElements.color.validationStates.error.IsCat).to.be.true,t.formElements.color.modelValue="cat",d(t.validationStates.error).to.deep.equal({})}),it("works with Required",async()=>{let e=await g(b`
        <${a} name="myGroup" .validators="${[new X]}">
          <${l} name="fieldA"></${l}>
          <${l} name="fieldB"></${l}>
        </${a}>
      `);d(e.validationStates.error.Required).to.be.true,e.formElements.fieldA.modelValue="foo",d(e.validationStates.error.Required).to.be.undefined,e.formElements.fieldA.modelValue="",d(e.validationStates.error.Required).to.be.true}),it("does not show error feedback (nor aria-invalid) for invalid children before interaction",async()=>{let e=await g(b`
        <${a}>
          <${l} name="myField" .validators=${[new X]}></${l}>
        </${a}>
      `);await e.updateComplete,await e.feedbackComplete,d(e.hasFeedbackFor).to.deep.equal(["error"]),d(e.showsFeedbackFor).to.deep.equal([]),d(e.getAttribute("aria-invalid")).to.equal("false"),e.submitGroup(),await e.updateComplete,await e.feedbackComplete,d(e.showsFeedbackFor).to.deep.equal(["error"]),d(e.getAttribute("aria-invalid")).to.equal("true")}),it("validates on children (de)registration",async()=>{class e extends oe{static get validatorName(){return"HasEvenNumberOfChildren"}execute(o){return Object.keys(o).length%2!==0}}let t=await g(b`
        <${a} .validators=${[new e]}>
          <${l} id="c1" name="c1"></${l}>
        </${a}>
      `),s=await g(b`
        <${l} name="c2"></${l}>
      `);d(t.validationStates.error.HasEvenNumberOfChildren).to.be.true,t.appendChild(s),d(t.validationStates.error.HasEvenNumberOfChildren).to.equal(void 0),t.removeChild(s),d(t.validationStates.error.HasEvenNumberOfChildren).to.be.true,t.removeChild(t.querySelector("[id=c1]")),d(t.validationStates.error.HasEvenNumberOfChildren).to.equal(void 0)})}),describe("Interaction states",()=>{it("has false states (dirty, touched, prefilled) on init",async()=>{let e=await g(b`<${a}>${i}</${a}>`);d(e.dirty).to.equal(!1,"dirty"),d(e.touched).to.equal(!1,"touched"),d(e.prefilled).to.equal(!1,"prefilled")}),it("sets dirty when value changed",async()=>{let e=await g(b`<${a}>${i}</${a}>`);e.formElements["hobbies[]"][0].modelValue={checked:!0,value:"football"},d(e.dirty).to.be.true}),it("sets touched when last field in fieldset left after focus",async()=>{let e=await g(b`<${a}>${i}</${a}>`),{_inputNode:t}=N(e.formElements["hobbies[]"][0]),{_inputNode:s}=N(e.formElements["hobbies[]"][e.formElements["gender[]"].length-1]);await gt(t),await gt(s),(await g(b`<button>Button</button>`)).focus(),d(e.touched).to.be.true}),it("sets attributes [touched][dirty]",async()=>{let e=await g(b`<${a}></${a}>`);e.touched=!0,await e.updateComplete,d(e).to.have.attribute("touched"),e.dirty=!0,await e.updateComplete,d(e).to.have.attribute("dirty")}),it("becomes prefilled if all form elements are prefilled",async()=>{let e=await g(b`
        <${a}>
          <${l} name="input1" .modelValue="${"prefilled"}"></${l}>
          <${l} name="input2"></${l}>
        </${a}>
      `);d(e.prefilled).to.be.false;let t=await g(b`
        <${a}>
          <${l} name="input1" .modelValue="${"prefilled"}"></${l}>
          <${l} name="input2" .modelValue="${"prefilled"}"></${l}>
        </${a}>
      `);d(t.prefilled).to.be.true}),it(`becomes "touched" once the last element of a group becomes blurred by keyboard
      interaction (e.g. tabbing through the checkbox-group)`,async()=>{let e=await g(b`
        <${a}>
          <label slot="label">My group</label>
          <${l} name="myGroup[]" label="Option 1" value="1"></${l}>
          <${l} name="myGroup[]" label="Option 2" value="2"></${l}>
        </${a}>
      `),t=await g("<button>Blur</button>");d(e.touched).to.equal(!1,"initially, touched state is false"),e.formElements[1].focus(),d(e.touched).to.equal(!1,"focus is on second checkbox"),t.focus(),d(e.touched).to.equal(!0,"focus is on element behind second checkbox (group has blurred)")}),it(`becomes "touched" once the group as a whole becomes blurred via mouse interaction after
      keyboard interaction (e.g. focus is moved inside the group and user clicks somewhere outside
      the group)`,async()=>{let e=await g(b`
        <${a}>
          <${l} name="input1"></${l}>
          <${l} name="input2"></${l}>
        </${a}>
      `),t=await g(b`
        <${a}>
          <${l} name="input1"></${l}>
          <${l} name="input2"></${l}>
        </${a}>
      `),s=await g(b`<button>outside</button>`);s.click(),d(e.touched,"unfocused fieldset should stay untouched").to.be.false,e.formElements[0].focus(),e.formElements[1].focus(),d(e.touched).to.be.false,s.click(),s.focus(),d(e.touched).to.be.true,d(t.touched).to.be.false}),it("potentially shows fieldset error message on interaction change",async()=>{class e extends oe{static get validatorName(){return"Input1IsTen"}execute(m){return m.input1!==10}}let t=await g(b`<button>outside</button>`),s=await g(b`
        <${a} .validators=${[new e]}>
          <${l} name="input1" .validators=${[new Ie]}></${l}>
        </${a}>
      `),n=s.querySelector("[name=input1]");n.modelValue=2,n.focus(),t.focus(),await s.updateComplete,d(s.validationStates.error.Input1IsTen).to.be.true,d(s.showsFeedbackFor).to.deep.equal(["error"])}),it('show error if tabbing "out" of last ',async()=>{class e extends oe{static get validatorName(){return"Input1IsTen"}execute(m){return m.input1!==10}}let t=await g(b`<button>outside</button>`),s=await g(b`
        <${a} .validators=${[new e]}>
          <${l} name="input1" .validators=${[new Ie]}></${l}>
          <${l} name="input2" .validators=${[new Ie]}></${l}>
        </${a}>
      `),n=Array.from(s.querySelectorAll(u));n[1].modelValue=2,n[1].focus(),t.focus(),d(s.validationStates.error.Input1IsTen).to.be.true,d(s.hasFeedbackFor).to.deep.equal(["error"])}),it("does not become dirty when elements are prefilled",async()=>{let e=await g(b`
        <${a} .serializedValue="${{input1:"x",input2:"y"}}">
          <${l} name="input1" ></${l}>
          <${l} name="input2"></${l}>
        </${a}>
      `);d(e.dirty).to.be.false;let t=await g(b`
        <${a} .modelValue="${{input1:"x",input2:"y"}}">
          <${l} name="input1" ></${l}>
          <${l} name="input2"></${l}>
        </${a}>
      `);d(t.dirty).to.be.false})}),describe("serializedValue",()=>{it("use form elements serializedValue",async()=>{let e=await g(b`<${a}>${i}</${a}>`);e.formElements["hobbies[]"][0].serializer=t=>`${t.value}-serialized`,e.formElements["hobbies[]"][0].modelValue={checked:!1,value:"Bar"},e.formElements["hobbies[]"][1].modelValue={checked:!1,value:"rugby"},e.formElements["gender[]"][0].modelValue={checked:!1,value:"male"},e.formElements["gender[]"][1].modelValue={checked:!1,value:"female"},e.formElements.color.modelValue={checked:!1,value:"blue"},d(e.formElements["hobbies[]"][0].serializedValue).to.equal("Bar-serialized"),d(e.serializedValue).to.deep.equal({"hobbies[]":["Bar-serialized",{checked:!1,value:"rugby"}],"gender[]":[{checked:!1,value:"male"},{checked:!1,value:"female"}],color:{checked:!1,value:"blue"}})}),it("treats names with ending [] as arrays",async()=>{let e=await g(b`<${a}>${i}</${a}>`);e.formElements["hobbies[]"][0].modelValue={checked:!1,value:"chess"},e.formElements["hobbies[]"][1].modelValue={checked:!1,value:"rugby"},e.formElements["gender[]"][0].modelValue={checked:!1,value:"male"},e.formElements["gender[]"][1].modelValue={checked:!1,value:"female"},e.formElements.color.modelValue={checked:!1,value:"blue"},d(e.serializedValue).to.deep.equal({"hobbies[]":[{checked:!1,value:"chess"},{checked:!1,value:"rugby"}],"gender[]":[{checked:!1,value:"male"},{checked:!1,value:"female"}],color:{checked:!1,value:"blue"}})}),it("0 is a valid value to be serialized",async()=>{let e=await g(b`
      <${a}>
        <${l} name="price"></${l}>
      </${a}>`);e.formElements.price.modelValue=0,d(e.serializedValue).to.deep.equal({price:0})}),it("allows for nested fieldsets",async()=>{let e=await g(b`
        <${a} name="userData">
          <${l} name="comment"></${l}>
          <${a} name="newfieldset">${i}</${a}>
        </${a}>
      `),t=e.querySelector(f);t.formElements["hobbies[]"][0].modelValue={checked:!1,value:"chess"},t.formElements["hobbies[]"][1].modelValue={checked:!1,value:"rugby"},t.formElements["gender[]"][0].modelValue={checked:!1,value:"male"},t.formElements["gender[]"][1].modelValue={checked:!1,value:"female"},t.formElements.color.modelValue={checked:!1,value:"blue"},e.formElements.comment.modelValue="Foo",d(e.formElements._keys().length).to.equal(2),d(t.formElements._keys().length).to.equal(3),d(e.serializedValue).to.deep.equal({comment:"Foo",newfieldset:{"hobbies[]":[{checked:!1,value:"chess"},{checked:!1,value:"rugby"}],"gender[]":[{checked:!1,value:"male"},{checked:!1,value:"female"}],color:{checked:!1,value:"blue"}}})}),it("does not serialize disabled values",async()=>{let e=await g(b`
        <${a}>
          <${l} name="custom[]"></${l}>
          <${l} name="custom[]"></${l}>
        </${a}>
      `);e.formElements["custom[]"][0].modelValue="custom 1",e.formElements["custom[]"][1].disabled=!0,d(e.serializedValue).to.deep.equal({"custom[]":["custom 1"]})}),it("will exclude form elements within a disabled fieldset",async()=>{let e=await g(b`
        <${a} name="userData">
          <${l} name="comment"></${l}>
          <${a} name="newfieldset">${i}</${a}>
        </${a}>
      `),t=e.querySelector(f);e.formElements.comment.modelValue="Foo",t.formElements["hobbies[]"][0].modelValue={checked:!1,value:"chess"},t.formElements["hobbies[]"][1].modelValue={checked:!1,value:"rugby"},t.formElements["gender[]"][0].modelValue={checked:!1,value:"male"},t.formElements["gender[]"][1].modelValue={checked:!1,value:"female"},t.formElements.color.modelValue={checked:!1,value:"blue"},t.formElements.color.disabled=!0,d(e.serializedValue).to.deep.equal({comment:"Foo",newfieldset:{"hobbies[]":[{checked:!1,value:"chess"},{checked:!1,value:"rugby"}],"gender[]":[{checked:!1,value:"male"},{checked:!1,value:"female"}]}}),t.formElements.color.disabled=!1,d(e.serializedValue).to.deep.equal({comment:"Foo",newfieldset:{"hobbies[]":[{checked:!1,value:"chess"},{checked:!1,value:"rugby"}],"gender[]":[{checked:!1,value:"male"},{checked:!1,value:"female"}],color:{checked:!1,value:"blue"}}})}),it("updates the formElements keys when a name attribute changes",async()=>{let e=await g(b`
          <${a}>
            <${l} name="foo" .modelValue=${"qux"}></${l}>
          </${a}>
        `);d(e.serializedValue.foo).to.equal("qux"),e.formElements[0].name="bar",await e.updateComplete,await e.formElements[0].updateComplete,d(e.serializedValue.bar).to.equal("qux")})}),describe("Reset",()=>{it("restores default values if changes were made",async()=>{let e=await g(b`
        <${a}>
          <${l} id="firstName" name="firstName" .modelValue="${"Foo"}"></${l}>
        </${a}>
      `);await e.querySelector(u).updateComplete;let t=e.querySelector("#firstName");t.modelValue="Bar",d(e.modelValue).to.deep.equal({firstName:"Bar"}),d(t.modelValue).to.equal("Bar"),e.resetGroup(),d(e.modelValue).to.deep.equal({firstName:"Foo"}),d(t.modelValue).to.equal("Foo")}),it("restores default values of arrays if changes were made",async()=>{let e=await g(b`
        <${a}>
          <${l} id="firstName" name="firstName[]" .modelValue="${"Foo"}"></${l}>
        </${a}>
      `);await e.querySelector(u).updateComplete;let t=e.querySelector("#firstName");t.modelValue="Bar",d(e.modelValue).to.deep.equal({"firstName[]":["Bar"]}),d(t.modelValue).to.equal("Bar"),e.resetGroup(),d(e.modelValue).to.deep.equal({"firstName[]":["Foo"]}),d(t.modelValue).to.equal("Foo")}),it("restores default values of a nested fieldset if changes were made",async()=>{let e=await g(b`
        <${a}>
          <${a} id="name" name="name[]">
            <${l} id="firstName" name="firstName" .modelValue="${"Foo"}"></${l}>
          </${a}>
        </${a}>
      `);await Promise.all([e.querySelector(f).updateComplete,e.querySelector(u).updateComplete]);let t=e.querySelector("#firstName"),s=e.querySelector("#name");t.modelValue="Bar",d(e.modelValue).to.deep.equal({"name[]":[{firstName:"Bar"}]}),d(s.modelValue).to.deep.equal({firstName:"Bar"}),d(t.modelValue).to.equal("Bar"),e.resetGroup(),d(e.modelValue).to.deep.equal({"name[]":[{firstName:"Foo"}]}),d(s.modelValue).to.deep.equal({firstName:"Foo"}),d(t.modelValue).to.equal("Foo")}),it("clears interaction state",async()=>{let e=await g(b`<${a} touched dirty>${i}</${a}>`);e._setValueForAllFormElements("prefilled",!0),d(e.dirty).to.equal(!0,'"dirty" initially'),d(e.touched).to.equal(!0,'"touched" initially'),d(e.prefilled).to.equal(!0,'"prefilled" initially'),e._setValueForAllFormElements("modelValue",{}),e.resetInteractionState(),d(e.dirty).to.equal(!1,'not "dirty" after reset'),d(e.touched).to.equal(!1,'not "touched" after reset'),d(e.prefilled).to.equal(!1,'not "prefilled" after reset'),e._setValueForAllFormElements("modelValue",{checked:!0}),e.resetInteractionState(),d(e.dirty).to.equal(!1,'not "dirty" after 2nd reset'),d(e.touched).to.equal(!1,'not "touched" after 2nd reset'),d(e.prefilled).to.equal(!0,'"prefilled" after 2nd reset')}),it("clears submitted state",async()=>{let e=await g(b`<${a}>${i}</${a}>`);e.submitted=!0,e.resetGroup(),d(e.submitted).to.equal(!1),e.formElements.forEach(t=>{d(t.submitted).to.equal(!1)})}),it("has correct validation afterwards",async()=>{class e extends oe{static validatorName="IsCat";execute(o){return o!=="cat"}}class t extends oe{static validatorName="ColorContainsA";execute(o){let m=!0;return o&&o.color&&(m=o.color.indexOf("a")===-1),m}}let s=await g(b`
        <${a} .validators=${[new t]}>
          <${l} name="color" .validators=${[new e]}></${l}>
          <${l} name="color2"></${l}>
        </${a}>
      `);d(s.hasFeedbackFor).to.deep.equal(["error"]),d(s.validationStates.error.ColorContainsA).to.be.true,d(s.formElements.color.hasFeedbackFor).to.deep.equal([]),s.formElements.color.modelValue="onlyb",d(s.hasFeedbackFor).to.deep.equal(["error"]),d(s.validationStates.error.ColorContainsA).to.be.true,d(s.formElements.color.validationStates.error.IsCat).to.be.true,s.formElements.color.modelValue="cat",d(s.hasFeedbackFor).to.deep.equal([]),s.resetGroup(),d(s.hasFeedbackFor).to.deep.equal(["error"]),d(s.validationStates.error.ColorContainsA).to.be.true,d(s.formElements.color.hasFeedbackFor).to.deep.equal([])}),it("has access to `_initialModelValue` based on initial children states",async()=>{let e=await g(b`
        <${a}>
          <${l} name="child[]" .modelValue="${"foo1"}">
          </${l}>
          <${l} name="child[]" .modelValue="${"bar1"}">
          </${l}>
        </${a}>
      `);await e.updateComplete,e.modelValue["child[]"]=["foo2","bar2"],d(e._initialModelValue["child[]"]).to.eql(["foo1","bar1"])}),it("does not wrongly recompute `_initialModelValue` after dynamic changes of children",async()=>{let e=await g(b`
        <${a}>
          <${l} name="child[]" .modelValue="${"foo1"}">
          </${l}>
        </${a}>
      `);e.modelValue["child[]"]=["foo2"];let t=await g(b`
        <${l} name="child[]" .modelValue="${"bar1"}">
        </${l}>
      `);e.appendChild(t),d(e._initialModelValue["child[]"]).to.eql(["foo1","bar1"])}),describe("resetGroup method",()=>{it("calls resetGroup on children fieldsets",async()=>{let e=await g(b`
          <${a} name="parentFieldset">
            <${a} name="childFieldset">
              <${l} name="child[]" .modelValue="${"foo1"}">
              </${l}>
            </${a}>
          </${a}>
        `),t=e.querySelector(f),s=ke.spy(t,"resetGroup");e.resetGroup(),d(s.callCount).to.equal(1)}),it("calls reset on children fields",async()=>{let e=await g(b`
          <${a} name="parentFieldset">
            <${a} name="childFieldset">
              <${l} name="child[]" .modelValue="${"foo1"}">
              </${l}>
            </${a}>
          </${a}>
        `),t=e.querySelector(u),s=ke.spy(t,"reset");e.resetGroup(),d(s.callCount).to.equal(1)})}),describe("clearGroup method",()=>{it("calls clearGroup on children fieldset",async()=>{let e=await g(b`
          <${a} name="parentFieldset">
          <${a} name="childFieldset">
              <${l} name="child[]" .modelValue="${"foo1"}">
              </${l}>
            </${a}>
          </${a}>
        `),t=e.querySelector(f),s=ke.spy(t,"clearGroup");e.clearGroup(),d(s.callCount).to.equal(1)}),it("calls clear on children fields",async()=>{let e=await g(b`
          <${a} name="parentFieldset">
          <${a} name="childFieldset">
              <${l} name="child[]" .modelValue="${"foo1"}">
              </${l}>
            </${a}>
          </${a}>
        `),t=e.querySelector(u),s=ke.spy(t,"clear");e.clearGroup(),d(s.callCount).to.equal(1)}),it("should clear the value of  fields",async()=>{let e=await g(b`
          <${a} name="parentFieldset">
          <${a} name="childFieldset">
              <${l} name="child" .modelValue="${"foo1"}">
              </${l}>
            </${a}>
          </${a}>
        `);e.clearGroup(),d(e.querySelector('[name="child"]').modelValue).to.equal("")})})}),describe("Accessibility",()=>{it('has role="group" set',async()=>{let e=await g(b`<${a}>${i}</${a}>`);e.formElements["hobbies[]"][0].modelValue={checked:!1,value:"chess"},e.formElements["hobbies[]"][1].modelValue={checked:!1,value:"rugby"},e.formElements["gender[]"][0].modelValue={checked:!1,value:"male"},e.formElements["gender[]"][1].modelValue={checked:!1,value:"female"},e.formElements.color.modelValue={checked:!1,value:"blue"},d(e.hasAttribute("role")).to.be.true,d(e.getAttribute("role")).to.contain("group")}),it('has an aria-labelledby from element with slot="label"',async()=>{let e=await g(b`
        <${a}>
          <label slot="label">My Label</label>
          ${i}
        </${a}>
      `),t=Array.from(e.children).find(s=>s.slot==="label");d(e.hasAttribute("aria-labelledby")).to.equal(!0),d(e.getAttribute("aria-labelledby")).contains(t.id)}),it('sets an aria-describedby to its children from element with slot="feedback"',async()=>{let e=await g(b`
            <${a}>
              <label slot="label">My Label</label>
              <div slot="feedback">My Feedback</div>
              ${i}
            </${a}>
          `),t=Array.from(e.children).find(s=>s.slot==="feedback");d(e.formElements[0]._inputNode.getAttribute("aria-describedby")).contains(t.id)})}),describe("Dynamically rendered children",()=>{class e extends B{static get properties(){return{fields:{type:Array}}}constructor(){super(),this.fields=[],this.modelValue=void 0,this.serializedValue=void 0}render(){return b`
              <${a}
              .modelValue=${this.modelValue}
              .serializedValue=${this.serializedValue}>
                ${this.fields.map(o=>typeof o=="object"?b`<${l} name="${o.name}" .modelValue="${o.value}"></${l}>`:b`<${l} name="${o}"></${l}>`)}
              </${a}>
            `}}let t=tt(e),s=Me(t);it(`when rendering children right from the start, sets their values correctly
      based on prefilled model/serializedValue`,async()=>{let n=await g(b`
          <${s}
            .fields="${["firstName","lastName"]}"
            .modelValue="${{firstName:"foo",lastName:"bar"}}"
            >
          </${s}>
        `);await n.updateComplete;let o=n.shadowRoot.querySelector(f);d(o.formElements[0].modelValue).to.equal("foo"),d(o.formElements[1].modelValue).to.equal("bar");let m=await g(b`
          <${s}
            .fields="${["firstName","lastName"]}"
            .serializedValue="${{firstName:"foo",lastName:"bar"}}"
            >
          </${s}>
        `);await m.updateComplete;let v=m.shadowRoot.querySelector(f);d(v.formElements[0].serializedValue).to.equal("foo"),d(v.formElements[1].serializedValue).to.equal("bar")}),it(`when rendering children delayed, sets their values
      correctly based on prefilled model/serializedValue`,async()=>{let n=await g(b`
          <${s} .modelValue="${{firstName:"foo",lastName:"bar"}}">
          </${s}>
        `);await n.updateComplete;let o=n.shadowRoot.querySelector(f);n.fields=["firstName","lastName"],await n.updateComplete,d(o.formElements[0].modelValue).to.equal("foo"),d(o.formElements[1].modelValue).to.equal("bar");let m=await g(b`
          <${s} .serializedValue="${{firstName:"foo",lastName:"bar"}}">
          </${s}>
        `);await m.updateComplete;let v=m.shadowRoot.querySelector(f);m.fields=["firstName","lastName"],await m.updateComplete,d(v.formElements[0].serializedValue).to.equal("foo"),d(v.formElements[1].serializedValue).to.equal("bar")}),it(`when rendering children partly delayed, sets their values correctly based on
      prefilled model/serializedValue`,async()=>{let n=await g(b`
        <${s} .fields="${["firstName"]}" .modelValue="${{firstName:"foo",lastName:"bar"}}">
        </${s}>
      `);await n.updateComplete;let o=n.shadowRoot.querySelector(f);n.fields=["firstName","lastName"],await n.updateComplete,d(o.formElements[0].modelValue).to.equal("foo"),d(o.formElements[1].modelValue).to.equal("bar");let m=await g(b`
        <${s} .fields="${["firstName"]}" .serializedValue="${{firstName:"foo",lastName:"bar"}}">
        </${s}>
      `);await m.updateComplete;let v=m.shadowRoot.querySelector(f);m.fields=["firstName","lastName"],await m.updateComplete,d(v.formElements[0].serializedValue).to.equal("foo"),d(v.formElements[1].serializedValue).to.equal("bar")}),it("does not change interaction states when values set for delayed children",async()=>{function n(R){d(!!R.submitted).to.be.false,d(R.dirty).to.be.false,d(R.touched).to.be.false,d(R.prefilled).to.be.true}let o=await g(b`
        <${s} .fields="${["firstName"]}" .modelValue="${{firstName:"foo",lastName:"bar"}}">
        </${s}>
      `);await o.updateComplete;let m=o.shadowRoot.querySelector(f);await m.registrationComplete,o.fields=["firstName","lastName"],await o.updateComplete,n(m.formElements[0]),n(m.formElements[1]),n(m);let v=await g(b`
        <${s} .fields="${["firstName"]}" .serializedValue="${{firstName:"foo",lastName:"bar"}}">
        </${s}>
      `);await v.updateComplete;let U=v.shadowRoot.querySelector(f);await U.registrationComplete,v.fields=["firstName","lastName"],await v.updateComplete,n(U.formElements[0]),n(U.formElements[1]),n(U)}),it("prefilled children values take precedence over parent values",async()=>{let n=await g(b`
        <${s}  .modelValue="${{firstName:"foo",lastName:"bar"}}">
        </${s}>
      `);await n.updateComplete;let o=n.shadowRoot.querySelector(f);n.fields=[{name:"firstName",value:"wins"},{name:"lastName",value:"winsAsWell"}],await n.updateComplete,d(o.formElements[0].modelValue).to.equal("wins"),d(o.formElements[1].modelValue).to.equal("winsAsWell");let m=await g(b`
        <${s} .serializedValue="${{firstName:"foo",lastName:"bar"}}">
        </${s}>
      `);await m.updateComplete;let v=m.shadowRoot.querySelector(f);m.fields=[{name:"firstName",value:"wins"},{name:"lastName",value:"winsAsWell"}],await m.updateComplete,d(v.formElements[0].serializedValue).to.equal("wins"),d(v.formElements[1].serializedValue).to.equal("winsAsWell")})}),it("does not invoke feedbackCondition when removed from DOM",async()=>{let e=ke.spy(),s=(await g(b`
        <div>
          <${a} name="group" .feedbackCondition="${e}">
            <${l} name="child1"></${l}>
            <${l} name="child2"></${l}>
          </${a}>
        </div>
      `)).firstElementChild;await s.updateComplete,e.resetHistory(),s.remove(),d(e).to.not.have.been.called}),it("does not invoke feedbackCondition when removed from DOM with validators and touched",async()=>{let e=ke.spy(),s=(await g(b`
        <div>
          <${a}
            name="group"
            .validators=${[new X]}
            .feedbackCondition="${e}"
          >
            <${l} name="child1"></${l}>
            <${l} name="child2"></${l}>
          </${a}>
        </div>
      `)).firstElementChild;s.touched=!0,await s.updateComplete,e.resetHistory(),s.remove(),d(e).to.not.have.been.called})})}import{aTimeout as at,defineCE as yt,expect as q,fixture as Y,html as W,unsafeStatic as ot}from"@open-wc/testing";import se from"sinon";var zt=F=>"valueTextMapping"in F,Be=class extends De(B){get _inputNode(){return super._inputNode}render(){return W`<slot name="input"></slot>`}set value(_){this._inputNode&&(this._inputNode.value=_)}get value(){return this._inputNode?this._inputNode.value:""}};function At(F){return F===String?({toggleValue:_})=>_?"test-value-2":"test-value-1":F==="iban"?({toggleValue:_})=>_?"NL91ABNA0417164300":"NL20INGB0001234567":F==="email"?({toggleValue:_})=>_?"user@test.org":"test@example.com":F===Number?({toggleValue:_,viewValue:$})=>$?_?"200":"100":_?200:100:F===Date?({toggleValue:_,viewValue:$})=>$?_?"02/02/2021":"01/01/2020":_?Ge("02/02/2021"):Ge("01/01/2020"):F===Object?({toggleValue:_,viewValue:$})=>$?_?'{"value": 2}':'{"value": 1}':_?{value:2}:{value:1}:F===Boolean?({toggleValue:_})=>!_:F===Array?({toggleValue:_,viewValue:$})=>$?_?"[2]":"[1]":_?[2]:[1]:({toggleValue:_})=>_?"test-value-2":"test-value-1"}function lt(F){return F===Boolean?()=>!1:F===Object?()=>({}):F===Array?()=>[]:()=>""}function It(F){return lt(F)}function Rt(F){return lt(F)}function Ot(F){return F===Date?1:0}function Bt({classes:F={},tagString:_,modelValueType:$,valueToggler:w,getExpectedInitialModelValue:u,getExpectedInitialFormattedValue:r,getExpectedInitialSerializedValue:f,getExpectedModelValueForEmptyInputNode:a,parser:l,valueChangeCounterOffset:i}={}){if(!$)throw new Error('FormatMixinSuite: modelValueType is REQUIRED in config. Provide the model value type for this component (e.g., String, Number, Date, Object, Boolean, Array, "iban", "email").');let e=w||At($),t=u||lt($),s=r||It($),n=f||Rt($),o=a||(()=>""),v=l||(V=>V.replace("foo: ","")),U=i!==void 0?i:Ot($);function R(V={}){let J={toggleValue:!1,viewValue:!1,...V};return e(J)}function de(V){return t(V)}function ie(V){return s(V)}function he(V){return n(V)}function fe(V){return o(V)}function ce(V,J,p){if(typeof J=="object"&&J!==null){q(V).to.deep.equal(J,p);return}q(V).to.equal(J,p)}describe("FormatMixin",async()=>{let V,J;before(async()=>{V=ot(H(F?.host,_,Be)),J=await Y(W`
        <${V}
          .formatter="${p=>`foo: ${p}`}"
          .parser="${v}"
          .serializer="${p=>`[foo] ${p}`}"
          .deserializer="${p=>p.replace("[foo] ","")}"
        >
          <input slot="input">
        </${V}>
      `)}),it("has modelValue, formattedValue and serializedValue which are computed synchronously",async()=>{let p=await Y(W`
          <${V}
            .formatter="${S=>S}"
            .parser="${S=>S}"
            .serializer="${S=>S}"
            .deserializer="${S=>S}"
          >
            <input slot="input">
          </${V}>
        `);await p.updateComplete,ce(p.modelValue,de(p),"modelValue initially"),ce(p.formattedValue,ie(p),"formattedValue initially"),ce(p.serializedValue,he(p),"serializedValue initially");let y=R();p.modelValue=y,ce(p.modelValue,y,"modelValue as provided"),ce(p.formattedValue,y,"formattedValue synchronized"),ce(p.serializedValue,y,"serializedValue synchronized")}),describe("ModelValue",()=>{it("fires `model-value-changed` for every programmatic modelValue change",async()=>{let p=await Y(W`<${V}><input slot="input"></${V}>`),y=0,S=!1;p.addEventListener("model-value-changed",j=>{y+=1,S=j.detail.isTriggeredByUser});let T=R(),O=R({toggleValue:!0});p.modelValue=T,q(y).to.equal(1),q(S).to.be.false,p.modelValue=T,q(y).to.equal(1),p.modelValue=O,q(y).to.equal(2)}),it("fires `model-value-changed` for every user input, adding `isTriggeredByUser` in event detail",async()=>{let p=await Y(W`<${V}><input slot="input"></${V}>`),y=0,S=!1;p.addEventListener("model-value-changed",O=>{y+=1,S=O.detail.isTriggeredByUser}),K(p,R({viewValue:!0})),q(y).to.equal(1),q(S).to.be.true;let T=U;K(p,R({viewValue:!0})),q(y).to.equal(1+T),K(p,R({toggleValue:!0})),q(y).to.equal(2+T)}),it("synchronizes _inputNode.value as a fallback mechanism on init (when no modelValue provided)",async()=>{let p=await Y(W`
          <${V}
            value="string"
            .formatter=${T=>`foo: ${T}`}
            .parser=${v}
            .serializer=${T=>`[foo] ${T}`}
            .deserializer=${T=>T.replace("[foo] ","")}
          >
            <input slot="input" value="string" />
          </${V}>
        `);await p.updateComplete;let y=`foo: ${p.modelValue}`,S=`[foo] ${p.modelValue}`;q(p.formattedValue).to.equal(y),q(p._inputNode.value).to.equal(y),q(p.serializedValue).to.equal(S)}),describe("Unparseable values",()=>{it("converts to Unparseable when wrong value inputted by user",async()=>{let p=await Y(W`
            <${V} .parser=${y=>Number(y)||void 0}
              >
              <input slot="input">
            </${V}>
          `);K(p,"test"),q(p.modelValue).to.be.an.instanceof(_e)}),it("preserves the viewValue when unparseable",async()=>{let p=await Y(W`
            <${V}
              .parser=${y=>Number(y)||void 0}
            >
              <input slot="input">
            </${V}>
          `);K(p,"test"),q(p.formattedValue).to.equal("test"),q(p.value).to.equal("test")}),it("displays the viewValue when modelValue is of type Unparseable",async()=>{let p=await Y(W`
            <${V}
              .parser=${y=>Number(y)||void 0}
            >
              <input slot="input">
            </${V}>
          `);p.modelValue=new _e("foo"),q(p.value).to.equal("foo")}),it("empty strings are not Unparseable",async()=>{let p=await Y(W`
            <${V}>
              <input slot="input" value="string">
            </${V}>
          `);K(p,""),ce(p.modelValue,fe(p),"modelValue after clearing input node value")})})}),describe("View value",()=>{it("has an input node (like <input>/<textarea>) which holds the formatted (view) value",async()=>{let{_inputNode:p}=N(J);J.modelValue="string",q(J.formattedValue).to.equal("foo: string"),q(J.value).to.equal("foo: string"),q(p.value).to.equal("foo: string")}),it("works if there is no underlying _inputNode",async()=>{let p=yt(class extends De(B){}),y=ot(p);q(async()=>{await Y(W`<${y}></${y}>`)}).to.not.throw()}),describe("Presenting value to end user",()=>{it("reflects back formatted value to user on leave",async()=>{let p=await Y(W`
            <${V} .formatter="${O=>`foo: ${O}`}">
              <input slot="input" />
            </${V}>
          `),{_inputNode:y}=N(p),S=R({viewValue:!0}),T=R();K(p,S),q(y.value).to.not.equal(`foo: ${T}`),y.dispatchEvent(new CustomEvent(p.formatOn,{bubbles:!0})),await at(0),q(y.value).to.equal(`foo: ${T}`)}),it("reflects back .formattedValue immediately when .modelValue changed imperatively",async()=>{let p=await Y(W`
            <${V} .formatter="${S=>`foo: ${S}`}">
              <input slot="input" />
            </${V}>
          `),{_inputNode:y}=N(p);p.hasFeedbackFor=["error"],K(p,"test"),q(y.value).to.not.equal("foo: test"),p.modelValue="test2",q(y.value).to.equal("foo: test2")})})}),describe("Parser / formatter / serializer / preprocessor",()=>{it("calls the parser|formatter|serializer|preprocessor provided by user",async()=>{let p=se.spy(j=>`foo: ${j}`),y=se.spy(j=>j.replace("foo: ","")),S=se.spy(j=>`[foo] ${j}`),T=se.spy(j=>j.replace("bar","")),O=await Y(W`
          <${V}
            .formatter=${p}
            .parser=${y}
            .serializer=${S}
            .preprocessor=${T}
            .modelValue=${"test"}
          >
            <input slot="input">
          </${V}>
        `);q(p.called).to.be.true,q(S.called).to.be.true,O.formattedValue="raw",q(y.called).to.be.true,O.dispatchEvent(new CustomEvent("user-input-changed")),q(T.called).to.be.true}),describe("Value conversions",()=>{it("converts modelValue => formattedValue (via this.formatter)",async()=>{J.modelValue="string",q(J.formattedValue).to.equal("foo: string"),q(J.serializedValue).to.equal("[foo] string")}),it("converts modelValue => serializedValue (via this.serializer)",async()=>{J.modelValue="string",q(J.serializedValue).to.equal("[foo] string")}),it("converts formattedValue => modelValue (via this.parser)",async()=>{J.formattedValue="foo: string",q(J.modelValue).to.equal("string")}),it("converts serializedValue => modelValue (via this.deserializer)",async()=>{J.serializedValue="[foo] string",q(J.modelValue).to.equal("string")})}),describe("Formatter",()=>{it("only calls the formatter for valid values on `user-input-changed` ",async()=>{if($===Object)return;let p=se.spy(re=>`foo: ${re}`),y=R(),S=R({viewValue:!0}),T=R({viewValue:!0,toggleValue:!0}),O=await Y(W`
            <${V} .formatter=${p}>
              <input slot="input" .value="${S}">
            </${V}>
          `);q(p.callCount).to.equal(1),O.hasFeedbackFor.push("error");let j=class extends oe{static get validatorName(){return"AlwaysInvalid"}execute(){return!0}};O.validators=[new j],K(O,T),q(p.callCount).to.equal(1),q(O.formattedValue).to.equal(T),O.hasFeedbackFor.filter(re=>re!=="error"),O.validators=[],K(O,S),q(p.callCount).to.equal(2),q(O.formattedValue).to.equal(`foo: ${y}`)}),it("has formatOptions available in formatter",async()=>{let p=se.spy(O=>`foo: ${O}`),y=R({viewValue:!0});await Y(W`
            <${V} value="${y}" .formatter="${p}"
              .formatOptions="${{locale:"en-GB",decimalSeparator:"-"}}">
              <input slot="input" .value="${y}">
            </${V}>
          `);let T=p.args[0][1];q(T.locale).to.equal("en-GB"),q(T.decimalSeparator).to.equal("-")}),describe("On paste",()=>{class p extends Be{_reflectBackOn(){return super._reflectBackOn()||this._isPasting}}let y=yt(p),S=ot(y);function T(O,j="lorem"){let{_inputNode:re}=N(O);re.value=j,re.dispatchEvent(new ClipboardEvent("paste",{bubbles:!0})),re.dispatchEvent(new Event("input",{bubbles:!0}))}it('sets formatOptions.mode to "pasted" (and restores to "auto")',async()=>{let O=await Y(W`
            <${S}><input slot="input"></${S}>
          `),j=se.spy(O,"formatter");T(O),q(j).to.be.called,q(j.lastCall.args[1].mode).to.equal("pasted"),await at(0),O.modelValue="foo",q(j.lastCall.args[1].mode).to.equal("auto")}),it('sets protected value "_isPasting" for Subclassers',async()=>{let O=await Y(W`
            <${S}><input slot="input"></${S}>
          `),j=se.spy(O,"formatter");T(O),q(j).to.have.been.called,q(O._isPasting).to.be.true,await at(0),q(O._isPasting).to.be.false}),it('calls formatter and "_reflectBackOn()"',async()=>{let O=await Y(W`
            <${V}><input slot="input"></${V}>
          `),j=se.spy(O,"_reflectBackOn");T(O),q(j).to.have.been.called}),it('updates viewValue when "_reflectBackOn()" configured to reflect',async()=>{let O=await Y(W`
            <${S}><input slot="input"></${S}>
          `),j=se.spy(O,"_reflectBackOn");T(O),q(j).to.have.been.called})}),describe("On user input",()=>{it('adjusts formatOptions.mode to "user-edited" for parser when user changes value',async()=>{let p=await Y(W`<${V}><input slot="input"></${V}>`),y=se.spy(p,"parser");K(p,"some val"),q(y.lastCall.args[1].mode).to.equal("auto"),await p.updateComplete,K(p,"some other val"),q(y.lastCall.args[1].mode).to.equal("user-edited")}),it("adjusts formatOptions.viewValueStates when user already formatted value",async()=>{let p=await Y(W`<${V}><input slot="input"></${V}>`);p._reflectBackOn=()=>!0,p.defaultValidators=[],p.parser=T=>T,p.formatter=T=>T;let y=se.spy(p,"parser"),S=se.spy(p,"formatter");K(p,"some val"),q(y.lastCall.args[1].viewValueStates).to.not.include("formatted"),q(S.lastCall.args[1].viewValueStates).to.not.include("formatted"),await p.updateComplete,K(p,"some other val"),q(y.lastCall.args[1].viewValueStates).to.include("formatted"),q(S.lastCall.args[1].viewValueStates).to.include("formatted")})})}),describe("Parser",()=>{it("only calls the parser for defined values",async()=>{let p=R(),y=se.spy(),S=await Y(W`
          <${V} .parser="${y}">
            <input slot="input" .value="${p}">
          </${V}>
        `),T=y.callCount;S.modelValue=void 0,q(y.callCount).to.equal(T),K(S,""),q(y.callCount).to.equal(T)})}),describe("Preprocessor",()=>{it("changes `.value` on keyup, before passing on to parser",async()=>{let p=R({viewValue:!0})||"init-value";if(typeof p!="string")return;let y=`${p}$`,S=se.spy(St=>St.replace(/\$$/g,"")),T=await Y(W`
          <${V} .preprocessor=${S}>
            <input slot="input">
          </${V}>
        `),{_inputNode:O}=N(T),j=S.callCount,re=se.spy(T,"parser");K(T,y),q(S.callCount).to.equal(j+1),q(re.lastCall.args[0]).to.equal(p),q(O.value).to.equal(p)}),it("does only calculate derived values as consequence of user input when preprocessed value is different from previous view value",async()=>{if($===Object)return;let p=R({viewValue:!0})||"init-value";if(typeof p!="string")return;let y=se.spy(re=>re.replace(/\$$/g,"")),S=await Y(W`
          <${V} .preprocessor=${y}>
            <input slot="input" .value="${p}">
          </${V}>
        `);if(zt(S))return;let T=re=>re.args[0]?.length===0,O=re=>re.callCount>1&&!re.getCalls().find(T),j=se.spy(S,"_calculateValues");K(S,`${p}$`),q(O(j)).to.be.false,K(S,`${p}ue$`),q(O(j)).to.be.true}),it("does not preprocess during composition",async()=>{let p=await Y(W`
            <${V} .preprocessor=${T=>T.replace(/\$$/g,"")}>
              <input slot="input">
            </${V}>
          `),{_inputNode:y}=N(p),S=se.spy(p,"preprocessor");y.dispatchEvent(new Event("compositionstart",{bubbles:!0})),K(p,"`"),q(S.callCount).to.equal(0),K(p,"\xE0"),y.dispatchEvent(new Event("compositionend",{bubbles:!0})),q(S.callCount).to.equal(1)}),describe("Live Formatters",()=>{it("receives meta object with { prevViewValue: string; currentCaretIndex: number; }",async()=>{let p=se.spy(),y=R(),S=await Y(W`<${V} .modelValue="${y}"  .preprocessor=${p}><input slot="input"></${V}>`),T=S.value,O=R({toggleValue:!0});K(S,O,{caretIndex:1}),q(p.args[0][0]).to.equal(S.value);let j=p.args[0][1];q(j.prevViewValue).to.equal(T),q(j.currentCaretIndex).to.equal(1)}),it("updates return viewValue and caretIndex",async()=>{function p(S,{currentCaretIndex:T}){return{viewValue:`${S}q`,caretIndex:T+1}}let y=await Y(W`<${V} .modelValue="${"xyz"}" .preprocessor=${p}><input slot="input"></${V}>`);K(y,"wxyz",{caretIndex:1}),q(y._inputNode.value).to.equal("wxyzq"),q(y._inputNode.selectionStart).to.equal(2)}),it("does not update when undefined is returned",async()=>{let p=await Y(W`<${V} .modelValue="${"xyz"}" live-format .liveFormatter=${()=>{}}><input slot="input"></${V}>`);K(p,"wxyz",{caretIndex:1}),q(p._inputNode.value).to.equal("wxyz"),q(p._inputNode.selectionStart).to.equal(1)})})})})})}import{defineCE as st,expect as x,fixture as P,html as L,unsafeStatic as Ce}from"@open-wc/testing";import Le from"sinon";var Lt=({classes:F={},suffix:_="",baseElement:$=B}={})=>{describe(`FormRegistrationMixins ${_}`,()=>{class w extends Ae($){}let u=H(F?.host,void 0,w);class r extends dt($){}let f=H(F?.child,void 0,r);class a extends Ue($){}let l=H(F?.portal,void 0,a),i=Ce(u),e=Ce(f),t=Ce(l);it("can register a formElement",async()=>{let s=await P(L`
        <${i}>
          <${e}></${e}>
        </${i}>
      `);x(s.formElements.length).to.equal(1)}),it("works with document.createElement",async()=>{if(u===void 0||f===void 0)throw new Error("You need to define parentTagString & childTagString");let s=document.createElement(u),n=document.createElement(f);x(s.formElements.length).to.equal(0);let o=await P("<div></div>");s.appendChild(n),o.appendChild(s),x(s.formElements.length).to.equal(1)}),it("can register a formElement with arbitrary dom tree in between registrar and registering",async()=>{let s=await P(L`
        <${i}>
          <div>
            <${e}></${e}>
          </div>
        </${i}>
      `);x(s.formElements.length).to.equal(1)}),it("maintains dom order if there are arbitrary none-form elements between registering elements",async()=>{let s=await P(L`
          <${i}>
            <${e} pos="1"></${e}>
            <something-other></something-other>
            <${e} pos="2"></${e}>
          </${i}>
        `),n=await P(L`
        <${e} pos="insert-between-1-and-2"></${e}>
      `);s.insertBefore(n,s.children[1]),x(s.formElements.length).to.equal(3),x(s.formElements.map(o=>o.getAttribute("pos"))).to.deep.equal(["1","insert-between-1-and-2","2"])}),it("maintains dom order if there are arbitrary none-form group elements between registering elements",async()=>{let[s,n,o]=[1,2,3].map(()=>H(class extends r{})),[m,v,U]=[s,n,o].map(fe=>Ce(fe)),R=await P(L`
          <${i} .name=${"test-group"}>
            <div role="group" id="first"></div>
            <div role="group" id="second"></div>
          </${i}>
        `);x(R.formElements.length).to.equal(0);let de=await P(L`<${U} .name=${"three"}></${U}>`);R.querySelector("#second")?.appendChild(de),await R.updateComplete,x(R.formElements.map(fe=>fe.localName)).to.deep.equal([o]);let ie=await P(L`<${m} .name=${"one"}></${m}>`);R.querySelector("#first")?.appendChild(ie),await R.updateComplete,x(R.formElements.map(fe=>fe.localName)).to.deep.equal([s,o]);let he=await P(L`<${v} .name=${"two"}></${v}>`);R.querySelector("#second")?.insertBefore(he,de),await R.updateComplete,x(R.formElements.map(fe=>fe.localName)).to.deep.equal([s,n,o])}),it("maintains DOM order when groups of registered elements are moved together",async()=>{for(let s of[!1,!0]){let n=await P(L`
            <${i} ._isFormOrFieldset=${s}>
              <div>
                <${e} name="items[]"></${e}>
              </div>
              <div>
                <${e} name="items[]"></${e}>
                <${e} name="items[]"></${e}>
              </div>
            </${i}>
          `),o=[...n.children],m=document.createElement("div");n.appendChild(m),o.forEach(U=>m.appendChild(U)),await Promise.resolve();let v=[...m.querySelectorAll(f)];x([...n.formElements]).to.deep.equal(v),s&&x([...n.formElements["items[]"]]).to.deep.equal(v)}}),it("supports nested registration parents",async()=>{let s=await P(L`
        <${i}>
          <${i} class="sub-group">
            <${e}></${e}>
            <${e}></${e}>
          </${i}>
        </${i}>
      `);x(s.formElements.length).to.equal(1);let n=s.querySelector(".sub-group");x(n.formElements.length).to.equal(2)}),it("keeps named collections in DOM order when inserting before existing fields",async()=>{let s=await P(L`
          <${i} ._isFormOrFieldset=${!0}>
            <${e} name="items[]" pos="1"></${e}>
            <${e} name="other" pos="2"></${e}>
            <${e} name="items[]" pos="3"></${e}>
          </${i}>
        `),n=await P(L`<${e} name="items[]" pos="0"></${e}>`);s.prepend(n);let o=await P(L`<${e} name="items[]" pos="inserted-before-3"></${e}>`);s.lastElementChild?.insertAdjacentElement("beforebegin",o),await Promise.resolve();let m=s.formElements["items[]"].map(v=>v.getAttribute("pos"));x(m).to.deep.equal(["0","1","inserted-before-3","3"])}),it("batches DOM ordering into one microtask while registering synchronously",async()=>{let s=await P(L`<${i}></${i}>`),n=Le.spy(s.formElements,"sort");try{s.appendChild(document.createElement(f)),s.appendChild(document.createElement(f)),s.appendChild(document.createElement(f)),x(s.formElements).to.have.length(3),x(n).not.to.have.been.called,await Promise.resolve(),x(n).to.have.been.calledOnce}finally{n.restore()}}),it("works for components that have a delayed render",async()=>{class s extends Ae(B){async scheduleUpdate(){await new Promise(U=>setTimeout(()=>U(void 0),10)),await super.scheduleUpdate()}render(){return L`<slot></slot>`}}let n=st(s),o=Ce(n),m=await P(L`
        <${o}>
          <${e}></${e}>
        </${o}>
      `);x(m.formElements.length).to.equal(1)}),it("can dynamically add/remove elements",async()=>{let s=await P(L`
        <${i}>
          <${e}></${e}>
        </${i}>
      `),n=await P(L`
        <${e}></${e}>
      `);x(s.formElements.length).to.equal(1),s.appendChild(n),x(s.formElements.length).to.equal(2),s.removeChild(n),x(s.formElements.length).to.equal(1)}),it("adds elements to formElements in the right order (DOM)",async()=>{let s=await P(L`
        <${i}>
          <${e} pos="0"></${e}>
          <${e} pos="1"></${e}>
          <${e} pos="2"></${e}>
        </${i}>
      `),n=await P(L`
          <${e} pos="inserted-before-1"></${e}>
        `);s.insertBefore(n,s.children[1]),x(s.formElements.length).to.equal(4),x(s.formElements.map(v=>v.getAttribute("pos"))).to.deep.equal(["0","inserted-before-1","1","2"]);let o=await P(L`
           <${e} pos="inserted-before-0"></${e}>
        `);s.insertBefore(o,s.children[0]);let m=s.children[0];x(m.getAttribute("pos")).to.equal("inserted-before-0"),x(s.formElements.map(v=>v.getAttribute("pos"))).to.deep.equal(["inserted-before-0","0","inserted-before-1","1","2"])}),describe("FormRegisteringMixin",()=>{it("propagates the form-element-register event through the shadowDom",async()=>{let s=Le.spy(),n=st(class extends Ae(B){render(){return L`
              <${e}
                id="child"
                @form-element-register=${s}
                allow-cross-root-registration
              >
              </${e}>`}}),o=Ce(n),m=await P(L`
            <${o}>
            </${o}>
          `);x(s).to.have.been.calledOnce,x(s.getCall(0).args[0].composed).to.equal(!0),x(m.formElements).to.deep.equal([m.shadowRoot?.querySelector("#child")])}),it("dispatches the form-element-register event with compose true if allowCrossRootRegistration is set",async()=>{let s=Le.spy();await P(L`
            <${e}
              @form-element-register=${s}
              allow-cross-root-registration
            >
            </${e}>
          `),x(s).to.have.been.calledOnce,x(s.getCall(0).args[0].composed).to.equal(!0)}),it("dispatches the form-element-register event with compose false if allowCrossRootRegistration is not set",async()=>{let s=Le.spy();await P(L`
            <${e} @form-element-register=${s}></${e}>
          `),x(s).to.have.been.calledOnce,x(s.getCall(0).args[0].composed).to.equal(!1)}),it("accepts a name attribute and converts the values provided to a string",async()=>{let s=await P(L`<${e} name=${5}></${e}>`);x(s.hasAttribute("name")).to.be.true,x(s.name).to.be.a("string"),x(s.name).to.equal("5","as an attribute");let n=await P(L`<${e} .name=${5}></${e}>`);x(n.hasAttribute("name")).to.be.true,x(n.name).to.be.a("string"),x(n.name).to.equal("5","as a property")})}),describe("FormRegistrarPortalMixin",()=>{it("forwards registrations to the .registrationTarget",async()=>{let s=await P(L`<${i}></${i}>`);await P(L`
          <${t} .registrationTarget=${s}>
            <${e}></${e}>
          </${t}>
        `),x(s.formElements.length).to.equal(1)}),it("can dynamically add/remove elements",async()=>{let s=await P(L`<${i}></${i}>`),n=await P(L`
          <${t} .registrationTarget=${s}>
            <${e}></${e}>
          </${t}>
        `),o=await P(L`
          <${e}></${e}>
        `);x(s.formElements.length).to.equal(1),n.appendChild(o),x(s.formElements.length).to.equal(2),n.removeChild(o),x(s.formElements.length).to.equal(1)}),it("adds elements to formElements in the right order",async()=>{let s=await P(L`
          <${i}>
            <${e}></${e}>
            <${e}></${e}>
            <${e}></${e}>
          </${i}>
        `);x(s.formElements.length).to.equal(3);let n=s.firstElementChild?.nextElementSibling,o=await P(L`
          <${e}></${e}>
        `);n?.insertAdjacentElement("beforebegin",o),x(s.formElements.length).to.equal(4),x(s.formElements[1]).dom.to.equal(o);let m=await P(L`
          <${e}></${e}>
        `);s.prepend(m),x(s.formElements.length).to.equal(5),x(s.formElements[0]).dom.to.equal(m);let v=await P(L`
          <${e}></${e}>
        `);s.appendChild(v),x(s.formElements.length).to.equal(6),x(s.formElements[5]).dom.to.equal(m)}),it("keeps working if moving the portal itself",async()=>{let s=await P(L`<${i}></${i}>`),n=await P(L`
          <${t} .registrationTarget=${s}>
            <${e}></${e}>
          </${t}>
        `);(await P(L`<div></div>`)).appendChild(n);let m=await P(L`
          <${e}></${e}>
        `);x(s.formElements.length).to.equal(1),n.appendChild(m),x(s.formElements.length).to.equal(2),n.removeChild(m),x(s.formElements.length).to.equal(1)}),it("works for portals that have a delayed render",async()=>{let s=st(class extends Ue(B){async scheduleUpdate(){await new Promise(m=>setTimeout(()=>m(void 0),10)),await super.scheduleUpdate()}render(){return L`<slot></slot>`}}),n=Ce(s),o=await P(L`<${i}></${i}>`);await P(L`
          <${n} .registrationTarget=${o}>
            <${e}></${e}>
          </${n}>
        `),x(o.formElements.length).to.equal(1)})})})};import{defineCE as Pt,expect as I,fixture as ue,html as me,triggerBlurFor as Gt,triggerFocusFor as Dt,unsafeStatic as wt}from"@open-wc/testing";import vt from"sinon";function jt({classes:F={},allowedModelValueTypes:_=[Array,Object,Number,Boolean,String,Date],submittedFeedbackTypes:$=["error"],tagString:w}={}){describe("InteractionStateMixin",async()=>{class u extends je(te(B)){connectedCallback(){super.connectedCallback(),this.tabIndex=0}set modelValue(l){this._modelValue=l,this.dispatchEvent(new CustomEvent("model-value-changed",{bubbles:!0})),this.requestUpdate("modelValue")}get modelValue(){return this._modelValue}}let r=H(F?.host,w,u),f=wt(r);it("sets states to false on init",async()=>{let a=await ue(me`<${f}></${f}>`);I(a.dirty).to.be.false,I(a.touched).to.be.false,I(a.prefilled).to.be.false}),it("sets dirty when value changed",async()=>{let a=await ue(me`<${f}></${f}>`);I(a.dirty).to.be.false,a.modelValue="foobar",I(a.dirty).to.be.true}),it("sets touched to true when field left after focus",async()=>{let a=await ue(me`<${f}></${f}>`);await Dt(a),await Gt(a),I(a.touched).to.be.true}),it('sets an attribute "touched',async()=>{let a=await ue(me`<${f}></${f}>`);a.touched=!0,await a.updateComplete,I(a.hasAttribute("touched")).to.be.true}),it('sets an attribute "dirty',async()=>{let a=await ue(me`<${f}></${f}>`);a.dirty=!0,await a.updateComplete,I(a.hasAttribute("dirty")).to.be.true}),it('sets an attribute "filled" if the input has a non-empty modelValue',async()=>{let a=await ue(me`<${f} .modelValue=${"hello"}></${f}>`);I(a.hasAttribute("filled")).to.equal(!0),a.modelValue="",await a.updateComplete,I(a.hasAttribute("filled")).to.equal(!1),a.modelValue="foo",await a.updateComplete,I(a.hasAttribute("filled")).to.equal(!0)}),it('fires "(touched|dirty)-state-changed" event when state changes',async()=>{let a=vt.spy(),l=vt.spy(),i=await ue(me`<${f} @touched-changed=${a} @dirty-changed=${l}></${f}>`);i.touched=!0,I(a.callCount).to.equal(1),i.dirty=!0,I(l.callCount).to.equal(1)}),it("sets prefilled once instantiated",async()=>{let a=await ue(me`
        <${f} .modelValue=${"prefilled"}></${f}>
      `);I(a.prefilled).to.be.true;let l=await ue(me`
        <${f} .modelValue=${""}></${f}>
      `);I(l.prefilled).to.be.false}),it(`can determine "prefilled" based on different modelValue types
      (${_.map(a=>a.name).join(", ")})`,async()=>{let a=await ue(me`<${f}></${f}>`),l=i=>{let e=a._inputNode||a;e.dispatchEvent(new Event("focus",{bubbles:!0})),a.modelValue=i,e.dispatchEvent(new Event(a._leaveEvent,{bubbles:!0}))};_.includes(Array)&&(l(["not-empty"]),I(a.prefilled,'not empty array should be "prefilled"').to.be.true,l([]),I(a.prefilled,'empty array should not be "prefilled"').to.be.false),_.includes(Object)&&(l({not:"empty"}),I(a.prefilled,'not empty object should be "prefilled"').to.be.true,l({}),I(a.prefilled,'empty object should not be "prefilled"').to.be.false),_.includes(Number)&&(l(0),I(a.prefilled,'numbers should be "prefilled"').to.be.true),_.includes(String)&&(l(!1),I(a.prefilled,'booleans should be "prefilled"').to.be.true,l(""),I(a.prefilled,'empty string should not be "prefilled"').to.be.false),_.includes(Date)&&(l(new Date),I(a.prefilled,'Dates should be "prefilled"').to.be.true),l(null),I(a.prefilled,'null should not be "prefilled"').to.be.false,l(void 0),I(a.prefilled,'undefined should not be "prefilled"').to.be.false}),it("has a method resetInteractionState()",async()=>{let a=await ue(me`<${f}></${f}>`);a.dirty=!0,a.touched=!0,a.prefilled=!0,a.submitted=!0,a.resetInteractionState(),I(a.dirty).to.be.false,I(a.touched).to.be.false,I(a.prefilled).to.be.false,I(a.submitted).to.be.false,a.dirty=!0,a.touched=!0,a.prefilled=!1,a.submitted=!0,a.modelValue="Some value",a.resetInteractionState(),I(a.dirty).to.be.false,I(a.touched).to.be.false,I(a.prefilled).to.be.true,I(a.submitted).to.be.false}),it("has a method initInteractionState()",async()=>{let a=await ue(me`<${f}></${f}>`);a.modelValue="Some value",I(a.dirty).to.be.true,I(a.touched).to.be.false,I(a.prefilled).to.be.false,a.initInteractionState(),I(a.dirty).to.be.false,I(a.touched).to.be.false,I(a.prefilled).to.be.true}),describe("Validation integration with states",()=>{it("has .shouldShowFeedbackFor indicating for which type to show messages",async()=>{let a=await ue(me`
          <${f}></${f}>
        `);I(a.shouldShowFeedbackFor).to.deep.equal([]),a.submitted=!0,await a.updateComplete,I(a.shouldShowFeedbackFor).to.deep.equal($)}),it("keeps the feedback component in sync",async()=>{let a=await ue(me`
          <${f} .validators=${[new z(3)]}></${f}>
        `),{_feedbackNode:l}=N(a);await a.updateComplete,await a.feedbackComplete,I(l.feedbackData).to.deep.equal([]),a.modelValue="1",await a.updateComplete,await a.feedbackComplete,I(l.feedbackData).to.deep.equal([]),a.submitted=!0,await a.updateComplete,await a.feedbackComplete,I(l.feedbackData?.length).to.equal(1)})}),describe("SubClassers",()=>{it("can override the `_leaveEvent`",async()=>{class a extends je(B){constructor(){super(),this._leaveEvent="custom-blur"}}let l=Pt(a),i=wt(l),e=await ue(me`<${i}></${i}>`);e.dispatchEvent(new Event("custom-blur")),I(e.touched).to.be.true})})})}import{expect as Fe,fixture as Vt,html as qt,triggerFocusFor as kt,unsafeStatic as Ut}from"@open-wc/testing";import{sendKeys as Ct}from"@web/test-runner-commands";import{spy as Et}from"sinon";function Ht({classes:F={},tagString:_}={}){describe("NativeTextFieldMixin",()=>{class $ extends ct(B){get slots(){return{input:()=>document.createElement("input")}}}let w=Ut(H(F?.host,_,$));it("preserves the caret position on value change",async()=>{let u=await Vt(qt`<${w}></${w}>`),r=Et(u,"_setValueAndPreserveCaret"),{_inputNode:f}=N(u);await kt(u),await u.updateComplete,f.value="hello world",f.selectionStart=2,f.selectionEnd=2,u.value="hey there universe",Fe(r.calledOnce).to.be.true,Fe(f.selectionStart).to.equal(2),Fe(f.selectionEnd).to.equal(2)}),it("moves focus to a next focusable element after writing some text",async()=>{let u=await Vt(qt`<${w}></${w}>`),r=Et(u,"_setValueAndPreserveCaret"),{_inputNode:f}=N(u);await kt(u),await u.updateComplete,Fe(We(f)).to.be.true,await Ct({press:"h"}),await Ct({press:"Tab"}),Fe(r.calledOnce).to.be.false,!(Pe.isMacSafari||Pe.isFirefox)&&Fe(We(f)).to.be.false})})}import{aTimeout as nt,defineCE as be,expect as c,fixture as C,html as k,unsafeStatic as pe}from"@open-wc/testing";import A from"sinon";function Wt({classes:F={},tagString:_,lightDom:$=""}={}){class w extends te(B){connectedCallback(){super.connectedCallback();let l=document.createElement("input");l.slot="input",this.appendChild(l)}}let u=H(F.host,_,w),r=pe(u),f=pe(H(ze));describe("ValidateMixin",()=>{describe("Validation initiation",()=>{it("throws and console.errors if adding non Validator instances to the validators array",async()=>{let a=A.stub(console,"error"),l=await C(k`<${r}></${r}>`),i='Validators array only accepts class instances of Validator. Type "array" found. This may be caused by having multiple installations of "@lion/ui/form-core.js".';c(()=>{l.validators=[[new X]]}).to.throw(i),c(a.args[0][0]).to.equal(i);let e='Validators array only accepts class instances of Validator. Type "string" found. This may be caused by having multiple installations of "@lion/ui/form-core.js".';c(()=>{l.validators=["required"]}).to.throw(e),c(a.args[1][0]).to.equal(e),a.restore()}),it("throws a console error if adding a non supported Validator type",async()=>{let a=A.stub(console,"error"),l='This component does not support the validator type "major error" used in "MajorValidator". You may change your validators type or add it to the components "static get validationTypes() {}".';class i extends oe{constructor(){super(),this.type="major error"}static get validatorName(){return"MajorValidator"}}let e=await C(k`<${r}></${r}>`);c(()=>{e.validators=[new i]}).to.throw(l),c(a.args[0][0]).to.equal(l),a.restore()}),it("validates on initialization (once form field has bootstrapped/initialized)",async()=>{let a=await C(k`
          <${r}
            .validators=${[new X]}
          >${$}</${r}>
        `);c(a.hasFeedbackFor).to.deep.equal(["error"])}),it("does not validate when element is disconnected from DOM without validators",async()=>{let a=A.spy(),i=(await C(k`
          <div>
            <${r} .feedbackCondition="${a}">${$}</${r}>
          </div>
        `)).firstElementChild;await i.updateComplete,a.resetHistory(),i.remove(),i.validate(),c(a).to.not.have.been.called}),it("does not validate when element is disconnected from DOM with validators",async()=>{let a=A.spy(),i=(await C(k`
          <div>
            <${r}
              .validators=${[new X]}
              .feedbackCondition="${a}"
            >${$}</${r}>
          </div>
        `)).firstElementChild;await i.updateComplete,a.resetHistory(),i.remove(),i.validate(),c(a).to.not.have.been.called}),it('determines whether the "Required" validator was already handled by judging the validatorName',async()=>{class a extends EventTarget{static _$isValidator$=!0;static validatorName="";constructor(){super(),this.type="error"}get config(){return{}}execute(){return!0}onFormControlConnect(){}onFormControlDisconnect(){}async _getMessage(){return"You need to enter something."}}class l extends a{static validatorName="Required"}let i=await C(k`
            <${r}
            .validators=${[new l]}
            .modelValue=${"myValue"}
          >${$}</${r}>
          `);c(i.hasFeedbackFor).to.deep.equal([])}),it('determines whether the "Required" validator was already handled by judging the validatorName',async()=>{class a extends X{static validatorName="SomethingOtherThanRequired"}let l=await C(k`
            <${r}
            .validators=${[new a]}
            .modelValue=${"myValue"}
          >${$}</${r}>
          `);c(l.hasFeedbackFor).to.deep.equal([])}),it('determines whether the passed Validators are ResultValidators judging by the presence of "executeOnResults"',async()=>{class a extends w{static get validationTypes(){return["error","success"]}}let l=be(a),i=pe(l);class e extends EventTarget{static _$isValidator$=!0;static validatorName="";constructor(){super(),this.type="error"}get config(){return{}}execute(){return!0}onFormControlConnect(){}onFormControlDisconnect(){}async _getMessage(){return"Success message."}}class t extends e{constructor(){super(),this.type="success"}executeOnResults(){return!0}}let s=await C(k`
            <${i}
            .validators=${[new X,new t]}
            .modelValue=${"myValue"}
          >${$}</${i}>
          `);c(s.hasFeedbackFor).to.deep.equal(["success"])}),it('revalidates when ".modelValue" changes',async()=>{let a=await C(k`
          <${r}
            .validators=${[new $e]}
            .modelValue=${"myValue"}
          >${$}</${r}>
        `),l=A.spy(a,"validate");a.modelValue="x",c(l.callCount).to.equal(1)}),it('revalidates when child ".modelValue" changes',async()=>{let a=await C(k`
          <${r}
            ._repropagationRole="${"fieldset"}"
            .validators=${[new $e]}
            .modelValue=${"myValue"}
          ><${f} id="child"><input slot="input"></${f}></${r}>
        `),l=A.spy(a,"validate");a.querySelector("#child").modelValue="test",await a.updateComplete,c(l.callCount).to.equal(1)}),it('revalidates when ".validators" changes',async()=>{let a=await C(k`
          <${r}
            .validators=${[new $e]}
            .modelValue=${"myValue"}
          >${$}</${r}>
        `),l=A.spy(a,"validate");a.validators=[new z(3)],c(l.callCount).to.equal(1)}),it('revalidates when validator "param-changed"',async()=>{let a=new z(3),l=await C(k`
          <${r}
            .validators=${[a]}
            .modelValue=${"myValue"}
          >${$}</${r}>
        `),i=A.spy(l,"validate");c(i.callCount).to.equal(0),a.param=4,c(i.callCount).to.equal(1)}),it('calls "_onValidatorUpdated" when Validator instanced updated',async()=>{let a=new z(3),l=await C(k`
          <${r}
            .validators=${[a]}
            .modelValue=${"myValue"}
          >${$}</${r}>
        `),i=A.spy(l,"_onValidatorUpdated");a.param=4,c(i.callCount).to.equal(1);let[e,t]=i.args[0];c(e).to.be.instanceOf(Event),c(e.type).to.equal("param-changed"),c(t).to.eql({validator:a}),a.config={},c(i.callCount).to.equal(2);let[s,n]=i.args[1];c(s).to.be.instanceOf(Event),c(s.type).to.equal("config-changed"),c(n).to.eql({validator:a})}),it('clears current results when ".modelValue" changes',async()=>{let a=await C(k`
          <${r}
            .validators=${[new $e]}
            .modelValue=${"myValue"}
          >${$}</${r}>
        `),l=A.spy(a,"__clearValidationResults"),i=A.spy(a,"validate");a.modelValue="x",c(l.callCount).to.equal(1),c(i.args[0][0]).to.eql({clearCurrentResult:!0})})}),describe("Validation process: internal flow",()=>{it("firstly checks for empty values",async()=>{let a=new $e,l=A.spy(a,"execute"),i=await C(k`
          <${r} .validators=${[a]} .modelValue=${"initial"}>${$}</${r}>
        `);await i.updateComplete,l.resetHistory();let e=A.spy(i,"__isEmpty"),t=A.spy(i,"validate");i.modelValue="",c(t.callCount).to.equal(1),c(l.callCount).to.equal(0),c(e.callCount).to.equal(1),i.modelValue="nonEmpty",c(t.callCount).to.equal(2),c(l.callCount).to.equal(1),c(e.callCount).to.equal(2)}),it("secondly checks for synchronous Validators: creates RegularValidationResult",async()=>{let a=await C(k`
          <${r} .validators=${[new $e]}>${$}</${r}>
        `),l=A.spy(a,"__isEmpty"),i=A.spy(a,"__executeSyncValidators");a.modelValue="nonEmpty",c(l.calledBefore(i)).to.be.true}),it("thirdly schedules asynchronous Validators: creates RegularValidationResult",async()=>{let a=await C(k`
          <${r} .validators=${[new $e,new He]}>
            ${$}
          </${r}>
        `),l=A.spy(a,"__executeSyncValidators"),i=A.spy(a,"__executeAsyncValidators");a.modelValue="nonEmpty",c(l.calledBefore(i)).to.be.true}),it("finally checks for ResultValidators: creates TotalValidationResult",async()=>{class a extends Te{static get validatorName(){return"ResultValidator"}}let l=await C(k`
          <${r}
            .validators=${[new $e,new a]}>
            ${$}
          </${r}>
        `),i=A.spy(l,"__executeSyncValidators"),e=A.spy(l,"__executeMetaValidators");l.modelValue="nonEmpty",c(i.calledBefore(e)).to.be.true,l=await C(k`
          <${r}
            .validators=${[new He,new a]}>
            ${$}
          </${r}>
        `);let t=A.spy(l,"__executeAsyncValidators"),s=A.spy(l,"__executeMetaValidators");l.modelValue="nonEmpty",c(s.callCount).to.equal(1),c(t.callCount).to.equal(1),await l.validateComplete,c(s.callCount).to.equal(2)}),describe("Finalization",()=>{it('fires private "validate-performed" event on every cycle',async()=>{let a=await C(k`
            <${r} .validators=${[new $e,new Re]}>
              ${$}
            </${r}>
          `),l=A.spy();a.addEventListener("validate-performed",l),a.modelValue="nonEmpty",c(l.callCount).to.equal(1)}),it('resolves ".validateComplete" Promise',async()=>{let a=await C(k`
            <${r} .validators=${[new Re]}>
              ${$}
            </${r}>
          `);a.modelValue="nonEmpty";let l=A.spy(a,"__validateCompleteResolve");await a.validateComplete,c(l.callCount).to.equal(1)})})}),describe("Validator Integration",()=>{class a extends oe{constructor(...e){super(...e),this.execute=(t,s)=>{let n=s&&s.number?`cat${s.number}`:"cat";return t!==n}}static get validatorName(){return"IsCat"}}class l extends oe{constructor(...e){super(...e),this.execute=()=>!0}static get validatorName(){return"otherValidator"}}it('Validators will be called with ".modelValue" as first argument',async()=>{let i=new l,e=A.spy(i,"execute");await C(k`
          <${r}
            .validators=${[new X,i]}
            .modelValue=${"model"}
          >${$}</${r}>
        `),c(e.calledWith("model")).to.be.true}),it("Validators will be called with viewValue as first argument when modelValue is unparseable",async()=>{let i=new l,e=A.spy(i,"execute");await C(k`
          <${r}
            .validators=${[new X,i]}
            .modelValue=${new _e("view")}
          >${$}</${r}>
        `),c(e.calledWith("view")).to.be.true}),it("Validators will be called with param as a second argument",async()=>{let i={number:5},e=new a(i),t=A.spy(e,"execute");await C(k`
          <${r}
            .validators=${[e]}
            .modelValue=${"cat"}
          >${$}</${r}>
        `),c(t.args[0][1]).to.equal(i)}),it("Validators will be called with a config that has { node } as a third argument",async()=>{let i=new a,e=A.spy(i,"execute"),t=await C(k`
          <${r}
            .validators=${[i]}
            .modelValue=${"cat"}
          >${$}</${r}>
        `);c(e.args[0][2].node).to.equal(t)}),it("Validators will not be called on empty values",async()=>{let i=await C(k`
          <${r} .validators=${[new a]}>${$}</${r}>
        `);i.modelValue="cat",c(i.validationStates.error.IsCat).to.be.undefined,i.modelValue="dog",c(i.validationStates.error.IsCat).to.be.true,i.modelValue="",c(i.validationStates.error.IsCat).to.be.undefined}),it("Validators get retriggered on parameter change",async()=>{let i=new a("Felix"),e=A.spy(i,"execute"),t=await C(k`
          <${r}
            .validators=${[i]}
            .modelValue=${"dog"}
          >${$}</${r}>
        `);await t.updateComplete,e.resetHistory(),t.modelValue="cat",c(e.callCount).to.equal(1),i.param="Garfield",c(e.callCount).to.equal(2)}),it("Validators will not be called on readOnly fields",async()=>{let i=await C(k`
          <${r} .validators=${[new a]}>${$}</${r}>
        `);i.readOnly=!0,i.modelValue="dog",c(i.validationStates.error.IsCat).to.be.undefined})}),describe("Async Validator Integration",()=>{let a,l;beforeEach(()=>{a=new Promise(e=>{l=e})});class i extends oe{static get validatorName(){return"delayed-cat"}static get async(){return!0}async execute(t){return await a,t!=="cat"}}it('handles "execute" functions returning promises',async()=>{let e=await C(k`
          <${r}
            .modelValue=${"dog"}
            .validators=${[new i]}>
          ${$}
          </${r}>
        `),t=e.validators[0];c(t instanceof oe).to.be.true,c(e.hasFeedbackFor).to.deep.equal([]),l(),await nt(0),c(e.hasFeedbackFor).to.deep.equal(["error"])}),it('sets ".isPending/[is-pending]" when validation is in progress',async()=>{let e=await C(k`
          <${r} .modelValue=${"dog"}>${$}</${r}>
        `);c(e.isPending).to.be.false,c(e.hasAttribute("is-pending")).to.be.false,e.validators=[new i],c(e.isPending).to.be.true,await nt(0),c(e.hasAttribute("is-pending")).to.be.true,l(),await nt(0),c(e.isPending).to.be.false,c(e.hasAttribute("is-pending")).to.be.false}),it.skip("debounces async validation for performance",async()=>{let e=new i,t=A.spy(e,"execute"),s=await C(k`
          <${r} .modelValue=${"dog"}>
            ${$}
          </${r}>
        `);s.validators=[e],c(t.called).to.equal(0),c(t.called).to.equal(1),t.resetHistory(),s.modelValue="dogger",c(t.called).to.equal(0),s.modelValue="doggerer",c(t.called).to.equal(0),c(t.called).to.equal(1)}),it.skip("developer can configure debounce on FormControl instance",async()=>{}),it.skip('cancels and reschedules async validation on ".modelValue" change',async()=>{let e=new i,t=A.spy(e,"abortExecution"),s=await C(k`
          <${r} .modelValue=${"dog"}>
            ${$}
          </${r}>
        `);s.validators=[e],c(t.called).to.equal(0),s.modelValue="dogger",c(t.called).to.equal(1)}),it.skip("developer can configure condition for asynchronous validation",async()=>{let e=new i,t=A.spy(e,"execute"),s=await C(k`
          <${r}
            .isFocused=${!0}
            .modelValue=${"dog"}
            .validators=${[e]}
            .asyncValidateOn=${({formControl:n})=>!n.isFocused}
            >
          ${$}
          </${r}>
        `);c(t.called).to.equal(0),s.isFocused=!1,s.validate(),c(t.called).to.equal(1)})}),describe("ResultValidator Integration",()=>{let a=class extends Te{constructor(...e){super(...e),this.type="success"}executeOnResults({regularValidationResult:e,prevShownValidationResult:t}){let s=m=>m.type==="error"||m.type==="warning",n=!!e.filter(s).length,o=!!t.filter(s).length;return!n&&o}},l=be(class extends te(B){static get validationTypes(){return[...super.validationTypes,"success"]}}),i=pe(l);it("calls ResultValidators after regular validators",async()=>{let e=new a,t=A.spy(e,"executeOnResults"),s=new z(3),n=A.spy(s,"execute");await C(k`
          <${i}
            .validators=${[e,s]}
            .modelValue=${"myValue"}
          >${$}</${i}>
        `),c(n.calledBefore(t)).to.be.true;let o=new Re,m=A.spy(o,"execute");await C(k`
        <${i}
          .validators=${[e,o]}
          .modelValue=${"myValue"}
        >${$}</${i}>
      `),c(m.calledBefore(t)).to.be.true}),it(`provides "regular" ValidationResult and previous FinalValidationResult as input to
        "executeOnResults" function`,async()=>{let e=new a,t=A.spy(e,"executeOnResults"),s=await C(k`
            <${i}
              .validators=${[new z(3),e]}
              .modelValue=${"myValue"}
            >${$}</${i}>
          `),n=s.__prevValidationResult,o=s.__prevShownValidationResult,m=[...s.__syncValidationResult,...s.__asyncValidationResult];c(t.args[0][0]).to.eql({regularValidationResult:m,prevValidationResult:n,prevShownValidationResult:o})}),it("adds ResultValidator outcome as highest prio result to the FinalValidationResult",async()=>{class e extends Te{executeOnResults(){return!0}}let t=new le,s=new e,o=(await C(k`
          <${r}
            .validators=${[t,s]}
            .modelValue=${"myValue"}
          >${$}</${r}>
        `)).__validationResult;c(o).to.eql([{validator:s,outcome:!0},{validator:t,outcome:!0}])})}),describe("getMessages with custom HTML",()=>{it("will render HTML for lion-validation-feedback",async()=>{let a="test123",l='<div id="test123">test</div>',i=await C(k`
          <${r}
            .validators="${[new ut(4,{getMessage:()=>k`<div id="test123">test</div>`})]}" })]}"
            .modelValue="${"123"}"
            label="Custom message for validator instance"
          ></${r}>
        `);c(i.validationStates.error.EqualsLength).to.be.true,c(i.hasFeedbackFor).to.deep.equal(["error"]);let{_feedbackNode:e}=N(i);await i.updateComplete,await e.updateComplete;let t=e.shadowRoot?.querySelector(`#${a}`);c(t?.outerHTML).to.equal(l),c(t?.tagName).to.equal("DIV")})}),describe("Required Validator integration",()=>{it("will result in erroneous state when form control is empty",async()=>{let a=await C(k`
          <${r}
            .validators=${[new X]}
            .modelValue=${""}
          >${$}</${r}>
        `);c(a.validationStates.error.Required).to.be.true,c(a.hasFeedbackFor).to.deep.equal(["error"]),a.modelValue="foo",c(a.validationStates.error.Required).to.be.undefined,c(a.hasFeedbackFor).to.deep.equal([])}),it('calls private ".__isEmpty" by default',async()=>{let a=await C(k`
          <${r}
            .validators=${[new X]}
            .modelValue=${""}
          >${$}</${r}>
        `),l=a.validators.find(t=>t instanceof X),i=A.spy(l,"execute"),e=A.spy(a,"__isEmpty");a.modelValue=null,c(i.callCount).to.equal(0),c(e.callCount).to.equal(1)}),it('calls "._isEmpty" when provided (useful for different modelValues)',async()=>{class a extends te(B){_isEmpty(){return this.modelValue.model===""}}let l=be(a),i=pe(l),e=await C(k`
          <${i}
            .validators=${[new X]}
            .modelValue=${{model:"foo"}}
          >${$}</${i}>
        `),t=A.spy(e,"_isEmpty");e.modelValue={model:""},c(t.callCount).to.equal(1),c(e.validationStates.error.Required).to.be.true}),it("prevents other Validators from being called when input is empty",async()=>{let a=new le,l=A.spy(a,"execute"),i=await C(k`
          <${r}
            .validators=${[new X,a]}
            .modelValue=${""}
          >${$}</${r}>
        `);c(l.callCount).to.equal(0),i.modelValue="foo",c(l.callCount).to.equal(1)}),it('adds [aria-required="true"] to "._inputNode"',async()=>{let a=await C(k`
          <${r}
            .validators=${[new X]}
            .modelValue=${""}
          >${$}</${r}>
        `),{_inputNode:l}=N(a);c(l?.getAttribute("aria-required")).to.equal("true"),a.validators=[],c(l?.getAttribute("aria-required")).to.be.null})}),describe("Default (preconfigured) Validators",()=>{let a=be(class extends te(B){constructor(){super(),this.defaultValidators=[new le]}}),l=pe(a);it("can be stored for custom inputs",async()=>{let i=await C(k`
        <${l}
          .validators=${[new z(3)]}
          .modelValue=${"12"}
        ></${l}>`);c(i.validationStates.error.AlwaysInvalid).to.be.true,c(i.validationStates.error.MinLength).to.be.true}),it("can be altered by App Developers",async()=>{let i=be(class extends te(B){constructor(){super(),this.defaultValidators=[new z(3)]}}),e=pe(i),t=await C(k`
          <${e}
            .modelValue=${"12"}
          ></${e}>`);c(t.validationStates.error.MinLength).to.be.true,t.defaultValidators[0].param=2,c(t.validationStates.error.MinLength).to.be.undefined}),it('can be requested via "._allValidators" getter',async()=>{let i=await C(k`
        <${l}
          .validators=${[new z(3)]}
        ></${l}>`),{_allValidators:e}=N(i);c(i.validators.length).to.equal(1),c(i.defaultValidators.length).to.equal(1),c(e.length).to.equal(2),c(e[0]instanceof z).to.be.true,c(e[1]instanceof le).to.be.true,i.validators=[new Ne(5)];let{_allValidators:t}=N(i);c(t[0]instanceof Ne).to.be.true,c(t[1]instanceof le).to.be.true})}),describe("State storage and reflection",()=>{it('stores validity of individual Validators in ".validationStates.error[validator.validatorName]"',async()=>{let a=await C(k`
          <${r}
            .modelValue=${"a"}
            .validators=${[new z(3),new le]}
          >${$}</${r}>`);c(a.validationStates.error.MinLength).to.be.true,c(a.validationStates.error.AlwaysInvalid).to.be.true,a.modelValue="abc",c(a.validationStates.error.MinLength).to.equal(void 0),c(a.validationStates.error.AlwaysInvalid).to.be.true}),it('removes "non active" states whenever modelValue becomes undefined',async()=>{let a=await C(k`
          <${r}
            .validators=${[new z(3)]}
          >${$}</${r}>
        `);a.modelValue="a",c(a.hasFeedbackFor).to.deep.equal(["error"]),c(a.validationStates.error).to.not.eql({}),a.modelValue=void 0,c(a.hasFeedbackFor).to.deep.equal([]),c(a.validationStates.error).to.eql({})}),it("clears current validation results when validators array updated",async()=>{let a=[new X],l=await C(k`
          <${r}
            .validators=${a}
          >${$}</${r}>
        `);c(l.hasFeedbackFor).to.deep.equal(["error"]),c(l.validationStates.error).to.eql({Required:!0}),l.validators=[],c(l.hasFeedbackFor).to.not.deep.equal(["error"]),c(l.validationStates.error).to.eql({}),l.validators=[new X],c(l.hasFeedbackFor).to.deep.equal(["error"]),c(l.validationStates.error).to.not.eql({})}),it("can be configured to change visibility conditions per type",async()=>{let a=await C(k`
          <${r}
          .validators="${[new X({},{type:"error"})]}"
          .feedbackCondition="${(l,i,e)=>l==="error"?!0:e(l,i)}"
          >${$}</${r}>
        `);c(a.showsFeedbackFor).to.eql(["error"])}),describe("Events",()=>{it('fires "showsFeedbackForChanged" event async after feedbackData got synced to feedbackElement',async()=>{let a=A.spy(),l=await C(k`
            <${r}
              .submitted=${!0}
              .validators=${[new z(7)]}
              @showsFeedbackForChanged=${a}
            >${$}</${r}>
          `);l.modelValue="a",await l.updateComplete,c(a).to.have.callCount(1),l.modelValue="abc",await l.updateComplete,c(a).to.have.callCount(1),l.modelValue="abcdefg",await l.updateComplete,c(a).to.have.callCount(2)}),it('fires "showsFeedbackFor{type}Changed" event async when type visibility changed',async()=>{let a=A.spy(),l=await C(k`
            <${r}
              .submitted=${!0}
              .validators=${[new z(7)]}
              @showsFeedbackForErrorChanged=${a}
            >${$}</${r}>
          `);l.modelValue="a",await l.updateComplete,c(a).to.have.callCount(1),l.modelValue="abc",await l.updateComplete,c(a).to.have.callCount(1),l.modelValue="abcdefg",await l.updateComplete,c(a).to.have.callCount(2)}),it('fires "{type}StateChanged" event async when type validity changed',async()=>{let a=A.spy(),l=await C(k`
            <${r}
              .submitted=${!0}
              .validators=${[new z(7)]}
              @errorStateChanged=${a}
            >${$}</${r}>
          `);c(a).to.have.callCount(0),l.modelValue="a",await l.updateComplete,c(a).to.have.callCount(1),l.modelValue="abc",await l.updateComplete,c(a).to.have.callCount(1),l.modelValue="abcdefg",await l.updateComplete,c(a).to.have.callCount(2)})})}),describe("Accessibility",()=>{it.skip('calls "._inputNode.setCustomValidity(errorMessage)"',async()=>{let a=await C(k`
          <${r}
            .modelValue=${"123"}
            .validators=${[new z(3,{getMessage:async()=>"foo"})]}>
            <input slot="input">
          </${r}>`),{_inputNode:l}=N(a);if(l){let i=A.spy(a._inputNode,"setCustomValidity");a.modelValue="",c(i.callCount).to.equal(1),c(a.validationMessage).to.be("foo"),a.modelValue="123",c(i.callCount).to.equal(2),c(a.validationMessage).to.be("")}}),it.skip(`removes validity message from DOM instead of toggling "display:none", to trigger Jaws
          and VoiceOver [to-be-implemented]`,async()=>{})}),describe("Extensibility: Custom Validator types",()=>{let a=be(class extends te(B){static get validationTypes(){return[...super.validationTypes,"x","y"]}}),l=pe(a);it("supports additional validationTypes in .hasFeedbackFor",async()=>{let i=await C(k`
          <${l}
            .validators=${[new z(2,{type:"x"}),new z(3,{type:"error"}),new z(4,{type:"y"})]}
            .modelValue=${"1234"}
          >${$}</${l}>
        `);c(i.hasFeedbackFor).to.deep.equal([]),i.modelValue="123",c(i.hasFeedbackFor).to.deep.equal(["y"]),i.modelValue="12",c(i.hasFeedbackFor).to.deep.equal(["error","y"]),i.modelValue="1",c(i.hasFeedbackFor).to.deep.equal(["x","error","y"])}),it("supports additional validationTypes in .validationStates",async()=>{let i=await C(k`
          <${l}
            .validators=${[new z(2,{type:"x"}),new z(3,{type:"error"}),new z(4,{type:"y"})]}
            .modelValue=${"1234"}
          >${$}</${l}>
        `);c(i.validationStates).to.eql({x:{},error:{},y:{}}),i.modelValue="123",c(i.validationStates).to.eql({x:{},error:{},y:{MinLength:!0}}),i.modelValue="12",c(i.validationStates).to.eql({x:{},error:{MinLength:!0},y:{MinLength:!0}}),i.modelValue="1",c(i.validationStates).to.eql({x:{MinLength:!0},error:{MinLength:!0},y:{MinLength:!0}})}),it('orders feedback based on provided "validationTypes"',async()=>{let i=await C(k`
          <${l}
            .submitted=${!0}
            ._visibleMessagesAmount=${1/0}
            .validators=${[new z(2,{type:"x"}),new z(3,{type:"error"}),new z(4,{type:"y"})]}
            .modelValue=${"1"}
          >${$}</${l}>
        `),{_feedbackNode:e}=N(i);await i.feedbackComplete;let t=e,s=t.feedbackData?.map(o=>o.type);c(s).to.deep.equal(["error","x","y"]),i.modelValue="12",await i.updateComplete,await i.feedbackComplete;let n=t.feedbackData?.map(o=>o.type);c(n).to.deep.equal(["error","y"])})}),describe("Subclassers",()=>{describe("Adding new Validator types",()=>{it("can add helpers for validation types",async()=>{class a extends te(B){static get validationTypes(){return[...super.validationTypes,"x"]}get hasX(){return this.hasFeedbackFor.includes("x")}get hasXVisible(){return this.showsFeedbackFor.includes("x")}}let l=be(a),i=pe(l),e=await C(k`
            <${i}
              .submitted=${!0}
              .validators=${[new z(2,{type:"x"})]}
              .modelValue=${"1"}
            >${$}</${i}>
          `);await e.feedbackComplete,c(e.hasX).to.be.true,c(e.hasXVisible).to.be.true,e.modelValue="12",c(e.hasX).to.be.false,await e.updateComplete,await e.feedbackComplete,c(e.hasXVisible).to.be.false}),it("can fire custom events if needed",async()=>{function a(s=[],n=[]){return s.filter(o=>!n.includes(o)).concat(n.filter(o=>!s.includes(o)))}let l=be(class extends te(B){static get validationTypes(){return[...super.validationTypes,"x"]}updateSync(s,n){if(super.updateSync(s,n),s==="hasFeedbackFor"){let o=a(this.hasFeedbackFor,n);o.length>0&&o.includes("x")&&this.dispatchEvent(new Event("hasFeedbackForXChanged",{bubbles:!0}))}}}),i=pe(l),e=A.spy(),t=await C(k`
            <${i}
              .prefilled=${!0}
              @hasFeedbackForXChanged=${e}
              .validators=${[new z(2,{type:"x"})]}
              .modelValue=${"1"}
            >${$}</${i}>
          `);c(e).to.have.callCount(1),t.modelValue="1",c(e).to.have.callCount(1),t.modelValue="12",c(e).to.have.callCount(2),t.modelValue="123",c(e).to.have.callCount(2),t.modelValue="1",c(e).to.have.callCount(3)})}),describe("Changing feedback visibility conditions",()=>{it("reconsiders feedback visibility when interaction states changed",async()=>{let a=be(class extends te(B){static get properties(){return{modelValue:String,dirty:Boolean,touched:Boolean,prefilled:Boolean,submitted:Boolean}}_showFeedbackConditionFor(){return!0}}),l=pe(a),i=await C(k`
            <${l}
              .validators=${[new le]}
              .modelValue=${"myValue"}
            >${$}</${l}>
          `),e=A.spy(i,"_updateShouldShowFeedbackFor"),t=0;for(let s of["dirty","touched","prefilled","submitted"])t+=1,i[s]=!1,await i.updateComplete,c(e.callCount).to.equal(t),t+=1,i[s]=!0,await i.updateComplete,c(e.callCount).to.equal(t)}),it("filters feedback visibility according interaction states",async()=>{let a=be(class extends te(B){static get validationTypes(){return["error","info"]}static get properties(){return{modelValue:{type:String}}}_showFeedbackConditionFor(e){return e==="error"?["A","B"].includes(this.modelValue):["B","C"].includes(this.modelValue)}}),l=pe(a),i=await C(k`
            <${l}
              .validators=${[new le({},{type:"error"}),new le({},{type:"info"})]}
            >${$}</${l}>
          `);for(let[e,t]of[["A",["error"]],["B",["error"]],["C",["info"]],["D",[]]]){i.modelValue=e,await i.updateComplete,await i.feedbackComplete;let s=i._feedbackNode.feedbackData.map(n=>n.type);c(s).to.deep.equal(t)}})}),describe("Changing feedback messages globally",()=>{})})})}import{defineCE as Ve,expect as M,fixture as ae,html as ee,unsafeStatic as ge}from"@open-wc/testing";import ye from"sinon";function Xt(F={}){let _={...F?.classes},$=F?.tagString,w=rt();describe("Validity Feedback",()=>{beforeEach(()=>{xe()});class u extends te(B){connectedCallback(){super.connectedCallback();let t=document.createElement("input");t.slot="input",this.appendChild(t)}}let r=H(_.host,$,u),f=ge(r);class a extends oe{static get validatorName(){return"ContainsLowercaseA"}execute(t){return!t.includes("a")}}class l extends oe{static get validatorName(){return"ContainsCat"}execute(t){return!t.includes("cat")}}le.getMessage=async()=>"Message for AlwaysInvalid",z.getMessage=async()=>w.locale==="de-DE"?"Nachricht f\xFCr MinLength":"Message for MinLength",a.getMessage=async()=>"Message for ContainsLowercaseA",l.getMessage=async()=>"Message for ContainsCat";let i="";afterEach(()=>{ye.restore()}),it("has .showsFeedbackFor indicating for which type it actually shows messages",async()=>{let e=await ae(ee`
        <${f} .submitted=${!0} .validators=${[new z(3)]}>${i}</${f}>
      `);e.modelValue="a",await e.updateComplete,await e.validateComplete,await e.feedbackComplete,M(e.showsFeedbackFor).to.deep.equal(["error"]),e.modelValue="abc",await e.updateComplete,await e.validateComplete,await e.feedbackComplete,M(e.showsFeedbackFor).to.deep.equal([])}),it('reflects .showsFeedbackFor as attribute joined with "," to be used as a style hook',async()=>{class e extends te(B){static get validationTypes(){return[...super.validationTypes,"x"]}}let t=Ve(e),s=ge(t),n=await ae(ee`
        <${s}
          .submitted=${!0}
          .validators=${[new z(2,{type:"x"}),new z(3,{type:"error"})]}>${i}</${s}>
      `);n.modelValue="1",await n.updateComplete,await n.feedbackComplete,M(n.showsFeedbackFor).to.deep.equal(["error","x"]),M(n.getAttribute("shows-feedback-for")).to.equal("error,x"),n.modelValue="12",await n.updateComplete,await n.feedbackComplete,M(n.showsFeedbackFor).to.deep.equal(["error"]),M(n.getAttribute("shows-feedback-for")).to.equal("error"),n.modelValue="123",await n.updateComplete,await n.feedbackComplete,M(n.showsFeedbackFor).to.deep.equal([]),M(n.getAttribute("shows-feedback-for")).to.equal("")}),it('passes a message to the "._feedbackNode"',async()=>{let e=await ae(ee`
        <${f}
          .submitted=${!0}
          .modelValue=${"cat"}
        >${i}</${f}>
      `),{_feedbackNode:t}=N(e);M(t.feedbackData).to.deep.equal([]),e.validators=[new le],await e.updateComplete,await e.feedbackComplete,M(t.feedbackData?.[0].message).to.equal("Message for AlwaysInvalid")}),it("has configurable feedback visibility hook",async()=>{let e=await ae(ee`
        <${f}
          .submitted=${!0}
          .modelValue=${"cat"}
          .validators=${[new le]}
        >${i}</${f}>
      `),{_feedbackNode:t}=N(e);await e.updateComplete,await e.feedbackComplete,M(t.feedbackData?.[0].message).to.equal("Message for AlwaysInvalid"),e._prioritizeAndFilterFeedback=()=>[],await e.validate(),await e.updateComplete,await e.feedbackComplete,M(t.feedbackData).to.deep.equal([])}),it('writes prioritized result to "._feedbackNode" based on Validator order',async()=>{let e=await ae(ee`
        <${f}
          .submitted=${!0}
          .modelValue=${"cat"}
          .validators=${[new le,new z(4)]}
        >${i}</${f}>
      `),{_feedbackNode:t}=N(e);await e.updateComplete,await e.feedbackComplete,M(t.feedbackData?.[0].message).to.equal("Message for AlwaysInvalid")}),it('renders validation result to "._feedbackNode" when async messages are resolved',async()=>{let e=()=>{},t=new Promise(o=>{e=o});le.getMessage=async()=>(await t,'this ends up in "._feedbackNode"');let s=await ae(ee`
        <${f}
          .submitted=${!0}
          .modelValue=${"cat"}
          .validators=${[new le]}
        >${i}</${f}>
      `),{_feedbackNode:n}=N(s);M(n.feedbackData).to.be.undefined,e(),await s.updateComplete,await s.feedbackComplete,M(n.feedbackData?.[0].message).to.equal('this ends up in "._feedbackNode"')}),it('renders empty result when Validator.getMessage() returns "null"',async()=>{let e=()=>{},t=new Promise(o=>{e=o});le.getMessage=async()=>(await t,'this ends up in "._feedbackNode"');let s=await ae(ee`
        <${f}
          .submitted=${!0}
          .modelValue=${"cat"}
          .validators=${[new le]}
        >${i}</${f}>
      `),{_feedbackNode:n}=N(s);M(n.feedbackData).to.be.undefined,e(),await s.updateComplete,await s.feedbackComplete,M(n.feedbackData?.[0].message).to.equal('this ends up in "._feedbackNode"')}),it("supports custom element to render feedback",async()=>{class e extends B{static get properties(){return{feedbackData:{attribute:!1}}}constructor(){super(),this.feedbackData=[]}render(){let v="";return this.feedbackData&&this.feedbackData.length>0&&(v=(this.feedbackData[0]?.validator?.constructor).validatorName),ee`Custom for ${v}`}}let t=Ve(e),s=ge(t),n=await ae(ee`
        <${f}
          .submitted=${!0}
          .validators=${[new a,new le]}>
          <${s} slot="feedback"><${s}>
        </${f}>
      `),{_feedbackNode:o}=N(n);M(o.localName).to.equal(t),n.modelValue="dog",await n.updateComplete,await n.feedbackComplete,await o.updateComplete,M(o).shadowDom.to.equal("Custom for ContainsLowercaseA"),n.modelValue="cat",await n.updateComplete,await n.feedbackComplete,await o.updateComplete,M(o).shadowDom.to.equal("Custom for AlwaysInvalid")}),it("supports custom messages in Validator instance configuration object",async()=>{let e=await ae(ee`
        <${f}
          .submitted=${!0}
          .validators=${[new z(3,{getMessage:async()=>"custom via config"})]}
        >${i}</${f}>
      `),{_feedbackNode:t}=N(e);e.modelValue="a",await e.updateComplete,await e.feedbackComplete,M(t.feedbackData?.[0].message).to.equal("custom via config")}),it("updates the feedback component when locale changes",async()=>{let e=await ae(ee`
        <${f}
          .submitted=${!0}
          .validators=${[new z(3)]}
          .modelValue=${"1"}
        >${i}</${f}>
      `),{_feedbackNode:t}=N(e);await e.feedbackComplete,M(t.feedbackData?.length).to.equal(1),M(t.feedbackData?.[0].message).to.equal("Message for MinLength"),w.locale="de-DE",await w.loadingComplete,await e.feedbackComplete,M(t.feedbackData?.[0].message).to.equal("Nachricht f\xFCr MinLength")}),it("shows success message and clears after 3s",async()=>{class e extends te(B){static get validationTypes(){return["error","success"]}}let t=ye.useFakeTimers(),s=Ve(e),n=ge(s),o=await ae(ee`
        <${n}
          .submitted=${!0}
          .validators=${[new z(3),new Ee(null,{getMessage:()=>"This is a success message"})]}
        >${i}</${n}>
      `),{_feedbackNode:m}=N(o);o.modelValue="a",await o.updateComplete,await o.feedbackComplete,M(m.feedbackData?.[0].message).to.equal("Message for MinLength"),o.modelValue="abcd",await o.updateComplete,await o.feedbackComplete,M(m.feedbackData?.[0].message).to.equal("This is a success message"),t.tick(2900),M(m.feedbackData?.[0].message).to.equal("This is a success message"),t.tick(200),M(m.feedbackData).to.be.empty}),it("shows success message and clears after configured time",async()=>{class e extends te(B){static get validationTypes(){return["error","success"]}}let t=ye.useFakeTimers(),s=Ve(e),n=ge(s),o=await ae(ee`
        <${n}
          .submitted=${!0}
          .validators=${[new z(3),new Ee(null,{getMessage:()=>"This is a success message",visibilityDuration:6e3})]}
        >${i}</${n}>
      `),{_feedbackNode:m}=N(o);o.modelValue="a",await o.updateComplete,await o.feedbackComplete,M(m.feedbackData?.[0].message).to.equal("Message for MinLength"),o.modelValue="abcd",await o.updateComplete,await o.feedbackComplete,M(m.feedbackData?.[0].message).to.equal("This is a success message"),t.tick(5900),M(m.feedbackData?.[0].message).to.equal("This is a success message"),t.tick(200),M(m.feedbackData).to.be.empty}),it("shows success message and stays persistent",async()=>{class e extends te(B){static get validationTypes(){return["error","success"]}}let t=ye.useFakeTimers(),s=Ve(e),n=ge(s),o=await ae(ee`
        <${n}
          .submitted=${!0}
          .validators=${[new z(3),new Ee(null,{getMessage:()=>"This is a success message",visibilityDuration:1/0})]}
        >${i}</${n}>
      `),{_feedbackNode:m}=N(o);o.modelValue="a",await o.updateComplete,await o.feedbackComplete,M(m.feedbackData?.[0].message).to.equal("Message for MinLength"),o.modelValue="abcd",await o.updateComplete,await o.feedbackComplete,M(m.feedbackData?.[0].message).to.equal("This is a success message"),t.tick(2900),M(m.feedbackData?.[0].message).to.equal("This is a success message"),t.tick(200),M(m.feedbackData?.[0].message).to.equal("This is a success message"),t.tick(2e4),M(m.feedbackData?.[0].message).to.equal("This is a success message")}),it("shows success message after fixing an error",async()=>{class e extends te(B){static get validationTypes(){return["error","success"]}}let t=Ve(e),s=ge(t),n=await ae(ee`
        <${s}
          .submitted=${!0}
          .validators=${[new z(3),new Ee(null,{getMessage:()=>"This is a success message"})]}
        >${i}</${s}>
      `),{_feedbackNode:o}=N(n);n.modelValue="a",await n.updateComplete,await n.feedbackComplete,M(o.feedbackData?.[0].message).to.equal("Message for MinLength"),n.modelValue="abcd",await n.updateComplete,await n.feedbackComplete,M(o.feedbackData?.[0].message).to.equal("This is a success message")}),it("does not show success message after fixing error an & field is empty",async()=>{class e extends te(B){static get validationTypes(){return["error","success"]}}let t=Ve(e),s=ge(t),n=await ae(ee`
        <${s}
          .submitted=${!0}
          .validators=${[new Ne(3,{getMessage:async()=>"Max length is 3!"}),new Ee(null,{getMessage:()=>"This is a success message"})]}
        >${i}</${s}>
      `),{_feedbackNode:o}=N(n);n.modelValue="abcd",await n.updateComplete,await n.feedbackComplete,M(o.feedbackData?.[0].message).to.equal("Max length is 3!"),n.modelValue="",await n.updateComplete,await n.feedbackComplete,M(o.feedbackData).to.deep.equal([])}),describe("Accessibility",()=>{it('sets [aria-invalid="true"] to "._inputNode" when there is an error',async()=>{let e=await ae(ee`
          <${f}
            submitted
            .validators=${[new X]}
            .modelValue=${"a"}
          >${i}</${f}>
        `),{_inputNode:t}=N(e),s=t;M(s.getAttribute("aria-invalid")).to.equal("false"),e.modelValue="",await e.updateComplete,await e.feedbackComplete,M(s.getAttribute("aria-invalid")).to.equal("true"),e.modelValue="a",await e.updateComplete,await e.feedbackComplete,M(s.getAttribute("aria-invalid")).to.equal("false")})}),describe("FeedbackMessageData",()=>{it('".getMessage()" gets a reference to formControl, params, modelValue and type',async()=>{class e extends te(B){static get validationTypes(){return["error","x"]}}let t=Ve(e),s=ge(t),n,o=new z(4,{type:"x"}),m=o.constructor,v=ye.spy(m,"getMessage");n=await ae(ee`
          <${s}
            .submitted=${!0}
            .validators=${[o]}
            .modelValue=${"cat"}
          >${i}</${s}>
        `),await n.updateComplete,await n.feedbackComplete,M(v.args[0][0]).to.eql({config:{type:"x"},params:4,modelValue:"cat",formControl:n,fieldName:"",type:"x",name:"MinLength",outcome:!0});let U=ye.spy(),R=new z(4,{getMessage:U});n=await ae(ee`
          <${s}
            .submitted=${!0}
            .validators=${[R]}
            .modelValue=${"cat"}
          >${i}</${s}>
        `),await n.updateComplete,await n.feedbackComplete,M(U.args[0][0]).to.eql({config:{getMessage:U},params:4,modelValue:"cat",formControl:n,fieldName:"",type:"error",name:"MinLength",outcome:!0})}),it('".getMessage()" gets .fieldName defined on instance',async()=>{let e=new z(4),t=e.constructor,s=ye.spy(t,"getMessage"),n=await ae(ee`
          <${f}
            .submitted=${!0}
            .validators=${[e]}
            .modelValue=${"cat"}
            .fieldName=${new Promise(o=>o("myField"))}
          >${i}</${f}>
        `);await n.updateComplete,await n.feedbackComplete,M(s.args[0][0]).to.eql({config:{},params:4,modelValue:"cat",formControl:n,fieldName:"myField",type:"error",name:"MinLength",outcome:!0})}),it('".getMessage()" gets .fieldName defined on Validator config',async()=>{let e=new z(4,{fieldName:new Promise(m=>m("myFieldViaCfg"))}),t=e.constructor,s=ye.spy(t,"getMessage"),n=await ae(ee`
          <${f}
            .submitted=${!0}
            .validators=${[e]}
            .modelValue=${"cat"}
            .fieldName=${new Promise(m=>m("myField"))}
          >${i}</${f}>
        `);await n.updateComplete,await n.feedbackComplete;let o=s.args[0][0];delete o?.config?.fieldName,M(o).to.eql({config:{},params:4,modelValue:"cat",formControl:n,fieldName:"myFieldViaCfg",type:"error",name:"MinLength",outcome:!0})}),it('".getMessage()" gets .outcome, which can be "true" or an enum',async()=>{class e extends oe{static validatorName="EnumOutCome";execute(){return"a-string-instead-of-bool"}static async getMessage({outcome:v}){return{"a-string-instead-of-bool":"Msg based on enum output"}[v]}}let t=new e,s=ye.spy(t.constructor,"getMessage"),n=await ae(ee`
          <${f}
            .submitted=${!0}
            .validators=${[t]}
            .modelValue=${"cat"}
          >${i}</${f}>
        `);await n.updateComplete,await n.feedbackComplete;let o=s.args[0][0];M(o.outcome).to.equal("a-string-instead-of-bool")})}),it("handles _updateFeedbackComponent with sync and async combinations",async()=>{let e=await ae(ee`
        <${f}
          .submitted=${!0}
          .validators=${[new z(3)]}
          .modelValue=${"1"}
        >${i}</${f}>
      `),{_feedbackNode:t}=N(e);e.modelValue="12345",await e.updateComplete,await e.feedbackComplete,M(t.feedbackData).to.deep.equal([])})})}export{xt as a,_t as b,Nt as c,Tt as d,Bt as e,Lt as f,jt as g,Ht as h,Wt as i,Xt as j};
