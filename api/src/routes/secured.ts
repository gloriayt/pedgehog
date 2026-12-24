import { fromNodeHeaders } from "better-auth/node";
import type { FastifyPluginAsync } from "fastify";
import authConfig from "../authConfig.js";
import dogs from "./dogs.js";
import events from "./events.js";
import walks from "./walks.js";

const secured: FastifyPluginAsync = async (app) => {
	app.addHook("onRequest", async (request, reply) => {
		const session = await authConfig.api.getSession({
			headers: fromNodeHeaders(request.headers),
		});
		if (!session) {
			return reply.code(401).send({ error: "unauthorized" });
		}
	});

	app.register(dogs);
	app.register(walks);
	app.register(events);
};

export default secured;