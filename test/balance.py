"""Plays each age many times with simulated players and prints how they did.

Run: python3 test/balance.py
"""
from common import game

RUNS = 200

# kind: how the player decides when to hold. rt: reaction time in seconds. slip: chance of reacting late.
PLAY = """([age, kind, rt, slip, runs]) => {
  const u = __ugh, S = u.S, R = []; u.setPaused(true);
  for (let n = 0; n < runs; n++) {
    u.playMode('single', age); u.press();
    let key = '', since = 0, r = rt, late = false, clock = 0;
    while (S.mode === 'play' && clock < 90) {
      const f = u.foe(), k = f.n + f.st + f.pair;
      if (k !== key) { key = k; since = 0; r = rt * (.8 + Math.random() * .5); if (f.st === 'growl') late = Math.random() < slip; }
      since += u.DT; clock += u.DT;
      let hold = true;
      if (kind === 'mash') hold = clock % .16 < .08;
      if (kind === 'person') hold = late && (f.st === 'growl' || f.st === 'leap')
        ? !(f.st === 'leap' && since > .42)
        : !((f.st === 'growl' && since > r) || f.st === 'leap' || (f.st === 'gone' && since < .25));
      if (hold && !S.holding) u.press();
      if (!hold && S.holding) u.release();
      u.step(u.DT);
    }
    R.push([S.mode === 'win', S.elapsed, S.bites]);
  }
  const wins = R.filter(r => r[0]), mean = (i, a) => a.length ? a.reduce((x, r) => x + r[i], 0) / a.length : 0;
  return { wins: wins.length, time: mean(1, wins), bites: mean(2, R) };
}"""

PLAYERS = [("new player", "person", .42, .30), ("average player", "person", .33, .12), ("fast mashing", "mash", 0, 0)]

if __name__ == "__main__":
    with game() as page:
        for name, kind, rt, slip in PLAYERS:
            for age in range(5):
                r = page.evaluate(PLAY, [age, kind, rt, slip, RUNS])
                print(f"{name:15} age {age + 1}: won {r['wins']:3} of {RUNS}, {r['time']:4.1f} s, {r['bites']:.2f} bites")
        assert not page.errors, page.errors
