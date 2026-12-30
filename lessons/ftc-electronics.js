// FTC Electronics and Wiring
// Port facts: ftc-docs.firstinspires.org and REV Control Hub documentation.
window.TRAINING_LESSON = {
  certificateTitle: "FTC Electronics & Wiring",
  goals: [
    "Name each part of the FTC control system.",
    "Plan ports and names so that wiring and code match.",
    "Wire it so that it survives a match and can be fixed.",
    "Find an electrical problem without guessing."
  ],

  lessons: [
    {
      id: "parts", title: "The control system", minutes: 5,
      blocks: [
        { type: "cards", items: [
          { title: "Control Hub", html: "The robot's brain. It runs your code and has 4 motor ports and 6 servo ports." },
          { title: "Expansion Hub", html: "Adds another 4 motor ports and 6 servo ports." },
          { title: "Battery", html: "12 volts. Everything starts here." },
          { title: "Main power switch", html: "Turns off the whole robot. It has to be easy to reach." },
          { title: "Driver Station", html: "The device that the drivers hold. It talks to the robot by Wi-Fi." },
          { title: "Encoder cable", html: "Tells the hub how far a motor has turned. It's separate from the motor's power." }
        ] },
        { type: "text", html: "<p>Each port number has a name in the <strong>robot configuration</strong>. Your code asks for that exact name.</p>" },
        { type: "code", code: "// The name in quotes must match the configuration exactly.\nDcMotor leftDrive = hardwareMap.get(DcMotor.class, \"leftDrive\");" },
        { type: "image", src: "5041/ftc-37123-hubs.jpg", alt: "The Control Hub and Expansion Hub on Team 37123's robot, with bundled motor and encoder wires", caption: "Team 37123's Control Hub and Expansion Hub. Each bundle is tied, and the cable to the turret is wrapped." },
        { type: "question", id: "parts-1", prompt: "The Driver Station says it can't find “leftDrive.” The motor is plugged in. What's the most likely cause?",
          options: [
            { text: "The name in the configuration doesn't match the code", correct: true },
            { text: "The motor is broken", why: "The hub can't tell whether a motor works. It only knows the name." },
            { text: "The battery is low", why: "The robot is on and running." }
          ], explain: "<code>leftDrive</code>, <code>LeftDrive</code> and <code>left_drive</code> are three different names." },
        { type: "question", id: "parts-2", prompt: "Your robot has 6 motors and 5 servos. What do you need?",
          options: [
            { text: "A Control Hub and an Expansion Hub", correct: true },
            { text: "Only a Control Hub", why: "It has 4 motor ports." },
            { text: "Two Control Hubs", why: "One robot uses one. Add an Expansion Hub." }
          ], explain: "The six motors don't fit on one hub. Check the manual for the season's limits too." }
      ]
    },
    {
      id: "wire", title: "Wire it to last", minutes: 6,
      blocks: [
        { type: "list", items: [
          "Mount hubs where they're protected but you can still reach the ports.",
          "Keep wires away from wheels, gears and moving arms.",
          "Leave enough slack for full motion, and hold it in place.",
          "Support wires near the plug, so that the plug doesn't take the pull.",
          "Label <strong>both ends</strong> with the same name that the code uses."
        ] },
        { type: "sort", id: "wire-1", prompt: "Will it last?", bins: ["Yes", "It will fail"],
          items: [
            { text: "A wire that's tight when the arm is up", bin: 1, why: "It will pull out of the port." },
            { text: "A connector held with a small clip or tie near the plug", bin: 0, why: "The support takes the strain." },
            { text: "A loose loop next to a chain", bin: 1, why: "The chain will catch it." },
            { text: "A label on both ends that says “liftMotor”", bin: 0, why: "Anyone can trace it." },
            { text: "Wires across a sharp metal edge", bin: 1, why: "The edge will cut the insulation. Cover it." }
          ], explain: "Move every mechanism through its full range and watch the wires." },
        { type: "text", html: "<h3>Three facts that save hours</h3>" },
        { type: "cards", items: [
          { title: "Servo ports share power", html: "0–1, 2–3 and 4–5 are pairs. Two strong servos on one pair can pull each other down." },
          { title: "Encoder ports differ", html: "On these hubs, ports 0 and 3 count fast encoders best. Use them for your fastest ones." },
          { title: "Cameras", html: "On a Control Hub, use the USB 3.0 port first, and secure the plug." }
        ] },
        { type: "question", id: "wire-2", prompt: "Two strong servos on ports 0 and 1 get weak when they move together. What do you try?",
          options: [
            { text: "Move one of them to a different pair", correct: true },
            { text: "Raise the servo position in the code", why: "They'd have to work harder with the same power." },
            { text: "Swap both servos for new ones", why: "New ones would share the same power." }
          ], explain: "Ports 0 and 1 share a supply. Try port 2 for one of them." },
        { type: "note", title: "Static electricity", html: "<p>Rolling on a foam field builds up a charge. A spark can make electronics reset or act strangely. Follow the <em>FIRST</em> guide on static, and keep bare wires away from the frame.</p>" }
      ]
    },
    {
      id: "fix", title: "Troubleshoot it", minutes: 6,
      blocks: [
        { type: "text", html: "<p>Don't start by rewriting code or swapping hubs. Change <strong>one thing at a time</strong>.</p>" },
        { type: "order", id: "fix-1", prompt: "One motor doesn't move. Put the checks in order.",
          steps: [
            "Is the battery charged and the switch on?",
            "Is the motor's plug fully in, at both ends?",
            "Is it in the port that the configuration says?",
            "Does the motor move in a simple test program?",
            "Does a different motor work on that same port?"
          ],
          hint: "Start with power, then plugs, then ports. Swap parts last.", explain: "The last test tells you whether it's the motor or the port." },
        { type: "sort", id: "fix-2", prompt: "Which test tells you more?", bins: ["Motor or cable", "Port or configuration"],
          items: [
            { text: "The motor works when you plug it into another port", bin: 1, why: "The motor is fine, so the first port or its setup isn't." },
            { text: "A different motor works on the same port", bin: 0, why: "The port is fine, so it's the first motor or cable." },
            { text: "No motor works on that port", bin: 1, why: "The port is what they share." },
            { text: "The motor fails on every port", bin: 0, why: "It follows the motor." }
          ], explain: "Swap one thing. See whether the problem moves with it." },
        { type: "question", id: "fix-3", prompt: "The whole robot shuts off when it hits another robot. Where do you look first?",
          options: [
            { text: "The battery plug, the switch and their wires", correct: true },
            { text: "The autonomous code", why: "A bump doesn't change code." },
            { text: "The motor that was running", why: "It wouldn't shut off everything." }
          ], explain: "A bump plus total power loss means a loose power connection." },
        { type: "question", id: "fix-4", prompt: "Telemetry shows the encoder at 0 while the motor spins. What do you check?",
          options: [
            { text: "The encoder cable", correct: true },
            { text: "The motor's power cable", why: "The motor is spinning, so it has power." },
            { text: "The battery", why: "Low power wouldn't zero just one reading." }
          ], explain: "Power and encoder are two separate cables." },
        { type: "links", title: "References", items: [
          { text: "FTC robot wiring guide", url: "https://ftc-docs.firstinspires.org/en/latest/robot_building/wiring_guide/wiring-guide.html" },
          { text: "REV Control Hub getting started", url: "https://docs.revrobotics.com/duo-control/control-hub-gs" }
        ] }
      ]
    },
    {
      id: "doc", title: "Write it down", minutes: 4,
      blocks: [
        { type: "text", html: "<p>Make a <strong>port map</strong>. Keep a copy in the pit. This is Team 37123's:</p>" },
        { type: "code", code: "Hub        Port      Name in code   Encoder?   What it does\nControl    Motor 0   frontLeft      optional   Front left wheel\nControl    Motor 1   frontRight     optional   Front right wheel\nControl    Motor 2   backLeft       optional   Back left wheel\nControl    Motor 3   backRight      optional   Back right wheel\nExpansion  Motor 0   turret         YES        Turns the turret\nExpansion  Motor 1   shooter        YES        Spins the flywheel\nExpansion  Motor 2   intake         no         Picks up balls\nExpansion  Motor 3   feeder         no         Pushes balls into the flywheel\nControl    USB       turretCam      -          Webcam on the turret" },
        { type: "question", id: "doc-1", prompt: "The intake has no encoder cable. Is that a mistake?",
          options: [
            { text: "No. It just runs, so the code never needs to count its turns", correct: true },
            { text: "Yes. Every motor needs one", why: "Only if the code uses it." },
            { text: "Yes, because it will run backward without one", why: "Direction is set in the code." }
          ], explain: "The turret and the shooter need one: one goes to an angle, and the other holds a speed." },
        { type: "question", id: "doc-2", prompt: "You swap two motor plugs during a repair, and the robot drives in circles. What would have prevented it?",
          options: [
            { text: "Labels that match the port map", correct: true },
            { text: "Longer wires", why: "They'd reach even more wrong ports." },
            { text: "Writing the code to expect it", why: "The code should be able to trust the wiring." }
          ], explain: "With labels, anyone can put it back the right way." },
        { type: "question", id: "doc-3", prompt: "When do you update the port map?",
          options: [
            { text: "As soon as a wire moves", correct: true },
            { text: "At the end of the season", why: "It would be wrong until then." },
            { text: "When someone has time", why: "That's usually never." }
          ], explain: "It takes 30 seconds now or 30 minutes later." }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "parts", prompt: "What runs your code on the robot?",
        options: [
          { text: "The Control Hub", correct: true },
          { text: "The Driver Station", why: "It starts and stops the program." },
          { text: "The Expansion Hub", why: "It adds ports." }
        ], explain: "It's the brain." },
      { id: "f2", lesson: "parts", prompt: "What does an Expansion Hub add?",
        options: [
          { text: "More motor, servo and sensor ports", correct: true },
          { text: "A second battery", why: "It shares the robot's battery." },
          { text: "Faster Wi-Fi", why: "It has nothing to do with that." }
        ], explain: "You need one when four motor ports aren't enough." },
      { id: "f3", lesson: "parts", prompt: "How does code find a motor?",
        options: [
          { text: "By its name in the configuration", correct: true },
          { text: "By its color", why: "The code can't see that." },
          { text: "By how far it is from the hub", why: "Distance doesn't matter." }
        ], explain: "Spell it exactly the same way." },
      { id: "f4", lesson: "parts", prompt: "What does an encoder cable carry?",
        options: [
          { text: "Information about how far the motor has turned", correct: true },
          { text: "Power for the motor, from the hub's battery port", why: "That's the thicker cable." },
          { text: "The Wi-Fi signal", why: "No." }
        ], explain: "It's how the robot measures motion." },
      { id: "f5", lesson: "wire", prompt: "Why support a wire near its plug?",
        options: [
          { text: "So that motion doesn't pull on the plug", correct: true },
          { text: "So the wiring looks neat when judges visit", why: "It does, but that isn't the main reason." },
          { text: "So the power flows faster", why: "It doesn't change that." }
        ], explain: "The clip takes the strain." },
      { id: "f6", lesson: "wire", prompt: "Which servo ports share power?",
        options: [
          { text: "0 and 1", correct: true },
          { text: "1 and 2", why: "They're in different pairs." },
          { text: "0 and 5", why: "They're in different pairs." }
        ], explain: "The pairs are 0–1, 2–3 and 4–5." },
      { id: "f7", lesson: "wire", prompt: "What should a wire label say?",
        options: [
          { text: "The same name that the code uses", correct: true },
          { text: "The name of the person who installed it", why: "It won't help you find the port." },
          { text: "“Motor”", why: "Which one?" }
        ], explain: "One name everywhere." },
      { id: "f8", lesson: "fix", prompt: "What do you check first when nothing turns on?",
        options: [
          { text: "The battery and the power switch", correct: true },
          { text: "The code", why: "It can't run without power." },
          { text: "Each servo, one at a time", why: "They all depend on the battery." }
        ], explain: "Start where the power starts." },
      { id: "f9", lesson: "fix", prompt: "You swap in a different motor, and it works on the same port. What was wrong?",
        options: [
          { text: "The first motor or its cable", correct: true },
          { text: "The port", why: "It just worked." },
          { text: "The configuration", why: "It just worked too." }
        ], explain: "The problem followed the motor." },
      { id: "f10", lesson: "fix", prompt: "Why change only one thing at a time?",
        options: [
          { text: "So you know which change fixed it", correct: true },
          { text: "Because parts are expensive", why: "They are, but that isn't the reason." },
          { text: "Because the hub can only handle one change", why: "It can handle more." }
        ], explain: "Otherwise you'll have the same mystery next week." },
      { id: "f11", lesson: "fix", prompt: "The camera stops working in the middle of matches. What's most likely?",
        options: [
          { text: "The USB plug is loose", correct: true },
          { text: "The field is too bright", why: "It might struggle, but it wouldn't disappear." },
          { text: "The camera has the wrong name", why: "Then it would never have worked." }
        ], explain: "Secure it, and give the cable some support." },
      { id: "f12", lesson: "doc", prompt: "What goes on a port map?",
        options: [
          { text: "Hub, port, name and job", correct: true },
          { text: "Only the hub's serial number", why: "It doesn't say what's plugged in." },
          { text: "The match schedule", why: "That's a different list." }
        ], explain: "Anyone should be able to rewire the robot from it." },
      { id: "f13", lesson: "doc", prompt: "Who should be able to read your port map?",
        options: [
          { text: "Everyone on the team", correct: true },
          { text: "Only the person who did the wiring", why: "What if they're away?" },
          { text: "Only mentors", why: "Students run the pit." }
        ], explain: "A robot that one person understands is a risk." }
    ]
  }
};
