// FTC Autonomous Programming
window.TRAINING_LESSON = {
  certificateTitle: "FTC Autonomous Programming",
  goals: [
    "Plan a routine as small steps.",
    "Choose between time, encoders and sensors.",
    "Drive a set distance and turn to a set angle.",
    "Give each step a target, a time limit and a safe stop.",
    "Improve it with data, not guesses."
  ],

  lessons: [
    {
      id: "plan", title: "Plan the routine", minutes: 5,
      blocks: [
        { type: "text", html: "<p>In autonomous, nobody can help the robot. It does exactly what you told it to, even when something goes wrong.</p>" },
        { type: "list", title: "Build it up in layers", items: [
          "<strong>1.</strong> Move safely and stop.",
          "<strong>2.</strong> Score one thing, every time.",
          "<strong>3.</strong> Add a second thing.",
          "<strong>4.</strong> Add sensors to fix small errors."
        ] },
        { type: "question", id: "plan-1", prompt: "Two routines: one scores 20 points and works 9 times out of 10. The other scores 35 and works 4 times out of 10. Which do you use?",
          options: [
            { text: "The 20-point one. It averages 18 points", correct: true },
            { text: "The 35-point one. It scores more", why: "It averages 14 points." },
            { text: "Switch every match, to be fair", why: "You'd average less than with the better one." }
          ], explain: "20 × 0.9 = 18. 35 × 0.4 = 14. Reliable points win, and your partner can plan around them." },
        { type: "order", id: "plan-2", prompt: "Plan a new routine.",
          steps: [
            "Talk about where your partner's robot will go",
            "Draw the path on a picture of the field",
            "Split it into small steps",
            "Code and test the first step",
            "Add the next step only when the first one works"
          ],
          hint: "You need a plan before you need code.", explain: "If step 1 works 9 times in 10 and so does step 2, both together work about 8 times in 10." }
      ]
    },
    {
      id: "know", title: "How the robot knows", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "Time", html: "“Go at half power for 2 seconds.” Easy, but it changes with the battery and the floor." },
          { title: "Encoders", html: "“Go until the wheels have turned 24 inches.” Better, but wheels can slip." },
          { title: "Gyro (IMU)", html: "“Turn until I've turned 90°.” It measures the robot itself." },
          { title: "Camera or distance sensor", html: "“Go until I'm 6 inches from the wall.” It measures the field." }
        ] },
        { type: "sort", id: "know-1", prompt: "What would you use?", bins: ["Time", "Encoders", "IMU", "Distance sensor"],
          items: [
            { text: "Turn exactly 90°", bin: 2, why: "It measures the turn itself." },
            { text: "Drive about 30 inches", bin: 1, why: "Count wheel turns." },
            { text: "Stop 5 inches from a wall, wherever you started", bin: 3, why: "It measures the real gap." },
            { text: "Let the claw open before you back up", bin: 0, why: "A short wait is fine for a servo." }
          ], explain: "Measure the thing that you really care about." },
        { type: "question", id: "know-2", prompt: "Your robot drives 24 inches in the morning and 20 in the afternoon, with the same timed code. Why?",
          options: [
            { text: "The battery has less charge, so the robot is slower", correct: true },
            { text: "The code changed by itself", why: "It doesn't." },
            { text: "The field grew", why: "It didn't." }
          ], explain: "Same time, less speed, less distance. Encoders would fix it." },
        { type: "calc", title: "Inches to encoder counts",
          intro: "How many counts does the motor need to turn?",
          inputs: [
            { id: "i", label: "Distance", min: 6, max: 72, step: 1, value: 24, unit: "in" },
            { id: "d", label: "Wheel diameter", min: 2, max: 6, step: 0.1, value: 4, unit: "in" },
            { id: "c", label: "Counts per wheel turn", min: 100, max: 1500, step: 1, value: 538, unit: "" }
          ],
          outputs: [
            { label: "Wheel turns", digits: 2, unit: "", calc: (v) => v.i / (Math.PI * v.d) },
            { label: "Target", unit: "counts", calc: (v) => v.i / (Math.PI * v.d) * v.c }
          ],
          say: () => "Counts = distance ÷ (π × diameter) × counts per turn.",
          note: "Counts per turn depend on your motor. Look them up, and include any gears after the motor." }
      ]
    },
    {
      id: "code", title: "Drive, turn, repeat", minutes: 7,
      blocks: [
        { type: "code", code: "// Drive a set distance, with a time limit\nvoid driveInches(double inches, double power, double timeout) {\n  int target = left.getCurrentPosition() + (int) (inches * COUNTS_PER_INCH);\n  timer.reset();\n\n  while (opModeIsActive() && timer.seconds() < timeout\n         && Math.abs(target - left.getCurrentPosition()) > 20) {\n    double direction = Math.signum(target - left.getCurrentPosition());\n    left.setPower(power * direction);\n    right.setPower(power * direction);\n  }\n  left.setPower(0);\n  right.setPower(0);\n}" },
        { type: "question", id: "code-1", prompt: "What does <code>timer.seconds() &lt; timeout</code> protect you from?",
          options: [
            { text: "Getting stuck forever if the robot hits something", correct: true },
            { text: "Driving too fast", why: "The power sets the speed." },
            { text: "A low battery", why: "It would stop early, but it doesn't fix the battery." }
          ], explain: "Every loop needs a way out." },
        { type: "question", id: "code-2", prompt: "What's the 20 in <code>&gt; 20</code> for?",
          options: [
            { text: "It's close enough: within 20 counts of the target", correct: true },
            { text: "It's the top speed", why: "<code>power</code> sets that." },
            { text: "It waits 20 seconds", why: "The time limit is <code>timeout</code>." }
          ], explain: "Ask for exactly 0, and the robot may rock back and forth." },
        { type: "order", id: "code-3", prompt: "Put a 90° turn in order.",
          steps: [
            "Read the current heading",
            "Work out how far there is to go",
            "Turn toward the target",
            "Slow down as it gets close",
            "Stop when it's close enough, or when time runs out"
          ],
          hint: "Look, compare, move, slow, stop.", explain: "This is a simple P controller. The PID module explains more." },
        { type: "question", id: "code-4", prompt: "The turn goes past 90° every time. What do you try first?",
          options: [
            { text: "Slow down as it gets close to the target", correct: true },
            { text: "Set the target to 80° and leave it", why: "It'll be wrong again with a fresh battery." },
            { text: "Turn faster, to get it over with", why: "It would go even further past." }
          ], explain: "A heavy robot can't stop at once." },
        { type: "text", html: "<h3>State machines</h3><p>When the lift has to move <em>while</em> you drive, split the routine into <strong>states</strong>. The loop keeps running and checks: which step am I in, and is it done?</p>" },
        { type: "code", code: "switch (state) {\n  case DRIVE_TO_GOAL:\n    lift.goTo(HIGH);                       // moves while we drive\n    if (atGoal()) state = State.RELEASE;\n    break;\n  case RELEASE:\n    claw.setPosition(OPEN);\n    if (timer.seconds() > 0.4) state = State.BACK_UP;\n    break;\n}" },
        { type: "question", id: "code-5", prompt: "Why is that better than one long list of steps with <code>sleep()</code>?",
          options: [
            { text: "Two things can happen at the same time", correct: true },
            { text: "It uses fewer lines", why: "It often uses more." },
            { text: "It can't have bugs", why: "It can, but they're easier to find." }
          ], explain: "Nothing waits, so nothing else has to stop." }
      ]
    },
    {
      id: "improve", title: "Test, fix, choose", minutes: 6,
      blocks: [
        { type: "code", code: "Run  Battery  Turn error  Final position      Scored\n1    13.1 V   +1°         1 inch left         yes\n2    12.9 V   +2°         2 inches left       yes\n3    12.6 V   +5°         5 inches left       no" },
        { type: "question", id: "improve-1", prompt: "Look at the table. What's most likely causing the misses?",
          options: [
            { text: "The turn gets worse as the battery drops", correct: true },
            { text: "The claw is weak", why: "It scored when the robot was in the right spot." },
            { text: "Bad luck", why: "There's a clear pattern." }
          ], explain: "Fix the turn first. Everything after it depends on it." },
        { type: "question", id: "improve-2", prompt: "The robot misses by 3 inches at the end of a 6-step routine. Where do you start?",
          options: [
            { text: "Find the first step that's off", correct: true },
            { text: "Move the last target by 3 inches", why: "It hides the problem until something else changes." },
            { text: "Test only the last step", why: "It may be fine." }
          ], explain: "Stop after each step and measure." },
        { type: "sort", id: "improve-3", prompt: "Good at an event or risky?", bins: ["Good", "Risky"],
          items: [
            { text: "Offering two routines, so you don't hit your partner", bin: 0, why: "Agree on a plan before the match." },
            { text: "A new, better routine you've run once", bin: 1, why: "Use what you've tested." },
            { text: "Showing the selected routine in big letters", bin: 0, why: "It catches the wrong choice before START." },
            { text: "Placing the robot “about there”", bin: 1, why: "Use a mark or a jig, so that it's the same each time." }
          ], explain: "More autonomous failures come from the start position than you'd think." },
        { type: "links", title: "References", items: [
          { text: "Game Manual 0: software", url: "https://gm0.org/en/latest/docs/software/index.html" },
          { text: "Pedro Pathing", url: "https://pedropathing.com/docs" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "plan", prompt: "What's the first goal for an autonomous?",
        options: [
          { text: "Do one simple thing, every time", correct: true },
          { text: "Score the most points possible", why: "Get reliable first." },
          { text: "Look impressive", why: "Points count, not looks." }
        ], explain: "Then build on it." },
      { id: "f2", lesson: "plan", prompt: "A routine scores 30 points and works half the time. What does it average?",
        options: [
          { text: "15 points", correct: true },
          { text: "30 points", why: "Only when it works." },
          { text: "60 points", why: "It's half, not double." }
        ], explain: "Points × how often it works." },
      { id: "f3", lesson: "plan", prompt: "Why talk to your partner about autonomous?",
        options: [
          { text: "So that you don't crash or go for the same thing", correct: true },
          { text: "So that they can drive your robot if yours gets stuck", why: "Nobody drives in autonomous." },
          { text: "Because the rules require it", why: "It's just smart." }
        ], explain: "One minute of talking can save the match." },
      { id: "f4", lesson: "know", prompt: "What's the problem with timed driving?",
        options: [
          { text: "The distance changes with the battery", correct: true },
          { text: "It takes too long to write and test", why: "It's the quickest to write." },
          { text: "It isn't allowed", why: "It is allowed." }
        ], explain: "Good for a first try. Then use encoders." },
      { id: "f5", lesson: "know", prompt: "Which sensor is best for a turn?",
        options: [
          { text: "The IMU", correct: true },
          { text: "A color sensor", why: "It can't measure a turn." },
          { text: "A timer", why: "It changes with the battery." }
        ], explain: "It measures the robot's own angle." },
      { id: "f6", lesson: "know", prompt: "Encoders say 24 inches, but the robot went 21. Why?",
        options: [
          { text: "The wheels slipped", correct: true },
          { text: "Encoders count time", why: "They count turns." },
          { text: "The IMU was off", why: "It doesn't measure distance." }
        ], explain: "Start and stop more smoothly." },
      { id: "f7", lesson: "code", prompt: "What should each movement have?",
        options: [
          { text: "A target, a time limit and a stop", correct: true },
          { text: "Full power", why: "It makes slipping and overshooting worse." },
          { text: "Its own OpMode on the Driver Station", why: "You'd have too many." }
        ], explain: "Where, how long, and then stop." },
      { id: "f8", lesson: "code", prompt: "Why accept “close enough”?",
        options: [
          { text: "Trying for perfect can keep it moving forever", correct: true },
          { text: "Because the field is never completely flat", why: "That isn't the main reason." },
          { text: "Because encoders can't count", why: "They count well." }
        ], explain: "Pick a small range that still scores." },
      { id: "f9", lesson: "code", prompt: "What's a state machine good for?",
        options: [
          { text: "Doing more than one thing at once", correct: true },
          { text: "Making the motors stronger and faster", why: "It's just code." },
          { text: "Skipping the tests", why: "You still need to test." }
        ], explain: "Which step am I in, and is it done?" },
      { id: "f10", lesson: "code", prompt: "In autonomous, what should be in every <code>while</code> condition?",
        options: [
          { text: "<code>opModeIsActive()</code>", correct: true },
          { text: "<code>true</code>", why: "It'll never stop." },
          { text: "<code>gamepad1.a</code>", why: "Nobody is holding a gamepad." }
        ], explain: "So STOP always works." },
      { id: "f11", lesson: "improve", prompt: "How many times should you run it before an event?",
        options: [
          { text: "At least ten, with different batteries", correct: true },
          { text: "Once, if it works", why: "It might be luck." },
          { text: "Until it has worked once from start to end", why: "That's the wrong way to count." }
        ], explain: "Write down each run." },
      { id: "f12", lesson: "improve", prompt: "Several steps are off. Which do you fix first?",
        options: [
          { text: "The earliest one", correct: true },
          { text: "The last one", why: "It may be off because of the first." },
          { text: "The hardest one", why: "Fix them in order." }
        ], explain: "Errors add up." },
      { id: "f13", lesson: "improve", prompt: "How do you make sure that the robot starts in the same place?",
        options: [
          { text: "Use a mark or a jig", correct: true },
          { text: "Have the same person do it by eye", why: "People are off by an inch or two." },
          { text: "Let the code guess", why: "It has to know where it started." }
        ], explain: "A block of wood cut to length works well." }
    ]
  }
};
