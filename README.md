# 5041 Training and Resources

A static GitHub Pages site for 5041 CyBear Robotics.

| Page | File |
| --- | --- |
| Landing page | `index.html` |
| Training home | `training.html` (lists modules from `site-assets/js/site-manifest.js`) |
| Resources | `resources.html` (links are in `site-assets/js/resources-data.js`) |
| ROAR report form | `roar-report.html` |
| Mentor training admin | `training-admin.html` |

`site-assets/css/site.css` has the shared look: colors, top bar, slanted bars, tabs and footer. Training pages add `training.css` (title area, module list, sign-in) and `lesson.css` (lessons and labs). When you change a CSS or JavaScript file, raise the `?v=` number where pages load it, so browsers don't keep the old one.

| To do this | Look here |
| --- | --- |
| Add or fix a resource link | `site-assets/js/resources-data.js` |
| Write or edit a training module | `LESSON-AUTHORING-GUIDE.md` |
| Set up student sign-in and saved progress | `cloudflare/training-api/README.md` |
| Change how pages work or look | `STUDENT-DEVELOPER-GUIDE.md` |
| Finish the FRC Scouting module | The old draft is in `FRC-trainings/drafts/` |

This repository is public. Never commit passwords, access codes or student information.
