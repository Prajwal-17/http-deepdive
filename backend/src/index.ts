import { Hono } from "hono";
import { cors } from "hono/cors";

const app = new Hono();

app.use("/*", async (c, next) => {
  console.log(c.req.path, c.req.method);
  await next();
});

app.use(
  "/*",
  cors({
    origin: ["http://localhost:5173", "http://localhost:4000"],
    allowMethods: ["OPTIONS", "GET", "POST", "PATCH", "PUT", "DELETE"],
    allowHeaders: [
      "Content-Type",
      "Authorization",
      "X-Custom-Header",
      "Upgrade-Insecure-Requests",
    ],
    // credentials:false
  }),
);

// handling CORS manually
// app.use("/*", async (c, next) => {
//   if (c.req.method === "OPTIONS") {
//     c.res.headers.set("Access-Control-Allow-Origin", "http://localhost:5173");
//     c.res.headers.set(
//       "Access-Control-Allow-Methods",
//       "GET, POST, PUT, DELETE, OPTIONS",
//     );
//     c.res.headers.set(
//       "Access-Control-Allow-Headers",
//       "Content-Type, Authorization",
//     );
//     c.res.headers.set("Access-Control-Max-Age", "86400");

//     return c.body(null, 204);
//   }

//   c.res.headers.set("Access-Control-Allow-Origin", "http://localhost:5173");
//   c.res.headers.set(
//     "Access-Control-Allow-Methods",
//     "GET, POST, PUT, DELETE, OPTIONS",
//   );
//   c.res.headers.set("Access-Control-Allow-Headers", "Content-Type");
//   c.res.headers.set("Access-Control-Allow-Credentials", "true");

//   await next();
// });

app.get("/", (c) => {
  return c.text("Hello Hono!", 400);
});

app.get("/options", async (c) => {
  try {
    if (c.req.method === "OPTIONS") {
      return c.body(null,204)
    }

  throw new Error("Something went wrong")
  } catch (error) {
    console.log(error)
    return c.json({msg:"Something went wrong"},400)
  }
})

// Headers - application/x-www-form-urlencoded
app.post("/urlencoded", async (c) => {
  const rawBody = await c.req.text();

  const params = new URLSearchParams(rawBody);

  console.log(params);
  return c.json({ msg: "Received Request" }, 200);
});

// block specific headers
app.post("/", async (c) => {
  // const contentType = c.req.header("Content-Type");
  // if (contentType && contentType.includes("application/json")) {
  //   return c.json(
  //     {
  //       error: "Content-Type application/json is not allowed",
  //     },
  //     406,
  //   );
  // }

  const body = await c.req.json();
  console.log(body);
  return c.text("Received", 200);
});

export default app;
