import {createMetadata} from "@/lib/metadata";
import {SeoTools} from "@/components/seo/SeoTools";
import "@/app/tools/seo/seo-toolkit.css";
export const metadata=createMetadata("Công cụ kiểm tra SEO & tạo metadata","Kiểm tra mã HTML và tạo metadata website ngay trên thiết bị, không gửi dữ liệu ra ngoài.","/tools/seo");
export default function Page(){return <section className="container" style={{paddingBlock:"6rem 3rem"}}><h1>Công cụ SEO website</h1><SeoTools/></section>}
