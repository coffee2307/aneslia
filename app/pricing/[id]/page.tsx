import Link from "next/link";
import {getPackageTier} from "@/lib/package-tiers";
import {openingOfferNote,careOpeningNote,aiOpeningNote} from "@/lib/package-merchandising";
import {PackagePrice,PackageMerit,PackageTime,PackageCheck,OpeningOfferBanner,PackagePremiumMark} from "@/components/home/PackageValue";
import {notFound} from "next/navigation";
import {createMetadata} from "@/lib/metadata";
import {getPackageDetail,packageIds,recurringPayment,externalCosts} from "@/lib/package-details";
type Props={params:Promise<{id:string}>};
export function generateStaticParams(){return packageIds.map(id=>({id}));}
export async function generateMetadata({params}:Props){const p=getPackageDetail((await params).id);return p?createMetadata(p.name+" — "+p.title,p.scope,"/pricing/"+p.id):createMetadata("Gói dịch vụ");}
const sections=[["overview","Tổng quan"],["scope","Phạm vi công việc"],["access","Điều kiện hợp tác"],["workflow","Quy trình thực hiện"],["acceptance","Nghiệm thu và bàn giao"],["payment","Thanh toán"],["limits","Giới hạn và chi phí khác"]];
function Contents(){return <nav aria-label="Mục lục gói dịch vụ">{sections.map(([id,label])=><a key={id} href={"#"+id}>{label}</a>)}</nav>}
function Checks({items}:{items:readonly string[]}){return <ul className="package-checklist">{items.map(item=><li key={item}><svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m4 10 4 4 8-8"/></svg><span>{item}</span></li>)}</ul>}
export default async function PackagePage({params}:Props){
 const p=getPackageDetail((await params).id);if(!p)notFound();
 const care=p.service==="website-care",ai=p.service==="ai-integration",signature=p.id==="signature";
 const family=care?"Bảo trì website":ai?"Tích hợp AI":"Thiết kế website";
 const siblings=packageIds.map(getPackageDetail).filter(x=>x&&x.service===p.service&&x.id!==p.id);
 return <div className="page-shell athena-package-doc package-editorial"><div className="container">
 <nav className="package-breadcrumb" aria-label="Điều hướng"><Link href="/pricing">Bảng giá</Link><span aria-hidden="true">/</span><Link href={"/services/"+p.service}>{family}</Link><span aria-hidden="true">/</span><span>{p.name}</span></nav>
 <header className="package-doc-header package-editorial-hero">
 <div className="package-hero-copy"><p className="package-family">{family}</p><h1>{p.name}</h1>{p.title!==family&&<p className="package-hero-title">{p.title}</p>}<p className="package-hero-description">{p.scope}</p>
 <div className="package-hero-features">{p.features.map(f=><span key={f}><PackageCheck/>{f}</span>)}</div></div>
 <div className="package-offer-panel" data-package-tier={getPackageTier(p.id)}>{signature&&<PackagePremiumMark/>}<OpeningOfferBanner id={p.id} price={p.price}/><PackageMerit id={p.id}/><PackagePrice id={p.id} price={p.price}/><div className="package-offer-divider"/><PackageTime time={p.time}/><p className="package-offer-payment">{care?"Thanh toán sau kỳ dịch vụ":"Không đặt cọc. Thanh toán sau bàn giao."}</p><Link href={"/start?package="+p.id} className="dna-button dna-button-primary">Gửi yêu cầu tư vấn <span aria-hidden="true">→</span></Link><p className="package-next-step">Gửi yêu cầu tư vấn chưa phải đặt hàng.</p><a className="package-offer-more" href="#scope">Xem phạm vi công việc</a></div>
 </header>
 <div className="package-doc-layout">
 <aside className="package-doc-toc"><div className="package-toc-desktop"><h2>Mục lục</h2><Contents/></div><details className="package-toc-mobile"><summary>Mục lục <span aria-hidden="true">+</span></summary><Contents/></details></aside>
 <article className="package-doc-content">
 <section id="overview"><h2>Tổng quan</h2><div className="package-overview-grid"><div><span>Phạm vi</span><strong>{p.features[0]}</strong></div><div><span>Thời gian</span><strong>{p.time}</strong></div><div><span>Thanh toán</span><strong>{care?"Sau kỳ dịch vụ":"Sau bàn giao"}</strong></div></div>{(signature||p.id==="business")&&<p className="package-signature-note">Miễn phí vận hành chatbot AI trong {signature?6:3} tháng đầu. Chi tiết tại <a href="#limits">Giới hạn và chi phí khác</a>.</p>}</section>
 <section id="scope"><h2>Phạm vi công việc</h2><Checks items={p.work}/></section>
 <section id="access"><h2>Điều kiện hợp tác</h2><p>Khách hàng chuẩn bị và cấp quyền phù hợp với phạm vi công việc:</p><Checks items={p.access}/><p className="package-access-note">Athena chỉ thao tác trên hệ thống được khách hàng cho phép; không yêu cầu chuyển giao quyền sở hữu tài khoản chính.</p></section>
 <section id="workflow"><h2>Quy trình thực hiện</h2><ol className="package-doc-steps package-timeline">{p.steps.map(([title,desc],i)=><li key={title}><span className="package-step-index" aria-hidden="true">{String(i+1).padStart(2,"0")}</span><div><strong>{title}</strong><p>{desc}</p></div></li>)}</ol></section>
 <section id="acceptance"><h2>Nghiệm thu và bàn giao</h2><div className="package-delivery-grid"><div><h3>Tiêu chí nghiệm thu</h3><Checks items={p.accept}/></div><div><h3>Hạng mục bàn giao</h3><Checks items={p.handover}/></div></div></section>
 <section id="payment"><h2>Thanh toán</h2><div className="package-payment-band"><span aria-hidden="true" className="package-payment-mark">0đ</span><div><h3>{care?"Không thu phí trước kỳ dịch vụ":"Không đặt cọc phí dịch vụ"}</h3><p className="package-payment-promise">{p.payment}</p></div></div>{(ai||signature||p.id==="business")&&<p>{recurringPayment}</p>}<p>{externalCosts}</p><p>Không tự động thu tiền. Mọi công việc ngoài phạm vi cần được đồng ý trước.</p></section>
 <section id="limits"><h2>Giới hạn và chi phí khác</h2><p>{p.limit}</p><p>{openingOfferNote} {p.id.startsWith("care-")?careOpeningNote:p.id.startsWith("ai-")?aiOpeningNote:null}</p><p>Giá và phạm vi cuối cùng được xác nhận trước khi triển khai. Xem <Link href="/legal/service-policy">chính sách dịch vụ</Link>.</p></section>
 <div className="package-doc-end"><Link href={"/start?package="+p.id} className="dna-button dna-button-primary">Gửi yêu cầu gói {p.name}</Link><Link href={care?"/pricing#maintenance-pricing":ai?"/pricing#ai-pricing":"/pricing#so-sanh-goi"}>So sánh các gói</Link></div>
 <section className="package-related"><h2>Các gói cùng dịch vụ</h2><div className="package-related-list">{siblings.map(x=>x&&<Link key={x.id} href={"/pricing/"+x.id}><span><strong>{x.name}</strong><small>{x.price}</small></span><span aria-hidden="true">→</span></Link>)}</div></section>
 </article></div></div></div>;
}
