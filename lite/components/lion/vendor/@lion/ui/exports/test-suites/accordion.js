import{a as k}from"../../../../chunks/chunk-PA7BO3RG.js";import{a as c}from"../../../../chunks/chunk-J2VZFOXO.js";import{a as b}from"../../../../chunks/chunk-IQP4ULSK.js";import{a as m}from"../../../../chunks/chunk-TGX2EBNH.js";import"../../../../chunks/chunk-RA3L3DEB.js";import"../../../../chunks/chunk-JK7PRD3U.js";import"../../../../chunks/chunk-G7OXZUGX.js";import"../../../../chunks/chunk-MUI3SEJC.js";import"../../../../chunks/chunk-D2G323VL.js";import{unsafeStatic as y,expect as o,fixture as i,waitUntil as w}from"@open-wc/testing";import{sendKeys as E}from"@web/test-runner-commands";import $ from"sinon";function T({classes:{host:C=m,invoker:A="h2",content:g="div"}={},tagString:q}={}){let I=b(C,q),f=b(A),p=b(g),t={host:y(I),invoker:y(f),content:y(p)},r=c`
    <${t.host}>
      <${t.invoker} slot="invoker"><button>invoker 1</button></${t.invoker}>
      <${t.content} slot="content">content 1</${t.content}>
      <${t.invoker} slot="invoker"><button>invoker 2</button></${t.invoker}>
      <${t.content} slot="content">content 2</${t.content}>
      <${t.invoker} slot="invoker"><button>invoker 3</button></${t.invoker}>
      <${t.content} slot="content">content 3</${t.content}>
    </${t.host}>
  `;function v(e){if(e.shadowRoot){let n=e.shadowRoot?.querySelector("slot[name=_accordion]");return n&&n instanceof HTMLSlotElement?n.assignedElements():[]}return[]}function s(e){return v(e).filter(n=>n.classList.contains("invoker"))}function u(e){return v(e).filter(n=>n.classList.contains("content"))}describe("<lion-accordion>",()=>{describe("Accordion",()=>{it("sets expanded to [] by default",async()=>{let e=await i(r);o(e.expanded).to.deep.equal([])}),it("can programmatically set expanded",async()=>{let e=await i(c`
            <${t.host} .expanded=${[1]}>
              <${t.invoker} slot="invoker"><button>invoker 1</button></${t.invoker}>
              <${t.content} slot="content">content 1</${t.content}>
              <${t.invoker} slot="invoker"><button>invoker 2</button></${t.invoker}>
              <${t.content} slot="content">content 2</${t.content}>
            </${t.host}>
          `);o(e.expanded).to.deep.equal([1]),o(Array.from(v(e)).find(n=>n.className==="invoker"&&n.hasAttribute("expanded"))?.textContent).to.equal("invoker 2"),e.expanded=[0],o(Array.from(v(e)).find(n=>n.className==="invoker"&&n.hasAttribute("expanded"))?.textContent).to.equal("invoker 1")}),it("updates expanded with a new array when an invoker is clicked",async()=>{let e=await i(r),n=s(e),a=e.expanded;n[1].firstElementChild?.dispatchEvent(new Event("click")),o(e.expanded).to.not.equal(a)}),it("has [expanded] on current expanded invoker which serves as styling hook",async()=>{let e=await i(r),n=s(e);e.expanded=[0],o(n[0]).to.have.attribute("expanded"),o(n[1]).to.not.have.attribute("expanded"),e.expanded=[1],o(n[0]).to.not.have.attribute("expanded"),o(n[1]).to.have.attribute("expanded")}),it("has [expanded] on current expanded invoker first child which serves as styling hook",async()=>{let e=await i(r),n=s(e);e.expanded=[0],o(n[0].firstElementChild).to.have.attribute("expanded"),o(n[1].firstElementChild).to.not.have.attribute("expanded"),e.expanded=[1],o(n[0].firstElementChild).to.not.have.attribute("expanded"),o(n[1].firstElementChild).to.have.attribute("expanded")}),it("supports [exclusive] attribute, allowing one collapsible to be open at a time",async()=>{let e=await i(c`
            <${t.host} exclusive>
              <${t.invoker} slot="invoker"><button>invoker 1</button></${t.invoker}>
              <${t.content} slot="content">content 1</${t.content}>
              <${t.invoker} slot="invoker"><button>invoker 2</button></${t.invoker}>
              <${t.content} slot="content">content 2</${t.content}>
              <${t.invoker} slot="invoker"><button>invoker 3</button></${t.invoker}>
              <${t.content} slot="content">content 3</${t.content}>
            </${t.host}>
          `),n=Array.from(s(e)).map(a=>a.firstElementChild);n[0].click(),o(n[0]).to.have.attribute("expanded"),o(n[1]).to.not.have.attribute("expanded"),o(n[2]).to.not.have.attribute("expanded"),n[1].click(),o(n[0]).to.not.have.attribute("expanded"),o(n[1]).to.have.attribute("expanded"),o(n[2]).to.not.have.attribute("expanded"),n[2].click(),o(n[0]).to.not.have.attribute("expanded"),o(n[1]).to.not.have.attribute("expanded"),o(n[2]).to.have.attribute("expanded"),e.exclusive=!1,n[0].click(),o(n[0]).to.have.attribute("expanded"),o(n[1]).to.not.have.attribute("expanded"),o(n[2]).to.have.attribute("expanded")}),it('sends event "expanded-changed" for every expanded state change',async()=>{let e=await i(r),n=$.spy();e.addEventListener("expanded-changed",n),e.expanded=[1],o(n).to.have.been.calledOnce}),it("logs warning if unequal amount of invokers and contents",async()=>{let e=$.stub(console,"warn");await i(c`
          <${t.host}>
            <${t.invoker} slot="invoker"><button>invoker</button></${t.invoker}>
            <${t.content} slot="content">content 1</${t.content}>
            <${t.content} slot="content">content 2</${t.content}>
          </${t.host}>
        `),o(e).to.be.calledOnceWithExactly("The amount of invokers (1) doesn't match the amount of contents (2)."),e.restore()}),it('does not select any elements with slot="invoker" and slot="content" inside slotted elements',async()=>{let e=$.stub(console,"warn"),n=await i(c`
            <${t.host}>
              <${t.invoker} slot="invoker">
                <button>invoker 1</button>
                <button slot="invoker">Nested invoker</button>
              </${t.invoker}>
              <${t.invoker} slot="invoker"><button>invoker 2</button></${t.invoker}>
              <${t.content} slot="content">
                content 1
                <p slot="content">Nested content 1</p>
              </${t.content}>
              <${t.content} slot="content">
                content 2
                <p slot="content">Nested content 2</p>
              </${t.content}>
            </${t.host}>
          `),a=Array.from(s(n)),d=Array.from(u(n));o(e.called).to.be.false,o(a.length).to.equal(d.length),e.restore()})}),describe("Accordion navigation",()=>{it("sets focusedIndex to null by default",async()=>{let e=await i(r);o(e.focusedIndex).to.equal(-1)}),it("can programmatically set focusedIndex",async()=>{let e=await i(c`
            <${t.host} .focusedIndex=${1}>
              <${t.invoker} slot="invoker"><button>invoker 1</button></${t.invoker}>
              <${t.content} slot="content">content 1</${t.content}>
              <${t.invoker} slot="invoker"><button>invoker 2</button></${t.invoker}>
              <${t.content} slot="content">content 2</${t.content}>
            </${t.host}>
          `);o(e.focusedIndex).to.equal(1),o(Array.from(s(e)).find(n=>n.firstElementChild?.hasAttribute("focused"))?.textContent).to.equal("invoker 2"),e.focusedIndex=0,o(Array.from(s(e)).find(n=>n.firstElementChild?.hasAttribute("focused"))?.textContent).to.equal("invoker 1")}),it("has [focused] on current focused invoker first child which serves as styling hook",async()=>{let e=await i(r),n=s(e);e.focusedIndex=0,o(n[0]).to.not.have.attribute("focused"),o(n[1]).to.not.have.attribute("focused"),o(n[0].firstElementChild).to.have.attribute("focused"),o(n[1].firstElementChild).to.not.have.attribute("focused"),e.focusedIndex=1,o(n[0]).to.not.have.attribute("focused"),o(n[1]).to.not.have.attribute("focused"),o(n[0].firstElementChild).to.not.have.attribute("focused"),o(n[1].firstElementChild).to.have.attribute("focused")}),it('sends event "focused-changed" for every focused state change',async()=>{let e=await i(r),n=$.spy();e.addEventListener("focused-changed",n),e.focusedIndex=1,o(n).to.have.been.calledOnce}),it("tabbing sets the focusedIndex correctly",async()=>{let e=await i(r),n=s(e);e.focusedIndex=0,o(e.focusedIndex).to.equal(0),n[2].firstElementChild?.dispatchEvent(new Event("focusin")),o(e.focusedIndex).to.equal(2),n[1].firstElementChild?.dispatchEvent(new Event("focusin")),o(e.focusedIndex).to.equal(1)})}),describe("Accordion Contents (slot=content)",()=>{it("are visible when corresponding invoker is expanded",async()=>{let e=await i(r);e.expanded=[0];let n=u(e);await w(()=>k(n[0])&&!k(n[1])),o(n[0]).to.be.visible,o(n[1]).to.be.not.visible,e.expanded=[1],await w(()=>!k(n[0])&&k(n[1])),o(n[0]).to.be.not.visible,o(n[1]).to.be.visible}),it.skip("have a DOM structure that allows them to be animated ",async()=>{})}),describe("User interaction",()=>{it("opens/closes an invoker on click",async()=>{let e=await i(r),n=s(e);n[1].firstElementChild?.dispatchEvent(new Event("click")),o(e.expanded).to.deep.equal([1]),n[1].firstElementChild?.dispatchEvent(new Event("click")),o(e.expanded).to.deep.equal([])}),it("selects a invoker on click",async()=>{let e=await i(r);s(e)[1].firstElementChild?.dispatchEvent(new Event("click")),o(e.focusedIndex).to.equal(1)}),it("opens/closes invoker on [enter] and [space]",async()=>{let e=await i(r);s(e)[0].getElementsByTagName("button")[0].focus(),await E({press:"Enter"}),o(e.expanded).to.deep.equal([0]),await E({press:"Space"}),o(e.expanded).to.deep.equal([])}),it("selects next invoker on [arrow-right] and [arrow-down]",async()=>{let e=await i(r),n=s(e);e.focusedIndex=0,n[0].firstElementChild?.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowRight"})),o(e.focusedIndex).to.equal(1),n[0].firstElementChild?.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowDown"})),o(e.focusedIndex).to.equal(2)}),it("selects previous invoker on [arrow-left] and [arrow-up]",async()=>{let e=await i(c`
            <${t.host} .focusedIndex=${1}>
              <${t.invoker} slot="invoker"><button>invoker 1</button></${t.invoker}>
              <${t.content} slot="content">content 1</${t.content}>
              <${t.invoker} slot="invoker"><button>invoker 2</button></${t.invoker}>
              <${t.content} slot="content">content 2</${t.content}>
              <${t.invoker} slot="invoker"><button>invoker 3</button></${t.invoker}>
              <${t.content} slot="content">content 3</${t.content}>
            </${t.host}>
          `),n=s(e);e.focusedIndex=2,n[2].firstElementChild?.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowLeft"})),o(e.focusedIndex).to.equal(1),n[1].firstElementChild?.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowUp"})),o(e.focusedIndex).to.equal(0)}),it("selects first invoker on [home]",async()=>{let e=await i(c`
            <${t.host} .focusedIndex=${1}>
              <${t.invoker} slot="invoker"><button>invoker 1</button></${t.invoker}>
              <${t.content} slot="content">content 1</${t.content}>
              <${t.invoker} slot="invoker"><button>invoker 2</button></${t.invoker}>
              <${t.content} slot="content">content 2</${t.content}>
            </${t.host}>
          `);s(e)[1].firstElementChild?.dispatchEvent(new KeyboardEvent("keydown",{key:"Home"})),o(e.focusedIndex).to.equal(0)}),it("selects last invoker on [end]",async()=>{let e=await i(r);s(e)[0].firstElementChild?.dispatchEvent(new KeyboardEvent("keydown",{key:"End"})),o(e.focusedIndex).to.equal(2)}),it("stays on last invoker on [arrow-right]",async()=>{let e=await i(c`
            <${t.host} focusedIndex="2">
              <${t.invoker} slot="invoker"><button>invoker 1</button></${t.invoker}>
              <${t.content} slot="content">content 1</${t.content}>
              <${t.invoker} slot="invoker"><button>invoker 2</button></${t.invoker}>
              <${t.content} slot="content">content 2</${t.content}>
              <${t.invoker} slot="invoker"><button>invoker 3</button></${t.invoker}>
              <${t.content} slot="content">content 3</${t.content}>
            </${t.host}>
          `);s(e)[2].firstElementChild?.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowRight"})),o(e.focusedIndex).to.equal(2)}),it("stays on first invoker on [arrow-left]",async()=>{let e=await i(c`
            <${t.host}>
              <${t.invoker} slot="invoker"><button>invoker 1</button></${t.invoker}>
              <${t.content} slot="content">content 1</${t.content}>
              <${t.invoker} slot="invoker"><button>invoker 2</button></${t.invoker}>
              <${t.content} slot="content">content 2</${t.content}>
              <${t.invoker} slot="invoker"><button>invoker 3</button></${t.invoker}>
              <${t.content} slot="content">content 3</${t.content}>
            </${t.host}>
          `);s(e)[0].firstElementChild?.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowLeft"})),o(e.focusedIndex).to.equal(-1)})}),describe("Content distribution",()=>{it("should work with append children",async()=>{let e=await i(r);for(let n=4;n<6;n+=1){let a=document.createElement(f),d=document.createElement("button");a.setAttribute("slot","invoker"),d.innerText=`invoker ${n}`,a.appendChild(d);let l=document.createElement(p);l.setAttribute("slot","content"),l.innerText=`content ${n}`,e.append(a),e.append(l)}e.expanded=[4],await e.updateComplete,o(Array.from(s(e)).find(n=>n.hasAttribute("expanded"))?.textContent).to.equal("invoker 5"),o(Array.from(u(e)).find(n=>n.hasAttribute("expanded"))?.textContent).to.equal("content 5")}),it("should add order style property to each invoker and content",async()=>{let e=await i(r);for(let d=4;d<6;d+=1){let l=document.createElement(f),h=document.createElement("button");l.setAttribute("slot","invoker"),h.innerText=`invoker ${d}`,l.appendChild(h);let x=document.createElement(p);x.setAttribute("slot","content"),x.innerText=`content ${d}`,e.append(l),e.append(x)}await e.updateComplete;let n=Array.from(e.querySelectorAll("[slot=invoker]")),a=Array.from(e.querySelectorAll("[slot=content]"));n.forEach((d,l)=>{let h=a[l];o(d.style.getPropertyValue("order")).to.equal(`${l+1}`),o(h.style.getPropertyValue("order")).to.equal(`${l+1}`)})})}),describe("Accessibility",()=>{it("does not make contents focusable",async()=>{let e=await i(c`
          <${t.host}>
            <${t.invoker} slot="invoker"><button>invoker 1</button></${t.invoker}>
            <${t.content} slot="content">content 1</${t.content}>
            <${t.invoker} slot="invoker"><button>invoker 2</button></${t.invoker}>
            <${t.content} slot="content">content 2</${t.content}>
          </${t.host}>
        `);o(Array.from(v(e)).find(n=>n.classList.contains("content"))).to.not.have.attribute("tabindex"),o(Array.from(v(e)).find(n=>n.classList.contains("content"))).to.not.have.attribute("tabindex")}),describe("Invokers",()=>{it("links ids of content items to invoker first child via [aria-controls]",async()=>{let e=await i(c`
              <${t.host}>
                <${t.invoker} id="h1" slot="invoker"><button>invoker 1</button></${t.invoker}>
                <${t.content} id="p1" slot="content">content 1</${t.content}>
                <${t.invoker} id="h2" slot="invoker"><button>invoker 2</button></${t.invoker}>
                <${t.content} id="p2" slot="content">content 2</${t.content}>
              </${t.host}>
            `),n=s(e),a=u(e);o(n[0].firstElementChild?.getAttribute("aria-controls")).to.equal(a[0].id),o(n[1].firstElementChild?.getAttribute("aria-controls")).to.equal(a[1].id)}),it('adds aria-expanded="false" to invoker when its content is not expanded',async()=>{let e=await i(c`
              <${t.host}>
                <${t.invoker} slot="invoker"><button>invoker</button></${t.invoker}>
                <${t.content} slot="content">content</${t.content}>
              </${t.host}>
            `);o(Array.from(s(e))[0]?.firstElementChild).to.have.attribute("aria-expanded","false")}),it('adds aria-expanded="true" to invoker when its content is expanded',async()=>{let e=await i(c`
              <${t.host}>
                <${t.invoker} slot="invoker"><button>invoker</button></${t.invoker}>
                <${t.content} slot="content">content</${t.content}>
              </${t.host}>
            `);e.expanded=[0],o(Array.from(s(e))[0]?.firstElementChild).to.have.attribute("aria-expanded","true")})}),describe("Contents",()=>{it("adds aria-labelledby referring to invoker ids",async()=>{let e=await i(c`
              <${t.host}>
                <${t.invoker} slot="invoker"><button>invoker 1</button></${t.invoker}>
                <${t.content} slot="content">content 1</${t.content}>
                <${t.invoker} slot="invoker"><button>invoker 2</button></${t.invoker}>
                <${t.content} slot="content">content 2</${t.content}>
              </${t.host}>
            `),n=u(e),a=s(e);o(n[0]).to.have.attribute("aria-labelledby",a[0].firstElementChild?.id),o(n[1]).to.have.attribute("aria-labelledby",a[1].firstElementChild?.id)})})})})}export{T as runAccordionSuite};
