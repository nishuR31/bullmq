import { Router } from "express";
import doJob from "../controller/doJob.controller.js";
import addJob from "../controller/addJob.controller.js";

let route = Router();

route.post("/add", addJob);
route.get("/do", doJob);

export default route;
