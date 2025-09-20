// src/middleware/roles.ts
export type Role = "state_admin" | "district_admin" | "local_admin" | "auditor" | "researcher" | "citizen" | "ingest_worker";

export function authorize(userRoles: Role[]|Role, allowedRoles: Role[]) {
  const roles = Array.isArray(userRoles) ? userRoles : [userRoles];
  const allowed = roles.some(r => allowedRoles.includes(r));
  if (!allowed) {
    const err: any = new Error("Unauthorized");
    err.status = 403;
    throw err;
  }
}

// Example express/next handler wrapper
export function withAuthorization(handler: Function, allowedRoles: Role[]) {
  return async (req: any, res: any) => {
    const user = req.user; // assume previous auth middleware sets req.user
    try {
      authorize(user?.roles ?? [], allowedRoles);
      return handler(req, res);
    } catch (e: any) {
      res.status(e.status || 403).json({ error: "Unauthorized" });
    }
  };
}
