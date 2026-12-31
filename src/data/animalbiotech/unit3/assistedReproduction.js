import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-assisted-reproduction",
  title: "Assisted Reproduction: AI, Superovulation, IVF, Embryo Transfer, Sexing and Cryopreservation",
  summary: "How breeding is speeded up and improved using gametes and embryos.",
  what: "Assisted reproductive technologies raise the number of offspring from superior animals. Artificial insemination (AI) places semen into the female tract with an instrument. Semen is collected from a bull with an artificial vagina (or electroejaculation), checked for motility and count, diluted in an extender such as egg-yolk citrate or Tris, and frozen with glycerol as cryoprotectant in straws stored in liquid nitrogen at minus 196 degrees Celsius; frozen semen allows one bull to father thousands of calves (Polge, 1949, found glycerol protects sperm). Superovulation uses hormones to make a donor cow release many eggs: FSH (or eCG, also called PMSG) is given in decreasing doses over several days, followed by prostaglandin F2 alpha to end the corpus luteum and bring on oestrus. Multiple ovulation and embryo transfer (MOET) combines these steps: the donor is superovulated and inseminated, the uterus is flushed about seven days later, embryos are graded under a microscope, and good embryos are transferred, fresh or frozen, to recipient cows whose cycle was synchronised with prostaglandin or a progesterone device. In vitro fertilisation (IVF) takes oocytes from living cows by ultrasound-guided ovum pick-up or from slaughterhouse ovaries, matures them in vitro (IVM), fertilises with capacitated sperm (IVF) and grows the embryos in culture (IVC) to the blastocyst stage; ICSI injects a single sperm. Sexing of sperm uses the fact that the X chromosome carries more DNA than the Y: sperm are stained with Hoechst 33342 and sorted by flow cytometry to give about 90 percent of the chosen sex, and embryo sexing uses PCR for Y-specific sequences on a biopsy. Cryopreservation of gametes and embryos uses slow freezing or vitrification with cryoprotectants such as glycerol and ethylene glycol and storage at minus 196 degrees Celsius.",
  why: "These methods spread good genes quickly, keep genetic stock safe and make dairy and meat production more efficient.",
  history: [
    {"year":"1949","event":"Polge and colleagues find that glycerol protects fowl and bull sperm in freezing."},
    {"year":"1978","event":"Louise Brown, the first IVF baby, is born in England after work by Edwards and Steptoe."},
    {"year":"1981","event":"First calf produced from an embryo grown after in vitro fertilisation."},
  ],
  now: "Sexed semen, ovum pick-up with IVF and frozen embryos are widely used in dairy cattle and by Indian breeding programmes.",
  how: [
    "Collect semen, check it, dilute it in an extender with glycerol, and freeze it in straws in liquid nitrogen.",
    "Superovulate the donor with FSH and prostaglandin, then inseminate her at oestrus.",
    "Flush the donor uterus about day 7 with a catheter and collect the embryos.",
    "Grade embryos, keep them fresh or freeze them with ethylene glycol or glycerol.",
    "Synchronise recipient cows and transfer one embryo to each uterine horn on the correct side.",
    "For IVF: ovum pick-up, in vitro maturation, fertilisation with sperm, culture to blastocyst, then transfer.",
  ],
  production: [
    {"title":"Genetic improvement","text":"AI with proven bulls and MOET produce many calves from top cows and bulls, shortening the breeding cycle."},
    {"title":"Sex control","text":"Sexed semen gives mostly heifers for dairy farms and bull calves for beef, saving cost."},
    {"title":"Gene banks","text":"Frozen semen, oocytes and embryos conserve rare breeds and can be revived years later."},
  ],
  keyPoints: [
    "AI: semen from artificial vagina, extender, glycerol, straws at minus 196 degrees Celsius in liquid nitrogen.",
    "Superovulation: FSH or eCG (PMSG), then prostaglandin F2 alpha; MOET: flush day 7, grade, transfer to synchronised recipients.",
    "IVF steps: ovum pick-up, IVM, fertilisation, IVC; ICSI injects a single sperm.",
    "Sexing: X sperm has more DNA than Y; Hoechst 33342 staining and flow cytometry give about 90 percent accuracy; embryo sexing uses Y-specific PCR.",
    "Cryoprotectants: glycerol for semen, ethylene glycol or vitrification for embryos.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Semen collection", '#3B82F6', "Bull semen collected and checked.", "Artificial vagina; count, motility.", "Elite bull.", "Quality control before freezing."),
      node('n1', 50, 74, 220, 40, "Freezing and AI", '#EF4444', "Semen frozen then used for insemination.", "Extender plus glycerol; straw in liquid nitrogen; thaw and place in the uterus.", "0.25 mL straw.", "Know glycerol and minus 196 degrees Celsius."),
      node('n2', 50, 138, 220, 40, "Superovulation", '#F59E0B', "Donor cow releases many eggs.", "FSH or eCG doses, prostaglandin to bring oestrus.", "Donor cow with 8 to 10 embryos.", "Hormone names are asked often."),
      node('n3', 50, 202, 220, 40, "Embryo flushing", '#10B981', "Embryos washed out of the uterus.", "Catheter and flushing medium around day 7.", "Morula and blastocyst.", "Non-surgical in cattle."),
      node('n4', 50, 266, 220, 40, "Embryo transfer", '#8B5CF6', "Embryo placed in recipient.", "Synchronised recipient; fresh or frozen embryo.", "Calf born to surrogate cow.", "Recipient only gives birth."),
      node('n5', 50, 330, 220, 40, "IVF and sexing", '#3B82F6', "Embryos and sperm made outside the body.", "Ovum pick-up, IVM, IVF, IVC; flow sorting X and Y.", "Sexed semen.", "Sexing depends on DNA content difference."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Semen collection", text: "Bull semen collected and checked. Artificial vagina; count, motility.", highlight: ['n0'] },
      { title: "Freezing and AI", text: "Semen frozen then used for insemination. Extender plus glycerol; straw in liquid nitrogen; thaw and place in the uterus.", highlight: ['n1'] },
      { title: "Superovulation", text: "Donor cow releases many eggs. FSH or eCG doses, prostaglandin to bring oestrus.", highlight: ['n2'] },
      { title: "Embryo flushing", text: "Embryos washed out of the uterus. Catheter and flushing medium around day 7.", highlight: ['n3'] },
      { title: "Embryo transfer", text: "Embryo placed in recipient. Synchronised recipient; fresh or frozen embryo.", highlight: ['n4'] },
      { title: "IVF and sexing", text: "Embryos and sperm made outside the body. Ovum pick-up, IVM, IVF, IVC; flow sorting X and Y.", highlight: ['n5'] },
    ],
  },
};
