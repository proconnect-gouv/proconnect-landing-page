import { Response } from "express";

export { renderPage };

/**
 * Renders `views/pages/<page>.ejs`, then wraps it in `views/layout.ejs`.
 * `title` is the page title, suffixed with " - ProConnect" by the layout.
 */
function renderPage(
  res: Response,
  page: string,
  locals: { title?: string; [key: string]: unknown } = {},
  status = 200
) {
  // Pages show the logged-in user's details: no cache may keep them.
  res.set("Cache-Control", "no-store");
  res.render(`pages/${page}`, locals, (error, body) => {
    if (error) {
      return res.req.next?.(error);
    }
    res.status(status).render("layout", { ...locals, body });
  });
}
