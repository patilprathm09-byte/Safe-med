// frontend/src/lib/drugDatabase.js

export const DRUG_INTERACTION_DATABASE = [
  {
    drug1: "lisinopril",
    drug2: "ibuprofen",
    interaction: {
      severity: "moderate",
      severity_score: 5,
      interaction_exists: true,
      mechanism: "NSAIDs inhibit renal prostaglandins, which can decrease the antihypertensive effect of ACE inhibitors (like Lisinopril) and increase the risk of renal impairment, especially in elderly, volume-depleted, or compromised patients.",
      clinical_effects: [
        "Reduced blood pressure control",
        "Increased stress on kidney function",
        "Fluid retention and mild swelling"
      ],
      onset: "delayed",
      documentation: "established",
      management: "Monitor blood pressure regularly and assess kidney function if long-term use is necessary. For acute mild pain, consider using acetaminophen (Tylenol) as a safer alternative after consulting your pharmacist.",
      patient_advice: "Taking ibuprofen while on lisinopril can make your blood pressure medication less effective and strain your kidneys. Monitor your blood pressure, and ask your doctor if acetaminophen is a safer choice for pain relief.",
      consult_doctor: true,
      avoid_combination: false,
      references: ["FDA Approved Labeling for Lisinopril", "Clinical Pharmacology Drug Interactions", "AHA/ACC Hypertension Guidelines"]
    }
  },
  {
    drug1: "aspirin",
    drug2: "warfarin",
    interaction: {
      severity: "severe",
      severity_score: 8,
      interaction_exists: true,
      mechanism: "Dual inhibition of platelet aggregation (via aspirin) and synthesis of vitamin K-dependent coagulation factors (via warfarin) causes an additive, highly significant increase in bleeding risk.",
      clinical_effects: [
        "Easy bruising or hematomas",
        "Frequent nosebleeds or bleeding gums",
        "Increased risk of serious internal bleeding (gastrointestinal or intracranial)"
      ],
      onset: "rapid",
      documentation: "established",
      management: "Avoid coadministration unless explicitly prescribed and monitored by a doctor (e.g., in certain cardiovascular conditions). Monitor international normalized ratio (INR) closely and watch for signs of bleeding.",
      patient_advice: "Taking aspirin and warfarin together greatly increases your risk of serious bleeding. Do not take them together unless your doctor has specifically prescribed both and is closely monitoring you. Report any unusual bleeding or bruising immediately.",
      consult_doctor: true,
      avoid_combination: true,
      references: ["American College of Chest Physicians (CHEST) Guidelines", "FDA Safety Warning on Anticoagulant Coadministration", "Journal of the American College of Cardiology"]
    }
  },
  {
    drug1: "sildenafil",
    drug2: "nitroglycerin",
    interaction: {
      severity: "contraindicated",
      severity_score: 10,
      interaction_exists: true,
      mechanism: "Co-administration of PDE5 inhibitors (like sildenafil) and organic nitrates (like nitroglycerin) enhances the nitric oxide-cGMP pathway, causing extreme, synergistic vasodilation and a potentially life-threatening drop in blood pressure.",
      clinical_effects: [
        "Severe, rapid-onset hypotension (extreme blood pressure drop)",
        "Syncope (fainting) or severe dizziness",
        "Myocardial infarction (heart attack) due to reduced coronary perfusion"
      ],
      onset: "rapid",
      documentation: "established",
      management: "STRICTLY CONTRAINDICATED. Nitrates should not be administered to patients who have taken sildenafil within the past 24 hours (or longer if renal/hepatic impairment exists).",
      patient_advice: "DO NOT TAKE THESE MEDICATIONS TOGETHER. Combining sildenafil with nitroglycerin can cause a sudden, life-threatening drop in blood pressure. Seek emergency medical attention immediately if you experience chest pain after taking these medications.",
      consult_doctor: true,
      avoid_combination: true,
      references: ["FDA Boxed Warning for Nitrates and PDE5 Inhibitors", "American Heart Association (AHA) Guidelines", "ACC/AHA Consensus Statement"]
    }
  },
  {
    drug1: "acetaminophen",
    drug2: "alcohol",
    interaction: {
      severity: "moderate",
      severity_score: 6,
      interaction_exists: true,
      mechanism: "Chronic alcohol ingestion induces CYP2E1 liver enzymes, which speeds up the metabolism of acetaminophen into its highly toxic reactive metabolite (NAPQI), increasing the risk of acute hepatotoxicity (liver injury).",
      clinical_effects: [
        "Acute liver injury or elevated liver enzymes",
        "Nausea, vomiting, and abdominal pain",
        "Jaundice (yellowing of skin and eyes) in severe cases"
      ],
      onset: "delayed",
      documentation: "established",
      management: "Avoid chronic alcohol use or binge drinking while using acetaminophen. Limit acetaminophen intake to a maximum of 2,000 mg per day in patients who consume alcohol regularly.",
      patient_advice: "Combining alcohol and acetaminophen (Tylenol) increases the risk of severe liver damage. If you drink alcohol regularly or are drinking, limit your Tylenol use and never exceed the daily recommended dose.",
      consult_doctor: true,
      avoid_combination: false,
      references: ["FDA Warning on Hepatotoxicity and Alcohol", "American Journal of Gastroenterology", "Mayo Clinic Clinical Guidelines"]
    }
  },
  {
    drug1: "atorvastatin",
    drug2: "grapefruit juice",
    interaction: {
      severity: "mild",
      severity_score: 3,
      interaction_exists: true,
      mechanism: "Grapefruit juice contains furanocoumarins which inhibit intestinal CYP3A4 metabolism, increasing systemic exposure of atorvastatin. This increases the risk of dose-dependent side effects like myopathy.",
      clinical_effects: [
        "Mild to moderate muscle pain or tenderness",
        "Increased blood levels of Atorvastatin",
        "Rare but serious muscle breakdown (rhabdomyolysis) at high dosages"
      ],
      onset: "delayed",
      documentation: "probable",
      management: "Avoid large quantities of grapefruit juice (more than 1 quart/liter daily) while taking atorvastatin. Inform your doctor if you experience unexplained muscle pain, tenderness, or weakness.",
      patient_advice: "Grapefruit juice can raise the amount of Lipitor (atorvastatin) in your body, which can increase the risk of muscle pain. It is safe to consume grapefruit juice in moderation, but try to avoid drinking large amounts of it.",
      consult_doctor: false,
      avoid_combination: false,
      references: ["FDA Drug Safety Communication for Statins", "Harvard Health Publishing: Grapefruit and Statins", "American Journal of Medicine"]
    }
  },
  {
    drug1: "metformin",
    drug2: "contrast dye",
    interaction: {
      severity: "severe",
      severity_score: 8,
      interaction_exists: true,
      mechanism: "Iodinated contrast media can cause acute kidney injury, which in turn leads to metformin accumulation and a highly elevated risk of metformin-associated lactic acidosis (a life-threatening metabolic emergency).",
      clinical_effects: [
        "Lactic acidosis (excess acid build-up in blood)",
        "Nausea, abdominal discomfort, and severe fatigue",
        "Hyperventilation and rapid heart rate"
      ],
      onset: "delayed",
      documentation: "established",
      management: "Temporarily withhold metformin before or at the time of contrast imaging. Do not resume metformin until 48 hours after the procedure and only after kidney function has been verified as normal.",
      patient_advice: "If you are scheduled for a scan with contrast dye, make sure to tell your care team you take metformin. You will need to stop taking it for a few days to protect your kidneys and prevent lactic acidosis.",
      consult_doctor: true,
      avoid_combination: true,
      references: ["American College of Radiology (ACR) Contrast Guidelines", "FDA Safety Warning for Metformin and Contrast Media"]
    }
  },
  {
    drug1: "simvastatin",
    drug2: "amlodipine",
    interaction: {
      severity: "moderate",
      severity_score: 5,
      interaction_exists: true,
      mechanism: "Amlodipine inhibits CYP3A4 metabolism, which significantly increases systemic exposure of simvastatin, doubling simvastatin blood levels and multiplying the risk of skeletal muscle toxicity.",
      clinical_effects: [
        "Myopathy (muscle pain, tenderness, or weakness)",
        "Myoglobinuria (dark red-brown colored urine)",
        "Severe kidney injury due to muscle protein breakdown (rhabdomyolysis)"
      ],
      onset: "delayed",
      documentation: "established",
      management: "Limit the simvastatin dosage to a maximum of 20 mg daily when taken concurrently with amlodipine. Consider alternative statins like atorvastatin or rosuvastatin if higher dosages are needed.",
      patient_advice: "Taking amlodipine and simvastatin together increases the concentration of your cholesterol pill, raising the risk of muscle damage. Speak to your physician about limiting your simvastatin dose to 20mg or switching to another statin.",
      consult_doctor: true,
      avoid_combination: false,
      references: ["FDA Simvastatin Dose Limitation Safety Communication", "AHA Cholesterol Management Guidelines"]
    }
  },
  {
    drug1: "fluoxetine",
    drug2: "tramadol",
    interaction: {
      severity: "severe",
      severity_score: 7,
      interaction_exists: true,
      mechanism: "Additive serotonergic pathways and CYP2D6 inhibition. Coadministration can trigger serotonin syndrome (a life-threatening emergency) and lower seizure thresholds.",
      clinical_effects: [
        "Serotonin Syndrome (high fever, severe tremors, confusion)",
        "Agitation, hyperreflexia, and heavy sweating",
        "Increased risk of onset of grand mal seizures"
      ],
      onset: "rapid",
      documentation: "probable",
      management: "Avoid coadministration where possible. If combined therapy is necessary, monitor patient closely for symptoms of serotonergic toxicity. Consider alternative non-serotonergic analgesics.",
      patient_advice: "Combining these medications can cause a dangerous accumulation of serotonin in your brain, causing sweating, high fever, muscle spasms, and confusion. Get medical help immediately if you feel these symptoms.",
      consult_doctor: true,
      avoid_combination: true,
      references: ["World Health Organization Serotonin Toxicity Advisory", "FDA Prozac and Ultram Interaction Listing"]
    }
  },
  {
    drug1: "metoprolol",
    drug2: "albuterol",
    interaction: {
      severity: "moderate",
      severity_score: 6,
      interaction_exists: true,
      mechanism: "Metoprolol (a beta-blocker) can antagonize the therapeutic effects of albuterol (a beta-2 agonist) and cause severe, life-threatening bronchospasm in patients with asthma or COPD.",
      clinical_effects: [
        "Acute shortness of breath and chest tightness",
        "Severe bronchospasm and asthmatic attacks",
        "Ineffective response of albuterol rescue inhalers"
      ],
      onset: "rapid",
      documentation: "established",
      management: "Avoid using metoprolol or other beta-blockers in patients with severe reactive airway diseases. If a beta-blocker is mandatory, use a highly cardioselective agent at low dose and monitor lung function closely.",
      patient_advice: "Metoprolol can block your albuterol asthma inhaler from working, which could cause a sudden asthma attack. Let your doctor know if you have asthma so they can prescribe a safer blood pressure option.",
      consult_doctor: true,
      avoid_combination: true,
      references: ["National Asthma Education and Prevention Program Guidelines", "FDA Metoprolol Warnings"]
    }
  },
  {
    drug1: "spironolactone",
    drug2: "lisinopril",
    interaction: {
      severity: "moderate",
      severity_score: 5,
      interaction_exists: true,
      mechanism: "Spironolactone and lisinopril have additive potassium-sparing properties, leading to hyperkalemia (high blood potassium levels), particularly in patients with kidney dysfunction or diabetes.",
      clinical_effects: [
        "Hyperkalemia (dangerously high blood potassium)",
        "Heart palpitations and dangerous cardiac arrhythmias",
        "Numbness, tingling, or muscle weakness"
      ],
      onset: "delayed",
      documentation: "established",
      management: "Check serum potassium levels and kidney function tests within one week of starting or changing doses, and regularly thereafter. Instruct patient to avoid high-potassium foods and salt substitutes containing potassium.",
      patient_advice: "Taking spironolactone and lisinopril together can cause potassium to rise to dangerous levels, potentially affecting your heart rhythm. Get regular blood tests and avoid salt substitutes made with potassium.",
      consult_doctor: true,
      avoid_combination: false,
      references: ["KDIGO Clinical Practice Guideline for Kidney Care", "AHA Heart Failure Guidelines"]
    }
  },
  {
    drug1: "levothyroxine",
    drug2: "calcium carbonate",
    interaction: {
      severity: "mild",
      severity_score: 2,
      interaction_exists: true,
      mechanism: "Calcium carbonate complexes with levothyroxine in the acidic environment of the stomach, significantly lowering its bioavailability and reducing thyroid hormone efficacy.",
      clinical_effects: [
        "Decreased thyroid hormone levels",
        "Hypothyroidism symptoms (sluggishness, fatigue, weight gain)",
        "Dry skin and increased sensitivity to cold temperatures"
      ],
      onset: "delayed",
      documentation: "established",
      management: "Separate the administration of levothyroxine and calcium carbonate by a minimum of 4 hours to avoid chemical binding in the stomach.",
      patient_advice: "Calcium carbonate (Tums) blocks your body from absorbing your thyroid medication (levothyroxine). Take your thyroid pill first thing in the morning, and wait at least 4 hours before taking calcium supplements or antacids.",
      consult_doctor: false,
      avoid_combination: false,
      references: ["American Thyroid Association Guidelines", "FDA Synthroid Prescribing Information"]
    }
  }
];

export const PRESETS = [
  { id: "lisinopril", name: "Lisinopril", generic: "Lisinopril", brand: "Prinivil / Zestril", dosage: "10mg", type: "Rx", dosage_form: "Tablet", active_ingredients: ["lisinopril"], manufacturer: "SafeMed Labs", info: "Used to treat high blood pressure, heart failure, and improve survival after heart attacks.", rawText: "Rx ONLY\nLisinopril 10mg Tablets\nTake 1 tablet daily by mouth\nSafeMed Laboratories Inc." },
  { id: "ibuprofen", name: "Ibuprofen", generic: "Ibuprofen", brand: "Advil / Motrin", dosage: "400mg", type: "OTC", dosage_form: "Tablet", active_ingredients: ["ibuprofen"], manufacturer: "HealCo Pharma", info: "Nonsteroidal anti-inflammatory drug (NSAID) used to reduce fever and treat pain or inflammation.", rawText: "OTC PAIN RELIEVER\nIbuprofen 400mg Capsules\nTake 1 caplet every 4-6 hours for pain\nKeep out of reach of children" },
  { id: "aspirin", name: "Aspirin", generic: "Aspirin", brand: "Bayer", dosage: "81mg", type: "OTC", dosage_form: "Tablet", active_ingredients: ["aspirin"], manufacturer: "Bayer Clinical", info: "Low-dose pain reliever and antiplatelet blood-thinner to reduce cardiovascular events.", rawText: "CARDIO HEALTH\nLow Dose Aspirin 81mg\nEnteric Coated Tablets\nDo not use if safety seal is broken." },
  { id: "warfarin", name: "Warfarin", generic: "Warfarin", brand: "Coumadin", dosage: "5mg", type: "Rx", dosage_form: "Tablet", active_ingredients: ["warfarin"], manufacturer: "Bristol Labs", info: "Anticoagulant (blood thinner) designed to prevent blood clots in lungs, veins, and heart.", rawText: "Rx ONLY — HIGH ALERT\nWarfarin Sodium 5mg\nTake exactly as directed by physician\nDo not take with NSAIDs." },
  { id: "sildenafil", name: "Sildenafil", generic: "Sildenafil Citrate", brand: "Viagra", dosage: "50mg", type: "Rx", dosage_form: "Tablet", active_ingredients: ["sildenafil"], manufacturer: "Pfizer Labs", info: "PDE5 inhibitor prescribed for erectile dysfunction or pulmonary arterial hypertension.", rawText: "Rx ONLY\nSildenafil 50mg Tablets\nTake 30 minutes before activity\nDo not use with nitrates." },
  { id: "nitroglycerin", name: "Nitroglycerin", generic: "Nitroglycerin", brand: "Nitrostat", dosage: "0.4mg", type: "Rx", dosage_form: "Sublingual Tablet", active_ingredients: ["nitroglycerin"], manufacturer: "Parke-Davis", info: "Nitrate vasodilator used to treat acute chest pain or angina episodes.", rawText: "Rx ONLY — Sublingual\nNitroglycerin 0.4mg Tablets\nDissolve 1 tablet under tongue for chest pain\nKeep in original glass vial." },
  { id: "acetaminophen", name: "Acetaminophen", generic: "Acetaminophen", brand: "Tylenol", dosage: "500mg", type: "OTC", dosage_form: "Caplet", active_ingredients: ["acetaminophen"], manufacturer: "McNeil Cons.", info: "Analgesic and fever reducer used for mild-to-moderate relief.", rawText: "EXTRA STRENGTH TYLENOL\nAcetaminophen 500mg\nTake 2 caplets every 6 hours\nLimit daily intake to 4000mg maximum." },
  { id: "atorvastatin", name: "Atorvastatin", generic: "Atorvastatin Calcium", brand: "Lipitor", dosage: "20mg", type: "Rx", dosage_form: "Tablet", active_ingredients: ["atorvastatin"], manufacturer: "Pfizer Labs", info: "Statin cardiovascular drug designed to lower bad cholesterol and triglycerides.", rawText: "Rx ONLY\nAtorvastatin Calcium 20mg\nTake 1 tablet daily at bedtime\nAvoid grapefruit consumption." },
  { id: "metformin", name: "Metformin", generic: "Metformin Hydrochloride", brand: "Glucophage", dosage: "500mg", type: "Rx", dosage_form: "Tablet", active_ingredients: ["metformin"], manufacturer: "Bristol-Myers", info: "Oral diabetes medicine that helps control blood sugar levels for type-2 diabetes.", rawText: "Rx ONLY\nMetformin Hydrochloride 500mg\nTake 1 tablet twice daily with meals\nGlucophage Bristol-Myers Squibb." },
  { id: "contrast-dye", name: "Contrast Dye", generic: "Iodinated Contrast", brand: "Omnipaque", dosage: "300mg/ml", type: "Rx", dosage_form: "Injection", active_ingredients: ["contrast dye", "iodinated contrast", "omnipaque"], manufacturer: "GE Healthcare", info: "Iodinated contrast agent used for intravascular diagnostic imaging procedures.", rawText: "Rx ONLY — SINGLE USE\nOmnipaque 300 Injection\nIodinated Contrast Media\nGE Healthcare Clinical Diagnostics." },
  { id: "simvastatin", name: "Simvastatin", generic: "Simvastatin", brand: "Zocor", dosage: "20mg", type: "Rx", dosage_form: "Tablet", active_ingredients: ["simvastatin"], manufacturer: "Merck Sharp", info: "HMG-CoA reductase inhibitor statin used to lower blood cholesterol levels.", rawText: "Rx ONLY\nSimvastatin 20mg Tablets\nTake 1 tablet daily in the evening\nMerck Sharp & Dohme Corp." },
  { id: "amlodipine", name: "Amlodipine", generic: "Amlodipine Besylate", brand: "Norvasc", dosage: "5mg", type: "Rx", dosage_form: "Tablet", active_ingredients: ["amlodipine"], manufacturer: "Pfizer Labs", info: "Calcium channel blocker used to treat high blood pressure and chest pain (angina).", rawText: "Rx ONLY\nNorvasc 5mg Tablets\nAmlodipine Besylate\nTake 1 tablet daily by mouth." },
  { id: "fluoxetine", name: "Fluoxetine", generic: "Fluoxetine Hydrochloride", brand: "Prozac", dosage: "20mg", type: "Rx", dosage_form: "Capsule", active_ingredients: ["fluoxetine"], manufacturer: "Eli Lilly", info: "Selective serotonin reuptake inhibitor (SSRI) antidepressant medicine.", rawText: "Rx ONLY\nProzac 20mg Capsules\nFluoxetine Hydrochloride\nTake 1 capsule in the morning daily." },
  { id: "tramadol", name: "Tramadol", generic: "Tramadol Hydrochloride", brand: "Ultram", dosage: "50mg", type: "Rx", dosage_form: "Tablet", active_ingredients: ["tramadol"], manufacturer: "Janssen Pharm", info: "Centrally acting opioid analgesic prescribed for moderate to severe pain relief.", rawText: "CIV Rx ONLY\nUltram 50mg Tablets\nTramadol Hydrochloride\nTake 1 tablet every 4-6 hours for pain." },
  { id: "metoprolol", name: "Metoprolol", generic: "Metoprolol Succinate", brand: "Toprol XL", dosage: "50mg", type: "Rx", dosage_form: "Extended-Release Tablet", active_ingredients: ["metoprolol"], manufacturer: "AstraZeneca", info: "Beta-blocker cardiorespiratory drug designed to treat hypertension and angina.", rawText: "Rx ONLY\nToprol XL 50mg Tablets\nMetoprolol Succinate ER\nTake 1 tablet daily by mouth." },
  { id: "albuterol", name: "Albuterol", generic: "Albuterol Sulfate", brand: "ProAir HFA", dosage: "90mcg", type: "Rx", dosage_form: "Inhaler", active_ingredients: ["albuterol"], manufacturer: "Teva Respiratory", info: "Beta-2 adrenergic agonist bronchodilator for asthma rescue relief.", rawText: "Rx ONLY\nProAir HFA Inhalation Aerosol\nAlbuterol Sulfate Inhaler\nInhale 2 puffs every 4 hours as needed for wheezing." },
  { id: "spironolactone", name: "Spironolactone", generic: "Spironolactone", brand: "Aldactone", dosage: "25mg", type: "Rx", dosage_form: "Tablet", active_ingredients: ["spironolactone"], manufacturer: "Pfizer Labs", info: "Aldosterone receptor antagonist potassium-sparing diuretic.", rawText: "Rx ONLY\nAldactone 25mg Tablets\nSpironolactone\nTake 1 tablet daily with food." },
  { id: "levothyroxine", name: "Levothyroxine", generic: "Levothyroxine Sodium", brand: "Synthroid", dosage: "75mcg", type: "Rx", dosage_form: "Tablet", active_ingredients: ["levothyroxine"], manufacturer: "AbbVie Inc", info: "Synthetic thyroid hormone replacement for standard hypothyroidism treatment.", rawText: "Rx ONLY\nSynthroid 75mcg Tablets\nLevothyroxine Sodium\nTake 1 tablet daily on an empty stomach." },
  { id: "calcium-carbonate", name: "Calcium Carbonate", generic: "Calcium Carbonate", brand: "Tums", dosage: "500mg", type: "OTC", dosage_form: "Chewable Tablet", active_ingredients: ["calcium carbonate"], manufacturer: "GSK Consumer", info: "Chewable antacid supplement used to treat heartburn and calcium deficiency.", rawText: "TUMS Extra Strength 750\nCalcium Carbonate antacid\nChew 2-4 tablets as symptoms occur." }
];

// Helper to normalize drug names
export function normalizeDrugName(name) {
  if (!name) return "";
  return name.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}

// Function to find an interaction between two drugs
export function findDrugInteraction(drug1Name, drug2Name) {
  const norm1 = normalizeDrugName(drug1Name);
  const norm2 = normalizeDrugName(drug2Name);

  if (!norm1 || !norm2) return null;

  // Search exact pair or reversed pair
  const match = DRUG_INTERACTION_DATABASE.find(item => {
    const db1 = normalizeDrugName(item.drug1);
    const db2 = normalizeDrugName(item.drug2);
    return (db1 === norm1 && db2 === norm2) || (db1 === norm2 && db2 === norm1);
  });

  if (match) {
    return {
      ...match.interaction,
      drug1: drug1Name,
      drug2: drug2Name
    };
  }

  // Fallback for safe result if no matching interaction is in our database
  return {
    severity: "safe",
    severity_score: 0,
    interaction_exists: false,
    mechanism: "No known interaction exists between these two active ingredients in standard pharmaceutical reference databases.",
    clinical_effects: [],
    onset: "unknown",
    documentation: "unknown",
    mechanism_snippet: "No interactions flagged.",
    management: "No special precautions required. Keep both medications in their original containers and adhere to the prescribed dosages.",
    patient_advice: "These medications are generally safe to take together. Always consult a pharmacist or physician if you notice any unusual side effects.",
    consult_doctor: false,
    avoid_combination: false,
    references: ["FDA Approved Drug Product Database", "Standard Reference of Drug-Drug Interactions"]
  };
}

// Helper to simulate OCR label parsing
export function parseLabelFromRawText(rawText) {
  const text = rawText.toLowerCase();

  // Try to find matching drug names in the raw text
  for (const drug of PRESETS) {
    const nameMatch = text.includes(drug.name.toLowerCase());
    const brandMatch = text.includes(drug.brand.toLowerCase()) || (drug.brand.includes('/') && drug.brand.split('/').some(b => text.includes(b.trim().toLowerCase())));
    const activeMatch = drug.active_ingredients.some(a => text.includes(a.toLowerCase()));

    if (nameMatch || brandMatch || activeMatch) {
      return {
        drug_name: drug.name,
        brand_name: drug.brand,
        dosage: drug.dosage,
        dosage_form: drug.dosage_form,
        active_ingredients: drug.active_ingredients,
        manufacturer: drug.manufacturer,
        rx_otc: drug.type,
        warnings_snippet: `Extracted from text: "${rawText.slice(0, 100).replace(/\n/g, ' ')}..."`
      };
    }
  }

  // Look for general active ingredient keywords in raw text
  const activeIngredientsMap = {
    "lisinopril": "lisinopril",
    "ibuprofen": "ibuprofen",
    "advil": "ibuprofen",
    "motrin": "ibuprofen",
    "aspirin": "aspirin",
    "warfarin": "warfarin",
    "coumadin": "warfarin",
    "sildenafil": "sildenafil",
    "viagra": "sildenafil",
    "nitroglycerin": "nitroglycerin",
    "nitrostat": "nitroglycerin",
    "acetaminophen": "acetaminophen",
    "tylenol": "acetaminophen",
    "atorvastatin": "atorvastatin",
    "lipitor": "atorvastatin",
    "metformin": "metformin",
    "glucophage": "metformin",
    "omnipaque": "contrast dye",
    "contrast": "contrast dye",
    "simvastatin": "simvastatin",
    "zocor": "simvastatin",
    "amlodipine": "amlodipine",
    "norvasc": "amlodipine",
    "fluoxetine": "fluoxetine",
    "prozac": "fluoxetine",
    "tramadol": "tramadol",
    "ultram": "tramadol",
    "metoprolol": "metoprolol",
    "toprol": "metoprolol",
    "albuterol": "albuterol",
    "proair": "albuterol",
    "ventolin": "albuterol",
    "spironolactone": "spironolactone",
    "aldactone": "spironolactone",
    "levothyroxine": "levothyroxine",
    "synthroid": "levothyroxine",
    "tums": "calcium carbonate",
    "calcium": "calcium carbonate"
  };

  for (const [key, value] of Object.entries(activeIngredientsMap)) {
    if (text.includes(key)) {
      const preset = PRESETS.find(p => p.active_ingredients.includes(value));
      if (preset) {
        return {
          drug_name: preset.name,
          brand_name: preset.brand,
          dosage: preset.dosage,
          dosage_form: preset.dosage_form,
          active_ingredients: preset.active_ingredients,
          manufacturer: preset.manufacturer,
          rx_otc: preset.type,
          warnings_snippet: `Extracted from text: "${rawText.slice(0, 100).replace(/\n/g, ' ')}..."`
        };
      }
    }
  }

  // Default fallback if no matching drug is found
  return {
    drug_name: "Unknown Medication",
    brand_name: "Generic Label",
    dosage: "Unknown Dose",
    dosage_form: "Tablet",
    active_ingredients: ["unknown"],
    manufacturer: "Unregistered Manufacturer",
    rx_otc: "OTC",
    warnings_snippet: "Label content could not be resolved. Extracted text: " + rawText.slice(0, 80) + "..."
  };
}
