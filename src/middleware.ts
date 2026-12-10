import { defineMiddleware } from "astro:middleware";

const ADMIN_COOKIE = "admin_token";
const ADMIN_PASSWORD = "admin1234";

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;

  if (!pathname.startsWith("/admin")) {
    return next();
  }

  const token = context.cookies.get(ADMIN_COOKIE)?.value;
  const authed = token === ADMIN_PASSWORD;

  if (pathname !== "/admin/login" && !authed) {
    return context.redirect("/admin/login");
  }

  if (pathname === "/admin/login" && authed) {
    return context.redirect("/admin");
  }

  return next();
});
