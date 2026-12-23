import fs from "node:fs";
const file="lib/aneslia-language-en.json",d=JSON.parse(fs.readFileSync(file,"utf8"));
const templates=JSON.parse(fs.readFileSync("data/templates.json","utf8"));
const excluded=new Set(["wellness-clinic","property-showcase","education-platform","pet-store","construction-firm"]);
const changed=[];
for(const item of templates){
 if(excluded.has(item.slug))continue;
 const category=item.category,source=category.toLocaleUpperCase("vi");
 if(d[category]&&!d[source]){d[source]=d[category].toLocaleUpperCase("en");changed.push(source);}
}
Object.assign(d,{"DOANH NGHIỆP":"BUSINESS","THƯƠNG MẠI ĐIỆN TỬ":"E-COMMERCE","SAAS / CÔNG NGHỆ":"SAAS / TECHNOLOGY","NHÀ HÀNG / DỊCH VỤ":"RESTAURANT / HOSPITALITY","KIẾN TRÚC / NỘI THẤT":"ARCHITECTURE / INTERIORS"});
fs.writeFileSync(file,JSON.stringify(d,null,2)+"\n","utf8");
console.log("UPPERCASE_CATEGORY_TRANSLATIONS",changed, "total",Object.keys(d).length);
