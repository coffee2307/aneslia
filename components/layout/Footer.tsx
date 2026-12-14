import Link from "next/link";
import Image from "next/image";
import {navigation} from "@/data/navigation";
import {offerings} from "@/lib/offerings";
import {siteConfig} from "@/lib/constants";
import {contactChannels} from "@/lib/contact-channels";
import {Icon} from "@/components/ui/Icon";
import {ConsultationCTA} from "@/components/layout/ConsultationCTA";
import {SessionNavigation} from "@/components/auth/SessionNavigation";

export function Footer(){
 return <footer className="athena-footer agency-footer">
  <div className="container">
   <div className="agency-footer-cta">
    <div>
     <h2>Liên hệ Athena</h2>
     <p>Trao đổi nhu cầu và nhận báo giá trước khi bắt đầu.</p></div>
    <ConsultationCTA className="agency-footer-cta-button" label="Gửi yêu cầu tư vấn" contactLabel="Soạn email tư vấn" iconSize={20}/>
   </div>
   <div className="agency-footer-main">
    <div className="agency-footer-brand">
     <Link href="/" className="agency-footer-brand-lockup">
      <Image src="/branding/logo-symbol-black.svg" width={52} height={52} alt=""/>
      <span>ATHENA <small>STUDIO</small></span>
     </Link>
     <p>Studio thiết kế website và hỗ trợ vận hành doanh nghiệp.</p>
     <div className="agency-footer-contact">
      <a href={contactChannels.phone}><Icon name="phone" size={18}/>{siteConfig.phone}</a>
      <a href={contactChannels.email}><Icon name="mail" size={18}/>{siteConfig.email}</a>
      {contactChannels.zalo&&<a href={contactChannels.zalo} target="_blank" rel="noopener noreferrer"><Icon name="message" size={18}/>Chat Zalo</a>}
      {contactChannels.whatsapp&&<a href={contactChannels.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="message" size={18}/>WhatsApp</a>}
     </div>
    </div>
    <div className="agency-footer-column"><h3>KHÁM PHÁ</h3>
     {navigation.map(item=><Link key={item.href} href={item.href}>{item.label}</Link>)}
     <Link href="/contact">Liên hệ</Link>
    </div>
    <div className="agency-footer-column"><h3>GIẢI PHÁP</h3>
     {offerings.filter(s=>s.slug!=="micro-saas").map(s=><Link key={s.slug} href={"/services/"+s.slug}>{s.shortTitle}</Link>)}
     <Link href="/products">Product Lab · Đang nghiên cứu</Link>
    </div>
    <div className="agency-footer-column"><h3>HỖ TRỢ</h3>
     <Link href="/process">Quy trình hợp tác</Link>
     <Link href="/pricing">Cách lập báo giá</Link>
     <SessionNavigation mobile/>
     <Link href="/legal/privacy">Quyền riêng tư</Link>
     <Link href="/legal/terms">Điều khoản sử dụng</Link>
     <Link href="/legal/service-policy">Chính sách dịch vụ</Link>
     <Link href="/legal/cookies">Cookie</Link>
    </div>
   </div>
   <div className="agency-footer-bottom">
    <span>© {new Date().getFullYear()} Athena Studio · Thiết kế và công nghệ độc lập</span>
    <span>Website · Vận hành · Ứng dụng AI</span>
    <Link href="/legal">Thông tin pháp lý <Icon name="arrow-right" size={14}/></Link>
   </div>
  </div>
 </footer>;
}
