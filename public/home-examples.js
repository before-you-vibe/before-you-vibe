import { documentLocale } from "./i18n.js";

const rotationKey = "byv.home-example.v1";

function nextExample(count) {
  function after(previous) {
    const index = Number(previous ?? -1);
    return Number.isInteger(index) && index >= 0 && index < count ? (index + 1) % count : 0;
  }

  try {
    const index = after(sessionStorage.getItem(rotationKey));
    sessionStorage.setItem(rotationKey, String(index));
    return index;
  } catch {
    const index = after(history.state?.[rotationKey]);
    history.replaceState({ ...history.state, [rotationKey]: index }, "");
    return index;
  }
}

function mountChores(demo) {
  const swap = demo.querySelector("#swap-chores");
  const today = demo.querySelector("#chore-today");
  const next = demo.querySelector("#chore-next");
  const [swapLabel, undoLabel] = swap.children;

  swap.addEventListener("click", () => {
    const previous = today.textContent;
    today.textContent = next.textContent;
    next.textContent = previous;
    swapLabel.hidden = !swapLabel.hidden;
    undoLabel.hidden = !swapLabel.hidden;
  });
  swap.disabled = false;
}

function mountFreezer(demo) {
  const portionCount = demo.querySelector("#freezer-portions");
  const empty = demo.querySelector("#freezer-empty");
  const take = demo.querySelector("#take-portion");
  const undo = demo.querySelector("#undo-portion");
  const initial = Number(portionCount.textContent);
  let portions = initial;

  function update(change) {
    portions += change;
    portionCount.textContent = portions;
    empty.hidden = portions > 0;
    take.disabled = portions === 0;
    undo.disabled = portions === initial;
    // Keep keyboard focus on a usable action when the clicked button is disabled.
    if (take.disabled) undo.focus();
    if (undo.disabled) take.focus();
  }
  take.addEventListener("click", () => update(-1));
  undo.addEventListener("click", () => update(1));
}

function mountFinder(demo) {
  const item = demo.querySelector("#find-item");
  const places = demo.querySelectorAll("[data-place]");
  function showPlace() {
    for (const place of places) place.hidden = place.dataset.place !== item.value;
  }
  item.addEventListener("change", showPlace);
  showPlace();
}

function mountBag(demo) {
  const checklist = demo.querySelector(".demo-checklist");
  const packed = demo.querySelector("#bag-count");
  const ready = demo.querySelector("#bag-ready");
  const total = checklist.querySelectorAll("input").length;
  demo.querySelector("#bag-total").textContent = total;
  function countPacked() {
    const count = checklist.querySelectorAll("input:checked").length;
    packed.textContent = count;
    ready.hidden = count !== total;
  }
  checklist.addEventListener("change", countPacked);
  countPacked();
}

function mountReminder(demo) {
  const interval = demo.querySelector("#repeat-days");
  const done = demo.querySelector("#mark-changed");
  const last = demo.querySelector("#last-change");
  const next = demo.querySelector("#next-change");
  const format = new Intl.DateTimeFormat(documentLocale(), {
    year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
  });
  const day = 86_400_000;
  const now = new Date();
  // Keep the visitor’s local calendar date and add whole days independently of DST.
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  let completed = today - 6 * day;

  function showDate(element, value) {
    element.dateTime = new Date(value).toISOString().slice(0, 10);
    element.textContent = format.format(value);
  }

  function update() {
    showDate(last, completed);
    showDate(next, completed + Number(interval.value) * day);
  }

  interval.addEventListener("change", update);
  done.addEventListener("click", () => {
    completed = today;
    update();
  });
  update();
}

const mount = {
  chores: mountChores,
  freezer: mountFreezer,
  finder: mountFinder,
  bag: mountBag,
  reminder: mountReminder,
};

export function mountHomeExample() {
  const demo = document.querySelector(".home-demo");
  const templates = [...document.querySelectorAll("template[data-home-example]")];
  const index = nextExample(templates.length + 1);
  if (index > 0) {
    const template = templates[index - 1];
    demo.replaceChildren(template.content.cloneNode(true));
    demo.dataset.example = template.dataset.homeExample;
  }
  mount[demo.dataset.example](demo);
}
