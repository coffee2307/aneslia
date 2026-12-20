import {publicReleaseDecision} from "@/lib/release/public";
import {safeJsonLd,seoGraph} from "@/lib/seo-policy";
export function BrandSchema(){const gate=publicReleaseDecision();if(!gate.approved||!gate.origin)return null;return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJsonLd(seoGraph(gate.origin))}}/>}
