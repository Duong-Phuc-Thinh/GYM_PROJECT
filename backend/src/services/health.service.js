import { env } from "../config/env.js";

export function getHealthStatus() {
  return {
    status: "ok",
    service: "gym-management-api",
    environment: env.nodeEnv,
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  };
}
