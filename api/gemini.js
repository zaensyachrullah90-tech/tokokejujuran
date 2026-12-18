export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body || {};
  const apiKey = process.env.GEMINI_API_KEY || body.overrideKey;

  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY belum dikonfigurasi di server' });
  }

  try {
    const {
      mode = 'text',
      prompt,
      imageBase64,
      mimeType = 'image/jpeg',
      responseModalities
    } = body;

    const textModel = process.env.GEMINI_TEXT_MODEL || 'gemini-2.5-flash';
    const imageModel = process.env.GEMINI_IMAGE_MODEL || 'imagen-4.0-generate-001';

    if (mode === 'image') {
      const r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${imageModel}:predict?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            instances: { prompt },
            parameters: { sampleCount: 1 }
          })
        }
      );
      const data = await r.json();
      return res.status(r.status).json(data);
    }

    const parts = [{ text: prompt || 'Analisa produk ini' }];
    if (imageBase64) {
      parts.push({ inlineData: { mimeType, data: imageBase64 } });
    }

    const payload = { contents: [{ parts }] };
    if (Array.isArray(responseModalities) && responseModalities.length > 0) {
      payload.generationConfig = { responseModalities };
    }

    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${textModel}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }
    );
    const data = await r.json();
    return res.status(r.status).json(data);
  } catch (err) {
    return res.status(500).json({ error: err?.message || 'Gagal memanggil Gemini API' });
  }
}
