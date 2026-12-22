import { fromNodeHeaders } from "better-auth/node";
import type { FastifyPluginAsync } from "fastify";
import authConfig from "../authConfig.js";

const auth: FastifyPluginAsync = async (app) => {
	app.route({
		method: ["GET", "POST"],
		url: "/api/auth/*",
		async handler(request, reply) {
			try {
				const url = new URL(request.url, process.env.BETTER_AUTH_URL);
				const response = await authConfig.handler(
					new Request(url, {
						method: request.method,
						headers: fromNodeHeaders(request.headers),
						body: request.body ? JSON.stringify(request.body) : undefined,
					}),
				);
				reply.status(response.status);

				response.headers.forEach((value, key) => {
					reply.header(key, value);
				});

				return reply.send(response.body ? await response.text() : null);
			} catch (error) {
				request.log.error({ err: error }, "auth handler failed");
				return reply.status(500).send({ error: "authentication failed" });
			}
		},
	});
};

export default auth;
