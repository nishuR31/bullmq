import { Worker } from "bullmq";
import red from "../config/redis.js";
import { Success } from "../util/success.js";
import { Err } from "../util/error.js";

const worker = new Worker(
  "queue",
  async (job) => {
    // This is your processor function — do the actual work here
    // For example: job.data.num * 2, call API, DB operations, etc.
    // console.log(job.data);
    return { ...job.data, processed: true };
  },
  { connection: red }
);

// Internal logging only
worker.on("completed", (job) => {
  new Success("Worker completed job", 200, job.returnvalue).data();
});

worker.on("failed", (job, err) => {
  new Err("Worker failed job", 500, { ...job, err }).data();
});

export default worker;
