import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { languages } from "./words.mjs";
import { sites } from "./catalog.mjs";
import groups from "./groups.json" with { type:"json" };

const page = path => readFileSync(new URL("../" + path + "index.html", import.meta.url), "utf8");

for (const [code, lang] of languages) {
  test(lang + " pages, links and QQ numbers", () => {
    const suffix = code ? code + "/" : "";
    for (const path of ["", "sites/", "groups/"]) {
      const html = page(path + suffix);
      assert.ok(html.includes(`<html lang="${lang}">`));
      assert.ok(html.includes(`rel="canonical" href="https://cloudsdale.hachile.org/${path}${suffix}"`));
      for (const [other] of languages) {
        assert.ok(html.includes(`href="/${path}${other ? other + "/" : ""}"`));
      }
      assert.doesNotMatch(html, /unigun|undefined|<script[^>]+src="https?:/i);
      if (code && path) assert.ok(page(suffix + path).includes(`location.replace("/${path}${suffix}"`));
      if (path === "sites/") {
        const links = [...html.matchAll(/class="card" href="(.*?)"/g)].map(m => m[1]);
        assert.deepEqual(links, sites.map(([key]) => `https://${key}.hachile.org/`));
      } else if (path === "groups/") {
        const ids = [...html.matchAll(/data-copy="(\d+)"/g)].map(m => m[1]);
        assert.deepEqual(ids, groups.map(g => g.id));
        assert.equal(new Set(ids).size, ids.length);
      }
    }
  });
}
