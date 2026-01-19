import app from "./app";
import connectDB from "./config/mongo-db";
import { HOST, PORT } from "./constants/constants";

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running at ${HOST}${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }
};

startServer();
