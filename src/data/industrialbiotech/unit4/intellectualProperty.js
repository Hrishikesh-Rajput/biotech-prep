import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-intellectual-property",
  title: "Intellectual Property: Patents, Trade Secrets, Budapest Treaty and Indian Patents Act",
  summary: "How inventions and know-how are protected and how microbes are deposited.",
  what: "Intellectual property (IP) is legal ownership of creations of the mind. In biotechnology the main forms are patents, trade secrets, trademarks, copyright, geographical indications and plant breeders rights. A patent gives the owner the exclusive right to make, use and sell an invention for 20 years from the filing date in return for full disclosure. It can be a product patent (a new strain, gene construct or drug) or a process patent (a new fermentation or purification method); a utility or design patent covers function or appearance. To be patentable an invention must be novel (not known before the filing date), involve an inventive step (non-obvious) and be capable of industrial application (utility). The Patents Act 1970 of India, amended in 1999, 2002 and 2005 (when product patents for drugs and food were allowed to meet the TRIPS agreement), excludes certain items: Section 3(c) mere discovery of a natural substance, Section 3(d) a new form of a known substance unless it has significantly better efficacy, and Section 3(j) plants and animals in whole or part, seeds, varieties and essentially biological processes, although microorganisms are patentable. The Indian Patent Office has its head office in Kolkata with branches in Mumbai, Delhi and Chennai. A trade secret is confidential commercial information (a strain, a medium recipe, a process parameter) protected by secrecy and contracts, with no registration and no time limit; it is lost once public. The Budapest Treaty (1977, in force 1980) lets an inventor deposit a microorganism in one International Depositary Authority (IDA), such as MTCC Chandigarh or MCC Pune in India, and the deposit is recognised by all member countries; this solves the problem that a strain cannot be described in words well enough for others to repeat the work. Related Indian laws are the Biological Diversity Act 2002 and the Protection of Plant Varieties and Farmers Rights Act 2001.",
  why: "IP protection gives companies a way to recover the heavy cost of R and D, and without it few new strains or drugs would be commercialised.",
  history: [
    {"year":"1977","event":"The Budapest Treaty on the deposit of microorganisms is signed."},
    {"year":"1980","event":"Diamond v Chakrabarty: the US Supreme Court allows a patent on a living, genetically modified bacterium."},
    {"year":"2005","event":"India amends its Patents Act to allow product patents in all fields, including drugs."},
  ],
  now: "Indian firms file patents and PCT applications, challenge weak patents by opposition, and use trade secrets for strains and media.",
  how: [
    "Search prior art in patent databases to check novelty before filing.",
    "File a provisional or complete specification with the Patent Office; for a microbe, deposit the strain in an IDA under the Budapest Treaty and quote the accession number.",
    "The application is published (about 18 months after the earliest filing) and the applicant requests examination.",
    "The examiner issues a report, the applicant replies, and pre-grant opposition by any person is possible; the Controller then grants or refuses.",
    "After grant, post-grant opposition is allowed within 12 months, renewal fees are paid yearly and the patent ends 20 years from filing. For foreign cover file a PCT application and use the 12-month priority of the Paris Convention.",
  ],
  production: [
    {"title":"Biotech product patents","text":"Recombinant insulin strains, vaccines and enzymes are protected as products or processes."},
    {"title":"Strain protection","text":"A producing strain is deposited in an IDA, while the exact medium is kept as a trade secret."},
    {"title":"Licensing and tech transfer","text":"Universities and CSIR labs license patents to industry for royalties."},
  ],
  keyPoints: [
    "Patent = 20 years from filing; novelty, inventive step, industrial applicability.",
    "Product patent covers the thing; process patent covers the method.",
    "Indian Patents Act 1970 (amended 1999, 2002, 2005); Section 3(d) and 3(j) exclusions.",
    "Trade secret: no registration, no fixed term, lost if disclosed.",
    "Budapest Treaty 1977: one deposit in an IDA is valid in all member countries.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Patent criteria", '#3B82F6', "What makes an invention patentable.", "Check three tests.", "Novel enzyme process.", "List all three."),
      node('n1', 50, 74, 220, 40, "Product and process", '#EF4444', "Two claim types.", "Claim thing or method.", "Strain; method.", "Give examples."),
      node('n2', 50, 138, 220, 40, "Indian Patents Act", '#F59E0B', "National law.", "Filing, opposition, Section 3.", "Section 3(d).", "Mention 2005."),
      node('n3', 50, 202, 220, 40, "Trade secret", '#10B981', "Confidential know-how.", "Contracts and secrecy.", "Media recipe.", "No registration."),
      node('n4', 50, 266, 220, 40, "Budapest Treaty", '#8B5CF6', "Deposit of microbes.", "Deposit at an IDA.", "MTCC, MCC.", "Say recognised everywhere."),
      node('n5', 50, 330, 220, 40, "Other IP", '#3B82F6', "Related rights.", "Register or declare.", "Trademark, GI.", "Name two."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Patent criteria", text: "What makes an invention patentable. Check three tests.", highlight: ['n0'] },
      { title: "Product and process", text: "Two claim types. Claim thing or method.", highlight: ['n1'] },
      { title: "Indian Patents Act", text: "National law. Filing, opposition, Section 3.", highlight: ['n2'] },
      { title: "Trade secret", text: "Confidential know-how. Contracts and secrecy.", highlight: ['n3'] },
      { title: "Budapest Treaty", text: "Deposit of microbes. Deposit at an IDA.", highlight: ['n4'] },
      { title: "Other IP", text: "Related rights. Register or declare.", highlight: ['n5'] },
    ],
  },
};
