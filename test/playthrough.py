"""Plays the whole story in real time with a real mouse, from the title to the ending (about 90 seconds).

Run: python3 test/playthrough.py
"""
import time

from common import game

STATE = """(() => { const u = __ugh, S = u.S, f = u.foe(), B = u.B(); let rock = 999;
  if (S.mode === 'bonus' && S.bonus === 'ride') { const o = B.things.find(o => o.k === 'rock' && o.x - B.x > 270); if (o) rock = o.x - B.x - 270; }
  return { mode: S.mode, bonus: S.bonus, over: S.over, begun: S.begun, foe: f && f.st, rock, air: B.y < 0, vy: B.vy, held: S.holdT, holding: S.holding, shot: B.shot }; })()"""


def wants_to_hold(s):
    if not s["begun"]:
        return True
    if s["mode"] == "play":
        return s["foe"] != "leap"
    if s["bonus"] == "ride":
        return s["vy"] > 200 if s["air"] else s["rock"] >= 230
    return s["held"] < .55 if s["holding"] else s["shot"] < 0


if __name__ == "__main__":
    with game() as page:
        page.mouse.click(195, 500)
        down, started = False, time.time()
        while time.time() - started < 240:
            s = page.evaluate(STATE)
            if s["mode"] == "end":
                break
            if s["mode"] in ("win", "bonusend", "lose"):
                if down:
                    page.mouse.up(); down = False
                if s["over"] > 1:
                    page.mouse.click(195, 760); page.wait_for_timeout(200)
                continue
            hold = wants_to_hold(s)
            if hold != down:
                page.mouse.down() if hold else page.mouse.up(); down = hold
            page.wait_for_timeout(8)
        assert s["mode"] == "end", f"stopped at {s}"
        assert not page.errors, page.errors
        print(f"PASS  reached the ending in {time.time() - started:.0f} s, no errors")
