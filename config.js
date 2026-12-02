// Search tester deployment settings (GitHub Pages).
// Set apiBase to the deployed product-search-api Lambda URL (Function URL or API Gateway
// stage URL, no trailing slash). Until then, open the page with ?api=<url>.
window.SEARCH_TESTER_CONFIG = {
  apiBase: "https://kzzmx63rf9.execute-api.ap-south-1.amazonaws.com",        // e.g. "https://abc123.lambda-url.ap-south-1.on.aws"
  mode: "lambda",     // the Lambda serves /suggest, /search, /outlets, /flags
  flagKey: ""         // must match the Lambda's FLAGS_KEY if one is set
};
