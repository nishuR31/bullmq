import app from "./config/app.ts";
import red from "./config/redis.ts";
import {load, setKey} from "./config/env.ts";

load(".env");
setKey("port")
try {
  app.listen(process.env.port, () => {
    console.log("Server fired.");
  });
  red.connect();
} catch (err) {
  console.error(`Error occured starting server: ${err}`);
}
