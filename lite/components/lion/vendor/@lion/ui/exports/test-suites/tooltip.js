import{a as w}from"../../../../chunks/chunk-XWI5XYZB.js";import{a as h}from"../../../../chunks/chunk-CLYEJH2Q.js";import"../../../../chunks/chunk-5BGSFJHN.js";import"../../../../chunks/chunk-PA7BO3RG.js";import{a}from"../../../../chunks/chunk-J2VZFOXO.js";import{a as b}from"../../../../chunks/chunk-IQP4ULSK.js";import{a as p}from"../../../../chunks/chunk-NK4IPO74.js";import"../../../../chunks/chunk-MA6OCSSP.js";import"../../../../chunks/chunk-KSBJSVXJ.js";import"../../../../chunks/chunk-ABPV33IS.js";import"../../../../chunks/chunk-5G3K6R3U.js";import"../../../../chunks/chunk-47RFO7VT.js";import"../../../../chunks/chunk-RA3L3DEB.js";import"../../../../chunks/chunk-JK7PRD3U.js";import"../../../../chunks/chunk-G7OXZUGX.js";import"../../../../chunks/chunk-MUI3SEJC.js";import"../../../../chunks/chunk-D2G323VL.js";import{aTimeout as y,expect as i,fixture as r,unsafeStatic as g}from"@open-wc/testing";import f from"sinon";function C({classes:{host:m=p}={},tagString:k,arrowWidth:v=12,defaultInvokerRelation:d="description"}={}){let u=b(m,k),e=g(u);describe("lion-tooltip",()=>{describe("Integration tests",()=>{h({tagString:u,tag:e,suffix:" for lion-tooltip"})}),w({tagString:u,invokerTagString:"button"}),describe("Basic",()=>{let n;beforeEach(()=>{n=f.useFakeTimers()}),afterEach(()=>{n.restore()}),it("shows content on mouseenter and hide on mouseleave",async()=>{let t=await r(a`
            <${e}>
              <div slot="content">Hey there</div>
              <button slot="invoker">Tooltip button</button>
            </${e}>
          `),o=new Event("mouseenter");t._overlayInvokerNode.dispatchEvent(o),await t.updateComplete,n.tick(300),i(t._overlayCtrl.isShown).to.equal(!0);let s=new Event("mouseleave");t._overlayInvokerNode.dispatchEvent(s),n.tick(300),await t.updateComplete,await t.updateComplete,i(t._overlayCtrl.isShown).to.equal(!1)}),it("shows content on mouseenter and remain shown on focusout",async()=>{let t=await r(a`
            <${e}>
              <div slot="content">Hey there</div>
              <button slot="invoker">Tooltip button</button>
            </${e}>
          `),o=new Event("mouseenter");t._overlayInvokerNode.dispatchEvent(o),n.tick(300),await t.updateComplete,i(t._overlayCtrl.isShown).to.equal(!0);let s=new Event("focusout");t._overlayContentNode.dispatchEvent(s),n.tick(300),await t.updateComplete,i(t._overlayCtrl.isShown).to.equal(!0)}),it("shows content on focusin and hide on focusout",async()=>{let t=await r(a`
            <${e}>
              <div slot="content">Hey there</div>
              <button slot="invoker">Tooltip button</button>
            </${e}>
          `),o=Array.from(t.children).find(c=>c.slot==="invoker"),s=new Event("focusin");o.dispatchEvent(s),n.tick(300),await t.updateComplete,i(t._overlayCtrl.isShown).to.equal(!0);let l=new Event("focusout");o.dispatchEvent(l),n.tick(300),await t.updateComplete,await t.updateComplete,i(t._overlayCtrl.isShown).to.equal(!1)}),it("shows content on focusin and remain shown on mouseleave",async()=>{let t=await r(a`
            <${e}>
              <div slot="content">Hey there</div>
              <button slot="invoker">Tooltip button</button>
            </${e}>
          `),o=Array.from(t.children).find(c=>c.slot==="invoker"),s=new Event("focusin");o.dispatchEvent(s),n.tick(300),await t.updateComplete,i(t._overlayCtrl.isShown).to.equal(!0);let l=new Event("mouseleave");o.dispatchEvent(l),n.tick(300),await t.updateComplete,i(t._overlayCtrl.isShown).to.equal(!0)}),it("stays hidden on disabled invoker",async()=>{let t=await r(a`
            <${e}>
              <div slot="content">Hey there</div>
              <button slot="invoker" disabled>Tooltip button</button>
            </${e}>
          `),o=Array.from(t.children).find(c=>c.slot==="invoker"),s=new Event("mouseenter");t.dispatchEvent(s),await t.updateComplete,i(t._overlayCtrl.isShown).to.equal(!1);let l=new Event("focusin");o.dispatchEvent(l),await t.updateComplete,i(t._overlayCtrl.isShown).to.equal(!1)}),it("stays hidden on aria-disabled invoker",async()=>{let t=await r(a`
            <${e}>
              <div slot="content">Hey there</div>
              <button slot="invoker" aria-disabled="true">Tooltip button</button>
            </${e}>
          `),o=Array.from(t.children).find(c=>c.slot==="invoker"),s=new Event("mouseenter");t.dispatchEvent(s),await t.updateComplete,i(t._overlayCtrl.isShown).to.equal(!1);let l=new Event("focusin");o.dispatchEvent(l),await t.updateComplete,i(t._overlayCtrl.isShown).to.equal(!1)}),it("gets hidden when invoker gets disabled",async()=>{let t=await r(a`
            <${e}>
              <div slot="content">Hey there</div>
              <button slot="invoker">Tooltip button</button>
            </${e}>
          `),o=Array.from(t.children).find(c=>c.slot==="invoker"),s=new Event("focusin");o.dispatchEvent(s),n.tick(300),await t.updateComplete,i(t._overlayCtrl.isShown).to.equal(!0),o.setAttribute("disabled","");let l=new Event("focusout");o.dispatchEvent(l),n.tick(300),await t.updateComplete,await t.updateComplete,i(t._overlayCtrl.isShown).to.equal(!1)}),it("contains html when specified in tooltip content body",async()=>{let t=await r(a`
            <${e}>
              <div slot="content">
                This is Tooltip using <strong id="click_overlay">overlay</strong>
              </div>
              <button slot="invoker">Tooltip button</button>
            </${e}>
          `),o=Array.from(t.children).find(l=>l.slot==="invoker"),s=new Event("mouseenter");o.dispatchEvent(s),await t.updateComplete,i(t.querySelector("strong")).to.not.be.undefined})}),describe("Arrow",()=>{let n;beforeEach(()=>{n=f.useFakeTimers()}),afterEach(()=>{n.restore()}),it('shows when "has-arrow" is configured',async()=>{let t=await r(a`
            <${e} has-arrow>
              <div slot="content">
                This is Tooltip using <strong id="click_overlay">overlay</strong>
              </div>
              <button slot="invoker">Tooltip button</button>
            </${e}>
          `);i(t._arrowNode).to.be.displayed}),it("makes sure positioning of the arrow is correct",async()=>{let t=await r(a`
            <${e}
              has-arrow
              .config="${{popperConfig:{placement:"right"}}}"
              style="position: relative; top: 10px;"
            >
              <div slot="content" style="height: 30px; background-color: red;">Hey there</div>
              <button slot="invoker" style="height: 30px;">Tooltip button</button>
            </${e}>
          `);t.opened=!0,n.tick(300),await t.repositionComplete;let o=getComputedStyle(t._arrowNode);i(o.width).to.equal(`${v}px`),i(o.height).to.equal("8px"),i(o.left).to.equal(`${-(8+(v-8)/2)}px`)})}),describe("Positioning",()=>{for(let n of[!1,!0])it(`updates popper positioning without overriding modifiers (hasArrow=${n})`,async()=>{let t=await r(a`
              <${e} style="position: absolute; top: 100px" opened ?has-arrow=${n}>
                <div slot="content">Hey there</div>
                <div slot="invoker">Tooltip button</div>
              </${e}>
            `);await y(0);let o=t._overlayCtrl.config.popperConfig.modifiers;i(t._overlayCtrl.config.popperConfig.placement).to.equal("top"),t.config={popperConfig:{placement:"bottom"}},t.opened=!1,t.opened=!0,await y(0);let s=t._overlayCtrl.config.popperConfig.modifiers;i(s).to.deep.equal(o),i(t._overlayCtrl.config.popperConfig.placement).to.equal("bottom")})}),describe("Accessibility",()=>{it("should have a tooltip role set on the tooltip",async()=>{let t=(await r(a`
            <${e}>
              <div slot="content">Hey there</div>
              <button slot="invoker">Tooltip button</button>
            </${e}>
          `)).querySelector("[slot=content]");i(t.getAttribute("role")).to.be.equal("tooltip")}),it("sets the default accessible relation on the invoker",async()=>{let n=await r(a`
            <${e}>
              <div slot="content">Hey there</div>
              <button slot="invoker">Tooltip button</button>
            </${e}>
          `),t=n.querySelector("[slot=content]"),o=n.querySelector("[slot=invoker]"),s=d==="label"?"aria-labelledby":"aria-describedby",l=d==="label"?"aria-describedby":"aria-labelledby";i(o.getAttribute(s)).to.equal(t.id),i(o.getAttribute(l)).to.equal(null)}),it('should have aria-labelledby role set on the invoker when [ invoker-relation="label"]',async()=>{let n=await r(a`
            <${e} invoker-relation="label">
              <div slot="content">Hey there</div>
              <button slot="invoker">Tooltip button</button>
            </${e}>
          `),t=n.querySelector("[slot=content]"),o=n.querySelector("[slot=invoker]");i(o.getAttribute("aria-describedby")).to.be.equal(null),i(o.getAttribute("aria-labelledby")).to.be.equal(t.id)}),it("should be accessible when closed",async()=>{let n=await r(a`
            <${e}>
              <div slot="content">Hey there</div>
              <button slot="invoker">Tooltip button</button>
            </${e}>
          `);await i(n).to.be.accessible}),it("should be accessible when opened",async()=>{let n=await r(a`
            <${e}>
              <div slot="content">Hey there</div>
              <button slot="invoker">Tooltip button</button>
            </${e}>
          `),t=n.querySelector('[slot="invoker"]'),o=new Event("focusin");t.dispatchEvent(o),await n.updateComplete,await i(n).to.be.accessible})})})}export{C as runTooltipSuite};
