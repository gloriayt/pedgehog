import { betterAuth } from "better-auth";
import { pool } from "./db.js";

const authConfig = betterAuth({
	database: pool,
	socialProviders: {
		google: {
			clientId: process.env.GOOGLE_CLIENT_ID ?? "",
			clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
		},
	},
	databaseHooks: {
		user: {
			create: {
				before: async (user) => user.email === process.env.ALLOWED_EMAIL,
			},
		},
	},
});

export default authConfig;
