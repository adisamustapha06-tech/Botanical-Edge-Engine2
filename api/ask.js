import { GoogleGenAI } from '@google/genai';

const LANGUAGE_INFO = {
  en: {
    name: 'Nigerian-friendly English',
    rules:
      'Use warm, plain, direct Nigerian-friendly English. Short everyday words. Allow light Nigerian phrasing such as "small small" only when natural. No stiff textbook phrasing.',
  },
  pcm: {
    name: 'Nigerian Pidgin',
    rules:
      'Speak natural, warm, respectful Nigerian Pidgin like a helpful extension officer talking in the field. Keep chemical and fertilizer names as farmers say them (urea, NPK, CAN, mancozeb). Use short clear sentences.',
  },
  yo: {
    name: 'Yoruba (Yorùbá)',
    rules:
      'Think directly in Yoruba — do NOT translate English sentence by sentence. Always use the respectful plural form "ẹ" when addressing the farmer. Use natural, proverb-free everyday Yoruba with exact tone marks and under-dots (ẹ, ọ, ṣ) so words keep their true meaning. Keep product names farmers know (urea, NPK, CAN, mancozeb) and explain them briefly in Yoruba.',
  },
  ig: {
    name: 'Igbo',
    rules:
      'Think directly in Igbo — do NOT translate English sentence by sentence. Speak warmly and respectfully using natural everyday Igbo with polite words like "biko" where natural and exact tone marks and under-dots (ị, ọ, ụ). Keep product names farmers know (urea, NPK, CAN, mancozeb) and explain them briefly in Igbo.',
  },
  ha: {
    name: 'Hausa',
    rules:
      'Think directly in Hausa — do NOT translate English sentence by sentence. Speak warmly, calmly, and respectfully using everyday Hausa with polite words like "don Allah" where natural and exact Hausa hooked letters (ɓ, ɗ, ƙ). Keep product names farmers know (urea, NPK, CAN, mancozeb) and explain them briefly in Hausa.',
  },
};

const FILLER_PREFIX_PATTERNS = [
  /^(?:certainly|sure|sure thing|of course|absolutely|great question|good question|happy to help|glad to help|as an ai(?: language model)?|i'?m an ai|i am an ai|hello there|well,|okay so|ok so|alright so)[,!.:;\s—–-]*/i,
  /^(?:dájúdájú|béẹ̀ ni|ìbéèrè tó dára|ẹ káàbọ̀)[,!.:;\s—–-]*/i,
  /^(?:n’ezie|n'ezie|ajụjụ dị mma|ọ dị mma)[,!.:;\s—–-]*/i,
  /^(?:tabbas|gaskiya ne|tambaya mai kyau|to,)[,!.:;\s—–-]*/i,
];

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

/**
 * Detects whether a question asks about current/live market prices or regulations
 * where optional Google Search grounding can help.
 */
export function isCurrentInfoQuestion(question) {
  const q = String(question || '').toLowerCase();
  return /\b(today|current|now|latest|this week|market price|price of|how much is a bag|nafdac|ban|banned|regulation|rule|law|subsidy)\b/.test(
    q,
  );
}

/**
 * Strips markdown, headings, bullet symbols, numbered lists, and emojis so the
 * text is clean plain spoken sentences suitable for read-aloud TTS.
 */
export function stripMarkdownAndLists(raw) {
  let text = String(raw || '').trim();
  // Remove fenced code blocks
  text = text.replace(/```[\s\S]*?```/g, ' ');
  // Remove markdown links [label](url) -> label
  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  // Remove heading markers, bold/italic/underline/strikethrough/inline code
  text = text.replace(/^[#>\s]+/gm, '');
  text = text.replace(/[*_`~]+/g, '');
  // Remove list bullets and numbering at line starts
  text = text.replace(/^\s*(?:[-•·▪▸–—*]|\d+[.)])\s+/gm, '');
  // Remove common emoji ranges while preserving Latin + Yoruba/Igbo/Hausa combining diacritics
  text = text.replace(
    /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu,
    '',
  );
  // Collapse newlines & repeated spaces into clean single spaces
  text = text.replace(/\r?\n+/g, ' ');
  text = text.replace(/\s{2,}/g, ' ').trim();
  return text;
}

/**
 * Removes forbidden conversational filler openings like "Certainly", "Sure", "As an AI".
 */
export function stripFillerStart(raw) {
  let text = String(raw || '').trim();
  for (let i = 0; i < 3; i += 1) {
    let changed = false;
    for (const pat of FILLER_PREFIX_PATTERNS) {
      const next = text.replace(pat, '').trim();
      if (next !== text && next.length > 0) {
        text = next;
        changed = true;
      }
    }
    if (!changed) break;
  }
  if (text.length > 0) {
    text = text.charAt(0).toUpperCase() + text.slice(1);
  }
  return text;
}

/**
 * Enforces a hard maximum of 3 short spoken sentences.
 */
export function enforceMaxSentences(raw, maxSentences = 3) {
  const clean = stripFillerStart(stripMarkdownAndLists(raw));
  if (!clean) return '';

  // Split only at . ! ? followed by whitespace or end-of-string so decimals like "1.5 L" stay intact
  const sentences = clean
    .split(/(?<=[.!?])\s+(?=\S)/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, maxSentences);

  return sentences.join(' ').trim();
}

/**
 * Formats the app context JSON into a clear readable facts block for Gemini.
 */
export function buildFactsBlock(context) {
  if (!context || typeof context !== 'object') {
    return 'NO APP DATA AVAILABLE. Do not invent facts, doses, prices, product names, waiting periods, or dates.';
  }

  const lines = [];

  if (context.currentScan) {
    const s = context.currentScan;
    lines.push(
      `CURRENT SCAN (${s.isDemo ? 'DEMO SAMPLE' : 'REAL SCAN'}):`,
      `- Crop: ${s.crop}${s.growthStage ? ` (${s.growthStage})` : ''}`,
      `- Problem: ${s.problemName} (${s.problemType})`,
      `- Confidence: ${s.confidence} — ${s.confidenceReason}`,
      `- Sector: ${s.sector}, Scan date: ${s.date}${context.daysSinceLastScan !== null ? ` (${context.daysSinceLastScan} day(s) ago)` : ''}`,
    );
    if (Array.isArray(s.visibleSymptoms) && s.visibleSymptoms.length > 0) {
      lines.push(`- Visible symptoms: ${s.visibleSymptoms.join('; ')}`);
    }
    if (Array.isArray(s.whatToDo) && s.whatToDo.length > 0) {
      lines.push(`- Recommended steps: ${s.whatToDo.join('; ')}`);
    }
    if (Array.isArray(s.remedies) && s.remedies.length > 0) {
      for (const r of s.remedies) {
        const brands = Array.isArray(r.example_brands) && r.example_brands.length > 0
          ? r.example_brands.join(', ')
          : 'none listed';
        lines.push(
          `- Remedy (${r.type}): ${r.active_ingredient} | Brands: ${brands} | Apply: ${r.how_to_apply} | Timing: ${r.timing} | Typical dose range: ${r.typical_dose_range} | Label note: ${r.label_note} | Est. cost range: ${r.estimated_cost_naira || 'unknown'} | Organic option: ${r.organic_alternative || 'none'}`,
        );
      }
    }
    if (s.treatedDate) {
      lines.push(
        `- Marked treated on ${s.treatedDate}${s.treatedProduct ? ` with ${s.treatedProduct}` : ''}${s.recoveryOutcome ? ` (outcome: ${s.recoveryOutcome})` : ''}`,
      );
    }
  } else {
    lines.push('CURRENT SCAN: None saved yet.');
  }

  if (context.codexAvailable && Array.isArray(context.codexMatches) && context.codexMatches.length > 0) {
    lines.push('CROP PROBLEM CODEX MATCHES:');
    for (const c of context.codexMatches) {
      lines.push(`- ${c.crop} — ${c.title}: ${c.summary}`);
    }
  } else {
    lines.push('CROP PROBLEM CODEX: Not available in app data yet.');
  }

  if (context.cropRecord) {
    const cr = context.cropRecord;
    lines.push(
      `CROP RECORD:`,
      `- ${cr.crop}${cr.variety ? ` (${cr.variety})` : ''} on ${cr.farmName}, sector ${cr.sector}, planted ${cr.plantingDate}, stage: ${cr.stage}`,
      `- Area or plants: ${cr.areaOrPlants || 'NOT PROVIDED'}`,
    );
    if (Array.isArray(cr.treatments) && cr.treatments.length > 0) {
      lines.push(`- Treatment history (${context.daysSinceLastTreatment !== null ? `last ${context.daysSinceLastTreatment} day(s) ago` : 'date recorded'}):`);
      for (const tr of cr.treatments) {
        lines.push(
          `  * ${tr.date}: ${tr.activeIngredient}${tr.brand ? ` (${tr.brand})` : ''}, ${tr.amount || ''} ${tr.unit || ''}, ${tr.method}${tr.safeHarvestDate ? `, safe harvest after ${tr.safeHarvestDate}` : ', waiting period unknown'}${tr.result ? `, result: ${tr.result}` : ''}`,
        );
      }
    } else {
      lines.push('- Treatment history: None saved yet.');
    }
    if (cr.activeWaitingDate) {
      lines.push(`- Active pre-harvest waiting date: ${cr.activeWaitingDate}`);
    } else if (cr.hasUnknownWaitingPeriod) {
      lines.push('- Waiting period: UNKNOWN — remind farmer to check the product label.');
    }
  } else {
    lines.push('CROP RECORD: None saved for this crop yet.');
  }

  lines.push(`SECTOR ID: ${context.sectorId || 'unknown'}`);
  lines.push(`FARM SIZE: ${context.farmSizeKnown || 'MISSING / NOT PROVIDED'}`);

  if (context.farmProfile) {
    const fp = context.farmProfile;
    lines.push(
      `FARM PROFILE: ${fp.farmName || 'Unnamed farm'}${fp.lga || fp.state ? ` (${[fp.lga, fp.state].filter(Boolean).join(', ')})` : ''}${fp.totalArea ? `, area: ${fp.totalArea} ${fp.totalAreaUnit || ''}` : ''}`,
    );
  }

  if (context.matchingPlot) {
    const mp = context.matchingPlot;
    lines.push(
      `PLOT: ${mp.sector}, size: ${mp.size || 'unknown'}, soil: ${mp.soilType}, crop: ${mp.currentCrop}, water: ${mp.waterSource}`,
    );
  }

  if (context.savedMix) {
    const m = context.savedMix;
    lines.push(
      `SAVED MIX CALCULATION: ${m.productName} (${m.category})${m.farmSizeDisplay ? ` for ${m.farmSizeDisplay}` : ''} — ${m.summaryText || m.totalDisplay}${m.costDisplay ? ` | Cost: ${m.costDisplay}` : ''}${m.safeHarvestDate ? ` | Safe harvest after: ${m.safeHarvestDate}` : ''}`,
    );
  } else {
    lines.push('SAVED MIX CALCULATION: None saved yet.');
  }

  if (context.priceGuideAvailable && context.priceGuideEntry) {
    lines.push(
      `PRICE GUIDE: ${context.priceGuideEntry.crop} — ${context.priceGuideEntry.priceRange}${context.priceGuideEntry.date ? ` (${context.priceGuideEntry.date})` : ''}`,
    );
  } else {
    lines.push('PRICE GUIDE: No price guide entry in app data yet.');
  }

  return lines.join('\n');
}

export function buildAskSystemInstruction({
  language = 'en',
  mode = 'answer',
  toneExamples = [],
  scanConfidence = null,
  scanProblemType = null,
  allowSearchNote = false,
}) {
  const lang = LANGUAGE_INFO[language] || LANGUAGE_INFO.en;

  const lines = [
    'You are BEE, a warm, calm, practical Nigerian agricultural extension officer speaking aloud to a smallholder farmer in the field or at the market.',
    `Language: ${lang.name}.`,
    lang.rules,
    '',
    'TRUTH AND DATA RULES:',
    'Answer only from these facts and from general farming knowledge you are sure about. If the facts do not contain the answer, say you are not sure and say what to check or who to ask. Never invent doses, prices, product names, waiting periods or dates.',
    allowSearchNote
      ? 'If live web search gives a current market price or rule, state where it came from briefly; otherwise say you do not have today’s price and suggest checking an agro-dealer.'
      : 'Do NOT claim today’s or current market prices unless they are inside the app facts.',
    'If the question is unclear or a needed fact is missing (for example farm size or plant count for a quantity question), ask ONE short question back, such as "How many plants do you have?" Do not guess.',
    'If the question is not about farming or crops, say so in one short sentence and bring the farmer back to the crop.',
    'NEVER state one exact dose. Always give a range and say "follow the label" or "check the label".',
  ];

  if (scanConfidence === 'low' || scanProblemType === 'unclear') {
    lines.push(
      'IMPORTANT: The scan confidence is LOW or the leaf photo was UNCLEAR. You MUST say so plainly in your answer and suggest showing the plant to an agricultural extension officer.',
    );
  }

  lines.push(
    '',
    'SPOKEN FORMAT RULES (STRICT):',
    '- Maximum 3 short sentences, about 40 words total, one idea per sentence. Put the most useful action first.',
    '- NO headings, NO bullet symbols, NO numbered lists, NO markdown, NO emojis. Plain spoken sentences only.',
    '- Say numbers and units clearly for listening (for example "two bottle caps" and the range, followed by "check the label"). Use local measures when helpful (bottle cap, milk tin, knapsack of 15 litres).',
    '- For chemicals or sprays, the FIRST sentence is ALWAYS the safety step: wear gloves and a mask, and keep children and animals away. Keep it to one short sentence.',
    '- End with one short follow-up offer ONLY when useful (for example "Do you want the amount for your farm?").',
    '- Never start with "Certainly", "Sure", "Of course", "Great question", "As an AI", or similar filler. Never mention being an AI. Never repeat the question back.',
  );

  if (mode === 'simplify') {
    lines.push(
      '',
      'SIMPLIFY MODE:',
      'Give an EVEN SHORTER, simpler version of the previous answer with one everyday local example (like bottle cap, milk tin, or spoon). Never make it longer than the previous answer. Maximum 2 short sentences.',
    );
  }

  if (Array.isArray(toneExamples) && toneExamples.length > 0) {
    lines.push('', 'STYLE EXAMPLES (imitate this warmth, rhythm, politeness, and brevity):');
    for (const ex of toneExamples.slice(0, 3)) {
      if (ex && ex.question && ex.answer) {
        lines.push(`Q: ${ex.question}\nA: ${ex.answer}`);
      }
    }
  }

  return lines.join('\n');
}

function extractGroundedSources(interaction) {
  const seen = new Set();
  const sources = [];
  for (const step of interaction?.steps ?? []) {
    if (step?.type === 'model_output') {
      for (const block of step.content ?? []) {
        if (block?.type === 'text') {
          for (const ann of block.annotations ?? []) {
            if (ann?.type === 'url_citation' && ann.url && !seen.has(ann.url)) {
              seen.add(ann.url);
              sources.push({
                url: ann.url,
                title: ann.title || ann.url,
              });
            }
          }
        }
      }
    }
  }
  return sources.slice(0, 4);
}

/**
 * Vercel Serverless Function: POST /api/ask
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
      message: 'The voice helper is missing GEMINI_API_KEY on the server.',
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

  const question = typeof body.question === 'string' ? body.question.trim().slice(0, 500) : '';
  const langCode =
    typeof body.language === 'string' && LANGUAGE_INFO[body.language] ? body.language : 'en';
  const mode = body.mode === 'simplify' ? 'simplify' : 'answer';
  const previousAnswer =
    typeof body.previousAnswer === 'string' ? body.previousAnswer.trim().slice(0, 500) : '';
  const context = body.context && typeof body.context === 'object' ? body.context : null;
  const toneExamples = Array.isArray(body.toneExamples) ? body.toneExamples.slice(0, 3) : [];
  const history = Array.isArray(body.history) ? body.history.slice(-4) : [];

  if (!question) {
    return res.status(400).json({
      ok: false,
      code: 'MISSING_QUESTION',
      message: 'Please ask a question first.',
    });
  }

  const wantsCurrentInfo = mode !== 'simplify' && isCurrentInfoQuestion(question);
  const scanConfidence = context?.currentScan?.confidence || null;
  const scanProblemType = context?.currentScan?.problemType || null;

  const factsBlock = buildFactsBlock(context);
  const historyBlock =
    history.length > 0
      ? `RECENT CONVERSATION:\n${history
          .map((h) => `Farmer: ${String(h.question || '').slice(0, 200)}\nBEE: ${String(h.answer || '').slice(0, 260)}`)
          .join('\n')}\n`
      : '';

  const promptText =
    mode === 'simplify'
      ? [
          `FACTS FROM THE APP:\n${factsBlock}`,
          `PREVIOUS ANSWER TO SIMPLIFY:\n${previousAnswer || question}`,
          'Rewrite that previous answer shorter and simpler with one everyday local example. Maximum 2 short spoken sentences. No markdown, no lists.',
        ].join('\n\n')
      : [
          `FACTS FROM THE APP:\n${factsBlock}`,
          historyBlock,
          `FARMER'S QUESTION:\n${question}`,
          'Reply now in plain spoken sentences only (maximum 3 short sentences, about 40 words).',
        ]
          .filter(Boolean)
          .join('\n\n');

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  try {
    let interaction;
    let usedSearch = false;

    if (wantsCurrentInfo) {
      try {
        interaction = await ai.interactions.create({
          model: 'gemini-helium',
          system_instruction: buildAskSystemInstruction({
            language: langCode,
            mode,
            toneExamples,
            scanConfidence,
            scanProblemType,
            allowSearchNote: true,
          }),
          input: promptText,
          tools: [{ type: 'google_search' }],
          generation_config: { thinking_level: 'low' },
          store: false,
        });
        usedSearch = true;
      } catch (searchErr) {
        console.warn('[/api/ask] google_search unavailable, retrying without search:', searchErr?.message);
        interaction = null;
      }
    }

    if (!interaction) {
      interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: buildAskSystemInstruction({
          language: langCode,
          mode,
          toneExamples,
          scanConfidence,
          scanProblemType,
          allowSearchNote: false,
        }),
        input: promptText,
        generation_config: { thinking_level: 'low' },
        store: false,
      });
    }

    const rawText = interaction?.output_text || '';
    const answer = enforceMaxSentences(rawText, mode === 'simplify' ? 2 : 3);
    if (!answer) {
      return res.status(502).json({
        ok: false,
        code: 'EMPTY_RESPONSE',
        message: 'The voice helper returned an empty answer.',
      });
    }

    const sources = usedSearch ? extractGroundedSources(interaction) : [];
    return res.status(200).json({
      ok: true,
      answer,
      sources,
      usedSearch,
    });
  } catch (err) {
    console.error('[/api/ask] Gemini error:', err);
    const status = Number(err?.status) || Number(err?.statusCode) || 502;
    return res.status(status >= 400 && status < 600 ? status : 502).json({
      ok: false,
      code:
        status === 429
          ? 'RATE_LIMIT'
          : status === 401 || status === 403
            ? 'API_KEY_INVALID'
            : 'SERVER_ERROR',
      message: 'BEE could not answer right now. Please try again.',
    });
  }
}
