import express from "express";
import { ArsosSdk } from "./modules/core/sdk/arsos-sdk";
import { AxiosHttpService } from "../core/http/axios-http.service";
import { firstValueFrom } from "rxjs";

const { client } = ArsosSdk.configure({
  httpService: new AxiosHttpService({
    // url: "https://hmi-dev.greeneaglesolutions.com",
    baseURL: "https://demo.greeneaglesolutions.com",
  }),
});

const app = express();
app.use(express.json());

const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  try {
    client.from("portfolio").seedPortfolio();
    res.send("Hello World!");
  } catch (error) {
    console.error("Error seeding portfolio:", error);
    res.status(500).json({ error: "Internal Server Error" });
    return;
  }
});

app.get("/api/portfolio/:path", async (req, res) => {
  const isLoaded = await firstValueFrom(client.from("asset").isLoaded());

  if (!isLoaded) {
    await client.from("portfolio").seedPortfolio();
  }

  const canShouldIncludeChildren = req.query.withChildren === "true";

  const asset = await firstValueFrom(
    client.from("asset").getAssetByPath(req.params.path),
  );

  if (!asset) {
    return res.status(404).json({ error: "Asset not found" });
  }

  const { children, ...rest } = asset;

  res.json({
    hash: "hashPortfolio",
    ...rest,
    ...(canShouldIncludeChildren ? { children } : {}),
  });
});

const server = app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

// Error handling
server.on("error", (error: NodeJS.ErrnoException) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${port} is already in use`);
    process.exit(1);
  } else {
    console.error("Server error:", error);
    process.exit(1);
  }
});

process.on("uncaughtException", (error) => {
  console.error("Uncaught exception:", error);
  process.exit(1);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled rejection at:", promise, "reason:", reason);
  process.exit(1);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("Received SIGTERM, closing server...");
  server.close(() => {
    console.log("Express server closed");
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  console.log("Received SIGINT, closing server...");
  server.close(() => {
    console.log("Express server closed");
    process.exit(0);
  });
});
