import {Redis} from "ioredis";
import { load, setKey } from "./env.js";

load(".env");
setKey("redis");
let redisUri = <string>process.env.redis;
const red = new Redis(redisUri, {
  lazyConnect: true,
  enableReadyCheck: false,
  maxRetriesPerRequest: null,
  reconnectOnError: (err:any) => {
    console.error("Redis reconnecting due to error:", err.message);
    return true;
  },
});

red.on("connect", () => console.log("Redis installed."));
red.on("ready", () => console.log("Redis ready for caching."));
red.on("error", (err:any) => console.error("Redis error:", err.message));
red.on("reconnecting", (time: number) =>
  console.log(`Redis reconnecting in ${time}ms`)
);
red.on("end", () => console.log("Redis connection closed"));

export default red;
