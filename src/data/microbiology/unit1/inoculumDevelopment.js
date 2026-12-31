import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-inoculum-development",
  title: "Inoculum Development for Bacteria and Fungi",
  summary: "Step-wise scale-up from stock culture to production fermenter.",
  what: "Inoculum development is the step-wise preparation of a large amount of healthy, active, pure cells from a stored culture, so that the production fermenter starts with enough cells in the right state. Direct use of a stock culture would give a long lag phase and a high risk of contamination. The culture is grown through bigger vessels, each step 10 to 100 times larger, and each transfer uses about 1 to 10 percent of the new volume, taken in active log phase. A good inoculum is pure, healthy, large enough, able to make the product and grown in a medium like the production medium. For bacteria the path is stock or slant, shake flask, seed fermenter of 10 to 100 L, inoculum fermenter of about 1000 L and then the production fermenter. Fungi start from spores washed off a sporulating slant with a wetting agent such as 0.01 percent Tween 80, grown in a germination flask or seed tank into small mycelial pellets in 24 to 48 hours, then moved to the production tank at about 5 to 10 percent. Controlling pellet size avoids a very thick broth. Worked example: for a 20000 L tank and 5 percent inoculum the seed is 1000 L, and the earlier stages are 50 L, 2.5 L and about 125 mL.",
  why: "A good inoculum shortens the lag phase and lowers contamination risk, which saves fermenter time.",
  history: [
    {"year":"1940s","event":"Deep-tank penicillin production requires staged seed fermenters."},
    {"year":"1950s","event":"Seed trains with sterile transfer lines become standard in antibiotic plants."},
    {"year":"1980s","event":"Computer-controlled seed fermenters improve repeatability."},
  ],
  now: "Seed trains are designed to match production medium and conditions so that cells do not need to adapt.",
  how: [
    "Take a vial from the working stock and grow it on a slant or plate to check purity.",
    "Grow it in a shake flask on a medium close to the production medium.",
    "Transfer 1 to 10 percent to a seed fermenter in log phase, then to a larger inoculum fermenter.",
    "For fungi, make a spore suspension with Tween 80, germinate it into pellets in a seed tank and transfer at 5 to 10 percent.",
    "Check purity and cell state at each stage and inoculate the production fermenter.",
  ],
  production: [
    {"title":"Antibiotic plants","text":"Penicillin and streptomycin fermenters are seeded through two or three stages."},
    {"title":"Dairy and baking","text":"Starter cultures are grown in stages before use."},
    {"title":"Biofertilizer production","text":"Rhizobium and Azotobacter inocula are scaled up before mass production."},
  ],
  keyPoints: [
    "Scale-up stages each increase volume by 10 to 100 times.",
    "Inoculum is taken in log phase; usual size 1 to 10 percent of volume.",
    "Fungi start from spores with a wetting agent and form pellets.",
    "A good inoculum shortens lag phase and lowers contamination risk.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Stock culture", '#3B82F6', "Frozen or freeze-dried pure cell vial.", "Revived on slant.", "Master or working stock.", "Purity check."),
      node('n1', 50, 74, 220, 40, "Shake flask", '#EF4444', "First liquid growth.", "Small volume on shaker.", "100 mL to 2 L.", "Medium similar to production."),
      node('n2', 50, 138, 220, 40, "Seed fermenter", '#F59E0B', "Larger controlled vessel.", "1 to 10 percent transfer in log phase.", "10 to 100 L.", "Aeration and pH controlled."),
      node('n3', 50, 202, 220, 40, "Inoculum fermenter", '#10B981', "Builds full inoculum.", "About 5 percent of final volume.", "About 1000 L.", "Short lag phase."),
      node('n4', 50, 266, 220, 40, "Production fermenter", '#8B5CF6', "Product is made here.", "Seeded with active cells.", "10000 L or more.", "Final stage."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Stock culture", text: "Frozen or freeze-dried pure cell vial. Revived on slant.", highlight: ['n0'] },
      { title: "Shake flask", text: "First liquid growth. Small volume on shaker.", highlight: ['n1'] },
      { title: "Seed fermenter", text: "Larger controlled vessel. 1 to 10 percent transfer in log phase.", highlight: ['n2'] },
      { title: "Inoculum fermenter", text: "Builds full inoculum. About 5 percent of final volume.", highlight: ['n3'] },
      { title: "Production fermenter", text: "Product is made here. Seeded with active cells.", highlight: ['n4'] },
    ],
  },
};
