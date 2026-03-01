import "dotenv/config";

import Fastify from "fastify";

const app = Fastify({
  logger: true,
});

app.get("/", async function handler() {
  return { hello: "world" };
});

try {
  app.listen({ port: Number(process.env.PORT) });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
