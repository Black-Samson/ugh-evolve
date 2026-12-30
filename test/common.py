"""Opens the built game in a headless browser with its test hook (#test) switched on."""
import contextlib
import pathlib

from playwright.sync_api import sync_playwright

URL = (pathlib.Path(__file__).resolve().parent.parent / "index.html").as_uri() + "#test"


@contextlib.contextmanager
def game(phone=False, width=390, height=844):
    with sync_playwright() as p:
        browser = p.chromium.launch()
        options = p.devices["iPhone 12"] if phone else {"viewport": {"width": width, "height": height}}
        page = browser.new_context(**options).new_page()
        page.errors = []
        page.on("pageerror", lambda e: page.errors.append(str(e)))
        page.goto(URL)
        page.wait_for_timeout(400)
        yield page
        browser.close()
