// FTC Motors, Servos and Motion Hardware
window.TRAINING_LESSON = {
  certificateTitle: "FTC Motors, Servos & Motion",
  goals: [
    "Choose a motor, a servo or a continuous-rotation servo.",
    "Use gears to trade speed for torque.",
    "Know what an encoder can and can't tell you.",
    "Protect motors and servos from stalling."
  ],

  lessons: [
    {
      id: "choose", title: "Motor or servo?", minutes: 5,
      blocks: [
        { type: "cards", items: [
          { title: "DC motor", html: "Spins as long as you want. Strong. Good for wheels, lifts, arms and intakes." },
          { title: "Servo", html: "Goes to an angle and holds it. Good for claws, latches and wrists." },
          { title: "Continuous-rotation servo", html: "Spins like a small motor. Good for light rollers. It doesn't know its angle." }
        ] },
        { type: "sort", id: "choose-1", prompt: "What would you use?", bins: ["DC motor", "Servo", "Continuous servo"],
          items: [
            { text: "A claw with two positions, open and closed", bin: 1, why: "It needs to go to known angles." },
            { text: "The drive wheels", bin: 0, why: "They need power and nonstop turning." },
            { text: "A small roller that nudges a light game piece", bin: 2, why: "It's light and it keeps spinning." },
            { text: "A lift that raises the whole claw", bin: 0, why: "It's a real load over a long distance." },
            { text: "A flap that locks or unlocks", bin: 1, why: "Two known positions." }
          ], explain: "Ask: does it spin, or does it go to a position? Then ask how heavy the job is." },
        { type: "question", id: "choose-2", prompt: "Your claw uses a continuous-rotation servo, and it never opens to the same spot. Why?",
          options: [
            { text: "It controls speed, not position", correct: true },
            { text: "The claw is too heavy for it", why: "It would be slow, but that isn't why the spot changes." },
            { text: "The battery is new", why: "A new battery doesn't do this." }
          ], explain: "Use a standard servo when you need the same angle each time." },
        { type: "image", src: "5041/cad-36378-gate-closed.jpg", alt: "A purple shooter with a gray servo that holds a red arm across the opening", caption: "A real servo job: on 36378's robot, the red arm is a gate for the shooter. One angle is closed, and another is open." },
        { type: "question", id: "choose-3", prompt: "Why is a servo a good choice for this gate?",
          options: [
            { text: "It only needs two angles, and it can hold each one", correct: true },
            { text: "It's the strongest part in the kit", why: "A geared motor is much stronger, but this arm is light." },
            { text: "It can keep spinning until every ball has gone through", why: "It goes to an angle and stops there." }
          ], explain: "In code it's two saved numbers, such as <code>GATE_CLOSED</code> and <code>GATE_OPEN</code>. The team finds them by testing." }
      ]
    },
    {
      id: "gears", title: "Speed and torque", minutes: 6,
      blocks: [
        { type: "text", html: "<p>Gears trade speed for torque. A small gear driving a big gear makes the output slower and stronger.</p><p class=\"lesson-chain\">Ratio = driven teeth ÷ driver teeth</p>" },
        { type: "calc", title: "Lift an arm",
          intro: "The arm is 12 inches long with 2 pounds at the end. The motor's gearbox turns at 312 RPM and can hold about 17 in·lb while running comfortably.",
          inputs: [
            { id: "a", label: "Driver gear", min: 12, max: 60, step: 4, value: 40, unit: "teeth" },
            { id: "b", label: "Driven gear", min: 12, max: 120, step: 4, value: 40, unit: "teeth" }
          ],
          outputs: [
            { label: "Ratio", unit: ": 1", digits: 2, calc: (v) => v.b / v.a },
            { label: "Arm speed", unit: "RPM", calc: (v) => 312 * v.a / v.b },
            { label: "Torque at the arm", unit: "in·lb", calc: (v) => 17 * v.b / v.a }
          ],
          say: (v) => 17 * v.b / v.a >= 24 ? "It can hold the arm level: that takes 12 × 2 = 24 in·lb." : "Not enough. Holding the arm level takes 12 × 2 = 24 in·lb.",
          note: "These are example numbers. Look up your own motor. A real arm also has its own weight and friction." },
        { type: "text", html: "<h3>Our motors: goBILDA Yellow Jackets</h3><p>They all have the same motor inside. The gearbox makes the difference.</p>" },
        { type: "cards", items: [
          { title: "1,150 RPM", html: "7.9 kg·cm. Fast rollers." },
          { title: "435 RPM", html: "18.7 kg·cm. Intakes, fast drivetrains." },
          { title: "312 RPM", html: "24.3 kg·cm. Our Strafer drivetrains and 37123's turret." },
          { title: "223 RPM", html: "38 kg·cm. Lifts." },
          { title: "117 RPM", html: "68.4 kg·cm. Arms." },
          { title: "6,000 RPM (no gearbox)", html: "1.47 kg·cm. Flywheels." }
        ] },
        { type: "text", html: "<p>1 kg·cm means that it can just hold 1 kilogram on an arm 1 centimeter long. That's the <strong>stall</strong> limit, so plan to use a quarter of it or less.</p>" },
        { type: "question", id: "gears-1", prompt: "You need a motor for a flywheel. Which Yellow Jacket fits?",
          options: [
            { text: "The 6,000 RPM one", correct: true },
            { text: "The 117 RPM one, because it has the most torque", why: "A flywheel needs speed. It would barely spin." },
            { text: "The 312 RPM one, because we have plenty", why: "You'd have to gear it up about 15 times." }
          ], explain: "Speed jobs get little or no gearbox. Heavy jobs get a big one." },
        { type: "question", id: "gears-2", prompt: "Your arm lifts slowly and the motor gets hot. What do you change first?",
          options: [
            { text: "Add gear reduction, or make the load lighter", correct: true },
            { text: "Tell the driver to push the stick harder", why: "The motor is already at its limit." },
            { text: "Use less reduction so it moves faster", why: "It would have even less torque, and get hotter." }
          ], explain: "Let the gears do some of the work." },
        { type: "question", id: "gears-3", prompt: "A 20-tooth gear drives a 60-tooth gear. What do you get?",
          options: [
            { text: "Three times the torque, one-third of the speed", correct: true },
            { text: "Three times the speed, one-third of the torque", why: "That's the big gear driving the small one." },
            { text: "Three times both", why: "You never get both." }
          ], explain: "60 ÷ 20 = 3." }
      ]
    },
    {
      id: "sense", title: "Encoders and limits", minutes: 5,
      blocks: [
        { type: "text", html: "<p>An <strong>encoder</strong> counts how far a motor has turned. With it, the robot can go to a height, hold a speed or notice that it's stuck.</p>" },
        { type: "sort", id: "sense-1", prompt: "Can the motor's encoder tell you this?", bins: ["Yes", "No"],
          items: [
            { text: "How far the motor has turned", bin: 0, why: "That's what it counts." },
            { text: "That the wheel slipped on the floor", bin: 1, why: "It counts the turning. It can't tell that the robot didn't move." },
            { text: "How fast the motor is spinning", bin: 0, why: "Counts over time give the speed." },
            { text: "That a belt skipped a tooth", bin: 1, why: "The motor turned as usual. The lift didn't." }
          ], explain: "It measures the motor, not the mechanism." },
        { type: "question", id: "sense-2", prompt: "Your lift starts at a different height each match, so its positions are off. What fixes it?",
          options: [
            { text: "Always start it at the bottom and zero the encoder there", correct: true },
            { text: "Guess the start height in the code", why: "It changes every match." },
            { text: "Raise all the positions by the same amount", why: "It helps once, then it's wrong again." }
          ], explain: "The encoder counts from wherever it was when you zeroed it." }
      ]
    },
    {
      id: "protect", title: "Don't cook the motor", minutes: 5,
      blocks: [
        { type: "text", html: "<p>A motor that's powered but can't turn is <strong>stalled</strong>. It pulls a lot of current and heats up fast. A servo that's pushing against a hard stop does the same.</p>" },
        { type: "list", title: "Protect it", items: [
          "Stop the motor in code before it reaches the end.",
          "Add a physical stop, but don't push into it.",
          "Use springs or elastic to help hold a heavy arm.",
          "Support the shaft, so that hits don't go into the gearbox.",
          "Feel for heat after a full practice match. Be careful, because it can burn."
        ] },
        { type: "sort", id: "protect-1", prompt: "Good for the motor or bad?", bins: ["Good", "Bad"],
          items: [
            { text: "A rubber band that helps lift the arm", bin: 0, why: "The motor has less to do." },
            { text: "A claw servo told to close past the game piece", bin: 1, why: "It stalls the whole time that it's holding." },
            { text: "A lift that stops in code just below the top", bin: 0, why: "It never hits the end." },
            { text: "A wheel bolted straight onto a long, unsupported shaft", bin: 1, why: "Each bump bends the shaft and strains the gearbox." }
          ], explain: "Hot, slow or buzzing means that something is stalled." },
        { type: "question", id: "protect-2", prompt: "Your claw servo buzzes and gets hot while it holds a game piece. What do you do?",
          options: [
            { text: "Set the closed position so it grips but isn't pushed far past", correct: true },
            { text: "Buy a stronger servo right away", why: "It would do the same thing with more force." },
            { text: "Turn the servo off while driving", why: "It would drop the game piece." }
          ], explain: "A bit of squeeze is enough. A soft pad helps too." },
        { type: "note", title: "Next year", html: "<p>From 2027–28, teams can also use a new system with one smart motor, the <strong>A301</strong>, for everything. We have a whole module on it.</p>" },
        { type: "links", title: "References", items: [
          { text: "Game Manual 0: hardware", url: "https://gm0.org/en/latest/docs/hardware-components/index.html" },
          { text: "REV DUO documentation", url: "https://docs.revrobotics.com/docs/duo" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "choose", prompt: "Which one goes to an angle and holds it?",
        options: [
          { text: "A standard servo", correct: true },
          { text: "A DC motor", why: "It spins. It needs an encoder and code to hold a spot." },
          { text: "A continuous-rotation servo", why: "It spins too." }
        ], explain: "Good for claws and latches." },
      { id: "f2", lesson: "choose", prompt: "What's best for drive wheels?",
        options: [
          { text: "DC motors", correct: true },
          { text: "Standard servos", why: "They only turn part of the way around." },
          { text: "Continuous-rotation servos", why: "They're too weak to move a robot." }
        ], explain: "They need power and nonstop motion." },
      { id: "f3", lesson: "choose", prompt: "What do you give up with a continuous-rotation servo?",
        options: [
          { text: "Knowing its angle", correct: true },
          { text: "The ability to reverse", why: "It can reverse." },
          { text: "The ability to change speed", why: "You can change its speed." }
        ], explain: "It's a tiny motor in a servo's body." },
      { id: "f4", lesson: "gears", prompt: "What does a bigger driven gear do?",
        options: [
          { text: "Makes the output slower and stronger", correct: true },
          { text: "Makes the output faster and stronger", why: "You can't have both." },
          { text: "Makes the motor turn backward", why: "Two gears always turn opposite ways, whatever the size." }
        ], explain: "That's a reduction." },
      { id: "f5", lesson: "gears", prompt: "An arm is twice as long, with the same weight at the end. How much torque does it need?",
        options: [
          { text: "Twice as much", correct: true },
          { text: "The same", why: "The weight is farther out." },
          { text: "Half as much", why: "A longer arm is harder to hold." }
        ], explain: "Torque is force times distance." },
      { id: "f6", lesson: "gears", prompt: "Your intake is strong but too slow. What could you try?",
        options: [
          { text: "Less gear reduction", correct: true },
          { text: "More gear reduction", why: "That makes it slower." },
          { text: "A longer wire", why: "It doesn't change the speed." }
        ], explain: "Trade some of the extra torque for speed." },
      { id: "f7", lesson: "sense", prompt: "What does an encoder count?",
        options: [
          { text: "How far the motor has turned", correct: true },
          { text: "How heavy the load is", why: "Not directly." },
          { text: "How far the robot is from the wall", why: "That's a distance sensor." }
        ], explain: "Turn counts into inches or degrees with some math." },
      { id: "f8", lesson: "sense", prompt: "Why can a wheel encoder be wrong about where the robot is?",
        options: [
          { text: "Wheels can slip", correct: true },
          { text: "Encoders only work in autonomous", why: "They work all the time." },
          { text: "The robot is too light", why: "It might slip more, but slipping is the cause." }
        ], explain: "The wheel turned, but the robot didn't move as far." },
      { id: "f9", lesson: "sense", prompt: "What does “zeroing” an encoder do?",
        options: [
          { text: "Sets the current spot as the starting point", correct: true },
          { text: "Turns the encoder off", why: "It keeps counting." },
          { text: "Moves the motor down to its lowest position", why: "You have to move it there yourself first." }
        ], explain: "Do it at the same place each time." },
      { id: "f10", lesson: "protect", prompt: "What is a stalled motor?",
        options: [
          { text: "One that has power but can't turn", correct: true },
          { text: "One that's spinning with no load", why: "That's free speed." },
          { text: "One that's unplugged", why: "That's just off." }
        ], explain: "It heats up quickly." },
      { id: "f11", lesson: "protect", prompt: "How can elastic help an arm?",
        options: [
          { text: "It carries part of the weight", correct: true },
          { text: "It makes the arm longer when it stretches", why: "That would make it harder." },
          { text: "It works as a sensor", why: "It can't measure anything." }
        ], explain: "The motor works less and stays cooler." },
      { id: "f12", lesson: "protect", prompt: "Where should a lift stop?",
        options: [
          { text: "In code, just before the physical end", correct: true },
          { text: "When it hits the top", why: "It stalls there each time." },
          { text: "When the driver sees it's at the top", why: "They'll be watching the field." }
        ], explain: "Keep the hard stop as a backup." },
      { id: "f13", lesson: "protect", prompt: "A gearbox output shaft bends after a hit. What's the best long-term fix?",
        options: [
          { text: "Support the shaft on both sides", correct: true },
          { text: "Use a faster motor", why: "It doesn't make the shaft stronger." },
          { text: "Tighten the wheel more", why: "The shaft would still bend." }
        ], explain: "Let the frame take the hit." }
    ]
  }
};
