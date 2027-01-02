// Gearing and Gearboxes (FRC)
// 14.5 degrees for FRC 20 DP gears: docs.wcproducts.com and andymark.com. 20 degrees in industry: McMaster-Carr.
// Gear pictures in shared/assets/frcdesign are from FRCDesign.org and are credited where they appear.
window.TRAINING_LESSON = {
  certificateTitle: "FRC Gearing & Gearboxes",
  goals: [
    "Work out simple and compound gear ratios.",
    "Predict what a ratio does to speed and torque.",
    "Choose between spur, shifting, right-angle and planetary gearboxes.",
    "Pick a ratio by starting from what the mechanism needs.",
    "Use DP and pressure angle to check that gears fit, and to space their shafts.",
    "Spot the design mistakes that wreck gearboxes."
  ],

  lessons: [
    {
      id: "basics", title: "What gears are used for", minutes: 8,
      blocks: [
        { type: "text", html: "<p>Most FRC motors spin at about 6,000 RPM and twist weakly. Almost nothing on a robot wants exactly that. A climber needs far more <strong>torque</strong>. A shooter may need even more <strong>speed</strong>.</p><p>Gears let you trade one for the other, so the same motor can do very different jobs.</p>" },
        { type: "cards", big: true, items: [
          { title: "Gear down for torque", image: "frcdesign/gear-reduction.jpg", alt: "A small 12-tooth gear driving a large 84-tooth gear", html: "A small gear drives a big one. Slower and stronger. Picture: <a href=\"https://www.frcdesign.org/learning-course/stage1/1b/gears/\" target=\"_blank\" rel=\"noopener\">FRCDesign.org</a>." },
          { title: "Gear up for speed", image: "frcdesign/gear-upduction.jpg", alt: "A 48-tooth gear driving a smaller 24-tooth gear", html: "A big gear drives a small one. Faster and weaker. Picture: <a href=\"https://www.frcdesign.org/learning-course/stage1/1b/gears/\" target=\"_blank\" rel=\"noopener\">FRCDesign.org</a>." }
        ] },
        { type: "list", title: "The same motor, different jobs", items: [
          "<strong>Climber:</strong> lifts the whole robot, so it's geared down a lot. It's slow, and that's fine.",
          "<strong>Arm:</strong> holds weight far from the shaft, so it's geared down a lot too.",
          "<strong>Drivetrain:</strong> needs some of both. Kuruk's wheels were geared down 8.14:1.",
          "<strong>Intake roller:</strong> has a light load and should grab quickly, so it's geared down only a little.",
          "<strong>Shooter:</strong> needs speed more than anything. Kuruk's was geared <strong>up</strong>."
        ] },
        { type: "question", id: "basics-use", prompt: "One motor lifts the robot. The same kind of motor spins a flywheel. How should you gear them?",
          options: [
            { text: "Down a lot for the climber, and little or up for the flywheel", correct: true },
            { text: "The same for both, because the motors are the same", why: "The motors match, but the jobs don't." },
            { text: "Up for the climber, and down a lot for the flywheel", why: "The climber would stall, and the flywheel would be too slow." }
          ], explain: "Start with the job: does it need torque or speed?" },
        { type: "text", html: "<h3>The parts of a gear train</h3>" },
        { type: "cards", items: [
          { title: "Driver (input)", html: "The gear on the motor or the stage before." },
          { title: "Driven (output)", html: "The gear that sends motion onward." },
          { title: "Idler", html: "A gear in between. It changes direction, but <strong>not</strong> the ratio." }
        ] },
        { type: "text", html: "<p class=\"lesson-chain\">Gear ratio = output teeth ÷ input teeth</p><p>A 12-tooth gear driving a 60-tooth gear is 60 ÷ 12 = <strong>5:1</strong>. The output turns 5 times slower, with about 5 times the torque, minus a little lost to friction.</p>" },
        { type: "image", src: "gearing/trade-off.png", alt: "Diagram of the trade between speed and torque in a gear pair" },
        { type: "calc", title: "Build a gear pair",
          intro: "The motor turns at 6,000 RPM and puts out 1 N·m. Change the teeth.",
          inputs: [
            { id: "a", label: "Input teeth", min: 10, max: 60, step: 2, value: 12 },
            { id: "b", label: "Output teeth", min: 10, max: 84, step: 2, value: 60 }
          ],
          outputs: [
            { label: "Ratio", digits: 2, unit: ": 1", calc: (v) => v.b / v.a },
            { label: "Output speed", unit: "RPM", calc: (v) => 6000 * v.a / v.b },
            { label: "Output torque", unit: "N·m", digits: 2, calc: (v) => v.b / v.a }
          ],
          say: (v) => v.b > v.a ? "Reduction: slower and stronger." : v.b < v.a ? "Overdrive: faster and weaker." : "1:1. Nothing changes except the direction.",
          note: "This ignores friction." },
        { type: "question", id: "basics-1", prompt: "A 14-tooth gear drives a 70-tooth gear. What is the ratio?",
          options: [
            { text: "5:1, slower and stronger", correct: true },
            { text: "5:1, faster and stronger", why: "You can't gain both. More torque costs speed." },
            { text: "1:5, slower and weaker", why: "Divide output by input: 70 ÷ 14." }
          ], explain: "70 ÷ 14 = 5." },
        { type: "question", id: "basics-2", prompt: "You add a 30-tooth idler between those two gears. What changes?",
          options: [
            { text: "The output turns the other way, and the ratio stays 5:1", correct: true },
            { text: "The ratio goes up, because there are more teeth", why: "The idler's teeth cancel out." },
            { text: "The output slows down by another 30 teeth", why: "Only the first and last gears set the ratio." }
          ], explain: "Idlers change direction and fill space. That's all." },
        { type: "image", src: "5041/kuruk-gears-18-72.jpg", alt: "Two large 72-tooth gears that both mesh with a small 18-tooth gear between them on our 2026 robot", caption: "Part of Kuruk's shooter. A motor turns each big gear, which has 72 teeth. Both big gears drive the small one in the middle, which has 18." },
        { type: "question", id: "basics-3", prompt: "Two motors turn the 72-tooth gears, and both drive the 18-tooth gear. What does the shooter get?",
          options: [
            { text: "Four times the motors' speed, with about one-quarter of each motor's torque", correct: true },
            { text: "One-quarter of the motors' speed, with about four times the torque", why: "That's a small gear driving a big one." },
            { text: "Eight times the motors' speed, because there are two motors", why: "Two motors add torque. They don't add speed." }
          ], explain: "18 ÷ 72 = 0.25, so it's geared up. The small gear turns 4 times for each turn of a big one. A second motor helps make up for the lost torque." },
        { type: "image", src: "5041/cad-gearbox-panel.jpg", alt: "CAD model of the same gearbox built into a plate", caption: "The same gears in CAD. We build gearboxes straight into our CNC-cut panels." }
      ]
    },
    {
      id: "compound", title: "Compound gear trains", minutes: 8,
      blocks: [
        { type: "text", html: "<p>One pair of gears can only do so much. For 6:1 with a 20-tooth input gear, the output gear would need 120 teeth. At the size we use, that's 6 inches across. For 60:1 it would be 5 feet.</p><p>A <strong>compound</strong> train splits the job into <strong>stages</strong>. The trick is the middle shaft, which holds <strong>two gears locked together</strong>. They have to turn at the same speed. So the big one receives the slowed-down motion, and the small one passes it on to be slowed down again.</p><p class=\"lesson-chain\">Total ratio = stage 1 × stage 2 × stage 3 …</p>" },
        { type: "image", wide: true, src: "gearing/compound-example.png", alt: "Compound gear train. Gear A, 26 teeth, drives gear B, 56 teeth. Gear C, 20 teeth, shares B's shaft and drives gear D, 56 teeth. The total ratio is about 6", caption: "B and C share the middle shaft. Everything else follows from that." },
        { type: "list", numbered: true, title: "Work it out", items: [
          "<strong>Stage 1: A drives B.</strong> 56 ÷ 26 = 2.15. At 6,000 RPM in, the middle shaft turns at about 2,790 RPM.",
          "<strong>The middle shaft.</strong> C is locked to B, so C also turns at 2,790 RPM. There's no ratio here, because they don't mesh with each other.",
          "<strong>Stage 2: C drives D.</strong> 56 ÷ 20 = 2.8. The output turns at about 995 RPM.",
          "<strong>Total.</strong> 2.15 × 2.8 = about <strong>6:1</strong>. The output is 6 times slower, with about 6 times the torque."
        ] },
        { type: "calc", title: "Build a two-stage gearbox",
          intro: "It starts with the gears in the picture. The motor turns at 6,000 RPM and puts out 1 N·m.",
          inputs: [
            { id: "a", label: "A, input", min: 10, max: 60, step: 2, value: 26, unit: "teeth" },
            { id: "b", label: "B, middle shaft", min: 10, max: 84, step: 2, value: 56, unit: "teeth" },
            { id: "c", label: "C, middle shaft", min: 10, max: 60, step: 2, value: 20, unit: "teeth" },
            { id: "d", label: "D, output", min: 10, max: 84, step: 2, value: 56, unit: "teeth" }
          ],
          outputs: [
            { label: "Stage 1", digits: 2, unit: ": 1", calc: (v) => v.b / v.a },
            { label: "Stage 2", digits: 2, unit: ": 1", calc: (v) => v.d / v.c },
            { label: "Total", digits: 2, unit: ": 1", calc: (v) => v.b / v.a * v.d / v.c },
            { label: "Middle shaft", unit: "RPM", calc: (v) => 6000 * v.a / v.b },
            { label: "Output", unit: "RPM", calc: (v) => 6000 * v.a / v.b * v.c / v.d },
            { label: "Output torque", unit: "N·m", digits: 1, calc: (v) => v.b / v.a * v.d / v.c }
          ],
          say: (v) => v.b === v.c ? "B and C are the same size, so they cancel out. This acts like an idler." : v.b / v.a * v.d / v.c > 20 ? "More than 20:1 from only four gears." : "Try to reach 20:1 without going over 84 teeth.",
          note: "This ignores friction. Each stage loses a little." },
        { type: "question", id: "compound-1", prompt: "Stage 1 is 4:1. Stage 2 is 5:1. What is the total?",
          options: [
            { text: "20:1", correct: true },
            { text: "9:1", why: "Stages multiply. They don't add." },
            { text: "5:1", why: "The first stage counts too." }
          ], explain: "4 × 5 = 20." },
        { type: "question", id: "compound-2", prompt: "A motor at 6,000 RPM goes through that 20:1 gearbox. How fast is the output?",
          options: [
            { text: "300 RPM", correct: true },
            { text: "120,000 RPM", why: "A reduction makes the output slower." },
            { text: "1,200 RPM", why: "That's only the second stage." }
          ], explain: "6,000 ÷ 20 = 300." },
        { type: "sort", id: "compound-3", prompt: "Compound train or idler?", bins: ["Compound", "Idler"],
          items: [
            { text: "Two gears are fixed to the same shaft", bin: 0, why: "That's what makes a compound train." },
            { text: "It only reverses the direction", bin: 1, why: "One gear in the middle, and the same ratio." },
            { text: "It makes a large reduction in a small space", bin: 0, why: "Each stage multiplies the last." },
            { text: "It fills the gap between two shafts", bin: 1, why: "An idler can reach across without changing the ratio." }
          ], explain: "Look at the middle shaft. One gear is an idler. Two gears make it compound." }
      ]
    },
    {
      id: "types", title: "Choosing a gearbox", minutes: 6,
      blocks: [
        { type: "cards", big: true, items: [
          { title: "Single-speed spur", image: "gearing/single-speed-gb.png", alt: "Single-speed gearbox", html: "Simple and reliable. Good for elevators, climbers and arms." },
          { title: "Shifting", image: "gearing/dual-gear.jpg", alt: "Two-speed shifting gearbox", html: "Two ratios: low for pushing, high for speed. Adds parts and complexity." },
          { title: "Right-angle", image: "gearing/90-gear.png", alt: "Right-angle gearbox", html: "Turns the motion 90°. Used in swerve modules and tight spaces. Alignment matters." },
          { title: "Planetary", image: "gearing/max-planetary.png", alt: "Planetary gearbox", html: "A lot of reduction in a small tube, with swappable stages. Needs support against side loads." }
        ] },
        { type: "sort", id: "types-1", prompt: "Which gearbox fits best?", bins: ["Spur", "Shifting", "Right-angle", "Planetary"],
          items: [
            { text: "A tank drive that needs both a sprint and a strong push", bin: 1, why: "Two ratios cover both jobs." },
            { text: "A swerve module that turns motion toward the wheel", bin: 2, why: "Bevel gears turn the motion 90°." },
            { text: "A prototype arm where you want to try several ratios", bin: 3, why: "You can swap planetary stages." },
            { text: "An elevator with one job and lots of space", bin: 0, why: "Simple is good when you have room." }
          ], explain: "Start with the simplest gearbox that does the job." },
        { type: "note", title: "Hold the output shaft", html: "<p>A planetary gearbox isn't built to carry a heavy sideways pull. Support the output shaft with a bearing on the far side, so that a chain or an arm doesn't bend it.</p>" },
        { type: "text", html: "<h3>Pick the ratio from the job</h3>" },
        { type: "order", id: "types-2", prompt: "Put the steps for choosing a ratio in order.",
          steps: [
            "Decide how fast the mechanism must move and what load it carries",
            "Pick a motor that has enough power",
            "Work out the ratio that gives the speed you need",
            "Check the current under load, and add reduction if it's high",
            "Test it, and keep spare gears to adjust"
          ],
          hint: "Begin with what the mechanism needs. The gears come later.", explain: "The mechanism sets the ratio, not the parts bin." }
      ]
    },
    {
      id: "teeth", title: "Tooth size and shape", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Two numbers tell you whether gears fit together: <strong>DP</strong> and <strong>pressure angle</strong>. Both are in the parts listing.</p><h3>DP is the size of the teeth</h3><p><strong>Diametral pitch</strong> is the number of teeth for each inch of the gear's pitch diameter. A <strong>lower</strong> DP means bigger, stronger teeth. Many FRC gears are <strong>20 DP</strong>.</p><p>The <strong>pitch circle</strong> runs through the middle of the teeth, where two gears meet. It's a little smaller than the outside of the gear.</p><p class=\"lesson-chain\">Pitch diameter = teeth ÷ DP</p>" },
        { type: "image", src: "gearing/pitch-circles.png", alt: "Two gears in mesh, with their pitch circles touching. The center distance runs from one center to the other", caption: "The two pitch circles just touch. That tells you how far apart to put the shafts: half of one pitch diameter plus half of the other." },
        { type: "calc", title: "Space two gears",
          intro: "Use this before you drill. The holes go this far apart.",
          inputs: [
            { id: "a", label: "First gear", min: 10, max: 84, step: 1, value: 20, unit: "teeth" },
            { id: "b", label: "Second gear", min: 10, max: 84, step: 1, value: 60, unit: "teeth" },
            { id: "p", label: "DP of both gears", min: 10, max: 32, step: 2, value: 20 }
          ],
          outputs: [
            { label: "First pitch diameter", unit: "in", digits: 3, calc: (v) => v.a / v.p },
            { label: "Second pitch diameter", unit: "in", digits: 3, calc: (v) => v.b / v.p },
            { label: "Center distance", unit: "in", digits: 3, calc: (v) => (v.a + v.b) / v.p / 2 }
          ],
          say: (v) => v.p < 20 ? "Bigger teeth: stronger, but the gears take up more room." : v.p > 20 ? "Smaller teeth: compact, but each tooth is weaker." : "20 DP, like most of the gears we use.",
          note: "Some teams add a few thousandths of an inch so that the gears don't run tight." },
        { type: "question", id: "teeth-1", prompt: "You have a 24-tooth gear and a 56-tooth gear, both 20 DP. How far apart are the shafts?",
          options: [
            { text: "2 inches", correct: true },
            { text: "4 inches", why: "That's both pitch diameters added. You need half of each." },
            { text: "80 inches", why: "That's the number of teeth. Divide by the DP, then by 2." }
          ], explain: "1.2 in and 2.8 in across. Half of each is 0.6 + 1.4 = 2." },
        { type: "text", html: "<h3>Pressure angle is the shape of the teeth</h3><p>It's the angle that one tooth pushes at on the next. The red lines in the picture show it. A bigger angle gives a tooth a wider base, so it's stronger, but it also pushes the two shafts apart harder.</p><p>Many 20 DP gears sold for FRC are <strong>14.5°</strong>. Many other gears in industry are <strong>20°</strong>. They look almost the same in your hand, so read the listing.</p>" },
        { type: "image", src: "gearing/pressure_angle_anamation.gif", alt: "Animation of gear teeth meshing at pressure angles of 10, 20 and 30 degrees. The teeth get wider at the base as the angle grows", caption: "Teeth at 10°, 20° and 30°. Look at how the base gets wider." },
        { type: "sort", id: "teeth-2", prompt: "Will they mesh?", bins: ["They mesh", "They don't"],
          items: [
            { text: "18 teeth, 20 DP, 14.5° with 72 teeth, 20 DP, 14.5°", bin: 0, why: "DP and angle both match. Tooth counts can differ." },
            { text: "20 teeth, 20 DP, 14.5° with 40 teeth, 32 DP, 14.5°", bin: 1, why: "The teeth are different sizes." },
            { text: "20 teeth, 20 DP, 20° with 60 teeth, 20 DP, 14.5°", bin: 1, why: "The teeth are the same size, but different shapes." },
            { text: "A steel and an aluminum gear, both 20 DP, 14.5°", bin: 0, why: "The material doesn't change the fit. Wear may differ." }
          ], explain: "Match the DP and the pressure angle. Everything else can be different." }
      ]
    },
    {
      id: "build", title: "Making a gearbox last", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Sometimes nothing off the shelf fits, so we design our own. Our 2026 robot Kuruk used a custom polycarbonate gearbox.</p>" },
        { type: "image", src: "gearbox.gif", alt: "Animation of a custom gearbox in CAD" },
        { type: "list", title: "What has to be right", items: [
          "<strong>Spacing.</strong> The shafts must be exactly the right distance apart. Too close and it binds. Too far and it skips.",
          "<strong>Matching gears.</strong> The tooth size (diametral pitch) and pressure angle must match.",
          "<strong>Support.</strong> Put bearings on both sides of a loaded gear.",
          "<strong>Retention.</strong> Nothing should be able to slide along the shaft.",
          "<strong>Access.</strong> You should be able to change a motor without taking the robot apart."
        ] },
        { type: "sort", id: "build-1", prompt: "What is the likely cause?", bins: ["Spacing", "No support", "Too fast a ratio"],
          items: [
            { text: "The gears grind and get hot, even with no load", bin: 0, why: "They're probably too close together." },
            { text: "The output shaft is bent after one event", bin: 1, why: "It was carrying a load on one side only." },
            { text: "The breaker trips every time the arm lifts", bin: 2, why: "The motor is near stall. It needs more reduction." },
            { text: "The teeth skip under load, and the plates flex", bin: 0, why: "The shafts spread apart, so the teeth barely touch." }
          ], explain: "Look at the wear before you replace the part. It tells you what went wrong." },
        { type: "question", id: "build-2", prompt: "You have two gears that are both 20 DP, but one has a 14.5° pressure angle and the other 20°. Can you use them together?",
          options: [
            { text: "No. The pitch and the pressure angle both have to match", correct: true },
            { text: "Yes. Only the pitch matters", why: "The teeth are shaped differently, so they'll wear and bind." },
            { text: "Yes, if you leave a bit more space", why: "Extra space won't change the tooth shape." }
          ], explain: "Same pitch and same pressure angle, every time." },
        { type: "links", title: "Go deeper", items: [
          { text: "FRCDesign.org: gears", url: "https://www.frcdesign.org/learning-course/stage1/1b/gears/" },
          { text: "ReCalc: gear and mechanism calculators", url: "https://www.reca.lc/" },
          { text: "FRCDesign.org handbook", url: "https://www.frcdesign.org/design-handbook/" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "basics", prompt: "How do you find a simple gear ratio?",
        options: [
          { text: "Output teeth ÷ input teeth", correct: true },
          { text: "Input teeth ÷ output teeth", why: "That flips it. A reduction should come out above 1." },
          { text: "Output teeth × input teeth", why: "Multiplying is for stages, not for teeth." }
        ], explain: "Driven over driver." },
      { id: "f2", lesson: "basics", prompt: "A 20-tooth gear drives a 60-tooth gear. What happens to torque?",
        options: [
          { text: "It's about three times higher", correct: true },
          { text: "It's about three times lower", why: "That would be true if the big gear drove the small one." },
          { text: "It stays the same", why: "Only a 1:1 ratio does that." }
        ], explain: "60 ÷ 20 = 3, minus friction." },
      { id: "f3", lesson: "basics", prompt: "What does an idler gear change?",
        options: [
          { text: "The direction", correct: true },
          { text: "The ratio", why: "Its teeth cancel out." },
          { text: "The torque", why: "Not without changing the ratio." }
        ], explain: "It's a go-between." },
      { id: "f4", lesson: "basics", prompt: "What do you give up for more torque?",
        options: [
          { text: "Speed", correct: true },
          { text: "Battery voltage", why: "More reduction usually lowers the current, which helps the battery." },
          { text: "Strength", why: "The gears have to be strong enough, but that isn't the trade." }
        ], explain: "Torque up, speed down." },
      { id: "f17", lesson: "basics", prompt: "A shooter's motor drives a 72-tooth gear, and that drives an 18-tooth gear. Why build it that way?",
        options: [
          { text: "The flywheel needs more speed than the motor gives", correct: true },
          { text: "The flywheel needs more torque than the motor gives", why: "A big gear driving a small one cuts the torque." },
          { text: "The motor needs to turn the other way", why: "Any pair of gears would do that." }
        ], explain: "It's geared up: 4 times the speed for about one-quarter of the torque." },
      { id: "f15", lesson: "teeth", prompt: "A 20 DP gear has 40 teeth. What is its pitch diameter?",
        options: [
          { text: "2 inches", correct: true },
          { text: "20 inches", why: "Divide the teeth by the DP. Don't read off the DP." },
          { text: "½ inch", why: "That's the DP divided by the teeth." }
        ], explain: "40 ÷ 20 = 2." },
      { id: "f16", lesson: "teeth", prompt: "What has to match for two gears to mesh well?",
        options: [
          { text: "The DP and the pressure angle", correct: true },
          { text: "The number of teeth and the material", why: "Different tooth counts are the whole point, and materials can differ." },
          { text: "The bore and the outside diameter", why: "Those can be different on each gear." }
        ], explain: "One sets the size of the teeth, and the other sets their shape." },
      { id: "f5", lesson: "compound", prompt: "A gearbox has 3:1, 4:1 and 5:1 stages. What is the total?",
        options: [
          { text: "60:1", correct: true },
          { text: "12:1", why: "Multiply, don't add." },
          { text: "5:1", why: "All three stages count." }
        ], explain: "3 × 4 × 5." },
      { id: "f6", lesson: "compound", prompt: "You need 25:1. Which is the most sensible way?",
        options: [
          { text: "Two 5:1 stages", correct: true },
          { text: "One gear with 25 times the teeth", why: "It would be enormous." },
          { text: "A 5:1 stage and a 20:1 stage", why: "That makes 100:1." }
        ], explain: "5 × 5 = 25, and both stages are compact." },
      { id: "f7", lesson: "compound", prompt: "What makes a train “compound”?",
        options: [
          { text: "Two gears share a shaft", correct: true },
          { text: "It has more than two gears", why: "A train with idlers can have many gears." },
          { text: "It has a shifter", why: "That's a shifting gearbox." }
        ], explain: "The shared shaft links the stages." },
      { id: "f8", lesson: "types", prompt: "Which gearbox changes ratio while the robot is driving?",
        options: [
          { text: "Shifting", correct: true },
          { text: "Planetary", why: "You can change its stages, but only in the pit." },
          { text: "Right-angle", why: "It changes direction, not ratio." }
        ], explain: "Low gear to push, high gear to sprint." },
      { id: "f9", lesson: "types", prompt: "What is the main advantage of a planetary gearbox?",
        options: [
          { text: "A lot of reduction in a small space", correct: true },
          { text: "It handles side loads better than others", why: "Side loads are its weak spot." },
          { text: "It never needs grease or care", why: "All gearboxes need checking." }
        ], explain: "Compact, and the stages swap easily." },
      { id: "f10", lesson: "types", prompt: "Which one is common in swerve modules?",
        options: [
          { text: "Right-angle bevel gears", correct: true },
          { text: "Two-speed shifters", why: "Most swerve modules have one ratio." },
          { text: "Worm gears only", why: "Bevel gears are the usual choice." }
        ], explain: "The motion has to turn toward the wheel." },
      { id: "f11", lesson: "types", prompt: "What should decide your gear ratio?",
        options: [
          { text: "The speed and load that the mechanism needs", correct: true },
          { text: "The gears that we have in the bin", why: "They may not suit the job." },
          { text: "The highest speed the motor can reach", why: "Top speed is useless if the motor stalls." }
        ], explain: "Work back from the job." },
      { id: "f12", lesson: "build", prompt: "What happens if two gears are mounted slightly too far apart?",
        options: [
          { text: "The teeth can skip or wear quickly", correct: true },
          { text: "They run cooler and last longer", why: "Shallow contact puts all the load on the tooth tips." },
          { text: "The ratio changes a little", why: "The ratio depends only on teeth." }
        ], explain: "Spacing is precise for a reason." },
      { id: "f13", lesson: "build", prompt: "Why put a bearing on both sides of a loaded gear?",
        options: [
          { text: "To keep the shaft from bending", correct: true },
          { text: "To make the gearbox quieter", why: "It may, but that isn't why." },
          { text: "To raise the output torque", why: "Bearings don't change the ratio." }
        ], explain: "Support on both sides keeps the teeth lined up." },
      { id: "f14", lesson: "build", prompt: "A gear keeps sliding along its shaft. What's the real fix?",
        options: [
          { text: "Add a spacer, collar or clip that holds it", correct: true },
          { text: "Push it back before each match", why: "It will slide again, probably in a match." },
          { text: "Use a wider gear so it still touches", why: "That hides the problem." }
        ], explain: "Every part on a shaft needs something to stop it from moving." }
    ]
  }
};
