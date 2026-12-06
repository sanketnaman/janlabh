interface Env {
  ASSETS: {
    fetch: (request: Request | string) => Promise<Response>;
  };
  RESEND_API_KEY?: string;
}

const REDIRECTS: Record<string, string> = {
  '/updates/ayushman-vaya-vandana-card-seniors-70-plus-rollout': '/schemes/senior-citizen-ayushman-card-70-plus',
  '/hi/updates/ayushman-vaya-vandana-card-seniors-70-plus-rollout': '/hi/schemes/senior-citizen-ayushman-card-70-plus',
  '/updates/pm-kisan-24th-installment-released-25th-status': '/updates/pm-kisan-installment-status',
  '/hi/updates/pm-kisan-24th-installment-released-25th-status': '/hi/updates/pm-kisan-installment-status',
};

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

async function handleContact(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  try {
    if (rateLimitMap.size > 1000) {
      const now = Date.now();
      for (const [key, value] of rateLimitMap.entries()) {
        if (now > value.resetAt) rateLimitMap.delete(key);
      }
    }

    const ip =
      request.headers.get('cf-connecting-ip') ||
      request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      'unknown-ip';

    const now = Date.now();
    const rateInfo = rateLimitMap.get(ip);

    if (rateInfo && now < rateInfo.resetAt) {
      if (rateInfo.count >= MAX_REQUESTS_PER_WINDOW) {
        return jsonResponse(
          {
            error: 'Too many requests',
            message: 'You have submitted several inquiries recently. Please wait a few minutes before trying again.',
          },
          429
        );
      }
      rateInfo.count += 1;
    } else {
      rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    }

    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body || typeof body !== 'object') {
      return jsonResponse({ error: 'Invalid payload', message: 'Request body must be a valid JSON object.' }, 400);
    }

    const { name, email, subject, message, _hp } = body;

    if (typeof _hp === 'string' && _hp.trim().length > 0) {
      return jsonResponse({
        success: true,
        message: 'Your message has been received. We reply within 2–3 working days.',
      });
    }

    const trimmedName = typeof name === 'string' ? name.trim() : '';
    const trimmedEmail = typeof email === 'string' ? email.trim() : '';
    const trimmedSubject = typeof subject === 'string' && subject.trim() ? subject.trim() : 'JanLabh Inquiry';
    const trimmedMessage = typeof message === 'string' ? message.trim() : '';

    if (!trimmedName || trimmedName.length < 2 || trimmedName.length > 100) {
      return jsonResponse({ error: 'Validation error', message: 'Please provide a valid name (2 to 100 characters).' }, 400);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail || trimmedEmail.length > 100 || !emailRegex.test(trimmedEmail)) {
      return jsonResponse({ error: 'Validation error', message: 'Please provide a valid email address.' }, 400);
    }

    if (!trimmedMessage || trimmedMessage.length < 10 || trimmedMessage.length > 3000) {
      return jsonResponse({ error: 'Validation error', message: 'Message must be between 10 and 3,000 characters.' }, 400);
    }

    const timestamp = new Date().toISOString();
    console.log(`[JanLabh Contact Inquiry] ${timestamp} | From: ${trimmedName} <${trimmedEmail}> | Subject: ${trimmedSubject} | Length: ${trimmedMessage.length} chars`);

    if (env.RESEND_API_KEY) {
      try {
        const resendResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'JanLabh Contact <contact@janlabh.in>',
            to: ['contact@janlabh.in'],
            reply_to: trimmedEmail,
            subject: `[JanLabh Inquiry] ${trimmedSubject} - ${trimmedName}`,
            text: `JanLabh Citizen / User Inquiry\n=================================\nDate: ${timestamp}\nName: ${trimmedName}\nEmail: ${trimmedEmail}\nSubject: ${trimmedSubject}\n\nMessage:\n${trimmedMessage}\n`,
          }),
        });
        if (!resendResponse.ok) {
          console.error('[Resend Error]', await resendResponse.text());
        }
      } catch (mailError) {
        console.error('[Mail Delivery Exception]', mailError);
      }
    }

    return jsonResponse({
      success: true,
      message: 'Your message has been received. We reply within 2–3 working days.',
    });
  } catch (error) {
    console.error('[Contact API Error]', error);
    return jsonResponse(
      {
        error: 'Internal server error',
        message: 'Unable to process your request at this moment. Please email contact@janlabh.in directly.',
      },
      500
    );
  }
}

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

    if (url.pathname === '/api/contact') {
      return handleContact(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};

export default worker;
