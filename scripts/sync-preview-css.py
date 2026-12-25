#!/usr/bin/env python3
"""Regenerate the inline <style> block of preview/sp-digital.html from src/app/globals.css
so the standalone preview and the Next.js build never drift apart."""
import re
from pathlib import Path

root = Path(__file__).resolve().parent.parent
css = (root / "src/app/globals.css").read_text(encoding="utf-8")
lines = css.splitlines()
# drop the Tailwind import/source directives (not needed in the standalone preview)
lines = [l for l in lines if not l.startswith("@import ") and not l.startswith("@source ")]
css = "\n".join(lines).strip()
# swap next/font CSS variables for literal family names
css = css.replace("var(--font-instrument),", "")
html_path = root / "preview/sp-digital.html"
html = html_path.read_text(encoding="utf-8")
new_html, n = re.subn(r"<style>\n.*?\n</style>", lambda m: "<style>\n" + css + "\n</style>", html, count=1, flags=re.S)
if n != 1:
    raise SystemExit("Could not find <style> block in preview/sp-digital.html")
html_path.write_text(new_html, encoding="utf-8")
print("Synced preview CSS (%d lines)" % len(css.splitlines()))
