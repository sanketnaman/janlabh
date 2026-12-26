interface Env {
  ASSETS: {
    fetch: (request: Request | string) => Promise<Response>;
  };
}

const REDIRECTS: Record<string, string> = {
  '/updates/ayushman-vaya-vandana-card-seniors-70-plus-rollout': '/schemes/senior-citizen-ayushman-card-70-plus',
  '/hi/updates/ayushman-vaya-vandana-card-seniors-70-plus-rollout': '/hi/schemes/senior-citizen-ayushman-card-70-plus',
  '/updates/pm-kisan-24th-installment-released-25th-status': '/updates/pm-kisan-installment-status',
  '/hi/updates/pm-kisan-24th-installment-released-25th-status': '/hi/updates/pm-kisan-installment-status',
  '/schemes/goa-seva-gaurav-yojana-2026': '/schemes/goa-seva-gaurav-yojana',
  '/hi/schemes/goa-seva-gaurav-yojana-2026': '/hi/schemes/goa-seva-gaurav-yojana',
};

// Cache headers for static files live in public/_headers. Cloudflare serves
// static assets without calling this Worker, so headers set here would not apply.
const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.hostname === 'www.janlabh.in') {
      url.hostname = 'janlabh.in';
      return Response.redirect(url.toString(), 301);
    }

    const redirectTarget = REDIRECTS[url.pathname];
    if (redirectTarget) {
      return Response.redirect(new URL(redirectTarget, url.origin).toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};

export default worker;
