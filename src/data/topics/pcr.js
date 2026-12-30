export default {
  id: 'pcr',
  title: 'Polymerase Chain Reaction (PCR)',
  summary: 'Copying a specific DNA segment millions of times in a few hours.',

  what: 'The polymerase chain reaction, or PCR, is a laboratory method that makes many copies of a chosen piece of DNA in a tube. Two short primers mark the start and end of the region, and a heat-stable DNA polymerase copies it. The mixture is heated and cooled again and again in a machine called a thermocycler. Each cycle roughly doubles the amount of target DNA.',

  why: 'Scientists often have only a tiny amount of DNA, from a crime scene, a patient swab or an ancient sample, which is too little to study. PCR makes billions of copies of one chosen region so it can be detected, sequenced or cloned.',

  history: [
    { year: '1983', event: 'Kary Mullis conceives the idea of repeated primer-extension cycles while working at Cetus Corporation.' },
    { year: '1985', event: 'First PCR results published (Saiki et al.), using a heat-sensitive polymerase that had to be added fresh every cycle.' },
    { year: '1988', event: 'Heat-stable Taq polymerase (from Thermus aquaticus) is adopted, making automated thermocyclers possible.' },
    { year: '1993', event: 'Kary Mullis shares the Nobel Prize in Chemistry.' },
    { year: '1990s', event: 'Real-time (quantitative) PCR lets scientists measure DNA amount as the reaction runs.' },
    { year: '2020', event: 'RT-qPCR becomes the standard test for detecting SARS-CoV-2 worldwide.' },
  ],

  now: 'PCR is used in hospital and diagnostic labs, forensic labs, agriculture and food-safety testing, research labs, and environmental monitoring.',

  how: [
    'Mix the ingredients: template DNA, two primers, dNTPs, Taq polymerase, buffer with Mg2+.',
    'Denaturation (about 95°C): heat separates the double-stranded DNA into single strands.',
    'Annealing (about 50–65°C): primers bind to their complementary sequences on each strand.',
    'Extension (about 72°C): Taq polymerase adds nucleotides to the primers, building new complementary strands.',
    'Repeat for 25–35 cycles. DNA doubles each cycle, so n cycles give about 2^n copies.',
    'Check the product by gel electrophoresis (or by fluorescence in qPCR).',
  ],

  production: [
    { title: 'Medical diagnostics', text: 'Detecting viruses and bacteria (COVID-19, TB, HIV viral load) and genetic disease mutations from patient samples.' },
    { title: 'Forensics and paternity', text: 'Amplifying STR regions to build DNA profiles from very small samples.' },
    { title: 'Food and agriculture', text: 'Testing for GMO content, pathogens in food, and species adulteration.' },
    { title: 'Enzyme manufacturing', text: 'Taq polymerase is produced industrially by recombinant expression in E. coli and sold in kit form.' },
  ],

  keyPoints: [
    'Needs template, two primers, dNTPs, a thermostable polymerase and Mg2+.',
    'Three steps per cycle: denature, anneal, extend.',
    'Amplification is exponential: about 2^n copies after n cycles.',
    'Primer design decides specificity.',
  ],

  // Dynamic diagram: see the "Diagram spec" section below
  diagram: {
    width: 320,
    height: 230,
    nodes: [
      { id: 'dna', type: 'rect', x: 100, y: 10, w: 120, h: 40, label: 'Template DNA\n(double strand)', color: '#3B82F6', info: 'What it is: The starting DNA containing the target region.\nHow: The sample is purified so that inhibitors are removed.\nExample: DNA from a swab.\nExam line: Only a tiny amount is needed.' },
      { id: 'den', type: 'rect', x: 8, y: 95, w: 92, h: 48, label: 'Denature\n95°C', color: '#EF4444', info: 'What it is: High heat breaks hydrogen bonds and separates the strands.\nHow: Heat breaks the hydrogen bonds between base pairs.\nExample: The first cycle often has a longer heating step.\nExam line: About 95 C.' },
      { id: 'ann', type: 'rect', x: 114, y: 95, w: 92, h: 48, label: 'Anneal\n50–65°C', color: '#F59E0B', info: 'What it is: Primers bind to the complementary sequence on each strand.\nHow: Short primers find matching sequences on each strand.\nExample: Temperature is chosen from primer melting temperature.\nExam line: About 50 to 65 C.' },
      { id: 'ext', type: 'rect', x: 220, y: 95, w: 92, h: 48, label: 'Extend\n72°C', color: '#10B981', info: 'What it is: Taq polymerase builds the new strand from the primer.\nHow: The enzyme adds dNTPs to the 3 prime end of each primer.\nExample: Taq copies roughly 1 kb per minute.\nExam line: 72 C, 5 prime to 3 prime.' },
      { id: 'copy', type: 'rect', x: 100, y: 180, w: 120, h: 40, label: '2 DNA copies\n(per cycle)', color: '#8B5CF6', info: 'What it is: Each cycle doubles the target DNA. Repeat 25–35 times.\nHow: Each new strand serves as a template in the next cycle.\nExample: 30 cycles give about a billion copies in theory.\nExam line: 2 to the power n.' },
    ],
    edges: [
      { from: 'dna', to: 'den' },
      { from: 'den', to: 'ann' },
      { from: 'ann', to: 'ext' },
      { from: 'ext', to: 'copy' },
    ],
    steps: [
      { title: 'Step 1: Start', text: 'We begin with template DNA containing the target region.', highlight: ['dna'] },
      { title: 'Step 2: Denaturation', text: 'Heating to about 95°C separates the two strands.', highlight: ['den'] },
      { title: 'Step 3: Annealing', text: 'Cooling lets primers bind to the single strands.', highlight: ['ann'] },
      { title: 'Step 4: Extension', text: 'Taq polymerase extends from the primers at 72°C.', highlight: ['ext'] },
      { title: 'Step 5: Result', text: 'One DNA molecule becomes two. The cycle repeats.', highlight: ['copy'] },
    ],
  },
};