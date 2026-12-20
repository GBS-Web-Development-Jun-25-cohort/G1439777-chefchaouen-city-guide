/* =========================================================
   analytics.js — Simple, privacy-friendly analytics
   ---------------------------------------------------------
   The brief does not allow a backend or external libraries,
   so instead of a third-party tracker this file counts page
   views and key actions in the visitor's own browser
   (localStorage). Nothing is sent anywhere.

   To see the report, open Chrome DevTools > Console and run:
       CityAnalytics.report()
   To clear it:
       CityAnalytics.reset()
   ========================================================= */

"use strict";

(function () {
  const KEY = "chaouen-analytics";

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || { pageViews: {}, events: {} };
    } catch (error) {
      return { pageViews: {}, events: {} };
    }
  }

  function save(data) {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (error) {
      /* Storage may be full or blocked: analytics is optional, so ignore. */
    }
  }

  /** Count one page view for the current page. */
  function trackPageView() {
    const data = load();
    const page = document.body.dataset.page || window.location.pathname;
    data.pageViews[page] = (data.pageViews[page] || 0) + 1;
    save(data);
  }

  /** Count one action, e.g. track("favourite_add", "kasbah"). */
  function track(name, detail) {
    const data = load();
    const key = detail ? `${name}: ${detail}` : name;
    data.events[key] = (data.events[key] || 0) + 1;
    save(data);
  }

  /** Print the totals as two tables in the console. */
  function report() {
    const data = load();
    console.log("Page views");
    console.table(data.pageViews);
    console.log("Events");
    console.table(data.events);
    return data;
  }

  function reset() {
    localStorage.removeItem(KEY);
  }

  window.CityAnalytics = { track, report, reset };
  document.addEventListener("DOMContentLoaded", trackPageView);
})();
