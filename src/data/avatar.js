/**
 * What the home avatar does when it's clicked or tapped: one reaction per
 * press, in order, each with a speech-bubble line. `anim` names a keyframe
 * set in `Home/Avatar.module.css`.
 */
export const AVATAR_REACTIONS = [
  { anim: 'wave', line: 'Hey! 👋 Welcome in.' },
  { anim: 'hop', line: 'Got a problem? Let’s ship the fix.' },
  { anim: 'spin', line: 'Full-stack, all the way round. 🌀' },
  { anim: 'nod', line: 'Tests first. Always. ✅' },
  { anim: 'wave', line: 'Want a price? Try the estimator on /services.' },
];

/** How long a reaction (and its bubble) stays on screen. */
export const AVATAR_REACTION_MS = 2600;
