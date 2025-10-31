// import codes from "status-map"; //needs package or file
import { type Response, type Request } from "express";
import { load, setKey } from "../config/env.js";
load(".env");
setKey("env");

interface Format {
  message: string;
  statusCode: number;
  statusMessage?: string;
  payload: Record<string, any>;
  req?: null | Request;
  res?: null | Response;
  extras?: Record<string, any>;
  success: boolean;
  stack?: string | any;
}

export class ErrRes extends Error implements Format {
  message: string;
  statusCode: number;
  statusMessage?: string;
  payload: Record<string, any>;
  req?: null | Request;
  res?: null | Response;
  extras?: Record<string, any>;
  success: boolean;

  stack?: string | any;

  constructor(
    message = "Something Broke",
    statusCode: number = 500,
    payload: Record<string, any> = {},
    req: null | Request = null,
    res: null | Response = null,
    extras: Record<string, any> = {}
  ) {
    super(message);
    this.message = message;
    this.statusCode = statusCode;
    // this.statusMessage = codes
    //   ? codes.msg(this.statusCode)
    //   : "internalServerError";
    this.payload = payload;
    this.req = req;
    this.res = res;
    this.success = false;
    this.extras = extras;
    Error.captureStackTrace(this, this.constructor);
  }
  data() {
    if (this.res) {
      return this.res.status(this.statusCode).json({
        message: this.message,
        statusCode: this.statusCode,
        statusMessage: this.statusMessage,
        payload: this.payload,
        success: this.success,
        extras: this.extras,
        stack: process.env["env"] === "dev" ? this.stack?.toString() : {},
      }) as any;
    }
  }
}

export class Err extends Error implements Format {
  message: string;
  statusCode: number;
  statusMessage?: string;
  payload: Record<string, any>;
  extras?: Record<string, any>;
  success: boolean;
  stack?: string | any;

  constructor(
    message = "Something Broke",
    statusCode: number = 500,
    payload: Record<string, any> = {},
    extras: Record<string, any> = {}
  ) {
    super(message);
    this.message = message;
    this.statusCode = statusCode;
    // this.statusMessage = codes?.msg(this.statusCode) ?? "internalServerError";
    this.payload = payload;
    this.success = false;
    this.extras = extras;
    this.stack = Error.captureStackTrace(this, this.constructor);
  }
  data() {
    let payload = {
      message: this.message,
      statusCode: this.statusCode,
      statusMessage: this.statusMessage ?? "internalServerError",
      payload: this.payload,
      success: this.success,
      extras: this.extras,
      stack: process.env["env"] === "dev" ? this.stack?.toString() : {},
    } as any;
    console.log(payload);
    return payload;
  }
}
