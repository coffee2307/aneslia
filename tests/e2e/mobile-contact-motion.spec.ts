import {test,expect} from "@playwright/test";
test("Floating contact buttons stagger out and return when mobile menu closes",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.goto("/");
 const links=page.locator(".agency-contact-dock .agency-contact-action");
 await expect(links).toHaveCount(3);
 const delays=await links.evaluateAll(els=>els.map(el=>getComputedStyle(el).getPropertyValue("--dock-delay").trim()));
 expect(delays).toEqual(["260ms","180ms","100ms"]);
 for(const link of await links.all())await expect(link).toBeVisible();
 await page.getByRole("button",{name:"Mở menu",exact:true}).click();
 await expect(links.first()).toBeHidden();
 await expect(links.last()).toBeHidden();
 await expect(links.first()).toHaveCSS("pointer-events","none");
 await page.getByRole("button",{name:"Đóng menu",exact:true}).click();
 for(const link of await links.all()){await expect(link).toBeVisible();await expect(link).toHaveCSS("opacity","1")}
 await expect(links.first()).toHaveAttribute("href",/^tel:/);
});
test("Reduced motion removes contact animation",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto("/");
 const first=page.locator(".agency-contact-action").first();
 await expect(first).toHaveCSS("transition-duration","0s");
 await page.getByRole("button",{name:"Mở menu",exact:true}).click();
 await expect(first).toBeHidden();
 await page.getByRole("button",{name:"Đóng menu",exact:true}).click();
 await expect(first).toBeVisible();
});
