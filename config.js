// Live mode endpoint (Cloudflare Worker URL). Demo remains the default mode;
// live is opt-in via the toggle and falls back to demo on any failure
// (including until the OPENAI_API_KEY secret is saved in Cloudflare).
window.TEACHBACK_LIVE_ENDPOINT = "https://teach-back-live.aaryanvani.workers.dev";
