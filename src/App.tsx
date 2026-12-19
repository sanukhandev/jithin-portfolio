import { getDictionarySync } from "./i18n/dictionaries";
import type { RouteKind } from "./lib/router";
import { registerViewportReveals } from "./motion/reveal";
import { SkipLink } from "./components/layout/SkipLink";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Pillars } from "./components/sections/Pillars";
import { Work } from "./components/sections/Work";
import { Approach } from "./components/sections/Approach";
import { Insights } from "./components/sections/Insights";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
export type DetailViewsModule = typeof import("./views/DetailViews");

interface RouteViewProps {
  route: RouteKind;
  detailViews?: DetailViewsModule;
}

function RouteContent({ route, detailViews }: RouteViewProps) {
  const dict = getDictionarySync(route.locale);

  if (route.kind === "home") {
    return (
      <div>
        <Hero locale={route.locale} dict={dict} />
        <Pillars locale={route.locale} dict={dict} />
        <Work locale={route.locale} dict={dict} />
        <Approach locale={route.locale} dict={dict} />
        <Insights locale={route.locale} dict={dict} />
        <About locale={route.locale} dict={dict} />
        <Contact locale={route.locale} dict={dict} />
      </div>
    );
  }

  if (!detailViews) throw new Error("Missing detail route views");
  const {
    AboutDetailView, ApproachDetailView, InsightDetailView,
    NotFoundView, PillarDetailView, WorkDetailView,
  } = detailViews;

  if (route.kind === "about") {
    return <AboutDetailView locale={route.locale} dict={dict} />;
  }

  if (route.kind === "pillar") {
    return <PillarDetailView locale={route.locale} dict={dict} slug={route.slug} />;
  }

  if (route.kind === "approach") {
    return <ApproachDetailView locale={route.locale} dict={dict} slug={route.slug} />;
  }

  if (route.kind === "work") {
    return <WorkDetailView locale={route.locale} dict={dict} slug={route.slug} />;
  }

  if (route.kind === "insight") {
    return <InsightDetailView locale={route.locale} dict={dict} slug={route.slug} />;
  }

  return <NotFoundView locale={route.locale} dict={dict} />;
}

export function AppShell({ route, detailViews }: RouteViewProps) {
  const dict = getDictionarySync(route.locale);

  registerViewportReveals();

  return (
    <div class="zk-app-shell">
      <SkipLink label={dict.nav.skipLink} />
      <Header locale={route.locale} dict={dict} />
      <main id="main-content" class="zk-main" tabIndex={-1}>
        <RouteContent route={route} detailViews={detailViews} />
      </main>
      <Footer locale={route.locale} dict={dict} />
    </div>
  );
}
