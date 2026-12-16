import { mount } from "@zaakiyjs/dom";
import { effect } from "@zaakiyjs/signals";
import "virtual:zaakiy-styles.css";
import "./styles/portfolio.css";
import { currentPathSignal } from "./lib/router";
import { AppShell } from "./App";

const target = document.getElementById("app");
if (!target) {
  throw new Error("Missing #app mount container");
}

let disposeCurrent: (() => void) | null = null;

effect(() => {
  // Track route changes so the entire localized tree & lang/dir re-mount cleanly
  void currentPathSignal.value;

  if (disposeCurrent) {
    disposeCurrent();
    disposeCurrent = null;
  }

  target.innerHTML = "";
  const mounted = mount(() => <AppShell />, target);
  disposeCurrent = () => mounted.dispose();
});
