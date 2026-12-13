import{a as m,b as x}from"../../../../chunks/chunk-UZK76XQH.js";import{a as f}from"../../../../chunks/chunk-QTL4D3KQ.js";import{a as s}from"../../../../chunks/chunk-J2VZFOXO.js";import{a as g}from"../../../../chunks/chunk-IQP4ULSK.js";import{a as d,b as v}from"../../../../chunks/chunk-ZHQWFPFK.js";import"../../../../chunks/chunk-APGG46IL.js";import"../../../../chunks/chunk-HNG43TKY.js";import{b as q}from"../../../../chunks/chunk-X5F65XKF.js";import"../../../../chunks/chunk-XZBM657I.js";import"../../../../chunks/chunk-5G3K6R3U.js";import"../../../../chunks/chunk-47RFO7VT.js";import"../../../../chunks/chunk-G7OXZUGX.js";import"../../../../chunks/chunk-MUI3SEJC.js";import"../../../../chunks/chunk-D2G323VL.js";import{expect as t,fixture as Y,fixture as A,unsafeStatic as j,waitUntil as B}from"@open-wc/testing";import{sendKeys as r}from"@web/test-runner-commands";import w from"sinon";function S({classes:E={},tagString:k,pageObjects:{host:i=x}={}}={}){let $=g(E.host,k,v),o=j($);function u(y){return y?.getAttribute("title")||y?.getAttribute("aria-label")||y?.getAttribute("label")||y?.querySelector?.("[label]")?.getAttribute("label")||y?.shadowRoot?.querySelector?.("[label]")?.getAttribute("label")||null}afterEach(()=>w.restore()),it("should fire keyboard press events on keyup and not on keydown",async()=>{let y,a=w.spy(),e=()=>y.querySelector("dialog");y=await Y(s`
      <div>
        <button 
          @keyup="${a}" 
          @click="${()=>e()?.showModal()}"
        >
          Open Dialog
        </button>
        <dialog>
          <${o} 
            .selectedDate="${new Date("2000/10/12")}" 
            @user-selected-date-changed="${()=>e()?.close()}"
          >
          </${o}>
        </dialog>
      </div>
    `);let D=y.querySelector("button"),h=y.querySelector($);await h?.updateComplete,D?.focus(),D?.click();let p=()=>h?.shadowRoot?.querySelector(".calendar__day-button[selected]");await B(p),p()?.focus(),await r({press:"ArrowLeft"}),await r({press:"Enter"}),t(a.called).to.equal(!1)});let l=A,M=y=>y?.shadowRoot?.querySelector(".calendar__day-button[selected]"),b=y=>M(y)?.focus();describe("<lion-calendar>",()=>{let y=q();beforeEach(()=>{f()}),describe("Structure",()=>{it("implements BEM structure",async()=>{let a=await l(s`<${o}></${o}>`),e=new i(a);t(e.rootEl).to.exist,t(e.headerEl).to.exist,t(e.previousYearButtonEl).to.exist,t(e.nextYearButtonEl).to.exist,t(e.yearHeadingEl).to.exist,t(e.gridEl).to.exist}),it("has heading with month and year",async()=>{let a=w.useFakeTimers({now:new Date("2000/12/01").getTime()}),e=await l(s`<${o}></${o}>`);t(e.shadowRoot?.querySelector("#year")).dom.to.equal(`
          <h2
            id="year"
            class="calendar__navigation-heading"
            aria-atomic="true"
          >
            2000
          </h2>
        `),t(e.shadowRoot?.querySelector("#month")).dom.to.equal(`
        <h2
          id="month"
          class="calendar__navigation-heading"
          aria-atomic="true"
        >
          December
        </h2>
      `),a.restore()}),it("has previous year button",async()=>{let a=await l(s`<${o} .centralDate=${new Date("2019/11/20")}></${o}>`);t(u(new i(a).previousYearButtonEl)).to.equal("Previous year, November 2018")}),it("has next year button",async()=>{let a=await l(s`<${o} .centralDate=${new Date("2019/11/20")}></${o}>`);t(u(new i(a).nextYearButtonEl)).to.equal("Next year, November 2020")}),it("has previous month button",async()=>{let a=await l(s`<${o} .centralDate=${new Date("2019/11/20")}></${o}>`);t(u(new i(a).previousMonthButtonEl)).to.equal("Previous month, October 2019")}),it("has next month button",async()=>{let a=await l(s`<${o} .centralDate=${new Date("2019/11/20")}></${o}>`);t(u(new i(a).nextMonthButtonEl)).to.equal("Next month, December 2019")})}),describe("Public API",()=>{it('has property "centralDate" that determines currently visible month',async()=>{let a=new i(await l(s`
            <${o} .centralDate="${new Date("2014/05/15")}"></${o}>
          `));t(a.activeMonth).to.equal("May"),t(a.activeYear).to.equal("2014")}),it('sets "centralDate" to today by default',async()=>{let a=w.useFakeTimers({now:new Date("2013/03/15").getTime()}),e=await l(s`<${o}></${o}>`),n=new i(e);t(d(e.centralDate,new Date)).to.be.true,t(n.activeMonth).to.equal("March"),t(n.activeYear).to.equal("2013"),a.restore()}),it('determines the date focusable with keyboard from "centralDate"',async()=>{let a=new i(await l(s`
            <${o} .centralDate="${new Date("2017/07/05")}"></${o}>
          `));t(a.checkForAllDayObjs(e=>e.buttonEl.getAttribute("tabindex")==="0",e=>e===5)).to.be.true,t(a.checkForAllDayObjs(e=>e.buttonEl.getAttribute("tabindex")==="-1",e=>e!==5)).to.be.true}),it('has property "selectedDate" for the selected date',async()=>{let a=await l(s`
          <${o} .selectedDate="${new Date("2019/06/15")}"></${o}>
        `),e=new i(a);t(e.getDayObj(15).isSelected).to.equal(!0),t(e.getDayObj(16).isSelected).to.equal(!1),t(e.getDayObj(14).isSelected).to.equal(!1),a.selectedDate=new Date("2019/06/16"),await a.updateComplete,t(e.getDayObj(15).isSelected).to.equal(!1)}),it('gives priority to "centralDate" to display the month when "selectedDate" is also defined',async()=>{let a=new i(await l(s`
            <${o}
              .centralDate="${new Date("2018/06/01")}"
              .selectedDate="${new Date("2018/07/15")}"
            ></${o}>
          `));t(a.activeMonth).to.equal("June"),t(a.activeYear).to.equal("2018")}),it('changes "centralDate" from default to "selectedDate" on first render if no other custom "centralDate" is provided',async()=>{let a=w.useFakeTimers({now:new Date("2010/01/01").getTime()}),e=await l(s`
          <${o} .selectedDate="${new Date("2016/10/20")}"></${o}>
        `),n=new i(e);t(d(e.centralDate,new Date("2016/10/20"))).to.be.true,t(n.activeMonth).to.equal("October"),t(n.activeYear).to.equal("2016"),a.restore()}),it('does not change "centralDate" to "selectedDate" when new date is provided programmatically',async()=>{let a=await l(s`
          <${o}
            .centralDate="${new Date("2018/06/01")}"
            .selectedDate="${new Date("2018/06/02")}"
          ></${o}>
        `);t(d(a.centralDate,new Date("2018/06/01"))).to.be.true,a.selectedDate=new Date("2018/06/03"),await a.updateComplete,t(d(a.centralDate,new Date("2018/06/01"))).to.be.true}),it('does not set "selectedDate" by default',async()=>{let a=await l(s`<${o}></${o}>`),e=new i(a),n=new Date;t(a.selectedDate).to.equal(void 0),t(e.getDayObj(n.getDate()).isSelected).to.equal(!1)}),it('allows to reset "selectedDate"',async()=>{let a=await l(s`
          <${o} .selectedDate="${new Date("2019/06/15")}"></${o}>
        `),e=new i(a);a.selectedDate=void 0,await a.updateComplete,t(e.selectedDayObj).to.be.undefined}),it('recalculates "centralDate" when "selectedDate" is reset',async()=>{let a=await l(s`
          <${o} .selectedDate="${new Date("2019/06/15")}"></${o}>
        `),e=new i(a);a.selectedDate=void 0,await a.updateComplete,t(e.selectedDayObj).to.be.undefined,t(d(a.centralDate,new Date("2019/06/15"))).to.be.true}),it('sends event "user-selected-date-changed" when user selects a date via mouse',async()=>{let a=w.spy(),e=await l(s`
          <${o}
            .selectedDate="${new Date("2000/12/12")}"
            @user-selected-date-changed="${a}"
          ></${o}>
        `),n=new i(e);t(a.called).to.equal(!1),n.getDayEl(15).click(),await e.updateComplete,t(a.calledOnce).to.equal(!0),t(d(a.args[0][0].detail.selectedDate,new Date("2000/12/15"))).to.equal(!0)}),it(`doesn't send event "user-selected-date-changed" when user selects a disabled date via mouse`,async()=>{let a=w.spy(),n=await l(s`
          <${o}
            .selectedDate="${new Date("2000/12/12")}"
            @user-selected-date-changed="${a}"
            .disableDates=${D=>D.getDate()===15}
          ></${o}>
        `);new i(n).getDayEl(15).click(),await n.updateComplete,t(a.called).to.equal(!1),t(d(n.selectedDate,new Date("2000/12/12"))).to.be.true}),it.skip('sends event "user-selected-date-changed" when user selects a date via [Enter]',async()=>{let a=w.spy(),e=await l(s`
          <${o}
            .selectedDate="${new Date("2000/10/12")}"
            @user-selected-date-changed="${a}"
          ></${o}>
        `),n=new i(e);e.__contentWrapperElement?.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowLeft"})),await e.updateComplete,t(n.activeMonth).to.equal("October"),t(n.activeYear).to.equal("2000"),t(n.focusedDayObj?.monthday).to.equal(11),e.__contentWrapperElement?.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter"})),await e.updateComplete,t(d(e.selectedDate,new Date("2000/10/11"))).to.be.true,t(a.called).to.equal(!0)}),it(`doesn't send event "user-selected-date-changed" when user selects a disabled date via [Enter]`,async()=>{let a=w.spy(),e=await l(s`
          <${o}
            .selectedDate="${new Date("2000/10/12")}"
            .minDate="${new Date("2000/10/12")}"
            @user-selected-date-changed="${a}"
          ></${o}>
        `),n=new i(e);b(e),await r({press:"ArrowLeft"}),await e.updateComplete,t(n.activeMonth).to.equal("October"),t(n.activeYear).to.equal("2000"),t(n.focusedDayObj?.monthday).to.equal(11),await r({press:"Enter"}),await e.updateComplete,t(d(e.selectedDate,new Date("2000/10/12"))).to.be.true,t(a.called).to.equal(!1)}),it("exposes focusedDate getter",async()=>{let a=await l(s`
          <${o} .centralDate="${new Date("2019/06/01")}"></${o}>
        `),e=new i(a);t(a.focusedDate).to.be.null,e.getDayEl(15).click(),t(d(a.focusedDate,new Date("2019/06/15"))).to.equal(!0)}),it("has a focusDate() method to focus an arbitrary date",async()=>{let a=await l(s`<${o}></${o}>`),e=new i(a);await a.focusDate(new Date("2016/06/10")),t(d(a.focusedDate,new Date("2016/06/10"))).to.be.true,t(e.getDayObj(10).isFocused).to.be.true}),it("has a focusCentralDate() method to focus the central date",async()=>{let a=await l(s`
          <${o}
            .centralDate="${new Date("2015/12/02")}"
            .selectedDate="${new Date("2015/12/04")}"
          ></${o}>
        `),e=new i(a);a.focusCentralDate(),t(d(a.focusedDate,new Date("2015/12/02"))).to.be.true,t(e.getDayObj(2).isFocused).to.be.true}),it("has a focusSelectedDate() method to focus the selected date",async()=>{let a=await l(s`
          <${o}
            .centralDate="${new Date("2014/07/05")}"
            .selectedDate="${new Date("2014/07/07")}"
          ></${o}>
        `),e=new i(a);await a.focusSelectedDate(),t(d(a.focusedDate,new Date("2014/07/07"))).to.be.true,t(e.getDayObj(7).isFocused).to.be.true}),it("has a initCentralDate() method for external contexts like datepickers",async()=>{let a=new Date("2014/07/05"),e=new Date("2014/07/07"),n=await l(s`<${o}
            .centralDate="${a}"
            .selectedDate="${e}"
          ></${o}>`);t(n.selectedDate).to.equal(e),t(n.centralDate).to.equal(a);let c=new Date("2015/07/05");n.selectedDate=c,n.initCentralDate(),t(n.centralDate).to.equal(c),n.selectedDate=void 0,n.initCentralDate(),t(n.centralDate).to.equal(a)}),describe("Enabled Dates",()=>{it('disables all days before "minDate" property',async()=>{let a=await l(s`
            <${o}
              .selectedDate="${new Date("2000/12/31")}"
              .minDate="${new Date("2000/12/09")}"
            >
            </${o}>
          `),e=new i(a);t(e.getDayObj(15).isDisabled).to.equal(!1),e.dayEls.forEach((n,c)=>{let D=c<8;t(new m(n).isDisabled).to.equal(D)})}),it('disables all days after "maxDate" property',async()=>{let a=await l(s`
            <${o}
              .selectedDate="${new Date("2000/12/01")}"
              .maxDate="${new Date("2000/12/09")}"
            >
            </${o}>
          `),e=new i(a);t(e.getDayObj(5).isDisabled).to.equal(!1),e.dayEls.forEach((n,c)=>{let D=c>8;t(new m(n).isDisabled).to.equal(D)})}),it("disables a date with disableDates function",async()=>{let e=await l(s`
            <${o}
              .selectedDate="${new Date("2000/12/01")}"
              .disableDates=${c=>c.getDate()===15}
            ></${o}>
          `),n=new i(e);n.dayEls.forEach((c,D)=>{let h=D===14;t(new m(c).isDisabled).to.equal(h)}),e.selectedDate=new Date("2000/11/01"),await e.updateComplete,n.dayEls.forEach((c,D)=>{let h=D===14;t(new m(c).isDisabled).to.equal(h)})}),it('does not prevent initializing "centralDate" from "selectedDate" when today is disabled',async()=>{let a=w.useFakeTimers({now:new Date("2019/06/03").getTime()}),e=await l(s`
            <${o}
              .selectedDate="${new Date("2001/01/08")}"
              .disableDates=${c=>c.getDate()===3}
            ></${o}>
          `),n=new i(e);t(d(e.centralDate,new Date("2001/01/08"))).to.be.true,t(n.activeMonth).to.equal("January"),t(n.activeYear).to.equal("2001"),a.restore()}),it("requires the user to set an appropriate centralDate even when minDate and maxDate are equal",async()=>{let a=w.useFakeTimers({now:new Date("2019/06/03").getTime()}),e=await l(s`
            <${o}
              .minDate="${new Date("2019/07/03")}"
              .maxDate="${new Date("2019/07/03")}"
            ></${o}>
          `),n=await l(s`
            <${o}
              .centralDate="${new Date("2019/07/03")}"
              .minDate="${new Date("2019/07/03")}"
              .maxDate="${new Date("2019/07/03")}"
            ></${o}>
          `);a.restore(),t(d(e.centralDate,new Date("2019/07/03"))).to.be.true,t(d(n.centralDate,new Date("2019/07/03"))).to.be.true}),describe("Normalization",()=>{it("normalizes all generated dates",async()=>{function a(n){return n.getHours()===0&&n.getMinutes()===0&&n.getSeconds()===0}let e=await l(s`<${o}></${o}>`);t(a(e.centralDate)).to.be.true}),it("normalizes dates in date comparisons",async()=>{let c=await l(s`
              <${o}
                .selectedDate="${new Date("2000-11-04T03:00:00")}"
                .minDate="${new Date("2000-11-02T04:00:00")}"
                .maxDate="${new Date("2000-11-29T02:00:00")}"
              ></${o}>
            `),D=new i(c);t(D.getDayObj(29).isDisabled).to.equal(!1),t(D.getDayObj(30).isDisabled).to.equal(!0),t(D.getDayObj(2).isDisabled).to.equal(!1),t(D.getDayObj(1).isDisabled).to.equal(!0)})})})}),describe("Calendar navigation",()=>{describe("Title",()=>{it("contains secondary title displaying the current month and year in focus",async()=>{let a=await l(s`<${o}
           
            .selectedDate="${new Date("2000/12/12")}"
          ></${o}>`),e=new i(a);t(e.activeMonth).to.equal("December"),t(e.activeYear).to.equal("2000")}),it("updates the secondary title when the displayed month/year changes",async()=>{let a=await l(s`<${o} .centralDate="${new Date("2000/12/12")}"></${o}>`),e=new i(a);a.centralDate=new Date("1999/10/12"),await a.updateComplete,t(e.activeMonth).to.equal("October"),t(e.activeYear).to.equal("1999")}),describe("Accessibility",()=>{it('has aria-atomic="true" set on the secondary title',async()=>{let a=new i(await l(s`<${o}></${o}>`));t(a.monthHeadingEl?.getAttribute("aria-atomic")).to.equal("true")})})}),describe("Navigation",()=>{describe("finding enabled dates",()=>{it("has helper for `findNextEnabledDate()`, `findPreviousEnabledDate()`, `findNearestEnabledDate()`",async()=>{let a=await l(s`
              <${o}
                .selectedDate="${new Date("2001/01/02")}"
                .disableDates=${n=>n.getDate()===3||n.getDate()===4}
              ></${o}>
            `),e=new i(a);a.focusDate(a.findNextEnabledDate()),await a.updateComplete,t(e.focusedDayObj?.monthday).to.equal(5),a.focusDate(a.findPreviousEnabledDate()),await a.updateComplete,t(e.focusedDayObj?.monthday).to.equal(2),a.focusDate(a.findNearestEnabledDate()),await a.updateComplete,t(e.focusedDayObj?.monthday).to.equal(1)}),it('future dates take precedence over past dates when "distance" between dates is equal',async()=>{let a=w.useFakeTimers({now:new Date("2000/12/15").getTime()}),e=await l(s`
              <${o}
                .disableDates="${c=>c.getDate()===15}"
              ></${o}>
            `);e.focusDate(e.findNearestEnabledDate(new Date)),await e.updateComplete;let n=new i(e);t(n.centralDayObj?.monthday).to.equal(16),a.restore()}),it("will search 750 days in the past",async()=>{let a=w.useFakeTimers({now:new Date("2000/12/15").getTime()}),e=await l(s`
              <${o}
                .disableDates="${n=>n.getFullYear()>1998}"
              ></${o}>
            `);e.focusDate(e.findNearestEnabledDate(new Date)),await e.updateComplete,t(e.centralDate.getFullYear()).to.equal(1998),t(e.centralDate.getMonth()).to.equal(11),t(e.centralDate.getDate()).to.equal(31),a.restore()}),it("will search 750 days in the future",async()=>{let a=w.useFakeTimers({now:new Date("2000/12/15").getTime()}),e=await l(s`
              <${o}
                .disableDates="${n=>n.getFullYear()<2002}"
              ></${o}>
            `);e.focusDate(e.findNearestEnabledDate(new Date)),await e.updateComplete,t(e.centralDate.getFullYear()).to.equal(2002),t(e.centralDate.getMonth()).to.equal(0),t(e.centralDate.getDate()).to.equal(1),a.restore()}),it("throws if no available date can be found within +/- 750 days",async()=>{let a=await l(s`
              <${o}
                .disableDates="${e=>e.getFullYear()<2002}"
              ></${o}>
            `);t(()=>{a.findNextEnabledDate(new Date("1900/01/01"))}).to.throw(Error,"Could not find a selectable date within +/- 750 day for 1900/1/1")})}),describe("Year",()=>{it("has a button for navigation to previous year",async()=>{let a=await l(s`<${o} .selectedDate="${new Date("2001/01/01")}"></${o}>`),e=new i(a);t(e.previousYearButtonEl).not.to.equal(null),t(e.activeMonth).to.equal("January"),t(e.activeYear).to.equal("2001"),e.previousYearButtonEl.click(),await a.updateComplete,t(e.activeMonth).to.equal("January"),t(e.activeYear).to.equal("2000"),e.previousYearButtonEl.click(),await a.updateComplete,t(e.activeMonth).to.equal("January"),t(e.activeYear).to.equal("1999")}),it("has a button for navigation to next year",async()=>{let a=await l(s`<${o} .selectedDate="${new Date("2000/12/12")}"></${o}>`),e=new i(a);t(e.nextYearButtonEl).not.to.equal(null),t(e.activeMonth).to.equal("December"),t(e.activeYear).to.equal("2000"),e.nextYearButtonEl.click(),await a.updateComplete,t(e.activeMonth).to.equal("December"),t(e.activeYear).to.equal("2001"),e.nextYearButtonEl.click(),await a.updateComplete,t(e.activeMonth).to.equal("December"),t(e.activeYear).to.equal("2002")}),it("disables previousYearButton and nextYearButton based on disabled days accordingly",async()=>{let a=await l(s`
              <${o} .selectedDate="${new Date("2000/06/12")}"></${o}>
            `),e=new i(a);t(e.activeMonth).to.equal("June"),t(e.activeYear).to.equal("2000"),t(e.previousYearButtonEl?.hasAttribute("disabled")).to.equal(!1),t(e.nextYearButtonEl?.hasAttribute("disabled")).to.equal(!1),a.minDate=new Date("2000/01/01"),a.maxDate=new Date("2000/12/31"),await a.updateComplete,t(e.previousYearButtonEl?.hasAttribute("disabled")).to.equal(!0),t(e.nextYearButtonEl?.hasAttribute("disabled")).to.equal(!0),e.previousYearButtonEl.click(),await a.updateComplete,t(e.activeMonth).to.equal("June"),t(e.activeYear).to.equal("2000"),a.minDate=new Date("1999/12/31"),a.maxDate=new Date("2001/01/01"),await a.updateComplete,t(e.previousYearButtonEl?.hasAttribute("disabled")).to.equal(!1),t(e.nextYearButtonEl?.hasAttribute("disabled")).to.equal(!1)}),it("sets label to correct month previousYearButton and nextYearButton based on disabled days accordingly",async()=>{let a=await l(s`
              <${o} .selectedDate="${new Date("2000/06/12")}"></${o}>
            `),e=new i(a);a.minDate=new Date("1999/07/12"),a.maxDate=new Date("2001/05/12"),await a.updateComplete,t(e.previousYearButtonEl?.hasAttribute("disabled")).to.equal(!1),t(u(e.previousYearButtonEl)).to.equal("Previous year, July 1999"),t(e.nextYearButtonEl?.hasAttribute("disabled")).to.equal(!1),t(u(e.nextYearButtonEl)).to.equal("Next year, May 2001")})}),describe("Month",()=>{it("has a button for navigation to previous month",async()=>{let a=await l(s`<${o} .selectedDate="${new Date("2001/01/01")}"></${o}>`),e=new i(a);t(e.previousMonthButtonEl).not.to.equal(null),t(e.activeMonth).to.equal("January"),t(e.activeYear).to.equal("2001"),e.previousMonthButtonEl.click(),await a.updateComplete,t(e.activeMonth).to.equal("December"),t(e.activeYear).to.equal("2000"),e.previousMonthButtonEl.click(),await a.updateComplete,t(e.activeMonth).to.equal("November"),t(e.activeYear).to.equal("2000")}),it("has a button for navigation to next month",async()=>{let a=await l(s`<${o} .selectedDate="${new Date("2000/12/12")}"></${o}>`),e=new i(a);t(e.nextMonthButtonEl).not.to.equal(null),t(e.activeMonth).to.equal("December"),t(e.activeYear).to.equal("2000"),e.nextMonthButtonEl.click(),await a.updateComplete,t(e.activeMonth).to.equal("January"),t(e.activeYear).to.equal("2001"),e.nextMonthButtonEl.click(),await a.updateComplete,t(e.activeMonth).to.equal("February"),t(e.activeYear).to.equal("2001")}),it("disables previousMonthButton and nextMonthButton based on disabled days accordingly",async()=>{let a=await l(s`
              <${o} .selectedDate="${new Date("2000/12/12")}"></${o}>
            `),e=new i(a);t(e.activeMonth).to.equal("December"),t(e.activeYear).to.equal("2000"),t(e.previousMonthButtonEl?.hasAttribute("disabled")).to.equal(!1),t(e.nextMonthButtonEl?.hasAttribute("disabled")).to.equal(!1),a.minDate=new Date("2000/12/01"),a.maxDate=new Date("2000/12/31"),await a.updateComplete,t(e.previousMonthButtonEl?.hasAttribute("disabled")).to.equal(!0),t(e.nextMonthButtonEl?.hasAttribute("disabled")).to.equal(!0),e.previousMonthButtonEl.click(),await a.updateComplete,t(e.activeMonth).to.equal("December"),t(e.activeYear).to.equal("2000"),e.previousMonthButtonEl.click(),await a.updateComplete,t(e.activeMonth).to.equal("December"),t(e.activeYear).to.equal("2000")}),it("handles switch to previous month when dates are disabled",async()=>{let a=w.useFakeTimers({now:new Date("2000/12/15").getTime()}),e=await l(s`<${o}></${o}>`),n=new i(e);t(n.activeMonth).to.equal("December"),t(n.activeYear).to.equal("2000"),e.minDate=new Date("2000/11/20"),await e.updateComplete,t(n.previousMonthButtonEl?.hasAttribute("disabled")).to.equal(!1),t(d(e.centralDate,new Date("2000/12/15"))).to.be.true,n.previousMonthButtonEl.click(),await e.updateComplete,t(n.activeMonth).to.equal("November"),t(n.activeYear).to.equal("2000"),t(d(e.centralDate,new Date("2000/11/15"))).to.be.true,a.restore()}),it("handles switch to next month when dates are disabled",async()=>{let a=w.useFakeTimers({now:new Date("2000/12/15").getTime()}),e=await l(s`<${o}></${o}>`),n=new i(e);t(n.activeMonth).to.equal("December"),t(n.activeYear).to.equal("2000"),e.maxDate=new Date("2001/01/10"),await e.updateComplete,t(n.nextMonthButtonEl?.hasAttribute("disabled")).to.equal(!1),t(d(e.centralDate,new Date("2000/12/15"))).to.be.true,n.nextMonthButtonEl.click(),await e.updateComplete,t(n.activeMonth).to.equal("January"),t(n.activeYear).to.equal("2001"),t(d(e.centralDate,new Date("2001/01/15"))).to.be.true,a.restore()}),it("supports navigating from larger months to smaller ones (day counts)",async()=>{let e=await l(s`
              <${o} .centralDate="${new Date("2019/08/31")}"> </${o}>
            `),n=new i(e);n.nextMonthButtonEl.click(),await e.updateComplete,t(n.activeMonth).to.equal("September"),t(n.activeYear).to.equal("2019"),t(n.centralDayObj?.el).dom.to.equal(`
              <div
                class="calendar__day-button"
                aria-disabled="false"
                role="button"
                tabindex="0"
                aria-pressed="false"
                past=""
                current-month="">
                <span class="calendar__day-button__text">
                  30
                </span>
                <span class="u-sr-only">
                  September 2019 Monday
                </span>
              </div>
            `)})}),describe("Accessibility",()=>{it("navigate buttons have a aria-label and title attribute with accessible label",async()=>{let a=await l(s`
              <${o} .selectedDate="${new Date("2000/12/12")}"></${o}>
            `),e=new i(a);t(u(e.previousMonthButtonEl)).to.equal("Previous month, November 2000"),t(u(e.previousMonthButtonEl)).to.equal("Previous month, November 2000"),t(u(e.nextMonthButtonEl)).to.equal("Next month, January 2001"),t(u(e.nextMonthButtonEl)).to.equal("Next month, January 2001"),t(u(e.previousYearButtonEl)).to.equal("Previous year, December 1999"),t(u(e.previousYearButtonEl)).to.equal("Previous year, December 1999"),t(u(e.nextYearButtonEl)).to.equal("Next year, December 2001"),t(u(e.nextYearButtonEl)).to.equal("Next year, December 2001")}),it("disables a date with disableDates function provide a correct message",async()=>{let e=await l(s`
              <${o}
                .selectedDate="${new Date("2000/12/01")}"
                .disableDates=${c=>c.getDate()===15}
              ></${o}>
            `),n=new i(e);t(n.getDayObj(15).isDisabled).to.equal(!0),t(n.getDayObj(15).el).dom.to.equal(`
              <div
                class="calendar__day-button"
                aria-disabled="true"
                role="button"
                tabindex="-1"
                aria-pressed="false"
                past=""
                current-month="">
                <span class="calendar__day-button__text">
                  15
                </span>
                <span class="u-sr-only">
                  December 2000 Friday This date is unavailable. Please choose another date.
                </span>
              </div>
            `)}),it('disables days before "minDate" property provide a correct message',async()=>{let a=await l(s`
              <${o}
                .selectedDate="${new Date("2000/12/31")}"
                .minDate="${new Date("2000/12/09")}"
              >
              </${o}>
            `),e=new i(a);t(e.getDayObj(1).isDisabled).to.equal(!0),t(e.getDayObj(1).el).dom.to.equal(`
              <div
                class="calendar__day-button"
                aria-disabled="true"
                role="button"
                tabindex="-1"
                aria-pressed="false"
                past=""
                current-month="">
                <span class="calendar__day-button__text">
                  1
                </span>
                <span class="u-sr-only">
                  December 2000 Friday This date is unavailable. Earliest available date is 9 December 2000. Please choose another date.
                </span>
              </div>
            `)}),it('disables days after "maxDate" property provide a correct message',async()=>{let a=await l(s`
              <${o}
                .selectedDate="${new Date("2000/12/31")}"
                .maxDate="${new Date("2000/12/09")}"
              >
              </${o}>
            `),e=new i(a);t(e.getDayObj(30).isDisabled).to.equal(!0),t(e.getDayObj(30).el).dom.to.equal(`
              <div
                class="calendar__day-button"
                aria-disabled="true"
                role="button"
                tabindex="-1"
                aria-pressed="false"
                past=""
                current-month="">
                <span class="calendar__day-button__text">
                  30
                </span>
                <span class="u-sr-only">
                  December 2000 Saturday This date is unavailable. Latest available date is 9 December 2000. Please choose another date.
                </span>
              </div>
            `)})})})}),describe("Calendar body (months view)",()=>{it("renders the days of the week as table headers",async()=>{let a=await l(s`<${o}
            .firstDayOfWeek=${0}
            .selectedDate="${new Date("2000/12/12")}"
          ></${o}>`),e=new i(a);t(e.weekdayHeaderEls.map(n=>n.textContent?.trim())).to.deep.equal(["Sun","Mon","Tue","Wed","Thu","Fri","Sat"])}),describe("Day view",()=>{it('adds "today" attribute if date is today',async()=>{let a=w.useFakeTimers({now:new Date("2000/12/15").getTime()}),e=await l(s`<${o}></${o}>`),n=new i(e);t(n.getDayEl(15).hasAttribute("today")).to.be.true,t(n.checkForAllDayObjs(c=>c.isToday,[15])).to.equal(!0),a.restore()}),it('adds "selected" attribute to the selected date',async()=>{let a=await l(s`<${o} .selectedDate="${new Date("2000/12/12")}"></${o}>`),e=new i(a);t(e.checkForAllDayObjs(n=>n.el.hasAttribute("selected"),[12])).to.equal(!0),a.selectedDate=new Date("2000/12/15"),await a.updateComplete,t(e.checkForAllDayObjs(n=>n.el.hasAttribute("selected"),[15])).to.equal(!0)}),it('adds aria-disabled="true" attribute to disabled dates',async()=>{let a=w.useFakeTimers({now:new Date("2000/12/15").getTime()}),e=await l(s`
            <${o}
              .selectedDate="${new Date("2000/12/10")}"
              .minDate="${new Date("2000/12/03")}"
              .maxDate="${new Date("2000/12/29")}"
            >
            </${o}>
          `),n=new i(e);t(n.checkForAllDayObjs(c=>c.el.getAttribute("aria-disabled")==="true",[1,2,30,31])).to.equal(!0),a.restore()})}),describe("User Interaction",()=>{describe("Keyboard Navigation",()=>{it('focused day is reachable via tab (tabindex="0")',async()=>{let a=await l(s`
              <${o} .selectedDate="${new Date("2000/12/12")}"></${o}>
            `),e=new i(a);t(e.checkForAllDayObjs(n=>n.buttonEl.getAttribute("tabindex")==="0",[12])).to.equal(!0)}),it('non focused days are not reachable via tab (have tabindex="-1")',async()=>{let a=await l(s`
              <${o} .selectedDate="${new Date("2000/12/12")}"></${o}>
            `),e=new i(a);t(e.checkForAllDayObjs(n=>n.buttonEl.getAttribute("tabindex")==="-1",n=>n!==12)).to.equal(!0)}),it("blocks navigation to disabled days",async()=>{let a=await l(s`
              <${o}
                .selectedDate="${new Date("2000/12/31")}"
                .minDate="${new Date("2000/12/09")}"
              >
              </${o}>
            `),e=new i(a);t(e.checkForAllDayObjs(n=>n.buttonEl.getAttribute("tabindex")==="-1",n=>n<9)).to.equal(!0)}),it("navigates through months with [pageup] [pagedown] keys",async()=>{let a=await l(s`
              <${o} .selectedDate="${new Date("2001/01/02")}"></${o}>
            `),e=new i(a);t(e.activeMonth).to.equal("January"),t(e.activeYear).to.equal("2001"),b(a),await r({press:"PageUp"}),await a.updateComplete,t(e.activeMonth).to.equal("December"),t(e.activeYear).to.equal("2000"),await r({press:"PageDown"}),await a.updateComplete,t(e.activeMonth).to.equal("January"),t(e.activeYear).to.equal("2001")}),it("navigates through years with [alt + pageup] [alt + pagedown] keys",async()=>{let a=await l(s`
              <${o} .selectedDate="${new Date("2001/01/02")}"></${o}>
            `);b(a);let e=new i(a);t(e.activeMonth).to.equal("January"),t(e.activeYear).to.equal("2001"),await r({down:"Alt"}),await r({press:"PageDown"}),await r({up:"Alt"}),await a.updateComplete,b(a),t(e.activeMonth).to.equal("January"),t(e.activeYear).to.equal("2002"),await r({down:"Alt"}),await r({press:"PageUp"}),await r({up:"Alt"}),await a.updateComplete,t(e.activeMonth).to.equal("January"),t(e.activeYear).to.equal("2001")}),describe("Arrow keys",()=>{it("navigates (sets focus) to next row item via [arrow down] key",async()=>{let a=await l(s`
                <${o} .selectedDate="${new Date("2001/01/02")}"></${o}>
              `),e=new i(a);b(a),await r({press:"ArrowDown"}),await a.updateComplete,t(e.focusedDayObj?.monthday).to.equal(9)}),it("navigates (sets focus) to previous row item via [arrow up] key",async()=>{let a=await l(s`
                <${o} .selectedDate="${new Date("2001/01/02")}"></${o}>
              `),e=new i(a);b(a),await r({press:"ArrowUp"}),await a.updateComplete,t(e.focusedDayObj?.monthday).to.equal(26)}),it("navigates (sets focus) to previous column item via [arrow left] key",async()=>{let a=await l(s`
                <${o} .selectedDate="${new Date("2000/12/12")}"></${o}>
              `),e=new i(a);b(a),await r({press:"ArrowLeft"}),await a.updateComplete,t(e.focusedDayObj?.monthday).to.equal(11)}),it("navigates (sets focus) to next column item via [arrow right] key",async()=>{let a=await l(s`
                <${o} .selectedDate="${new Date("2000/12/12")}"></${o}>
              `),e=new i(a);b(a),await r({press:"ArrowRight"}),await a.updateComplete,t(e.focusedDayObj?.monthday).to.equal(13)}),it("navigates (sets focus) to next column item via [arrow right] key",async()=>{let a=await l(s`
                <${o}
                  .selectedDate="${new Date("2001/01/02")}"
                  .disableDates=${n=>n.getDate()===3||n.getDate()===4}
                ></${o}>
              `),e=new i(a);b(a),await r({press:"ArrowRight"}),await a.updateComplete,t(e.focusedDayObj?.monthday).to.equal(3)}),it("navigates (sets focus) to next row via [arrow right] key if last item in row",async()=>{let a=await l(s`
                <${o}
                  .firstDayOfWeek=${0}
                  .selectedDate="${new Date("2019/01/05")}"
                ></${o}>
              `),e=new i(a);t(e.centralDayObj?.weekdayNameShort).to.equal("Sat"),b(a),await r({press:"ArrowRight"}),await a.updateComplete,t(e.focusedDayObj?.monthday).to.equal(6),t(e.focusedDayObj?.weekdayNameShort).to.equal("Sun")}),it("navigates (sets focus) to previous row via [arrow left] key if first item in row",async()=>{let a=await l(s`
                <${o}
                  .firstDayOfWeek=${0}
                  .selectedDate="${new Date("2019/01/06")}"
                ></${o}>
              `),e=new i(a);t(e.centralDayObj?.weekdayNameShort).to.equal("Sun"),b(a),await r({press:"ArrowLeft"}),await a.updateComplete,t(e.focusedDayObj?.monthday).to.equal(5),t(e.focusedDayObj?.weekdayNameShort).to.equal("Sat")}),it("navigates to next month via [arrow right] key if last day of month",async()=>{let a=await l(s`
                <${o} .selectedDate="${new Date("2000/12/31")}"></${o}>
              `),e=new i(a);t(e.activeMonth).to.equal("December"),t(e.activeYear).to.equal("2000"),b(a),await r({press:"ArrowRight"}),await a.updateComplete,t(e.activeMonth).to.equal("January"),t(e.activeYear).to.equal("2001"),t(e.focusedDayObj?.monthday).to.equal(1)}),it("navigates to previous month via [arrow left] key if first day of month",async()=>{let a=await l(s`
                <${o} .selectedDate="${new Date("2001/01/01")}"></${o}>
              `),e=new i(a);t(e.activeMonth).to.equal("January"),t(e.activeYear).to.equal("2001"),b(a),await r({press:"ArrowLeft"}),await a.updateComplete,t(e.activeMonth).to.equal("December"),t(e.activeYear).to.equal("2000"),t(e.focusedDayObj?.monthday).to.equal(31)}),it("navigates to next month via [arrow down] key if last row of month",async()=>{let a=await l(s`
                <${o} .selectedDate="${new Date("2000/12/30")}"></${o}>
              `),e=new i(a);t(e.activeMonth).to.equal("December"),t(e.activeYear).to.equal("2000"),b(a),await r({press:"ArrowDown"}),await a.updateComplete,t(e.activeMonth).to.equal("January"),t(e.activeYear).to.equal("2001"),t(e.focusedDayObj?.monthday).to.equal(6)}),it("navigates to previous month via [arrow up] key if first row of month",async()=>{let a=await l(s`
                <${o} .selectedDate="${new Date("2001/01/02")}"></${o}>
              `),e=new i(a);t(e.activeMonth).to.equal("January"),t(e.activeYear).to.equal("2001"),b(a),await r({press:"ArrowUp"}),await a.updateComplete,t(e.activeMonth).to.equal("December"),t(e.activeYear).to.equal("2000"),t(e.focusedDayObj?.monthday).to.equal(26)})})}),describe("Initial central",()=>{it('is based on "selectedDate"',async()=>{let a=await l(s`
              <${o} .selectedDate=${new Date("2019/06/15")}></${o}>
            `),e=new i(a);t(e.centralDayObj?.monthday).to.equal(15)}),it("is today if no selected date is available",async()=>{let a=w.useFakeTimers({now:new Date("2000/12/15").getTime()}),e=await l(s`<${o}></${o}>`),n=new i(e);t(n.centralDayObj?.monthday).to.equal(15),a.restore()}),it("is nearest to today if no selected date is available and today is disabled",async()=>{let a=w.useFakeTimers({now:new Date("2000/12/15").getTime()}),e=await l(s`<${o} .minDate=${new Date("2000/12/25")}></${o}>`),n=new i(e);t(n.centralDayObj?.monthday).to.equal(25);let c=await l(s`<${o} .maxDate=${new Date("2000/12/05")}></${o}>`),D=new i(c);t(D.centralDayObj?.monthday).to.equal(5);let h=await l(s`<${o}
                .disableDates=${O=>O.getDate()===15}
              ></${o}>`);await h.updateComplete;let p=new i(h);t(p.centralDayObj?.monthday).to.equal(16),a.restore()})})}),describe("Accessibility",()=>{it('has role="application" to activate keyboard navigation',async()=>{let a=new i(await l(s`<${o}></${o}>`));t(a.rootEl?.getAttribute("role")).to.equal("application")}),it(`renders the calendar as a table element with role="grid", aria-readonly="true" and
          a caption (month + year)`,async()=>{let a=new i(await l(s`<${o}></${o}>`));t(a.gridEl?.getAttribute("role")).to.equal("grid"),t(a.gridEl?.getAttribute("aria-readonly")).to.equal("true")}),it("adds aria-labels to the weekday table headers",async()=>{let a=new i(await l(s`<${o} .firstDayOfWeek=${0}></${o}>`));t(a.weekdayHeaderEls.map(e=>u(e))).to.eql(["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"])}),it("renders each day as a button inside a table cell",async()=>{let a=new i(await l(s`<${o}></${o}>`)),e=n=>n.el.tagName==="DIV"&&n.el.getAttribute("role")==="button";t(a.checkForAllDayObjs(e)).to.equal(!0)}),it("renders days for previous and next months",async()=>{let a=new i(await l(s`
              <${o}
                .firstDayOfWeek=${0}
                .selectedDate="${new Date("2000/11/12")}"
              ></${o}>
            `)),{previousMonthDayObjs:e,nextMonthDayObjs:n}=a;t(e.length).to.equal(3),t(e[0].cellIndex).to.equal(0),t(e[0].monthday).to.equal(29),t(e[1].cellIndex).to.equal(1),t(e[1].monthday).to.equal(30),t(e[2].cellIndex).to.equal(2),t(e[2].monthday).to.equal(31),t(n.length).to.equal(9),t(n[0].cellIndex).to.equal(5),t(n[0].monthday).to.equal(1),t(n[1].cellIndex).to.equal(6),t(n[1].monthday).to.equal(2),t(n[2].cellIndex).to.equal(0),t(n[2].monthday).to.equal(3),t(n[3].cellIndex).to.equal(1),t(n[3].monthday).to.equal(4),t(n[4].cellIndex).to.equal(2),t(n[4].monthday).to.equal(5),t(n[5].cellIndex).to.equal(3),t(n[5].monthday).to.equal(6),t(n[6].cellIndex).to.equal(4),t(n[6].monthday).to.equal(7),t(n[7].cellIndex).to.equal(5),t(n[7].monthday).to.equal(8),t(n[8].cellIndex).to.equal(6),t(n[8].monthday).to.equal(9)}),it("renders days for next months in the last month of the year",async()=>{let a=new i(await l(s`
              <${o}
                .firstDayOfWeek=${0}
                .selectedDate="${new Date("2020/12/12")}"
              ></${o}>
            `)),{nextMonthDayObjs:e}=a;t(e.length).to.equal(9),t(e[0].cellIndex).to.equal(5),t(e[0].monthday).to.equal(1),t(e[1].cellIndex).to.equal(6),t(e[1].monthday).to.equal(2),t(e[2].cellIndex).to.equal(0),t(e[2].monthday).to.equal(3),t(e[3].cellIndex).to.equal(1),t(e[3].monthday).to.equal(4),t(e[4].cellIndex).to.equal(2),t(e[4].monthday).to.equal(5),t(e[5].cellIndex).to.equal(3),t(e[5].monthday).to.equal(6),t(e[6].cellIndex).to.equal(4),t(e[6].monthday).to.equal(7),t(e[7].cellIndex).to.equal(5),t(e[7].monthday).to.equal(8),t(e[8].cellIndex).to.equal(6),t(e[8].monthday).to.equal(9)}),it("renders days for previous months in the first month of the year",async()=>{let a=new i(await l(s`
              <${o}
                .firstDayOfWeek=${0}
                .selectedDate="${new Date("2020/01/12")}"
              ></${o}>
            `)),{previousMonthDayObjs:e}=a;t(e.length).to.equal(3),t(e[0].cellIndex).to.equal(0),t(e[0].monthday).to.equal(29),t(e[1].cellIndex).to.equal(1),t(e[1].monthday).to.equal(30),t(e[2].cellIndex).to.equal(2),t(e[2].monthday).to.equal(31)}),it('sets aria-current="date" to todays button',async()=>{let a=new i(await l(s`<${o}></${o}>`)),e=c=>c.buttonEl.getAttribute("aria-current")==="date",n=new Date().getDate();t(a.checkForAllDayObjs(e,[n])).to.equal(!0)}),it('sets aria-pressed="true" on selected date button',async()=>{let a=new i(await l(s`
              <${o} .selectedDate="${new Date("2000/11/12")}"></${o}>
            `)),e=n=>n.buttonEl.getAttribute("aria-pressed")==="true";t(a.checkForAllDayObjs(e,[12])).to.equal(!0)})})}),describe("Localization",()=>{it("supports custom locale with a fallback to a global locale",async()=>{let a=await l(s`
          <${o} .selectedDate="${new Date("2019/12/20")}"></${o}>
        `),e=new i(a);t(e.activeMonth).to.equal("December"),a.locale="fr-FR",await a.updateComplete,t(e.activeMonth).to.equal("d\xE9cembre"),y.locale="cs-CZ",await a.updateComplete,t(e.activeMonth).to.equal("d\xE9cembre"),a.locale="",await a.updateComplete,t(e.activeMonth).to.equal("prosinec")}),it("displays the right translations according to locale",async()=>{let a=await l(s`
          <${o}
            .firstDayOfWeek=${0}
            .centralDate=${new Date("2019/11/20")}
          ></${o}>
        `),e=new i(a);t(u(e.nextMonthButtonEl)).to.equal("Next month, December 2019"),t(u(e.previousMonthButtonEl)).to.equal("Previous month, October 2019"),t(e.weekdayHeaderEls.map(n=>u(n))).to.eql(["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]),t(e.weekdayHeaderEls.map(n=>n.textContent?.trim())).to.deep.equal(["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]),y.locale="nl-NL",await a.localizeNamespacesLoaded,await a.updateComplete,t(u(e.nextMonthButtonEl)).to.equal("Volgende maand, december 2019"),t(u(e.previousMonthButtonEl)).to.equal("Vorige maand, oktober 2019"),t(e.weekdayHeaderEls.map(n=>u(n))).to.eql(["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"]),t(e.weekdayHeaderEls.map(n=>n.textContent?.trim())).to.deep.equal(["zo","ma","di","wo","do","vr","za"])})}),describe("Accessibility",()=>{it("is accessible",async()=>{let a=await l(s`<${o}></${o}>`);await t(a).to.be.accessible()}),it("is accessible with a date selected",async()=>{let a=new Date,e=new Date(a.getFullYear(),a.getMonth(),a.getDate()+1),n=await l(s`<${o} .selectedDate="${e}"></${o}>`);await t(n).to.be.accessible()}),it("is accessible with disabled dates",async()=>{let a=await l(s`
          <${o}
            .disableDates=${e=>e.getDay()===6||e.getDay()===0}
          ></${o}>
        `);await t(a).to.be.accessible()}),it("is hidden when attribute hidden is true",async()=>{let a=await l(s`<${o} hidden></${o}>`);t(a).not.to.be.displayed})})})}export{S as runCalendarSuite};
