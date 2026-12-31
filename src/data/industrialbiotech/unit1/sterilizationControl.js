import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-sterilization-control",
  title: "Sterilization, Process Control and Scale-up Summary",
  summary: "Keeping the culture pure, controlling the process and moving from lab to plant.",
  what: "Industrial fermentations must be free of contaminants, because a single foreign organism or phage can ruin a whole batch worth many thousands of dollars. The medium is sterilised by moist heat, usually in the reactor or in a continuous heat exchanger; batch sterilisation is typically about 121 degrees C for 15 to 30 minutes, while continuous high temperature short time (HTST) sterilisation uses about 140 degrees C for under a minute and spoils fewer nutrients. Air is sterilised by depth filters or membranes of about 0.2 micrometre pore size, and exhaust air is also filtered. The process is controlled by sensors, a controller and an actuator in a feedback loop: the sensor measures a variable such as temperature, pH, dissolved oxygen, foam level or agitation speed, the controller (often PID) compares it with the set point and the actuator, a valve or pump, corrects it. Acid and base pumps control pH, cooling water controls temperature, antifoam is added on a foam signal and agitation or air flow is adjusted for oxygen. Scale-up moves a process from a bench reactor of litres to a plant of cubic metres. No single rule fits every case, so a key criterion is kept constant, such as power per unit volume P/V, kLa, impeller tip speed or mixing time. For constant P/V in a geometrically similar turbulent stirred tank, P is proportional to N cubed times D to the fifth and V to D cubed, so P/V is proportional to N cubed times D squared and N2 = N1 times (D1 / D2) to the power two thirds. Example: D1 = 0.1 m and N1 = 600 rpm; for a tenfold larger diameter D2 = 1.0 m (volume 1000 times larger), N2 = 600 x 0.1 to the power 2/3 = 600 x 0.215 = about 129 rpm. Tip speed rises from 3.1 to 6.8 m per second, which shows why no scale-up rule keeps everything constant.",
  why: "Contamination and poor control are the two main causes of failed batches; scale-up decides if a lab success becomes a commercial product.",
  history: [
    {"year":"1940s","event":"Aseptic design of large aerated tanks makes deep-tank penicillin possible."},
    {"year":"1960s","event":"Sensors for pH and dissolved oxygen allow routine automatic control."},
    {"year":"1980s","event":"Computers and on-line monitoring bring supervisory control to plants."},
  ],
  now: "Process analytical technology (PAT) and software models are used for real-time control and scale-down studies.",
  how: [
    "Sterilise the medium and vessel with steam; HTST continuous sterilisation is used for large volumes.",
    "Pass the air through sterile filters and keep a positive pressure in the vessel.",
    "Fit sensors for temperature, pH, DO and foam to a controller with a set point.",
    "The controller sends signals to actuators such as acid pumps, cooling valves, antifoam pumps and the agitator.",
    "Scale up in steps (flask, bench, pilot, plant) and hold a chosen criterion constant, such as P/V.",
    "Worked scale-up: N2 = N1 x (D1 / D2) to the power 2/3, so 600 rpm at D = 0.1 m becomes about 129 rpm at D = 1.0 m.",
  ],
  production: [
    {"title":"Aseptic plants","text":"Pharma tanks use steam-in-place and sterile filtered air."},
    {"title":"pH control","text":"Acid and base pumps hold pH steady during amino acid or enzyme production."},
    {"title":"Scale-up","text":"Pilot plant runs reduce risk before building a commercial reactor."},
  ],
  keyPoints: [
    "Batch sterilisation is about 121 degrees C for 15 to 30 minutes; HTST is about 140 degrees C for a short time.",
    "Air filters have pores of about 0.2 micrometre.",
    "Control loop: sensor, controller (set point), actuator, process, feedback.",
    "Scale-up constant P/V: N2 = N1 (D1 / D2) to the power 2/3 for geometric similarity.",
    "Other scale-up criteria: kLa, tip speed, mixing time; they cannot all be held constant at once.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Sterilise medium", '#3B82F6', "Remove all life by heat.", "Steam batch or HTST.", "121 C for 15 to 30 min.", "Heat damages nutrients."),
      node('n1', 50, 74, 220, 40, "Sterile air", '#EF4444', "Filter the air supply.", "0.2 micrometre filters.", "Inlet and exhaust.", "Prevents contamination."),
      node('n2', 50, 138, 220, 40, "Sensors", '#F59E0B', "Measure the process.", "pH, DO, temperature, foam.", "pH probe.", "Feed the controller."),
      node('n3', 50, 202, 220, 40, "Controller", '#10B981', "Compare with set point.", "PID logic.", "Computer system.", "Decides the action."),
      node('n4', 50, 266, 220, 40, "Actuators", '#8B5CF6', "Make the correction.", "Pumps and valves.", "Acid pump or cooling valve.", "Closes the loop."),
      node('n5', 50, 330, 220, 40, "Scale-up", '#3B82F6', "Lab to plant.", "Keep P/V constant.", "600 rpm becomes 129 rpm.", "No single rule fits all."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Sterilise medium", text: "Remove all life by heat. Steam batch or HTST.", highlight: ['n0'] },
      { title: "Sterile air", text: "Filter the air supply. 0.2 micrometre filters.", highlight: ['n1'] },
      { title: "Sensors", text: "Measure the process. pH, DO, temperature, foam.", highlight: ['n2'] },
      { title: "Controller", text: "Compare with set point. PID logic.", highlight: ['n3'] },
      { title: "Actuators", text: "Make the correction. Pumps and valves.", highlight: ['n4'] },
      { title: "Scale-up", text: "Lab to plant. Keep P/V constant.", highlight: ['n5'] },
    ],
  },
};
