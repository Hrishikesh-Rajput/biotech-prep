import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-vaccines-viral",
  title: "Viral Vaccines from Cell Culture",
  summary: "Growing viruses in animal cells to make polio, rabies, FMD and COVID vaccines.",
  what: "Viruses cannot grow on their own, so vaccine makers grow them inside animal cells kept in culture. The cells are first multiplied in flasks and then in large bioreactors, often on tiny beads called microcarriers. Then they are infected with a seed virus at a chosen multiplicity of infection, which is the ratio of virus particles to cells. The new virus is harvested, purified and either killed (inactivated) or weakened (attenuated) to make the vaccine. Polio vaccine is made on Vero cells (African green monkey kidney line) or human diploid cells; Salk IPV is formalin-killed and Sabin OPV is live attenuated. Rabies vaccine is made on Vero or human diploid cells and the virus is inactivated. Foot and mouth disease (FMD) vaccine for cattle is made in BHK-21 suspension cells, inactivated with binary ethyleneimine (BEI) and mixed with an adjuvant. FMD virus has seven serotypes (O, A, C, SAT1, SAT2, SAT3, Asia 1), so the vaccine must match the field strain. COVID-19 inactivated vaccines such as Covaxin are grown on Vero cells, and adenovirus vector vaccines are grown on HEK293 cells.",
  why: "Cell culture gives safe, large and consistent vaccine batches without using whole animals or eggs.",
  history: [
    {"year":"1949","event":"Enders, Weller and Robbins grow poliovirus in non-nerve human cell culture, which made vaccines possible."},
    {"year":"1955","event":"Salk inactivated polio vaccine is licensed after large field trials."},
    {"year":"1962","event":"BHK-21 cells are described and later become the standard cells for FMD vaccine."},
  ],
  now: "Cell-based production allowed COVID-19 vaccines to be made at scale within a year, and FMD vaccine is central to livestock control in India.",
  how: [
    "Thaw one vial of the working cell bank and expand the cells in flasks, then in a bioreactor.",
    "Grow cells to the target density, on microcarriers for Vero cells or in suspension for BHK-21.",
    "Infect with the master or working seed virus at a set multiplicity of infection.",
    "Harvest the virus-rich fluid when the cells show cytopathic effect.",
    "Clarify and purify by filtration and chromatography, then inactivate with formalin or BEI, or keep live for attenuated vaccines.",
    "Formulate with adjuvant or stabiliser, fill, and test for sterility, potency and safety.",
  ],
  production: [
    {"title":"Human vaccines","text":"Polio, rabies, hepatitis A and COVID-19 vaccines are made in Vero or diploid cells."},
    {"title":"Veterinary vaccines","text":"Inactivated FMD vaccine from BHK-21 cells protects cattle, buffalo, sheep and pigs."},
    {"title":"Seed and cell banks","text":"Master and working banks keep every batch traceable and free of contaminating viruses."},
  ],
  keyPoints: [
    "Vero is an African green monkey kidney line used for polio, rabies and inactivated COVID vaccines.",
    "BHK-21 cells in suspension make FMD vaccine; the virus is inactivated with BEI and given with an adjuvant.",
    "Multiplicity of infection is virus particles per cell.",
    "Salk IPV is killed and Sabin OPV is live attenuated.",
    "Cytopathic effect shows the cells are infected and is the signal to harvest.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Cell bank vial", '#3B82F6', "Starting stock of tested cells.", "Thawed from liquid nitrogen.", "Vero or BHK-21 working bank.", "Banks must be free of adventitious agents."),
      node('n1', 50, 74, 220, 40, "Cell expansion", '#EF4444', "Cells multiplied to bulk numbers.", "Flasks, roller bottles, then bioreactor.", "Vero on microcarriers.", "Anchorage-dependent cells need a surface."),
      node('n2', 50, 138, 220, 40, "Infection", '#F59E0B', "Seed virus added to the cells.", "Chosen multiplicity of infection.", "FMD virus on BHK-21.", "Virus makes copies inside the cell."),
      node('n3', 50, 202, 220, 40, "Harvest", '#10B981', "Virus fluid is collected.", "Taken when cytopathic effect appears.", "Culture fluid from the bioreactor.", "Virus is often in the supernatant."),
      node('n4', 50, 266, 220, 40, "Purify and inactivate", '#8B5CF6', "Remove debris and kill the virus.", "Filtration, chromatography, formalin or BEI.", "Salk polio vaccine.", "Attenuated vaccines skip inactivation."),
      node('n5', 50, 330, 220, 40, "Formulate and test", '#3B82F6', "Final vaccine is made and checked.", "Add adjuvant, fill vials, run QC.", "Potency and sterility tests.", "Each batch is released only after QC."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Cell bank vial", text: "Starting stock of tested cells. Thawed from liquid nitrogen.", highlight: ['n0'] },
      { title: "Cell expansion", text: "Cells multiplied to bulk numbers. Flasks, roller bottles, then bioreactor.", highlight: ['n1'] },
      { title: "Infection", text: "Seed virus added to the cells. Chosen multiplicity of infection.", highlight: ['n2'] },
      { title: "Harvest", text: "Virus fluid is collected. Taken when cytopathic effect appears.", highlight: ['n3'] },
      { title: "Purify and inactivate", text: "Remove debris and kill the virus. Filtration, chromatography, formalin or BEI.", highlight: ['n4'] },
      { title: "Formulate and test", text: "Final vaccine is made and checked. Add adjuvant, fill vials, run QC.", highlight: ['n5'] },
    ],
  },
};
