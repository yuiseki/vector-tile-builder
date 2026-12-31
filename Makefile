include .env

# How the tiles are published:
#   pmtiles  one file, docs/region.pmtiles (default)
#   zxy      one file per tile, docs/zxy/{z}/{x}/{y}.pbf, with docs/tiles.json
TILE_FORMAT ?= pmtiles

# Set to `true` to keep only the part of REGION that is inside ADMIN.
CLIP_TO_ADMIN ?= false

# Where the map starts, as zoom/latitude/longitude. Shows the whole region if empty.
START_VIEW ?=

# tilemaker 3.2.0
TILEMAKER_IMAGE ?= ghcr.io/systemed/tilemaker@sha256:71f65be841445a69bae9bbb1fd30cd2809686d705d3f47682508f8a33851d51c
TILEMAKER_FLAGS ?= --skip-integrity
NODE_IMAGE ?= node:24-alpine
CHARITES_VERSION ?= 2.1.16

ifeq ($(filter $(TILE_FORMAT),pmtiles zxy),)
$(error TILE_FORMAT must be `pmtiles` or `zxy`, not `$(TILE_FORMAT)`)
endif

.DELETE_ON_ERROR:

params = tmp/build.params
region_pbf = tmp/osm/$(REGION)-latest.osm.pbf
admin_osmjson = tmp/admin.osm.json
admin_geojson = tmp/admin.geojson
admin_poly = tmp/admin.poly
admin_pbf = tmp/admin.osm.pbf
stylejson = docs/style.json
pmtiles = docs/region.pmtiles
tilejson = docs/tiles.json
zxy_config = tmp/config-zxy.json

input_pbf = $(if $(filter true,$(CLIP_TO_ADMIN)),$(admin_pbf),$(region_pbf))
tiles = $(if $(filter zxy,$(TILE_FORMAT)),$(tilejson),$(pmtiles))
source_url = $(if $(filter zxy,$(TILE_FORMAT)),$(BASE_PATH)tiles.json,pmtiles://$(BASE_PATH)region.pmtiles)

# Write files as the current user, not as root.
docker_run = docker run --rm --user $(shell id -u):$(shell id -g)

fonts = \
	docs/openmaptiles/fonts/Open\ Sans\ Bold/0-255.pbf \
	docs/openmaptiles/fonts/Open\ Sans\ Italic/0-255.pbf \
	docs/openmaptiles/fonts/Open\ Sans\ Regular/0-255.pbf

.PHONY: all
all: $(fonts) $(tiles) $(stylejson)

.PHONY: clean
clean:
	rm -rf docs/zxy
	rm -f $(pmtiles) $(tilejson) $(stylejson)
	rm -f $(params) $(zxy_config)
	rm -f $(admin_osmjson) $(admin_geojson) $(admin_poly) $(admin_pbf)

# Also remove the downloaded OpenStreetMap data and the unpacked fonts
.PHONY: clean-all
clean-all: clean
	rm -rf tmp/osm
	rm -rf docs/openmaptiles/fonts/Open\ Sans\ Bold
	rm -rf docs/openmaptiles/fonts/Open\ Sans\ Italic
	rm -rf docs/openmaptiles/fonts/Open\ Sans\ Regular

.PHONY: test
test:
	node --test

.PHONY: FORCE
FORCE:

# Changes only when a setting changes, so that everything is rebuilt then.
$(params): FORCE
	@mkdir -p $(@D)
	@echo '$(REGION)|$(ADMIN)|$(CLIP_TO_ADMIN)|$(TILE_FORMAT)|$(BASE_PATH)|$(TILES_URL)|$(START_VIEW)' > $@.new
	@if cmp -s $@.new $@; then rm $@.new; else mv $@.new $@; fi


#
# docker
#
# `yuiseki/vector-tile-builder` is only needed for `make start` and CLIP_TO_ADMIN

# Build `yuiseki/vector-tile-builder` docker image
.PHONY: docker-build
docker-build:
	docker build . -t yuiseki/vector-tile-builder:latest

# Push `yuiseki/vector-tile-builder` docker image to docker hub
# MEMO: require `docker login`
.PHONY: docker-push
docker-push:
	docker push yuiseki/vector-tile-builder:latest


#
# OpenStreetMap data
#
# Download OpenStreetMap data as Protocolbuffer Binary format file
$(region_pbf):
	mkdir -p $(@D)
	curl \
		--location \
		--continue-at - \
		--retry 5 \
		--retry-delay 20 \
		--retry-all-errors \
		--fail \
		--output $@.part \
		https://download.geofabrik.de/$(REGION)-latest.osm.pbf
	mv $@.part $@

QUERY = data=[out:json][timeout:30000]; relation["boundary"="administrative"][~"^name(:en)?$$"~"^$(ADMIN)$$"]; out geom;
$(admin_osmjson): $(params)
	curl 'https://overpass-api.de/api/interpreter' \
		--user-agent 'vector-tile-builder (https://github.com/yuiseki/vector-tile-builder)' \
		--retry 5 \
		--retry-delay 30 \
		--fail \
		--data-urlencode '$(QUERY)' > $@
	@jq -e '.elements | length > 0' $@ > /dev/null \
		|| { echo 'error: no administrative boundary named "$(ADMIN)" was found' >&2; exit 1; }

$(admin_geojson): $(admin_osmjson)
	$(docker_run) \
		--mount type=bind,source=$(CURDIR)/tmp,target=/tmp \
		yuiseki/vector-tile-builder:latest \
			bash -c "\
				osmtogeojson /$(admin_osmjson) > /$(admin_geojson) \
			"

$(admin_poly): $(admin_geojson)
	$(docker_run) \
		--mount type=bind,source=$(CURDIR)/tmp,target=/tmp \
		yuiseki/vector-tile-builder:latest \
			geojson2poly /$(admin_geojson) /$(admin_poly)

$(admin_pbf): $(admin_poly) $(region_pbf)
	$(docker_run) \
		--mount type=bind,source=$(CURDIR)/tmp,target=/tmp \
		yuiseki/vector-tile-builder:latest \
			osmconvert /$(region_pbf) -t=/tmp/osmconvert_tempfile -B="/$(admin_poly)" --complete-ways -o=/$(admin_pbf)


#
# tilemaker
#
# Convert Protocolbuffer Binary format file to PMTiles format file
$(pmtiles): $(input_pbf) $(params)
	rm -f $@
	$(docker_run) \
		--mount type=bind,source=$(CURDIR),target=/data \
		$(TILEMAKER_IMAGE) \
			$(TILEMAKER_FLAGS) \
			--input /data/$(input_pbf) \
			--output /data/$@

# Static servers such as GitHub Pages can not send `Content-Encoding: gzip` for tiles
$(zxy_config): $(params)
	$(docker_run) --entrypoint cat $(TILEMAKER_IMAGE) config.json \
		| sed 's/"compress": *"gzip"/"compress": "none"/' > $@
	grep -q '"compress": "none"' $@

# Convert Protocolbuffer Binary format file to zxy ordered files and TileJSON
$(tilejson): $(input_pbf) $(zxy_config) $(params)
	rm -rf docs/zxy
	mkdir -p docs/zxy
	$(docker_run) \
		--mount type=bind,source=$(CURDIR),target=/data \
		$(TILEMAKER_IMAGE) \
			$(TILEMAKER_FLAGS) \
			--input /data/$(input_pbf) \
			--output /data/docs/zxy \
			--config /data/$(zxy_config) \
			--process process.lua
	jq -c '.tiles = ["$(TILES_URL){z}/{x}/{y}.pbf"]' docs/zxy/metadata.json > $@


#
# charites
#
# Generate style.json from style.yml
$(stylejson): style.yml $(wildcard layers/*.yml) $(params)
	$(docker_run) \
		--env HOME=/tmp \
		--mount type=bind,source=$(CURDIR),target=/app \
		--workdir /app \
		$(NODE_IMAGE) \
			npx --yes @unvt/charites@$(CHARITES_VERSION) build style.yml $@
	sed -i \
		-e 's|http://localhost:5000/tiles.json|$(source_url)|g' \
		-e 's|http://localhost:5000/|$(BASE_PATH)|g' \
		$@
ifneq ($(strip $(START_VIEW)),)
	jq -c '("$(START_VIEW)" | split("/") | map(tonumber)) as [$$zoom, $$lat, $$lon] | .zoom = $$zoom | .center = [$$lon, $$lat]' $@ > $@.new
	mv $@.new $@
endif


#
# fonts
#
docs/openmaptiles/fonts/Open\ Sans\ Bold/0-255.pbf:
	cd docs/openmaptiles/fonts && unzip Open\ Sans\ Bold.zip
	chmod 777 -R docs/openmaptiles/fonts

docs/openmaptiles/fonts/Open\ Sans\ Italic/0-255.pbf:
	cd docs/openmaptiles/fonts && unzip Open\ Sans\ Italic.zip
	chmod 777 -R docs/openmaptiles/fonts

docs/openmaptiles/fonts/Open\ Sans\ Regular/0-255.pbf:
	cd docs/openmaptiles/fonts && unzip Open\ Sans\ Regular.zip
	chmod 777 -R docs/openmaptiles/fonts

# Launch local tile server
.PHONY: start
start:
	docker run \
		-it \
		--rm \
		--mount type=bind,source=$(CURDIR)/docs,target=/app/docs \
		-p $(PORT):$(PORT) \
		yuiseki/vector-tile-builder \
			http-server \
				-p $(PORT) \
				docs

# Initialize gh-pages branch
.PHONY: init-gh-pages
init-gh-pages:
	git checkout --orphan gh-pages
	git commit --allow-empty -m "empty commit"
	git push -u origin gh-pages
	git checkout main

# Publish ./docs to GitHub Pages, with ignoring .gitignore
.PHONY: gh-pages
gh-pages:
	sed -i '/docs/d' ./.gitignore
	git add .
	git commit -m "Edit .gitignore to publish"
	git push origin `git subtree split --prefix docs main`:gh-pages --force
	git reset HEAD~
	git checkout .gitignore

# Configure Raspberry Pi as Wi-Fi AP
# need to call with sudo
# `sudo make build-wifi-ap`
.PHONY: build-wifi-ap
build-wifi-ap:
	@echo -n "Are you sure? [y/N] " && read ans && [ $${ans:-N} = y ]
	@echo "Starting to configure Wi-Fi AP..."
	cat /etc/rpi-issue
	apt update
	apt upgrade -y
	DEBIAN_FRONTEND=noninteractive \
		apt install -y \
			hostapd \
			dnsmasq \
			netfilter-persistent \
			iptables-persistent
	systemctl unmask hostapd
	systemctl enable hostapd
	cp conf/etc/dhcpcd.conf /etc/dhcpcd.conf
	cp conf/etc/dnsmasq.conf /etc/dnsmasq.conf
	cp conf/etc/hostapd/hostapd.conf /etc/hostapd/hostapd.conf
	cp conf/etc/sysctl.d/routed-ap.conf /etc/sysctl.d/routed-ap.conf
	iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
	netfilter-persistent save
	rfkill unblock wlan
	systemctl reboot
