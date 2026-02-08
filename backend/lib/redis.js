import Redis from "ioredis";
import dotenv from "dotenv";

dotenv.config();

let redis = null;

if (process.env.UPSTASH_REDIS_URL) {
  redis = new Redis(process.env.UPSTASH_REDIS_URL);

  redis.on("connect", () => {
    console.log("Redis connected");
  });

  redis.on("error", (err) => {
    console.error("Redis error:", err.message);
  });
} else {
  console.log("Redis disabled (UPSTASH_REDIS_URL not set)");
}

export { redis };
