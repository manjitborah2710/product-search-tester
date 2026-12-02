# Product search tester

A static test page for the product search API (`/suggest` and `/search`). Pick an
outlet, type queries, inspect how each query was matched (debug view), open the
restaurants / results views, and flag bad results.

The page is plain HTML/JS with no build step. It talks to a deployed
`product-search-api` Lambda; nothing here holds data or credentials.

## Configure

Edit `config.js`:

```js
window.SEARCH_TESTER_CONFIG = {
  apiBase: "https://<your-lambda-url>",   // no trailing slash
  mode: "lambda",
  flagKey: ""                              // only if the Lambda has FLAGS_KEY set
};
```

Overrides without editing: `?api=<url>&mode=lambda|local`, e.g. point it at a
local server with `?api=http://localhost:8090&mode=local`.

## What the API must provide

- `GET /suggest`, `GET /search` (with `debug=1`, `context=dish|cuisine|category|product`)
- `GET /outlets`, `GET/POST /flags`, `DELETE /flags/{id}`
- CORS: `Access-Control-Allow-Origin: *` and an answer to `OPTIONS` preflights
  (the Lambda handler does both)

Flags are stored by the API as log events in `catalog-uat-*` on test ELK
(`log_event: search_v2_flag`).

## Publish on GitHub Pages

Settings → Pages → Build and deployment → Source: **Deploy from a branch**,
Branch: **main**, folder **/ (root)**. The page is then served at
`https://<user>.github.io/product-search-tester/`.

## Updating

The page's source lives in the `product-search-api` repo at
`tools/search_v2/web/index.html`; copy it here and push to update.
