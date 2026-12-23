import type {ReactNode} from "react";

export function AuthShell({children}:{children:ReactNode}){
 return <div className="aneslia-auth-screen">
  <section className="aneslia-auth-card" aria-label="Tài khoản Aneslia Studio">{children}</section>
 </div>;
}
