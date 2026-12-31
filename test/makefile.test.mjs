import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { test } from "node:test";

const root = join(import.meta.dirname, "..");

// Prints what a full build would run, without running it.
const plan = (...vars) =>
  spawnSync(
    "make",
    [
      "-n", "-B", "all",
      "REGION=europe/andorra", "ADMIN=Andorra la Vella",
      "BASE_PATH=http://example.test/map/", "TILES_URL=http://example.test/map/zxy/",
      ...vars,
    ],
    { cwd: root, encoding: "utf8" }
  );

test("builds PMTiles from the whole region by default", () => {
  const { status, stdout, stderr } = plan();
  assert.equal(status, 0, stderr);
  assert.match(stdout, /--input \/data\/tmp\/osm\/europe\/andorra-latest\.osm\.pbf/);
  assert.match(stdout, /--output \/data\/docs\/region\.pmtiles/);
  assert.match(stdout, /pmtiles:\/\/http:\/\/example\.test\/map\/region\.pmtiles/);
  assert.doesNotMatch(stdout, /overpass|docs\/zxy/);
});

test("TILE_FORMAT=zxy builds separate tiles and TileJSON", () => {
  const { status, stdout, stderr } = plan("TILE_FORMAT=zxy");
  assert.equal(status, 0, stderr);
  assert.match(stdout, /--output \/data\/docs\/zxy/);
  assert.match(stdout, /http:\/\/example\.test\/map\/zxy\/\{z\}\/\{x\}\/\{y\}\.pbf/);
  assert.doesNotMatch(stdout, /pmtiles/);
});

test("CLIP_TO_ADMIN=true gives tilemaker the clipped data", () => {
  const { status, stdout, stderr } = plan("CLIP_TO_ADMIN=true");
  assert.equal(status, 0, stderr);
  assert.match(stdout, /"\^Andorra la Vella\$"/);
  assert.match(stdout, /--input \/data\/tmp\/admin\.osm\.pbf/);
});

test("an unknown TILE_FORMAT is an error", () => {
  const { status, stderr } = plan("TILE_FORMAT=mbtiles");
  assert.notEqual(status, 0);
  assert.match(stderr, /TILE_FORMAT must be/);
});

test("START_VIEW is written to the style only when it is set", () => {
  assert.match(plan("START_VIEW=11/35.68/139.76").stdout, /"11\/35\.68\/139\.76" \| split/);
  assert.doesNotMatch(plan("START_VIEW=").stdout, /split/);
});
