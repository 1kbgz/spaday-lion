import{a as $}from"../../../../chunks/chunk-7TA4GPZ3.js";import{a as p}from"../../../../chunks/chunk-QTL4D3KQ.js";import"../../../../chunks/chunk-YWSVDPVV.js";import{a as o}from"../../../../chunks/chunk-J2VZFOXO.js";import{a as w}from"../../../../chunks/chunk-IQP4ULSK.js";import{a as m}from"../../../../chunks/chunk-5NG63MTX.js";import"../../../../chunks/chunk-NLJYC6X4.js";import{D as d,E as u}from"../../../../chunks/chunk-PFY2UBZS.js";import"../../../../chunks/chunk-HNG43TKY.js";import{b as c}from"../../../../chunks/chunk-X5F65XKF.js";import"../../../../chunks/chunk-XZBM657I.js";import"../../../../chunks/chunk-5G3K6R3U.js";import"../../../../chunks/chunk-47RFO7VT.js";import"../../../../chunks/chunk-RA3L3DEB.js";import"../../../../chunks/chunk-JK7PRD3U.js";import"../../../../chunks/chunk-G7OXZUGX.js";import"../../../../chunks/chunk-MUI3SEJC.js";import"../../../../chunks/chunk-D2G323VL.js";import{unsafeStatic as h,expect as a,fixture as D}from"@open-wc/testing";var l=D;function V({classes:{host:f=m}={},tagString:b}={}){let y=w(f,b),t=h(y);describe("<lion-input-date>",()=>{let n=c();beforeEach(()=>{p()}),it("returns undefined when value is empty string",async()=>{let e=await l(o`<${t}></${t}>`);a(e.parser("")).to.equal(void 0)}),it('has type="text" to activate default keyboard on mobile with all necessary symbols',async()=>{let e=await l(o`<${t}></${t}>`),{_inputNode:i}=$(e);a(i.type).to.equal("text")}),it('has validator "isDate" applied by default',async()=>{let e=await l(o`<${t}></${t}>`);e.modelValue="2005/11/10",a(e.hasFeedbackFor).to.include("error"),a(e.validationStates).to.have.property("error"),a(e.validationStates.error).to.have.property("IsDate"),e.modelValue=new Date("2005/11/10"),a(e.hasFeedbackFor).not.to.include("error"),a(e.validationStates).to.have.property("error"),a(e.validationStates.error).not.to.have.property("IsDate")}),it("does not throw on invalid dates like new Date('20.10.'), which could happen while the user types",async()=>{let e=await l(o`<${t}></${t}>`);a(()=>{e.modelValue=new Date("foo")}).to.not.throw()}),it('gets validated by "MaxDate" correctly',async()=>{let e=await l(o`
        <${t}
          .modelValue=${new Date("2017/06/15")}
          .validators=${[new u(new Date("2017/06/14"))]}
        ></${t}>
      `);a(e.hasFeedbackFor).to.include("error"),a(e.validationStates).to.have.property("error"),a(e.validationStates.error).to.have.property("MaxDate"),e.modelValue=new Date("2017/06/14"),a(e.hasFeedbackFor).not.to.include("error"),a(e.validationStates).to.have.property("error"),a(e.validationStates.error).not.to.have.property("MaxDate")}),describe("locale",()=>{it("uses formatOptions.locale",async()=>{let e=await l(o`
          <${t}
            .formatOptions="${{locale:"en-GB"}}"
            .modelValue=${new Date("2017/06/15")}
          ></${t}>
        `);a(e.formattedValue).to.equal("15/06/2017");let i=await l(o`
          <${t}
            .formatOptions="${{locale:"en-US"}}"
            .modelValue=${new Date("2017/06/15")}
          ></${t}>
        `);a(i.formattedValue).to.equal("06/15/2017")}),it("uses global locale when formatOptions.locale is not defined",async()=>{n.locale="fr-FR";let e=await l(o`
          <${t} .modelValue=${new Date("2017/06/15")}></${t}>
        `);a(e.formattedValue).to.equal("15/06/2017"),n.locale="en-US";let i=await l(o`
          <${t} .modelValue=${new Date("2017/06/15")}></${t}>
        `);a(i.formattedValue).to.equal("06/15/2017")}),it("ignores global locale change if formatOptions.locale is provided",async()=>{let e=await l(o`
          <${t}
            .modelValue=${new Date("2017/06/15")}
            .formatOptions="${{locale:"en-GB"}}"
          ></${t}>
        `);a(e.formattedValue).to.equal("15/06/2017"),n.locale="en-US",await e.updateComplete,a(e.formattedValue).to.equal("15/06/2017")})}),describe("timezones",async()=>{let e=new Date(new Date("2017/06/15").toLocaleString("en-US",{timeZone:"Europe/Amsterdam"})),i=new Date(new Date("2017/06/15").toLocaleString("en-US",{timeZone:"Asia/Manila"})),s=new Date(new Date("2017/06/15").toLocaleString("en-US",{timeZone:"America/New_York"}));it("works with different timezones",async()=>{let r=await l(o`
          <${t} .modelValue=${e}></${t}>
        `);a(r.formattedValue).to.equal("15/06/2017","Europe/Amsterdam"),r.modelValue=i,a(r.formattedValue).to.equal("15/06/2017","Asia/Manila"),r.modelValue=s,a(r.formattedValue).to.equal("14/06/2017","America/New_York")}),it("validators work with different timezones",async()=>{let r=await l(o`
          <${t}
            .modelValue=${new Date("2017/06/15")}
            .validators=${[new d(new Date("2017/06/14"))]}
          ></${t}>
        `);a(r.formattedValue).to.equal("15/06/2017","Europe/Amsterdam"),a(r.hasFeedbackFor).not.to.include("error","Europe/Amsterdam"),r.modelValue=i,a(r.formattedValue).to.equal("15/06/2017","Asia/Manila"),a(r.hasFeedbackFor).not.to.include("error","Asia/Manila"),r.modelValue=s,a(r.formattedValue).to.equal("14/06/2017","America/New_York"),a(r.hasFeedbackFor).not.to.include("error","America/New_York")})}),it("is accessible",async()=>{let e=await l(o`
        <${t}><label slot="label">Label</label></${t}>
      `);await a(e).to.be.accessible()}),it("is accessible when readonly",async()=>{let e=await l(o`
        <${t} readonly .modelValue=${new Date("2017/06/15")}
          ><label slot="label">Label</label></${t}
        >
      `);await a(e).to.be.accessible()}),it("is accessible when disabled",async()=>{let e=await l(o`
        <${t} disabled><label slot="label">Label</label></${t}>
      `);await a(e).to.be.accessible()}),it("serializes to iso format",async()=>{let e=await l(o`
        <${t} .modelValue="${new Date("2000/12/15")}"></${t}>
      `);a(e.serializedValue).to.equal("2000-12-15")})})}export{V as runInputDateSuite};
