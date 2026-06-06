import { createServer } from "http";

import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { connectMongo, disconnectMongo } from "./config/mongo.js";
import { disconnectRedis } from "./config/redis.js";
import { initSocket } from "./socket/socket.js";

async function bootstrap() {
  await connectMongo();

  const app = createApp();
  const server = createServer(app);

  initSocket(server);

  server.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT}`);
  });

  const shutdown = async () => {
    console.log("Shutting down server...");
    server.close(async () => {
      await disconnectMongo();
      await disconnectRedis();
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

bootstrap().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
