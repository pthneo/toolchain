import { serve } from "bun";
import index from "./index.html";

const server = serve({
  port: 3000,
  hostname: "0.0.0.0",
  routes: {
    "/*": index,
  },
  development: false,
});

console.log(`Server is running on http://${server.hostname}:${server.port}`);
