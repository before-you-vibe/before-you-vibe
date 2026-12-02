import test from "node:test";
import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { blogPage } from "../src/blog.js";
import { renderPage } from "../src/world-pages.js";

test("all three entrances feature the leading blog article after the main choices", () => {
  const latestURL = blogPage("/blog").match(/<h2><a href="([^"]+)"/)[1];
  assert.ok(blogPage(latestURL));
  for (const world of [undefined, "bakery", "shelter"]) {
    const html = renderPage(world ? "portal" : "worlds", world);
    const choices = html.indexOf(world ? 'class="entry-options"' : 'class="world-grid"');
    const board = html.indexOf('class="editorial-board"');
    assert.ok(choices >= 0 && board > choices);
    assert.ok(html.slice(board).includes(`class="board-story" href="${latestURL}"`));
    assert.ok(html.slice(board).includes('href="/blog">View all articles'));
    assert.ok(html.includes("Explore BYV"));
  }
});

test("each article has its own cover, shared with the index and latest-story boards", () => {
  const cards = [...blogPage("/blog").matchAll(/<article class="story-card"><img src="([^"]+)".*?<h2><a href="([^"]+)"/gs)];
  assert.ok(cards.length >= 2);
  const covers = new Set();
  for (const [, cover, url] of cards) {
    assert.ok(statSync(new URL("../public" + cover, import.meta.url)).isFile());
    assert.ok(blogPage(url).includes(`class="story-cover" src="${cover}"`));
    covers.add(cover);
  }
  assert.equal(covers.size, cards.length);
  for (const world of [undefined, "bakery", "shelter"]) {
    const html = renderPage(world ? "portal" : "worlds", world);
    assert.ok(html.includes(`class="board-cover"><img src="${cards[0][1]}"`));
  }
});
