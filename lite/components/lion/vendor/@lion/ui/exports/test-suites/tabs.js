import{a as d}from"../../../../chunks/chunk-MM2ULX4C.js";import{a as o}from"../../../../chunks/chunk-J2VZFOXO.js";import{a as h}from"../../../../chunks/chunk-IQP4ULSK.js";import{a as y}from"../../../../chunks/chunk-CJS3AUVF.js";import"../../../../chunks/chunk-KSBJSVXJ.js";import"../../../../chunks/chunk-RA3L3DEB.js";import"../../../../chunks/chunk-JK7PRD3U.js";import"../../../../chunks/chunk-G7OXZUGX.js";import"../../../../chunks/chunk-MUI3SEJC.js";import"../../../../chunks/chunk-D2G323VL.js";import{unsafeStatic as x,expect as a,fixture as l}from"@open-wc/testing";import u from"sinon";function $({classes:{host:w=y}={},tagString:f}={}){let n=x(h(w,f)),i=o`
    <${n}>
      <button slot="tab">tab 1</button>
      <div slot="panel">panel 1</div>
      <button slot="tab">tab 2</button>
      <div slot="panel">panel 2</div>
      <button slot="tab">tab 3</button>
      <div slot="panel">panel 3</div>
      <button slot="tab">tab 4</button>
      <div slot="panel">panel 4</div>
    </${n}>
  `;describe("<lion-tabs>",()=>{describe("Tabs",()=>{it("sets selectedIndex to 0 by default",async()=>{let t=await l(i);a(t.selectedIndex).to.equal(0)}),it("can programmatically set selectedIndex",async()=>{let t=await l(o`
            <${n} .selectedIndex=${1}>
              <div slot="tab">tab 1</div>
              <div slot="panel">panel 1</div>
              <div slot="tab">tab 2</div>
              <div slot="panel">panel 2</div>
            </${n}>
          `);a(t.selectedIndex).to.equal(1);let e=Array.from(t.children).find(s=>s.slot==="tab"&&s.hasAttribute("selected"));a(e.textContent).to.equal("tab 2"),t.selectedIndex=0,e=Array.from(t.children).find(s=>s.slot==="tab"&&s.hasAttribute("selected")),a(e.textContent).to.equal("tab 1")}),it("has [selected] on current selected tab which serves as styling hook",async()=>{let t=await l(i),e=t.querySelectorAll("[slot=tab]");t.selectedIndex=0,a(e[0]).to.have.attribute("selected"),a(e[1]).to.not.have.attribute("selected"),t.selectedIndex=1,a(e[0]).to.not.have.attribute("selected"),a(e[1]).to.have.attribute("selected")}),it('sends event "selected-changed" for every selected state change',async()=>{let t=await l(i),e=u.spy();t.addEventListener("selected-changed",e),t.selectedIndex=1,a(e).to.have.been.calledOnce}),it('does not send event "selected-changed" after selecting currently selected tab',async()=>{let t=await l(i),e=u.spy();t.addEventListener("selected-changed",e),t.selectedIndex=0,a(e).not.to.have.been.called}),it("logs warning if unequal amount of tabs and panels",async()=>{let t=u.stub(console,"warn");await l(o`
          <${n}>
            <button slot="tab">tab</button>
            <div slot="panel">panel 1</div>
            <div slot="panel">panel 2</div>
          </${n}>
        `),a(t).to.be.calledOnceWithExactly("The amount of tabs (1) doesn't match the amount of panels (2)."),t.restore()}),it("only takes direct children into account",async()=>{let t=await l(o`
            <${n}>
              <button slot="tab">tab 1</button>
              <div slot="panel">
                <button slot="tab">nested tab</button>
                <div slot="panel">nested panel</div>
              </div>
              <button slot="tab">tab 2</button>
              <div slot="panel">panel 2</div>
            </${n}>
          `);t.selectedIndex=1;let e=Array.from(t.children).find(s=>s.slot==="tab"&&s.hasAttribute("selected"));a(e.textContent).to.equal("tab 2")}),it("can initially be instantiated without children",async()=>{let t=await l(o` <${n}> </${n}> `);a(t.tabs).to.eql([])})}),describe("Tabs ([slot=tab])",()=>{it("adds role=tab",async()=>{let t=await l(o`
            <${n}>
              <button slot="tab">tab</button>
              <div slot="panel">panel</div>
            </${n}>
          `);a(Array.from(t.children).find(e=>e.slot==="tab")).to.have.attribute("role","tab")})}),describe("Tab Panels (slot=panel)",()=>{it("are visible when corresponding tab is selected ",async()=>{let t=await l(i),e=t.querySelectorAll("[slot=panel]");t.selectedIndex=0,a(e[0]).to.be.visible,a(e[1]).to.be.not.visible,t.selectedIndex=1,a(e[0]).to.be.not.visible,a(e[1]).to.be.visible}),it.skip("have a DOM structure that allows them to be animated ",async()=>{})}),describe("User interaction",()=>{it("selects a tab on click",async()=>{let t=await l(i);t.querySelectorAll("[slot=tab]")[1].dispatchEvent(new Event("click")),a(t.selectedIndex).to.equal(1)}),it("selects next tab on [arrow-right] and [arrow-down]",async()=>{let t=await l(i),e=t.querySelectorAll("[slot=tab]");e[0].dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowRight"})),a(t.selectedIndex).to.equal(1),e[1].dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowDown"})),a(t.selectedIndex).to.equal(2)}),it("selects previous tab on [arrow-left] and [arrow-up]",async()=>{let t=await l(o`
            <${n} .selectedIndex=${1}>
              <button slot="tab">tab 1</button>
              <div slot="panel">panel 1</div>
              <button slot="tab">tab 2</button>
              <div slot="panel">panel 2</div>
              <button slot="tab">tab 3</button>
              <div slot="panel">panel 3</div>
            </${n}>
          `),e=t.querySelectorAll("[slot=tab]");t.selectedIndex=2,e[2].dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowLeft"})),a(t.selectedIndex).to.equal(1),e[1].dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowUp"})),a(t.selectedIndex).to.equal(0)}),it("selects first tab on [home]",async()=>{let t=await l(o`
            <${n} .selectedIndex=${1}>
              <button slot="tab">tab 1</button>
              <div slot="panel">panel 1</div>
              <button slot="tab">tab 2</button>
              <div slot="panel">panel 2</div>
            </${n}>
          `);t.querySelectorAll("[slot=tab]")[1].dispatchEvent(new KeyboardEvent("keyup",{key:"Home"})),a(t.selectedIndex).to.equal(0)}),it("selects last tab on [end]",async()=>{let t=await l(i);t.querySelectorAll("[slot=tab]")[0].dispatchEvent(new KeyboardEvent("keyup",{key:"End"})),a(t.selectedIndex).to.equal(3)}),it("selects first tab on [arrow-right] if on last tab",async()=>{let t=await l(o`
            <${n} .selectedIndex=${2}>
              <button slot="tab">tab 1</button>
              <div slot="panel">panel 1</div>
              <button slot="tab">tab 2</button>
              <div slot="panel">panel 2</div>
              <button slot="tab">tab 3</button>
              <div slot="panel">panel 3</div>
            </${n}>
          `);t.querySelectorAll("[slot=tab]")[2].dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowRight"})),a(t.selectedIndex).to.equal(0)}),it("selects last tab on [arrow-left] if on first tab",async()=>{let t=await l(o`
            <${n}>
              <button slot="tab">tab 1</button>
              <div slot="panel">panel 1</div>
              <button slot="tab">tab 2</button>
              <div slot="panel">panel 2</div>
              <button slot="tab">tab 3</button>
              <div slot="panel">panel 3</div>
            </${n}>
          `);t.querySelectorAll("[slot=tab]")[0].dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowLeft"})),a(t.selectedIndex).to.equal(2)}),it("selects next available not disabled tab if first tab is disabled",async()=>{let t=await l(o`
            <${n}>
              <button slot="tab" disabled>tab 1</button>
              <div slot="panel">panel 1</div>
              <button slot="tab">tab 2</button>
              <div slot="panel">panel 2</div>
              <button slot="tab">tab 3</button>
              <div slot="panel">panel 3</div>
            </${n}>
          `);a(t.selectedIndex).to.equal(1)}),it("selects next available not disabled tab on [arrow-right] and [arrow-down]",async()=>{let t=await l(o`
            <${n}>
              <button slot="tab">tab 1</button>
              <div slot="panel">panel 1</div>
              <button slot="tab" disabled>tab 2</button>
              <div slot="panel">panel 2</div>
              <button slot="tab">tab 3</button>
              <div slot="panel">panel 3</div>
              <button slot="tab" disabled>tab 3</button>
              <div slot="panel">panel 3</div>
            </${n}>
          `);t.querySelectorAll("[slot=tab]")[0].dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowRight"})),a(t.selectedIndex).to.equal(2)}),it("selects next available not disabled tab on [arrow-left] and [arrow-up]",async()=>{let t=await l(o`
            <${n}>
              <button slot="tab">tab 1</button>
              <div slot="panel">panel 1</div>
              <button slot="tab" disabled>tab 2</button>
              <div slot="panel">panel 2</div>
              <button slot="tab">tab 3</button>
              <div slot="panel">panel 3</div>
              <button slot="tab" disabled>tab 3</button>
              <div slot="panel">panel 3</div>
            </${n}>
          `);t.selectedIndex=2,t.querySelectorAll("[slot=tab]")[2].dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowLeft"})),a(t.selectedIndex).to.equal(0)}),it("cycles through tabs even if the last or first tabs are disabled",async()=>{let t=await l(o`
            <${n}>
              <button slot="tab" disabled>tab 0</button>
              <div slot="panel">panel 0</div>
              <button slot="tab">tab 1</button>
              <div slot="panel">panel 1</div>
              <button slot="tab">tab 2</button>
              <div slot="panel">panel 2</div>
              <button slot="tab" disabled>tab 3</button>
              <div slot="panel">panel 3</div>
            </${n}>
          `),e=t.querySelectorAll("[slot=tab]");t.selectedIndex=1,e[1].dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowLeft"})),a(t.selectedIndex).to.equal(2),e[2].dispatchEvent(new KeyboardEvent("keyup",{key:"ArrowRight"})),a(t.selectedIndex).to.equal(1)})}),describe("Content distribution",()=>{it("should work with append children",async()=>{let t=await l(i),e=2,s=t.children.length/2;for(let b=s+1;b<s+e+1;b+=1){let c=document.createElement("button");c.setAttribute("slot","tab"),c.innerText=`tab ${b}`;let r=document.createElement("panel");r.setAttribute("slot","panel"),r.innerText=`panel ${b}`,t.append(c),t.append(r)}t.selectedIndex=t.children.length/2-1,await t.updateComplete;let p=Array.from(t.children).find(b=>b.slot==="tab"&&b.hasAttribute("selected"));a(p&&p.textContent).to.equal("tab 6");let v=Array.from(t.children).find(b=>b.slot==="panel"&&b.hasAttribute("selected"));a(v&&v.textContent).to.equal("panel 6")})}),describe("Initializing without Focus",()=>{it("does not focus a tab when setting selectedIndex property",async()=>{let t=await l(o`
            <${n}>
              <button slot="tab">tab 1</button>
              <div slot="panel">panel 1</div>
              <button slot="tab">tab 2</button>
              <div slot="panel">panel 2</div>
            </${n}>
          `),e=t.querySelector('[slot="tab"]:nth-of-type(2)');t.selectedIndex=1,a(d(e)).to.be.false}),it("does not focus a tab on firstUpdate",async()=>{let t=await l(o`
            <${n}>
              <button slot="tab">tab 1</button>
              <div slot="panel">panel 1</div>
              <button slot="tab">tab 2</button>
              <div slot="panel">panel 2</div>
            </${n}>
          `),e=Array.from(t.children).filter(s=>s.slot==="tab");a(e.some(s=>d(s))).to.be.false}),it("focuses on a tab when setting with _setSelectedIndexWithFocus method",async()=>{let t=await l(o`
            <${n}>
              <button slot="tab">tab 1</button>
              <div slot="panel">panel 1</div>
              <button slot="tab">tab 2</button>
              <div slot="panel">panel 2</div>
            </${n}>
          `),e=t.querySelector('[slot="tab"]:nth-of-type(2)');t._setSelectedIndexWithFocus(1),a(d(e)).to.be.true})}),it("focuses on a tab when the selected tab is changed by user interaction",async()=>{let e=(await l(o`
          <${n}>
            <button slot="tab">tab 1</button>
            <div slot="panel">panel 1</div>
            <button slot="tab">tab 2</button>
            <div slot="panel">panel 2</div>
          </${n}>
        `)).querySelector('[slot="tab"]:nth-of-type(2)');e.dispatchEvent(new MouseEvent("click")),a(d(e)).to.be.true}),describe("Accessibility",()=>{describe("Tabs",()=>{it("makes selected tab focusable (other tabs are unfocusable)",async()=>{let e=(await l(o`
              <${n}>
                <button slot="tab">tab 1</button>
                <div slot="panel">panel 1</div>
                <button slot="tab">tab 2</button>
                <div slot="panel">panel 2</div>
                <button slot="tab">tab 3</button>
                <div slot="panel">panel 3</div>
              </${n}>
            `)).querySelectorAll("[slot=tab]");a(e[0]).to.have.attribute("tabindex","0"),a(e[1]).to.have.attribute("tabindex","-1"),a(e[2]).to.have.attribute("tabindex","-1")}),it("links ids of content items to tab via [aria-controls]",async()=>{let t=await l(o`
              <${n}>
                <button id="t1" slot="tab">tab 1</button>
                <div id="p1" slot="panel">panel 1</div>
                <button id="t2" slot="tab">tab 2</button>
                <div id="p2" slot="panel">panel 2</div>
              </${n}>
            `),e=t.querySelectorAll("[slot=tab]"),s=t.querySelectorAll("[slot=panel]");a(e[0].getAttribute("aria-controls")).to.equal(s[0].id),a(e[1].getAttribute("aria-controls")).to.equal(s[1].id)}),it("adds aria-selected=\u201Ctrue\u201D to selected tab",async()=>{let e=(await l(o`
              <${n}>
                <button id="t1" slot="tab">tab 1</button>
                <div id="p1" slot="panel">panel 1</div>
                <button id="t2" slot="tab">tab 2</button>
                <div id="p2" slot="panel">panel 2</div>
                <button id="t3" slot="tab">tab 3</button>
                <div id="p3" slot="panel">panel 3</div>
              </${n}>
            `)).querySelectorAll("[slot=tab]");a(e[0].getAttribute("aria-selected")).to.equal("true"),a(e[1].getAttribute("aria-selected")).to.equal("false"),a(e[2].getAttribute("aria-selected")).to.equal("false")})}),describe("panels",()=>{it('adds role="tabpanel" to panels',async()=>{let e=(await l(o`
              <${n}>
                <button slot="tab">tab 1</button>
                <div slot="panel">panel 1</div>
                <button slot="tab">tab 2</button>
                <div slot="panel">panel 2</div>
              </${n}>
            `)).querySelectorAll("[slot=panel]");a(e[0]).to.have.attribute("role","tabpanel"),a(e[1]).to.have.attribute("role","tabpanel")}),it("adds aria-labelledby referring to tab ids",async()=>{let t=await l(o`
              <${n}>
                <button slot="tab">tab 1</button>
                <div slot="panel">panel 1</div>
                <button slot="tab">tab 2</button>
                <div slot="panel">panel 2</div>
              </${n}>
            `),e=t.querySelectorAll("[slot=panel]"),s=t.querySelectorAll("[slot=tab]");a(e[0]).to.have.attribute("aria-labelledby",s[0].id),a(e[1]).to.have.attribute("aria-labelledby",s[1].id)}),it("makes panel focusable",async()=>{let e=(await l(o`
              <${n}>
                <button slot="tab">tab 1</button>
                <div slot="panel">panel 1</div>
                <button slot="tab">tab 2</button>
                <div slot="panel">panel 2</div>
              </${n}>
            `)).querySelectorAll("[slot=panel]");a(e[0]).to.have.attribute("tabindex","0")}),it("does not override the tabindex already set on the panel",async()=>{let e=(await l(o`
              <${n}>
                <button slot="tab">tab 1</button>
                <div slot="panel" tabindex="-1">panel 1</div>
                <button slot="tab">tab 2</button>
                <div slot="panel">panel 2</div>
              </${n}>
            `)).querySelectorAll("[slot=panel]");a(e[0]).to.have.attribute("tabindex","-1")})})})})}export{$ as runTabsSuite};
