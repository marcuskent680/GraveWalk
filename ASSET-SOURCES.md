# Asset sources and release checks

Use this checklist when replacing assets or preparing a release. Keep signed permissions, contracts, invoices and private production files outside the public repository. Record their internal reference alongside each asset or batch.

## Evidence on file

| Material | Evidence | Open checks |
| --- | --- | --- |
| Inherited game images | The 28 December 2026 UK release review traced 61 of 64 unique embedded images in revision `ed0e7f7` to the supplied `gravewalk_last_light.html`. | This count belongs to that review. Repeat the comparison after changes. A matching image establishes file history only. Confirm who created each image and who can license it. |
| Game code, UI and website artwork | `game/index.html` draws skill icons, the HP symbol and route markers. The site uses sprite sheets in `website/public/art/`, character portraits and gameplay captures. | Keep the source artwork and scripts for each export. Document contributors, commissioned work, input assets, AI generation records and permissions for the logo, characters, environments and promotional images. |
| Fonts | `website/public/fonts/Head.woff` is Barlow Condensed Bold and `Round.woff` is Nunito Bold. Both SIL OFL 1.1 notices are in `website/public/fonts/OFL.txt` and the game HTML. | Retain both notices and verify replacement fonts against the files actually shipped. |
| Website software | `website/public/third-party-notices.txt` covers React, React DOM, Scheduler, Framer Motion, Motion DOM, Motion Utils, Lucide including Feather, Tailwind CSS, Rolldown and Vite core. | On every dependency change, compare bundled modules and installed versions with their licence texts, update the notices and retest both footer links. |
| Audio and video | `game/audio/` contains lobby, forest, desert, ice and boss tracks. The website ships a trailer, captions and a cover. The review identified source recordings and edit scripts. | Retain music and voice stems, sound effects, generation records, commercial-use terms and releases. Check each track and final mix for advertising rights. The review did not check audio fingerprints. |

## Record each change

For every asset or batch, log the shipped path, SHA-256, creator or supplier, source and date, licence or permission reference, permitted uses, required credit, edits, reviewer and release commit. Confirm coverage for modification, distribution, paid features and advertising in each intended territory. Replace or withhold anything with unresolved rights.

## Before shipping

- [ ] Review the title, logo, store presentation and overall lobby design separately. Preserve dated evidence of first use and record trade mark clearance for intended markets.
- [ ] Check the game, icons, screenshots and trailer for old medical emblems and out-of-date branding. Verify new exports against the current build.
- [ ] Archive raw gameplay for advertised effects and damage. Check the final edit, captions and narration against normal play. Test both trailer buttons and check platform disclosure settings for AI voices and promotional content.
- [ ] Recheck free-progression claims after economy changes. Keep paid packs disabled pending review of payments, age limits, random rewards, odds and duplicate weighting.
- [ ] Run `npm ci` and `npm run build` in `website/`. On the release host, keyboard-test both footer links and confirm `/third-party-notices.txt` and `/fonts/OFL.txt` serve complete text files.
