import type {ReactNode} from 'react';
import CloudPreviewAnalytics from '../../components/templates/CloudPreviewAnalytics';
export default function PreviewLayout({children}:{children:ReactNode}){
 return <>{children}<CloudPreviewAnalytics/></>;
}
