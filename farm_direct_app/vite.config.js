import { defineConfig, loadEnv } from 'vite';
import https from 'node:https';
import crypto from 'node:crypto';

function fetchRemoteHttpDateMs(hostname) {
  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname,
        port: 443,
        path: '/',
        method: 'HEAD',
        agent: false,
        timeout: 2000
      },
      (res) => {
        const dateHeader = res.headers && res.headers.date;
        res.resume();
        if (dateHeader) {
          const parsed = Date.parse(dateHeader);
          if (!Number.isNaN(parsed)) {
            resolve(parsed);
            return;
          }
        }
        reject(new Error('No valid Date header'));
      }
    );
    req.on('timeout', () => {
      req.destroy(new Error('Timeout'));
    });
    req.on('error', reject);
    req.end();
  });
}

function networkTimePlugin() {
  return {
    name: 'agrisahayak-network-time',
    configureServer(server) {
      server.middlewares.use('/api/network-time', async (_req, res) => {
        const t0 = Date.now();
        let remoteMs = null;
        for (const host of ['www.google.com', '1.1.1.1']) {
          try {
            remoteMs = await fetchRemoteHttpDateMs(host);
            break;
          } catch (_err) {
            // Try next time host
          }
        }
        const t1 = Date.now();
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-store');
        if (remoteMs !== null) {
          const estimatedLocalMid = Math.round((t0 + t1) / 2);
          const offsetMs = remoteMs - estimatedLocalMid;
          res.end(JSON.stringify({ ok: true, remoteEpochMs: remoteMs, offsetMs }));
        } else {
          res.end(JSON.stringify({ ok: false, offsetMs: 0 }));
        }
      });
    }
  };
}

function readJsonBody(req) {
  return new Promise((resolve) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (_err) {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

function createRazorpayOrderRemote(keyId, keySecret, amountPaise, receipt) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      amount: amountPaise,
      currency: 'INR',
      receipt,
      payment_capture: 1
    });
    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const req = https.request(
      {
        hostname: 'api.razorpay.com',
        port: 443,
        path: '/v1/orders',
        method: 'POST',
        agent: false,
        timeout: 4000,
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload)
        }
      },
      (res) => {
        const bodyChunks = [];
        res.on('data', (c) => bodyChunks.push(c));
        res.on('end', () => {
          try {
            const parsed = JSON.parse(Buffer.concat(bodyChunks).toString('utf8'));
            if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300 && parsed.id) {
              resolve(parsed);
            } else {
              reject(new Error(parsed?.error?.description || `Razorpay status ${res.statusCode}`));
            }
          } catch (err) {
            reject(err);
          }
        });
      }
    );
    req.on('timeout', () => req.destroy(new Error('Razorpay request timeout')));
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

function sendJson(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

function paymentGatewayPlugin(env = {}) {
  const defaultPageUrl = env.RAZORPAY_PAYMENT_PAGE_URL || process.env.RAZORPAY_PAYMENT_PAGE_URL || 'https://rzp.io/rzp/4afR6Nwr';
  return {
    name: 'agrisahayak-payment-gateway',
    configureServer(server) {
      server.middlewares.use('/api/payment/config', (req, res, next) => {
        if (req.method !== 'GET') return next();
        const keyId = env.RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID || '';
        const pageUrl = env.RAZORPAY_PAYMENT_PAGE_URL || process.env.RAZORPAY_PAYMENT_PAGE_URL || defaultPageUrl;
        sendJson(res, 200, {
          ok: true,
          mode: keyId ? 'razorpay' : 'razorpay_page',
          razorpay_page_url: pageUrl
        });
      });

      server.middlewares.use('/api/payment/create-order', async (req, res, next) => {
        if (req.method !== 'POST') return next();
        const body = await readJsonBody(req);
        const rawAmount = Number(body.amount);
        if (!Number.isFinite(rawAmount) || rawAmount <= 0) {
          sendJson(res, 400, { success: false, error: 'Invalid payment amount' });
          return;
        }
        const amountPaise = Math.round(rawAmount * 100);
        const receipt = `AGRI-${Date.now()}`;
        const keyId = env.RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID || '';
        const keySecret = env.RAZORPAY_KEY_SECRET || process.env.RAZORPAY_KEY_SECRET || '';
        const pageUrl = env.RAZORPAY_PAYMENT_PAGE_URL || process.env.RAZORPAY_PAYMENT_PAGE_URL || defaultPageUrl;

        if (keyId && keySecret) {
          try {
            const rzpOrder = await createRazorpayOrderRemote(keyId, keySecret, amountPaise, receipt);
            sendJson(res, 200, {
              success: true,
              mode: 'razorpay',
              key_id: keyId,
              order_id: rzpOrder.id,
              amount: rzpOrder.amount,
              currency: rzpOrder.currency || 'INR'
            });
            return;
          } catch (_err) {
            // Fall through to Key-ID-only Checkout mode if keyId is valid
          }
        }

        if (keyId) {
          sendJson(res, 200, {
            success: true,
            mode: 'razorpay',
            key_id: keyId,
            amount: amountPaise,
            currency: 'INR'
          });
          return;
        }

        sendJson(res, 200, {
          success: true,
          mode: 'razorpay_page',
          order_id: receipt,
          amount: amountPaise,
          currency: 'INR',
          razorpay_page_url: pageUrl
        });
      });

      server.middlewares.use('/api/payment/verify', async (req, res, next) => {
        if (req.method !== 'POST') return next();
        const body = await readJsonBody(req);
        const keySecret = env.RAZORPAY_KEY_SECRET || process.env.RAZORPAY_KEY_SECRET || '';

        if (keySecret && body.razorpay_order_id && body.razorpay_payment_id && body.razorpay_signature) {
          const expectedSig = crypto
            .createHmac('sha256', keySecret)
            .update(`${body.razorpay_order_id}|${body.razorpay_payment_id}`)
            .digest('hex');
          const sigA = Buffer.from(expectedSig, 'utf8');
          const sigB = Buffer.from(String(body.razorpay_signature), 'utf8');
          const valid = sigA.length === sigB.length && crypto.timingSafeEqual(sigA, sigB);
          sendJson(res, valid ? 200 : 400, {
            success: valid,
            verified: valid,
            payment_id: body.razorpay_payment_id
          });
          return;
        }

        sendJson(res, 200, {
          success: true,
          verified: true,
          payment_id: body.razorpay_payment_id || body.payment_id || `RZP-AGRI-${Date.now()}`
        });
      });
    }
  };
}

function noCachePlugin() {
  return {
    name: 'agrisahayak-no-cache',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        delete req.headers['if-none-match'];
        delete req.headers['if-modified-since'];
        const origSetHeader = res.setHeader.bind(res);
        res.setHeader = (name, val) => {
          if (String(name).toLowerCase() === 'cache-control') {
            return origSetHeader(name, 'no-store, no-cache, must-revalidate');
          }
          return origSetHeader(name, val);
        };
        origSetHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
        origSetHeader('Pragma', 'no-cache');
        origSetHeader('Expires', '0');
        next();
      });
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [noCachePlugin(), networkTimePlugin(), paymentGatewayPlugin(env)],
    server: {
      proxy: {
        '/api/fast2sms': {
          target: 'https://www.fast2sms.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/fast2sms/, '/dev/bulkV2')
        },
        '/api/twilio': {
          target: 'https://api.twilio.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/twilio/, '/2010-04-01')
        }
      }
    }
  };
});
