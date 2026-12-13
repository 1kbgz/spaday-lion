import{a as N}from"../../../../chunks/chunk-CLYEJH2Q.js";import{a as A}from"../../../../chunks/chunk-5BGSFJHN.js";import{a as h}from"../../../../chunks/chunk-MM2ULX4C.js";import{a as x}from"../../../../chunks/chunk-PA7BO3RG.js";import{a as n}from"../../../../chunks/chunk-J2VZFOXO.js";import{a as k}from"../../../../chunks/chunk-IQP4ULSK.js";import{a as _}from"../../../../chunks/chunk-CJS3AUVF.js";import{a as q}from"../../../../chunks/chunk-5Z3SJEZ4.js";import"../../../../chunks/chunk-MA6OCSSP.js";import"../../../../chunks/chunk-KSBJSVXJ.js";import"../../../../chunks/chunk-ABPV33IS.js";import"../../../../chunks/chunk-5G3K6R3U.js";import"../../../../chunks/chunk-47RFO7VT.js";import"../../../../chunks/chunk-RA3L3DEB.js";import"../../../../chunks/chunk-JK7PRD3U.js";import"../../../../chunks/chunk-G7OXZUGX.js";import"../../../../chunks/chunk-MUI3SEJC.js";import{h as v,k as C}from"../../../../chunks/chunk-D2G323VL.js";import{expect as a,fixture as T,unsafeStatic as w,aTimeout as R,defineCE as K,waitUntil as c}from"@open-wc/testing";var i=T;function M({classes:{host:D=q,tabs:E=_}={},tagString:L,tabsTagString:B,usesHeaderSlotForAccessibleName:f=!1}={}){let d=k(D,L),o={host:w(d),tabs:w(k(E,B))};describe("lion-dialog",()=>{beforeEach(()=>{let t=document.querySelector(".overlays");t&&(t.innerHTML="")}),describe("Integration tests",()=>{N({tagString:d,tag:o.host,suffix:" for lion-dialog"})}),describe("Basic",()=>{it("should show content on invoker click",async()=>{let t=await i(n`
          <${o.host}>
            <div slot="content" class="dialog">Hey there</div>
            <button slot="invoker">Popup button</button>
          </${o.host}>
        `);t.querySelector('[slot="invoker"]').click(),await t._overlayCtrl._showComplete,a(t.opened).to.be.true}),it("supports nested overlays",async()=>{let t=await i(n`
          <${o.host}>
            <div slot="content">
              open nested overlay:
              <${o.host}>
                <div slot="content">Nested content</div>
                <button slot="invoker">nested invoker button</button>
              </${o.host}>
            </div>
            <button slot="invoker">invoker button</button>
          </${o.host}>
        `);t._overlayInvokerNode.click(),await t._overlayCtrl._showComplete,a(t.opened).to.be.true;let e=t.querySelector(d);e?._overlayInvokerNode.click(),await e._overlayCtrl._showComplete,a(e.opened).to.be.true})}),describe("focus",()=>{it("sets focus on contentSlot by default",async()=>{let t=await i(n`
          <${o.host}>
            <button slot="invoker">invoker button</button>
            <div slot="content">
              <label for="myInput">Label</label>
              <input id="myInput" />
            </div>
          </${o.host}>
        `),e=t._overlayInvokerNode;e.focus(),e.click();let{contentNode:s}=t._overlayCtrl;a(h(s,{deep:!0})).to.be.true}),it("sets focus on autofocused element",async()=>{let t=await i(n`
          <${o.host}>
            <button slot="invoker">invoker button</button>
            <div slot="content">
              <label for="myInput">Label</label>
              <input id="myInput" autofocus />
            </div>
          </${o.host}>
        `),e=t._overlayInvokerNode;e.focus(),e.click();let s=t.querySelector("input");a(h(s)).to.be.true}),it("with trapsKeyboardFocus set to false the focus stays on the invoker",async()=>{let e=(await i(n`
          <${o.host} .config=${{trapsKeyboardFocus:!1}}>
            <button slot="invoker">invoker button</button>
            <div slot="content">
              <label for="myInput">Label</label>
              <input id="myInput" autofocus />
            </div>
          </${o.host}>
        `))._overlayInvokerNode;e.focus(),e.click(),a(h(e)).to.be.true}),it("opened-changed event should send detail object with opened state",async()=>{let t=await i(n`
          <${o.host} .config=${{trapsKeyboardFocus:!1}}>
            <button slot="invoker">invoker button</button>
            <div slot="content">
              <label for="myInput">Label</label>
              <input id="myInput" autofocus />
            </div>
          </${o.host}>
        `);t.setAttribute("opened",""),a(t.opened).to.be.true,t.addEventListener("opened-changed",e=>{a(e.detail.opened).to.be.false}),t.removeAttribute("opened")}),it("opened-changed event's target should point to lion-dialog",async()=>{let t=await i(n`
          <${o.host} .config=${{trapsKeyboardFocus:!1}}>
            <button slot="invoker">invoker button</button>
            <div slot="content">
              <label for="myInput">Label</label>
              <input id="myInput" autofocus />
            </div>
          </${o.host}>
        `);t.addEventListener("opened-changed",e=>{a(e.target).to.equal(t)}),t.setAttribute("opened","")})}),describe("Accessibility",()=>{it("passes a11y audit",async()=>{let t=await i(n`
          <${o.host}>
            <button slot="invoker">Invoker</button>
            <div slot="content" class="dialog" aria-label="Dialog">Hey there</div>
          </${o.host}>
        `);await a(t).to.be.accessible()}),it("passes a11y audit when opened",async()=>{let t=await i(n`
          <${o.host} opened>
            <button slot="invoker">Invoker</button>
            ${f?n`<div slot="header">Dialog</div>`:v}
            <div slot="content" class="dialog" aria-label="Dialog">Hey there</div>
          </${o.host}>
        `);await a(t).to.be.accessible({ignoredRules:["aria-allowed-role"]})}),it("does not add [aria-expanded] to invoker button",async()=>{let e=(await i(n` <${o.host}>
            <div slot="content" class="dialog">Hey there</div>
            <button slot="invoker">Popup button</button>
          </${o.host}>`)).querySelector('[slot="invoker"]');a(e.getAttribute("aria-expanded")).to.equal(null),await e.click(),await R(0),a(e.getAttribute("aria-expanded")).to.equal(null),await e.click(),await R(0),a(e.getAttribute("aria-expanded")).to.equal(null)}),it('has role="dialog" by default',async()=>{let t=await i(n` <${o.host}>
            <div slot="content" class="dialog">Hey there</div>
            <button slot="invoker">Popup button</button>
          </${o.host}>`),{contentNode:e}=t._overlayCtrl;a(e.getAttribute("role")).to.equal("dialog")}),it('has role="alertdialog" by when "is-alert-dialog" is set',async()=>{let t=await i(n` <${o.host} is-alert-dialog>
            <div slot="content" class="dialog">Hey there</div>
            <button slot="invoker">Popup button</button>
          </${o.host}>`),{contentNode:e}=t._overlayCtrl;a(e.getAttribute("role")).to.equal("alertdialog")}),it('passes a11y audit when opened and role="alertdialog"',async()=>{let t=await i(n`
          <${o.host} opened is-alert-dialog>
            <button slot="invoker">Invoker</button>
            ${f?n`<div slot="header">Dialog</div>`:v}
            <div slot="content" class="dialog" aria-label="Dialog">Hey there</div>
          </${o.host}>
        `);await a(t).to.be.accessible({ignoredRules:["aria-allowed-role"]})})}),describe("Edge cases",()=>{it("does not lose click event handler when was detached and reattached",async()=>{let t=await i(n`
          <test-router
            .routingMap="${{a:n`
                <${o.host}>
                  <div slot="content" class="dialog">Hey there</div>
                  <button slot="invoker">Popup button</button>
                </${o.host}>
              `,b:n` <div>B</div> `}}"
            path="a"
          ></test-router>
        `),e=()=>t.shadowRoot?.querySelector(d),s=()=>e().querySelector('[slot="invoker"]');s().click();let l=e();await l._overlayCtrl._showComplete,a(l.opened).to.be.true,l.close(),await l._overlayCtrl._hideComplete,a(l.opened).to.be.false;let g=t.shadowRoot?.querySelector("#path-a");(t.shadowRoot?.querySelector("#path-b")).click(),await t.updateComplete,g.click(),await t.updateComplete,await t.updateComplete,await c(()=>!!e()?._overlayCtrl),s().click();let r=e();a(r._overlayCtrl).not.to.be.undefined,await r._overlayCtrl._showComplete,a(r.opened).to.be.true}),it("should close the popup dialog after rendered from cache",async()=>{let t=S=>S.target?.dispatchEvent(new Event("close-overlay",{bubbles:!0})),e=n` <${o.host}>
          <button slot="invoker" class="invoker-button">Click me to open dialog</button>
          <div slot="content" class="demo-dialog-content">
            Hello! You can close this dialog here:
            <button class="close-button" @click="${t}">⨯</button>
          </div>
        </${o.host}>`;class s extends C{static properties={...super.properties,activeTabIndex:{type:Number}};constructor(){super(),this.activeTabIndex=0}changeActiveTabIndex(p){this.activeTabIndex=p}render(){let p=this.changeActiveTabIndex.bind(this);return n`
              <${o.tabs}>
                <button slot="tab" class="first-button" @click=${()=>p(0)}>
                  First
                </button>
                <p slot="panel">${A(this.activeTabIndex===0?e:v)}</p>
                <button slot="tab" class="second-button" @click=${()=>p(1)}>
                  Second
                </button>
                <p slot="panel">Info page with lots of information about us.</p>
              </${o.tabs}>
            `}}let l=T,g=K(s),y=w(g),r=await l(n`<${y}></${y}>`);await r.updateComplete;let u=r.shadowRoot,H=()=>u?.querySelector(".first-button"),F=()=>u?.querySelector(".second-button"),m=()=>u?.querySelector(".invoker-button"),$=()=>u?.querySelector(".close-button"),P=()=>u?.querySelector(d)?.shadowRoot?.querySelector("dialog"),b=()=>x(P()),I=()=>!!r.shadowRoot?.querySelector(d)?.shadowRoot?.childNodes.length;m()?.click(),await c(b),$()?.click(),await c(()=>!b()),F()?.click(),await c(()=>!I()),H()?.click(),await c(I),m()?.click(),await c(b),$()?.click(),await c(()=>!b()),a(b()).to.equal(!1)})})})}export{M as runDialogSuite};
