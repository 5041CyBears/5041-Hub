# 5041 Hub

The training and resources website for 5041 CyBear Robotics. It's a plain website on GitHub Pages:
when a change is merged into `main`, the live site updates itself in a few minutes.

**Live site:** https://5041cybears.github.io/5041-Hub/

## Pages

| Page | File |
| --- | --- |
| Landing page | `index.html`. Links to training, resources, the time clock and the ROAR report |
| Training home | `training.html`. The FRC and FTC tabs, with a picture for every module |
| Training modules | `FRC-trainings/modules/` and `FTC-training/modules/`. What they say is in `lessons/` |
| Resources | `resources.html`. The links are in `site-assets/js/resources-data.js` |
| ROAR report form | `roar-report.html` |
| Training admin, for mentors | `training-admin.html` |

`5041-resources.html`, `FRC-resources.html`, `FTC-resources.html` and `LEGO-League-resources.html` only send
old links to the right part of `resources.html`. Leave them in place.

## Folders

| Folder | What's in it |
| --- | --- |
| `lessons/` | The words, pictures and questions of every module, one file each |
| `site-assets/` | The site's CSS and JavaScript |
| `shared/assets/` | Pictures, PDFs and audio. Where they came from is in `shared/assets/README.md` |
| `cloudflare/training-api/` | The server for student sign-in and saved progress |
| `FRC-trainings/drafts/` | The old draft of FRC Scouting, the one module that's still "Coming soon" |
| `google-apps-script/roar-reporting/` | Old code. ROAR reports now go to Cloudflare, and the site doesn't use this |

## What to read

| To do this | Look here |
| --- | --- |
| Write or edit a training module | `LESSON-AUTHORING-GUIDE.md` |
| Change a picture, or credit one | `shared/assets/README.md` |
| Change how pages look or work | `STUDENT-DEVELOPER-GUIDE.md` |
| Add or fix a resource link | `site-assets/js/resources-data.js` |
| Set up or look after student sign-in | `cloudflare/training-api/README.md` |

## Making a change

1. Make a branch. Don't work on `main`, because it's the live site.
2. Change the files, and try the pages on your computer. `STUDENT-DEVELOPER-GUIDE.md` says how.
3. Push the branch, open a pull request, and have someone else look at it.
4. After it's merged, wait about 10 minutes and refresh the live page.

## Connected services

The time clock is its own site, in the `Hours-Tracker-App` repository. ROAR reports and student progress are each
saved by a Cloudflare Worker. The code for the ROAR one isn't in this repository. Its public address is in
`site-assets/js/roar-config.js`.

**This repository is public.** Never commit passwords, access codes, rosters or private student information.
