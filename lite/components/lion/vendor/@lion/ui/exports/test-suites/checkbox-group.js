import{a as A}from"../../../../chunks/chunk-YWSVDPVV.js";import{a as k}from"../../../../chunks/chunk-IQP4ULSK.js";import{a as x,b as m,c as p}from"../../../../chunks/chunk-27KRYXS4.js";import"../../../../chunks/chunk-NLJYC6X4.js";import"../../../../chunks/chunk-PFY2UBZS.js";import"../../../../chunks/chunk-HNG43TKY.js";import"../../../../chunks/chunk-X5F65XKF.js";import"../../../../chunks/chunk-XZBM657I.js";import"../../../../chunks/chunk-5G3K6R3U.js";import"../../../../chunks/chunk-47RFO7VT.js";import"../../../../chunks/chunk-RA3L3DEB.js";import"../../../../chunks/chunk-JK7PRD3U.js";import"../../../../chunks/chunk-G7OXZUGX.js";import"../../../../chunks/chunk-MUI3SEJC.js";import"../../../../chunks/chunk-D2G323VL.js";import{expect as t,fixture as s,html as h,unsafeStatic as u}from"@open-wc/testing";function b(n){return{...A(n),_subCheckboxes:n._subCheckboxes}}function F({classes:{host:n=p,"checkbox-group":$=x,checkbox:C=m}={},tagString:w,groupTagString:f,childTagString:g}={}){let l=k(n,w),y=k($,f),d=k(C,g),e={host:u(l),"checkbox-group":u(y),checkbox:u(d)};describe("CheckboxIndeterminate",async()=>{it("should have type = checkbox",async()=>{let a=await s(h`
        <${e.host}
          name="checkbox"
          .choiceValue="${"male"}"
        ></${e.host}>
      `);t(a.getAttribute("type")).to.equal("checkbox")}),it("should not be indeterminate by default if all children are unchecked",async()=>{let c=(await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <${e.host} label="Favorite scientists">
            <${e.checkbox} label="Archimedes"></${e.checkbox}>
            <${e.checkbox} label="Francis Bacon"></${e.checkbox}>
            <${e.checkbox} label="Marie Curie"></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `)).querySelector(`${l}`);t(c?.hasAttribute("indeterminate")).to.be.false}),it("should be indeterminate if one child is checked",async()=>{let c=(await s(h`
      <${e["checkbox-group"]} name="scientists[]">
        <${e.host} label="Favorite scientists">
          <${e.checkbox} label="Archimedes"></${e.checkbox}>
          <${e.checkbox} label="Francis Bacon" checked></${e.checkbox}>
          <${e.checkbox} label="Marie Curie"></${e.checkbox}>
        </${e.host}>
      </${e["checkbox-group"]}>
    `)).querySelector(`${l}`);t(c?.hasAttribute("indeterminate")).to.be.true}),it("should be checked if all children are checked",async()=>{let c=(await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <${e.host} label="Favorite scientists">
            <${e.checkbox} label="Archimedes" checked></${e.checkbox}>
            <${e.checkbox} label="Francis Bacon" checked></${e.checkbox}>
            <${e.checkbox} label="Marie Curie" checked></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `)).querySelector(`${l}`);t(c?.hasAttribute("indeterminate")).to.be.false,t(c?.checked).to.be.true}),it("should become indeterminate if one child is checked",async()=>{let a=await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <${e.host} label="Favorite scientists">
            <${e.checkbox} label="Archimedes"></${e.checkbox}>
            <${e.checkbox} label="Francis Bacon"></${e.checkbox}>
            <${e.checkbox} label="Marie Curie"></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `),c=a.querySelector(`${l}`),{_subCheckboxes:o}=b(c);o[0].checked=!0,await a.updateComplete,t(c?.hasAttribute("indeterminate")).to.be.true}),it("should become checked if all children are checked",async()=>{let a=await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <${e.host} label="Favorite scientists">
            <${e.checkbox} label="Archimedes"></${e.checkbox}>
            <${e.checkbox} label="Francis Bacon"></${e.checkbox}>
            <${e.checkbox} label="Marie Curie"></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `),c=a.querySelector(`${l}`),{_subCheckboxes:o}=b(c);o[0].checked=!0,o[1].checked=!0,o[2].checked=!0,await a.updateComplete,t(c?.hasAttribute("indeterminate")).to.be.false,t(c?.checked).to.be.true}),it("should become indeterminate if all children except disabled ones are checked",async()=>{let a=await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <${e.host} label="Favorite scientists">
            <${e.checkbox} label="Archimedes"></${e.checkbox}>
            <${e.checkbox} label="Francis Bacon" disabled></${e.checkbox}>
            <${e.checkbox} label="Marie Curie"></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `),c=a.querySelector(`${l}`),{_subCheckboxes:o}=b(c);o[0].checked=!0,o[2].checked=!0,await a.updateComplete,t(c?.hasAttribute("indeterminate")).to.be.true,t(c?.checked).to.be.true}),it("should be checked when all children are prechecked",async()=>{let c=(await s(h`
      <${e["checkbox-group"]} name="scientists[]">
        <${e.host} label="Favorite scientists">
          <${e.checkbox} checked label="Archimedes"></${e.checkbox}>
          <${e.checkbox} checked label="Francis Bacon"></${e.checkbox}>
          <${e.checkbox} checked label="Marie Curie"></${e.checkbox}>
        </${e.host}>
      </${e["checkbox-group"]}>
    `)).querySelector(`${l}`);t(c?.hasAttribute("checked")).to.be.true}),it("should be checked when it has one prechecked child",async()=>{let c=(await s(h`
      <${e["checkbox-group"]} name="scientists[]">
        <${e.host} label="Favorite scientists">
          <${e.checkbox} checked label="Archimedes"></${e.checkbox}>
        </${e.host}>
      </${e["checkbox-group"]}>
    `)).querySelector(`${l}`);t(c?.hasAttribute("checked")).to.be.true}),it("should be unchecked when it has an disabled checked child and an unchecked child",async()=>{let c=(await s(h`
      <${e["checkbox-group"]} name="scientists[]">
        <${e.host} label="Favorite scientists">
          <${e.checkbox} disabled checked label="Archimedes"></${e.checkbox}>
          <${e.checkbox} label="Francis Bacon"></${e.checkbox}>
        </${e.host}>
      </${e["checkbox-group"]}>
    `)).querySelector(`${l}`);t(c?.hasAttribute("checked")).to.be.false}),it("should be indeterminated when some of the children are prechecked",async()=>{let c=(await s(h`
      <${e["checkbox-group"]} name="scientists[]">
        <${e.host} label="Favorite scientists">
          <${e.checkbox} checked label="Archimedes"></${e.checkbox}>
          <${e.checkbox} checked label="Francis Bacon"></${e.checkbox}>
          <${e.checkbox} label="Marie Curie"></${e.checkbox}>
        </${e.host}>
      </${e["checkbox-group"]}>
    `)).querySelector(`${l}`);t(c.hasAttribute("indeterminate")).to.be.true}),it("should sync all children when parent is checked (from indeterminate to checked)",async()=>{let c=(await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <${e.host} label="Favorite scientists">
            <${e.checkbox} label="Archimedes"></${e.checkbox}>
            <${e.checkbox} label="Francis Bacon" checked></${e.checkbox}>
            <${e.checkbox} label="Marie Curie"></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `)).querySelector(`${l}`),{_subCheckboxes:o,_inputNode:i}=b(c);i.click(),await c.updateComplete,t(c.hasAttribute("indeterminate")).to.be.false,t(o[0].hasAttribute("checked")).to.be.true,t(o[1].hasAttribute("checked")).to.be.true,t(o[2].hasAttribute("checked")).to.be.true}),it("should not sync any disabled children when parent is checked (from indeterminate to checked)",async()=>{let c=(await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <${e.host} label="Favorite scientists">
            <${e.checkbox} label="Archimedes"></${e.checkbox}>
            <${e.checkbox} label="Francis Bacon" disabled></${e.checkbox}>
            <${e.checkbox} label="Marie Curie"></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `)).querySelector(`${l}`),{_subCheckboxes:o,_inputNode:i}=b(c);i.click(),await c.updateComplete,t(c.hasAttribute("indeterminate")).to.be.true,t(o[0].hasAttribute("checked")).to.be.true,t(o[1].hasAttribute("checked")).to.be.false,t(o[2].hasAttribute("checked")).to.be.true}),it("should remain unchecked when parent is clicked and all children are disabled",async()=>{let c=(await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <${e.host} label="Favorite scientists">
            <${e.checkbox} label="Archimedes" disabled></${e.checkbox}>
            <${e.checkbox} label="Francis Bacon" disabled></${e.checkbox}>
            <${e.checkbox} label="Marie Curie" disabled></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `)).querySelector(`${l}`),{_subCheckboxes:o,_inputNode:i}=b(c);i.click(),await c.updateComplete,t(c.hasAttribute("indeterminate")).to.be.false,t(c.hasAttribute("checked")).to.be.false,t(o[0].hasAttribute("checked")).to.be.false,t(o[1].hasAttribute("checked")).to.be.false,t(o[2].hasAttribute("checked")).to.be.false}),it("should remain checked when parent is clicked and all children are disabled and checked",async()=>{let c=(await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <${e.host} label="Favorite scientists">
            <${e.checkbox} label="Archimedes" disabled checked></${e.checkbox}>
            <${e.checkbox} label="Francis Bacon" disabled checked></${e.checkbox}>
            <${e.checkbox} label="Marie Curie" disabled checked></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `)).querySelector(`${l}`),{_subCheckboxes:o,_inputNode:i}=b(c);i.click(),await c.updateComplete,t(c.hasAttribute("indeterminate")).to.be.false,t(c.hasAttribute("checked")).to.be.true,t(o[0].hasAttribute("checked")).to.be.true,t(o[1].hasAttribute("checked")).to.be.true,t(o[2].hasAttribute("checked")).to.be.true}),it("should sync all children when parent is checked (from unchecked to checked)",async()=>{let c=(await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <${e.host} label="Favorite scientists">
            <${e.checkbox} label="Archimedes"></${e.checkbox}>
            <${e.checkbox} label="Francis Bacon"></${e.checkbox}>
            <${e.checkbox} label="Marie Curie"></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `)).querySelector(`${l}`),{_subCheckboxes:o,_inputNode:i}=b(c);i.click(),await c.updateComplete,t(c.hasAttribute("indeterminate")).to.be.false,t(o[0].hasAttribute("checked")).to.be.true,t(o[1].hasAttribute("checked")).to.be.true,t(o[2].hasAttribute("checked")).to.be.true}),it("should sync all children when parent is checked (from checked to unchecked)",async()=>{let c=(await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <${e.host} label="Favorite scientists">
            <${e.checkbox} label="Archimedes" checked></${e.checkbox}>
            <${e.checkbox} label="Francis Bacon" checked></${e.checkbox}>
            <${e.checkbox} label="Marie Curie" checked></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `)).querySelector(`${l}`),{_subCheckboxes:o,_inputNode:i}=b(c);i.click(),await c.updateComplete,t(c?.hasAttribute("indeterminate")).to.be.false,t(o[0].hasAttribute("checked")).to.be.false,t(o[1].hasAttribute("checked")).to.be.false,t(o[2].hasAttribute("checked")).to.be.false}),it("should sync all prechecked children when parent is indeterminate and some of the children are disabled (from checked to unchecked)",async()=>{let c=(await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <${e.host} label="Favorite scientists">
            <${e.checkbox} checked label="Archimedes"></${e.checkbox}>
            <${e.checkbox} disabled label="Francis Bacon"></${e.checkbox}>
            <${e.checkbox} checked label="Marie Curie"></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `)).querySelector(`${l}`),{_subCheckboxes:o,_inputNode:i}=b(c);i.click(),await c.updateComplete,t(c?.hasAttribute("indeterminate")).to.be.false,t(i?.hasAttribute("indeterminate")).to.be.false,t(o[0].hasAttribute("checked")).to.be.false,t(o[1].hasAttribute("checked")).to.be.false,t(o[2].hasAttribute("checked")).to.be.false}),it("should stay as indeterminated after it is clicked, when it is interminated already and some children are disabled",async()=>{let c=(await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <${e.host} label="Favorite scientists">
            <${e.checkbox} checked label="Archimedes"></${e.checkbox}>
            <${e.checkbox} disabled label="Francis Bacon"></${e.checkbox}>
            <${e.checkbox} label="Marie Curie"></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `)).querySelector(`${l}`),{_subCheckboxes:o,_inputNode:i}=b(c);i.click(),await c.updateComplete,t(c.hasAttribute("indeterminate")).to.be.true,t(i.indeterminate).to.be.true,t(o[0].hasAttribute("checked")).to.be.true,t(o[2].hasAttribute("checked")).to.be.true}),it("should work as expected with siblings checkbox-indeterminate",async()=>{let a=await s(h`
        <${e["checkbox-group"]} name="scientists[]" label="Favorite scientists">
          <${e.host}
            label="Old Greek scientists"
            id="first-checkbox-indeterminate"
          >
            <${e.checkbox}
              slot="checkbox"
              label="Archimedes"
              .choiceValue=${"Archimedes"}
            ></${e.checkbox}>
            <${e.checkbox} label="Plato" .choiceValue=${"Plato"}></${e.checkbox}>
            <${e.checkbox}
              slot="checkbox"
              label="Pythagoras"
              .choiceValue=${"Pythagoras"}
            ></${e.checkbox}>
          </${e.host}>
          <${e.host}
            label="17th Century scientists"
            id="second-checkbox-indeterminate"
          >
            <${e.checkbox}
              slot="checkbox"
              label="Isaac Newton"
              .choiceValue=${"Isaac Newton"}
            ></${e.checkbox}>
            <${e.checkbox}
              slot="checkbox"
              label="Galileo Galilei"
              .choiceValue=${"Galileo Galilei"}
            ></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `),c=a.querySelector("#first-checkbox-indeterminate"),o=a.querySelector("#second-checkbox-indeterminate"),i=b(c),r=b(o);i._inputNode.click(),await c.updateComplete,await o.updateComplete,t(c.hasAttribute("indeterminate")).to.be.false,t(i._subCheckboxes[0].hasAttribute("checked")).to.be.true,t(i._subCheckboxes[1].hasAttribute("checked")).to.be.true,t(i._subCheckboxes[2].hasAttribute("checked")).to.be.true,t(r._subCheckboxes[0].hasAttribute("checked")).to.be.false,t(r._subCheckboxes[1].hasAttribute("checked")).to.be.false}),it("should work as expected when new checkbox was added",async()=>{let c=(await s(h`
      <${e["checkbox-group"]} name="scientists[]">
        <${e.host} label="Favorite scientists">
          <${e.checkbox} checked label="Archimedes"></${e.checkbox}>
          <${e.checkbox} checked label="Francis Bacon" checked></${e.checkbox}>
          <${e.checkbox} checked label="Marie Curie"></${e.checkbox}>
        </${e.host}>
      </${e["checkbox-group"]}>
    `)).querySelector(`${l}`);t(c.hasAttribute("indeterminate")).to.be.false;let o=document.createElement(d);c.appendChild(o),await c.updateComplete,t(c.hasAttribute("indeterminate")).to.be.true}),it("should work as expected when an existing checkbox was removed",async()=>{let c=(await s(h`
      <${e["checkbox-group"]} name="scientists[]">
        <${e.host} label="Favorite scientists">
          <${e.checkbox} checked label="Archimedes"></${e.checkbox}>
          <${e.checkbox} checked label="Francis Bacon" checked></${e.checkbox}>
          <${e.checkbox} label="Marie Curie"></${e.checkbox}>
        </${e.host}>
      </${e["checkbox-group"]}>
    `)).querySelector(`${l}`);t(c.hasAttribute("indeterminate")).to.be.true,t(c.checked).to.be.false,c.removeChild(c.lastChild),await c.updateComplete,t(c?.hasAttribute("indeterminate")).to.be.true}),it("should work as expected with nested indeterminate checkboxes",async()=>{let a=await s(h`
        <${e["checkbox-group"]} name="scientists[]" label="Favorite scientists">
          <${e.host} label="Scientists" id="parent-checkbox-indeterminate">
            <${e.checkbox}
              slot="checkbox"
              label="Isaac Newton"
              .choiceValue=${"Isaac Newton"}
            ></${e.checkbox}>
            <${e.checkbox}
              slot="checkbox"
              label="Galileo Galilei"
              .choiceValue=${"Galileo Galilei"}
            ></${e.checkbox}>
            <${e.host}
              slot="checkbox"
              label="Old Greek scientists"
              id="nested-checkbox-indeterminate"
            >
              <${e.checkbox}
                slot="checkbox"
                label="Archimedes"
                .choiceValue=${"Archimedes"}
              ></${e.checkbox}>
              <${e.checkbox} label="Plato" .choiceValue=${"Plato"}></${e.checkbox}>
              <${e.checkbox}
                slot="checkbox"
                label="Pythagoras"
                .choiceValue=${"Pythagoras"}
              ></${e.checkbox}>
            </${e.host}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `),c=a.querySelector("#nested-checkbox-indeterminate"),o=a.querySelector("#parent-checkbox-indeterminate"),i=b(c),r=b(o);c&&i._subCheckboxes[0]._inputNode.click(),await a.updateComplete,t(c?.hasAttribute("indeterminate")).to.be.true,t(o?.hasAttribute("indeterminate")).to.be.true,c&&i._subCheckboxes[1]._inputNode.click(),c&&i._subCheckboxes[2]._inputNode.click(),await a.updateComplete,t(c?.hasAttribute("checked")).to.be.true,t(c?.hasAttribute("indeterminate")).to.be.false,t(o?.hasAttribute("checked")).to.be.false,t(o?.hasAttribute("indeterminate")).to.be.true,o&&r._subCheckboxes[0]._inputNode.click(),o&&r._subCheckboxes[1]._inputNode.click(),await a.updateComplete,t(c?.hasAttribute("checked")).to.be.true,t(c?.hasAttribute("indeterminate")).to.be.false,t(o?.hasAttribute("checked")).to.be.true,t(o?.hasAttribute("indeterminate")).to.be.false}),it("should work as expected if extra html",async()=>{let a=await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <div>
            Let's have some fun
            <div>Hello I'm a div</div>
            <${e.host} label="Favorite scientists">
              <div>useless div</div>
              <${e.checkbox} label="Archimedes"></${e.checkbox}>
              <${e.checkbox} label="Francis Bacon"></${e.checkbox}>
              <div>absolutely useless</div>
              <${e.checkbox} label="Marie Curie"></${e.checkbox}>
            </${e.host}>
          </div>
          <div>Too much fun, stop it !</div>
        </${e["checkbox-group"]}>
      `),c=a.querySelector(`${l}`),{_subCheckboxes:o}=b(c);o[0].checked=!0,o[1].checked=!0,o[2].checked=!0,await a.updateComplete,t(c?.hasAttribute("indeterminate")).to.be.false,t(c?.checked).to.be.true}),describe("mixed-state",()=>{it("can have a mixed-state (using mixed-state attribute), none -> indeterminate -> all, cycling through",async()=>{let c=(await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <${e.host} mixed-state label="Favorite scientists">
            <${e.checkbox} label="Archimedes" checked></${e.checkbox}>
            <${e.checkbox} label="Francis Bacon"></${e.checkbox}>
            <${e.checkbox} label="Marie Curie"></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `)).querySelector(`${l}`);t(c.mixedState).to.be.true,t(c.checked).to.be.false,t(c.indeterminate).to.be.true,c._inputNode.click(),await c.updateComplete,t(c.checked).to.be.true,t(c.indeterminate).to.be.false,c._inputNode.click(),await c.updateComplete,t(c.checked).to.be.false,t(c.indeterminate).to.be.false,c._inputNode.click(),await c.updateComplete,t(c.checked).to.be.false,t(c.indeterminate).to.be.true}),it("should reset to old child checkbox states when reaching indeterminate state",async()=>{let a=await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <${e.host} mixed-state label="Favorite scientists">
            <${e.checkbox} label="Archimedes" checked></${e.checkbox}>
            <${e.checkbox} label="Francis Bacon"></${e.checkbox}>
            <${e.checkbox} label="Marie Curie"></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `),c=a.querySelector(`${l}`),o=Array.from(a.querySelectorAll(`${d}`));t(o.map(i=>i.checked)).to.eql([!0,!1,!1]),c._inputNode.click(),await c.updateComplete,t(o.map(i=>i.checked)).to.eql([!0,!0,!0]),c._inputNode.click(),await c.updateComplete,t(o.map(i=>i.checked)).to.eql([!1,!1,!1]),c._inputNode.click(),await c.updateComplete,t(o.map(i=>i.checked)).to.eql([!0,!1,!1])}),it("should no longer reach indeterminate state if the child boxes are all checked or all unchecked during indeterminate state",async()=>{let a=await s(h`
        <${e["checkbox-group"]} name="scientists[]">
          <${e.host} mixed-state label="Favorite scientists">
            <${e.checkbox} label="Archimedes" checked></${e.checkbox}>
            <${e.checkbox} label="Francis Bacon"></${e.checkbox}>
            <${e.checkbox} label="Marie Curie"></${e.checkbox}>
          </${e.host}>
        </${e["checkbox-group"]}>
      `),c=a.querySelector(`${l}`),o=Array.from(a.querySelectorAll(`${d}`));o[0]._inputNode.click(),await c.updateComplete,c._inputNode.click(),await c.updateComplete,t(c.checked).to.be.true,t(c.indeterminate).to.be.false,c._inputNode.click(),await c.updateComplete,t(c.checked).to.be.false,t(c.indeterminate).to.be.false,c._inputNode.click(),await c.updateComplete,t(c.checked).to.be.true,t(c.indeterminate).to.be.false,c._inputNode.click(),await c.updateComplete;for(let i of o)i._inputNode.click(),await i.updateComplete,await c.updateComplete;t(c.checked).to.be.true,t(c.indeterminate).to.be.false,c._inputNode.click(),await c.updateComplete,t(c.checked).to.be.false,t(c.indeterminate).to.be.false,c._inputNode.click(),await c.updateComplete,t(c.checked).to.be.true,t(c.indeterminate).to.be.false})}),describe("accessibility",()=>{it("is accessible",async()=>{let a=await s(h`
            <${e["checkbox-group"]} name="scientists[]">
              <${e.host} label="Favorite scientists">
                <${e.checkbox} label="Archimedes" checked></${e.checkbox}>
                <${e.checkbox} label="Francis Bacon"></${e.checkbox}>
                <${e.checkbox} label="Marie Curie"></${e.checkbox}>
              </${e.host}>
            </${e["checkbox-group"]}>
          `);await t(a).to.be.accessible()}),it('has role="list" and its children role="listitem"',async()=>{let c=(await s(h`
          <${e["checkbox-group"]} name="scientists[]">
            <${e.host} label="Favorite scientists">
              <${e.checkbox} label="Archimedes" checked></${e.checkbox}>
              <${e.checkbox} label="Francis Bacon"></${e.checkbox}>
              <${e.checkbox} label="Marie Curie"></${e.checkbox}>
            </${e.host}>
          </${e["checkbox-group"]}>
        `)).querySelector(`${l}`);t(c.shadowRoot?.querySelector(".choice-field__nested-checkboxes")?.getAttribute("role")).to.equal("list"),t(c.children[0].getAttribute("role")).to.equal("listitem")})})})}export{F as runCheckboxIndeterminateSuite};
