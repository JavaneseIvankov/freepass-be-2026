import { serve } from "@hono/node-server";
import { factory } from "../hono-factory.js";

const app = factory.createApp();

app.get("/", (c) => {
	return c.text("Hello Hono!");
});

serve(
	{
		fetch: app.fetch,
		port: 3000,
	},
	(info) => {
		console.log(`Server is running on http://localhost:${info.port}`);
	},
);
