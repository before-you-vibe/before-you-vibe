import { documentLocale } from "./i18n.js";
import { plannerText } from "./planner-copy.js";

let current;
let pinned = false;

function dismiss() {
  if (!current) return;
  current.tip.hidden = true;
  current.trigger.setAttribute("aria-expanded", "false");
  current = null;
  pinned = false;
}

let nextId = 0;
class AppExample extends HTMLElement {
  connectedCallback() {
    if (this.trigger) return;
    this.tip = document.createElement("span");
    this.tip.id = "app-example-" + ++nextId;
    this.tip.className = "example-tip";
    this.tip.textContent = this.textContent;
    this.tip.setAttribute("role", "tooltip");
    this.tip.hidden = true;
    this.trigger = document.createElement("button");
    this.trigger.type = "button";
    const icon = document.createElement("span");
    icon.textContent = "i";
    icon.setAttribute("aria-hidden", "true");
    this.trigger.append(icon);
    this.trigger.setAttribute("aria-label", plannerText(documentLocale(), "Real-world examples for {title}", { title: this.dataset.title }));
    this.trigger.setAttribute("aria-describedby", this.tip.id);
    this.trigger.setAttribute("aria-expanded", "false");
    this.replaceChildren(this.trigger, this.tip);

    const show = () => {
      if (current !== this) dismiss();
      current = this;
      this.tip.hidden = false;
      this.trigger.setAttribute("aria-expanded", "true");
    };
    this.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") show();
    });
    this.addEventListener("pointerleave", () => {
      if (current === this && !pinned && document.activeElement !== this.trigger) dismiss();
    });
    this.trigger.addEventListener("focus", show);
    this.trigger.addEventListener("blur", () => {
      if (current === this) dismiss();
    });
    this.trigger.addEventListener("click", () => {
      if (current === this && pinned) dismiss();
      else {
        show();
        pinned = true;
      }
    });
  }

  disconnectedCallback() {
    if (current === this) dismiss();
  }
}
customElements.define("app-example", AppExample);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") dismiss();
});
document.addEventListener("pointerdown", (event) => {
  if (current && !current.contains(event.target)) dismiss();
});
