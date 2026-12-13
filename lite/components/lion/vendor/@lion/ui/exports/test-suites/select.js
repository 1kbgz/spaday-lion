import{a as l}from"../../../../chunks/chunk-J2VZFOXO.js";import{a as r}from"../../../../chunks/chunk-IQP4ULSK.js";import{a as i}from"../../../../chunks/chunk-7G6MZXQD.js";import"../../../../chunks/chunk-PFY2UBZS.js";import"../../../../chunks/chunk-HNG43TKY.js";import"../../../../chunks/chunk-X5F65XKF.js";import"../../../../chunks/chunk-XZBM657I.js";import"../../../../chunks/chunk-5G3K6R3U.js";import"../../../../chunks/chunk-47RFO7VT.js";import"../../../../chunks/chunk-RA3L3DEB.js";import"../../../../chunks/chunk-JK7PRD3U.js";import"../../../../chunks/chunk-G7OXZUGX.js";import"../../../../chunks/chunk-MUI3SEJC.js";import"../../../../chunks/chunk-D2G323VL.js";import{aTimeout as n,expect as t,fixture as a,unsafeStatic as p}from"@open-wc/testing";function m({classes:{host:u=i}={},tagString:s}={}){let o=p(r(u,s));describe("lion-select",()=>{it("can preselect an option",async()=>{let e=await a(l`
        <${o} .modelValue="${"nr2"}">
          <label slot="label"></label>
          <select slot="input">
            <option value="nr1">Item 1</option>
            <option value="nr2">Item 2</option>
          </select>
        </${o}>
      `);t(e.querySelector("select")?.value).to.equal("nr2")}),it("sets the values correctly based on the option value and view value",async()=>{let e=await a(l`
          <${o} label="Foo item" .modelValue="${"nr2"}">
            <select slot="input">
              <option value="nr1">Item 1</option>
              <option value="nr2">Item 2</option>
              <option value="nr3"></option>
            </select>
          </${o}>
        `);t(e.serializedValue).to.equal("nr2"),t(e.formattedValue).to.equal("Item 2"),e.modelValue="nr1",await n,t(e.serializedValue).to.equal("nr1"),t(e.formattedValue).to.equal("Item 1"),e.modelValue="nr3",await n,t(e.serializedValue).to.equal("nr3"),t(e.formattedValue).to.equal("")}),it("updates the formattedValue correctly when the value for the selected option is updated",async()=>{let e=await a(l`
          <${o} label="Foo item" .modelValue="${"nr2"}">
            <select slot="input">
              <option value="nr1">Item 1</option>
              <option value="nr2"></option>
              <option value="nr3"></option>
            </select>
          </${o}>
        `);t(e.serializedValue).to.equal("nr2"),t(e.formattedValue).to.equal("");let c=e.shadowRoot.querySelector("slot[name=input]").assignedElements()[0].querySelectorAll("option");c[1].textContent="Item 2",await n,t(e.formattedValue).to.equal("Item 2")}),it("is accessible",async()=>{let e=await a(l`
        <${o} .modelValue="${"nr2"}">
          <label slot="label">Label</label>
          <select slot="input">
            <option value="nr1">Item 1</option>
            <option value="nr2">Item 2</option>
          </select>
        </${o}>
      `);await t(e).to.be.accessible()})})}export{m as runSelectSuite};
