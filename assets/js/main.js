(function () {
  "use strict";
  const KEY = "lepp_restoran_lang";

  function initDrawer() {
    const o = document.querySelector("[data-mob-open]");
    const c = document.querySelector("[data-mob-close]");
    const s = document.querySelector("[data-mob-sheet]");
    if (!o || !s) return;
    o.addEventListener("click", () => { s.classList.add("is-open"); document.body.style.overflow = "hidden"; });
    if (c) c.addEventListener("click", () => { s.classList.remove("is-open"); document.body.style.overflow = ""; });
    s.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { s.classList.remove("is-open"); document.body.style.overflow = ""; }));
  }

  function applyLang(lang) {
    const d = window.LEPP_I18N && window.LEPP_I18N[lang];
    if (!d) return;
    document.documentElement.lang = lang;
    try { localStorage.setItem(KEY, lang); } catch (_) {}
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (d[k]) el.textContent = d[k];
    });
    document.querySelectorAll("[data-lang-btn]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang-btn") === lang))
    );
  }

  function initLang() {
    let lang = "en";
    try {
      const s = localStorage.getItem(KEY);
      if (s === "en" || s === "et") lang = s;
    } catch (_) {}
    document.querySelectorAll("[data-lang-btn]").forEach((b) =>
      b.addEventListener("click", () => applyLang(b.getAttribute("data-lang-btn")))
    );
    applyLang(lang);
  }

  /* Interactive Course Tabs inside Printed Menu Card */
  function initMenuTabs() {
    document.querySelectorAll("[data-menu-group]").forEach((grp) => {
      const list = document.getElementById(grp.getAttribute("data-menu-group"));
      if (!list) return;
      const tabs = grp.querySelectorAll("[role='tab']");
      const rows = list.querySelectorAll("[data-course]");
      tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const target = tab.getAttribute("data-tab");
          tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
          rows.forEach((r) => {
            const tags = (r.getAttribute("data-course") || "").split(" ");
            r.hidden = target !== "all" && !tags.includes(target);
          });
        });
      });
    });
  }

  /* Reservation Flow */
  function initReserve() {
    const form = document.querySelector("[data-res-form]");
    const done = document.querySelector("[data-res-done]");
    if (!form || !done) return;

    const sRoom = document.querySelector("[data-s-room]");
    const sGuests = document.querySelector("[data-s-guests]");
    const sDate = document.querySelector("[data-s-date]");
    const sTime = document.querySelector("[data-s-time]");

    const sync = () => {
      const room = form.querySelector("input[name='seating']:checked");
      const g = form.querySelector("#res-guests");
      const d = form.querySelector("#res-date");
      const t = form.querySelector("input[name='time']:checked");
      if (room && sRoom) sRoom.textContent = room.dataset.label;
      if (g && sGuests) sGuests.textContent = g.options[g.selectedIndex].text;
      if (d && sDate) sDate.textContent = d.value || "Friday, Jan 8";
      if (t && sTime) sTime.textContent = t.value;
    };

    const q = new URLSearchParams(window.location.search).get("room");
    if (q) {
      const m = form.querySelector(`input[name='seating'][value='${q}']`);
      if (m) m.checked = true;
    }

    form.addEventListener("change", sync);
    sync();

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      done.querySelector("[data-ref]").textContent = "LP-" + Math.floor(300 + Math.random() * 680);
      done.querySelector("[data-summary]").textContent = `${sGuests.textContent} · ${sRoom.textContent} · ${sDate.textContent} at ${sTime.textContent}.`;
      form.hidden = true;
      done.hidden = false;
    });

    done.querySelector("[data-res-reset]").addEventListener("click", () => {
      done.hidden = true;
      form.hidden = false;
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initDrawer();
    initLang();
    initMenuTabs();
    initReserve();
  });
})();
