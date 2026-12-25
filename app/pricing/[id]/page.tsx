import Link from "next/link";
import {LocalizedPackageAmount} from "@/components/home/LocalizedPackageAmount";
import {getPackageTier} from "@/lib/package-tiers";
import {openingOfferNote,careOpeningNote,aiOpeningNote} from "@/lib/package-merchandising";
import {PackagePrice,PackageMerit,PackageTime,OpeningOfferBanner,PackagePremiumMark} from "@/components/home/PackageValue";
import {PackageFeatures} from "@/components/home/PackageFeatures";
import {WebsiteAddons} from "@/components/home/WebsiteAddons";
import {aiMonthlyNote} from "@/lib/service-packages";
import {notFound} from "next/navigation";
import {createMetadata} from "@/lib/metadata";
import {getPackageDetail,packageIds,recurringPayment,externalCosts} from "@/lib/package-details";
type Props={params:Promise<{id:string}>};
export function generateStaticParams(){return packageIds.map(id=>({id}));}
export async function generateMetadata({params}:Props){const p=getPackageDetail((await params).id);return p?createMetadata(p.name+" — "+p.title,p.scope,"/pricing/"+p.id):createMetadata("Gói dịch vụ");}
function Checks({items}:{items:readonly string[]}){return <ul className="package-checklist">{items.map(item=><li key={item}><svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m4 10 4 4 8-8"/></svg><span>{item}</span></li>)}</ul>}
export default async function PackagePage({params}:Props){
 const p=getPackageDetail((await params).id);if(!p)notFound();
 const care=p.service==="website-care",ai=p.service==="ai-integration",signature=p.id==="signature";
 const family=care?"Bảo trì & nâng cấp":ai?"Tích hợp AI":"Thiết kế website";
 const siblings=packageIds.map(getPackageDetail).filter(x=>x&&x.service===p.service&&x.id!==p.id);
 return <div className="page-shell athena-package-doc package-editorial package-detail-compact"><div className="container">
 <nav className="package-breadcrumb" aria-label="Điều hướng"><Link href="/pricing">Bảng giá</Link><span aria-hidden="true">/</span><Link href={"/services/"+p.service}>{family}</Link><span aria-hidden="true">/</span><span>{p.name}</span></nav>
 <header className="package-doc-header package-editorial-hero">
 <div className="package-hero-copy"><p className="package-family">{family}</p><h1>{p.name}</h1>{p.title!==family&&<p className="package-hero-title">{p.title}</p>}<p className="package-hero-description">{p.scope}</p>
 </div>
 <div className="package-offer-panel" data-package-tier={getPackageTier(p.id)}>{signature&&<PackagePremiumMark/>}<OpeningOfferBanner id={p.id} price={p.price}/><PackageMerit id={p.id}/><PackagePrice id={p.id} price={p.price} compact/><div className="package-offer-divider"/><PackageTime time={p.time}/><p className="package-offer-payment">{care?"Thanh toán sau bàn giao đợt Care":"Không đặt cọc. Thanh toán sau bàn giao."}</p><Link href={"/start?package="+p.id} className="dna-button dna-button-primary">Gửi yêu cầu tư vấn <span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></Link><p className="package-next-step">Gửi yêu cầu tư vấn chưa phải đặt hàng.</p><a className="package-offer-more" href="#scope">Xem phạm vi công việc</a></div>
 </header>
 <div className="package-doc-layout">

 <article className="package-doc-content">
 <section id="overview"><h2>Quyền lợi của gói</h2><PackageFeatures id={p.id} features={p.features}/><div className="package-overview-grid"><div><span>Phạm vi</span><strong>{p.features[0]}</strong></div><div><span>Thời gian</span><strong>{p.time}</strong></div><div><span>Thanh toán</span><strong>{"Sau bàn giao"}</strong></div></div>{(signature||p.id==="business")&&<p className="package-signature-note">Miễn phí vận hành chatbot AI trong {signature?6:3} tháng đầu. Chi tiết tại <a href="#limits">Giới hạn và chi phí khác</a>.</p>}</section>
 <section id="scope"><h2>Phạm vi công việc</h2><Checks items={p.work}/></section>
 {!ai&&<WebsiteAddons packageId={p.id} upgrade={care}/>}
 {(ai||signature||p.id==="business")&&<section className="detail-ai-summary"><h2>Vận hành AI</h2><p>Phương án vận hành được xác nhận và kiểm thử trước khi kích hoạt cho từng khách hàng.</p><div className="ai-hosting-options"><article><span className="ai-hosting-kicker">Máy chủ Aneslia</span><h3>Tính theo lượt gọi</h3><p>Đối soát cuối tháng. Đơn giá chốt trước.</p></article><article><span className="ai-hosting-kicker">AI riêng</span><h3>Báo giá riêng</h3><p>Máy chủ, mô hình hoặc API riêng.</p></article></div><details className="pricing-terms"><summary>Chi tiết vận hành <span>+</span></summary><p>{aiMonthlyNote}</p></details></section>}
 <section id="access"><details className="detail-disclosure"><summary>Điều kiện hợp tác <span>+</span></summary><p>Khách hàng chuẩn bị và cấp quyền phù hợp với phạm vi công việc:</p><Checks items={p.access}/><p className="package-access-note">Aneslia chỉ thao tác trên hệ thống được khách hàng cho phép; không yêu cầu chuyển giao quyền sở hữu tài khoản chính.</p></details></section>
 <section id="workflow"><details className="detail-disclosure"><summary>Quy trình thực hiện <span>+</span></summary><ol className="package-doc-steps package-timeline">{p.steps.map(([title,desc],i)=><li key={title}><span className="package-step-index" aria-hidden="true">{String(i+1).padStart(2,"0")}</span><div><strong>{title}</strong><p>{desc}</p></div></li>)}</ol></details></section>
 <section id="acceptance"><details className="detail-disclosure"><summary>Nghiệm thu và bàn giao <span>+</span></summary><div className="package-delivery-grid"><div><h3>Tiêu chí nghiệm thu</h3><Checks items={p.accept}/></div><div><h3>Hạng mục bàn giao</h3><Checks items={p.handover}/></div></div></details></section>
 <section id="payment"><h2>Thanh toán</h2><div className="package-payment-band"><span aria-hidden="true" className="package-payment-mark">0đ</span><div><h3>{"Không đặt cọc phí dịch vụ"}</h3><p className="package-payment-promise">{p.payment}</p></div></div>{(ai||signature||p.id==="business")&&<p>{recurringPayment}</p>}<p>{externalCosts}</p><p>Không tự động thu tiền. Mọi công việc ngoài phạm vi cần được đồng ý trước.</p></section>
 <section id="limits"><details className="detail-disclosure"><summary>Giới hạn và chi phí khác <span>+</span></summary><p>{p.limit}</p><p>{openingOfferNote} {p.id.startsWith("care-")?careOpeningNote:p.id.startsWith("ai-")?aiOpeningNote:null}</p><p>Giá và phạm vi cuối cùng được xác nhận trước khi triển khai. Xem <Link href="/legal/service-policy">chính sách dịch vụ</Link>.</p></details></section>
 <div className="package-doc-end"><Link href={"/start?package="+p.id} className="dna-button dna-button-primary">Gửi yêu cầu gói {p.name}</Link><Link href={care?"/pricing#maintenance-pricing":ai?"/pricing#ai-pricing":"/pricing#so-sanh-goi"}>So sánh các gói</Link></div>
 <section className="package-related"><h2>Các gói cùng dịch vụ</h2><div className="package-related-list">{siblings.map(x=>x&&<Link key={x.id} href={"/pricing/"+x.id}><span><strong>{x.name}</strong><small><LocalizedPackageAmount id={x.id} price={x.price}/></small></span><span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></Link>)}</div></section>
 </article></div></div></div>;
}
