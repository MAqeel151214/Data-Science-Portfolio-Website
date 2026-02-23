from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1280, "height": 800})

        # 1. Homepage
        print("Navigating to Homepage...")
        try:
            page.goto("http://localhost:5173/", timeout=10000)
            page.wait_for_selector("h1", timeout=5000) # Wait for hero
            page.screenshot(path="verification_home.png", full_page=True)
            print("Homepage screenshot saved.")
        except Exception as e:
            print(f"Homepage failed: {e}")

        # 2. Work Index
        print("Navigating to Work Index...")
        try:
            page.goto("http://localhost:5173/work", timeout=10000)
            page.wait_for_selector("h1", timeout=5000)
            page.screenshot(path="verification_work.png", full_page=True)
            print("Work Index screenshot saved.")
        except Exception as e:
             print(f"Work Index failed: {e}")

        # 3. Case Study
        print("Navigating to Case Study...")
        try:
            page.goto("http://localhost:5173/work/retention-forecast", timeout=10000)
            page.wait_for_selector("h1", timeout=5000)
            # wait for TOC to appear
            page.wait_for_selector("nav[aria-label='Table of contents']", timeout=5000)
            page.screenshot(path="verification_casestudy.png", full_page=True)
            print("Case Study screenshot saved.")
        except Exception as e:
            print(f"Case Study failed: {e}")

        browser.close()

if __name__ == "__main__":
    run()
