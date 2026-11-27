import { test, expect } from "@playwright/test";
test("Myntra find product price", async ({ page }) => {
    await page.goto("https://www.myntra.com/");

    const image = page.locator('.myntraweb-sprite.desktop-logo.sprites-headerLogo');
    //const image = page.locator("xpath=//a[@class='myntraweb-sprite desktop-logo sprites-headerLogo ']")
    await expect(image).toBeVisible();

    const menuWomen = page.locator("a[data-group='women']")
    //const menuWomen = page.locator("xpath=//a[@data-group='women']").hover();
    await menuWomen.hover();
    await page.locator("xpath=//a[text()='Skincare']").click();
    // await page.getByAltText("Dove Nourishing Body Wash with Triple Hydration Serum - 825ml").click()

    const price = await page.locator("xpath=//h4[contains(text(),'Deep Moisture Body Wa')]/following-sibling::div//span[@class='product-discountedPrice']").textContent();
    //const price = await page.locator('h4', { hasText: 'Deep Moisture Body Wa' }).locator('~ div .product-discountedPrice').textContent();
    console.log(price);

    // const checkboxLabel = page.locator("label:has(input[value='Body Cream and Lotion'])").first();
    const checkboxLabel = await page.locator("xpath=//input[@value='Body Cream and Lotion']/parent::label").click();


    //await page.pause();
});