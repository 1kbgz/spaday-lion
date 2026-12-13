import{a as L}from"../../../../chunks/chunk-MM2ULX4C.js";import{a as $}from"../../../../chunks/chunk-IQP4ULSK.js";import{a as D,c as B,d as M}from"../../../../chunks/chunk-NJ43JIU6.js";import"../../../../chunks/chunk-MA6OCSSP.js";import{a as A}from"../../../../chunks/chunk-KSBJSVXJ.js";import"../../../../chunks/chunk-ABPV33IS.js";import"../../../../chunks/chunk-47RFO7VT.js";import"../../../../chunks/chunk-RA3L3DEB.js";import"../../../../chunks/chunk-JK7PRD3U.js";import"../../../../chunks/chunk-G7OXZUGX.js";import"../../../../chunks/chunk-MUI3SEJC.js";import{b as N,k as H}from"../../../../chunks/chunk-D2G323VL.js";import{expect as o,html as r,fixture as z,unsafeStatic as W}from"@open-wc/testing";function m(f,v,u=""){f.dispatchEvent(new KeyboardEvent("keydown",{key:v,code:u})),f.dispatchEvent(new KeyboardEvent("keyup",{key:v,code:u}))}var _=class extends B(H){},S=["menuitem","menuitemcheckbox","menuitemradio","option","treeitem","radio","checkbox"],c=z;function K({classes:f={},tagString:v}={}){let u=$(f?.host,v,_),a=W(u);describe("InteractiveListMixin",()=>{it(`supports items with role="${S.join("|")}"`,async()=>{let t=await c(r`
        <${a} name="foo">
          ${S.map(e=>r` <div role="${e}"></div> `)}
        </${a}>
      `);o(t.listItems.length).to.equal(S.length),S.forEach((e,n)=>{o(t.listItems[n].getAttribute("role")).to.equal(e)})}),it("moves elements to a private [slot=list] for optimal DX and a11y",async()=>{let t=await c(r`
        <${a} name="foo">
          <div role="menuitem" id="item1">Item 1</div>
          <div role="menuitem" id="item2">Item 2</div>
        </${a}>
      `),e=Array.from(t.children).find(l=>l.slot==="list"),n=Array.from(e.children);o(n.includes(t.listItems[0])).to.be.true,o(n.includes(t.listItems[1])).to.be.true}),it("inherits from DisclosureMixin",async()=>{}),describe("Active mode",async()=>{it('supports "activedescendant" pattern',async()=>{let t=await c(r`
        <${a} name="foo" ._activeMode="${"activedescendant"}">
          <div role="menuitem" id="item1">Item 1</div>
          <div role="menuitem" id="item2">Item 2</div>
        </${a}>
      `);t.checkedIndex=0;let e=Array.from(t.children).find(n=>n.slot==="list");o(t.listItems[0].hasAttribute("id")).to.be.true,o(t.listItems[1].hasAttribute("id")).to.be.true,o(e?.hasAttribute("aria-activedescendant")).to.be.false,t.activeIndex=1,o(e?.hasAttribute("aria-activedescendant")).to.be.true}),it('supports "roving-tabindex" pattern',async()=>{let t=await c(r`
          <${a} name="foo" ._activeMode="${"roving-tabindex"}">
            <div role="menuitem" id="item1">Item 1</div>
            <div role="menuitem" id="item2">Item 2</div>
          </${a}>
        `);t.activeIndex=0,o(t.listItems[0].getAttribute("tabindex")).to.equal("0"),o(t.listItems[1].getAttribute("tabindex")).to.equal("-1"),t.activeIndex=1,o(t.listItems[0].getAttribute("tabindex")).to.equal("-1"),o(t.listItems[1].getAttribute("tabindex")).to.equal("0"),t.activeIndex=1,o(document.activeElement).to.equal(t.listItems[1])})}),describe("default selected",()=>{it("sets the checkedIndex to 0 by default when hasNoDefaultSelected is false",async()=>{let t=await c(r`
          <${a}>
            <div role="menuitem" id="item1">Item 1</div>
          </${a}>
        `);t.hasNoDefaultSelected||o(t.checkedIndex).to.equal(0)}),it("sets the checkedIndex to -1 when hasNoDefaultSelected is true",async()=>{let t=await c(r`
          <${a} has-no-default-selected>
            <div role="menuitem" id="item1">Item 1</div>
          </${a}>
        `);o(t.checkedIndex).to.equal(-1)})}),describe("Programmatic interaction",()=>{let t=(e,n)=>r`
        <div role="${n}" id="item${e}">Item ${e}</div>
      `;it('set checked state sets aria-current attribute with role="listitem"',async()=>{let e=await c(r`
          <${a}>
            ${t(1,"listitem")}
            ${t(2,"listitem")}
          </${a}>
        `);e.setCheckedIndex(1);let n=e.listItems[1];o(n.getAttribute("aria-current")).to.equal("true"),e.setCheckedIndex(0),o(n.getAttribute("aria-current")).to.equal("false")}),it('set checked state sets aria-selected attribute with role="option"',async()=>{let e=await c(r`
          <${a}>
            ${t(1,"option")}
            ${t(2,"option")}
          </${a}>
        `),n=e.listItems[1];o(n.getAttribute("aria-selected")).to.equal("false"),e.setCheckedIndex(1),o(n.getAttribute("aria-selected")).to.equal("true"),e.setCheckedIndex(0),o(n.getAttribute("aria-selected")).to.equal("false")}),it('set checked state sets aria-selected attribute with role="treeitem"',async()=>{let e=await c(r`
          <${a}>
            ${t(1,"treeitem")}
            ${t(2,"treeitem")}
          </${a}>
        `);e.setCheckedIndex(1);let n=e.listItems[1];o(n.getAttribute("aria-selected")).to.equal("true"),e.setCheckedIndex(0),o(n.getAttribute("aria-selected")).to.equal("false")}),it('set checked state sets aria-current attribute with role="menuitem"',async()=>{let e=await c(r`
          <${a}>
            ${t(1,"menuitem")}
            ${t(2,"menuitem")}
          </${a}>
        `);e.setCheckedIndex(1);let n=e.listItems[1];o(n.getAttribute("aria-current")).to.equal("true"),e.setCheckedIndex(0),o(n.getAttribute("aria-current")).to.equal("false")}),it('set checked state sets aria-checked attribute with role="menuitemradio"',async()=>{let e=await c(r`
          <${a}>
            ${t(1,"menuitemradio")}
            ${t(2,"menuitemradio")}
          </${a}>
        `);e.setCheckedIndex(1);let n=e.listItems[1];o(n.getAttribute("aria-checked")).to.equal("true"),e.setCheckedIndex(0),o(n.getAttribute("aria-checked")).to.equal("false")}),it('set checked state sets aria-checked attribute with role="menuitemcheckbox"',async()=>{let e=await c(r`
          <${a} multiple>
            ${t(1,"menuitemcheckbox")}
            ${t(2,"menuitemcheckbox")}
          </${a}>
        `);e.setCheckedIndex(1);let n=e.listItems[1];o(n.getAttribute("aria-checked")).to.equal("true"),e.setCheckedIndex(0),o(n.getAttribute("aria-checked")).to.equal("true")}),it('can set checked state to "page" for role="listitem"',async()=>{let e=await c(r`
          <${a}>
            <a role="listitem" id="item1" href="#">Item 1</a>
            <a role="listitem" id="item2" href="#">Item 2</a>
          </${a}>
        `);e.setCheckedIndex(1);let n=e.listItems[1];o(n.getAttribute("aria-current")).to.equal("page"),e.setCheckedIndex(0),o(n.getAttribute("aria-current")).to.equal("false")}),it('can set checked state to "mixed" for role="menuitemcheckbox"',async()=>{let e=await c(r`
          <${a} multiple>
            ${t(1,"menuitemcheckbox")}
            ${t(2,"menuitemcheckbox")}
          </${a}>
        `),n=e.listItems[1];n.mixedState=!0,e.setCheckedIndex(1),o(n.getAttribute("aria-checked")).to.equal("mixed"),e.setCheckedIndex(0),o(n.getAttribute("aria-checked")).to.equal("mixed")}),it("does not allow to set checkedIndex or activeIndex to be out of bound",async()=>{let e=await c(r`
          <${a} has-no-default-selected>
            <div role="menuitem" id="item1">Item 1</div>
          </${a}>
        `);o(()=>{e.checkedIndex=-1,e.checkedIndex=1}).to.not.throw(),o(e.checkedIndex).to.equal(-1)}),it("unsets checked on other options when option becomes checked",async()=>{let e=await c(r`
          <${a}>
            <div role="menuitem" id="item1">Item 1</div>
            <div role="menuitem" id="item2">Item 2</div>
          </${a}>
        `),{listItems:n}=e;e.setCheckedIndex(0),o(n[0].hasAttribute("checked")).to.be.true,o(n[1].hasAttribute("checked")).to.be.false,e.setCheckedIndex(1),o(n[0].hasAttribute("checked")).to.be.false,o(n[1].hasAttribute("checked")).to.be.true})}),it('sets aria-current="page" when the location href matches the item href',async()=>{let e=(await c(r`
        <${a}>
          <div role="menuitem" id="item0">
            <a href="${window.location.href}">Item 0</a>
          </div>
            <div role="menuitem" id="item1">
              <a href="#bar">Item 1</a>
          </div>
        </${a}>
      `)).listItems[0];o(e.getAttribute("aria-current")).to.equal("page")}),describe("api vocabulary (focusgroup)",()=>{let t=r`
        <div role="listitem" id="item-0">
          <button data-invoker>Item 0</button>
        </div>
        <div role="listitem" id="item-1">
          <a href="#baz">Item 1</a>
        </div>
        <div role="listitem" id="item-2">
          <a href="#foobar">Item 2</a>
        </div>
      `;it('uses "block" as the default axis and navigates vertically',async()=>{let e=await c(r`<${a}>${t}</${a}>`);o(e.axis).to.equal("block");let{_listNode:n}=e;e.activeIndex=0,m(n,"ArrowDown"),o(e.activeIndex).to.equal(1),m(n,"ArrowRight"),o(e.activeIndex).to.equal(1)}),it('navigates horizontally on axis="inline"',async()=>{let e=await c(r`<${a} axis="inline">${t}</${a}>`);o(e.axis).to.equal("inline"),o(e.getAttribute("axis")).to.equal("inline");let{_listNode:n}=e;e.activeIndex=0,m(n,"ArrowRight"),o(e.activeIndex).to.equal(1),m(n,"ArrowDown"),o(e.activeIndex).to.equal(1)}),it("reflects the axis property to the attribute",async()=>{let e=await c(r`<${a}>${t}</${a}>`);e.axis="inline",await e.updateComplete,o(e.getAttribute("axis")).to.equal("inline")}),it('wraps around at the first/last item when "wrap" is set',async()=>{let e=await c(r`<${a} wrap>${t}</${a}>`);o(e.wrap).to.be.true;let{_listNode:n}=e;e.activeIndex=2,m(n,"ArrowDown"),o(e.activeIndex).to.equal(0)}),it('does not wrap around when "wrap" is not set',async()=>{let e=await c(r`<${a}>${t}</${a}>`);o(e.wrap).to.be.false;let{_listNode:n}=e;e.activeIndex=2,m(n,"ArrowDown"),o(e.activeIndex).to.equal(2)}),it('applies "wrap" when it changes after the first render',async()=>{let e=await c(r`<${a}>${t}</${a}>`);o(e.wrap).to.be.false,e.wrap=!0,await e.updateComplete,o(e.wrap).to.be.true})}),describe("Interactions",()=>{describe("Keyboard navigation",()=>{it("navigates between items on [ArrowDown] [ArrowUp] keys",async()=>{let t=await c(r`
            <${a}>
              <div role="listitem" id="item-0">
                <button data-invoker>Item 0</button>
              </div>
              <div role="listitem" id="item-1">
                <a href="#baz">Item 1</a>
              </div>
              <div role="listitem" id="item-2">
                <a href="#foobar">Item 2</a>
              </div>
            </${a}>
          `),{_listNode:e}=t;t.activeIndex=0,m(e,"ArrowDown"),o(t.activeIndex).to.be.equal(1),m(e,"ArrowDown"),o(t.activeIndex).to.be.equal(2),m(e,"ArrowUp"),o(t.activeIndex).to.be.equal(1)}),it('navigates between items on [ArrowRight] [ArrowLeft] keys when axis is "inline" and _activeMode="tabbable-disclosure"',async()=>{let t=await c(r`
            <${a} axis="inline">
              <div role="listitem" id="item-0">
                <button data-invoker>Item 0</button>
              </div>
              <div role="listitem" id="item-1">
                <a href="#baz">Item 1</a>
              </div>
              <div role="listitem" id="item-2">
                <a href="#foobar">Item 2</a>
              </div>
            </${a}>
          `);t._activeMode="tabbable-disclosure";let{_listNode:e}=t;t.activeIndex=0,m(e,"ArrowRight"),o(t.activeIndex).to.be.equal(1),m(e,"ArrowRight"),o(t.activeIndex).to.be.equal(2),m(e,"ArrowLeft"),o(t.activeIndex).to.be.equal(1)}),it("stops navigation by default at end of option list",async()=>{let t=await c(r`
            <${a}>
              <div role="listitem" id="item-0">
                <button data-invoker>Item 0</button>
              </div>
              <div role="listitem" id="item-1">
                <a href="#baz">Item 1</a>
              </div>
              <div role="listitem" id="item-2">
                <a href="#foobar">Item 2</a>
              </div>
            </${a}>
          `),{_listNode:e}=t;t.activeIndex=0,m(e,"ArrowUp"),o(t.activeIndex).to.be.equal(0),t.activeIndex=2,m(e,"ArrowDown"),o(t.activeIndex).to.be.equal(2)}),it("navigates to first and last option with [Home] and [End] keys",async()=>{let t=await c(r`
            <${a} axis="inline">
              <div role="listitem" id="item-0">
                <button data-invoker>Item 0</button>
              </div>
              <div role="listitem" id="item-1">
                <a href="#baz">Item 1</a>
              </div>
              <div role="listitem" id="item-2">
                <a href="#foobar">Item 2</a>
              </div>
            </${a}>
          `),{_listNode:e}=t;t.activeIndex=2,m(e,"Home"),o(t.activeIndex).to.equal(0),m(e,"End"),o(t.activeIndex).to.equal(2)}),it("supports CustomElements with a focusableNode",async()=>{class t extends D{static get properties(){return{item:{Object}}}get _focusableNode(){return this.shadowRoot?.querySelector("a")}constructor(){super(),this.item={link:"",title:""}}focus(){this._focusableNode?.focus()}render(){return r`<a href="${this.item.link}">${this.item.title}</a>`}}customElements.define("test-item",t);let e=await c(r`
            <${a} ._activeMode="${"tabbable-disclosure"}">
              <test-item .item="${{link:"#0",title:"item0"}}"></test-item>
              <test-item .item="${{link:"#1",title:"item1"}}"></test-item>
              <test-item .item="${{link:"#2",title:"item2"}}"></test-item>
            </${a}>
          `),{_listNode:n}=e;e.activeIndex=0,m(n,"ArrowDown"),o(e.activeIndex).to.be.equal(1),o(L(e.listItems[1])).to.be.true,m(n,"ArrowDown"),o(e.activeIndex).to.be.equal(2),o(L(e.listItems[2])).to.be.true,m(n,"ArrowUp"),o(e.activeIndex).to.be.equal(1),o(L(e.listItems[1])).to.be.true})})}),describe("Widget extensions",()=>{it("can be extended to [role=listbox]",async()=>{}),it("can be extended to [role=menu]",async()=>{}),it("can be extended to [role=menubar]",async()=>{}),it("can be extended to [role=toolbar]",async()=>{}),it("can be extended to [role=tree]",async()=>{})})})}import{expect as h,fixture as P,html as C,unsafeStatic as U}from"@open-wc/testing";var T=P;function j({classes:f={},tagString:v}={}){let u=U($(f?.host,v,M));describe("LionMenu",()=>{it("sets the correct role to the listNode",async()=>{let t=(await T(C`
        <${u}>
          <div role="listitem" id="item-0">
            <a href="#foo">Item 0</a>
          </div>
          <div role="listitem" id="item-1">
            <a href="#bar">Item 1</a>
          </div>
        </${u}>
      `)).querySelector('[slot="list"]');h(t?.getAttribute("role")).to.equal("menu")}),it("sets the correct role to the listNode when activeMode is tabbable-disclosure",async()=>{let t=(await T(C`
        <${u} ._activeMode=${"tabbable-disclosure"}>
          <div role="listitem" id="item-0">
            <a href="#foo">Item 0</a>
          </div>
          <div role="listitem" id="item-1">
            <a href="#bar">Item 1</a>
          </div>
        </${u}>
      `)).querySelector('[slot="list"]');h(t?.getAttribute("role")).to.equal("list")}),it("sets the correct roles when it is a bar",async()=>{let a=await T(C`
        <${u}>
          <div role="listitem" id="item-0">
            <a href="#foo">Item 0</a>
          </div>
          <div role="listitem" id="item-1">
            <a href="#bar">Item 1</a>
          </div>
        </${u}>
      `);a._listRole="menu",h(a._listRole).to.equal("menu"),h(a.axis).to.equal("block"),a.bar=!0,await a.updateComplete,h(a._listRole).to.equal("menubar"),h(a.axis).to.equal("inline")}),describe("Programmatic interaction",()=>{it("allows groups within one menu level",async()=>{let a=await T(C`
          <${u}>
            <div role="menuitemcheckbox" aria-checked="false">Bold</div>
            <div role="menuitemcheckbox" aria-checked="false">Italic</div>
            <div role="separator"></div>
            <div role="group" aria-label="Text Color">
              <div role="menuitemradio" aria-checked="false">Blue</div>
              <div role="menuitemradio" aria-checked="false">Red</div>
              <div role="menuitemradio" aria-checked="false">Green</div>
            </div>
          </${u}>
        `);a.setCheckedIndex(1);let t=a.listItems[1],e=a.listItems[3];h(t.getAttribute("aria-checked")).to.equal("true"),a.setCheckedIndex(0),h(t.getAttribute("aria-checked")).to.equal("true"),a.setCheckedIndex(3),h(t.getAttribute("aria-checked")).to.equal("true"),h(e.getAttribute("aria-checked")).to.equal("true"),a.setCheckedIndex(4),h(t.getAttribute("aria-checked")).to.equal("true"),h(e.getAttribute("aria-checked")).to.equal("false")})})})}import{expect as s,fixture as X,html as G,unsafeStatic as V,aTimeout as E}from"@open-wc/testing";import{sendMouse as Y,resetMouse as J,sendKeys as b}from"@web/test-runner-commands";import{useFakeTimers as Q}from"sinon";var Z=N`
  [level='2'] > [slot='list'] {
    position: absolute;
    width: 100%;
    left: 0;
    right: 0;
    padding: 1em;
    background-color: white;
    border: 1px solid gray;
    box-sizing: border-box;
  }
`,x={l1:{isBar:!0,hasFullWidthFlyout:!0,openableConfig:{placementMode:"custom",isActivated:!1,inheritsReferenceWidth:"none",elementToFocusOnShow:!0}},l2:{isBar:!1,openableConfig:{placementMode:"custom",hidesOnOutsideClick:!0,hidesOnEscape:!0,inheritsReferenceWidth:"none",elementToFocusOnShow:!0}}};function ee({classes:f={},tagString:v}={}){let u=$(f.host,v,M),a=V(u);describe("LionMenu interactions",()=>{let t=null,e=i=>{let d=i.querySelector("[data-more-button-menu]");return d?getComputedStyle(d).width!=="0px":!1},n=i=>i.querySelector("[data-more-button]"),l=i=>Array.from(i.querySelectorAll('[level="2"]')).some(d=>d.hasAttribute("opened")),y=async i=>{let I=i.querySelector("[data-more-button]")?.parentElement?.previousElementSibling?.querySelector("a");I instanceof HTMLElement&&I.focus(),await E(0)},k=async()=>{await b({down:"Shift"}),await b({press:"Tab"}),await b({up:"Shift"})};function R(i){let{x:d,y:q,height:I}=i.getBoundingClientRect();return{x:Math.floor(d+window.pageXOffset),y:Math.floor(q+window.pageYOffset+I/2)}}let g=async i=>{let d=n(i);if(!d)return;let{x:q,y:I}=R(d);await Y({type:"click",position:[q,I]}),t?.tick(100),await E(0)},F=async i=>{await i.updateComplete,t?.tick(55)},p=async()=>{await E(120)},O=i=>[...Array.from(i.querySelectorAll('[data-more-button-menu] > [role="listitem"]'))],w=async()=>{let d=await X(G`        
        <${a} 
          .itemWrap="${!0}"
          ?data-has-full-width-flyout="${x.l1.hasFullWidthFlyout}"
          .config="${x.l1.openableConfig}"
          .bar="${x.l1.isBar}"
          ._activeMode="${"tabbable-disclosure"}" 
          style="min-width: 170px; max-width: 170px; position:relative"            
        >
          <div role="listitem" id="item1" style="min-width: 50px; max-width: 50px;">
             <button data-invoker>
              Item 1
            </button>
            <${a} 
              .config="${x.l2.openableConfig}"
              .bar="${x.l2.isBar}"
              ._activeMode="${"tabbable-disclosure"}"               
            >
              <div role="listitem" id="item1.1">
                <a href="#">Item 1.1</a>
              </div>
            </${a}>
          </div>
          <div role="listitem" id="item2" style="min-width: 50px; max-width: 50px;">
            <a href="#">Item 2</a>
          </div>
          <div role="listitem" id="item3" style="min-width: 50px; max-width: 50px;">
            <a href="#">Item 3</a>
          </div>
          <div role="listitem" id="item4" style="min-width: 50px; max-width: 50px;">            
            <button data-invoker>
              Item 4
            </button>
            <${a} 
              .config="${x.l2.openableConfig}"
              .bar="${x.l2.isBar}"
              ._activeMode="${"tabbable-disclosure"}" 
            >
              <div role="listitem" id="item4.1">
                <a href="#">Item 4.1</a>
              </div>
            </${a}>
          </div>
          <div slot="more-button" style="min-width: 50px; max-width: 50px;">
            <button>More</button>
          </div>
        </${a}>
        <style>
          ${Z}
        </style>    
      `);return await F(d),d};beforeEach(()=>{t=Q({shouldAdvanceTime:!0})}),afterEach(async()=>{t?.restore(),await J()}),it(`[
          {
            action: 'Click on More button',
            expectation: 'more button menu is shown, l2 menu is hidden'
          },
          {
            action: 'Inside more button menu, click on L1 item that has L2',
            expectation: 'more button menu is hidden, l2 menu is shown'
          },
          {
            action: 'Click on More button',
            expectation: 'more button menu is shown, l2 menu is hidden'
          },
      ]`,async()=>{let i=await w();s(l(i)).to.be.false,await g(i),i.querySelector("#item4 > button")?.click(),await p(),s(e(i)).to.be.false,s(l(i)).to.be.true,await g(i),s(l(i)).to.be.false,s(e(i)).to.be.true}),it(`[
      {
        action: 'Focus last visible L1 item in the main menu',
      },
      {
        action: 'Hit Tab',
        expectation: '
          more button menu is shown,
          the first L1 item in the more button menu is focused,
        '
      },
    ]`,async()=>{let i=await w();await y(i),await b({press:"Tab"}),s(e(i)).to.be.true;let d=O(i)[0];s(d.contains(A())).to.be.true}),it(`[
      {
        action: 'Click on the L1 item that has children in the *main* menu',
        expectation: '
          L2 menu is shown,
        '
      },
      {
        action: 'Click on More button',        
        expectation: '
          L2 menu gets closed,
          More button menu is shown,
        '
      }
    ]`,async()=>{let i=await w();s(l(i)).to.be.false,i.querySelector("#item1 > button")?.click(),await E(0),s(e(i)).to.be.false,s(l(i)).to.be.true,await g(i),s(e(i)).to.be.true,s(l(i)).to.be.false}),it(`[
      {
        action: 'Click on the L1 item that has children in the *main* menu',
        expectation: '
          L2 menu is shown,
        '
      },
      {
        action: 'Hit Tab many times so that the focus goes through all L2 items,
        then focus moves to the next L1 item in the *main* menu and finally reaches 
        the last visible L1 item in the main menu just before the More button',
        expectation: '
          L2 menu stays open,
        '
      },
      {
        action: 'When the Tab stays on the last L1 item before More button
          and then we hit Tab again to get into More button menu',
        expectation: '
          L2 menu from L1 that we clicked at the very first step is closed,
          More button menu is shown
        '
      },
    ]`,async()=>{let i=await w();s(l(i)).to.be.false,i.querySelector("#item1 > button")?.click(),await b({press:"Tab"}),await b({press:"Tab"}),s(l(i)).to.be.true,await b({press:"Tab"}),s(e(i)).to.be.true,s(l(i)).to.be.false}),it(`[
      {
        action: 'Focus last visible L1 item in the main menu',
      },
      {
        action: 'Hit Tab',
        expectation: '
          more button menu is shown,
          the first L1 item in the more button menu is focused,
        '
      },
      {
        action: 'Click on More button',
        expectation: '
          more button menu is hidden
        '
      }
    ]`,async()=>{let i=await w();await y(i),await b({press:"Tab"}),s(e(i)).to.be.true,s(l(i)).to.be.false,await g(i),s(e(i)).to.be.false,s(l(i)).to.be.false}),it(`[
      {
        action: 'Focus last visible L1 item in the main menu',
      },
      {
        action: 'Hit Tab',
        expectation: '
          more button menu is shown,
          the first L1 item in the more button menu is focused,
        '
      },
      {
        action: 'Hit Shift + Tab',
        expectation: '
          more button menu is hidden,
          the last visible L1 item in the main menu is focused,
        '
      },
    ]`,async()=>{let i=await w();await y(i),await b({press:"Tab"}),s(e(i)).to.be.true,s(l(i)).to.be.false,await k(),await p(),s(e(i)).to.be.false,s(l(i)).to.be.false}),it(`[
      {
        action: 'Focus last visible L1 item in the main menu',
      },
      {
        action: 'Hit Tab',
        expectation: '
          more button menu is shown,
          the first L1 item in the more button menu is focused,
        '
      },
      {
        action: 'Focus the L1 item in "More" menu that has children and Hit Enter',
        expectation: '
          more button menu is hidden,
          l2 menu is show,
        '
      },
    ]`,async()=>{let i=await w();await y(i),await b({press:"Tab"}),await b({press:"Tab"}),s(e(i)).to.be.true,s(l(i)).to.be.false,await b({press:"Enter"}),await p(),s(e(i)).to.be.false,s(l(i)).to.be.true}),it(`[
      {
        action: 'Focus last visible L1 item in the main menu',
      },
      {
        action: 'Hit Tab',
        expectation: '
          more button menu is shown,
          the first L1 item in the more button menu is focused,
        '
      },
      {
        action: 'Focus the L1 item in "More" menu that has children and Hit Enter',
        expectation: '
          more button menu is hidden,
          l2 menu is show,
          the PARENT L1 item under the More button is focused, not the first one
        '
      },
      {
        action: 'Hit Shitft + Tab',
        expectation: '
          more button menu is show,
          l2 menu is hidden,
        '
      },
      {
        action: 'Hit Shitft + Tab until we reach the first item in the More button menu',
      },
      {
        action: 'Hit Shift + Tab',
        expectation: '
          more button menu is hidden,
          the last visible L1 item in the main menu is focused,
        '
      },
    ]`,async()=>{let i=await w();await y(i),await b({press:"Tab"}),await b({press:"Tab"}),s(e(i)).to.be.true,s(l(i)).to.be.false,await b({press:"Enter"}),await p(),s(e(i)).to.be.false,s(l(i)).to.be.true,await k(),s(e(i)).to.be.true,s(l(i)).to.be.false;let d=A();s(i?.querySelector("#item4")?.contains(d)&&d instanceof HTMLElement&&i.listItems.includes(d)).to.be.true,await k(),await k(),await p(),s(e(i)).to.be.false,s(l(i)).to.be.false}),it(`[
      {
        action: 'Click on More button',
        expectation: 'more button menu is shown, l2 menu is hidden'
      },
      {
        action: 'Inside more button menu, click on L1 item that has L2',
        expectation: 'more button menu is hidden, l2 menu is shown'
      },
      {
        action: 'Hit Shift + Tab',
        expectation: '
          more button menu is show,
          l2 menu is hidden,
          the parent L1 item under the More button is focused
        '
      }
    ]`,async()=>{let i=await w();await g(i),i.querySelector("#item4 > button")?.click(),await p(),s(e(i)).to.be.false,s(l(i)).to.be.true,await k(),s(e(i)).to.be.true,s(l(i)).to.be.false;let d=A();s(i?.querySelector("#item4")?.contains(d)&&d instanceof HTMLElement&&i.listItems.includes(d)).to.be.true})})}export{K as runInteractiveListMixinSuite,ee as runLionMenuInteractionsSuite,j as runLionMenuSuite};
