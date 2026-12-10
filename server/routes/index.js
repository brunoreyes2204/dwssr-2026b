import homeRouter from "../modules/home/home.routes.js";
import diagnosticsRouter from "../modules/diagnostics/diagnostics.routes.js";
import usersRouter from "../modules/users/users.routes.js";
import projectsRouter from "../modules/projects/projects.routes.js";

const domainRoutes = [
  { basePath: "/", router: homeRouter, enabled: true },
  { basePath: "/users", router: usersRouter, enabled: true },
  { basePath: "/projects", router: projectsRouter, enabled: true },
  {
    basePath: "/",
    router: diagnosticsRouter,
    enabled: process.env.NODE_ENV !== "production",
  },
];

// eslint-disable-next-line import-x/prefer-default-export
export function addRoutes(app) {
  // eslint-disable-next-line no-restricted-syntax
  for (const { basePath, router, enabled = true } of domainRoutes) {
    // eslint-disable-next-line no-continue
    if (!enabled) continue;
    app.use(basePath, router);
  }
}