# loocnguyn.github.io

| Page | What is on it |
| --- | --- |
| https://loocnguyn.github.io | All my links |
| https://loocnguyn.github.io/projects/ | Where to go: releases, tools or games |
| https://loocnguyn.github.io/releases/ | Apps that people use together |
| https://loocnguyn.github.io/tools/ | Free tools, each used by one person at a time |
| https://loocnguyn.github.io/prs/ | Public contribution: my merged and open pull requests, read live from GitHub |

The links page is `index.html`: edit it and push to `main`.

To add a project to the releases or tools page:

1. Add it to `projects.json`. `page` is `releases` when several people use it together, and `tools` when one person uses it alone. A release needs a `date`. `color` goes behind the picture: pick one that stands out from it.
2. Put a 640 x 400 picture in `shots/`.
3. Run `node build.mjs` and push to `main`.

The pictures in `art/` are made from screenshots of the apps and free CC0 sprites: Gothicvania by [ansimuz](https://ansimuz.itch.io), heroes by [LuizMelo](https://luizmelo.itch.io) and [16x16 DungeonTileset II](https://0x72.itch.io/dungeontileset-ii) by 0x72.
