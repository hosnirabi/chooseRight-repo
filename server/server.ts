import { app } from "./app.ts";
import { config } from "./config.ts";
import { connectDB } from "./db/db.ts";


await connectDB();

app.listen(config.PORT, () => {
  console.log(`Server is running on http://localhost:${config.PORT}`);
});