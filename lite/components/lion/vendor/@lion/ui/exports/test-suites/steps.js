import{a as o}from"../../../../chunks/chunk-J2VZFOXO.js";import{a as f}from"../../../../chunks/chunk-IQP4ULSK.js";import{a as y,b as w}from"../../../../chunks/chunk-E6CK2LAW.js";import"../../../../chunks/chunk-D2G323VL.js";import{unsafeStatic as b,expect as i,fixture as x,oneEvent as k}from"@open-wc/testing";import h from"sinon";var a=x;async function l(d,u){return new Promise(p=>{let n=[];d.addEventListener("transition",S=>{let $=S;n.length||n.push($.detail.fromStep.number),n.push($.detail.toStep.number)}),setTimeout(()=>{let S=n.join(" => ");i(S).to.equal(u.transitions,"transition flow is different");let $=Array.from(d.children).map(t=>t.status).join(" ");i($).to.equal(u.statuses,"steps statuses are different"),p()})})}function q({classes:{host:d=y,step:u=w}={},tagString:p,stepTagString:n}={}){let S=f(d,p),$=f(u,n),t={host:b(S),step:b($)};describe("lion-steps",()=>{it("can be instantiated",async()=>{let e=await a(o`<${t.host}> </${t.host}>`);i(e).to.be.a("HTMLElement")}),it("is hidden when attribute hidden is true",async()=>{let e=await a(o`<${t.host} hidden> </${t.host}>`);i(e).not.to.be.displayed}),it('has "steps" getter that returns default slot elements',async()=>{let e=await a(o`
        <${t.host}>
          <${t.step}>Step 1</${t.step}>
          <${t.step} initial-step>Step 2</${t.step}>
          <other-step-element>Step 3</other-step-element>
          <steps-extension-element slot="new-slot">e.g. steps indicator</steps-extension-element>
        </${t.host}>
      `);i(e.steps.length).to.equal(3),i(e.steps[0].tagName).to.equal($.toUpperCase()),i(e.steps[1].tagName).to.equal($.toUpperCase()),i(e.steps[2].tagName).to.equal("OTHER-STEP-ELEMENT")}),describe("initialization",()=>{it('activates step with an "initial-step" attribute',async()=>{let e=await a(o`
          <${t.host}>
            <${t.step} initial-step>Step 0</${t.step}>
            <${t.step}>Step 1</${t.step}>
          </${t.host}>
        `);i(e.current).to.equal(0),i(e.children[0].status).to.equal("entered")})}),describe("navigation",()=>{it("can navigate to the next step",async()=>{let e=await a(o`
          <${t.host}>
            <${t.step} initial-step>Step 0</${t.step}>
            <${t.step}>Step 1</${t.step}>
          </${t.host}>
        `);setTimeout(()=>e.next());let{detail:s}=await k(e,"transition");i(s.fromStep.number).to.equal(0),i(s.fromStep.element.innerHTML).to.equal("Step 0"),i(s.toStep.number).to.equal(1),i(s.toStep.element.innerHTML).to.equal("Step 1"),i(e.current).to.equal(1)}),it("can navigate to the previous step",async()=>{let e=await a(o`
          <${t.host}>
            <${t.step}>Step 0</${t.step}>
            <${t.step} initial-step>Step 1</${t.step}>
          </${t.host}>
        `);setTimeout(()=>e.previous());let{detail:s}=await k(e,"transition");i(s.fromStep.number).to.equal(1),i(s.fromStep.element.innerHTML).to.equal("Step 1"),i(s.toStep.number).to.equal(0),i(s.toStep.element.innerHTML).to.equal("Step 0"),i(e.current).to.equal(0)}),it("prevents navigating to the next step if user is on the last step",async()=>{let e=await a(o`
          <${t.host}>
            <${t.step}>Step 0</${t.step}>
            <${t.step} initial-step>Step 1</${t.step}>
          </${t.host}>
        `),s=h.spy();e.addEventListener("transition",s),i(()=>e.next()).to.throw(),i(s.callCount).to.equal(0),i(e.current).to.equal(1)}),it("prevents navigating to the previous step if user is on the first step",async()=>{let e=await a(o`
          <${t.host}>
            <${t.step} initial-step>Step 0</${t.step}>
            <${t.step}>Step 1</${t.step}>
          </${t.host}>
        `),s=h.spy();e.addEventListener("transition",s),i(()=>e.previous()).to.throw(),i(s.callCount).to.equal(0),i(e.current).to.equal(0)}),it("can navigate to an arbitrary step skipping intermediate conditions",async()=>{let e=await a(o`
          <${t.host} .data=${{age:25}}>
            <${t.step} initial-step>Step 0</${t.step}>
            <${t.step} .condition=${s=>s.age<18}
              >Step 1</${t.step}
            >
            <${t.step}>Step 2</${t.step}>
            <${t.step} .condition=${s=>s.age<22}
              >Step 3</${t.step}
            >
            <${t.step}>Step 4</${t.step}>
          </${t.host}>
        `);e.current=2,await l(e,{transitions:"0 => 2",statuses:"left untouched entered untouched untouched"}),e.current=3,await l(e,{transitions:"2 => 4",statuses:"left untouched left skipped entered"})}),it("throws an error if current step is set out of bounds",async()=>{let e=await a(o`
          <${t.host}>
            <${t.step}>Step 0</${t.step}>
            <${t.step}>Step 1</${t.step}>
            <${t.step}>Step 2</${t.step}>
          </${t.host}>
        `);i(()=>e._goTo(3,e.current)).to.throw(Error,"There is no step at index 3."),i(()=>e._goTo(-1,e.current)).to.throw(Error,"There is no step at index -1.")})}),describe("events",()=>{it("will fire lion-step @leave event before changing .current",async()=>{let e,s=v=>{e=v.target.controller?.current};(await a(o`
          <${t.host}>
            <${t.step} @leave=${s}>Step 0</${t.step}>
            <${t.step}>Step 1</${t.step}>
            <${t.step}>Step 2</${t.step}>
          </${t.host}>
        `)).next(),i(e).to.equal(0)}),it("will fire lion-step @enter event after changing .current",async()=>{let e,s=v=>{e=v.target.controller?.current};(await a(o`
          <${t.host}>
            <${t.step}>Step 0</${t.step}>
            <${t.step} @enter=${s}> Step 1</${t.step}>
            <${t.step}>Step 2</${t.step}>
          </${t.host}>
        `)).next(),i(e).to.equal(1)}),it("will fire initial @enter event on first step with or with [initial-step] attribute",async()=>{let e=h.spy();await a(o`
          <${t.host}>
            <${t.step} @enter=${e}>
              <div>test1</div>
            </${t.step}>
          </${t.host}>
        `),i(e).to.have.been.calledOnce;let s=h.spy();await a(o`
          <${t.host}>
            <${t.step} initial-step @enter=${s}>
              <div>test1</div>
            </${t.step}>
          </${t.host}>
        `),i(s).to.have.been.calledOnce}),it("will fire initial @enter event only once if [initial-step] is not on first step",async()=>{let e=h.spy(),s=h.spy();await a(o`
          <${t.host}>
            <${t.step} @enter=${e}>
              <div>test1</div>
            </${t.step}>
            <${t.step} initial-step @enter=${s}>
              <div>test2</div>
            </${t.step}>
          </${t.host}>
        `),i(e).to.not.have.been.called,i(s).to.have.been.calledOnce})}),describe("workflow with data and conditions",()=>{it("navigates to the next step which passes the condition",async()=>{let e=await a(o`
          <${t.host} .data=${{age:25}}>
            <${t.step} initial-step>Step 0</${t.step}>
            <${t.step} .condition=${s=>s.age<18}
              >Step 1</${t.step}
            >
            <${t.step}
              .condition=${s=>s.age>=18&&s.age<21}
              >Step 2</${t.step}
            >
            <${t.step} .condition=${s=>s.age>=21}
              >Step 3</${t.step}
            >
            <${t.step}>Step 4</${t.step}>
          </${t.host}>
        `);setTimeout(()=>e.next()),await l(e,{transitions:"0 => 3",statuses:"left skipped skipped entered untouched"})}),it("skips steps with failing condition when navigating to the next step",async()=>{let e=await a(o`
          <${t.host} .data=${{age:19}}>
            <${t.step} initial-step>Step 0</${t.step}>
            <${t.step} .condition=${s=>s.age<18}
              >Step 1</${t.step}
            >
            <${t.step}
              .condition=${s=>s.age>=18&&s.age<21}
              >Step 2</${t.step}
            >
            <${t.step} .condition=${s=>s.age>=21}
              >Step 3</${t.step}
            >
            <${t.step}>Step 4</${t.step}>
          </${t.host}>
        `);e.next(),setTimeout(()=>e.next()),await l(e,{transitions:"2 => 4",statuses:"left skipped left skipped entered"})}),it("skips steps with failing condition when navigating to the previous step",async()=>{let e=await a(o`
          <${t.host} .data=${{age:15}}>
            <${t.step} initial-step>Step 0</${t.step}>
            <${t.step} .condition=${s=>s.age<18}
              >Step 1</${t.step}
            >
            <${t.step}
              .condition=${s=>s.age>=18&&s.age<21}
              >Step 2</${t.step}
            >
            <${t.step} .condition=${s=>s.age>=21}
              >Step 3</${t.step}
            >
            <${t.step}>Step 4</${t.step}>
          </${t.host}>
        `);e.next(),e.next(),setTimeout(()=>e.previous()),await l(e,{transitions:"4 => 1",statuses:"left entered skipped skipped left"})})}),describe("workflow with inverted condition",()=>{it('behaves like "if not" when inverted condition is present',async()=>{let e=await a(o`
          <${t.host} .data=${{}}>
            <${t.step} initial-step>Step 0</${t.step}>
            <${t.step}
              .condition=${s=>s.age<18}
              invert-condition
              >Step 1</${t.step}
            >
            <${t.step}>Step 2</${t.step}>
          </${t.host}>
        `);setTimeout(()=>{e.data.age=15,e.next(),e.previous(),e.data.age=20,e.next(),e.next(),e.previous(),e.previous()}),await l(e,{transitions:"0 => 2 => 0 => 1 => 2 => 1 => 0",statuses:"entered left left"})}),it('behaves like "if/else" in case both condition and inverted condition are present',async()=>{let e=g=>g.age<18,s=await a(o`
          <${t.host} .data=${{}}>
            <${t.step} initial-step>Step 0</${t.step}>
            <${t.step} .condition=${e}>Step 1</${t.step}>
            <${t.step} .condition=${e} invert-condition>Step 2</${t.step}>
          </${t.host}>
        `);setTimeout(()=>{s.data.age=15,s.next(),s.previous(),s.data.age=20,s.next(),s.previous()}),await l(s,{transitions:"0 => 1 => 0 => 2 => 0",statuses:"entered skipped left"})})}),describe("workflow with forward-only",()=>{it("activates step when going forward",async()=>{let e=await a(o`
          <${t.host}>
            <${t.step} initial-step>Step 0</${t.step}>
            <${t.step} forward-only>Step 1</${t.step}>
            <${t.step}>Step 2</${t.step}>
          </${t.host}>
        `);setTimeout(()=>{e.next(),e.next()}),await l(e,{transitions:"0 => 1 => 2",statuses:"left left entered"})}),it('skips step when going back to prevent reevaluation of "service" steps',async()=>{let e=await a(o`
          <${t.host}>
            <${t.step} initial-step>Step 0</${t.step}>
            <${t.step} forward-only>Step 1</${t.step}>
            <${t.step}>Step 2</${t.step}>
          </${t.host}>
        `);e.next(),e.next(),setTimeout(()=>e.previous()),await l(e,{transitions:"2 => 0",statuses:"entered left left"})}),it('does not set "skipped" status when going back',async()=>{let e=await a(o`
          <${t.host}>
            <${t.step} initial-step>Step 0</${t.step}>
            <${t.step} forward-only>Step 1</${t.step}>
            <${t.step}>Step 2</${t.step}>
          </${t.host}>
        `);e.next(),e.next(),e.previous(),i(e.children[1].status).to.equal("left")})})})}import{unsafeStatic as T,expect as r,fixture as c,oneEvent as m}from"@open-wc/testing";function E({classes:{host:d=w}={},tagString:u}={}){let p=T(f(d,u));describe("lion-step",()=>{it("has a condition which allows it to become active (condition is true by default)",async()=>{let n=await c(o`
        <fake-lion-steps>
          <${p}>Step 1</${p}>
        </fake-lion-steps>
      `);r(n.children[0].condition()).to.equal(!0),r(n.children[0].passesCondition()).to.equal(!0)}),it("does not invert condition by default",async()=>{let n=await c(o`
        <fake-lion-steps>
          <${p}>Step 1</${p}>
        </fake-lion-steps>
      `);r(n.children[0].invertCondition).to.equal(!1),r(n.children[0].passesCondition()).to.equal(!0)}),it("can invert its condition",async()=>{let n=await c(o`
        <fake-lion-steps>
          <${p}>Step 1</${p}>
        </fake-lion-steps>
      `);n.children[0].condition=()=>!0,n.children[0].invertCondition=!0,r(n.children[0].condition()).to.equal(!0),r(n.children[0].passesCondition()).to.equal(!1)}),it('has "untouched" status by default',async()=>{let n=await c(o`
        <fake-lion-steps>
          <${p}>Step 1</${p}>
        </fake-lion-steps>
      `);r(n.children[0].status).to.equal("untouched")}),it("is hidden when attribute hidden is true",async()=>{let n=await c(o`
        <fake-lion-steps>
          <${p} hidden>Step 1</${p}>
        </fake-lion-steps>
      `);r(n.children[0]).not.to.be.displayed}),it("communicates with a parent steps controller to handles actions",async()=>{let n=await c(o`
        <fake-lion-steps>
          <${p}>Step 1</${p}>
        </fake-lion-steps>
      `);r(n.children[0].controller).to.equal(n)}),describe("navigation",()=>{it("can be entered",async()=>{let n=await c(o`
          <fake-lion-steps>
            <${p}>Step 1</${p}>
          </fake-lion-steps>
        `);setTimeout(()=>n.children[0].enter(),0),await m(n.children[0],"enter"),r(n.children[0].status).to.equal("entered")}),it("can be left",async()=>{let n=await c(o`
          <fake-lion-steps>
            <${p}>Step 1</${p}>
          </fake-lion-steps>
        `);setTimeout(()=>n.children[0].leave(),0),await m(n.children[0],"leave"),r(n.children[0].status).to.equal("left")}),it("can be skipped",async()=>{let n=await c(o`
          <fake-lion-steps>
            <${p}>Step 1</${p}>
          </fake-lion-steps>
        `);setTimeout(()=>n.children[0].skip(),0),await m(n.children[0],"skip"),r(n.children[0].status).to.equal("skipped")})})})}export{E as runStepSuite,q as runStepsSuite};
