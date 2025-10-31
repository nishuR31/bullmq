import { SuccessRes } from "../util/success.js";
import q from "../repo/queue.js";
import { type Request, type Response } from "express";
import worker from "../repo/worker.js";

const addJob = async (req: Request, res: Response) => {
  const { num, gali, name }: { num: number; gali: string; name: string } =
    req.body;

  // Just queue the job and respond immediately
  const job = await q.add(name, { num, gali });

  new SuccessRes(
    `Job ${job.name} queued with ID ${job.id}`,
    202,
    { job },
    req,
    res
  ).data();
};

export default addJob;


