import {test,expect} from "@playwright/test";
test("Mobile package rails are horizontal and every package remains accessible",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/pricing");
 const rails=page.locator(".athena-package-rail .athena-sales-packages");
 await expect(rails).toHaveCount(3);
 for(const rail of await rails.all()){
  const geometry=await rail.evaluate(el=>({scroll:el.scrollWidth,client:el.clientWidth,display:getComputedStyle(el).display,over:document.documentElement.scrollWidth-innerWidth}));
  expect(geometry.scroll).toBeGreaterThan(geometry.client);expect(geometry.display).toBe("flex");expect(geometry.over).toBeLessThanOrEqual(1);
  const last=rail.locator("article").last();await last.scrollIntoViewIfNeeded();
  await expect(last.locator("a[href^='/pricing/']")).toBeVisible();
 }
});
test("Home preview screenshots load directly without runtime resize requests",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/");
 const images=page.locator(".home-demo-picture img,.dna-hero-window-picture img");
 await expect(images).toHaveCount(6);
 await expect.poll(()=>images.evaluateAll(xs=>xs.every(x=>{const i=x as HTMLImageElement;return i.naturalWidth>0&&i.currentSrc.includes("/template-previews/")&&!i.currentSrc.includes("/_next/image");})),{timeout:20000}).toBe(true);
});
