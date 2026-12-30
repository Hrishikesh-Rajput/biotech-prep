// Unit 4 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'bp-u4-exam',
  title: 'Exam: Unit 4',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Which method breaks cells by forcing a slurry through a narrow valve at very high pressure?","options":["High-pressure homogenizer","Sonication","Freeze drying","Dialysis"],"answer":0,"why":"Shear and pressure drop disrupt the wall."},
      {"q":"Lysozyme breaks cell walls by cutting","options":["Peptide bonds of proteins","Phosphodiester bonds of DNA","Lipid ester bonds","The beta-1,4 link between NAM and NAG"],"answer":3,"why":"It digests peptidoglycan."},
      {"q":"In Stokes law, the settling velocity of a particle is proportional to","options":["Its diameter only","The inverse of its diameter","The square of its diameter","The liquid density only"],"answer":2,"why":"v = d^2 (rho_p - rho_l) g / (18 mu)."},
      {"q":"A centrifuge increases settling speed because it replaces g with","options":["mu / rho","omega^2 r","d^2 / 18","P / A"],"answer":1,"why":"Centrifugal acceleration is omega squared times radius."},
      {"q":"Which technique uses air bubbles to lift particles to the surface?","options":["Flotation","Dialysis","Lyophilization","Gel filtration"],"answer":0,"why":"Bubbles attach to particles."},
      {"q":"A partition coefficient K of 4 with equal solvent and water volumes extracts in one stage","options":["40 percent","25 percent","96 percent","80 percent"],"answer":3,"why":"K R / (1 + K R) = 4 / 5."},
      {"q":"Ammonium sulphate precipitates proteins by","options":["Denaturing with heat","Cutting peptide bonds","Salting out","Binding to the active site"],"answer":2,"why":"High salt lowers protein solubility."},
      {"q":"Which membrane process retains proteins and passes small molecules using moderate pressure?","options":["Reverse osmosis","Ultrafiltration","Microfiltration","Flotation"],"answer":1,"why":"Molecular weight cut-off is a few kDa to hundreds of kDa."},
      {"q":"In gel filtration chromatography, the first molecules to elute are the","options":["Largest ones","Smallest ones","Most positive","Most hydrophobic"],"answer":0,"why":"Large molecules cannot enter the pores."},
      {"q":"Protein A resin is used in which type of chromatography?","options":["Gel filtration","Hydrophobic interaction","Anion exchange","Affinity"],"answer":3,"why":"Protein A binds the Fc region of IgG."},
      {"q":"Hydrophobic interaction chromatography binds proteins at","options":["Low salt concentration","High pH only","High salt concentration","High temperature only"],"answer":2,"why":"Salt promotes hydrophobic binding; lowering salt elutes."},
      {"q":"The step in lyophilization where ice turns directly to vapour is called","options":["Crystallization","Sublimation","Atomisation","Flocculation"],"answer":1,"why":"It is the primary drying stage under vacuum."},
      {"q":"A crude extract has 20 U per mg specific activity and the purified product has 300 U per mg. The purification fold is","options":["15","0.07","75","280"],"answer":0,"why":"300 / 20 = 15."},
      {"q":"Payback period is calculated as","options":["Operating cost x titre","Yield / capital","Annual profit / operating cost","Capital cost / annual net cash flow"],"answer":3,"why":"Years to recover the capital."},
      {"q":"The difference between QA and QC is that QC","options":["Writes the budget while QA audits","Designs the plant while QA tests","Tests samples and materials while QA runs the whole quality system","Is the regulator while QA is a supplier"],"answer":2,"why":"QA is system level; QC is laboratory testing."},
    ],
    theory: [
      {"marks":2,"q":"State Stokes law and name its terms.","points":["v = d^2 (rho_p - rho_l) g / (18 mu)","d diameter","rho_p particle density","rho_l liquid density","mu viscosity","g gravity","centrifuge uses omega^2 r"],"more":{"what":"Settling velocity of a small particle.","where":"Centrifugation and sedimentation.","how":"Balance of gravity, buoyancy and drag.","real":"Cell removal from broth."}},
      {"marks":5,"q":"Describe the methods of cell disruption.","points":["homogenizer 500 to 1500 bar","bead mill glass beads","sonication cavitation","lysozyme NAM-NAG","osmotic shock","freeze-thaw","detergents","choice by cell type"],"more":{"what":"Breaking cells to release intracellular product.","where":"Enzyme and recombinant protein production.","how":"Force, ultrasound or enzymes damage the wall.","real":"Recovery of yeast enzymes."}},
      {"marks":5,"q":"Explain solvent extraction and the partition coefficient with a worked example.","points":["definition of K","formula fraction = K R / (1 + K R)","K 4 R 1 gives 80 percent","second stage 96 percent","penicillin pH 2.5 to butyl acetate","back extraction pH 7"],"more":{"what":"Moving product between two liquids.","where":"Antibiotic recovery.","how":"Equilibrium distribution between the phases.","real":"Penicillin plants."}},
      {"marks":5,"q":"Compare the four types of chromatography used in protein purification.","points":["ion exchange charge DEAE CM","gel filtration size large first","affinity ligand Protein A His-tag","HIC high salt binds","elution methods","order of use"],"more":{"what":"Column separation methods.","where":"Downstream purification.","how":"Different molecular property for each.","real":"Antibody and enzyme purification."}},
      {"marks":10,"q":"Describe the downstream processing of an intracellular enzyme from fermentation broth to final powder.","points":["cell harvest","disruption","debris removal","ammonium sulphate precipitation","ultrafiltration","chromatography","crystallization or drying","formulation","yield and purification fold","sterility"],"more":{"what":"Complete downstream route.","where":"Industrial enzyme manufacture.","how":"Each step removes impurities and raises purity.","real":"Detergent and food enzymes."}},
      {"marks":10,"q":"Explain process economics and GMP, with a worked cost example and the role of validation and QA/QC.","points":["capital and operating cost","titre yield productivity","1000 L x 5 g per L x 0.6 = 3000 g","6000 / 3000 = 2 per g","payback 4 years","ROI 25 percent","GMP","IQ OQ PQ","QA versus QC","FDA EMA CDSCO"],"more":{"what":"Cost and compliance of a bioprocess.","where":"Pharmaceutical and enzyme plants.","how":"Compute output, unit cost and payback; keep records and validate.","real":"Pricing and approval of biologics."}},
    ],
  },
};
