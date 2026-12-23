import "server-only";
import {redirect} from "next/navigation";
import {authSettings} from "@/lib/auth/config";
export function operationsEnabled(){
 return authSettings().enabled&&process.env.ANESLIA_OPERATIONS_ENABLED==="true";
}
export function requireOperations(){
 if(!operationsEnabled())redirect("/account?notice=unavailable");
}
