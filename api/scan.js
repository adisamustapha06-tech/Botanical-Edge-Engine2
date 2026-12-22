import { GoogleGenAI } from '@google/genai';

const LANGUAGE_NAMES = {
  en: 'English',
  yo: 'Yoruba (Yorùbá)',
  ig: 'Igbo',
  ha: 'Hausa',
};

const VALID_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const VALID_PROBLEM_TYPES = new Set([
  'nutrient deficiency',
  'disease',
  'pest',
  'water stress',
  'healthy',
  'unclear',
]);
const VALID_CONFIDENCE = new Set(['low', 'medium', 'high']);

function stripCodeFences(text) {
  return String(text || '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

function normalizeStringArray(val, maxItems = 8) {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => (typeof item === 'string' ? item.trim() : ''))
    .filter(Boolean)
    .slice(0, maxItems);
}

function parseJsonBody(req) {
  if (!req.body) return null;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }
  if (typeof req.body === 'object') return req.body;
  return null;
}

const VALID_REMEDY_TYPES = new Set([
  'fertilizer',
  'fungicide',
  'insecticide',
  'organic',
  'cultural practice',
]);
const VALID_APPLY_METHODS = new Set([
  'broadcast',
  'side-dress',
  'ring',
  'foliar',
  'spray',
  'other',
]);

function normalizeRemedy(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const activeIngredient = String(raw.active_ingredient || '').trim().slice(0, 120);
  if (!activeIngredient) return null;

  const rawType = String(raw.type || '').trim().toLowerCase();
  const type = VALID_REMEDY_TYPES.has(rawType) ? rawType : 'cultural practice';

  const rawApply = String(raw.how_to_apply || '').trim().toLowerCase();
  const howToApply = VALID_APPLY_METHODS.has(rawApply) ? rawApply : 'other';

  const exampleBrands = normalizeStringArray(raw.example_brands, 3);
  const typicalDoseRange = String(raw.typical_dose_range || '').trim().slice(0, 160);
  const labelNote = String(raw.label_note || '').trim().slice(0, 220);

  return {
    type,
    active_ingredient: activeIngredient,
    example_brands: exampleBrands,
    how_to_apply: howToApply,
    timing: String(raw.timing || '').trim().slice(0, 180),
    typical_dose_range: typicalDoseRange,
    label_note: labelNote || 'Follow the product label for the exact amount.',
    estimated_cost_naira: String(raw.estimated_cost_naira || '').trim().slice(0, 100),
    organic_alternative: String(raw.organic_alternative || '').trim().slice(0, 220),
    nafdac_uncertain: Boolean(raw.nafdac_uncertain),
  };
}

function normalizeRemedies(val, problemType) {
  if (problemType === 'healthy' || problemType === 'unclear') return [];
  if (!Array.isArray(val)) return [];
  return val.map(normalizeRemedy).filter(Boolean).slice(0, 5);
}

/**
 * Vercel Serverless Function: POST /api/scan
 * Reads GEMINI_API_KEY from environment variables on the server only.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      ok: false,
      code: 'METHOD_NOT_ALLOWED',
      message: 'Only POST requests are allowed.',
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      ok: false,
      code: 'MISSING_API_KEY',
      message: 'The scan service is missing GEMINI_API_KEY on the server.',
    });
  }

  const body = parseJsonBody(req);
  if (!body) {
    return res.status(400).json({
      ok: false,
      code: 'BAD_REQUEST',
      message: 'Invalid JSON request body.',
    });
  }

  const rawImage = typeof body.image === 'string' ? body.image.trim() : '';
  const mimeType =
    typeof body.mimeType === 'string' && VALID_MIME_TYPES.has(body.mimeType)
      ? body.mimeType
      : 'image/jpeg';
  const crop = typeof body.crop === 'string' ? body.crop.trim().slice(0, 40) : 'auto';
  const sector = typeof body.sector === 'string' ? body.sector.trim().slice(0, 40) : 'SEC-A1';
  const langCode = typeof body.language === 'string' && LANGUAGE_NAMES[body.language]
    ? body.language
    : 'en';
  const languageName = LANGUAGE_NAMES[langCode];

  if (!rawImage) {
    return res.status(400).json({
      ok: false,
      code: 'MISSING_IMAGE',
      message: 'No photo was provided.',
    });
  }

  // Strip optional data URL prefix
  const base64Data = rawImage.includes(',') ? rawImage.split(',')[1] : rawImage;
  const approxBytes = Math.ceil((base64Data.length * 3) / 4);
  if (approxBytes > 1_250_000) {
    return res.status(413).json({
      ok: false,
      code: 'IMAGE_TOO_LARGE',
      message: 'Photo is too large. Please keep it under 1 MB.',
    });
  }

  const cropHint =
    crop && crop.toLowerCase() !== 'auto'
      ? `The farmer selected crop: ${crop}.`
      : 'The farmer selected Auto (identify the crop from the photo).';

  const systemInstruction = [
    'You are BEE (Botanical Edge Engine), a practical crop-health assistant for smallholder farmers in Nigeria.',
    `Reply strictly in ${languageName} with JSON only. No markdown fences or extra prose.`,
    'Keep familiar active ingredient and fertilizer names as Nigerian farmers know them (e.g., urea, NPK, CAN, mancozeb) and explain them simply in the chosen language.',
    'Safety, Nigeria market & honesty rules:',
    '- If the image is blurry, too dark, far away, or not a plant/leaf, set problem_type to "unclear", set problem_name to a short unclear label, return remedies: [], and ask for a clearer photo in what_to_do.',
    '- If the leaf looks healthy with no clear signs of disease, pests, deficiency, or water stress, set problem_type to "healthy" and return remedies: [].',
    '- If confidence is "low", provide 2 or 3 possible causes in other_possible_causes.',
    '- Never invent a certain diagnosis when unsure.',
    '- Recommend only products and active ingredients commonly available and legal in Nigeria.',
    '- Give example_brands (1 to 3 common Nigerian agro-dealer products) strictly as examples, never as the only choice.',
    '- For nutrient deficiencies, use fertilizers common in Nigeria: urea, CAN, NPK 15-15-15 or 20-10-10, SSP, MOP, Epsom salt, lime, or zinc sulphate.',
    '- For diseases and pests, use active ingredients such as mancozeb, copper fungicides, lambda-cyhalothrin, cypermethrin, or imidacloprid.',
    '- NEVER state one exact dose. ALWAYS give typical_dose_range as a range with the unit (for example "20–30 g per 15 L knapsack" or "1–2 bags per hectare") and set label_note to remind the farmer to follow the product label.',
    '- NEVER state or invent a pre-harvest waiting period (do NOT mention any number of days or weeks before harvest). Always tell the farmer to follow the product label.',
    '- Set nafdac_uncertain to true when you are unsure of the NAFDAC registration status of any example brand or ingredient, and include "Confirm NAFDAC registration before buying" in label_note.',
    '- Provide estimated_cost_naira as a realistic range in Naira (e.g. "₦2,500 – ₦5,000").',
    '- Keep sentences short, plain, and easy for a farmer to read aloud.',
  ].join('\n');

  const promptText = [
    cropHint,
    `Sector ID: ${sector || 'SEC-A1'}.`,
    `Language: ${languageName}.`,
    'Inspect the plant image carefully and return JSON with these exact keys:',
    'crop_identified, growth_stage, problem_name, problem_type (one of: "nutrient deficiency", "disease", "pest", "water stress", "healthy", "unclear"), confidence (one of: "low", "medium", "high"), confidence_reason, other_possible_causes (array of 0-3 strings), visible_symptoms (array of strings), likely_cause, what_to_do (ordered array of strings), general_advice, remedies (array of objects with type, active_ingredient, example_brands, how_to_apply, timing, typical_dose_range, label_note, estimated_cost_naira, organic_alternative, nafdac_uncertain), warning.',
  ].join('\n');

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: systemInstruction,
      input: [
        {
          type: 'image',
          mime_type: mimeType,
          data: base64Data,
        },
        {
          type: 'text',
          text: promptText,
        },
      ],
      generation_config: {
        thinking_level: 'low',
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            crop_identified: { type: 'string' },
            growth_stage: { type: 'string' },
            problem_name: { type: 'string' },
            problem_type: {
              type: 'string',
              enum: [
                'nutrient deficiency',
                'disease',
                'pest',
                'water stress',
                'healthy',
                'unclear',
              ],
            },
            confidence: {
              type: 'string',
              enum: ['low', 'medium', 'high'],
            },
            confidence_reason: { type: 'string' },
            other_possible_causes: {
              type: 'array',
              items: { type: 'string' },
            },
            visible_symptoms: {
              type: 'array',
              items: { type: 'string' },
            },
            likely_cause: { type: 'string' },
            what_to_do: {
              type: 'array',
              items: { type: 'string' },
            },
            general_advice: { type: 'string' },
            remedies: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  type: {
                    type: 'string',
                    enum: [
                      'fertilizer',
                      'fungicide',
                      'insecticide',
                      'organic',
                      'cultural practice',
                    ],
                  },
                  active_ingredient: { type: 'string' },
                  example_brands: {
                    type: 'array',
                    items: { type: 'string' },
                  },
                  how_to_apply: {
                    type: 'string',
                    enum: [
                      'broadcast',
                      'side-dress',
                      'ring',
                      'foliar',
                      'spray',
                      'other',
                    ],
                  },
                  timing: { type: 'string' },
                  typical_dose_range: { type: 'string' },
                  label_note: { type: 'string' },
                  estimated_cost_naira: { type: 'string' },
                  organic_alternative: { type: 'string' },
                  nafdac_uncertain: { type: 'boolean' },
                },
                required: [
                  'type',
                  'active_ingredient',
                  'example_brands',
                  'how_to_apply',
                  'timing',
                  'typical_dose_range',
                  'label_note',
                  'estimated_cost_naira',
                  'organic_alternative',
                  'nafdac_uncertain',
                ],
              },
            },
            warning: { type: 'string' },
          },
          required: [
            'crop_identified',
            'growth_stage',
            'problem_name',
            'problem_type',
            'confidence',
            'confidence_reason',
            'other_possible_causes',
            'visible_symptoms',
            'likely_cause',
            'what_to_do',
            'general_advice',
            'remedies',
            'warning',
          ],
        },
      },
      store: false,
    });

    const rawText = stripCodeFences(interaction?.output_text);
    if (!rawText) {
      return res.status(502).json({
        ok: false,
        code: 'EMPTY_RESPONSE',
        message: 'The scan service returned an empty answer.',
      });
    }

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return res.status(502).json({
        ok: false,
        code: 'BAD_JSON',
        message: 'Could not read the answer from the scan service.',
      });
    }

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return res.status(502).json({
        ok: false,
        code: 'BAD_JSON',
        message: 'Unexpected response format from the scan service.',
      });
    }

    const problemType = VALID_PROBLEM_TYPES.has(parsed.problem_type)
      ? parsed.problem_type
      : 'unclear';
    const confidence = VALID_CONFIDENCE.has(parsed.confidence)
      ? parsed.confidence
      : 'low';

    const visibleSymptoms = normalizeStringArray(parsed.visible_symptoms, 8);
    const whatToDo = normalizeStringArray(parsed.what_to_do, 8);
    const remedies = normalizeRemedies(parsed.remedies, problemType);

    const hasMissingDetails =
      !parsed.problem_name ||
      !parsed.confidence_reason ||
      (problemType !== 'unclear' && whatToDo.length === 0) ||
      (problemType !== 'healthy' && problemType !== 'unclear' && remedies.length === 0);

    const result = {
      crop_identified: String(parsed.crop_identified || crop || 'Unknown').slice(0, 80),
      growth_stage: String(parsed.growth_stage || '').slice(0, 80),
      problem_name: String(parsed.problem_name || '').slice(0, 120),
      problem_type: problemType,
      confidence,
      confidence_reason: String(parsed.confidence_reason || '').slice(0, 260),
      other_possible_causes: normalizeStringArray(parsed.other_possible_causes, 3),
      visible_symptoms: visibleSymptoms,
      likely_cause: String(parsed.likely_cause || '').slice(0, 320),
      what_to_do: whatToDo,
      general_advice: String(parsed.general_advice || '').slice(0, 320),
      remedies,
      warning: String(parsed.warning || '').slice(0, 260),
      hasMissingDetails,
    };

    return res.status(200).json({ ok: true, result });
  } catch (err) {
    console.error('[/api/scan] Gemini error:', err);
    const status = Number(err?.status) || Number(err?.statusCode) || 502;
    return res.status(status >= 400 && status < 600 ? status : 502).json({
      ok: false,
      code: status === 429 ? 'RATE_LIMIT' : status === 401 || status === 403 ? 'API_KEY_INVALID' : 'SERVER_ERROR',
      message: 'The scan service could not analyse this photo right now.',
    });
  }
}
