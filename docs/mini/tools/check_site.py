#!/usr/bin/env python3
"""
Единая проверка HTML-страниц Mini на Python + Playwright (работает без npm install,
если в системе установлен python playwright, например в Antigravity VM).

Запуск:
  python3 docs/mini/tools/check_site.py --demo docs/mini/demos/calm/index.html
  python3 docs/mini/tools/check_site.py --client docs/mini/clients/ivanova/variant-a/index.html
  python3 docs/mini/tools/check_site.py --ref docs/mini/refs-a/top-1.html
  python3 docs/mini/tools/check_site.py --demo --shots /tmp/shots docs/mini/demos/*/index.html
"""
import argparse
import os
import re
import shutil
import sys
from playwright.sync_api import sync_playwright

VIEWPORTS = [
    (1280, 720, 0),
    (1366, 650, 0),
    (1440, 900, 0),
    (375, 667, 0),
    (360, 640, 24),  # допуск +24px на 360x640 (v0.4)
    (390, 844, 0),
]


def static_checks(file_path: str, mode: str) -> list[str]:
    html = open(file_path, encoding="utf-8").read()
    issues = []

    if re.search(r"пакет|лечу|излечу", html, re.I):
        issues.append("Найдено запрещённое слово (пакет / лечу / излечу)")
    if re.search(r"гаранти(?:я|рую|руем)\s+результат", html, re.I):
        issues.append("Найдено обещание/гарантия результата")

    res_urls = sorted(set(re.findall(r'(?:src=|@import\s+|url\(|<link[^>]+href=)["\']?(https?://[^\s"\'<>)]+)', html, re.I)))
    bad_res = [u for u in res_urls if not u.startswith("http://www.w3.org/2000/svg")]
    if bad_res:
        issues.append("Внешние ресурсы: " + ", ".join(bad_res))

    for rel in re.findall(r"url\(([^)]+\.woff2)\)", html, re.I):
        clean = rel.strip("\"'")
        target = os.path.normpath(os.path.join(os.path.dirname(file_path), clean))
        if not os.path.exists(target):
            issues.append(f"Не найден шрифт: {clean}")

    if mode != "ref":
        if "https://psy.greendiz.ru" not in html:
            issues.append("Нет ссылки https://psy.greendiz.ru в подвале")
        has_cookie = bool(
            re.search(r'class="[^"]*\bcookie\b', html, re.I)
            or re.search(r'aria-label="[^"]*cookie', html, re.I)
        )
        if mode == "demo" and has_cookie:
            issues.append("В демо найдена плашка cookie (по правилам v0.4 в демо её быть не должно)")
        if mode == "client" and not has_cookie:
            issues.append("В клиентском сайте нет плашки cookie")

    return issues


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--demo", action="store_true")
    parser.add_argument("--ref", action="store_true")
    parser.add_argument("--client", action="store_true")
    parser.add_argument("--shots", default=None)
    parser.add_argument("files", nargs="+")
    args = parser.parse_args()

    mode = "demo" if args.demo else ("ref" if args.ref else "client")
    if args.shots:
        os.makedirs(args.shots, exist_ok=True)

    chrome = shutil.which("google-chrome") or shutil.which("chromium")
    launch_kwargs = {"headless": True}
    if chrome:
        launch_kwargs["executable_path"] = chrome

    failed = 0
    with sync_playwright() as p:
        browser = p.chromium.launch(**launch_kwargs)
        for f in args.files:
            abs_path = os.path.abspath(f)
            issues = static_checks(abs_path, mode)
            is_top_ref = mode == "ref" and bool(re.search(r"/top-\d+\.html$", abs_path.replace("\\", "/"), re.I))
            hashes = ["#typ", "#max"] if is_top_ref else [""]

            if mode != "ref" or is_top_ref:
                for hsh in hashes:
                    for w, h, tol in VIEWPORTS:
                        page = browser.new_page(viewport={"width": w, "height": h})
                        page.goto("file://" + abs_path + hsh)
                        page.wait_for_timeout(120)
                        res = page.evaluate(
                            """(selHash) => {
                            const root = selHash ? document.querySelector(selHash) : document;
                            const blk = root ? root.querySelector('.blk-top') : null;
                            const hero = root ? root.querySelector('.hero, header + main > section:first-child') : null;
                            let bottom = null;
                            if (blk) bottom = blk.getBoundingClientRect().height;
                            else if (hero) bottom = hero.getBoundingClientRect().bottom + scrollY;
                            const overflow = document.documentElement.scrollWidth > window.innerWidth;
                            return { bottom, overflow, sw: document.documentElement.scrollWidth, iw: window.innerWidth };
                        }""",
                            hsh,
                        )
                        if res["bottom"] is None:
                            issues.append(f"Не найден блок первого экрана (.hero / .blk-top) для {hsh or 'page'}")
                        elif res["bottom"] > h + tol:
                            issues.append(f"Hero {hsh} {w}x{h}: {round(res['bottom'])}px (> {h + tol}px)")
                        if res["overflow"]:
                            issues.append(f"Горизонтальный скролл {hsh} {w}x{h}: {res['sw']} > {res['iw']}")
                        page.close()

            for w in [1280, 375]:
                page = browser.new_page(viewport={"width": w, "height": 800})
                page.goto("file://" + abs_path + ("#typ" if mode == "ref" else ""))
                page.wait_for_timeout(120)
                info = page.evaluate(
                    """() => {
                    const set = new Set();
                    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
                    let n;
                    while ((n = walker.nextNode())) {
                        if (!n.nodeValue.trim()) continue;
                        const e = n.parentElement;
                        if (!e || e.closest('script,style,svg')) continue;
                        const cs = getComputedStyle(e);
                        const r = e.getBoundingClientRect();
                        if (cs.display === 'none' || cs.visibility === 'hidden' || !r.width || !r.height) continue;
                        set.add(Math.round(parseFloat(cs.fontSize) * 10) / 10);
                    }
                    const sizes = [...set].sort((a, b) => a - b);
                    const overflow = document.documentElement.scrollWidth > window.innerWidth;
                    const navs = [...document.querySelectorAll('header nav, header details, .blk-top__menu')];
                    const hasVisibleNav = navs.some((el) => {
                        const cs = getComputedStyle(el);
                        const r = el.getBoundingClientRect();
                        return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0;
                    });
                    return { sizes, overflow, hasVisibleNav };
                }"""
                )
                if len(info["sizes"]) > 6 or (info["sizes"] and info["sizes"][0] < 14):
                    issues.append(f"Типографика {w}px: {len(info['sizes'])} размеров {info['sizes']}")
                if info["overflow"]:
                    issues.append(f"Горизонтальный скролл на {w}px")
                if mode != "ref" and w == 375 and not info["hasVisibleNav"]:
                    issues.append("На 375px нет видимого мобильного меню в шапке")

                if args.shots:
                    base = os.path.basename(os.path.dirname(abs_path)) + "-" + os.path.splitext(os.path.basename(abs_path))[0]
                    page.screenshot(path=os.path.join(args.shots, f"{base}-{w}.png"), full_page=True)
                page.close()

            if issues:
                failed += 1
                print(f"FAIL {f}")
                for item in issues:
                    print(f"  - {item}")
            else:
                print(f"OK   {f}")

        browser.close()
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
