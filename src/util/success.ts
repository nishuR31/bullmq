import codes from "rescodes"; //needs package or file
import {type Request,type Response } from "express";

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
    this.message = res?.message ?? message;
    this.statusCode = res?.statusCode ?? statusCode;
    this.statusMessage =
      (this.statusCode && codes?.msg(this.statusCode)) ?? "Ok";
    this.payload = payload;
    this.req = req;
    this.res = res;
    this.success = true;
    this.extras = extras;

    return res.status(this.statusCode).json({
      message: this.message,
      statusCode: this.statusCode,
      statusMessage: this.statusMessage,
      payload: this.payload,
      success: this.success,
      extras: this.extras,
    });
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
    this.message = res?.message ?? message;
    this.statusCode = res?.statusCode ?? statusCode;
    this.statusMessage =
      (this.statusCode && codes?.msg(this.statusCode)) ?? "Ok";
    this.payload = payload;
    this.success = true;
    this.extras = extras;

    return <Format>{
      message: this.message,
      statusCode: this.statusCode,
      statusMessage: this.statusMessage,
      payload: this.payload,
      extras: this.extras,
    };
  }
}

export default { SuccessRes, Success };
