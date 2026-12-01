declare const process: {
  env: Record<string, string | undefined>;
};

interface TailorRequestBody {
  company?: string;
  role?: string;
  jobDescription?: string;
  baseProfile?: unknown;
}

interface VercelReq {
  method?: string;
  body?: TailorRequestBody | string;
}

interface VercelRes {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (body?: string) => void;
  status?: (code: number) => VercelRes;
  json?: (data: unknown) => void;
}

function sendJson(res: VercelRes, statusCode: number, payload: unknown) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode).json(payload);
    return;
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

export default async function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed. Use POST.' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    sendJson(res, 503, {
      configured: false,
      error: 'GEMINI_API_KEY is not configured in server environment variables.',
    });
    return;
  }

  let body: TailorRequestBody = {};
  try {
    if (typeof req.body === 'string') {
      body = JSON.parse(req.body);
    } else if (req.body && typeof req.body === 'object') {
      body = req.body;
    }
  } catch {
    sendJson(res, 400, { error: 'Invalid JSON request body.' });
    return;
  }

  const company = (body.company || '').trim().slice(0, 120);
  const role = (body.role || '').trim().slice(0, 120);
  const jobDescription = (body.jobDescription || '').trim().slice(0, 10000);

  if (jobDescription.length < 20) {
    sendJson(res, 400, {
      error: 'Please paste a Job Description of at least 20 characters.',
    });
    return;
  }

  if (!body.baseProfile || typeof body.baseProfile !== 'object') {
    sendJson(res, 400, { error: 'Missing verified baseProfile data.' });
    return;
  }

  const systemPrompt = `You are a strict, truthful resume tailoring assistant for Rahul Lal.
CRITICAL RULES:
1. NEVER invent or fabricate any degree, company, internship, certificate, award, metric, percentage, user count, or skill that is NOT present in the provided verified baseProfile JSON.
2. You may ONLY:
   - Rewrite the 2-3 sentence professional summary to target "${role || 'Software Engineering role'}"${company ? ` at "${company}"` : ''} using Rahul's verified skills and projects.
   - Reorder Rahul's verified skills so the ones matching the Job Description appear first ("matchedSkills") and remaining verified skills appear in "otherSkills".
   - Identify important technical keywords in the Job Description that are NOT in Rahul's verified skills ("missingKeywords") so he knows what to review or add if he actually knows them.
   - Reorder and refine the bullet points of Rahul's existing verified projects ("tailoredProjects") using ONLY verified facts from baseProfile, emphasizing aspects most relevant to the Job Description.
3. Return strict JSON matching this exact schema:
{
  "tailoredSummary": "string",
  "matchedSkills": ["string"],
  "otherSkills": ["string"],
  "missingKeywords": ["string"],
  "atsMatchScore": 0,
  "tailoringNotes": ["string"],
  "tailoredProjects": [
    {
      "id": "string",
      "title": "string",
      "tagline": "string",
      "techStack": ["string"],
      "bullets": ["string"]
    }
  ]
}`;

  const userPrompt = `TARGET COMPANY: ${company || 'Not specified'}
TARGET ROLE: ${role || 'Software Development Engineer / Intern'}

JOB DESCRIPTION:
${jobDescription}

VERIFIED BASE PROFILE (STRICT SOURCE OF TRUTH):
${JSON.stringify(body.baseProfile)}`;

  try {
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json',
          },
        }),
      }
    );

    if (!geminiRes.ok) {
      const errText = await geminiRes.text().catch(() => '');
      sendJson(res, 502, {
        configured: true,
        error: `Gemini API returned ${geminiRes.status}. ${errText.slice(0, 200)}`,
      });
      return;
    }

    const geminiJson = (await geminiRes.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const rawText = geminiJson?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      sendJson(res, 502, {
        configured: true,
        error: 'Gemini returned an empty response.',
      });
      return;
    }

    const parsed = JSON.parse(rawText);
    sendJson(res, 200, { configured: true, result: parsed });
  } catch (err) {
    sendJson(res, 500, {
      configured: true,
      error: err instanceof Error ? err.message : 'Unexpected server error.',
    });
  }
}
