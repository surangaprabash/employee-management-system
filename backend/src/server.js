import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const port = process.env.PORT || 4000;

await connectDatabase();

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});