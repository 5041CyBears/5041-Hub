// FTC TeleOp Programming
window.TRAINING_LESSON = {
  certificateTitle: "FTC TeleOp Programming",
  goals: [
    "Turn joystick values into motor power.",
    "Program tank and mecanum driving.",
    "Make a button do one thing for each press.",
    "Keep mechanisms safe while drivers are in a hurry.",
    "Improve controls by listening to your drivers."
  ],

  lessons: [
    {
      id: "loop", title: "The driving loop", minutes: 5,
      blocks: [
        { type: "text", html: "<p>TeleOp repeats three steps many times a second: <strong>read</strong> the gamepad, <strong>decide</strong>, <strong>move</strong>.</p>" },
        { type: "code", code: "while (opModeIsActive()) {\n  double drive = -gamepad1.left_stick_y;     // forward is positive\n  double turn  =  gamepad1.right_stick_x;\n\n  double left  = drive + turn;\n  double right = drive - turn;\n\n  double max = Math.max(1.0, Math.max(Math.abs(left), Math.abs(right)));\n  leftDrive.setPower(left / max);\n  rightDrive.setPower(right / max);\n}" },
        { type: "question", id: "loop-1", prompt: "The stick is at full forward and full right turn. What are <code>left</code> and <code>right</code> before dividing by <code>max</code>?",
          options: [
            { text: "Left is 2, right is 0", correct: true },
            { text: "Left is 1, right is 1", why: "That's straight ahead, with no turn." },
            { text: "Left is 1, right is 0", why: "That's after dividing by <code>max</code>." }
          ], explain: "1 + 1 = 2, and 1 − 1 = 0. Power can't go past 1, so we divide both by the bigger one." },
        { type: "question", id: "loop-2", prompt: "Why divide <em>both</em> sides by <code>max</code>, not just the one that's too big?",
          options: [
            { text: "It keeps the turn the same shape", correct: true },
            { text: "It makes the robot go faster", why: "It can only lower the power." },
            { text: "Java needs both to be the same", why: "It doesn't." }
          ], explain: "Cut only one side, and the robot turns less than the driver asked for." },
        { type: "question", id: "loop-3", prompt: "You push forward and the robot spins in place. What's the likely cause?",
          options: [
            { text: "One side's motor direction needs to be reversed", correct: true },
            { text: "The turn stick is broken", why: "You're pushing the drive stick." },
            { text: "The battery is low", why: "It would drive slowly, but straight." }
          ], explain: "The motors on each side face opposite ways. Reverse one side with <code>setDirection</code>." }
      ]
    },
    {
      id: "feel", title: "Make it feel good", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "Deadband", html: "Ignore tiny stick movements, so the robot doesn't creep." },
          { title: "Curve", html: "Gentle near the center, full power at the edge." },
          { title: "Slow mode", html: "Hold a button to go slower for careful work." }
        ] },
        { type: "code", code: "double y = -gamepad1.left_stick_y;\nif (Math.abs(y) < 0.05) y = 0;           // deadband\ny = y * y * y;                           // curve that keeps the sign\nif (gamepad1.right_bumper) y = y * 0.4;  // slow mode" },
        { type: "calc", title: "Feel the curve",
          intro: "Move the stick, and compare a straight line with a cubed curve.",
          inputs: [{ id: "s", label: "Stick", min: 0, max: 1, step: 0.05, value: 0.5, unit: "" }],
          outputs: [
            { label: "No curve", unit: "%", calc: (v) => v.s * 100 },
            { label: "Cubed", unit: "%", digits: 1, calc: (v) => v.s * v.s * v.s * 100 },
            { label: "Cubed + slow mode", unit: "%", digits: 1, calc: (v) => v.s * v.s * v.s * 40 }
          ],
          say: (v) => v.s >= 0.95 ? "At the edge, the driver still gets full power." : "Half stick gives only 12.5% with the curve. That's easy to control.",
          note: "Your drivers may like a softer curve. Ask them." },
        { type: "question", id: "feel-1", prompt: "Why use <code>y * y * y</code> and not <code>y * y</code>?",
          options: [
            { text: "Squaring makes a negative number positive", correct: true },
            { text: "Cubing makes the robot faster", why: "At full stick, both give 1." },
            { text: "Java can't square a number", why: "It can." }
          ], explain: "With a plain square, pulling back would drive forward. Cubing keeps the minus sign." },
        { type: "sort", id: "feel-2", prompt: "What would you change?", bins: ["Deadband", "Slow mode", "Curve"],
          items: [
            { text: "The robot creeps when nobody touches the stick", bin: 0, why: "The stick doesn't rest at exactly zero." },
            { text: "The driver needs to place a piece exactly", bin: 1, why: "They choose when to slow down." },
            { text: "The robot jumps at the slightest touch", bin: 2, why: "Make the middle of the stick gentler." }
          ], explain: "Ask your driver what feels wrong before you change it." },
        { type: "text", html: "<h3>Mecanum</h3>" },
        { type: "code", code: "double y = -gamepad1.left_stick_y;     // forward\ndouble x =  gamepad1.left_stick_x;     // sideways\ndouble r =  gamepad1.right_stick_x;    // turn\n\ndouble max = Math.max(1, Math.abs(y) + Math.abs(x) + Math.abs(r));\nfrontLeft.setPower((y + x + r) / max);\nbackLeft.setPower((y - x + r) / max);\nfrontRight.setPower((y - x - r) / max);\nbackRight.setPower((y + x - r) / max);" },
        { type: "question", id: "feel-3", prompt: "You push the stick to the right, and the mecanum robot spins. What do you check first?",
          options: [
            { text: "Motor directions, and that each name is on the right wheel", correct: true },
            { text: "The wheels' brand", why: "It doesn't matter." },
            { text: "The curve", why: "It only changes how strong it is." }
          ], explain: "Test one wheel at a time. Also check that the rollers form an X when you look from above." }
      ]
    },
    {
      id: "press", title: "One press, one action", minutes: 6,
      blocks: [
        { type: "text", html: "<p>The loop runs many times while your thumb is still down. So a simple <code>if (gamepad1.a)</code> happens over and over.</p>" },
        { type: "code", code: "boolean clawOpen = false;\nboolean lastA = false;\n\nwhile (opModeIsActive()) {\n  boolean nowA = gamepad1.a;\n\n  if (nowA && !lastA) {              // true only at the moment you press\n    clawOpen = !clawOpen;\n    claw.setPosition(clawOpen ? OPEN : CLOSED);\n  }\n\n  lastA = nowA;                      // remember it for next time\n}" },
        { type: "question", id: "press-1", prompt: "Without the <code>lastA</code> check, what happens when the driver taps A?",
          options: [
            { text: "The claw flips open and closed many times", correct: true },
            { text: "It takes longer to open", why: "It would flip too fast to open properly." },
            { text: "Nothing, because a tap is too short", why: "The loop is much faster than a thumb." }
          ], explain: "Where it stops is just luck." },
        { type: "order", id: "press-2", prompt: "What happens on one tap?",
          steps: [
            "The driver presses A",
            "<code>nowA</code> is true and <code>lastA</code> is false, so the claw switches",
            "<code>lastA</code> becomes true",
            "The button is still down, so nothing more happens",
            "The driver lets go, and <code>lastA</code> becomes false"
          ],
          hint: "The action happens on the change, not while it's held.", explain: "It's called edge detection. Newer SDKs also have <code>gamepad1.aWasPressed()</code>." },
        { type: "sort", id: "press-3", prompt: "Hold or tap?", bins: ["Hold", "Tap"],
          items: [
            { text: "Run the intake", bin: 0, why: "It stops when you let go." },
            { text: "Open or close the claw", bin: 1, why: "One press switches it." },
            { text: "Slow mode for careful driving", bin: 0, why: "It ends when you let go." },
            { text: "Send the lift to its high position", bin: 1, why: "Press once, and it goes there." }
          ], explain: "“While I hold it” or “when I press it.” Ask the driver which one feels right." }
      ]
    },
    {
      id: "safe", title: "Safe and tested", minutes: 6,
      blocks: [
        { type: "code", code: "int pos = lift.getCurrentPosition();\ndouble power = -gamepad2.left_stick_y;\n\nif (power > 0 && pos >= TOP) power = 0;      // can't go past the top\nif (power < 0 && pos <= BOTTOM) power = 0;   // can't go past the bottom\n\nlift.setPower(power);\ntelemetry.addData(\"Lift\", pos);\ntelemetry.update();" },
        { type: "question", id: "safe-1", prompt: "Why does it check the direction as well as the position?",
          options: [
            { text: "So the driver can still move away from the limit", correct: true },
            { text: "So the lift goes up faster", why: "It doesn't change the speed." },
            { text: "So it works without an encoder", why: "It uses the encoder." }
          ], explain: "If you stop all motion at the top, the lift is stuck there." },
        { type: "question", id: "safe-2", prompt: "Someone adds <code>sleep(1000)</code> after opening the claw. What will the driver notice?",
          options: [
            { text: "They can't steer for a second", correct: true },
            { text: "The claw opens more slowly", why: "It opens just the same." },
            { text: "Nothing", why: "A second is a long time in a match." }
          ], explain: "The whole loop waits. Use a timer, and keep the loop running." },
        { type: "order", id: "safe-3", prompt: "Get new controls ready for a match.",
          steps: [
            "Try them with the wheels off the ground",
            "Drive slowly in an empty space",
            "Let the real drivers try",
            "Ask them what felt wrong",
            "Change one thing",
            "Freeze the code before the event"
          ],
          hint: "Blocks first, slow second, drivers third.", explain: "Write down the button map, and put it in the pit." },
        { type: "question", id: "safe-4", prompt: "The driver says, “It feels weird.” What do you ask?",
          options: [
            { text: "“When does it happen, and what did you expect?”", correct: true },
            { text: "“Can you get used to it?”", why: "Fix it instead." },
            { text: "“Weird how? The code is right.”", why: "It can be right and still hard to drive." }
          ], explain: "The driver is the one who uses it. Listen." },
        { type: "text", html: "<h3>One place for every number</h3><p>Team 37123 keeps all its names and tuning numbers in one file, <code>RobotConstants</code>. Nothing else has to change at an event.</p>" },
        { type: "code", code: "public static double DRIVE_DEADBAND   = 0.05;\npublic static double DRIVE_SLOW_SCALE = 0.35;   // left bumper: precision mode\npublic static double DRIVE_TURN_SCALE = 0.85;   // soften turning a little" },
        { type: "question", id: "safe-5", prompt: "The driver wants slow mode to be a bit faster. Where do you change it?",
          options: [
            { text: "<code>DRIVE_SLOW_SCALE</code>, in one place", correct: true },
            { text: "In every line that uses 0.35", why: "You'd miss one." },
            { text: "In the gamepad's settings", why: "It doesn't know about slow mode." }
          ], explain: "A number with a name can be found, explained and changed safely." },
        { type: "links", title: "References", items: [
          { text: "Game Manual 0: mecanum TeleOp", url: "https://gm0.org/en/latest/docs/software/tutorials/mecanum-drive.html" },
          { text: "Game Manual 0: using gamepads", url: "https://gm0.org/en/latest/docs/software/tutorials/gamepad.html" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "loop", prompt: "What are the three steps of the driving loop?",
        options: [
          { text: "Read, decide, move", correct: true },
          { text: "Start, wait, stop", why: "That's an OpMode, not the loop." },
          { text: "Build, load, run", why: "That's how code gets onto the robot." }
        ], explain: "Many times a second." },
      { id: "f2", lesson: "loop", prompt: "Why divide by <code>max</code>?",
        options: [
          { text: "To keep power between −1 and 1", correct: true },
          { text: "To make both sides exactly equal", why: "They stay different if you're turning." },
          { text: "To save battery", why: "It isn't for that." }
        ], explain: "And it keeps the turn the same shape." },
      { id: "f3", lesson: "loop", prompt: "How do you fix a motor that runs backward?",
        options: [
          { text: "<code>setDirection</code>, once, near the start", correct: true },
          { text: "A minus sign in every line that uses it", why: "You'll forget one." },
          { text: "Swap it for a new motor", why: "It isn't broken." }
        ], explain: "Then positive always means forward." },
      { id: "f4", lesson: "feel", prompt: "What does a deadband do?",
        options: [
          { text: "Ignores tiny stick movements", correct: true },
          { text: "Stops the robot at the wall", why: "That needs a sensor." },
          { text: "Turns the gamepad off", why: "It stays on." }
        ], explain: "It stops the creeping." },
      { id: "f5", lesson: "feel", prompt: "What does a cubed curve do?",
        options: [
          { text: "Makes small stick moves gentler", correct: true },
          { text: "Lowers the top speed", why: "Full stick is still full power." },
          { text: "Removes the need for practice", why: "Sadly not." }
        ], explain: "Fine control in the middle, full power at the edge." },
      { id: "f6", lesson: "feel", prompt: "What can a mecanum robot do with the left stick to the side?",
        options: [
          { text: "Slide sideways", correct: true },
          { text: "Turn in place", why: "That's the right stick in our code." },
          { text: "Tip over", why: "It shouldn't." }
        ], explain: "That's the x value." },
      { id: "f7", lesson: "press", prompt: "Why remember the button's last value?",
        options: [
          { text: "To act only at the moment that it's pressed", correct: true },
          { text: "To count the matches", why: "No." },
          { text: "To make the button react faster when you tap it", why: "It doesn't." }
        ], explain: "Now pressed, and not pressed before." },
      { id: "f8", lesson: "press", prompt: "What's best for running an intake?",
        options: [
          { text: "Hold the button to run it", correct: true },
          { text: "Tap once for each turn of the roller", why: "That's a lot of tapping." },
          { text: "Always on", why: "You can't let go of a piece." }
        ], explain: "Let go, and it stops." },
      { id: "f9", lesson: "press", prompt: "What does <code>clawOpen = !clawOpen</code> do?",
        options: [
          { text: "Switches between true and false", correct: true },
          { text: "Always makes it false", why: "It depends on what it was." },
          { text: "Checks whether the claw is open", why: "It changes the value." }
        ], explain: "<code>!</code> means not." },
      { id: "f10", lesson: "safe", prompt: "Where should lift limits be?",
        options: [
          { text: "In the code, for every direction of travel", correct: true },
          { text: "In the driver's memory, after lots of practice", why: "They're busy." },
          { text: "Only in autonomous", why: "Drivers can break it too." }
        ], explain: "Keep the hard stops as well." },
      { id: "f11", lesson: "safe", prompt: "Why avoid <code>sleep()</code> in TeleOp?",
        options: [
          { text: "The driver loses control while it waits", correct: true },
          { text: "It isn't allowed in Java programs for robots", why: "It is." },
          { text: "It resets the encoder", why: "It doesn't." }
        ], explain: "Use a timer." },
      { id: "f12", lesson: "safe", prompt: "Where do you test new driving code first?",
        options: [
          { text: "With the wheels off the ground", correct: true },
          { text: "In a match", why: "That's the worst place for a surprise." },
          { text: "In a hallway, where there's lots of space", why: "Never do that." }
        ], explain: "Put it on blocks." },
      { id: "f13", lesson: "safe", prompt: "Who decides whether the controls are good?",
        options: [
          { text: "The drivers who will use them", correct: true },
          { text: "The programmer who wrote the code", why: "They don't drive in the match." },
          { text: "The judges", why: "They won't be driving." }
        ], explain: "Give them a turn every week." }
    ]
  }
};
