import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        context = await browser.new_context(record_video_dir="videos/")
        page = await context.new_page()

        await page.goto('http://localhost:3000')
        await page.screenshot(path='initial.png')

        # Click deal
        deal_button = page.locator('button[data-action="deal"]')
        await deal_button.click()
        await page.wait_for_timeout(1000)

        await page.screenshot(path='dealt.png')

        # Click draw
        draw_button = page.locator('button[data-action="draw"]')
        await draw_button.click()
        await page.wait_for_timeout(1000)

        await page.screenshot(path='drawn.png')

        await context.close()
        await browser.close()

asyncio.run(main())
