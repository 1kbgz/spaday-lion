import{a as O}from"./chunk-5BGSFJHN.js";import{a as f}from"./chunk-PA7BO3RG.js";import{a as b,d as k}from"./chunk-MA6OCSSP.js";import{f as $}from"./chunk-RA3L3DEB.js";import{k as _}from"./chunk-D2G323VL.js";import{unsafeStatic as g,fixtureSync as x,nextFrame as v,aTimeout as u,defineCE as M,fixture as i,expect as t,html as a,waitUntil as q}from"@open-wc/testing";import{sendKeys as D}from"@web/test-runner-commands";import d from"sinon";function w(){return b.list}function N(){b.list.forEach(c=>b.remove(c))}async function E(c){if(c instanceof HTMLElement){let{tabIndex:n}=c;c.tabIndex=-1,c.focus(),c.tabIndex=n}await D({press:"Escape"}),await u(0)}function K({tagString:c,tag:n,suffix:C=""}){describe(`OverlayMixin${C}`,()=>{it("should not be opened by default",async()=>{let e=await i(a`
        <${n}>
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `);t(e.opened).to.be.false,t(e._overlayCtrl.isShown).to.be.false}),it("syncs opened to overlayController",async()=>{let e=await i(a`
        <${n}>
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `);e.opened=!0,await e.updateComplete,await e._overlayCtrl._showComplete,t(e.opened).to.be.true,t(e._overlayCtrl.isShown).to.be.true,e.opened=!1,await e.updateComplete,await e._overlayCtrl._hideComplete,t(e.opened).to.be.false,t(e._overlayCtrl.isShown).to.be.false}),it("syncs OverlayController to opened",async()=>{let e=await i(a`
        <${n}>
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `);t(e.opened).to.be.false,await e._overlayCtrl.show(),t(e.opened).to.be.true,await e._overlayCtrl.hide(),t(e.opened).to.be.false}),it("syncs opened between overlayController and OverlayMixin on Escape",async()=>{let e={hidesOnEsc:!0},o=await i(a`
        <${n} id="main-dialog" .config="${e}">
          <div slot="content" id="mainContent">
            open nested overlay:
            <${n} id="sub-dialog" .config="${e}">
              <div slot="content" id="nestedContent">
                <input id="nestedContentInput">
              </div>
              <button slot="invoker" id="nestedInvoker">nested invoker button</button>
            </${n}>
          </div>
          <button slot="invoker" id="mainInvoker">invoker button</button>
        </${n}>
      `);await o.updateComplete;let l=o.querySelector("#sub-dialog"),r=o.querySelector("#nestedContentInput");r?.addEventListener("keyup",s=>{s.key==="Escape"&&(l.opened=!1)}),o.opened=!0,await o.updateComplete,await o._overlayCtrl._showComplete,t(o.opened).to.be.true,t(o._overlayCtrl.isShown).to.be.true,l.opened=!0,await l.updateComplete,await l._overlayCtrl._showComplete,t(l.opened).to.be.true,t(l._overlayCtrl.isShown).to.be.true,await E(r),t(l.opened).to.be.false,t(l._overlayCtrl.isShown).to.be.false,t(o.opened).to.be.true,t(o._overlayCtrl.isShown).to.be.true}),it("does not change the body size when opened",async()=>{let e=document.createElement("div");e.setAttribute("style","height: 10000px; width: 10000px;");let o=await i(a`
        <${n}>
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `,{parentNode:e});if($.isMacSafari&&o._overlayCtrl.preventsScroll)return;let l=o?.offsetParent,{offsetWidth:r,offsetHeight:s}=l;await o._overlayCtrl.show(),t(o.opened).to.be.true,t(l.offsetWidth).to.equal(r),t(l.offsetHeight).to.equal(s),await o._overlayCtrl.hide(),t(l.offsetWidth).to.equal(r),t(l.offsetHeight).to.equal(s)}),it("should respond to initially and dynamically setting the config",async()=>{let e=await i(a`
          <${n} .config=${{trapsKeyboardFocus:!1,viewportConfig:{placement:"top"}}}>
            <div slot="content">content of the overlay</div>
            <button slot="invoker">invoker button</button>
          </${n}>
        `);e.opened=!0,await e.updateComplete,t(e._overlayCtrl.trapsKeyboardFocus).to.be.false,await v(),e.config={viewportConfig:{placement:"left"}},t(e._overlayCtrl.viewportConfig.placement).to.equal("left")}),it('fires "opened-changed" event on hide',async()=>{let e=d.spy(),o=await i(a`
        <${n} @opened-changed="${e}">
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `);t(e).not.to.have.been.called,await o._overlayCtrl.show(),await o.updateComplete,t(e.callCount).to.equal(1),t(o.opened).to.be.true,o.opened=!0,await o.updateComplete,t(e.callCount).to.equal(1),await o._overlayCtrl.hide(),await o.updateComplete,t(e.callCount).to.equal(2),t(o.opened).to.be.false}),it('fires "before-closed" event on hide',async()=>{let e=d.spy(),o=await i(a`
        <${n} @before-closed="${e}" opened>
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `);await v(),t(e).not.to.have.been.called,await o._overlayCtrl.hide(),t(e).to.have.been.called,t(o.opened).to.be.false}),it('fires before-opened" event on show',async()=>{let e=d.spy(),o=await i(a`
        <${n} @before-opened="${e}">
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `);t(e).not.to.have.been.called,await o._overlayCtrl.show(),t(e).to.have.been.called,t(o.opened).to.be.true}),it('allows to call "preventDefault()" on "before-opened"/"before-closed" events',async()=>{function e(l){l.preventDefault()}let o=await i(a`
        <${n} @before-opened="${e}" @before-closed="${e}">
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `);o.querySelector('[slot="invoker"]').click(),await v(),t(o.opened).to.be.false,o.opened=!0,t(o.opened).to.be.true,await v(),t(o.opened).to.be.false}),it('hides content on "close-overlay" event within the content ',async()=>{function e(l){l.target?.dispatchEvent(new Event("close-overlay",{bubbles:!0}))}let o=await i(a`
        <${n} opened>
          <div slot="content">
            content of the overlay
            <button @click=${e}>close</button>
          </div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `);o.querySelector("[slot=content] button").click(),await o._overlayCtrl._hideComplete,t(o.opened).to.be.false}),it('exposes "open()", "close()" and "toggle()" methods',async()=>{let e=await i(a`
        <${n}>
          <div slot="content">content</div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `);t(e.opened).to.be.false,e.open(),await v(),t(e.opened).to.be.true,e.close(),await v(),t(e.opened).to.be.false,e.toggle(),await v(),t(e.opened).to.be.true,e.toggle(),await v(),t(e.opened).to.be.false}),it('exposes "repositionOverlay()" method',async()=>{let e=await i(a`
        <${n} opened .config="${{placementMode:"local"}}">
          <div slot="content">content</div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `);await k.popperModule,d.spy(e._overlayCtrl._popper,"update"),e.repositionOverlay(),t(e._overlayCtrl._popper.update).to.have.been.been.calledOnce,e._overlayCtrl.isTooltip||(e.config={...e.config,placementMode:"global"},e.repositionOverlay(),t(e._overlayCtrl._popper.update).to.have.been.been.calledOnce)}),it("stays open after config update",async()=>{let e=await i(a`
        <${n}>
          <div slot="content">content</div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `);e.open(),await e._overlayCtrl._showComplete,e.config={...e.config,hidesOnOutsideClick:!e.config.hidesOnOutsideClick},await v(),t(e.opened).to.be.true,t(getComputedStyle(e._overlayCtrl.contentWrapperNode).display).not.to.equal("none")}),it("does not run setup when disconnected",async()=>{let e=x(a`
        <${n}>
          <div slot="content">content</div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `),o=e.parentElement,l=d.spy(e,"_setupOverlayCtrl");o.removeChild(e),await e.updateComplete,t(l.callCount).to.equal(0),o.appendChild(e),await e.updateComplete,t(l.callCount).to.equal(1),l.restore()}),it("does not call updateConfig on equivalent config change",async()=>{let e=await i(a`
        <${n}>
          <div slot="content">content</div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `);e.open(),await v();let o=d.stub(e._overlayCtrl,"updateConfig");o.callsFake(()=>{throw new Error("Unexpected config update")}),t(()=>{e.config={...e.config}}).to.not.throw,o.restore()}),it("should not visually hide when hidesOnEsc / hidesOnOutsideEsc is not configured",async()=>{let e=await i(a`
        <${n} .config="${{hidesOnEsc:!1,hidesOnOutsideEsc:!1}}" opened>
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `),o=e._overlayCtrl.__wrappingDialogNode;t(f(o)).to.be.true,await E(e._overlayContentNode),t(f(o)).to.be.true}),describe("Teardown",()=>{it("does not teardown when moving dom nodes",async()=>{let e=await i(a`
        <${n}>
          <div slot="content">content</div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `),o=d.spy(e,"_teardownOverlayCtrl"),l=d.spy(e,"_isPermanentlyDisconnected"),r=document.createElement("div");document.body.appendChild(r),r.appendChild(e),t(l.callCount).to.equal(1);let s=document.createElement("div");document.body.appendChild(s),s.appendChild(e),await u(0),t(l.callCount).to.equal(2),t(o.callCount).to.equal(0),s.removeChild(e),await u(0),t(o.callCount).to.equal(1)}),it("allows to disconnect and reconnect later",async()=>{let e=await i(a`
        <${n}>
          <div slot="content">content</div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `),o=d.spy(e,"_teardownOverlayCtrl"),l=d.spy(e,"_isPermanentlyDisconnected"),r=d.spy(e,"_setupOverlayCtrl"),s=document.createElement("div");s.appendChild(e),await u(0),t(l.callCount).to.equal(1),t(o.callCount).to.equal(1),document.body.appendChild(s),await u(0),t(r.callCount).to.equal(1)}),it("works with cache directive when reconnected",async()=>{class e extends _{static properties={showOverlay:{type:Boolean}};constructor(){super(),this.showOverlay=!0}get overlayEl(){return this.shadowRoot?.querySelector("#myOverlay")}render(){return a`${O(this.showOverlay?a`<${n} id="myOverlay">
              <div slot="content">content b</div>
              <button slot="invoker">invoker button b</button>
            </${n}>`:a`something else`)}`}}let o=M(e),l=g(o),r=await i(a`
        <${l}></${l}>
      `),s=d.spy(r.overlayEl,"_teardownOverlayCtrl"),h=d.spy(r.overlayEl,"_isPermanentlyDisconnected"),p=d.spy(r.overlayEl,"_setupOverlayCtrl");r.showOverlay=!1,await r.updateComplete,await q(()=>s.callCount===1),t(h.callCount).to.equal(1),t(s.callCount).to.equal(1),t(p.callCount).to.equal(0),r.showOverlay=!0,await r.updateComplete,await q(()=>p.callCount===1),t(p.callCount).to.equal(1);let y=r.overlayEl?._overlayCtrl,S=y.manager.list.some(m=>y===m);t(S).to.equal(!0)}),it("teardown completes successfully when open overlay is removed from DOM",async()=>{let e=await i(a`
          <${n}>
            <div slot="content">content of the overlay</div>
            <button slot="invoker">invoker button</button>
          </${n}>
        `);e.opened=!0,await e.updateComplete,await e._overlayCtrl._showComplete,t(e._overlayCtrl.isShown).to.be.true,e.parentNode.removeChild(e),await u(0),t(e._overlayCtrl.manager.list.find(o=>o===e._overlayCtrl)).to.be.undefined}),it("does not throw when element is removed from DOM while overlay is open",async()=>{let e=await i(a`
          <${n}>
            <div slot="content">content of the overlay</div>
            <button slot="invoker">invoker button</button>
          </${n}>
        `);e.opened=!0,await e.updateComplete,await e._overlayCtrl._showComplete,t(e._overlayCtrl.isShown).to.be.true;let o=e._overlayCtrl;e.parentNode.removeChild(e),await u(0),await o.hide(),t(o.isShown).to.be.false}),it("correctly removes event listeners when disconnected from dom",async()=>{let e=await i(a`
          <${n}>
            <div slot="content">content</div>
            <button slot="invoker">invoker button</button>
          </${n}>
        `),o=d.spy(e._overlayCtrl,"removeEventListener");e.parentNode?.removeChild(e),await e.updateComplete,t(o.callCount).to.equal(0),await e.updateComplete;let l=(r,s,h)=>!!s.filter(([p,y])=>p===r&&y===h).length;t(l("show",o.args,e.__onOverlayCtrlShow)).to.be.true,t(l("hide",o.args,e.__onOverlayCtrlHide)).to.be.true,t(l("before-show",o.args,e.__onBeforeShow)).to.be.true,t(l("before-hide",o.args,e.__onBeforeHide)).to.be.true})})}),describe(`OverlayMixin${C} nested`,()=>{beforeEach(()=>{N()}),it("supports nested overlays",async()=>{let e=await i(a`
        <${n} id="main-dialog">
          <div slot="content" id="mainContent">
            open nested overlay:
            <${n} id="sub-dialog">
              <div slot="content" id="nestedContent">
                Nested content
              </div>
              <button slot="invoker" id="nestedInvoker">nested invoker button</button>
            </${n}>
          </div>
          <button slot="invoker" id="mainInvoker">invoker button</button>
        </${n}>
      `);e._overlayCtrl.placementMode==="global"&&t(w().length).to.equal(2),e.opened=!0,await u(0),t(e._overlayCtrl.contentNode).to.be.displayed;let o=e.querySelector(c)||e._overlayCtrl.contentNode.querySelector(c);o.opened=!0,await u(0),t(o._overlayCtrl.contentNode).to.be.displayed}),it("[global] allows for moving of the element",async()=>{let e=await i(a`
        <${n}>
          <div slot="content" id="nestedContent">content of the nested overlay</div>
          <button slot="invoker">invoker nested</button>
        </${n}>
      `);e._overlayCtrl.placementMode==="global"&&(t(w().length).to.equal(1),(await i('<div id="target"></div>')).appendChild(e),await e.updateComplete,t(w().length).to.equal(1))}),it("reconstructs the overlay when disconnected and reconnected to DOM (support for nested overlay nodes)",async()=>{let e=await i(a`
        <${n} id="nest">
          <div slot="content" id="nestedContent">content of the nested overlay</div>
          <button slot="invoker">invoker nested</button>
        </${n}>
      `),o=await i(a`
        <${n} id="main">
          <div slot="content" id="mainContent">
            open nested overlay:
            ${e}
          </div>
          <button slot="invoker">invoker button</button>
        </${n}>
      `);if(o._overlayCtrl.placementMode==="global")t(w().length).to.equal(2),t(o.contains(e)).to.be.true;else{let l=o._overlayContentNode.querySelector("#nestedContent");t(l).to.not.be.null,t(l.innerText).to.equal("content of the nested overlay")}})})}export{K as a};
