// import codes from "status-map"; //needs package or file
import { type Request, type Response } from "express";

interface Format {
  message: string;
  statusCode: number;
  statusMessage?: string;
  payload: Record<string, any>;
  req?: null | Request;
  res?: null | Response;
  extras?: Record<string, any>;
  success: boolean;
}

export class SuccessRes implements Format {
  message: string;
  statusCode: number;
  statusMessage?: string;
  payload: Record<string, any>;
  req?: null | Request;
  res?: null | Response;
  extras?: Record<string, any>;
  success: boolean;

  constructor(
    message: string = "Operation Successful.",
    statusCode: number = 200,
    payload: Record<string, any> = {},
    req: null | Request = null,
    res: null | Response = null,
    extras: Record<string, any> = {}
  ) {
    this.message = message; //error
    this.statusCode = statusCode;
    // this.statusMessage = codes ? codes.msg(this.statusCode) : "Ok";
    this.payload = payload;
    this.req = req;
    this.res = res;
    this.success = true;
    this.extras = extras;
  }
  data() {
    if (this.res)
      return this.res?.status(this.statusCode).json({
        message: this.message,
        statusCode: this.statusCode,
        statusMessage: this.statusMessage ?? "ok",
        payload: this.payload,
        success: this.success,
        extras: this.extras,
      }) as any;
  }
}

export class Success implements Format {
  message: string;
  statusCode: number;
  statusMessage?: string;
  payload: Record<string, any>;
  success: boolean;
  extras?: Record<string, any>;

  constructor(
    message: string = "Operation Successful.",
    statusCode: number = 200,
    payload: Record<string, any> = {},
    extras: Record<string, any> = {}
  ) {
    this.message = message;
    this.statusCode = statusCode;
    // this.statusMessage = codes?.msg(this.statusCode) ?? "Ok";
    this.payload = payload;
    this.success = true;
    this.extras = extras;
  }

  data() {
    let payload = {
      message: this.message,
      statusCode: this.statusCode,
      statusMessage: this.statusMessage ?? "ok",
      payload: this.payload,
      extras: this.extras,
    } as any;

    console.log(payload);
    return payload;
  }
}
