// backend/routes/scan.js
import express from 'express';
import { Anthropic } from '@anthropic-ai/sdk';
import { createClient } from '@supabase/supabase-js';

const router = express.Router();

// Initialize Anthropic & Supabase if credentials are present
const anthropic = process.env.ANTHROPIC_API_KEY 
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

const supabase = (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY)
  ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY)
  : null;

// POST /api/scan/ocr — Parses raw text or image using Claude Vision
router.post('/ocr', async (req, res) => {
  const { rawOcrText, base64Image } = req.body;

  if (!anthropic) {
    return res.json({
      drug_name: "Lisinopril",
      brand_name: "Prinivil",
      dosage: "10mg",
      dosage_form: "Tablet",
      active_ingredients: ["lisinopril"],
      manufacturer: "SafeMed Pharma Demo",
      rx_otc: "Rx",
      warnings_snippet: "Demo Mode active. Real Claude API credentials missing in .env."
    });
  }

  try {
    let ocrText = rawOcrText;
    
    // If image is sent, parse with vision model
    if (base64Image) {
      const visionResponse = await anthropic.messages.create({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 1000,
        messages: [{
          role: 'user',
          content: [
            {
              type: 'image',
              source: { type: 'base64', media_type: 'image/jpeg', data: base64Image }
            },
            {
              type: 'text',
              text: 'Extract ALL text from this pill bottle label. Return only the raw text, preserving line breaks.'
            }
          ]
        }]
      });
      ocrText = visionResponse.content[0].text;
    }

    const ocrParserPrompt = `
    You are a pharmaceutical OCR expert. The following is raw OCR text extracted from a pill bottle label.
    Extract and return ONLY a JSON object with these fields:
    {
      "drug_name": "...",           // Generic name preferred, brand name if only one found
      "brand_name": "...",          // Brand name if present
      "dosage": "...",              // e.g., "500mg", "10mg/5ml"
      "dosage_form": "...",         // tablet, capsule, liquid, etc.
      "active_ingredients": [],     // Array of active ingredient strings
      "manufacturer": "...",
      "rx_otc": "...",              // "Rx" or "OTC"
      "warnings_snippet": "..."     // First 100 chars of warnings section if present
    }

    Return ONLY valid JSON. No markdown, no explanation.

    RAW OCR TEXT:
    ${ocrText}
    `;

    const parserResponse = await anthropic.messages.create({
      model: 'claude-3-sonnet-20240229',
      max_tokens: 1000,
      system: 'You are a pharmaceutical parser AI. Always respond with valid JSON only.',
      messages: [{ role: 'user', content: ocrParserPrompt }]
    });

    const parsedJson = JSON.parse(parserResponse.content[0].text.trim());
    res.json(parsedJson);

  } catch (error) {
    console.error("OCR parse failed: ", error);
    res.status(500).json({ error: 'failed_ocr_parsing', message: error.message });
  }
});

// POST /api/scan/check-interaction — Cross reference two drugs using Claude API
router.post('/check-interaction', async (req, res) => {
  const { drug1, drug2 } = req.body;

  if (!anthropic) {
    return res.json({
      severity: "moderate",
      severity_score: 5,
      interaction_exists: true,
      mechanism: "Demo Mode active. Lisinopril may interact with Ibuprofen leading to decreased anti-hypertensive control and strain on renal performance.",
      clinical_effects: ["Decreased blood pressure control", "Stress on kidney functions"],
      onset: "delayed",
      documentation: "established",
      management: "Monitor blood pressure regularly. Avoid long term coadministration.",
      patient_advice: "Taking ibuprofen with lisinopril can reduce the effect of your blood pressure pill and stress your kidneys.",
      consult_doctor: true,
      avoid_combination: false,
      references: ["FDA Standard Warnings Database"]
    });
  }

  try {
    const interactionPrompt = `
    You are a clinical pharmacist AI assistant. Analyze the drug-drug interaction between these two medications:

    DRUG 1: ${drug1.drug_name} (${drug1.dosage}, ${drug1.dosage_form})
    Active ingredients: ${drug1.active_ingredients?.join(', ')}

    DRUG 2: ${drug2.drug_name} (${drug2.dosage}, ${drug2.dosage_form})
    Active ingredients: ${drug2.active_ingredients?.join(', ')}

    Return ONLY a JSON object with this exact structure:
    {
      "severity": "safe|mild|moderate|severe|contraindicated",
      "severity_score": 0-10,
      "interaction_exists": true|false,
      "mechanism": "...",           // Pharmacokinetic/pharmacodynamic mechanism
      "clinical_effects": [],       // Array of possible adverse effects
      "onset": "rapid|delayed|unknown",
      "documentation": "established|probable|suspected|unknown",
      "management": "...",          // Clinical recommendation in plain language
      "patient_advice": "...",      // What to tell the patient (simple language)
      "consult_doctor": true|false,
      "avoid_combination": true|false,
      "references": []              // Sources: FDA, clinical guidelines, etc.
    }

    Base your response on FDA drug interaction databases, clinical pharmacology, and evidence-based medicine.
    Return ONLY valid JSON.
    `;

    const interactionResponse = await anthropic.messages.create({
      model: 'claude-3-sonnet-20240229',
      max_tokens: 1000,
      system: 'You are a clinical pharmacist AI. Always respond with valid JSON only.',
      messages: [{ role: 'user', content: interactionPrompt }]
    });

    const parsedJson = JSON.parse(interactionResponse.content[0].text.trim());
    res.json(parsedJson);

  } catch (error) {
    console.error("Interaction check failed: ", error);
    res.status(500).json({ error: 'failed_interaction_check', message: error.message });
  }
});

export default router;
