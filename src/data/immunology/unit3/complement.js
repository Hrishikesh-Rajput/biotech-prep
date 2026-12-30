import { node } from '../../cellbiology/unit4/node';

export default {
  id: "im-complement",
  title: "Complement Pathways and Regulation",
  summary: "The protein cascade that tags and kills microbes.",
  what: "The complement system is a group of about 30 plasma and membrane proteins, mostly made in the liver, that act as a cascade: each inactive precursor (zymogen) activates the next. It opsonizes microbes, attracts and activates inflammatory cells and can lyse cells. Components are named C1 to C9 plus factors B, D, P (properdin). The small cleavage fragment is usually \"a\" (C3a, C4a, C5a) and the large one \"b\" (C3b, C4b, C5b); C2 is the exception. C3 is the central and most abundant component. There are three pathways that meet at C3. Classical: antigen-antibody complexes (IgM, IgG) bound by C1q (with C1r, C1s) cleave C4 and C2 to make the C3 convertase C4b2a. Lectin: mannose-binding lectin or ficolins bind microbial sugars with MASP-1/2 and also make C4b2a. Alternative: spontaneous C3 hydrolysis (tick-over), factor B, factor D and properdin make C3bBb on microbial surfaces, with a positive feedback loop. C3 convertase splits C3 into C3a and C3b; adding C3b gives the C5 convertase (C4b2a3b or C3bBb3b). C5 splits into C5a and C5b; C5b joins C6, C7, C8 and 10-16 C9 molecules to form the membrane attack complex (MAC), a pore about 10 nm wide. Functions: opsonization (C3b), inflammation (anaphylatoxins C3a, C4a, C5a), lysis, and clearing immune complexes. Regulators protect host cells: C1 inhibitor, DAF (CD55), factor H, factor I with MCP (CD46) or CR1, C4BP and CD59.",
  why: "Complement links innate and adaptive immunity, and faults in it cause infection or autoimmune disease.",
  history: [
    {"year":"1894","event":"Jules Bordet shows a heat-labile serum factor that helps antibody kill bacteria."},
    {"year":"1899","event":"Paul Ehrlich names this factor complement."},
    {"year":"1950s","event":"Louis Pillemer discovers properdin and the alternative pathway."},
  ],
  now: "Anti-C5 drugs such as eculizumab treat PNH and atypical HUS.",
  how: [
    "Classical: C1q binds antibody on antigen; C1r activates C1s; C1s cleaves C4 and C2 to give C4b2a.",
    "Lectin: MBL or ficolin binds microbial sugar; MASP-2 cleaves C4 and C2 to give the same C4b2a.",
    "Alternative: C3 tick-over and factor B/D give C3bBb on a microbe, stabilized by properdin and amplified by a loop.",
    "The C3 convertase splits C3 into C3a (inflammation) and C3b (opsonin); C3b joins the convertase to make the C5 convertase.",
    "C5 splits into C5a and C5b; C5b with C6, C7, C8 and C9 builds the MAC pore and the cell lyses.",
  ],
  production: [
    {"title":"Diagnosis","text":"Low C3 and C4 in lupus nephritis; CH50 and AH50 tests screen the classical and alternative pathways."},
    {"title":"Therapy","text":"Eculizumab (anti-C5) for PNH and aHUS; C1-inhibitor concentrate for hereditary angioedema."},
    {"title":"Deficiency disease","text":"Early classical component loss gives SLE-like disease; C5-C9 loss gives Neisseria infection; DAF/CD59 loss gives PNH."},
  ],
  keyPoints: [
    "Classical: antibody + C1q gives C4b2a. Lectin: MBL/MASP gives C4b2a. Alternative: C3bBb with factor B, D, properdin.",
    "All pathways meet at C3; C3b is the opsonin, C3a, C4a and C5a are anaphylatoxins; C5a also attracts neutrophils.",
    "C5 convertase gives C5a + C5b; C5b-C9 is the MAC (10-16 C9 form a pore of about 10 nm).",
    "Regulators: C1-INH, DAF (CD55), MCP (CD46), factor H, factor I, C4BP, CD59.",
    "Deficiencies: C1/C2/C4 gives SLE; C3 gives pyogenic infection; C5-9 gives Neisseria; C1-INH gives angioedema; DAF/CD59 gives PNH.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Classical pathway", '#3B82F6', "Starts with antigen-antibody complex.", "C1q, C1r, C1s then C4 and C2 give C4b2a.", "IgM or IgG on a bacterium.", "C3 convertase is C4b2a."),
      node('n1', 50, 74, 220, 40, "Lectin pathway", '#EF4444', "Starts with microbial sugars, no antibody.", "MBL or ficolin plus MASP-1/2 give C4b2a.", "Mannose on a yeast.", "Innate pathway; same convertase as classical."),
      node('n2', 50, 138, 220, 40, "Alternative pathway", '#F59E0B', "Starts by C3 tick-over on microbial surface.", "Factor B, D and properdin give C3bBb and a feedback loop.", "LPS or zymosan surface.", "C3 convertase is C3bBb; amplifies all pathways."),
      node('n3', 50, 202, 220, 40, "C3 and C5 convertases", '#10B981', "Meeting point of the three pathways.", "C3 gives C3a + C3b; adding C3b gives the C5 convertase.", "C4b2a3b or C3bBb3b.", "C5 gives C5a + C5b."),
      node('n4', 50, 266, 220, 40, "Membrane attack complex", '#8B5CF6', "C5b joins C6, C7, C8 and C9.", "10-16 C9 form a ring pore of about 10 nm.", "Kills Neisseria.", "Osmotic lysis of the target."),
      node('n5', 50, 330, 220, 40, "Functions and regulation", '#3B82F6', "Opsonization, inflammation, lysis, immune-complex clearance.", "C1-INH, DAF, factor H/I, CD59 control the cascade.", "DAF/CD59 loss gives PNH.", "Host cells carry regulators; microbes do not."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Classical pathway", text: "Starts with antigen-antibody complex. C1q, C1r, C1s then C4 and C2 give C4b2a.", highlight: ['n0'] },
      { title: "Lectin pathway", text: "Starts with microbial sugars, no antibody. MBL or ficolin plus MASP-1/2 give C4b2a.", highlight: ['n1'] },
      { title: "Alternative pathway", text: "Starts by C3 tick-over on microbial surface. Factor B, D and properdin give C3bBb and a feedback loop.", highlight: ['n2'] },
      { title: "C3 and C5 convertases", text: "Meeting point of the three pathways. C3 gives C3a + C3b; adding C3b gives the C5 convertase.", highlight: ['n3'] },
      { title: "Membrane attack complex", text: "C5b joins C6, C7, C8 and C9. 10-16 C9 form a ring pore of about 10 nm.", highlight: ['n4'] },
      { title: "Functions and regulation", text: "Opsonization, inflammation, lysis, immune-complex clearance. C1-INH, DAF, factor H/I, CD59 control the cascade.", highlight: ['n5'] },
    ],
  },
};
