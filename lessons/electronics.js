// Electronics, Sensors and Wiring (FRC)
// Wire sizes are from the 2026 robot rules (R622). Update them when the 2027 manual
// is published at Kickoff on January 9, 2027. Systemcore replaces the roboRIO in 2027.
window.TRAINING_LESSON = {
  certificateTitle: "FRC Electronics, Sensors & Wiring",
  goals: [
    "Trace power from the battery to a motor.",
    "Match wire size to breaker size.",
    "Make a crimp that survives a match.",
    "Route, protect and label wires so that anyone can fix them.",
    "Choose the right sensor for a job.",
    "Troubleshoot in an order that finds the problem quickly."
  ],

  lessons: [
    {
      id: "power", title: "Where the power goes", minutes: 6,
      blocks: [
        { type: "text", html: "<p>If you can trace the power, you can find most problems.</p><p class=\"lesson-chain\">Battery → Main breaker → Power distribution → Breaker → Motor controller → Motor</p>" },
        { type: "cards", items: [
          { title: "Battery", image: "Components/battery.jpg", alt: "12-volt FRC battery", html: "12 volts, and enough current to be dangerous." },
          { title: "Main breaker", image: "Components/main-breaker.png", alt: "Main breaker", html: "The robot's off switch. It must be easy to reach." },
          { title: "Power distribution", image: "Components/pdps.png", alt: "Power distribution devices", html: "Splits the power into protected circuits." },
          { title: "Robot controller", image: "Components/controllers.png", alt: "FRC robot controllers", html: "Runs our code. For 2027 this is <strong>Systemcore</strong>, which replaces the roboRIO." },
          { title: "Radio", image: "Components/radio.png", alt: "Robot radio", html: "Links the robot to the field and the Driver Station." },
          { title: "Motor controllers", image: "Components/motor-controllers.png", alt: "Several motor controllers", html: "Give each motor the power that our code asks for." }
        ] },
        { type: "text", html: "<p>The controllers talk to each other on the <strong>CAN bus</strong>: one pair of twisted yellow and green wires that runs from device to device. Every device of the same type needs its own ID number.</p>" },
        { type: "order", id: "power-1", prompt: "Put the power path in order.",
          steps: [
            "Battery",
            "Main breaker",
            "Power distribution",
            "Branch circuit breaker",
            "Motor controller",
            "Motor"
          ],
          hint: "Everything has to pass through the main shutoff before it splits.", explain: "When a motor is dead, walk this path until the power stops." },
        { type: "question", id: "power-2", prompt: "One motor is dead and everything else works. Where do you look first?",
          options: [
            { text: "Its breaker, wires and controller", correct: true },
            { text: "The battery and the main breaker", why: "If they had failed, everything would be off." },
            { text: "The radio", why: "The other motors are getting commands just fine." }
          ], explain: "Start where that motor's path splits off from the rest." },
        { type: "image", src: "5041/kuruk-pdh.jpg", alt: "REV Power Distribution Hub with orange WAGO levers, numbered channels and a CAN terminator switch", caption: "The power distribution hub on Kuruk. Each channel has a number. Big levers at the bottom take the battery wires." },
        { type: "question", id: "power-3", prompt: "Look at the photo. What do the yellow and green levers near the top connect?",
          options: [
            { text: "The CAN bus", correct: true },
            { text: "The battery", why: "That's the two big levers, marked + and −." },
            { text: "A motor", why: "Motors get power from the red and black numbered channels." }
          ], explain: "Yellow is CAN High, and green is CAN Low. The switch below it turns the end-of-line terminator on." }
      ]
    },
    {
      id: "wire", title: "Wire, breakers and crimps", minutes: 7,
      blocks: [
        { type: "text", html: "<p>Wire size is given in <strong>AWG</strong>. A <strong>smaller number means a thicker wire</strong>. Thicker wire carries more current without getting hot.</p>" },
        { type: "cards", items: [
          { title: "31–40 A breaker", html: "At least 12 AWG" },
          { title: "21–30 A breaker", html: "At least 14 AWG" },
          { title: "6–20 A breaker", html: "At least 18 AWG" },
          { title: "Battery to main breaker to power distribution", html: "At least 6 AWG" }
        ] },
        { type: "note", title: "Check this year's manual", html: "<p>These sizes are from the 2026 rules. Confirm them in the 2027 manual before inspection.</p>" },
        { type: "question", id: "wire-1", prompt: "Why does the wire have to match the breaker?",
          options: [
            { text: "The breaker has to trip before the wire overheats", correct: true },
            { text: "A thicker wire makes the motor run faster", why: "It wastes a little less voltage, but that isn't why." },
            { text: "The breaker won't fit on the wrong size of wire", why: "It may fit perfectly well. That's the danger." }
          ], explain: "The breaker protects the wire." },
        { type: "posters", items: [
          { image: "crimping.png", alt: "Diagram of a correct crimp", html: "Squeeze the metal barrel with the right tool, not just the plastic sleeve. Then pull on it, hard." }
        ] },
        { type: "order", id: "wire-2", prompt: "Make a good connection.",
          steps: [
            "Unplug the battery",
            "Pick a terminal that fits the wire and the screw",
            "Strip only as much insulation as you need",
            "Crimp the metal barrel with the right die",
            "Tug it firmly",
            "Label both ends"
          ],
          hint: "Safety comes first, and the label comes last.", explain: "If it fails in your hand, it would have failed in a match." },
        { type: "sort", id: "wire-3", prompt: "Good practice or trouble?", bins: ["Good", "Trouble"],
          items: [
            { text: "Stranded wire on a moving arm", bin: 0, why: "It bends without breaking." },
            { text: "18 AWG wire on a 40 A breaker", bin: 1, why: "It could overheat before the breaker trips." },
            { text: "A crimp that slides off when you tug it", bin: 1, why: "Redo it." },
            { text: "Battery terminals that are fully covered", bin: 0, why: "Covered terminals can't short out." },
            { text: "A few cut strands from stripping too deep", bin: 1, why: "Fewer strands carry less current. Strip it again." }
          ], explain: "Most electrical failures in a match are bad connections, not bad parts." }
      ]
    },
    {
      id: "route", title: "Route, protect and label", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "Too tight", image: "Wiring/slack-tight.png", alt: "A wire pulled too tight", html: "It pulls on the connector as the arm moves." },
          { title: "Just right", image: "Wiring/slack-controlled.png", alt: "A wire with controlled slack", html: "There's enough for full motion, and it's guided." },
          { title: "Too loose", image: "Wiring/slack-loose.png", alt: "A wire with too much slack", html: "It will find a chain to get caught in." }
        ] },
        { type: "list", title: "Protect it", items: [
          "Keep wires away from chains, gears, wheels and sharp edges.",
          "Put a <strong>grommet</strong> wherever a wire goes through a hole.",
          "Use <strong>split loom or sleeve</strong> where wires could rub.",
          "Use <strong>cable chain</strong> on elevators and arms.",
          "Don't crush CAN wires with a tight zip tie."
        ] },
        { type: "text", html: "<h3>Label it and write it down</h3><p>Label both ends of every important wire, and keep three lists: <strong>CAN IDs</strong>, <strong>breakers</strong> and <strong>sensor ports</strong>. Use the same names in the code. When the robot changes, the labels and lists change the same day.</p>" },
        { type: "image", src: "Wire-Label-Examples.png", alt: "Example of wire labels and a matching wiring table", caption: "Labels that match a wiring table." },
        { type: "question", id: "route-1", prompt: "You're running wires through a hole in an aluminum plate. What do you add?",
          options: [
            { text: "A grommet", correct: true },
            { text: "Electrical tape around the wire", why: "It wears through quickly at a sharp edge." },
            { text: "More slack, so that they can move", why: "Moving against the edge is what cuts them." }
          ], explain: "Bare metal edges cut insulation, and then the wire shorts to the frame." },
        { type: "text", html: "<h3>Kuruk's CAN list</h3>" },
        { type: "code", code: "ID       What                        Name in the code\n1-4      Shooter motors              Shooter\n5-6      Feeder motors               ShooterIntake\n7        Intake roller               FuelIntake\n8-9      Intake arm, left and right  FuelIntakeArm\n10-13    Drive motors                FL, BL, FR, BR\n14-17    Steering motors             FL, BL, FR, BR\n18-21    Wheel angle encoders        FL, BL, FR, BR\n30       Climber                     Climber" },
        { type: "question", id: "route-2", prompt: "In the pit, the front right wheel won't steer. Which device do you look for in the REV Hardware Client?",
          options: [
            { text: "ID 16", correct: true },
            { text: "ID 12", why: "That's the front right drive motor." },
            { text: "ID 20", why: "That's its encoder. It isn't a SPARK MAX, so it's not in that app." }
          ], explain: "14 is front left, 15 is back left, 16 is front right. A list saves you from guessing." },
        { type: "question", id: "route-3", prompt: "What's good about how Kuruk's IDs are numbered?",
          options: [
            { text: "Each group is together, and the corners are always in the same order", correct: true },
            { text: "Low numbers get more power, so the shooter goes first", why: "The number is only a name." },
            { text: "They're in the order that the motors were wired", why: "That order wouldn't help anyone later." }
          ], explain: "Compare it with Ursula: her front left corner was 4, 5 and 6, but her back left was 10, 11 and 15." },
        { type: "question", id: "route-4", prompt: "You move a motor controller to a different breaker at 8 p.m. What has to happen before you leave?",
          options: [
            { text: "Update the label and the breaker list", correct: true },
            { text: "Tell the person who did the wiring", why: "They may not be in the pit when it fails." },
            { text: "Nothing, if the robot still works", why: "Tomorrow someone will trust the old label." }
          ], explain: "An old label is worse than no label." }
      ]
    },
    {
      id: "sensors", title: "Sensors", minutes: 5,
      blocks: [
        { type: "cards", items: [
          { title: "Limit switch", html: "Something is touching it. Good for end stops." },
          { title: "Beam break", html: "Something is in the way. Good for “do we have the game piece?”" },
          { title: "Relative encoder", html: "How far it has turned since it was switched on." },
          { title: "Absolute encoder", html: "The actual angle, even after a restart." },
          { title: "Gyro", html: "Which way the robot is facing." },
          { title: "Camera", html: "Where a target is." }
        ] },
        { type: "note", title: "What 5041 has used", html: "<p>We've used <strong>limit switches</strong> and a <strong>navX gyro</strong>. In 2027, Systemcore has a gyro built in. The newest navX (navX3) has 2027 software. If we want to use an older navX, test it on Systemcore first.</p>" },
        { type: "sort", id: "sensors-1", prompt: "Which sensor fits?", bins: ["Limit switch", "Beam break", "Absolute encoder", "Gyro"],
          items: [
            { text: "Know the arm's angle as soon as the robot turns on", bin: 2, why: "It remembers the angle without homing." },
            { text: "Know that a game piece is inside", bin: 1, why: "The piece blocks the beam." },
            { text: "Stop the elevator at the bottom", bin: 0, why: "A switch marks the end of travel." },
            { text: "Drive straight and turn exactly 90°", bin: 3, why: "A gyro measures heading." }
          ], explain: "Pick the simplest sensor that answers the question." },
        { type: "question", id: "sensors-2", prompt: "A sensor gives good readings on the bench and random ones on the robot. What do you check first?",
          options: [
            { text: "Whether it's mounted firmly and its wire is secure", correct: true },
            { text: "Whether the code has the right formula", why: "The formula worked on the bench." },
            { text: "Whether you need a more expensive sensor", why: "The same one just worked." }
          ], explain: "A sensor that moves gives you bad data." }
      ]
    },
    {
      id: "fix", title: "Finding the problem", minutes: 6,
      blocks: [
        { type: "text", html: "<p>When a robot doesn't work, don't swap parts at random. Go from simple and central to complex and local, and <strong>change one thing at a time</strong>.</p>" },
        { type: "order", id: "fix-1", prompt: "Nothing on the robot responds. Put the checks in order.",
          steps: [
            "Is the battery charged and plugged in?",
            "Is the main breaker on?",
            "Does the robot controller have power?",
            "Does the Driver Station show communication?",
            "Are all CAN devices visible?",
            "Does the mechanism move freely by hand?"
          ],
          hint: "Follow the power first, then the communication, then the device.", explain: "It takes about a minute, and it finds most problems." },
        { type: "text", html: "<h3>Brownouts</h3><p>When many motors pull hard, the battery voltage drops. If it drops too far, the controller cuts outputs to protect itself. That's a <strong>brownout</strong>. The robot stutters, then recovers.</p>" },
        { type: "question", id: "fix-2", prompt: "The robot stutters when it accelerates and lifts at the same time. The log shows voltage dips. What do you try first?",
          options: [
            { text: "A known good battery, tight terminals and current limits", correct: true },
            { text: "A new robot controller", why: "It's doing its job by protecting itself." },
            { text: "Rewriting the autonomous code", why: "The dips come from load, not from the routine." }
          ], explain: "Low voltage starts with the battery, the connections or too much current." },
        { type: "list", title: "Before every match", items: [
          "The battery is charged and strapped in. On our team, a <strong>black plug</strong> means charged, and a red plug means uncharged.",
          "Its terminals are tight and covered.",
          "No wires are loose or hanging.",
          "Every device shows up."
        ] },
        { type: "links", title: "References", items: [
          { text: "WPILib: control system hardware", url: "https://frcdocs.wpilib.org/en/stable/docs/controls-overviews/control-system-hardware.html" },
          { text: "REV ION documentation", url: "https://docs.revrobotics.com/docs/ion" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "power", prompt: "What does the main breaker do?",
        options: [
          { text: "Shuts off all power to the robot", correct: true },
          { text: "Protects one motor", why: "That's a branch breaker." },
          { text: "Sends commands to the motors", why: "That's the robot controller." }
        ], explain: "It has to be easy to reach in an emergency." },
      { id: "f2", lesson: "power", prompt: "What is the CAN bus for?",
        options: [
          { text: "Letting devices talk to each other", correct: true },
          { text: "Carrying power to the motors", why: "Its thin wires carry only signals." },
          { text: "Connecting the robot to the field", why: "The radio does that." }
        ], explain: "If one connection comes loose, several devices can disappear." },
      { id: "f3", lesson: "power", prompt: "Two motor controllers of the same type have the same CAN ID. What happens?",
        options: [
          { text: "They conflict, and you can't trust either one", correct: true },
          { text: "They share the work evenly", why: "They need their own IDs, and code to tell them to follow." },
          { text: "The second one picks a new ID by itself at startup", why: "It doesn't happen on its own." }
        ], explain: "Every device of a type needs a unique ID." },
      { id: "f4", lesson: "wire", prompt: "Which wire is thickest?",
        options: [
          { text: "6 AWG", correct: true },
          { text: "12 AWG", why: "It's thinner than 6." },
          { text: "18 AWG", why: "This is the thinnest of the three." }
        ], explain: "A lower number means thicker." },
      { id: "f5", lesson: "wire", prompt: "How do you check a crimp?",
        options: [
          { text: "Pull on it firmly", correct: true },
          { text: "See whether the motor runs", why: "A weak crimp can still work, until it shakes." },
          { text: "Look at the plastic sleeve", why: "The sleeve can hide a bad crimp." }
        ], explain: "If you can pull it off, so can a match." },
      { id: "f6", lesson: "wire", prompt: "Why do robots use stranded wire?",
        options: [
          { text: "It bends many times without breaking", correct: true },
          { text: "It costs less", why: "That isn't why." },
          { text: "It carries more voltage than solid wire does", why: "Voltage isn't the difference." }
        ], explain: "Solid wire cracks when it's bent again and again." },
      { id: "f7", lesson: "route", prompt: "Where do you need a grommet?",
        options: [
          { text: "Where a wire passes through a hole in metal", correct: true },
          { text: "On every zip tie", why: "Zip ties don't need one." },
          { text: "Inside a battery connector, around the contacts", why: "It doesn't go there." }
        ], explain: "It covers the sharp edge." },
      { id: "f8", lesson: "route", prompt: "What's the right amount of slack for a wire on an arm?",
        options: [
          { text: "Enough for full motion, held in a guided path", correct: true },
          { text: "As little as possible", why: "It will pull the connector out." },
          { text: "A lot of extra, so that it can never get tight anywhere", why: "It will get caught." }
        ], explain: "Move the arm through its full range and watch the wire." },
      { id: "f9", lesson: "route", prompt: "Which list helps most when a device goes missing in code?",
        options: [
          { text: "The CAN ID list", correct: true },
          { text: "The parts order list", why: "It doesn't say how devices are connected." },
          { text: "The match schedule", why: "It won't help you here." }
        ], explain: "It tells you what to look for, and where it is." },
      { id: "f10", lesson: "sensors", prompt: "Which sensor still knows its position after the power goes off?",
        options: [
          { text: "An absolute encoder", correct: true },
          { text: "A relative encoder", why: "It counts from zero each time." },
          { text: "A limit switch", why: "It only knows whether it's pressed." }
        ], explain: "No homing needed." },
      { id: "f11", lesson: "sensors", prompt: "What does a beam break tell you?",
        options: [
          { text: "Whether something is in its path", correct: true },
          { text: "How far away something is", why: "That's a distance sensor." },
          { text: "How fast the robot is moving", why: "Encoders tell you that." }
        ], explain: "It answers yes or no." },
      { id: "f12", lesson: "fix", prompt: "What do you check first when the whole robot is dead?",
        options: [
          { text: "The battery and main breaker", correct: true },
          { text: "The code", why: "Code can't run without power." },
          { text: "Each motor controller, one by one", why: "Start with what they all share." }
        ], explain: "Start with what everything depends on." },
      { id: "f13", lesson: "fix", prompt: "What is a brownout?",
        options: [
          { text: "The voltage drops so low that outputs are cut", correct: true },
          { text: "The battery gets too hot", why: "Heat can be a problem, but that isn't a brownout." },
          { text: "A breaker trips and stays off until you reset it", why: "A brownout usually recovers in a moment." }
        ], explain: "Too much current at once pulls the voltage down." },
      { id: "f14", lesson: "fix", prompt: "Why change only one thing at a time?",
        options: [
          { text: "So you know what fixed it", correct: true },
          { text: "Because the rules require it", why: "They don't." },
          { text: "Because two changes could cancel out", why: "It's possible, but the main reason is to learn the cause." }
        ], explain: "If you change three things, you still don't know the cause." }
    ]
  }
};
