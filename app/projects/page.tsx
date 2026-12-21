import {ProjectPlayground} from "@/components/portfolio/ProjectPlayground";
import Link from "next/link";
import {PortfolioDirectory} from "@/components/portfolio/PortfolioDirectory";
import {publicProjects} from "@/data/projects";

import {createMetadata} from "@/lib/metadata";
export const metadata=createMetadata("Dự án đã xây dựng","Khám phá PHAM, ECONITH và Digital Creators: các dự án do người sáng lập Aneslia Studio phát triển. Hình ảnh công khai và hồ sơ từng dự án.","/projects");

export default function ProjectsPage(){
 return <div className="ae-projects dna-work-page athena-projects-refined">
  <header className="dna-work-hero">
   <div className="container dna-work-hero-grid">
    <div className="dna-work-heading">
     <h1>Dự án đã xây dựng</h1>
     <p>Ba dự án, ba hướng sáng tạo — từ thời trang đến công nghệ và trải nghiệm tương tác. Mỗi dự án đều có câu chuyện riêng.</p>
     <a className="dna-button dna-button-primary" href="#selected-projects">Khám phá dự án</a>
    </div>
    <ProjectPlayground/>
   </div>
  </header>
  <section id="selected-projects" className="ae-projects-work dna-work-list">
   <div className="container">
    <div className="dna-section-intro"><div><h2>Khám phá dự án</h2></div>
     <p>Hình ảnh và nội dung được phép công bố, kèm phạm vi công việc và tình trạng triển khai.</p></div>
    <PortfolioDirectory items={publicProjects}/>
   </div>
  </section>
  <section className="dna-work-closer"><div className="container">
   <div><h2>Cảm hứng mới<br/>bắt đầu từ một bản demo.</h2></div>
   <Link className="dna-button dna-button-secondary" href="/services/web-development/templates">Khám phá các template</Link>
  </div></section>
  <footer className="ae-projects-disclosure">PHAM, ECONITH và Digital Creators là các dự án do người sáng lập thực hiện, không phải hợp đồng khách hàng. Mã nguồn riêng tư và dữ liệu nghiên cứu không được công bố.</footer>
 </div>;
}