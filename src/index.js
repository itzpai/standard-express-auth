import { app } from "./app.js";
import { configDotenv } from "dotenv";
import { connectDB } from "./db/index.js";

configDotenv({
  path: ".env",
});

const PORT = process.env.PORT || 8000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => console.log(err));
