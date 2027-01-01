// What the hands do, from keys: each hand rests with a little brake on, goes down while its key is held (quickly at first, then deeper and deeper) or all the way up.
// An ordinary pull leans a little and stays tame; a hard one leans all the way and goes deep enough for wing overs, spirals and spins.
// Plain numbers, runs in node. 0 = hand at the pulley, 1 = arm stretched down.
export const REST = .18, INSIDE = { v: .65 };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), go = (v, to, d) => v + clamp(to - v, -d, d);
export class Hands {
  constructor() { this.reset(); }
  reset() { this.l = this.r = REST; this.lean = 0; this.ears = 0; }
  // l, r: pull; ul, ur: hand up; hard: pull hard; ears: hold the tips in
  step(dt, { l, r, ul, ur, hard, ears }) {
    const deep = (v, both) => hard ? (v < .58 || both ? 2.8 : .18) : both ? (v < .6 ? 2 : .3) : v < .4 ? 2 : .05;
    const one = (v, me, up, other, off) => me ? go(v, other ? 1 - INSIDE.v * Math.max(0, off) /* leaning away from this hand: the inside one stays the deeper */ : hard ? 1 : .7, dt * deep(v, other)) : go(v, up ? 0 : other ? .06 : REST, dt * (up || other || hard ? 2.2 : 1.1)), a = one(this.l, l, ul, r, this.lean), b = one(this.r, r, ur, l, -this.lean); this.l = a; this.r = b;
    const to = ((r ? 1 : 0) - (l ? 1 : 0)) * (hard ? 1 : .6); this.lean = go(this.lean, to, dt * (to ? 2.4 : l && r ? .12 : 1.2)); /* the second hand comes down too: the weight stays where it was */ this.ears = ears ? 1 : 0;
  }
}
