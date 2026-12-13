# Bago I-post — Implementation plan

| Phase | Work | Done when |
| --- | --- | --- |
| 0 · Scaffold | Add React, TypeScript, Vite, CSS tokens, npm scripts, and the basic screen. | The site builds and the editor renders in mobile and desktop layouts. |
| 1 · Rules | Define the profile contract, synthetic profile, import validation, and rule functions. | Unit tests cover word boundaries, email fragments, hashtag limits, mode differences, URLs, and invalid profiles. |
| 2 · Editor | Wire the draft field, profile selection, post/comment modes, findings, hashtag insertion, and copy. | A member can complete the paste-to-copy flow and recover from import or clipboard failures. |
| 3 · Polish | Apply brand assets when ready. Review keyboard, touch, zoom, copy, metadata, and layout. | The production build passes the acceptance cases and includes only intended public assets. |
| 4 · Member feedback | The owner polishes the release, deploys when ready, and shares it with the group. | Members can try the tool and provide actionable feedback through the owner's chosen channel. |

The scaffold and a baseline sample flow are implemented. Rule coverage and visual refinement can continue against the MVP acceptance cases. through the first release unless the owner supplies verified rules. Follow the [development guide](development.md) for checks and the [handoff](handoff.md) for the latest starting point.
