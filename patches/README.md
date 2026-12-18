# Carried patches

The `Dockerfile` applies each `*.patch` here to the published image's `/rails` with `patch -p1 --fuzz=0`, then rebuilds the stylesheet and the boot cache. A patch whose context an image bump changed fails the build: re-derive it against the new release, or retire it. Never loosen `--fuzz`.

## 0001-manual-import-from-a-download-folder.patch

Adds **Admin → Manual Import**: browse the configured download folders, pick a file or folder, choose or create the book, and import it through Shelfarr's normal post-processing, so the path templates and the import mode apply. With **Hardlink**, a torrent keeps seeding from its original files. Manual downloads resolve to the exact chosen path instead of the download-path heuristics.

- Source: branch `feat/manual-import` of `sovsender/shelfarr`, a fork of `Pedro-Revez-Silva/shelfarr`; the patch is `git diff main feat/manual-import` without `test/`. The tests and Shelfarr's CI run on that branch.
- Regenerate: in that clone, `git diff main feat/manual-import -- . ':(exclude)test' > patches/0001-manual-import-from-a-download-folder.patch`, after rebasing the branch onto the release being packaged.
- Retire when: an upstream Shelfarr release ships a manual import from download folders that honours the import mode.
