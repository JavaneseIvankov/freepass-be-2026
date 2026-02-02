import { createFactory } from "hono/factory";
import type { JWTPayload } from "hono/utils/jwt/types";

type Env = {
	Variables: {
		jwtPayload: JWTPayload & { role?: string };
	};
};

export const factory = createFactory<Env>();
