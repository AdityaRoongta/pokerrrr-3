# Table reactions

Enabled in production, staging and local builds. Unknown environments fail closed.
Tap another seated player's avatar/name and choose one of eight icons: Chappal,
Cheers, Money Flying, Tomato Splat, Crown, Laughing Face, Duck or Punch. Your own
name keeps its reload action. Folded players and standing observers retain access.

`SocialService` persists each reaction as a small chat activity entry and queues
its effect separately. Each effect has one sender, one stable target identity,
and one animation. The coordinator broadcasts effects to authenticated viewers;
clients discard duplicates, expired events and effects from other games.
Reconnect restores activity history but never replays animations.

A durable three-second sender cooldown and two concurrent table slots limit
noise. All-in voting, runouts and payout presentation defer effects. Queued
effects expire five seconds after sending, and effects targeting departed or
replaced players are skipped. Queue and animation deadlines share the coordinator
alarm without changing poker state or betting versions.

Reaction sounds have a separate saved mute control in Table Menu. They use normal
browser audio gesture unlocking, with no vibration. Reduced-motion mode shows the
slipper at the target without the flight. The animation has no visible label or
caption; accessible controls describe the action.

## Adding a reaction

1. Add its id, accessible label, duration and impact time to `lib/reactions.mjs`.
2. Add vector art and animation to the renderer registry in
   `app/table-reactions.tsx`, with styles in `app/table-reactions.css`.
3. Add procedural audio to `lib/poker-audio.ts` and the renderer's sound id.

Transport, identity validation, durable history, cooldowns, queuing, freshness,
reduced motion and cleanup are shared. See `PHASE_2.md` for the complete scope.

## Catalogue

| Reaction | Animation | Sound |
| --- | --- | --- |
| Chappal | Fast direct strike, contact flick and jolt | Dry whack |
| Cheers | Two wine glasses meet with a sparkle | Glass clink |
| Money Flying | Banknotes fan and drift away from the target | Paper flutter and twinkle |
| Tomato Splat | Thrown tomato bursts into a splat and droplets | Wet plop/splat |
| Crown | Crown flies over and settles above the target | Rising chime |
| Laughing Face | Face arrives and bounces with tears | Four voiced laugh pulses |
| Duck | Waddles towards the target and leaves a ripple | Double quack |
| Punch | Fast glove jab, contact marks and recoil | Whoosh/thud |

All icons use bundled vector art. The two-row picker stays within the felt and
keeps 52px touch targets. Reduced-motion mode uses a simple arrival/fade for every
reaction, and the shared social mute controls every effect. Chat history records
the matching icon and label rather than showing a slipper for every reaction.

## River King and six-reaction update

The manual catalogue is Chappal, Cheers, Tomato Splat, Laughing Face, Lucky
Bastard and Bad Beat. Punch remains readable in old chat history but cannot be
sent. Existing targeting, cooldown, queuing and mute behavior are unchanged.

River King is server-only. After an all-in closes betting before the river, each
contested contribution pot and each run is checked independently. An outright
winner qualifies only if strictly behind the best eligible turn hand and their
exact turn pot equity is at most 30%. Equity enumerates every possible remaining
river, applies NLH/Omaha card-use rules, and credits ties fractionally. All dealt
hole cards, including folded hands, are blockers. Unknown burns and the other
run's future cards are marginalized; the actual shuffled deck is never consulted.
Tied turn leaders, split/uncontested pots, ordinary river betting and rabbit hunts
are excluded.

A 2.4-second Poseidon/crown/trident/water/RIVER KING animation replaces only the
winner's name/avatar panel, so cards and controls stay visible. It starts when the
qualifying board's result is revealed; multiple qualifying pots/runs produce one
animation per player per hand. It never extends poker presentation deadlines.
The socket event is claimed durably before delivery and is absent from reconnect
snapshots. A disconnected client can miss a celebration but cannot replay it.

Append-only `river-king:<event id>` records contain hand, winner identity, affected
opponent identities, exact equity, pot amount, pot label and run. They commit in
the same transaction as the settled hand; retries do not duplicate records. For
future statistics, count unique (game, hand, winner) for River Kings and unique
(game, hand, winner, affected player) for River Kings suffered; take the minimum
equity and maximum awarded pot amount over the independent pot/run records.
Stable player identities remain server-only; public hand history exposes names,
seats and pot/run details, without exact equities or stable identities. No historical backfill is performed.
