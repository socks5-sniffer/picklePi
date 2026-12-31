import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { kitItems, kitOverview } from "../src/data/kit";
import { curriculum } from "../src/data/curriculum";
import { remixes } from "../src/data/remixes";
import { partsFor } from "../src/lib/parts";
import { filterProjects } from "../src/lib/projectCatalog";

test("kit includes each physical position and all referenced local photos", () => {
  const grid = kitItems.filter(p => p.position);
  assert.equal(grid.length, 40);
  assert.equal(new Set(kitItems.map(p => p.id)).size, kitItems.length);
  grid.forEach((p,i) => {
    assert.equal(p.position, "R" + (1 + Math.floor(i / 5)) + "C" + (i % 5 + 1));
    assert.ok(p.photos.length);
  });
  assert.equal(kitItems.reduce((n,p) => n + p.quantity, 0), 47);
  const photos = new Set([kitOverview, ...kitItems.flatMap(p => p.photos)]);
  assert.equal(photos.size, 44);
  for (const path of photos) assert.ok(existsSync(new URL("../public" + path, import.meta.url)), path);
});

test("expansion projects, search and remixes use valid parts and distinct badges", () => {
  const expansion = filterProjects(curriculum, "Expansion builds", "");
  assert.equal(expansion.length, 30);
  assert.equal(new Set(curriculum.map(p => p.badgeEarned)).size, curriculum.length);
  assert.equal(new Set(curriculum.map(p => p.id)).size, curriculum.length);
  curriculum.forEach((p,i) => assert.equal(p.level, i+1));
  assert.equal(filterProjects(curriculum, "Expansion builds", "ST7789").length, 5);
  assert.ok(filterProjects(curriculum, "All projects", "mod-038").some(p => p.level === 16));
  assert.equal(new Set(remixes.flatMap(idea => idea.modules)).size, 40);
  for (const recipe of [...remixes, ...expansion.map(p => p.kit!)]) {
    assert.ok(partsFor(recipe).every(Boolean));
    assert.ok((recipe.screens ?? 0) <= 2);
    assert.equal(new Set(recipe.modules).size, recipe.modules.length);
  }
  for (const p of expansion) {
    assert.ok(p.kit?.esp && p.content?.code && p.content.hardwareSetup.steps.length);
    assert.ok(!p.kit.modules.some(n => [13,18,20,24].includes(n)));
  }
});
