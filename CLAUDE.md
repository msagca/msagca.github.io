# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is the source for a Hugo static site (`msagca.github.io`): a catalog of the author's games for
people looking for more of them.
There is no npm/node build step and no Hugo theme: layouts, CSS and JS are hand-written in this repo
(`layouts/`, `assets/css/`, `assets/js/`) and bundled by Hugo's asset pipeline (`resources.Get`,
`js.Build`, `resources.Concat`, `minify`, `fingerprint`).

## Common commands

- `hugo server -D` runs the local dev server with drafts (default: http://localhost:1313).
- `hugo --gc --minify` makes the production build in `public/`, as CI does.
- There are no lint, test or typecheck commands.

CI (`.github/workflows/deploy.yml`) builds on push to `main` with the latest Hugo and
deploys to GitHub Pages. Images are tracked with Git LFS (`.gitattributes`: `*.gif`, `*.jpg`, `*.png`,
`*.webm`).

## Adding a game

Add `content/game/<name>/index.md` with its screenshots beside it (JPEG, about 1920px wide). It is
served at `/<name>/` and joins the homepage grid. Front matter:

- `title`, `description` (the one-line tagline), `date`.
- `note` is an optional Markdown line under the tagline on the game's page; the demos use it to say they are
  free demos of the engine.
- `features` (`name`, `link`, `text`) lists what a demo shows of the engine; leave it out for other games.
- `weight` orders the covers, lowest first. The engine demos are at 100 and up, so full games go below 100.
- `image` is the cover and the social preview; `focus` is its CSS `object-position`.
- `accent` colors the buttons (dark text sits on it) and a cover's title on hover; `shade` is the dark color of the game's page.
- `source` (a GitHub icon), `store` and `download` (buttons) are links on the game's page, each optional.
- `shots` (`file`, `name`, `alt`) are the hero pictures the visitor picks between, under `shotsLabel`.

The body is the "How it plays" text, ideally two short paragraphs, which sit side by side.

## Architecture

- **Config** is split by concern under `config/_default/`. Games are served at `/<slug>/` (`permalinks.toml`).
  `menu.toml` has the `social` links at the top of every page. `static/img/gamepad.svg` is both the tab icon
  and the link to the homepage there.
- **Games**: `layouts/index.html` draws a cover for each game (`partials/game-cover.html`) and
  `layouts/game/single.html` a game's page. Both take pictures through `partials/game-image.html`, which
  makes the smaller sizes and fails the build when a file is missing. The styles are in `games.css`; text
  on a game's art or page is light on its `shade` in light and dark mode alike. `game-shots.js` switches the
  hero picture.
- **Missing addresses**: GitHub Pages serves `layouts/404.html` for them, which redirects to the homepage.
- **CSS** files are concatenated in `head.html`: a new one must be added to its `$css` slice.
- **Sizes**: text sizes (`--text-*`), spacing (`--space-*`, and `--pad` from the page's edges) and `--icon` are
  set in `base.css`. Use them rather than new values.
- **JS** files are built one by one in `layouts/_default/baseof.html`, each its own deferred script.
- **Theming**: light and dark, one block each in `colors.css`, following the OS setting.
