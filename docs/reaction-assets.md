# Uploaded reaction artwork

Follow-up to PR #65 on staging/prod-refresh.

- Lucky Bastard: uploaded 117005.gif → public/reactions/lucky-bastard.gif
- Bad Beat: uploaded 117006.gif → public/reactions/bad-beat.gif
- River King: uploaded 117007.gif → public/reactions/river-king.gif

GIF bytes are preserved exactly. PNG icons are their first frames, also used for reduced-motion display. Images use object-fit: contain so the wide banners are not distorted or cropped. River King stays inside the winner’s name/avatar panel. Existing trigger conditions, durations, sounds, cooldown and targeting are unchanged. GIFs are cached when the table mounts.

Picker icons now frame each PNG’s visible alpha bounds inside a shared SVG envelope, removing inconsistent transparent canvas padding. Lucky Bastard and Bad Beat travel from the sender to the recipient, landing at 400 ms, then holding and fading. River King remains an automatic winner-only effect.
