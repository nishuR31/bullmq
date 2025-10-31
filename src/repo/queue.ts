import { Queue } from "bullmq";
import red from "../config/redis.js";

let q = new Queue("queue", {connection:red});

export default q;
