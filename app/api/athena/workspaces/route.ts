// Legacy compatibility alias for /api/aneslia/workspaces.
// Re-exports the same GET handler: identical request handling, authentication, authorization,
// status codes, headers and response schema (no redirect, so method/body semantics are preserved).
export const runtime="nodejs";
export const dynamic="force-dynamic";
export {GET} from "@/app/api/aneslia/workspaces/route";
