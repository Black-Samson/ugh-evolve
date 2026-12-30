"""Checks that holding a finger down works in the awkward cases a phone can cause.

Run: python3 test/touch.py
"""
from common import game


def finger(page):
    cdp = page.context.new_cdp_session(page)
    return lambda kind, y=600: cdp.send("Input.dispatchTouchEvent", {
        "type": kind, "touchPoints": [] if kind == "touchEnd" else [{"x": 195, "y": y}]})


def tap_start(page, touch):
    touch("touchStart", 560); page.wait_for_timeout(60); touch("touchEnd"); page.wait_for_timeout(200)


def case(name, during=None, start_by_holding=False):
    with game(phone=True) as page:
        touch = finger(page)
        if start_by_holding:
            touch("touchStart", 560)
        else:
            tap_start(page, touch); touch("touchStart")
        page.wait_for_timeout(500 if start_by_holding else 150)
        if during:
            page.evaluate(during)
        page.wait_for_timeout(800)
        holding, work = page.evaluate("[__ugh.S.holding, __ugh.S.work]")
        touch("touchEnd"); page.wait_for_timeout(80)
        released = not page.evaluate("__ugh.S.holding")
        ok = holding and work > .4 and released and not page.errors
        print(f"{'PASS' if ok else 'FAIL'}  {name}")
        return ok


if __name__ == "__main__":
    results = [
        case("a normal hold"),
        case("the page loses focus during a hold", "() => { dispatchEvent(new Event('blur')); }"),
        case("the phone cancels the pointer during a hold",
             "() => { for (let i = 0; i < 9; i++) dispatchEvent(new PointerEvent('pointercancel', { pointerId: i, pointerType: 'touch' })); }"),
        case("the player presses START and keeps holding", start_by_holding=True),
    ]
    raise SystemExit(0 if all(results) else 1)
