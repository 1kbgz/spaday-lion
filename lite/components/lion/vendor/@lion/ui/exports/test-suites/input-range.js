import{a as l}from"../../../../chunks/chunk-J2VZFOXO.js";import{a as c}from"../../../../chunks/chunk-IQP4ULSK.js";import{a as d}from"../../../../chunks/chunk-YU4IEJNK.js";import{b as r}from"../../../../chunks/chunk-AU2CKKHT.js";import"../../../../chunks/chunk-NLJYC6X4.js";import"../../../../chunks/chunk-PFY2UBZS.js";import"../../../../chunks/chunk-HNG43TKY.js";import"../../../../chunks/chunk-X5F65XKF.js";import"../../../../chunks/chunk-XZBM657I.js";import"../../../../chunks/chunk-5G3K6R3U.js";import"../../../../chunks/chunk-47RFO7VT.js";import"../../../../chunks/chunk-RA3L3DEB.js";import"../../../../chunks/chunk-JK7PRD3U.js";import"../../../../chunks/chunk-G7OXZUGX.js";import"../../../../chunks/chunk-MUI3SEJC.js";import"../../../../chunks/chunk-D2G323VL.js";import{unsafeStatic as x,expect as a,fixture as $,nextFrame as u}from"@open-wc/testing";var i=$;function b({classes:{host:p=d}={},tagString:w,configureMinMaxLabels:s}={}){let n=c(p,w),t=x(n),m=r(e=>{e&&s&&s(e)});describe("<lion-input-range>",()=>{it("has a type = range",async()=>{let e=await i(`<${n}></${n}>`);a(e._inputNode.type).to.equal("range")}),it("displays the modelValue and unit",async()=>{let e=await i(l`
        <${t} .modelValue=${75} unit="${"%"}"></${t}>
      `);a(e.shadowRoot.querySelector(".input-range__value").innerText).to.equal("75"),a(e.shadowRoot.querySelector(".input-range__unit").innerText).to.equal("%")}),it("displays 2 tick labels (min and max values)",async()=>{let e=await i(l`<${t} ${m} min="100" max="200"></${t}>`);a(e.shadowRoot?.querySelectorAll(".input-range__limits span").length).to.equal(2),a(e.shadowRoot.querySelectorAll(".input-range__limits > div")[0].textContent?.trim()).to.equal(`Minimum ${e.min.toString()}`),a(e.shadowRoot.querySelectorAll(".input-range__limits > div")[1].textContent?.trim()).to.equal(`Maximum ${e.max.toString()}`)}),it("update min and max attributes when min and max property change",async()=>{let e=await i(`<${n} min="100" max="200"></${n}>`);e.min=120,e.max=220,await u(),a(e._inputNode.min).to.equal(e.min.toString()),a(e._inputNode.max).to.equal(e.max.toString())}),it("can hide the tick labels",async()=>{let e=await i(`<${n} min="100" max="200" no-min-max-labels></${n}>`);a(e.shadowRoot?.querySelectorAll(".input-group__input")[0]).dom.to.equal(`
        <div class="input-group__input">
          <slot name="input"></slot>
        </div>
      `)}),it("parser method should return a value parsed into a number format",async()=>{let e=await i(l`
        <${t} min="100" max="200" .modelValue=${150}></${t}>
      `);a(e.modelValue).to.equal(150),e._inputNode.value="130",e._inputNode.dispatchEvent(new Event("input")),a(e.modelValue).to.equal(130)}),it("is accessible",async()=>{let e=await i(`<${n} label="range"></${n}>`);await a(e).to.be.accessible()}),it("is accessible when disabled",async()=>{let e=await i(`<${n} label="range" disabled></${n}>`);await a(e).to.be.accessible()}),describe("Custom min/max labels",()=>{it("displays custom minLabel in the limits when provided",async()=>{let o=(await i(l`
          <${t} ${m} min="0" max="100" min-label="Low" .modelValue=${50}></${t}>
        `)).shadowRoot.querySelectorAll(".input-range__limits > div")[0];a(o.textContent?.trim()).to.equal("Minimum Low")}),it("displays custom maxLabel in the limits when provided",async()=>{let o=(await i(l`
          <${t} ${m} min="0" max="100" max-label="High" .modelValue=${50}></${t}>
        `)).shadowRoot.querySelectorAll(".input-range__limits > div")[1];a(o.textContent?.trim()).to.equal("Maximum High")}),it("displays custom minLabel as value display when value equals min",async()=>{let o=(await i(l`
          <${t} min="0" max="100" min-label="Low" .modelValue=${0}></${t}>
        `)).shadowRoot.querySelector(".input-range__value");a(o.innerText).to.equal("Low")}),it("displays custom maxLabel as value display when value equals max",async()=>{let o=(await i(l`
          <${t} min="0" max="100" max-label="High" .modelValue=${100}></${t}>
        `)).shadowRoot.querySelector(".input-range__value");a(o.innerText).to.equal("High")}),it("displays formatted number when value is between min and max",async()=>{let o=(await i(l`
          <${t}
            min="0"
            max="100"
            min-label="Low"
            max-label="High"
            .modelValue=${50}
          ></${t}>
        `)).shadowRoot.querySelector(".input-range__value");a(o.innerText).to.equal("50")}),it("maintains numeric modelValue even when displaying custom label",async()=>{let e=await i(l`
          <${t} min="0" max="100" min-label="Low" .modelValue=${0}></${t}>
        `),o=e.shadowRoot.querySelector(".input-range__value");a(o.innerText).to.equal("Low"),a(e.modelValue).to.equal(0),a(typeof e.modelValue).to.equal("number")}),it("sets aria-valuetext to minLabel when modelValue equals min",async()=>{let e=await i(l`
          <${t} min="0" max="100" min-label="Low" .modelValue=${50}></${t}>
        `);e.modelValue=0,await u(),a(e._inputNode.getAttribute("aria-valuetext")).to.equal("Low")}),it("sets aria-valuetext to maxLabel when modelValue equals max",async()=>{let e=await i(l`
          <${t} min="0" max="100" max-label="High" .modelValue=${50}></${t}>
        `);e.modelValue=100,await u(),a(e._inputNode.getAttribute("aria-valuetext")).to.equal("High")}),it("removes aria-valuetext when modelValue is between min and max",async()=>{let e=await i(l`
          <${t}
            min="0"
            max="100"
            min-label="Low"
            max-label="High"
            .modelValue=${0}
          ></${t}>
        `);await u(),a(e._inputNode.getAttribute("aria-valuetext")).to.equal("Low"),e.modelValue=50,await u(),a(e._inputNode.hasAttribute("aria-valuetext")).to.equal(!1)})})})}export{b as runInputRangeSuite};
