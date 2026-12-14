/**
 * VITO BYTE STUDIO — Cloudflare Worker Edge Handler
 */

export interface Env {
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
  ENVIRONMENT?: string;
  STUDIO_NAME?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // API routes
    if (url.pathname.startsWith('/api/')) {
      const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Content-Type': 'application/json',
      };

      if (request.method === 'OPTIONS') {
        return new Response(null, { headers: corsHeaders });
      }

      if (url.pathname === '/api/health') {
        return new Response(
          JSON.stringify({
            status: 'online',
            platform: 'Cloudflare Workers Edge',
            studio: env.STUDIO_NAME || 'VITO BYTE STUDIO',
            timestamp: new Date().toISOString(),
          }),
          { headers: corsHeaders }
        );
      }

      return new Response(
        JSON.stringify({ message: 'VITO BYTE STUDIO Edge API Active' }),
        { headers: corsHeaders }
      );
    }

    // Serve static assets (Vite SPA)
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('VITO BYTE STUDIO Cloudflare Worker Online', { status: 200 });
  },
};
