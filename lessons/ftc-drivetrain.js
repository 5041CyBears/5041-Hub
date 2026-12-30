// Robot Design and Drivetrains (FTC)
window.TRAINING_LESSON = {
  certificateTitle: "FTC Robot Design & Drivetrains",
  goals: [
    "Choose a drivetrain by looking at the game first.",
    "Compare tank and mecanum drive.",
    "Work out how fast a robot will go.",
    "Build it square, balanced and easy to repair.",
    "Test it the way that it will be used."
  ],

  lessons: [
    {
      id: "game", title: "Start with the game", minutes: 5,
      blocks: [
        { type: "text", html: "<p>The drivetrain is what everything else sits on. If it's slow to line up or keeps breaking, the best claw in Iowa won't score.</p>" },
        { type: "image", src: "drivetrain/field-breakdown.png", alt: "Field diagram broken into zones and paths" },
        { type: "list", title: "Ask these before you pick wheels", items: [
          "How far do we drive in each trip?",
          "Do we need to line up sideways, again and again?",
          "Is there anything to climb or drive over?",
          "How much space do the other mechanisms need?"
        ] },
        { type: "sort", id: "game-1", prompt: "Could you test it?", bins: ["Yes", "No, too vague"],
          items: [
            { text: "“Drive from pickup to goal in under 4 seconds”", bin: 0, why: "You can time it." },
            { text: "“Be fast”", bin: 1, why: "How fast?" },
            { text: "“Play ten matches with no chain adjustment”", bin: 0, why: "You can count matches." },
            { text: "“Handle well”", bin: 1, why: "Two drivers would disagree." }
          ], explain: "Add a number, and it becomes a goal that you can check." },
        { type: "question", id: "game-2", prompt: "The game has you drive long, straight trips, with little lining up. What does that suggest?",
          options: [
            { text: "A simple, fast and reliable tank drive may be enough", correct: true },
            { text: "Mecanum, because sideways motion is always useful", why: "It costs motors and time, so make sure you need it." },
            { text: "The largest wheels that fit", why: "Wheel size comes after you choose the drive." }
          ], explain: "Match the drive to the trips you'll really make." }
      ]
    },
    {
      id: "types", title: "Kinds of drivetrain", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "Tank (differential)", image: "drivetrain/tank-drive.png", alt: "Diagram of a tank drivetrain", html: "Left side and right side. Simple, strong and easy to code. Can't slide sideways." },
          { title: "Mecanum", image: "drivetrain/mecanum-drive-directions.png", alt: "Diagram of the directions that a mecanum drive can move", html: "Angled rollers let it slide sideways. Needs four motors, and good weight balance." }
        ] },
        { type: "note", title: "What we use", html: "<p>All three of our FTC robots have a <strong>goBILDA Strafer</strong> chassis: four mecanum wheels, each with its own 312 RPM motor.</p>" },
        { type: "text", html: "<p><strong>X-drive</strong>, <strong>H-drive</strong> and <strong>tracks</strong> exist too. Pick them only if the game gives you a clear reason.</p>" },
        { type: "sort", id: "types-1", prompt: "Tank or mecanum?", bins: ["Tank", "Mecanum"],
          items: [
            { text: "Slides sideways to line up", bin: 1, why: "That's what the rollers do." },
            { text: "Can work with only two motors", bin: 0, why: "It leaves more motors for mechanisms." },
            { text: "Pushes well in a straight line", bin: 0, why: "Solid wheels grip better." },
            { text: "Every wheel needs its own motor", bin: 1, why: "Each wheel turns separately." },
            { text: "Drives badly if one corner is light", bin: 1, why: "All four wheels need to grip." }
          ], explain: "Mecanum gives you a new direction. It costs motors, grip and care." },
        { type: "question", id: "types-2", prompt: "You're a first-year team with six weeks, and you want a reliable autonomous. Where do you start?",
          options: [
            { text: "Tank drive, tested early", correct: true },
            { text: "Mecanum, because the top teams use it", why: "They've had years of practice with it." },
            { text: "An X-drive, to stand out to judges", why: "Judges like a good reason more than a rare drivetrain." }
          ], explain: "Get driving soon. You can change later if the game needs it." }
      ]
    },
    {
      id: "numbers", title: "Speed and force", minutes: 6,
      blocks: [
        { type: "text", html: "<p class=\"lesson-chain\">Speed = π × wheel diameter × wheel RPM ÷ 60</p>" },
        { type: "calc", title: "How fast will it go?",
          intro: "Try the wheel size and wheel speed. An FTC field is 12 feet across.",
          inputs: [
            { id: "d", label: "Wheel diameter", min: 2, max: 6, step: 0.1, value: 4, unit: "in" },
            { id: "r", label: "Wheel speed", min: 50, max: 600, step: 10, value: 300, unit: "RPM" }
          ],
          outputs: [
            { label: "Top speed", unit: "ft/s", digits: 1, calc: (v) => Math.PI * v.d * v.r / 60 / 12 },
            { label: "Time to cross the field", unit: "s", digits: 1, calc: (v) => 144 / (Math.PI * v.d * v.r / 60) }
          ],
          say: (v) => { const s = Math.PI * v.d * v.r / 720; return s > 7 ? "Very fast. It may be hard to control in a small space." : s < 3 ? "Slow, but strong and easy to control." : "A reasonable range. Let your drivers decide."; },
          note: "A real robot is slower. Weight, friction and a low battery all take some away." },
        { type: "cards", items: [
          { title: "More gear reduction", html: "More force, less top speed. Easier to control, and easier on the motors." },
          { title: "Less gear reduction", html: "More top speed, less force. Can overheat motors under load." }
        ] },
        { type: "question", id: "numbers-1", prompt: "You put larger wheels on, with the same motors and gears. What happens?",
          options: [
            { text: "Higher top speed, less push", correct: true },
            { text: "Higher top speed, more push", why: "You can't get both from the same motor." },
            { text: "The same speed, more ground clearance", why: "Clearance does go up, but so does speed." }
          ], explain: "A bigger wheel goes farther each turn, but with less force at the floor." },
        { type: "question", id: "numbers-2", prompt: "The wheels spin in place when you push another robot. Would stronger motors help?",
          options: [
            { text: "No. The wheels have run out of grip", correct: true },
            { text: "Yes. More torque always pushes harder", why: "Once wheels slip, extra torque only spins them faster." },
            { text: "Yes, but only with mecanum wheels", why: "They have less grip, so they slip sooner." }
          ], explain: "Better grip or more weight on the wheels would help. More torque won't." }
      ]
    },
    {
      id: "build", title: "Build it and prove it", minutes: 6,
      blocks: [
        { type: "list", title: "Build it to last", items: [
          "<strong>Square.</strong> Measure both diagonals of the frame. They should match.",
          "<strong>Balanced.</strong> Keep the heavy parts low and near the middle.",
          "<strong>Lined up.</strong> Wheels, chains and belts sit straight.",
          "<strong>Reachable.</strong> You can change a motor without taking the robot apart."
        ] },
        { type: "question", id: "build-1", multi: true, prompt: "Which of these make a robot drive straight more reliably?",
          options: [
            { text: "A square, stiff frame", correct: true },
            { text: "Even weight on the left and right", correct: true },
            { text: "Testing at the robot's final weight", correct: true },
            { text: "Putting the battery high on one corner", why: "It makes the robot tippy and uneven." }
          ], explain: "Fix the mechanics first. Code can't hide a crooked frame." },
        { type: "order", id: "build-2", prompt: "Put the tests in a sensible order.",
          steps: [
            "Check the frame, wheels and wiring by eye",
            "Drive forward, back and turn, slowly",
            "Run the real path from pickup to goal",
            "Drive for a full match with every mechanism running",
            "Check motor heat and loose bolts, and write down what you found"
          ],
          hint: "Start slow and simple. Then add speed, then load.", explain: "One good run is luck. Ten in a row is a drivetrain." },
        { type: "sort", id: "build-3", prompt: "What's the likely cause?", bins: ["Mechanical", "Code"],
          items: [
            { text: "It curves left even when pushed by hand", bin: 0, why: "The code isn't running." },
            { text: "It drives backward when you push the stick forward", bin: 1, why: "A motor direction is reversed." },
            { text: "One wheel clicks and gets hot", bin: 0, why: "Something is rubbing or misaligned." },
            { text: "It's too twitchy at low speed", bin: 1, why: "Shape the joystick input." }
          ], explain: "Turn it off and push it. If it still acts up, it's mechanical." },
        { type: "links", title: "See examples", items: [
          { text: "Game Manual 0: common mechanisms", url: "https://gm0.org/en/latest/docs/common-mechanisms/index.html" },
          { text: "goBILDA FTC kits", url: "https://www.gobilda.com/ftc-kits" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "game", prompt: "What should you decide before choosing a drivetrain?",
        options: [
          { text: "How the robot will play the game", correct: true },
          { text: "What color the wheels should be", why: "It doesn't score points." },
          { text: "Which team to copy", why: "Their plan may not be yours." }
        ], explain: "Strategy first." },
      { id: "f2", lesson: "game", prompt: "Which is the best requirement?",
        options: [
          { text: "“Line up at the goal in under 2 seconds”", correct: true },
          { text: "“Line up quickly”", why: "You can't check it." },
          { text: "“Use the best wheels”", why: "Best for what?" }
        ], explain: "Put a number on it." },
      { id: "f3", lesson: "types", prompt: "What can mecanum do that tank can't?",
        options: [
          { text: "Slide directly sideways", correct: true },
          { text: "Turn in place", why: "Tank can do that too." },
          { text: "Drive backward at full speed", why: "Every drivetrain can." }
        ], explain: "The angled rollers make it work." },
      { id: "f4", lesson: "types", prompt: "How many drive motors does mecanum need?",
        options: [
          { text: "Four", correct: true },
          { text: "Two", why: "Each wheel has to turn separately." },
          { text: "One for each side", why: "That's tank drive." }
        ], explain: "That leaves fewer for mechanisms." },
      { id: "f5", lesson: "types", prompt: "Why might a team choose tank drive?",
        options: [
          { text: "It's simple, strong and uses fewer motors", correct: true },
          { text: "It slides sideways better than mecanum does", why: "It can't slide sideways." },
          { text: "It doesn't need any code", why: "It still needs code." }
        ], explain: "Simple and reliable wins a lot of matches." },
      { id: "f6", lesson: "numbers", prompt: "What makes the robot's top speed go up?",
        options: [
          { text: "Faster wheels or bigger wheels", correct: true },
          { text: "A heavier robot", why: "That slows it down." },
          { text: "More gear reduction", why: "That lowers the speed." }
        ], explain: "Speed depends on diameter and RPM." },
      { id: "f7", lesson: "numbers", prompt: "What do you gain with more gear reduction?",
        options: [
          { text: "Pushing force and control", correct: true },
          { text: "Top speed", why: "You give that up." },
          { text: "Battery life for the whole season", why: "It may lower the current, but not like that." }
        ], explain: "Slower and stronger." },
      { id: "f8", lesson: "numbers", prompt: "Why is a real robot slower than the calculation?",
        options: [
          { text: "Friction, weight and battery voltage", correct: true },
          { text: "The formula is wrong", why: "It's right for an ideal robot." },
          { text: "The field is bigger than it looks", why: "It's 12 feet across." }
        ], explain: "Use the math to compare choices, then measure." },
      { id: "f9", lesson: "build", prompt: "How do you check that a frame is square?",
        options: [
          { text: "Measure both diagonals", correct: true },
          { text: "Look at it from above", why: "Your eye can miss a quarter inch." },
          { text: "See whether it drives fast", why: "A crooked frame can be fast." }
        ], explain: "Equal diagonals mean square corners." },
      { id: "f10", lesson: "build", prompt: "Where should the battery go?",
        options: [
          { text: "Low and near the center", correct: true },
          { text: "High, where it's easy to reach", why: "It makes the robot tippy." },
          { text: "On the side with the most space", why: "It should balance the robot." }
        ], explain: "It's one of the heaviest parts." },
      { id: "f11", lesson: "build", prompt: "Your robot curves when you push it with the power off. Where's the problem?",
        options: [
          { text: "In the mechanics", correct: true },
          { text: "In the autonomous code", why: "It isn't running." },
          { text: "In the gamepad", why: "It isn't connected to anything." }
        ], explain: "Look for a dragging wheel or a bent axle." },
      { id: "f12", lesson: "build", prompt: "When should you test with the real weight on the robot?",
        options: [
          { text: "Before the first event", correct: true },
          { text: "After the first event", why: "You'll find out in a match instead." },
          { text: "Never. An empty robot is close enough", why: "Extra weight changes everything." }
        ], explain: "Tape on some weight if the parts aren't ready." },
      { id: "f13", lesson: "build", prompt: "Why carry spare wheels and hubs?",
        options: [
          { text: "They wear out and get hit", correct: true },
          { text: "The rules require them", why: "They don't." },
          { text: "So you can change the robot's size", why: "That isn't the reason." }
        ], explain: "Fix it in minutes instead of missing a match." }
    ]
  }
};
