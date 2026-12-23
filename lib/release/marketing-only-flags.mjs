/** Production A is a read-only marketing release. None of these feature
 * toggles may be true in the deployment environment, even if local QA enables them. */
export const MARKETING_ONLY_DISABLED_FLAGS=Object.freeze([
 "NEXT_PUBLIC_ANESLIA_AUTH_ENABLED",
 "NEXT_PUBLIC_ANESLIA_GOOGLE_ENABLED",
 "ANESLIA_INDEPENDENT_AUTH_ENABLED",
 "ANESLIA_IDENTITY_LOCAL_ONLY",
 "ANESLIA_LOCAL_PASSWORD_AUTH_ENABLED",
 "ANESLIA_VPS_IDENTITY_ENABLED",
 "ANESLIA_VPS_RELEASE_APPROVED",
 "ANESLIA_GMAIL_SENDER_ENABLED",
 "ANESLIA_SMTP_ENABLED",
 "ANESLIA_OPERATIONS_ENABLED",
 "ANESLIA_SITEPULSE_ENABLED"
]);

export function enabledNonMarketingFlags(env=process.env){
 return MARKETING_ONLY_DISABLED_FLAGS.filter(key=>env[key]==="true");
}
