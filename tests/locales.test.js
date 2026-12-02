import test from "node:test";
import assert from "node:assert/strict";
import { locales, localPath, splitLocale, normalizeLocale } from "../public/i18n.js";
import { localizedPage, localizedSitemap } from "../src/localized-page.js";
import { blogPaths, blogPage } from "../src/blog.js";
import { renderPage } from "../src/world-pages.js";
import { buildKit } from "../public/kit.js";
import { fullStarter } from "../public/starter.js";
import { questions } from "../public/catalog.js";
import { plannerAnswer, plannerText } from "../public/planner-copy.js";
import { appExamples, presets } from "../public/presets.js";
import { explanations, recipeLessons } from "../public/teaching.js";

const translations = Object.keys(locales).filter((locale) => locale !== "en");

test("localized routes preserve query strings, assets, legacy English URLs and protocol links", () => {
  const sample = "/bakery/guide?sample=dashboard&start=1#review=value";
  for (const locale of Object.keys(locales)) {
    const route = localPath(sample, locale);
    assert.deepEqual(splitLocale(route), { locale, path: sample });
    assert.equal(localPath(route, locale), route);
    assert.equal(localPath(route, "en"), sample);
    assert.match(localPath("/downloads/dashboard.zip", locale), /\/downloads\/dashboard\.zip$/);
    for (const path of ["/mcp", "/api/review", "/assets/logo.svg", "/lab.css", "//example.com/", "#presets"])
      assert.equal(localPath(path, locale), path);
  }
  assert.equal(localPath("/it?source=link", "en"), "/?source=link");
  assert.equal(normalizeLocale("__proto__"), "en");
});

test("every article has an equivalent URL and each standalone rendition declares its language", () => {
  for (const path of blogPaths) {
    const source = blogPage(path, "en");
    for (const locale of Object.keys(locales)) {
      const html = localizedPage(blogPage(path, locale), { locale, path, search: "" });
      assert.match(html, new RegExp('<html lang="' + locale + '"'));
      assert.ok(html.includes('data-locale-switch hreflang="' + locale + '"'));
      assert.ok(html.includes('rel="alternate" hreflang="x-default"'));
      if (locale !== "en") {
        assert.notEqual(blogPage(path, locale), source);
        assert.ok(html.includes('href="' + localPath("/blog", locale) + '"'));
      }
    }
  }
  const sitemap = localizedSitemap(blogPaths);
  assert.equal(sitemap.match(/<loc>/g).length, blogPaths.length * Object.keys(locales).length);
});

test("existing planner links survive localization and generated kits retain their files and revision", () => {
  const path = "/bakery/guide";
  const search = "?sample=dashboard&start=1";
  const html = localizedPage(renderPage("guide", "bakery", "fr"), { locale: "fr", path, search });
  assert.ok(html.includes('href="/it/bakery/guide?sample=dashboard&amp;start=1"'));
  assert.ok(html.includes('src="/guide.js"'));
  const english = buildKit(presets.dashboard.answers);
  for (const locale of translations) {
    const translated = buildKit(presets.dashboard.answers, locale);
    assert.deepEqual(Object.keys(translated.files), Object.keys(english.files));
    assert.equal(translated.revision, english.revision);
    assert.notEqual(translated.files["PRODUCT_SPEC.md"], english.files["PRODUCT_SPEC.md"]);
    assert.equal(translated.files["fixtures/invoices.csv"], english.files["fixtures/invoices.csv"]);
  }
});

test("planner questions, recipe lessons and preset answers have translations throughout", () => {
  const sharedWords = new Set(["Claude", "ChatGPT", "Cursor / Grok Build", "Google", "No"]);
  const userText = questions.flat().flatMap(({ title, hint, options }) => [title, hint, ...(options ?? [])])
    .concat(Object.values(presets).flatMap(({ title, summary }) => [title, summary]),
      Object.values(appExamples), Object.values(explanations), Object.values(recipeLessons).flat())
    .filter((value) => value && !sharedWords.has(value));
  for (const locale of translations) {
    for (const english of userText) {
      assert.notEqual(plannerText(locale, english), english, locale + ": " + english);
    }
    for (const { answers } of Object.values(presets)) {
      for (const [key, english] of Object.entries(answers)) {
        if (typeof english !== "string" || !english || sharedWords.has(english)) continue;
        assert.notEqual(plannerAnswer(locale, key, english), english, locale + ": " + key + ": " + english);
      }
    }
  }
});

test("all starter and preset Markdown documents have versions in the four additional languages", () => {
  const sources = [fullStarter(), ...Object.values(presets).map(({ answers }) => buildKit(answers).files)];
  for (const locale of translations) {
    const bundles = [fullStarter(locale), ...Object.values(presets).map(({ answers }) => buildKit(answers, locale).files)];
    for (const [index, bundle] of bundles.entries()) {
      const source = sources[index];
      assert.deepEqual(Object.keys(bundle), Object.keys(source));
      for (const [name, english] of Object.entries(source)) {
        if (name.endsWith(".md")) assert.notEqual(bundle[name], english, locale + ": " + name);
        else assert.equal(bundle[name], english, locale + ": " + name);
      }
    }
  }
});
