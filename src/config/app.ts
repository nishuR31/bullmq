import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import cors from "cors";
import winston from "winston";
import morgan from "morgan";
import { SuccessRes, Success } from "../util/success.ts";

let app = express();
app.use(express.json());
app.use(express.text());
app.use(cors());
app.use(morgan("short"));
app.use(cors());

let base = <string>"/api/v1";

app.get(`/`, (req: Request, res: Response) => {
  res.status(200).json({
    message: "server fired up.",
  });
});
app.get("/ping", (req: Request, res: Response) => {
  new SuccessRes("Pong", 200, {}, req, res);
});
app.all(`*spalt`, (req: Request, res: Response) => {
  new SuccessRes("Invalid route", 400, {}, req, res);
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  new SuccessRes(`Error`, 400, { message: err }, req, res);
});

export default app;
