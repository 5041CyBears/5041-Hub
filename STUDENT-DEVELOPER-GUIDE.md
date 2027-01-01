# 5041 Training Site: Student Developer Guide

To write a training module, use `LESSON-AUTHORING-GUIDE.md`. You only need this guide to change how
the pages look or work.

The site is plain HTML, CSS and JavaScript. There's nothing to build.

## What draws each page

| Page | Files |
| --- | --- |
| Training home | `training.html`, `home-training.js`, `training.css` |
| Title area of a module | `training-shell.js`, `training.css` |
| Lessons, activities, final check, certificate | `lesson-engine.js`, `lesson.css` |
| Labs (motor, PID, swerve) | `lesson-widgets.js`, `lesson.css` |
| Resources | `resources.html`, `resources.js`, `resources-data.js`, `site.css` |
| Sign-in and saved progress | `training-account.js`, `training-config.js` |

JavaScript is in `site-assets/js/`, and CSS is in `site-assets/css/`. Every module is listed in
`site-manifest.js`. The training home and the title areas read their names, pictures and times from it.

## The look

- Red Berry `#980000`, black, grays and white. Audiowide for titles, Droid Sans for headings and
  buttons, Droid Serif for reading.
- Sharp corners and slanted ends. Use the `slab`, `tab` and `meter` classes from `site.css`.
- White for reading, light gray for activities, black for labs.

## Before you commit

- Raise the `?v=` number where pages load a file you changed.
- Try it at phone width, and with only the keyboard.
- Get an answer wrong, then right. Refresh, and check that it was saved.
- Open the browser's Console and look for errors.
