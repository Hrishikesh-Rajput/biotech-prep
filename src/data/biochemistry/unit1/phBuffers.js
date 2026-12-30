import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bc-ph-buffers",
  title: "pH, pKa and Buffers",
  summary: "How pH is defined, how buffers resist change and how blood stays at pH 7.4.",
  what: "pH is the negative logarithm of the hydrogen-ion concentration: pH = -log[H⁺] with [H⁺] in mol/L. Water ionizes slightly, so Kw = [H⁺][OH⁻] = 10⁻¹⁴ at 25 °C, pure water has pH 7 and pH + pOH = 14. One pH unit is a ten-fold change in [H⁺]. A weak acid HA dissociates as HA ⇌ H⁺ + A⁻ with Ka = [H⁺][A⁻]/[HA] and pKa = -log Ka; a smaller pKa means a stronger acid. The Henderson-Hasselbalch equation is pH = pKa + log([A⁻]/[HA]), where [A⁻] is the conjugate base and [HA] the weak acid (both in mol/L). When [A⁻] = [HA], pH = pKa. A buffer is a weak acid with its conjugate base that resists pH change on adding small amounts of acid or base; it works best within pKa ± 1, with maximum capacity at pH = pKa. A titration curve plots pH against OH⁻ added: it is flat near each pKa (buffer region) and steep at the equivalence point. Phosphoric acid has pKa values 2.15, 7.20 and 12.35; glycine has 2.34 and 9.60, so its isoelectric point is pI = (2.34 + 9.60)/2 = 5.97. In the body, the bicarbonate buffer (pKa 6.1) works in blood, the phosphate buffer (pKa 7.2) inside cells, and proteins such as haemoglobin (histidine) in both. Blood pH is held at 7.35-7.45 by the lungs (control CO₂) and the kidneys (control HCO₃⁻).",
  why: "Enzymes, proteins and cells work only in a narrow pH range, so buffers are needed in the body and in every laboratory experiment.",
  history: [
    {"year":"1908","event":"Lawrence Henderson derives the acid-base equation for buffers."},
    {"year":"1909","event":"Sørensen introduces the pH scale at the Carlsberg Laboratory."},
    {"year":"1916","event":"Hasselbalch writes it in logarithmic form, used for blood."},
  ],
  now: "Blood gas analysis, cell culture media and bioprocess control all depend on the Henderson-Hasselbalch equation.",
  how: [
    "Write the dissociation HA ⇌ H⁺ + A⁻ and the constant Ka = [H⁺][A⁻]/[HA].",
    "Take the negative log of both sides to get pH = pKa + log([A⁻]/[HA]).",
    "Worked example: 0.1 M acetate and 0.05 M acetic acid, pKa 4.76. Ratio = 2, log 2 = 0.30, so pH = 4.76 + 0.30 = 5.06.",
    "To make a buffer, find the ratio r = 10^(pH - pKa), then [A⁻] = C·r/(1 + r) and [HA] = C/(1 + r) where C is the total concentration.",
    "Worked example: 1 L of 0.15 M acetate at pH 5.06 needs r = 2, so 0.10 mol acetate and 0.05 mol acetic acid.",
    "In blood, pH = 6.1 + log([HCO₃⁻]/(0.03 × pCO₂)) = 6.1 + log(24/1.2) = 6.1 + 1.30 = 7.40.",
  ],
  production: [
    {"title":"Clinical","text":"Arterial blood gas analysis finds acidosis or alkalosis; ketoacidosis and lactic acidosis are metabolic, COPD is respiratory acidosis."},
    {"title":"Laboratory","text":"Tris, HEPES, phosphate and acetate buffers keep pH fixed in enzyme assays, electrophoresis and cell culture."},
    {"title":"Pharmacy and industry","text":"Drug absorption depends on ionization; fermenters add acid or base to hold the pH of the culture."},
  ],
  keyPoints: [
    "pH = -log[H⁺]; Kw = 10⁻¹⁴; pH + pOH = 14; one pH unit is a ten-fold change.",
    "Henderson-Hasselbalch: pH = pKa + log([A⁻]/[HA]); at half-neutralization pH = pKa.",
    "A buffer works at pKa ± 1 (ratio 1:10 to 10:1); capacity is highest at pH = pKa and rises with concentration.",
    "Phosphoric acid pKa 2.15, 7.20, 12.35; glycine 2.34 and 9.60, pI 5.97.",
    "Blood buffers: bicarbonate (pKa 6.1, ratio 20:1, open system), phosphate (7.2, intracellular), proteins and haemoglobin (histidine).",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Ionization of water", '#3B82F6', "Kw = [H⁺][OH⁻] = 10⁻¹⁴.", "pH = -log[H⁺]; pH 7 is neutral.", "Blood pH 7.4.", "pH + pOH = 14."),
      node('n1', 50, 74, 220, 40, "Ka and pKa", '#EF4444', "Weak acid dissociation constant.", "pKa = -log Ka.", "Acetic acid 4.76.", "Smaller pKa is a stronger acid."),
      node('n2', 50, 138, 220, 40, "Henderson-Hasselbalch", '#F59E0B', "pH = pKa + log([A⁻]/[HA]).", "Use the base to acid ratio.", "0.1 M and 0.05 M acetate gives 5.06.", "pH = pKa when ratio is 1."),
      node('n3', 50, 202, 220, 40, "Titration curve", '#10B981', "pH against OH⁻ added.", "Flat near pKa, steep at equivalence.", "Glycine pKa 2.34 and 9.60.", "Mark pKa and buffer region."),
      node('n4', 50, 266, 220, 40, "Buffer region", '#8B5CF6', "Range where pH resists change.", "pKa ± 1 unit.", "Acetate buffers 3.8 to 5.8.", "Capacity is highest at pKa."),
      node('n5', 50, 330, 220, 40, "Blood buffers", '#3B82F6', "Bicarbonate, phosphate, proteins.", "Lungs control CO₂; kidneys control HCO₃⁻.", "pH 6.1 + log 20 = 7.4.", "Respiratory and metabolic disorders."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Ionization of water", text: "Kw = [H⁺][OH⁻] = 10⁻¹⁴. pH = -log[H⁺]; pH 7 is neutral.", highlight: ['n0'] },
      { title: "Ka and pKa", text: "Weak acid dissociation constant. pKa = -log Ka.", highlight: ['n1'] },
      { title: "Henderson-Hasselbalch", text: "pH = pKa + log([A⁻]/[HA]). Use the base to acid ratio.", highlight: ['n2'] },
      { title: "Titration curve", text: "pH against OH⁻ added. Flat near pKa, steep at equivalence.", highlight: ['n3'] },
      { title: "Buffer region", text: "Range where pH resists change. pKa ± 1 unit.", highlight: ['n4'] },
      { title: "Blood buffers", text: "Bicarbonate, phosphate, proteins. Lungs control CO₂; kidneys control HCO₃⁻.", highlight: ['n5'] },
    ],
  },
};
