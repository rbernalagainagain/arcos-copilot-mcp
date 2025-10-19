import express from "express";
import { fileURLToPath } from "url";
import * as path from "path";


const app = express();
app.use(express.json());

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

export default app;