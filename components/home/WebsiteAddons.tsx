"use client";
import {useState} from "react";
import Link from "next/link";
import {websiteAddons,addonRange,addonNote} from "@/lib/website-addons";
export function WebsiteAddons({packageId,upgrade=false}:{packageId?:string;upgrade?:boolean}){
 const [selected,setSelected]=useState<string[]>([]);
 const chosen=websiteAddons.filter(x=>selected.includes(x.id));
 const min=chosen.reduce((n,x)=>n+x.min,0),max=chosen.reduce((n,x)=>n+x.max,0);
 const query=new URLSearchParams();if(packageId)query.set("package",packageId);else query.set("service",upgrade?"website-care":"web-development");if(selected.length)query.set("addons",selected.join(","));
 return <section className="addon-section" id="addons"><div className="addon-heading"><h2>{upgrade?"Nâng cấp theo yêu cầu":"Tính năng bổ sung"}</h2><p>{upgrade?"Không cần đăng ký bảo trì để đặt nâng cấp một lần.":"Tùy chọn thêm cho website của bạn."}</p></div><div className="addon-grid">{websiteAddons.map(a=><label className="addon-item" key={a.id} data-selected={selected.includes(a.id)}><input type="checkbox" checked={selected.includes(a.id)} onChange={e=>setSelected(prev=>e.target.checked?[...prev,a.id]:prev.filter(id=>id!==a.id))}/><span className="addon-copy"><strong>{a.name}</strong><small>{a.description}</small></span><span className="addon-price">{addonRange(a.min,a.max)}</span></label>)}</div><div className="addon-total"><div aria-live="polite" aria-atomic="true"><span>{chosen.length?chosen.length+" tính năng đã chọn":"Chọn tính năng cần thêm"}</span><strong>{chosen.length?addonRange(min,max):"Báo giá theo yêu cầu"}</strong><small>{chosen.length?"Phí bổ sung ước tính, chưa gồm giá gói.":"Không bắt buộc chọn thêm tính năng."}</small></div><Link className="dna-button dna-button-primary" href={"/start?"+query.toString()}>{chosen.length?"Gửi yêu cầu đã chọn →":"Trao đổi nhu cầu →"}</Link></div><details className="pricing-terms"><summary>Điều kiện giá <span aria-hidden="true">+</span></summary><p>{addonNote}</p></details></section>
}
