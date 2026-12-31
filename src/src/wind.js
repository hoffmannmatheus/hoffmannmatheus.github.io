// One wind field for everything: grass, trees, sound, soaring birds - and, later, a glider.
export class Wind {
  constructor(land) { this.land = land; this.dir = [-0.979, -0.203]; this.speed = 3.2; this.time = 0; this.thermals = []; }
  set(speed) { this.speed = speed; }
  update(dt) { this.time += dt; }
  // velocity in m/s at a world position: [east, up, south]. Slope lift is wind blowing into rising ground.
  at(x, y, z) {
    const L = this.land, h = L.heightAt(x, z), e = 60, gx = (L.heightAt(x + e, z) - L.heightAt(x - e, z)) / (2 * e), gz = (L.heightAt(x, z + e) - L.heightAt(x, z - e)) / (2 * e);
    const agl = Math.max(0, y - h), shear = .55 + .45 * Math.min(1, agl / 60), g = 1 + .22 * Math.sin(this.time * .31 + x * .004) + .14 * Math.sin(this.time * .83 + z * .009);
    const u = this.dir[0] * this.speed * shear * g, w = this.dir[1] * this.speed * shear * g; let up = (u * gx + w * gz) * Math.exp(-agl / 180);
    for (const t of this.thermals) { const d = Math.hypot(x - t.x - this.dir[0] * agl * .25, z - t.z - this.dir[1] * agl * .25) / t.r; if (d < 2) up += t.w * (1 - d * d) * Math.exp(-d * d) * Math.min(1, agl / 80); }
    return [u, up, w];
  }
}
