import { app } from "./app";
import { Config } from "./config/config";
import { prisma } from "./config/prisma";

async function server() {
  try {
    await prisma
      .$connect()
      .then(() => console.log("Connected to the database successfully"));

    app.listen(Config.Port, () => {
      console.log(`Server is running on http://localhost:${Config.Port}`);
    });
  } catch (err) {
    console.error("Error starting server:", err);
  }
}
server();
