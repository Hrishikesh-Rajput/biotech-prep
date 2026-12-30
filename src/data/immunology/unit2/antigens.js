import { node } from '../../cellbiology/unit4/node';

export default {
  id: "im-antigens",
  title: "Antigens, Haptens, Epitopes and Adjuvants",
  summary: "What the immune system recognizes and how responses are boosted.",
  what: "An antigen is any substance that is specifically recognized by an antibody or a T-cell receptor. An immunogen is an antigen that can also induce an immune response. Antigenicity is the ability to bind antibody or TCR; immunogenicity is the ability to induce a response. A hapten is a small molecule (such as DNP or penicillin) that is antigenic but not immunogenic until it is linked to a carrier protein. An epitope (antigenic determinant) is the small part of the antigen that is recognized; the matching site on the antibody is the paratope. B-cell epitopes are surface patches of about 5-15 amino acids, linear or conformational. T-cell epitopes are processed linear peptides of 8-10 amino acids (MHC I) or 13-25 (MHC II). Good immunogens are foreign, large (above 10 kDa), complex (proteins) and degradable. Adjuvants such as alum, Freund's adjuvant, MF59 and CpG make weak antigens stronger by forming a depot and activating innate cells. Antigen and antibody bind by weak non-covalent forces: ionic, hydrogen bonds, hydrophobic and van der Waals.",
  why: "Knowing what makes an antigen strong guides vaccine design, allergy explanation and antibody tests.",
  history: [
    {"year":"1921","event":"Karl Landsteiner begins using haptens to study antibody specificity."},
    {"year":"1926","event":"Alexander Glenny shows that alum increases the immune response to toxoid."},
    {"year":"1937","event":"Jules Freund develops the oil and killed mycobacteria adjuvant."},
  ],
  now: "Alum, MF59, CpG and AS01 are adjuvants in licensed human vaccines.",
  how: [
    "The antigen enters and an APC or B cell takes it up.",
    "B-cell epitopes are bound as native molecules by the BCR through the paratope.",
    "T-cell epitopes are processed to peptides and shown on MHC for the TCR.",
    "A hapten linked to a carrier is taken up by a B cell, carrier peptides are shown on MHC II, and carrier-specific Th cells give help.",
    "An adjuvant gives a depot, activates PRRs and raises costimulation, so antibody titre and memory increase.",
  ],
  production: [
    {"title":"Conjugate vaccines","text":"Polysaccharide joined to tetanus or diphtheria toxoid uses the carrier effect (Hib, pneumococcal)."},
    {"title":"Drug and contact allergy","text":"Penicillin, nickel and urushiol act as haptens."},
    {"title":"Antibody production","text":"Antigen with Freund's adjuvant gives high-titre antisera in animals."},
  ],
  keyPoints: [
    "Immunogen induces a response; antigen only binds. Haptens are antigenic but not immunogenic.",
    "B-cell epitope 5-15 aa, linear or conformational, native; T-cell epitope is a peptide plus MHC.",
    "Immunogenicity needs foreignness, size above 10 kDa, chemical complexity and degradability.",
    "Hapten plus carrier gives anti-hapten antibody (carrier effect).",
    "Adjuvants: alum, Freund's complete (contains killed Mycobacterium), MF59 (squalene), CpG (TLR9), AS01.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Antigen", '#3B82F6', "Substance bound by Ab or TCR.", "Immunogen also induces response.", "Protein toxin.", "Antigenic is not always immunogenic."),
      node('n1', 170, 20, 130, 60, "Epitope", '#EF4444', "The recognized part.", "Matches the paratope.", "Linear or conformational.", "B: 5-15 aa; T: peptide."),
      node('n2', 20, 110, 130, 60, "Hapten", '#F59E0B', "Small molecule.", "Needs carrier protein.", "Penicillin, DNP.", "Antigenic only."),
      node('n3', 170, 110, 130, 60, "Carrier effect", '#10B981', "Gives T help to B cell.", "Carrier peptide on MHC II.", "Conjugate vaccine.", "Use same carrier to boost."),
      node('n4', 20, 200, 130, 60, "Adjuvant", '#8B5CF6', "Boosts response.", "Depot and PRR activation.", "Alum, MF59, CpG.", "Freund's is animals only."),
      node('n5', 170, 200, 130, 60, "Ag-Ab binding", '#3B82F6', "Reversible fit.", "Ionic, H-bond, hydrophobic, van der Waals.", "Low pH elutes antigen.", "Affinity is Ka."),
    ],
    edges: [],
    steps: [
      { title: "Antigen", text: "Substance bound by Ab or TCR. Immunogen also induces response.", highlight: ['n0'] },
      { title: "Epitope", text: "The recognized part. Matches the paratope.", highlight: ['n1'] },
      { title: "Hapten", text: "Small molecule. Needs carrier protein.", highlight: ['n2'] },
      { title: "Carrier effect", text: "Gives T help to B cell. Carrier peptide on MHC II.", highlight: ['n3'] },
      { title: "Adjuvant", text: "Boosts response. Depot and PRR activation.", highlight: ['n4'] },
      { title: "Ag-Ab binding", text: "Reversible fit. Ionic, H-bond, hydrophobic, van der Waals.", highlight: ['n5'] },
    ],
  },
};
