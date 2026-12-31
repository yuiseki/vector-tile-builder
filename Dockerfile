# Tools for `make start` and CLIP_TO_ADMIN. The tiles are made by the tilemaker image.
FROM node:24-bookworm-slim

RUN apt-get update \
  && apt-get install -y --no-install-recommends osmctools \
  && rm -rf /var/lib/apt/lists/*

RUN npm install --global \
  http-server@14.1.1 \
  osmtogeojson@3.0.0-beta.5 \
  geojson2poly@0.0.2

WORKDIR /app

CMD ["/bin/bash"]
