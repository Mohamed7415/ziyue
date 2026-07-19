import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
mkdirSync("shots", { recursive: true });

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: "new",
  defaultViewport: { width: 430, height: 900, deviceScaleFactor: 2 },
});
const page = await browser.newPage();
await page.goto("http://localhost:5173", { waitUntil: "networkidle0" });
await page.screenshot({ path: "shots/1-list.png" });

// 进群聊，快进
await page.click(".chat-item");
await new Promise((r) => setTimeout(r, 1000));
const fastBtns = await page.$$(".ghost-btn");
if (fastBtns.length >= 2) await fastBtns[1].click(); // ⏩ 看完
await new Promise((r) => setTimeout(r, 800));
await page.screenshot({ path: "shots/2-group.png" });

// 点一个头像开资料卡
const avatars = await page.$$(".avatar-btn");
await avatars[avatars.length - 1].click();
await new Promise((r) => setTimeout(r, 500));
await page.screenshot({ path: "shots/3-profile.png" });

// 加好友 → 发消息
await page.click(".primary-btn"); // 加好友
await new Promise((r) => setTimeout(r, 300));
await page.click(".primary-btn"); // 发消息
await new Promise((r) => setTimeout(r, 500));
await page.type(".dm-input input", "总觉得自己不够聪明");
await page.click(".send-btn");
await new Promise((r) => setTimeout(r, 4200));
await page.screenshot({ path: "shots/4-disciple-dm.png" });

// 回列表看好友会话
await page.click(".back-btn");
await new Promise((r) => setTimeout(r, 400));
await page.screenshot({ path: "shots/5-list-friends.png" });

// 私聊夫子
const items = await page.$$(".chat-item");
await items[1].click();
await new Promise((r) => setTimeout(r, 400));
await page.type(".dm-input input", "工作没起色，想裸辞又不敢");
await page.click(".send-btn");
await new Promise((r) => setTimeout(r, 3500));
await page.screenshot({ path: "shots/6-kongzi-dm.png" });

await browser.close();
console.log("done");
