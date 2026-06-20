import { type RouteConfig, index, route, prefix } from "@react-router/dev/routes";

const devRoutes = import.meta.env.DEV ? prefix("dev", [route("components", "dev/components.tsx")]) : [];

export default [
  index("routes/home.tsx"),
  route("about", "routes/about.tsx"),
  route("programs", "routes/programs.tsx"),
  route("contact", "routes/contact.tsx"),
  ...devRoutes,
] satisfies RouteConfig;
