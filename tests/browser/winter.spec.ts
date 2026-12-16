import { test, expect } from "@playwright/test";

test("photo to project and two-screen build path", async ({page}) => {
  await page.goto("/");
  await page.getByRole("button", {name:"Winter workshop", exact:true}).click();
  const main = page.getByRole("main");
  await expect(main.locator(".build-row")).toHaveCount(30);
  await main.screenshot({path:"test-results/build-nights.png"});
  await main.getByText("Parts box").click();
  await main.getByRole("searchbox").fill("R8C4");
  await main.getByText("Two-axis joystick (red)").click();
  await expect(page.getByRole("dialog").getByRole("img")).toBeVisible();
  await page.getByRole("dialog").getByText("Mirror Mitts").click();
  await expect(main.getByRole("heading", {name:"Mirror Mitts"})).toBeVisible();
  await main.getByText("Could we use an ESP32?").click();
  await expect(main.getByText(/Pick an S3/)).toBeVisible();
  await page.getByRole("button", {name:"Winter workshop", exact:true}).click();
  await main.getByText("Two-Screen Tile Team").click();
  await expect(main.getByText("TFT · × 2")).toBeVisible();
});

test("winter shelves fit a phone and expose all remixes, shopping and firmware notes", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  const main = page.getByRole("main");
  await main.getByText("Winter workshop", {exact:true}).click();
  for (const name of ["Build nights", "Parts box", "Remix cards", "To buy", "ESP32"]) {
    await main.getByRole("button", {name,exact:true}).click();
    if (name === "Parts box") {
      await expect(main.locator(".parts-grid button")).toHaveCount(43);
      await main.screenshot({path:"test-results/kit-phone.png"});
    }
    if (name === "Remix cards") await expect(main.locator(".winter-grid section")).toHaveCount(35);
    if (name === "To buy") await expect(main.getByText(/APDS9960 guide/)).toBeVisible();
    if (name === "ESP32") await expect(main.getByText("mpremote run freeze.py")).toBeVisible();
    expect(await main.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  }
});
