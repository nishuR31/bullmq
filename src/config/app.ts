import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import cors from "cors";
// import winston from "winston";
import morgan from "morgan";
import { SuccessRes } from "../util/success.js";
import { ErrRes, Err } from "../util/error.js";
import route from "../routes/job.route.js";

let app = express();
app.use(express.json());
app.use(express.text());
app.use(cors());
app.use(morgan("short"));
app.use(cors());

let base = "/api/v1";


app.get("/ping", (req: Request, res: Response) => {
  new SuccessRes("Pong", 200, {}, req, res);
});

app.use(`${base}/bullmq`, route);


app.get(`/`, (req: Request, res: Response) => {
  res.status(200).json({
    message: "server fired up.",
  });
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  new Err(`Error`, 400, { message: err }).data();
});

export default app;
