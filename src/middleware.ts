import { jwt } from "hono/jwt";
import { env } from "../env.js";
import { factory } from "../hono-factory.js";

export const jwtMiddleware = () =>
	jwt({
		secret: env.JWT_SECRET,
		alg: "HS256",
	});

export const hasRole = (role: string[]) =>
	factory.createMiddleware(async (c, next) => {
		const payload = c.get("jwtPayload");
		if (!payload || !payload.role || !role.includes(payload.role)) {
			// TODO: use standardized error response format
			return c.json({ message: "Forbidden" }, 403);
		}
		await next();
	});

export const requireAdmin = () => hasRole(["admin"]);
