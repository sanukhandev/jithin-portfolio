import { mount } from "@zaakiyjs/dom";
import { effect } from "@zaakiyjs/signals";
import "virtual:zaakiy-styles.css";
import "./styles/portfolio.css";
import { currentPathSignal, parseRoute, syncHeadForPath } from "./lib/router";
import { AppShell, type DetailViewsModule } from "./App";

const target = document.getElementById("app");
if (!target) {
  throw new Error("Missing #app mount container");
}

const outlet = target;
let disposeCurrent: (() => void) | null = null;
let generation = 0;
let loadedDetails: DetailViewsModule | undefined;

window.addEventListener("popstate", () => {
  currentPathSignal.value = window.location.pathname || "/en";
});

effect(() => {
  const pathname = currentPathSignal.value;
  const route = parseRoute(pathname);
  const request = ++generation;

  const render = (detailViews?: DetailViewsModule) => {
    // Keep the existing view/metadata while a detail module loads. A slower,
    // superseded transition cannot replace the current route or its metadata.
    if (request !== generation) return;

    disposeCurrent?.();
    syncHeadForPath(pathname);
    outlet.textContent = "";
    const mounted = mount(() => <AppShell route={route} detailViews={detailViews} />, outlet);
    disposeCurrent = () => mounted.dispose();
  };

  if (route.kind === "home" || loadedDetails) {
    render(loadedDetails);
    return;
  }

  void import("./views/DetailViews").then((views) => {
    loadedDetails = views;
    render(views);
  }, () => {
    // On first load, leave the server-rendered detail view usable. On a
    // client transition, recover with a document navigation to that route.
    if (request === generation && disposeCurrent) window.location.reload();
  });
});
