# Build and Deploy OpenStreetMap vector tile maps on GitHub Actions and GitHub Pages

## Example

- https://github.com/yuiseki/vector-tile-builder-test
  - https://yuiseki.github.io/vector-tile-builder-test/

## Steps

- Click `Use this template`
- Decide name of your maps
- Update GitHub Pages settings of repository
- Edit `.env`

## Click `Use this template` button of this repository

[![Image from Gyazo](https://i.gyazo.com/961462b0a684ae3fe8b862d67b9cc1d2.png)](https://gyazo.com/961462b0a684ae3fe8b862d67b9cc1d2)

Decide the name of repository of your new maps.  
This name will use the URL of the GitHub Pages.

## Update repository settings

You MUST do this before the first build, or the workflow fails.  
Open `Settings` > `Pages`, and choose `GitHub Actions` as the `Source`.

## Edit and commit `.env` on GitHub

You MUST edit ONLY `REGION`.  
When you commit changes to `main` branch, GitHub Actions will automatically runs with new `.env` value.

NOTE: **GitHub Pages has 1GB size limits.**  
So you MUST NOT choose very large `REGION`.

You can ignore `BASE_PATH`, `TILES_URL` and `PORT` values when you deploy vector tile maps to GitHub Pages.  
Those value will only use when launch local vector tile server.

## Choose where the map starts (optional)

The map shows the whole region at first.  
To start somewhere else, open `Settings` > `Secrets and variables` > `Actions` > `Variables`, and add `START_VIEW` as `zoom/latitude/longitude`, such as `11/35.68/139.76`.

## See your GitHub Pages
