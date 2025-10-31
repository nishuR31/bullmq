import app from "./config/app.js";
import { load, setKey } from "./config/env.js";

load(".env");
setKey("port");
try {
  app.listen(process.env.port, () => {
    console.log("Server fired.");
  });
} catch (err) {
  console.error(`Error occured starting server: ${err}`);
}
