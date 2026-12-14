import {test,expect} from "@playwright/test";
for(const width of [390,1440]){
 test("Showroom retains a visible static poster after failed GLB at "+width,async({page})=>{
  await page.setViewportSize({width,height:900});
  await page.route("**/*.glb*",route=>route.abort());
  await page.goto("/template-demos/auto-showroom",{waitUntil:"domcontentloaded"});
  await expect(page.locator("canvas[data-renderer=fallback]").first()).toBeAttached({timeout:16000});
  await expect(page.locator(".bv-studio-fallback").first()).toBeVisible();
 });
 test("Fashion presents a working lookbook even when GLB is unavailable at "+width,async({page})=>{
  await page.setViewportSize({width,height:900});
  await page.route("**/*.glb*",route=>route.abort());
  await page.goto("/template-demos/fashion-archive",{waitUntil:"domcontentloaded"});
  const stage=page.locator("[data-model-state]");
  await expect(stage).toHaveAttribute("data-model-state","unavailable",{timeout:16000});
  await expect(stage.getByRole("img",{name:"Ảnh lookbook minh họa"})).toBeVisible();
  await expect.poll(()=>stage.locator("img").evaluate((e:HTMLImageElement)=>e.naturalWidth)).toBeGreaterThan(0);
  await expect(stage.getByRole("button",{name:"Thử 3D"})).toBeVisible();
  await page.getByRole("button",{name:/Mô hình 2:/}).click();
  await expect(stage).toHaveAttribute("data-active-model","flowers");
  await expect(stage.locator("img")).toHaveAttribute("src",/image-3.jpg/);
 });
 test("Commercial page keeps visible prices and six process steps at "+width,async({page})=>{
  await page.setViewportSize({width,height:900});
  await page.goto("/");
  await expect(page.locator(".athena-hero-price strong")).toHaveText("990.000đ");
  await page.getByRole("link",{name:"Chọn gói 990.000đ",exact:true}).click();
  await expect(page.locator(".package-doc-header h1")).toHaveText("Starter");
  await page.getByRole("link",{name:"Gửi yêu cầu tư vấn",exact:true}).click();
  await expect(page.locator(".athena-selected-package")).toContainText("Starter");
  await page.goto("/process");
  await expect(page.locator(".athena-process-step")).toHaveCount(6);
  await page.locator(".athena-process-step summary").first().click();
  await expect(page.locator(".athena-process-step dl").first()).toBeVisible();
 });
}
