// Middleware is disabled to allow next.config.js rewrites to handle API proxying.
// This resolves the localhost proxy crash in Vercel production environments.
export async function middleware() {}

export const config = {
  matcher: [], // Match no paths
};
