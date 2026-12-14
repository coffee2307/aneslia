import Link from "next/link";
import {notFound} from "next/navigation";
import {createMetadata} from "@/lib/metadata";
import {getPackageDetail,packageIds,recurringPayment,externalCosts} from "@/lib/package-details";
type Props={params:Promise<{id:string}>};
export function generateStaticParams(){return packageIds.map(id=>({id}));}
export async function generateMetadata({params}:Props){const p=getPackageDetail((await params).id);return p?createMetadata(p.name+" — "+p.title,p.scope,"/pricing/"+p.id):createMetadata("Gói dịch vụ");}
const sections=[["overview","Tổng quan"],["scope","Phạm vi công việc"],["access","Điều kiện hợp tác"],["workflow","Quy trình thực hiện"],["acceptance","Nghiệm thu và bàn giao"],["payment","Thanh toán"],["limits","Giới hạn và chi phí khác"]];
export default async function PackagePage({params}:Props){
 const p=getPackageDetail((await params).id);if(!p)notFound();
 return <div className="page-shell athena-package-doc"><div className="container">
 <nav className="package-breadcrumb" aria-label="Điều hướng"><Link href="/pricing">Bảng giá</Link><span aria-hidden="true">/</span><span>{p.name}</span></nav>
 <header className="package-doc-header"><div><h1>{p.name}</h1><p>{p.title}</p></div><div><strong>{p.price}</strong><Link href={"/start?package="+p.id} className="dna-button dna-button-primary">Gửi yêu cầu tư vấn</Link></div></header>
 <div className="package-doc-layout"><aside className="package-doc-toc"><nav aria-label="Mục lục gói dịch vụ"><h2>Mục lục</h2>{sections.map(([id,label])=><a key={id} href={"#"+id}>{label}</a>)}</nav></aside>
 <article className="package-doc-content">
 <section id="overview"><h2>Tổng quan</h2><p>{p.scope}</p><dl className="package-doc-facts"><div><dt>Chi phí</dt><dd>{p.price}</dd></div><div><dt>Thời gian</dt><dd>{p.time}</dd></div><div><dt>Hình thức thanh toán</dt><dd>{p.service==="website-care"?"Sau khi hoàn thành kỳ dịch vụ":"Sau nghiệm thu và bàn giao"}</dd></div></dl></section>
 <section id="scope"><h2>Phạm vi công việc</h2><ul>{p.work.map(x=><li key={x}>{x}</li>)}</ul></section>
 <section id="access"><h2>Điều kiện hợp tác</h2><p>Khách hàng chuẩn bị và cấp quyền phù hợp với phạm vi công việc:</p><ul>{p.access.map(x=><li key={x}>{x}</li>)}</ul><p>Athena chỉ thao tác trên hệ thống được khách hàng cho phép; không yêu cầu chuyển giao quyền sở hữu tài khoản chính.</p></section>
 <section id="workflow"><h2>Quy trình thực hiện</h2><ol className="package-doc-steps">{p.steps.map(([title,desc])=><li key={title}><strong>{title}</strong><p>{desc}</p></li>)}</ol></section>
 <section id="acceptance"><h2>Nghiệm thu và bàn giao</h2><h3>Tiêu chí nghiệm thu</h3><ul>{p.accept.map(x=><li key={x}>{x}</li>)}</ul><h3>Hạng mục bàn giao</h3><ul>{p.handover.map(x=><li key={x}>{x}</li>)}</ul></section>
 <section id="payment"><h2>Thanh toán</h2><p className="package-payment-promise">{p.payment}</p>{p.service==="ai-integration"&&<p>{recurringPayment}</p>}<p>{externalCosts}</p><p>Không tự động thu tiền. Mọi công việc ngoài phạm vi cần được đồng ý trước.</p></section>
 <section id="limits"><h2>Giới hạn và chi phí khác</h2><p>{p.limit}</p><p>Giá và phạm vi cuối cùng được xác nhận trước khi triển khai. Xem <Link href="/legal/service-policy">chính sách dịch vụ</Link>.</p></section>
 <div className="package-doc-end"><Link href={"/start?package="+p.id} className="dna-button dna-button-primary">Gửi yêu cầu gói {p.name}</Link><Link href="/pricing">So sánh các gói</Link></div>
 </article></div></div></div>;
}
