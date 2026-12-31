# vector-tile-builder

## What is this

This repos allows you to build, customize and deploy your own vector tile maps from the data of OpenStreetMap.

## How it works

This repos depends on the following softwares:

- [tilemaker](https://github.com/systemed/tilemaker)
  - Most important software
  - Make vector tiles that follow the OpenMapTiles schema from the data of OpenStreetMap
- [charites](https://github.com/unvt/charites)
  - Make a JSON file that follows the MapLibre Style Specification from split yml files
- [PMTiles](https://docs.protomaps.com/pmtiles/)
  - Put all the tiles in one file that any static web server with HTTP range requests can serve
- [MapLibre GL JS](https://github.com/maplibre/maplibre-gl-js)
  - Show the map in the browser

They run in Docker, so you do not need to install them.

## Settings

Set them in `.env`, or on the command line like `make TILE_FORMAT=zxy`.

| Name | Meaning |
| --- | --- |
| `REGION` | Path of the region in [Geofabrik](https://download.geofabrik.de/), such as `europe/andorra` |
| `TILE_FORMAT` | `pmtiles` (default) makes `docs/region.pmtiles`. `zxy` makes `docs/zxy/{z}/{x}/{y}.pbf` and `docs/tiles.json` |
| `CLIP_TO_ADMIN` | `true` keeps only the part of `REGION` inside `ADMIN`. Default is `false` |
| `ADMIN` | Name of an administrative boundary in OpenStreetMap. Only used with `CLIP_TO_ADMIN=true` |
| `BASE_PATH` | URL where `docs` is served, with a trailing slash |
| `TILES_URL` | URL of the `zxy` directory, with a trailing slash. Only used with `TILE_FORMAT=zxy` |
| `START_VIEW` | Where the map starts, as `zoom/latitude/longitude`, such as `11/35.68/139.76`. Shows the whole region if empty |
| `PORT` | Port of `make start` |

`make` rebuilds the map when a setting changes. The downloaded OpenStreetMap data is kept: run `make clean-all` to download it again.

### If you used this before PMTiles became the default

`make` used to make `docs/tiles.json` and `docs/zxy`. Add `TILE_FORMAT=zxy` to `.env` to keep them.

## Structure

- /conf
  - Configure files for Raspberry Pi
- /docs
  - Final product of this repos
- /layers
  - Style definition files to customize appearance of maps
- /tmp
  - Temporary directory to leave the intermediate products behind

## Build and Deploy vector tile maps on...

### GitHub Actions and GitHub Pages

Read [README_GitHub_Pages.md](./README_GitHub_Pages.md)

### Raspberry Pi

Read [README_Raspberry_Pi.md](./README_Raspberry_Pi.md)

## Which builder should I use?

- This repository makes the tiles themselves, so you can change what goes into them.
- [osm-regional-pmtiles-builder](https://github.com/yuiseki/osm-regional-pmtiles-builder) cuts out a region from ready-made tiles by the name of a place. It takes seconds and needs no Docker.

## Development

### Requirements

- git
- curl
- GNU sed
- GNU make
- jq
- Docker
- Node.js, only to run the tests with `make test`

I believe GNU, So I don't care about other `sed` or `make`.  
Why don't you believe GNU?

## License

The code is under the [MIT License](./LICENSE). The map data is © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), under the ODbL.
