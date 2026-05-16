# SAMURAI SPIRITS (2019)

Mirror of [https://www.snk-corp.co.jp/official/samuraispirits/](https://www.snk-corp.co.jp/official/samuraispirits/), preserved as part of the [fgcmirror](https://github.com/fgcmirror) project.

Live at <https://samurai-spirits-2019.fgcmirror.com>.

## Source

- **Category**: Official game site
- **Original URL**: <https://www.snk-corp.co.jp/official/samuraispirits/>
- **Original host**: `www.snk-corp.co.jp`
- **Captured at**: 2026-05-16T19:03:12.071484Z
- **Tool**: `wget`

### Scope

Scope /official/samuraispirits/ (depth 2). Wayback calendar leak at official/ deleted (out-of-scope wget pull). Hero videos /video/samuraispirits/{ss,backmovie_golden}.mp4 fetched into video/samuraispirits/ and HTML server-absolute refs rewritten to relative. Cross-locale (/cn /kr /zh /us /games/samuraishodown) and sister-product (/official/samuraispirits_switch, /official/samuraispirits-portal/*, /sesp) links rewritten to absolute snk-corp.co.jp URLs — those stay live outbound (US site and portal will be re-pointed to fgcmirror.com after publish). 60 missing refs recovered via direct live fetch (rollover siblings, system7-10.jpg, fpro images that the HTML mis-referenced with page-relative paths). Remaining missing_assets are dead refs in SNK's own bundle: slick carousel fonts, vegas overlay, glyphicons fonts, more.js, snk_animfmt9.js, jquery.nicescroll, apple-touch-icon, ogp.jpg, prev.png, ss_img06.jpg, bg_ffcotw_v13.mp4, and a typo "js/06.png" in the vegas slideshow config — all 404 on the live origin too.

## Snapshots used

- **Captured live** from <https://www.snk-corp.co.jp/official/samuraispirits/> on 2026-05-16T19:03:12.071397Z.

## Notes

- 20 referenced path(s) not mirrored locally (typically external links to live pages on the original host):
  - `css/fonts/slick.eot`
  - `css/fonts/slick.svg`
  - `css/fonts/slick.ttf`
  - `css/fonts/slick.woff`
  - `css/overlays/02.png`
  - `fonts/glyphicons-halflings-regular.eot`
  - `fonts/glyphicons-halflings-regular.svg`
  - `fonts/glyphicons-halflings-regular.ttf`
  - `fonts/glyphicons-halflings-regular.woff`
  - `fonts/glyphicons-halflings-regular.woff2`
  - `gamesystem/js/06.png`
  - `img/common/apple-touch-icon.png`
  - `img/ogp.jpg`
  - `img/prev.png`
  - `img/ss_img06.jpg`
  - `js/06.png`
  - `js/jquery.nicescroll.min.js`
  - `js/more.js`
  - `js/snk_animfmt9.js`
  - `video/bg_ffcotw_v13.mp4`

## Contributing

Found a missing asset or better version?

Feel free to open a PR.
