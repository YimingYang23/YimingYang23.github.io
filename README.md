
# Yiming Yang — Academic Homepage

Static academic website hosted on GitHub Pages at https://yimingyang23.github.io/.

## Update content

- Edit biography, news, experience and service in `index.html`.
- Edit paper metadata in `assets/publications.json`, then run `python scripts/render_publications.py` to refresh the English HTML. Install the authoring dependency with `python -m pip install -r scripts/requirements.txt`. Publications remain visible without JavaScript.
- Run `python scripts/build_chinese.py` after English updates; reviewed Chinese translations live in that script. New English prose needs a corresponding Chinese translation.
- English CV: `files/Yiming_Yang_CV.pdf`. Chinese CV: `files/Yiming_Yang_CV_ZH.pdf`. Both languages are linked on both pages.
- Styles: `assets/site.css`. Search, filters, citation copying and demo controls: `assets/site.js`.
- Update the footer and `sitemap.xml` when publishing content changes.

## Preview

Run `python -m http.server 8765 --bind 127.0.0.1` and open http://127.0.0.1:8765/.
No package installation or build service is required to serve the site. DM Sans, Newsreader, Noto Sans SC and Noto Serif SC are served locally, with system-font fallbacks.

## Bright bilingual redesign

`index.html` is English; `zh.html` is Chinese. Both use a fixed light palette. Theme switching, saved theme preferences, and dark styles are removed. Repeated decorative labels and obvious playback instructions are omitted.

The original two demo tabs include six surround-view scenes and two lane-view scenes (05 and 06), with keyboard-accessible tabs, scene thumbnails, native playback/full-screen controls and direct video links. Videos only load when played or selected; switching tabs pauses the previous player. The public gallery uses descriptive scene labels and generic filenames; method names, manuscript titles, submission status, and original source filenames are omitted. Original media mappings remain in private backups. Asset sources and font licenses are recorded in `assets/SOURCES.md`.

The pre-redesign site is backed up in `_private/backups/website-before-light-rebuild-20260907.zip`.

## September 2026 content update

- Replaced the former RelTopo preprint entry with its published CoPo / KDD 2026 version (same arXiv record, 2506.13553), using the supplied paper and citation.
- Added the May 2026 CSC scholarship, incoming NTU AutoMan Lab visit (October 2026–October 2027), and reviewer appointments.
- Education dates and degree names follow the provided CV, which differs from the former site's dates.
- Existing publications and preprint status are retained. The CV separately lists manuscripts under review.
- Original website ZIP and original CV files are backed up locally in `_private/backups/`. This directory is ignored by Git and excluded from GitHub Pages. A second CV backup is saved in its original folder.

The original site used styling adapted from Zeqing Yuan's academic homepage. The current design is a custom static implementation.

## September 7 publication audit

The bilingual pages contain 25 research works, including two manuscripts under review (TopoMind and TopoVLM) shown without full-text links. TopoMind marks Yihuan Yao and Yiming Yang as equal contributors. The previous Scholar audit covered 20 distinct publications and preprints. Google Scholar lists 22 records: the two Chinese journal papers are omitted by author request, and the earlier RelTopo record is represented by its published CoPo version. AgentsEval and FutureX were added after comparison; Reasoning to Regulate (arXiv:2607.24199) was supplied separately by the author.

The two original demo categories highlight temporal modeling and VLM understanding. Embedded method-name headers are replaced with generic labels in all eight web videos and their thumbnails; the original author media remain in private backups.

## Education and theses

Education follows the biography. Ph.D. candidacy is reflected in both page languages and both CVs. On the website, the July 2026 qualifying examination appears only in the news. Each completed degree has a compact thesis PDF link; author-supplied PDF files in `files/` remain unmodified. Degree dates follow the CV; the supplied master's PDF cover is dated September 6, 2026, while the education record ends in June 2024.

Body copy is 16px; small labels and metadata are generally 12–14px. The mobile education layout and scene grids accommodate the larger text.

The Selected toggle combines with topic and text filters. It includes papers whose first listed author is Yiming Yang and papers whose `equal_contribution` list explicitly includes Yiming Yang. Add confirmed co-first authors to that list; a trailing author asterisk alone is not treated as equal contribution.

## November 2, 2026 update

Added RoXDrive as a 2026 preprint, with its method framework and paper/code links. The NTU visiting appointment is now marked ongoing for October 2026–October 2027 in both page languages.

## November 16, 2026 update

Replaced the TopoStreamer entry with its accepted TopoX / KDD 2027 version, retaining one research entry and first-author selection. Updated authors, framework, code and weight links, and acceptance news. Both CVs now list TopoX among accepted publications instead of manuscripts under review. The arXiv record still carries the earlier title, so the new card links to code and weights.

## DualTopo update — November 16, 2026

Replaced FASTopoWM with DualTopo, using the author-provided current manuscript, framework and author order. The paper link serves that manuscript; code and weights link to the DualTopo repositories. Status remains under review, and both CV entries are synchronized. Research and selected-paper counts stay unchanged.

## Cumulative visitor count

The footer shows only total visitors, shared by both language pages, using Flag Counter Ete6. Its default 24-hour deduplication applies: this is not a lifetime count of distinct people. The production-only tracking image remains; local previews do not count. `assets/visitor-count.js` reads the hourly aggregate from the `visitor-stats` branch, with a local fallback and no fabricated zero when fetching fails.

The hourly workflow publishes only `totals.visitors` and update metadata. No country breakdowns, monthly aggregates, or map assets are rendered or generated. The upstream provider supplies country totals that the script sums in memory, without double-counting subregions. Decreasing or invalid totals are rejected; bounded retries and atomic writes preserve the previous valid count. `python scripts/test_visitor_stats.py` checks these behaviors. Previous map data is backed up privately.

Added the SYNTAX scoring medical AI preprint (arXiv:2609.23553), with its framework and code link, to both homepage languages and CVs on November 16, 2026. At that point there were 24 website research entries; the first/co-first-author selection remains 11.

The Agentic Driving tab defaults to the page language and offers both narrated films with independent chapter timings. The paper card links to the project page and the local demo. Use the corresponding field for co-corresponding authors.
