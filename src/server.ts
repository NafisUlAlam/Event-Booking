import app from "./app";
import config from "./config";
import { initDB } from "./utils/db/initDB";

const main = async () => {
  try {
    await initDB();
    app.listen(config.port, () => {
      console.log(`server running at port ${config.port}`);
    });
  } catch (error) {
    console.log(error);
  }
};

main();
