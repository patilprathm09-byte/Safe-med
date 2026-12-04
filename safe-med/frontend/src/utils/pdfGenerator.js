import { jsPDF } from 'jspdf';

export function generatePDFReport(selectedScanResult) {
  if (!selectedScanResult) return;
  const pdf = new jsPDF();
  const data = selectedScanResult.interaction;
  
  // Color configuration mapping for severity levels
  const sevColorMap = {
    safe: [34, 197, 94],
    mild: [245, 158, 11],
    moderate: [249, 115, 22],
    severe: [239, 68, 68],
    contraindicated: [127, 29, 29]
  };
  const activeColor = sevColorMap[data.severity] || [59, 130, 246];

  // Theme Base Background
  pdf.setFillColor(3, 7, 18);
  pdf.rect(0, 0, 210, 297, "F");

  // Title Headers
  pdf.setTextColor(59, 130, 246);
  pdf.setFont("Helvetica", "bold");
  pdf.setFontSize(22);
  pdf.text("SAFE-MED CLINICAL INTERACTIONS", 20, 30);
  
  // Boundary lines
  pdf.setDrawColor(31, 41, 55);
  pdf.setLineWidth(1);
  pdf.line(20, 38, 190, 38);

  // Core drug details
  pdf.setTextColor(243, 244, 246);
  pdf.setFontSize(14);
  pdf.text(`DRUG A: ${selectedScanResult.drug1.drug_name} (${selectedScanResult.drug1.dosage})`, 20, 50);
  pdf.text(`DRUG B: ${selectedScanResult.drug2.drug_name} (${selectedScanResult.drug2.dosage})`, 20, 60);

  // Severity Alert Banner
  pdf.setFillColor(activeColor[0], activeColor[1], activeColor[2]);
  pdf.rect(20, 70, 170, 15, "F");

  pdf.setTextColor(255, 255, 255);
  pdf.setFont("Helvetica", "bold");
  pdf.setFontSize(12);
  pdf.text(`INTERACTION GRADE: ${data.severity.toUpperCase()} (Score: ${data.severity_score}/10)`, 25, 80);

  // Detail Paragraphs
  pdf.setTextColor(243, 244, 246);
  pdf.setFont("Helvetica", "bold");
  pdf.text("Clinical Mechanism:", 20, 105);
  pdf.setFont("Helvetica", "normal");
  pdf.setFontSize(10);
  const splitMechanism = pdf.splitTextToSize(data.mechanism, 170);
  pdf.text(splitMechanism, 20, 112);

  pdf.setFont("Helvetica", "bold");
  pdf.setFontSize(12);
  pdf.text("Patient Guidelines:", 20, 140);
  pdf.setFont("Helvetica", "normal");
  pdf.setFontSize(10);
  const splitAdvice = pdf.splitTextToSize(data.patient_advice, 170);
  pdf.text(splitAdvice, 20, 147);

  pdf.setFont("Helvetica", "bold");
  pdf.setFontSize(12);
  pdf.text("Clinical Management Guidelines:", 20, 175);
  pdf.setFont("Helvetica", "normal");
  pdf.setFontSize(10);
  const splitMgmt = pdf.splitTextToSize(data.management, 170);
  pdf.text(splitMgmt, 20, 182);

  // Disclaimer Columns
  pdf.setFont("Helvetica", "oblique");
  pdf.setTextColor(156, 163, 175);
  pdf.setFontSize(8);
  pdf.text("DISCLAIMER: Safe-Med interaction checker is an informational tool and does not serve as medical advice.", 20, 260);
  pdf.text("Consult a certified healthcare provider before altering your drug dosages or treatments.", 20, 265);

  pdf.save(`SafeMed-Report-${selectedScanResult.drug1.drug_name}-${selectedScanResult.drug2.drug_name}.pdf`);
}
