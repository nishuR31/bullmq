import { SuccessRes } from "../util/success.js";
import { type Request, type Response } from "express";
import worker from "../repo/worker.js";

const doJob = async (req: Request, res: Response) => {
  const work = worker;

  // Wait for the worker to finish the job
  // const result = await job.waitUntilFinished(red, 10000); // 10s timeout

  new SuccessRes(
    `Job completed successfully`,
    200,
    { ...work },
    req,
    res
  ).data();
};

export default doJob;
