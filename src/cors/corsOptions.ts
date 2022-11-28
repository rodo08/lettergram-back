import type { CorsOptions } from "cors";
import allowedOrigins from "./allowedOriginsTypes";

const corsOptions: CorsOptions = {
  origin(requestOrigin, callback) {
    if (!requestOrigin || allowedOrigins.includes(requestOrigin)) {
      callback(null, requestOrigin);
      return;
    }

    callback(new Error("CORS policy error"), requestOrigin);
  },
};

export default corsOptions;
