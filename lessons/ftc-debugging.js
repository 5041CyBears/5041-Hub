// Debugging Practice (FTC). All of these bugs are planted for practice, in OnBot Java style.
// Names follow our teams' robots: Strafer drive names, 36378's servo gate, 37123's turret.
window.TRAINING_LESSON = {
  certificateTitle: "FTC Debugging Practice",
  goals: [
    "Describe a bug so that someone else can find it.",
    "Read a build error and a robot error.",
    "Find common bugs in names, loops and buttons.",
    "Find common bugs with sensors, servos and math.",
    "Prove that a fix works."
  ],

  lessons: [
    {
      id: "method", title: "How to hunt a bug", minutes: 6,
      blocks: [
        { type: "text", html: "<p>Every team has bugs. Good programmers aren't the ones who never make them. They're the ones who <strong>find them calmly</strong>.</p>" },
        { type: "order", id: "method-1", prompt: "Put the hunt in order.",
          steps: [
            "Say what should happen, and what happens instead",
            "Make it happen again",
            "Find the last thing that worked",
            "Change one thing",
            "Test it, and test what's around it",
            "Write down what it was"
          ],
          hint: "You can't fix what you can't describe, and you can't prove a fix if you can't repeat the bug.", explain: "Change <strong>one</strong> thing at a time. If you change three and it works, you won't know why." },
        { type: "sort", id: "method-2", prompt: "Is this a useful bug report?", bins: ["Useful", "Not yet"],
          items: [
            { text: "“The robot doesn't work.”", bin: 1, why: "Which part? Doing what?" },
            { text: "“When I press A, the gate opens, but it doesn't close when I press B.”", bin: 0, why: "It says what works and what doesn't." },
            { text: "“It drives funny.”", bin: 1, why: "Funny how? Which way does it pull?" },
            { text: "“In every match, the turret is 20 degrees off if we forget to center it before INIT.”", bin: 0, why: "It says when it happens, and how much." }
          ], explain: "Which button, which part, what it did, and what you expected." },
        { type: "text", html: "<h3>Two kinds of errors</h3>" },
        { type: "cards", items: [
          { title: "Build error", html: "OnBot Java won't build it. It tells you the file and the line." },
          { title: "Robot error", html: "It builds, but the Driver Station shows a message when you press INIT or START." }
        ] },
        { type: "question", id: "method-3", prompt: "OnBot Java says <code>line 24: ';' expected</code>, but line 24 looks fine. What do you check?",
          options: [
            { text: "The end of line 23", correct: true },
            { text: "The end of the last line", why: "Java stopped long before that." },
            { text: "The robot's configuration", why: "Java can't see that while it's building." }
          ], explain: "Java notices a missing semicolon when it reaches the next thing. Look one line up." }
      ]
    },
    {
      id: "names", title: "Names and starts", minutes: 7,
      blocks: [
        { type: "note", title: "These are planted", html: "<p>We put these bugs there on purpose. They're the ones that new programmers meet most often.</p>" },
        { type: "question", code: true, id: "names-1", prompt: "The robot configuration has a motor called <strong>frontLeft</strong>. When you press INIT, the Driver Station says that it can't find a motor. Which line is wrong?",
          options: [
            { text: "DcMotor frontLeft;", why: "This is the name inside the program. Java is happy with it." },
            { text: "DcMotor frontRight;", why: "That's fine. The message is about a motor that can't be found." },
            { text: "public void runOpMode() {", why: "This only starts the program." },
            { text: "  frontLeft  = hardwareMap.get(DcMotor.class, \"FrontLeft\");", correct: true },
            { text: "  frontRight = hardwareMap.get(DcMotor.class, \"frontRight\");", why: "This one matches the configuration." },
            { text: "  waitForStart();", why: "We need this. The error comes earlier, on INIT." },
            { text: "}", why: "Java needs this one." }
          ],
          fix: "frontLeft  = hardwareMap.get(DcMotor.class, \"frontLeft\");",
          explain: "A capital F and a small f are different letters to Java. The name in quotes has to match the configuration exactly." },
        { type: "question", code: true, id: "names-2", prompt: "The robot starts to move as soon as you press <strong>INIT</strong>. That isn't safe, and you could get a penalty. Which line is in the wrong place?",
          options: [
            { text: "public void runOpMode() {", why: "This only starts the program." },
            { text: "  leftDrive  = hardwareMap.get(DcMotor.class, \"leftDrive\");", why: "Finding a motor doesn't move it." },
            { text: "  rightDrive = hardwareMap.get(DcMotor.class, \"rightDrive\");", why: "Finding a motor doesn't move it." },
            { text: "  driveForward(0.5);", correct: true },
            { text: "  waitForStart();", why: "It waits for START. What happens before it?" },
            { text: "  sleep(1000);", why: "It waits one second. It doesn't move anything." },
            { text: "  driveForward(0);", why: "It stops the robot, and it should." },
            { text: "}", why: "Java needs this one." }
          ],
          fix: "waitForStart();\ndriveForward(0.5);\nsleep(1000);\ndriveForward(0);",
          explain: "Everything above <code>waitForStart()</code> happens on INIT. Movement goes below it." },
        { type: "question", code: true, id: "names-3", prompt: "In TeleOp, you press START. The robot reads the sticks <strong>once</strong>, and then the program ends. Which line is wrong?",
          options: [
            { text: "waitForStart();", why: "It waits for START, as it should." },
            { text: "if (opModeIsActive()) {", correct: true },
            { text: "  double forward = -gamepad1.left_stick_y;", why: "Pushing up gives a negative number, so the minus is right." },
            { text: "  double turn    =  gamepad1.right_stick_x;", why: "It reads the turn. That's fine." },
            { text: "  drive(forward, turn);", why: "It drives, but only one time. Why?" },
            { text: "  telemetry.update();", why: "It sends the screen. That's fine." },
            { text: "}", why: "Java needs this one." }
          ],
          fix: "while (opModeIsActive()) {\n  ...\n}",
          explain: "<code>if</code> does it once. <code>while</code> does it again and again until the program stops." },
        { type: "question", id: "names-4", prompt: "You fixed a name in the code, but the robot still shows the old error. What did you probably forget?",
          options: [
            { text: "To build it again", correct: true },
            { text: "To charge the gamepad", why: "It has nothing to do with the error." },
            { text: "To turn off the camera", why: "It has nothing to do with it either." }
          ], explain: "In OnBot Java, press the wrench, and wait for “Build finished successfully.”" }
      ]
    },
    {
      id: "buttons", title: "Buttons and motors", minutes: 7,
      blocks: [
        { type: "question", code: true, id: "buttons-1", prompt: "A should open 36378's gate, and B should close it. The gate <strong>never stays open</strong>, not even while you hold A. Which line is wrong?",
          options: [
            { text: "while (opModeIsActive()) {", why: "It loops, as it should." },
            { text: "  if (gamepad1.a) {", why: "It checks A. That's right." },
            { text: "    gate.setPosition(GATE_OPEN);", why: "It opens the gate. So who closes it?" },
            { text: "  }", why: "Java needs this one." },
            { text: "  if (gamepad1.b); {", correct: true },
            { text: "    gate.setPosition(GATE_CLOSED);", why: "This is what B should do. But when does it run?" },
            { text: "  }", why: "Java needs this one." },
            { text: "}", why: "Java needs this one." }
          ],
          fix: "if (gamepad1.b) {\n  gate.setPosition(GATE_CLOSED);\n}",
          explain: "Look at the <code>;</code> after the <code>if</code>. It ends the <code>if</code> right there, so the next lines run <strong>every time</strong>. Java doesn't complain." },
        { type: "question", code: true, id: "buttons-2", prompt: "Pressing X should turn the intake on, and pressing it again should turn it off. It <strong>flickers</strong> instead. Which line is wrong?",
          options: [
            { text: "boolean intakeOn = false;", why: "It starts off. That's right." },
            { text: "boolean lastX = false;", why: "It remembers the button from the last loop. We need it. Is anyone using it?" },
            { text: "while (opModeIsActive()) {", why: "It loops about 50 times a second or more. That's a clue." },
            { text: "  if (gamepad1.x) {", correct: true },
            { text: "    intakeOn = !intakeOn;", why: "It changes on to off, and off to on. How often does it run?" },
            { text: "  }", why: "Java needs this one." },
            { text: "  lastX = gamepad1.x;", why: "It saves the button for the next loop. That's right." },
            { text: "  intake.setPower(intakeOn ? 1 : 0);", why: "On is 1, and off is 0. That's right." },
            { text: "}", why: "Java needs this one." }
          ],
          fix: "if (gamepad1.x && !lastX) {     // pressed now, but not last time\n  intakeOn = !intakeOn;\n}",
          explain: "You hold X for many loops, and it switches in each one. Check that it's pressed <strong>now</strong> and wasn't pressed <strong>last time</strong>." },
        { type: "question", code: true, id: "buttons-3", prompt: "You push the stick forward, and the robot <strong>spins</strong>. The two sides face opposite ways on the robot. Which line is wrong?",
          options: [
            { text: "leftDrive  = hardwareMap.get(DcMotor.class, \"leftDrive\");", why: "It finds the left motor." },
            { text: "rightDrive = hardwareMap.get(DcMotor.class, \"rightDrive\");", why: "It finds the right motor." },
            { text: "leftDrive.setDirection(DcMotor.Direction.REVERSE);", why: "One side has to be reversed, so this one is fine." },
            { text: "rightDrive.setDirection(DcMotor.Direction.REVERSE);", correct: true },
            { text: "leftDrive.setPower(forward + turn);", why: "That's the right math for the left side." },
            { text: "rightDrive.setPower(forward - turn);", why: "That's the right math for the right side." }
          ],
          fix: "leftDrive.setDirection(DcMotor.Direction.REVERSE);\nrightDrive.setDirection(DcMotor.Direction.FORWARD);",
          explain: "The motors are mirror images. Reverse one side, not both. Test it with the wheels off the ground." },
        { type: "sort", id: "buttons-4", prompt: "Where do you look first?", bins: ["The code", "The configuration", "The wiring"],
          items: [
            { text: "“Unable to find a hardware device with name 'gate'”", bin: 1, why: "Compare the configuration with the name in the code." },
            { text: "The motor worked until the robot was hit", bin: 2, why: "Nobody changed the code during the match." },
            { text: "It stopped working right after you edited a file", bin: 0, why: "Look at what changed last." },
            { text: "One motor is dead in every program, even the test one", bin: 2, why: "Two programs, same problem: it isn't the program." }
          ], explain: "Ask what changed last. It's the best clue that you'll get." }
      ]
    },
    {
      id: "numbers", title: "Sensors and numbers", minutes: 7,
      blocks: [
        { type: "question", code: true, id: "numbers-1", prompt: "37123's turret should turn to 90 degrees. It goes to <strong>the wrong place</strong>, much too close. Which line is wrong?",
          options: [
            { text: "double motorTicks = 537.7;", why: "That's right for a 312 RPM Yellow Jacket." },
            { text: "double ratio = 100 / 36;", correct: true },
            { text: "double ticksPerDegree = motorTicks * ratio / 360;", why: "That's the right math. Is the ratio right?" },
            { text: "int target = (int) (90 * ticksPerDegree);", why: "It makes a whole number, because encoders count whole ticks." },
            { text: "turret.setTargetPosition(target);", why: "It sends the target to the motor." }
          ],
          fix: "double ratio = 100.0 / 36.0;     // 2.78, not 2",
          explain: "Two whole numbers give a whole number, so Java says that 100 / 36 is <strong>2</strong>. Write <code>.0</code>, and you get 2.78." },
        { type: "question", code: true, id: "numbers-2", prompt: "The lift should stop at 1000 ticks. It <strong>never stops</strong>. Which line is wrong?",
          options: [
            { text: "lift.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);", why: "It starts the count at zero. That's right." },
            { text: "lift.setMode(DcMotor.RunMode.RUN_USING_ENCODER);", why: "It lets the motor run again. We need that." },
            { text: "int position = lift.getCurrentPosition();", correct: true },
            { text: "lift.setPower(0.4);", why: "It starts the lift, and it should." },
            { text: "while (opModeIsActive() &amp;&amp; position &lt; 1000) {", why: "The check is right. Does “position” ever change?" },
            { text: "  telemetry.addData(\"Lift\", position);", why: "It shows the number. You'd see the same one every time!" },
            { text: "  telemetry.update();", why: "It sends it to the screen." },
            { text: "}", why: "Java needs this one." },
            { text: "lift.setPower(0);", why: "It stops the lift. The code never gets here." }
          ],
          fix: "lift.setPower(0.4);\nwhile (opModeIsActive() && lift.getCurrentPosition() < 1000) {\n  telemetry.addData(\"Lift\", lift.getCurrentPosition());\n  telemetry.update();\n}\nlift.setPower(0);",
          explain: "It reads the encoder once, before the loop, and never again. Read a sensor <strong>inside</strong> the loop. The telemetry gave it away: the number never moved." },
        { type: "question", code: true, id: "numbers-3", prompt: "The turret and shooter numbers <strong>never show up</strong> on the Driver Station. Everything else works. Which line is wrong?",
          options: [
            { text: "while (opModeIsActive()) {", why: "It loops, as it should." },
            { text: "  drive(-gamepad1.left_stick_y, gamepad1.right_stick_x);", why: "The robot drives, so this works." },
            { text: "  telemetry.addData(\"Turret\", turret.getCurrentPosition());", why: "It gets the message ready. Does anyone send it?" },
            { text: "  telemetry.addData(\"Shooter\", shooter.getVelocity());", why: "It gets the message ready. Does anyone send it?" },
            { text: "  telemetry.clear();", correct: true },
            { text: "}", why: "Java needs this one." }
          ],
          fix: "telemetry.addData(\"Shooter\", shooter.getVelocity());\ntelemetry.update();",
          explain: "<code>addData</code> writes the message, <code>update</code> sends it, and <code>clear</code> throws it away. Update once, at the end of each loop." },
        { type: "question", id: "numbers-4", prompt: "You don't know why the turret stops early. What's the best next step?",
          options: [
            { text: "Show the target, the position and the power on the screen", correct: true },
            { text: "Rewrite the turret code from the start", why: "You'd add new bugs, and you still wouldn't know what was wrong." },
            { text: "Raise the power until it gets there", why: "You'd hide the bug, and maybe break something." }
          ], explain: "Don't guess. Look. If the target is wrong, it's the math. If the position is wrong, it's the encoder." },
        { type: "question", id: "numbers-5", prompt: "You fixed a bug, and it works on the first try. What's next?",
          options: [
            { text: "Do the exact steps that failed before, and then test what's near it", correct: true },
            { text: "Move on to the next bug, since it works", why: "It may have worked by luck." },
            { text: "Delete the code around it, in case it causes trouble too", why: "You'd break things that work." }
          ], explain: "Then save a copy. Now you have a version that you know is good." }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "method", prompt: "What's the first step when something goes wrong?",
        options: [
          { text: "Say what should happen, and what happens instead", correct: true },
          { text: "Change the newest code back, and hope", why: "It might not be the newest code." },
          { text: "Ask who wrote it", why: "It doesn't matter who. It matters what." }
        ], explain: "A clear description is half of the work." },
      { id: "f2", lesson: "method", prompt: "Why change only one thing at a time?",
        options: [
          { text: "So you know which change fixed it", correct: true },
          { text: "Because the robot can only load one change", why: "It can load as many as you like." },
          { text: "Because it builds faster", why: "It takes the same time." }
        ], explain: "Three changes at once give you three suspects." },
      { id: "f3", lesson: "method", prompt: "Java says that a <code>;</code> is missing on line 40, but line 40 is fine. Where do you look?",
        options: [
          { text: "The end of line 39", correct: true },
          { text: "The end of the last line of the file", why: "Java stopped long before that." },
          { text: "The robot configuration", why: "It has nothing to do with semicolons." }
        ], explain: "One line up." },
      { id: "f4", lesson: "names", prompt: "The configuration says <code>gate</code>, and the code says <code>\"Gate\"</code>. What happens?",
        options: [
          { text: "An error on INIT, because it can't find the device", correct: true },
          { text: "It works, since it's the same word", why: "Not to Java. Capital letters count." },
          { text: "The servo runs backward", why: "It never gets that far." }
        ], explain: "The name in quotes has to match exactly." },
      { id: "f5", lesson: "names", prompt: "Where does code go if it must not run until START?",
        options: [
          { text: "Below <code>waitForStart()</code>", correct: true },
          { text: "Above <code>waitForStart()</code>", why: "That runs on INIT." },
          { text: "In the robot configuration", why: "There's no code in there." }
        ], explain: "Above is for getting ready." },
      { id: "f6", lesson: "names", prompt: "What's the difference between <code>if</code> and <code>while</code>?",
        options: [
          { text: "<code>if</code> runs once, and <code>while</code> repeats", correct: true },
          { text: "<code>while</code> runs faster", why: "Speed isn't the difference." },
          { text: "<code>if</code> only works for buttons", why: "It works for any question." }
        ], explain: "TeleOp needs a <code>while</code>." },
      { id: "f7", lesson: "buttons", prompt: "What's wrong with <code>if (gamepad1.a);</code>?",
        options: [
          { text: "The semicolon ends it, so the next lines always run", correct: true },
          { text: "It needs a second semicolon", why: "It needs none." },
          { text: "The A button can't be used in an <code>if</code>", why: "It can." }
        ], explain: "It's small, and Java won't warn you." },
      { id: "f8", lesson: "buttons", prompt: "A button that should switch something on and off flickers. What's missing?",
        options: [
          { text: "A check that it wasn't pressed in the last loop", correct: true },
          { text: "A longer wire on the gamepad", why: "It isn't the wire." },
          { text: "A second gamepad", why: "One is enough." }
        ], explain: "Pressed now, and not pressed last time." },
      { id: "f9", lesson: "buttons", prompt: "A motor doesn't run in any program, not even the test one. What do you check?",
        options: [
          { text: "The wiring", correct: true },
          { text: "The TeleOp code", why: "The test program doesn't use it." },
          { text: "The button", why: "It isn't the button, since the test program doesn't need it." }
        ], explain: "Two programs, same problem." },
      { id: "f10", lesson: "numbers", prompt: "What does Java say <code>7 / 2</code> is?",
        options: [
          { text: "3", correct: true },
          { text: "3.5", why: "Only if you write 7.0 / 2." },
          { text: "4", why: "It doesn't round up." }
        ], explain: "Whole numbers in, a whole number out." },
      { id: "f11", lesson: "numbers", prompt: "A loop waits for an encoder, but it never ends. What's a likely cause?",
        options: [
          { text: "The encoder is read before the loop, not inside it", correct: true },
          { text: "The encoder counts too fast", why: "Then it would end sooner." },
          { text: "The loop is too short", why: "The length doesn't matter." }
        ], explain: "Read it fresh in every loop." },
      { id: "f12", lesson: "numbers", prompt: "The screen on the Driver Station is blank. What did you forget?",
        options: [
          { text: "<code>telemetry.update()</code>", correct: true },
          { text: "<code>telemetry.start()</code>", why: "There's no such step." },
          { text: "To plug in the camera", why: "The screen works without it." }
        ], explain: "Add the data, then send it." },
      { id: "f13", lesson: "numbers", prompt: "You don't know why something stops early. What helps the most?",
        options: [
          { text: "Showing the numbers on the screen while it runs", correct: true },
          { text: "Turning the power up", why: "That hides the bug." },
          { text: "Starting over with a new program", why: "You may make the same mistake again." }
        ], explain: "Look. Don't guess." }
    ]
  }
};
