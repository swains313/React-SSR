import express from "express";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./src/App";
import { seo, defaultMeta } from "./src/seo";

const app = express();

// serve the bundled client script (for hydration / interactivity)
app.use("/static", express.static("dist"));

app.get("*", (req, res) => {
  const html = renderToString(
    <StaticRouter location={req.url}>
      <App />
    </StaticRouter>
  );

  const meta = seo[req.url] ?? defaultMeta;

  res.send(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${meta.title}</title>
    <meta name="description" content="${meta.description}" />
    <meta property="og:title" content="${meta.title}" />
  </head>
  <body>
    <div id="root">${html}</div>
    <script src="/static/client.js"></script>
  </body>
</html>`);
});

const port = Number(process.env.PORT) || 4000;
app.listen(port, () => console.log(`Running at http://localhost:${port}`));
