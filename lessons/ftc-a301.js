// Next Year's FTC Motors: the FIRST A301, Motioncore and Systemcore.
// Sources: FIRST blog posts of December 8 and 9, 2025 and September 23, 2026; REVLib A301 API
// (December 2026). Details can still change. Update after FIRST publishes the 2027-28 rules.
window.TRAINING_LESSON = {
  certificateTitle: "FTC A301 & New Control System",
  goals: [
    "Say what changes in the 2027–28 season, and what doesn't.",
    "Explain how one A301 can do a motor's job and a servo's job.",
    "Compare it with the Yellow Jackets and servos that we use now.",
    "Trace the new wiring.",
    "Decide what to buy, and what to wait for."
  ],

  lessons: [
    {
      id: "change", title: "What's changing, and when", minutes: 6,
      blocks: [
        { type: "note", warning: true, title: "These are plans, not rules yet", html: "<p>FIRST has shared a lot, but some details can still change. Check the current rules before you buy or build anything.</p>" },
        { type: "cards", items: [
          { title: "Systemcore", html: "The new robot controller. It replaces the Control Hub. FRC uses it from 2027." },
          { title: "Motioncore", html: "Gives out power and data. All the motors plug into it." },
          { title: "A301", html: "One small smart motor that replaces <strong>both</strong> motors and servos." },
          { title: "18-volt battery", html: "A power tool battery in a dock, instead of our 12-volt packs." }
        ] },
        { type: "text", html: "<p>Teams have three choices from the 2027–28 season:</p>" },
        { type: "cards", items: [
          { title: "Keep what we have", html: "Control Hub, Expansion Hub, Yellow Jackets and servos. Allowed through at least the <strong>2030–31</strong> season." },
          { title: "Hybrid", html: "Systemcore with our Expansion Hubs, 12-volt batteries and motors. Also allowed through at least 2030–31." },
          { title: "All new", html: "Systemcore, Motioncore, an 18-volt battery and <strong>only</strong> A301s." }
        ] },
        { type: "sort", id: "change-1", prompt: "Allowed on an all-new robot?", bins: ["Yes", "No"],
          items: [
            { text: "An A301 on each wheel", bin: 0, why: "It's made for that." },
            { text: "A goBILDA Yellow Jacket on the intake", bin: 1, why: "The A301 is the only motor allowed there." },
            { text: "A servo on the claw", bin: 1, why: "An A301 does that job." },
            { text: "An A301 that holds an arm at an angle", bin: 0, why: "It works as a servo too." }
          ], explain: "On the new system, everything that moves is an A301." },
        { type: "question", id: "change-2", prompt: "A parent asks, “Are all our motors useless next year?” What do you say?",
          options: [
            { text: "“No. We can use them for several more seasons with the hubs that we have.”", correct: true },
            { text: "“Yes. We have to buy all new ones by September.”", why: "The old system stays legal through at least 2030–31." },
            { text: "“No. We'll just plug them into Motioncore.”", why: "Motioncore is for A301s." }
          ], explain: "We have time to plan. That also makes a good fundraising goal." }
      ]
    },
    {
      id: "a301", title: "Meet the A301", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "Brushless", html: "No brushes to wear out, like the NEO motors in FRC." },
          { title: "Smart", html: "The motor controller is inside. It talks over CAN." },
          { title: "Knows its angle", html: "A built-in absolute encoder. It still knows where it is after a restart." },
          { title: "Swappable gearbox", html: "From about 100 to 6,000 RPM. The final list of ratios isn't out yet." },
          { title: "15-tooth spline shaft", html: "A new shape, so our 8 mm REX parts need an adapter." },
          { title: "About 30 watts", html: "FIRST says it's like the 550-size motors that teams use now." }
        ] },
        { type: "text", html: "<p>It has two ways of working:</p>" },
        { type: "cards", items: [
          { title: "As a motor", html: "Set a speed, and it spins. <em>Wheels, rollers, flywheels</em>" },
          { title: "As a servo", html: "Set an angle, and it goes there and holds. <em>Claws, wrists, hoods</em>" }
        ] },
        { type: "sort", id: "a301-1", prompt: "Motor or servo?", bins: ["As a motor", "As a servo"],
          items: [
            { text: "Spin an intake roller", bin: 0, why: "It just keeps turning." },
            { text: "Open a claw to 40°", bin: 1, why: "It goes to an angle." },
            { text: "Keep a flywheel at 4,000 RPM", bin: 0, why: "It holds a speed." },
            { text: "Tilt a shooter hood", bin: 1, why: "It has to hold its angle." },
            { text: "Drive a wheel", bin: 0, why: "It turns for as long as you want." }
          ], explain: "Same part, different job. You need fewer kinds of spares." },
        { type: "question", id: "a301-2", prompt: "Our robot has a turret that must face forward at INIT, because its encoder starts at zero. How could an A301 help?",
          options: [
            { text: "Its absolute encoder knows its angle as soon as it's switched on", correct: true },
            { text: "It's stronger, so it can turn faster", why: "That doesn't tell it where it is." },
            { text: "It doesn't need any gears", why: "It may still need them." }
          ], explain: "With gears between the motor and the turret, you still have to think. One turn of the turret can be several turns of the motor." }
      ]
    },
    {
      id: "compare", title: "Compare it with what we use", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "Yellow Jacket, 312 RPM", html: "24.3 kg·cm of stall torque. Brushed, 12 V, and heavy: about 437 grams. Its encoder starts from zero." },
          { title: "goBILDA servo", html: "Light and easy. Goes to an angle, but doesn't tell the code whether it got there." },
          { title: "A301", html: "Brushless, about 30 W at its peak. Smaller. Tells the code its speed, angle, current and temperature." }
        ] },
        { type: "calc", title: "How much power does a motor have?",
          intro: "Peak power is about ¼ × stall torque × top speed. Try our Yellow Jackets: 312 RPM has 24.3 kg·cm, 435 RPM has 18.7, and 223 RPM has 38.",
          inputs: [
            { id: "t", label: "Stall torque", min: 1, max: 70, step: 0.1, value: 24.3, unit: "kg·cm" },
            { id: "r", label: "Top speed", min: 100, max: 1700, step: 1, value: 312, unit: "RPM" }
          ],
          outputs: [{ label: "Peak power", unit: "W", digits: 1, calc: (v) => 0.25 * v.t * 0.0980665 * v.r * Math.PI / 30 }],
          say: () => "They all come out at about 20 W. A gearbox trades speed for torque, but it can't add power.",
          note: "FIRST lists the A301 at 30 W, and may limit it in software. Compare real tests when we have one." },
        { type: "question", id: "compare-1", prompt: "The 223 RPM and 435 RPM Yellow Jackets have nearly the same peak power. Why?",
          options: [
            { text: "The same motor is inside, with a different gearbox", correct: true },
            { text: "goBILDA rounded the numbers", why: "They really are close." },
            { text: "Speed doesn't affect power", why: "It does. So does torque." }
          ], explain: "The A301 will work the same way: one motor, and a gearbox for each job." },
        { type: "question", id: "compare-2", prompt: "You're designing a claw for next year. Today it uses a small servo. What do you check first?",
          options: [
            { text: "Whether an A301 fits, and what it weighs at the end of the arm", correct: true },
            { text: "Whether the A301 is strong enough", why: "It's much stronger than a small servo." },
            { text: "What color it is", why: "It won't matter." }
          ], explain: "An A301 is 38 × 28 × 81 mm. It's bigger than many servos, so you may want to put it near the pivot and use a belt or a linkage." }
      ]
    },
    {
      id: "wire", title: "Wiring and code", minutes: 6,
      blocks: [
        { type: "text", html: "<p class=\"lesson-chain\">18 V battery → Dock → Motioncore → A301s</p><p class=\"lesson-chain\">Motioncore → Systemcore (power and data)</p>" },
        { type: "cards", items: [
          { title: "One cable for each motor", html: "Power and data together, in one 4-pin plug. No separate encoder cable!" },
          { title: "20 ports", html: "One for each A301 or smart sensor." },
          { title: "3 encoder ports", html: "For dead wheels that track the robot's position." },
          { title: "18 volts", html: "Some of our 12-volt sensors will need a regulator." }
        ] },
        { type: "sort", id: "wire-1", prompt: "Does this problem go away?", bins: ["Mostly gone", "Still possible"],
          items: [
            { text: "An encoder cable plugged into the wrong port", bin: 0, why: "There's no separate encoder cable." },
            { text: "A plug that shakes loose in a match", bin: 1, why: "Support your cables, whatever the plug." },
            { text: "A wire caught in a chain", bin: 1, why: "Chains don't care which system you use." },
            { text: "Two servos that share power and get weak", bin: 0, why: "Each A301 has its own port." }
          ], explain: "Better parts help. Neat wiring still wins matches." },
        { type: "code", code: "// Early code from REV's library. The names may still change.\nA301 wrist = new A301(motioncorePort);\n\nwrist.setAbsolutePosition(0.25);     // a quarter turn, like a servo\nroller.setThrottle(0.8);             // 80% power, like a motor\nflywheel.setVelocity(3600);          // hold 3600 RPM" },
        { type: "question", id: "wire-2", prompt: "You want an A301 to act like a servo and turn 90°. What do you give it?",
          options: [
            { text: "An absolute position of 0.25", correct: true },
            { text: "A throttle of 90", why: "Throttle goes from −1 to 1, and it would just spin." },
            { text: "A velocity of 90", why: "That's 90 RPM. It would never stop." }
          ], explain: "It counts in turns. 90° is a quarter of a turn." },
        { type: "question", id: "wire-3", prompt: "Which of our skills carry over to the new system?",
          options: [
            { text: "Java, gear ratios, PID, and testing one thing at a time", correct: true },
            { text: "Only the names of the ports", why: "Those will change the most." },
            { text: "None. It's all new", why: "The hardware is new, but the ideas are the same." }
          ], explain: "That's why it's worth learning well now." }
      ]
    },
    {
      id: "plan", title: "Get ready", minutes: 4,
      blocks: [
        { type: "order", id: "plan-1", prompt: "Plan the change sensibly.",
          steps: [
            "Read the current rules, and see what's settled",
            "List what our robots use now",
            "Wait for prices and gearbox ratios",
            "Buy one A301, and test it on a practice stand",
            "Compare it with a Yellow Jacket, using the same load",
            "Decide: keep, hybrid or all new"
          ],
          hint: "Know the rules and what you have before you spend anything.", explain: "One test on a stand can save you from buying ten of the wrong thing." },
        { type: "question", id: "plan-2", prompt: "A sale has ten Yellow Jackets at half price. Should we buy them?",
          options: [
            { text: "Maybe. Decide how many more seasons we'll use the old system first", correct: true },
            { text: "Yes, because they'll be worth more later", why: "Fewer teams will want them each year." },
            { text: "No, because they're not allowed any more", why: "They are, through at least 2030–31." }
          ], explain: "The price is only good if you'll use them." },
        { type: "question", id: "plan-3", prompt: "What can you start designing for today?",
          options: [
            { text: "Mounts and shafts that can be swapped later", correct: true },
            { text: "A full robot around the A301's exact numbers", why: "Some of them may still change." },
            { text: "Nothing, until the rules come out", why: "Flexible parts are useful now too." }
          ], explain: "Bolt-on motor plates are easy to reprint." },
        { type: "links", title: "Read the source", items: [
          { text: "FIRST: Introducing the A301", url: "https://community.firstinspires.org/introducing-the-first-a301" },
          { text: "FIRST: control system update for FTC", url: "https://www.firstinspires.org/community-blog/control-system-update-first-tech-challenge-edition" },
          { text: "goBILDA: using the A301 with goBILDA", url: "https://www.gobilda.com/blog/using-the-first-a301-with-gobilda/" },
          { text: "REV: A301 code reference", url: "https://codedocs.revrobotics.com/java/com/revrobotics/spark/a301" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "change", prompt: "When can FTC teams start to compete with the new system?",
        options: [
          { text: "The 2027–28 season", correct: true },
          { text: "This season", why: "It isn't ready for FTC yet." },
          { text: "The 2030–31 season", why: "The old system is allowed until at least then." }
        ], explain: "FRC starts one season earlier." },
      { id: "f2", lesson: "change", prompt: "Which motors are allowed on an all-new robot?",
        options: [
          { text: "Only the A301", correct: true },
          { text: "Any motor with a CAN port", why: "Only the one." },
          { text: "A301s and Yellow Jackets together", why: "Not on the all-new system." }
        ], explain: "If you want Yellow Jackets, keep the old system or go hybrid." },
      { id: "f3", lesson: "change", prompt: "What does “hybrid” mean?",
        options: [
          { text: "Systemcore with our Expansion Hubs, motors and 12-volt batteries", correct: true },
          { text: "A robot that runs on two batteries at the same time", why: "It still uses one." },
          { text: "One A301 and one servo on each arm", why: "That isn't what it means." }
        ], explain: "A new brain with the old muscles." },
      { id: "f4", lesson: "a301", prompt: "What two jobs can one A301 do?",
        options: [
          { text: "A motor's and a servo's", correct: true },
          { text: "A motor's and a battery's", why: "It needs power from Motioncore." },
          { text: "A camera's and a motor's", why: "It can't see." }
        ], explain: "Spin, or go to an angle." },
      { id: "f5", lesson: "a301", prompt: "What does an absolute encoder remember?",
        options: [
          { text: "Its angle, even after the robot restarts", correct: true },
          { text: "How many matches it has played", why: "It doesn't count those." },
          { text: "The last program that you ran", why: "That's in the controller." }
        ], explain: "No need to start at zero." },
      { id: "f6", lesson: "a301", prompt: "Our 8 mm REX parts don't fit the A301's shaft. What do you need?",
        options: [
          { text: "An adapter, or parts for a 15-tooth spline", correct: true },
          { text: "A hammer", why: "Please don't." },
          { text: "A bigger motor", why: "The shaft would still be a spline." }
        ], explain: "goBILDA says that it will offer adapters." },
      { id: "f7", lesson: "compare", prompt: "What does a gearbox do to a motor's peak power?",
        options: [
          { text: "Leaves it about the same", correct: true },
          { text: "Doubles it, if the ratio is high enough", why: "No gearbox can add power." },
          { text: "Removes most of it, whatever the ratio", why: "It loses a little to friction." }
        ], explain: "It trades speed for torque." },
      { id: "f8", lesson: "compare", prompt: "What can an A301 tell your code that a plain servo can't?",
        options: [
          { text: "Where it really is", correct: true },
          { text: "What color the game piece is", why: "It's a motor, not a camera." },
          { text: "How long is left in the match", why: "It doesn't know." }
        ], explain: "You can check that it got there." },
      { id: "f9", lesson: "wire", prompt: "How many cables does each A301 need?",
        options: [
          { text: "One", correct: true },
          { text: "Two: one for power and one for the encoder", why: "They're in the same cable." },
          { text: "Three, like a NEO", why: "The controller is inside, so it doesn't need those." }
        ], explain: "One plug for power and data." },
      { id: "f10", lesson: "wire", prompt: "What do the A301s plug into?",
        options: [
          { text: "Motioncore", correct: true },
          { text: "Systemcore", why: "It gets its power and data from Motioncore." },
          { text: "The battery", why: "Never straight into the battery." }
        ], explain: "It has 20 ports." },
      { id: "f11", lesson: "wire", prompt: "An A301's absolute position is set to 0.5. How far is that?",
        options: [
          { text: "Half a turn", correct: true },
          { text: "Half a degree", why: "It counts in turns." },
          { text: "50% power", why: "That would be a throttle of 0.5." }
        ], explain: "180 degrees." },
      { id: "f12", lesson: "plan", prompt: "What's the smartest first purchase?",
        options: [
          { text: "One A301, to test", correct: true },
          { text: "Enough for all three robots", why: "Prices and ratios aren't all known yet." },
          { text: "None, ever", why: "You'll want to know how it behaves." }
        ], explain: "Test first, then plan." },
      { id: "f13", lesson: "plan", prompt: "Where do you check whether something here has changed?",
        options: [
          { text: "FIRST's own pages and the season's rules", correct: true },
          { text: "An old video by another team", why: "It may be out of date." },
          { text: "This module only", why: "We update it, but FIRST decides." }
        ], explain: "The rules always win." }
    ]
  }
};
