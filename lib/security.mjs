// These endpoints do not belong to this Next.js application.
export function isBlockedProbe(pathname) {
  let path;
  try { path = decodeURIComponent(pathname).toLowerCase(); }
  catch { return true; }
  return /^\/(\.env([./]|$)|\.git(\/|$)|wp-admin(\/|$)|wp-login\.php(\/|$)|xmlrpc\.php(\/|$))/.test(path);
}
