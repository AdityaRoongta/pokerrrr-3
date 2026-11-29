// Shared reaction catalogue. Add a renderer and sound with the same id on the client.
export const REACTIONS = Object.freeze({
  chappal: Object.freeze({ id: 'chappal', label: 'Chappal', icon: '🩴', duration: 1200, impactAt: 420, jolt: true }),
  cheers: Object.freeze({ id: 'cheers', label: 'Cheers', icon: '🍺', duration: 1400, impactAt: 500, jolt: false }),
  tomato: Object.freeze({ id: 'tomato', label: 'Tomato Splat', icon: '🍅', duration: 1200, impactAt: 340, jolt: true }),
  laugh: Object.freeze({ id: 'laugh', label: 'Laughing Face', icon: '😂', duration: 1400, impactAt: 400, jolt: false }),
  lucky: Object.freeze({ id: 'lucky', label: 'Lucky Bastard', icon: '😎', duration: 1800, impactAt: 400, jolt: false }),
  badBeat: Object.freeze({ id: 'badBeat', label: 'Bad Beat', icon: '😫', duration: 1800, impactAt: 400, jolt: false })
});
const retiredReactionLabels = new Map([
  ['punch', { label: 'Punch', icon: '🥊' }],
  ['money', { label: 'Money Flying', icon: '💸' }],
  ['crown', { label: 'Crown', icon: '👑' }],
  ['duck', { label: 'Duck', icon: '🦆' }]
]);
export const reactionHistoryLabel = id => reactionDefinition(id) || retiredReactionLabels.get(id);
export const REACTION_COOLDOWN_MS = 3000;
export const REACTION_LEAD_MS = 200;
export const reactionsEnabled = environment => environment === 'production' || environment === 'staging' || environment === 'local';

export function reactionDefinition(id) {
  return typeof id === 'string' && Object.hasOwn(REACTIONS, id) ? REACTIONS[id] : null;
}

export const RIVER_KING = Object.freeze({ id: 'riverKing', label: 'River King', duration: 2400, impactAt: 400, jolt: false });
export const effectDefinition = id => id === 'riverKing' ? RIVER_KING : reactionDefinition(id);

// Never replay on reconnect, tab restore or repeated HTTP/socket delivery.
export function acceptReaction(event, code, seen, now = Date.now()) {
  const definition = effectDefinition(event?.reaction);
  if (!definition || event.code !== code || typeof event.id !== 'string' || seen.has(event.id)
    || !Number.isFinite(event.startedAt) || now >= event.startedAt + definition.duration
    || event.startedAt > now + (event.reaction === 'riverKing' ? 120000 : 2000) || !(event.from?.seat === null || Number.isInteger(event.from?.seat))
    || !Number.isInteger(event.to?.seat) || event.from.seat !== null && event.from.seat === event.to.seat) return false;
  seen.set(event.id, event.startedAt + definition.duration);
  for (const [id, expiresAt] of seen) if (expiresAt < now - 5000) seen.delete(id);
  return true;
}
