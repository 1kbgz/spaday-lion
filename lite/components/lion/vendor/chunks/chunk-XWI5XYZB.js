import{expect as r,fixture as s,html as l,unsafeStatic as v}from"@open-wc/testing";import h from"sinon";function w({tagString:u,invokerTagString:p,suffix:d=""}){let o=v(u),n=v(p);describe(`inherited withHoverInteraction behavior (touch)${d}`,()=>{let i,c;beforeEach(()=>{i=h.useFakeTimers(),c=window.matchMedia,window.matchMedia=e=>({matches:e==="(hover: hover)"?!1:c(e).matches,media:e,onchange:null,addListener:()=>{},removeListener:()=>{},addEventListener:()=>{},removeEventListener:()=>{},dispatchEvent:()=>!1})}),afterEach(()=>{window.matchMedia=c,i.restore()}),it("opens after holding for longpressDuration (500ms)",async()=>{let e=await s(l`
        <${o}>
          <div slot="content">Tooltip content</div>
          <${n} slot="invoker">Invoker</${n}>
        </${o}>
      `);e.querySelector('[slot="invoker"]').dispatchEvent(new PointerEvent("pointerdown",{pointerType:"touch",bubbles:!0})),i.runAll(),await Promise.resolve(),r(e._overlayCtrl.isShown).to.equal(!0)}),it("stays hidden on brief touch: pointerup cancels the timer",async()=>{let e=await s(l`
        <${o}>
          <div slot="content">Tooltip content</div>
          <${n} slot="invoker">Invoker</${n}>
        </${o}>
      `),t=e.querySelector('[slot="invoker"]');t.dispatchEvent(new PointerEvent("pointerdown",{pointerType:"touch",bubbles:!0})),t.dispatchEvent(new PointerEvent("pointerup",{pointerType:"touch",bubbles:!0})),i.tick(500),await e.updateComplete,r(e._overlayCtrl.isShown).to.equal(!1)}),it("ignores non-touch pointer events (mouse)",async()=>{let e=await s(l`
        <${o}>
          <div slot="content">Tooltip content</div>
          <${n} slot="invoker">Invoker</${n}>
        </${o}>
      `);e.querySelector('[slot="invoker"]').dispatchEvent(new PointerEvent("pointerdown",{pointerType:"mouse",bubbles:!0})),i.tick(500),await e.updateComplete,r(e._overlayCtrl.isShown).to.equal(!1)}),it("auto-closes after longpressDuration once press ends",async()=>{let e=await s(l`
        <${o}>
          <div slot="content">Tooltip content</div>
          <${n} slot="invoker">Invoker</${n}>
        </${o}>
      `),t=e.querySelector('[slot="invoker"]');t.dispatchEvent(new PointerEvent("pointerdown",{pointerType:"touch",bubbles:!0})),i.runAll(),await Promise.resolve(),r(e._overlayCtrl.isShown).to.equal(!0),t.dispatchEvent(new PointerEvent("pointerup",{pointerType:"touch",bubbles:!0})),await i.tickAsync(501),r(e._overlayCtrl.isShown).to.equal(!1)}),it("disables text selection on the invoker on init and restores it on teardown",async()=>{let e=await s(l`
        <${o}>
          <div slot="content">Tooltip content</div>
          <${n} slot="invoker">Invoker</${n}>
        </${o}>
      `),t=e.querySelector('[slot="invoker"]'),a=()=>t.style.getPropertyValue("user-select")||t.style.getPropertyValue("-webkit-user-select");r(a()).to.equal("none"),e._overlayCtrl.teardown(),r(a()).to.equal("")}),it("does not open on tap-triggered focusin",async()=>{let e=await s(l`
        <${o}>
          <div slot="content">Tooltip content</div>
          <${n} slot="invoker">Invoker</${n}>
        </${o}>
      `);e.querySelector('[slot="invoker"]').dispatchEvent(new Event("focusin",{bubbles:!0})),i.tick(300),await e.updateComplete,r(e._overlayCtrl.isShown).to.equal(!1)}),it("suppresses focusin that immediately follows a touch pointerdown",async()=>{let e=await s(l`
        <${o}>
          <div slot="content">Tooltip content</div>
          <${n} slot="invoker">Invoker</${n}>
        </${o}>
      `),t=e.querySelector('[slot="invoker"]');t.dispatchEvent(new PointerEvent("pointerdown",{pointerType:"touch",bubbles:!0})),t.dispatchEvent(new PointerEvent("pointerup",{pointerType:"touch",bubbles:!0})),t.dispatchEvent(new Event("focusin",{bubbles:!0})),i.tick(1),await e.updateComplete,r(e._overlayCtrl.isShown).to.equal(!1)}),it("suppresses click after completed longpress",async()=>{let t=(await s(l`
        <${o}>
          <div slot="content">Tooltip content</div>
          <${n} slot="invoker">Invoker</${n}>
        </${o}>
      `)).querySelector('[slot="invoker"]'),a=!1;t.addEventListener("click",()=>{a=!0}),t.dispatchEvent(new PointerEvent("pointerdown",{pointerType:"touch",bubbles:!0})),i.runAll(),await Promise.resolve(),t.dispatchEvent(new MouseEvent("click",{bubbles:!0})),r(a).to.equal(!1)})})}export{w as a};
