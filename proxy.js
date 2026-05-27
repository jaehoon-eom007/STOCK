exports.handler = async (event) => {
  const ALLOWED_ORIGINS = [
    'query1.finance.yahoo.com',
    'query2.finance.yahoo.com',
  ];

  const target = event.queryStringParameters?.url;

  // url 파라미터 없으면 400
  if (!target) {
    return { statusCode: 400, body: 'Missing url parameter' };
  }

  // 허용된 도메인만 통과 (보안)
  try {
    const host = new URL(target).hostname;
    if (!ALLOWED_ORIGINS.some(o => host.endsWith(o))) {
      return { statusCode: 403, body: 'Domain not allowed' };
    }
  } catch {
    return { statusCode: 400, body: 'Invalid url' };
  }

  try {
    const res = await fetch(target, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/json, text/plain, */*',
        'Accept-Language': 'en-US,en;q=0.9',
        'Referer': 'https://finance.yahoo.com/',
        'Origin': 'https://finance.yahoo.com',
      },
    });

    if (!res.ok) {
      return { statusCode: res.status, body: `Yahoo returned ${res.status}` };
    }

    const data = await res.text();

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=60', // 60초 CDN 캐시
      },
      body: data,
    };
  } catch (err) {
    return { statusCode: 502, body: `Fetch failed: ${err.message}` };
  }
};
