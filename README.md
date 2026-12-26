# Stories Beyond Sundays — high-fidelity prototype

Real stories of lives transformed by Jesus. *This is my story. Could it become yours?*

## Run it
Any static server that supports HTTP range requests (needed for video seeking):
```bash
npx http-server . -p 8080 -c-1
```
Then open http://localhost:8080. (Python's `http.server` plays video but can't seek.)

## What's here
- `index.html`, `assets/`: the prototype (no build step, no framework)
- `assets/js/core.js`: state, i18n, router, player, clip feed
- `assets/js/views-public.js`: home, discover, clips, story, search
- `assets/js/views-journey.js`: gospel, responses, discipleship, churches, share
- `assets/js/views-portal.js`: church portal, admin, investors, brand
- `content/stories.json`: the 13 fictional demo stories (single source of truth)
- `media/`: generated stills, clips, films and captions
- `tools/gen_media.py`: procedural media generator; `tools/build_data.py`: compiles `data.js`
- `docs/`: strategy, design system, IA, developer spec, growth plan
- `tests/`: Playwright smoke, journey and axe accessibility checks (expect the site on http://localhost:8766; need `playwright` and `axe-core`)
- `screenshots/`: QA captures

## Rebuild media
```bash
python3 -m pip install numpy pillow fonttools brotli
MSYS_FONTS=/path/to/ttf-fonts python3 tools/gen_media.py && python3 tools/build_data.py
```

**All stories, people, churches and figures are fictional demonstrations.** Every action is simulated and stays in the browser.
