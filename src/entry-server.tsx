import { StaticRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { prerender } from "react-dom/static";
import { AppRoutes } from "./App";

export async function renderRoute(url: string) {
  const helmetContext: { helmet?: any } = {};

  const { prelude } = await prerender(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </HelmetProvider>
  );

  const html = await new Response(prelude).text();
  const { helmet } = helmetContext;

  const headTags = helmet
    ? [
        helmet.title?.toString() || "",
        helmet.meta?.toString() || "",
        helmet.link?.toString() || "",
        helmet.script?.toString() || "",
      ]
        .filter(Boolean)
        .join("\n    ")
    : "";

  return { html, headTags };
}
