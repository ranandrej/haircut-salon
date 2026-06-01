/* ============================================================
   Booking flow controller — vanilla TS state machine.
   Drives the 6-step booking modal. Frontend-only; the final
   "confirm" is simulated with a timed promise.
   ============================================================ */

import {
  buildMonthGrid,
  formatLongDate,
  generateReference,
  isClosed,
  isPast,
  isSameDay,
  MONTHS,
  toISO,
  WEEKDAYS,
  type BookingState,
  type TimeSlot,
} from "./booking";

const TOTAL_STEPS = 6; // 0..5 (last is success)

interface Selection {
  serviceId: string | null;
  serviceLabel: string;
  servicePrice: string;
  serviceDuration: string;
  barberId: string | null;
  barberLabel: string;
}

export class BookingFlow {
  private root: HTMLElement;
  private state: BookingState = {
    step: 0,
    serviceId: null,
    barberId: null,
    date: null,
    time: null,
    name: "",
    phone: "",
    email: "",
    reference: null,
  };
  private sel: Selection = {
    serviceId: null,
    serviceLabel: "",
    servicePrice: "",
    serviceDuration: "",
    barberId: null,
    barberLabel: "",
  };
  private viewYear: number;
  private viewMonth: number;
  private submitting = false;

  constructor(root: HTMLElement) {
    this.root = root;
    const now = new Date();
    this.viewYear = now.getFullYear();
    this.viewMonth = now.getMonth();
    this.bind();
    this.renderCalendar();
    this.update();
  }

  private $(sel: string) {
    return this.root.querySelector<HTMLElement>(sel);
  }
  private $all(sel: string) {
    return Array.from(this.root.querySelectorAll<HTMLElement>(sel));
  }

  /* ---------- Open / close ---------- */
  open(prefill?: { service?: string | null; barber?: string | null }) {
    if (prefill?.service) this.selectService(prefill.service);
    if (prefill?.barber) this.selectBarber(prefill.barber);
    // Jump ahead only when it keeps the flow coherent.
    if (prefill?.service && prefill?.barber) this.goto(2);
    else if (prefill?.service) this.goto(1);
    this.root.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  close() {
    this.root.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  reset() {
    this.state = {
      step: 0,
      serviceId: null,
      barberId: null,
      date: null,
      time: null,
      name: "",
      phone: "",
      email: "",
      reference: null,
    };
    this.sel = {
      serviceId: null,
      serviceLabel: "",
      servicePrice: "",
      serviceDuration: "",
      barberId: null,
      barberLabel: "",
    };
    this.$all("[data-opt]").forEach((el) =>
      el.classList.remove("is-selected"),
    );
    this.$all("[data-slot]").forEach((el) => el.classList.remove("is-selected"));
    const now = new Date();
    this.viewYear = now.getFullYear();
    this.viewMonth = now.getMonth();
    this.$all("[data-field]").forEach((el) => {
      (el as HTMLInputElement).value = "";
    });
    this.renderCalendar();
    this.update();
  }

  /* ---------- Bindings ---------- */
  private bind() {
    this.$("[data-close]")?.addEventListener("click", () => this.close());
    this.$("[data-overlay]")?.addEventListener("click", () => this.close());
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.root.classList.contains("is-open"))
        this.close();
    });

    this.$("[data-next]")?.addEventListener("click", () => this.next());
    this.$("[data-back]")?.addEventListener("click", () => this.back());

    // Service options
    this.$all("[data-opt='service']").forEach((el) => {
      el.addEventListener("click", () => {
        this.selectService(el.dataset.serviceId ?? null);
      });
    });
    // Barber options
    this.$all("[data-opt='barber']").forEach((el) => {
      el.addEventListener("click", () => {
        this.selectBarber(el.dataset.barberId ?? null);
      });
    });
    // Time slots
    this.$all("[data-slot]").forEach((el) => {
      el.addEventListener("click", () => {
        this.selectTime(el.dataset.slot as TimeSlot);
      });
    });

    // Calendar nav
    this.$("[data-cal-prev]")?.addEventListener("click", () => this.shiftMonth(-1));
    this.$("[data-cal-next]")?.addEventListener("click", () => this.shiftMonth(1));

    // Contact field
    const nameField = this.$("[data-field='name']") as HTMLInputElement | null;
    nameField?.addEventListener("input", () => {
      this.state.name = nameField.value.trim();
      this.update();
    });
    const phoneField = this.$("[data-field='phone']") as HTMLInputElement | null;
    phoneField?.addEventListener("input", () => {
      this.state.phone = phoneField.value.trim();
    });
    const emailField = this.$("[data-field='email']") as HTMLInputElement | null;
    emailField?.addEventListener("input", () => {
      this.state.email = emailField.value.trim();
    });

    // Stepper dots (only allow going back to completed steps)
    this.$all("[data-stepper]").forEach((el) => {
      el.addEventListener("click", () => {
        const target = Number(el.dataset.stepper);
        if (target < this.state.step && this.state.step < 5) this.goto(target);
      });
    });

    // Confirm
    this.$("[data-confirm]")?.addEventListener("click", () => this.confirm());
    // Restart from success
    this.$("[data-restart]")?.addEventListener("click", () => {
      this.reset();
    });
  }

  /* ---------- Selection handlers ---------- */
  private selectService(id: string | null) {
    if (!id) return;
    this.state.serviceId = id;
    this.$all("[data-opt='service']").forEach((el) =>
      el.classList.toggle("is-selected", el.dataset.serviceId === id),
    );
    const el = this.$(`[data-opt='service'][data-service-id='${id}']`);
    if (el) {
      this.sel.serviceLabel = el.dataset.name ?? "";
      this.sel.servicePrice = el.dataset.price ?? "";
      this.sel.serviceDuration = el.dataset.duration ?? "";
    }
    this.update();
  }

  private selectBarber(id: string | null) {
    if (!id) return;
    this.state.barberId = id;
    this.$all("[data-opt='barber']").forEach((el) =>
      el.classList.toggle("is-selected", el.dataset.barberId === id),
    );
    const el = this.$(`[data-opt='barber'][data-barber-id='${id}']`);
    if (el) this.sel.barberLabel = el.dataset.name ?? "";
    this.update();
  }

  private selectTime(slot: TimeSlot) {
    this.state.time = slot;
    this.$all("[data-slot]").forEach((el) =>
      el.classList.toggle("is-selected", el.dataset.slot === slot),
    );
    this.update();
  }

  /* ---------- Calendar ---------- */
  private shiftMonth(dir: number) {
    const now = new Date();
    const candidate = new Date(this.viewYear, this.viewMonth + dir, 1);
    // don't navigate before the current month
    if (
      dir < 0 &&
      (candidate.getFullYear() < now.getFullYear() ||
        (candidate.getFullYear() === now.getFullYear() &&
          candidate.getMonth() < now.getMonth()))
    ) {
      return;
    }
    this.viewYear = candidate.getFullYear();
    this.viewMonth = candidate.getMonth();
    this.renderCalendar();
  }

  private renderCalendar() {
    const label = this.$("[data-cal-label]");
    if (label)
      label.textContent = `${MONTHS[this.viewMonth]} ${this.viewYear}`;

    // weekday header (render once)
    const head = this.$("[data-cal-head]");
    if (head && !head.dataset.ready) {
      head.innerHTML = WEEKDAYS.map(
        (d) =>
          `<span class="text-center text-[0.7rem] font-medium uppercase tracking-wider text-muted">${d}</span>`,
      ).join("");
      head.dataset.ready = "1";
    }

    const prevBtn = this.$("[data-cal-prev]");
    const now = new Date();
    const atCurrentMonth =
      this.viewYear === now.getFullYear() && this.viewMonth === now.getMonth();
    prevBtn?.classList.toggle("is-disabled", atCurrentMonth);

    const grid = this.$("[data-cal-grid]");
    if (!grid) return;
    grid.innerHTML = "";

    const cells = buildMonthGrid(this.viewYear, this.viewMonth);
    cells.forEach((date) => {
      const cell = document.createElement("button");
      cell.type = "button";
      if (!date) {
        cell.className = "cal-cell is-empty";
        cell.disabled = true;
        grid.appendChild(cell);
        return;
      }
      const disabled = isPast(date) || isClosed(date);
      const today = isSameDay(date, now);
      const iso = toISO(date);
      const selected = this.state.date === iso;

      cell.className = "cal-cell";
      cell.textContent = String(date.getDate());
      cell.dataset.date = iso;
      if (today) cell.classList.add("is-today");
      if (selected) cell.classList.add("is-selected");
      if (disabled) {
        cell.classList.add("is-disabled");
        cell.disabled = true;
        if (isClosed(date) && !isPast(date)) cell.title = "Closed on Sundays";
      } else {
        cell.addEventListener("click", () => {
          this.state.date = iso;
          this.renderCalendar();
          this.update();
        });
      }
      grid.appendChild(cell);
    });
  }

  /* ---------- Navigation ---------- */
  private canAdvance(): boolean {
    switch (this.state.step) {
      case 0:
        return !!this.state.serviceId;
      case 1:
        return !!this.state.barberId;
      case 2:
        return !!this.state.date;
      case 3:
        return !!this.state.time;
      case 4:
        return this.state.name.length >= 2;
      default:
        return false;
    }
  }

  private next() {
    if (!this.canAdvance()) {
      this.nudge();
      return;
    }
    if (this.state.step < 4) this.goto(this.state.step + 1);
  }
  private back() {
    if (this.state.step > 0 && this.state.step < 5)
      this.goto(this.state.step - 1);
  }
  private goto(step: number) {
    this.state.step = step;
    this.update();
    const body = this.$("[data-modal-body]");
    if (body) body.scrollTop = 0;
  }

  private nudge() {
    const next = this.$("[data-next]");
    next?.classList.remove("nudge");
    void next?.offsetWidth;
    next?.classList.add("nudge");
  }

  /* ---------- Confirm (simulated) ---------- */
  private async confirm() {
    if (this.submitting || !this.canAdvance()) {
      if (!this.canAdvance()) this.nudge();
      return;
    }
    this.submitting = true;
    const btn = this.$("[data-confirm]");
    btn?.classList.add("is-loading");
    btn?.setAttribute("disabled", "true");

    await new Promise((r) => setTimeout(r, 550));

    this.state.reference = generateReference();
    this.fillSuccess();
    this.submitting = false;
    btn?.classList.remove("is-loading");
    btn?.removeAttribute("disabled");
    this.goto(5);
    this.celebrate();
  }

  private fillSuccess() {
    const set = (key: string, val: string) => {
      const el = this.$(`[data-success='${key}']`);
      if (el) el.textContent = val;
    };
    set("reference", this.state.reference ?? "");
    set("service", this.sel.serviceLabel);
    set("barber", this.sel.barberLabel);
    set("date", this.state.date ? formatLongDate(this.state.date) : "");
    set("time", this.state.time ?? "");
    set("name", this.state.name);
  }

  private celebrate() {
    const check = this.$("[data-check]");
    if (check) {
      check.classList.remove("animate");
      void check.offsetWidth;
      check.classList.add("animate");
    }
  }

  /* ---------- Render ---------- */
  private update() {
    // panels
    this.$all("[data-step]").forEach((el) => {
      el.classList.toggle(
        "is-active",
        Number(el.dataset.step) === this.state.step,
      );
    });

    // stepper
    this.$all("[data-stepper]").forEach((el) => {
      const i = Number(el.dataset.stepper);
      el.classList.toggle("is-done", i < this.state.step);
      el.classList.toggle("is-current", i === this.state.step);
    });

    // progress bar
    const progress = this.$("[data-modal-progress]");
    if (progress) {
      const pct = (this.state.step / (TOTAL_STEPS - 1)) * 100;
      progress.style.width = `${pct}%`;
    }

    // footer visibility
    const footer = this.$("[data-modal-footer]");
    if (footer)
      footer.style.display = this.state.step >= 5 ? "none" : "flex";

    // back button
    const back = this.$("[data-back]");
    if (back)
      back.style.visibility =
        this.state.step === 0 || this.state.step >= 5 ? "hidden" : "visible";

    // next vs confirm
    const next = this.$("[data-next]");
    const confirm = this.$("[data-confirm]");
    if (next && confirm) {
      const onReview = this.state.step === 4;
      next.style.display = onReview ? "none" : "inline-flex";
      confirm.style.display = onReview ? "inline-flex" : "none";
    }
    // enable/disable next
    if (next) next.classList.toggle("is-disabled", !this.canAdvance());
    if (confirm) confirm.classList.toggle("is-disabled", !this.canAdvance());

    // review summary
    if (this.state.step === 4) this.fillReview();
  }

  private fillReview() {
    const set = (key: string, val: string) => {
      const el = this.$(`[data-review='${key}']`);
      if (el) el.textContent = val || "—";
    };
    set("service", this.sel.serviceLabel);
    set("price", this.sel.servicePrice);
    set("duration", this.sel.serviceDuration);
    set("barber", this.sel.barberLabel);
    set("date", this.state.date ? formatLongDate(this.state.date) : "");
    set("time", this.state.time ?? "");
  }
}

export function initBooking() {
  const root = document.querySelector<HTMLElement>("[data-booking]");
  if (!root) return;
  const flow = new BookingFlow(root);

  document.querySelectorAll<HTMLElement>("[data-open-booking]").forEach((btn) => {
    btn.addEventListener("click", () => {
      // Dismiss the mobile menu if it happens to be open.
      (window as unknown as { closeMobileMenu?: () => void }).closeMobileMenu?.();
      flow.open({
        service: btn.dataset.service ?? null,
        barber: btn.dataset.barber ?? null,
      });
    });
  });
}
