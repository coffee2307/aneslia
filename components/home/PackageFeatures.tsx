import {PackageCheck} from "./PackageValue";
export function PackageFeatures({features}:{id:string;features:readonly string[]}){
 return <div className="package-feature-summary"><span className="package-included-heading">Quyền lợi bao gồm</span><ul className="athena-package-features">{features.map(f=><li key={f}><PackageCheck/><span>{f}</span></li>)}</ul></div>
}
