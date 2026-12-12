# Second Act

Open index.html in a browser or host the contents of this directory at the root of a static site. Serve MP4 files with byte-range support. No package installation or build step is needed. The contact form is a preview. The noindex directive is not access control.

## Deployment

Keep all files together. Upload the new media, fonts and licenses first. Then replace index.html, styles.css, story.js and README.md together. The previous sequence-*.js bundles are no longer requested. Keep the previous version in Git history for rollback.

## Implementation

- The story uses 16 Full HD H.264 clips for phones and desktop. The first view loads only the poster, page code and fonts. Scrolling loads the current clip and anticipates the next clip.
- Edit copy in index.html and framework text in story.js. Edit type, controls and spacing in styles.css.
- Open Props 1.7.23 size tokens are bundled in styles.css. Caveat and Quicksand are served locally. License files accompany the assets.
- Design references were scrolltide/ai-studio-skill c8f31ea and nextlevelbuilder/ui-ux-pro-max-skill d638695. They are design resources, not production scripts.
- Tested with axe-core 4.14.1 in Chromium on phone and desktop layouts. Recheck contrast over moving imagery, keyboard and touch behavior manually after edits.

## Deferred performance work

Keep the HD master for comparison. Test an adaptive 1080p desktop and 720p phone version, network-aware prefetching, cache policies and CDN delivery. Targets are 25–35 MB desktop, 10–15 MB phone, initial transfer below 500 KB and opening under two seconds on a defined connection. Check seek latency and visual fidelity against this version before switching.
