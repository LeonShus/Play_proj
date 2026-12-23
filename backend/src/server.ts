import { createServer } from "node:http";

import { createApp } from "./app.js";
import { env } from "./lib/env.js";
import { prisma } from "./lib/prisma.js";
import { cleanupAuthData } from "./services/auth-maintenance.service.js";

const server = createServer(createApp());
const maintenanceInterval = setInterval(() => {
  void cleanupAuthData().catch((error) => console.error("Auth data cleanup failed", error));
}, 60 * 60 * 1000);
maintenanceInterval.unref();
void cleanupAuthData().catch((error) => console.error("Auth data cleanup failed", error));

server.listen(env.PORT, env.HOST, () => {
  console.log(`Backend API is running on http://${env.HOST}:${env.PORT}`);
});

async function shutdown(signal: string) {
  console.log(`${signal} received, shutting down`);
  clearInterval(maintenanceInterval);

  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.once("SIGINT", () => void shutdown("SIGINT"));
process.once("SIGTERM", () => void shutdown("SIGTERM"));
