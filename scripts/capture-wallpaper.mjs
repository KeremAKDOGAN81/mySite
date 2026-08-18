import { chromium } from "playwright";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const htmlPath = path.join(__dirname, "render-wallpaper.html");
const outPath = path.join(root, "assets", "hero-wallpaper.png");
const desktopPath = path.join(process.env.USERPROFILE || "", "Desktop", "kerem-hero-wallpaper.png");

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto(`file:///${htmlPath.replace(/\\/g, "/")}`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
await page.screenshot({ path: outPath, type: "png" });
await page.screenshot({ path: desktopPath, type: "png" });
await browser.close();
console.log("Saved:", outPath);
console.log("Saved:", desktopPath);
