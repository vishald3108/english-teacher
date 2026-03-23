// api/config.js
// Vercel Serverless Function — safely exposes only what the frontend needs.
// Environment variables are set in Vercel Project Settings → Environment Variables.
// They are NEVER exposed in client-side source code.

export default function handler(req, res) {
  const vapiApiKey  = process.env.VAPI_API_KEY;
  const assistantId = process.env.VAPI_ASSISTANT_ID;

  if (!vapiApiKey || !assistantId) {
    return res.status(500).json({
      error: 'Missing environment variables. Set VAPI_API_KEY and VAPI_ASSISTANT_ID in Vercel.',
    });
  }

  // Cache for 60 seconds on CDN edge — safe since these don't change often
  res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');
  res.status(200).json({
    vapiApiKey,
    assistantId,
  });
}
