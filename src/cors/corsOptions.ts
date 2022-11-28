import type { CorsOptions } from "cors";
import allowedOrigins from "./allowedOriginsTypes.js";

const corsOptions: CorsOptions = {
  origin(requestOrigin, callback) {
    if (!requestOrigin || allowedOrigins.includes(requestOrigin)) {
      callback(null, requestOrigin);
      return;
    }

    callback(new Error("CORS policy error"));
  },
};

export default corsOptions;
