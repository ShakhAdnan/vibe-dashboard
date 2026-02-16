import app from "./app.js";
import { config } from "./config/env.js";

const startServer = async () => {
  // Database connection removed - using dummy data

  app.listen(config.port, () => {
    console.log(`Server running in ${config.env} mode on port ${config.port}`);
    console.log("Using dummy data mode");
  });
};

startServer();
