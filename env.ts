import * as z from "zod";
import "dotenv/config";

const envSchema = z.object({
	PORT: z.string().transform((val) => parseInt(val, 10)),
	JWT_SECRET: z.string().min(32, "JWT_SECRET is required"),
});

export type AppEnv = z.infer<typeof envSchema>;

export const env = envSchema.parse(process.env);
