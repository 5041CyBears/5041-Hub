// FTC Java Foundations
window.TRAINING_LESSON = {
  certificateTitle: "FTC Java Foundations",
  goals: [
    "Read an OpMode from top to bottom.",
    "Store values with the right type.",
    "Make decisions with if and else.",
    "Repeat with a loop that can always stop.",
    "Read an error and fix it."
  ],

  lessons: [
    {
      id: "opmode", title: "Inside an OpMode", minutes: 6,
      blocks: [
        { type: "text", html: "<p>Each FTC program is called an <strong>OpMode</strong>. You choose it on the Driver Station, press INIT, then press START.</p>" },
        { type: "code", code: "@TeleOp(name = \"First Drive\")                      // its name on the Driver Station\npublic class FirstDrive extends LinearOpMode {\n\n  @Override\n  public void runOpMode() {\n    DcMotor left = hardwareMap.get(DcMotor.class, \"leftDrive\");\n\n    telemetry.addData(\"Status\", \"Ready\");\n    telemetry.update();\n\n    waitForStart();                                // wait here for START\n\n    while (opModeIsActive()) {                     // repeat until STOP\n      left.setPower(-gamepad1.left_stick_y);\n    }\n  }\n}" },
        { type: "note", title: "Where do you type it?", html: "<p>We mostly use <strong>OnBot Java</strong>. Connect your laptop to the robot's Wi-Fi and open <code>192.168.43.1:8080</code> in a browser. You write the code there, press the wrench to build it, and it's on the robot. There's nothing to install.</p>" },
        { type: "order", id: "opmode-1", prompt: "Put what happens in order.",
          steps: [
            "The driver chooses the OpMode and presses INIT",
            "The code finds the motor in the configuration",
            "The screen shows “Ready”",
            "The code waits for START",
            "The loop runs again and again",
            "The driver presses STOP, and the loop ends"
          ],
          hint: "Read the code from the top. It runs in that order.", explain: "Anything above <code>waitForStart()</code> happens after INIT." },
        { type: "question", id: "opmode-2", prompt: "What moves the robot if you put <code>left.setPower(0.5)</code> above <code>waitForStart()</code>?",
          options: [
            { text: "Pressing INIT, before the match starts", correct: true },
            { text: "Pressing START", why: "The line runs before it gets there." },
            { text: "Nothing, until the loop runs", why: "Code runs in order, loop or no loop." }
          ], explain: "That's a safety problem, and it could break a rule. Move motors only after START." },
        { type: "question", id: "opmode-3", prompt: "Why is there a minus sign in <code>-gamepad1.left_stick_y</code>?",
          options: [
            { text: "Pushing the stick forward gives a negative number", correct: true },
            { text: "The motor is mounted backward", why: "You fix that with <code>setDirection</code>." },
            { text: "It makes the robot slower", why: "It only changes the sign." }
          ], explain: "Up is −1 on a gamepad. The minus makes forward positive." }
      ]
    },
    {
      id: "values", title: "Variables and types", minutes: 5,
      blocks: [
        { type: "cards", items: [
          { title: "int", html: "Whole numbers. <code>int liftTarget = 1200;</code>" },
          { title: "double", html: "Numbers with decimals. <code>double power = 0.6;</code>" },
          { title: "boolean", html: "True or false. <code>boolean clawOpen = true;</code>" },
          { title: "String", html: "Text, in double quotes. <code>String team = \"5041\";</code>" }
        ] },
        { type: "sort", id: "values-1", prompt: "Which type?", bins: ["int", "double", "boolean", "String"],
          items: [
            { text: "Motor power, from −1 to 1", bin: 1, why: "You need decimals." },
            { text: "An encoder count", bin: 0, why: "It's a whole number." },
            { text: "Whether a button is pressed", bin: 2, why: "It's yes or no." },
            { text: "The name of a motor in the configuration", bin: 3, why: "It's text." },
            { text: "Distance in inches, such as 12.5", bin: 1, why: "It has a decimal." }
          ], explain: "The type tells Java what the value can be used for." },
        { type: "question", id: "values-2", prompt: "What does <code>int x = 5 / 2;</code> store?",
          options: [
            { text: "2", correct: true },
            { text: "2.5", why: "An int can't hold the .5." },
            { text: "3", why: "Java doesn't round up. It drops the decimal part." }
          ], explain: "Use <code>5.0 / 2</code> and a double to get 2.5. This causes a lot of odd bugs." },
        { type: "question", id: "values-3", prompt: "Which name will help you most in March?",
          options: [
            { text: "<code>liftHighPosition</code>", correct: true },
            { text: "<code>x2</code>", why: "Nobody will know what it means." },
            { text: "<code>thing</code>", why: "Which thing?" }
          ], explain: "Say what it is. Add the units if it has any, such as <code>distanceInches</code>." }
      ]
    },
    {
      id: "decide", title: "Decisions and loops", minutes: 6,
      blocks: [
        { type: "code", code: "if (gamepad1.right_bumper) {\n  claw.setPosition(OPEN);\n} else if (gamepad1.left_bumper) {\n  claw.setPosition(CLOSED);\n}\n\ndouble power = lift.getCurrentPosition() < TOP ? 0.8 : 0;   // short if/else" },
        { type: "cards", items: [
          { title: "==", html: "is equal to" },
          { title: "!=", html: "isn't equal to" },
          { title: "&&", html: "and" },
          { title: "||", html: "or" },
          { title: "!", html: "not" }
        ] },
        { type: "question", id: "decide-1", prompt: "The lift should go up only if the button is pressed <strong>and</strong> it's below the top. Which one is right?",
          options: [
            { text: "<code>if (gamepad2.y &amp;&amp; position &lt; TOP)</code>", correct: true },
            { text: "<code>if (gamepad2.y || position &lt; TOP)</code>", why: "“Or” would let it move with no button pressed." },
            { text: "<code>if (gamepad2.y) position &lt; TOP;</code>", why: "The check isn't inside the <code>if</code>." }
          ], explain: "Say it out loud. If you say “and,” use <code>&amp;&amp;</code>." },
        { type: "question", id: "decide-2", prompt: "Someone writes <code>while (!sensor.isPressed()) { }</code> in a LinearOpMode, and the sensor breaks. What happens?",
          options: [
            { text: "The code is stuck in that loop", correct: true },
            { text: "It skips the loop after a second", why: "Nothing tells it to." },
            { text: "The Driver Station fixes the sensor", why: "It can't." }
          ], explain: "Add <code>opModeIsActive() &amp;&amp;</code> and a time limit to every wait." },
        { type: "sort", id: "decide-3", prompt: "Will this loop always stop?", bins: ["Yes", "It could get stuck"],
          items: [
            { text: "<code>while (opModeIsActive())</code>", bin: 0, why: "It ends when you press STOP." },
            { text: "<code>while (true)</code>", bin: 1, why: "It never ends." },
            { text: "<code>while (opModeIsActive() &amp;&amp; timer.seconds() &lt; 2)</code>", bin: 0, why: "It stops after 2 seconds, or at STOP." },
            { text: "<code>while (lift.isBusy())</code>", bin: 1, why: "A jam would keep it busy forever." }
          ], explain: "Always give a loop a way out." }
      ]
    },
    {
      id: "debug", title: "Methods and errors", minutes: 6,
      blocks: [
        { type: "text", html: "<p>A <strong>method</strong> is a set of steps with a name. Write it once, and use it anywhere.</p>" },
        { type: "code", code: "void drive(double leftPower, double rightPower) {\n  left.setPower(leftPower);\n  right.setPower(rightPower);\n}\n\n// later\ndrive(0.5, 0.5);\ndrive(0, 0);" },
        { type: "question", id: "debug-1", prompt: "You use the same six lines in four places. Why make them a method?",
          options: [
            { text: "You fix a mistake once instead of four times", correct: true },
            { text: "The robot moves faster", why: "You wouldn't notice a difference." },
            { text: "Java only allows a line to be used once", why: "You can repeat lines. It's just harder to look after." }
          ], explain: "If you're copying and pasting, it probably wants to be a method." },
        { type: "cards", items: [
          { title: "Won't build", html: "Spelling, a missing <code>;</code> or <code>}</code>, or the wrong type. Read the <strong>first</strong> error." },
          { title: "Crashes on INIT", html: "Often a name that isn't in the configuration." },
          { title: "Runs, but does the wrong thing", html: "Show the values with telemetry." }
        ] },
        { type: "sort", id: "debug-2", prompt: "What would you check?", bins: ["The code's spelling", "The configuration", "The values, with telemetry"],
          items: [
            { text: "“Cannot find symbol: moter”", bin: 0, why: "It's a typo." },
            { text: "“Unable to find a hardware device with name “claw””", bin: 1, why: "The names don't match." },
            { text: "The lift stops halfway with no error", bin: 2, why: "Show the position and the target." },
            { text: "“';' expected”", bin: 0, why: "Something is missing at the end of a line." }
          ], explain: "The message usually tells you where to look." },
        { type: "note", warning: true, title: "OnBot Java lives on the robot", html: "<p>If the Control Hub is reset, your code goes with it. Download your files after each meeting, and save them in the team's Drive.</p>" },
        { type: "question", id: "debug-3", prompt: "Two people edit the same OnBot Java file at the same time, from two laptops. What can happen?",
          options: [
            { text: "One person's changes overwrite the other's", correct: true },
            { text: "The robot runs both versions, one after the other", why: "There's only one file." },
            { text: "Java joins them together", why: "It doesn't." }
          ], explain: "One person types, and the other reads and checks. Then swap." },
        { type: "order", id: "debug-4", prompt: "Fix a bug.",
          steps: [
            "Make it happen again",
            "Read the error, or show the values",
            "Guess one cause",
            "Change one thing",
            "Test again",
            "Save it with a note about what you fixed"
          ],
          hint: "You can't fix what you can't repeat.", explain: "Change five things at once and you won't know which one worked." },
        { type: "links", title: "Keep learning", items: [
          { text: "Learn Java for FTC (free book)", url: "https://github.com/alan412/LearnJavaForFTC" },
          { text: "FTC docs: tutorial OpModes", url: "https://ftc-docs.firstinspires.org/en/latest/programming_resources/tutorial_specific/android_studio/creating_op_modes/Creating-and-Running-an-Op-Mode-%28Android-Studio%29.html" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "opmode", prompt: "What does <code>waitForStart()</code> do?",
        options: [
          { text: "Pauses the code until the driver presses START", correct: true },
          { text: "Waits one second", why: "It has no set time." },
          { text: "Starts the motors when the match begins", why: "It just waits." }
        ], explain: "Motors should move only after it." },
      { id: "f2", lesson: "opmode", prompt: "What does <code>telemetry.update()</code> do?",
        options: [
          { text: "Sends the lines to the Driver Station screen", correct: true },
          { text: "Updates the robot's software from the internet", why: "It only shows text." },
          { text: "Checks the battery", why: "It doesn't, unless you add that." }
        ], explain: "If you forget it, you'll see nothing." },
      { id: "f3", lesson: "opmode", prompt: "What does <code>hardwareMap.get(...)</code> need?",
        options: [
          { text: "The exact name from the configuration", correct: true },
          { text: "The port number", why: "It uses the name." },
          { text: "The color of the wire that it's plugged in with", why: "The code can't see that." }
        ], explain: "Capital letters matter." },
      { id: "f4", lesson: "values", prompt: "Which type is best for motor power?",
        options: [
          { text: "<code>double</code>", correct: true },
          { text: "<code>int</code>", why: "You'd only have −1, 0 and 1." },
          { text: "<code>String</code>", why: "That's text." }
        ], explain: "Power is a decimal." },
      { id: "f5", lesson: "values", prompt: "What is a boolean?",
        options: [
          { text: "True or false", correct: true },
          { text: "A whole number", why: "That's an int." },
          { text: "A list of motors", why: "No." }
        ], explain: "Buttons are booleans." },
      { id: "f6", lesson: "values", prompt: "What's the value of <code>7 / 2</code> with two ints?",
        options: [
          { text: "3", correct: true },
          { text: "3.5", why: "You need a double for that." },
          { text: "4", why: "It doesn't round." }
        ], explain: "It drops the decimal part." },
      { id: "f7", lesson: "decide", prompt: "What does <code>&amp;&amp;</code> mean?",
        options: [
          { text: "And", correct: true },
          { text: "Or", why: "That's <code>||</code>." },
          { text: "Not", why: "That's <code>!</code>." }
        ], explain: "Both sides have to be true." },
      { id: "f8", lesson: "decide", prompt: "What's wrong with <code>while (true)</code> in an OpMode?",
        options: [
          { text: "It doesn't stop when you press STOP", correct: true },
          { text: "It only runs once", why: "It runs forever." },
          { text: "Java doesn't allow it in an OpMode", why: "It does." }
        ], explain: "Use <code>opModeIsActive()</code>." },
      { id: "f9", lesson: "decide", prompt: "What does <code>else</code> do?",
        options: [
          { text: "Runs when the <code>if</code> isn't true", correct: true },
          { text: "Runs every time", why: "It's one or the other." },
          { text: "Ends the program when the <code>if</code> is done", why: "It doesn't." }
        ], explain: "If this, do that. Otherwise, do something else." },
      { id: "f10", lesson: "decide", prompt: "Which one compares two numbers?",
        options: [
          { text: "<code>a == b</code>", correct: true },
          { text: "<code>a = b</code>", why: "That copies b into a." },
          { text: "<code>a + b</code>", why: "That adds them." }
        ], explain: "One equals sign stores a value. Two compare." },
      { id: "f11", lesson: "debug", prompt: "Which error should you read first?",
        options: [
          { text: "The first one", correct: true },
          { text: "The last one", why: "It's often caused by an earlier one." },
          { text: "The longest one", why: "The length tells you nothing." }
        ], explain: "Fix it, build again, and the others may go away." },
      { id: "f12", lesson: "debug", prompt: "Why use methods?",
        options: [
          { text: "To name a job and use it again", correct: true },
          { text: "To make the file longer", why: "It gets shorter." },
          { text: "To hide mistakes", why: "They make mistakes easier to find." }
        ], explain: "One place to fix." },
      { id: "f13", lesson: "debug", prompt: "It builds and runs, but the arm goes to the wrong spot. What do you do?",
        options: [
          { text: "Show the target and the real position on the screen", correct: true },
          { text: "Look for a missing semicolon", why: "It wouldn't build." },
          { text: "Restart the Driver Station until it goes to the right place", why: "It probably won't change anything." }
        ], explain: "See the numbers, then you'll see the bug." }
    ]
  }
};
