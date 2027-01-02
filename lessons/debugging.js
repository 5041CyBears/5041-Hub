// Debugging Practice (FRC). Kuruk and Ursula examples are shortened from our own repos
// (Kuruk-2026-Robot-Code, Ursula-2025-Robot-Code, December 2026). The v3 bugs are planted for practice.
window.TRAINING_LESSON = {
  certificateTitle: "FRC Debugging Practice",
  goals: [
    "Describe a bug so that someone else can find it.",
    "Read an error message, and go to the right line.",
    "Solve “it won't connect” in order.",
    "Find real bugs in Kuruk's and Ursula's code.",
    "Spot the most common Commands v3 mistakes.",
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
            { text: "“It's broken.”", bin: 1, why: "What is? When?" },
            { text: "“When I hold Start, the climber doesn't move. X and Y still move the arm.”", bin: 0, why: "It says what happens, and what still works." },
            { text: "“The shooter was weird in match 4.”", bin: 1, why: "Weird how? Too fast, too slow, or not at all?" },
            { text: "“With the robot on blocks, the front left wheel points 90° off after every restart.”", bin: 0, why: "Someone else could repeat that." }
          ], explain: "Which button, which part, what it did, and what you expected." },
        { type: "text", html: "<h3>Read the error</h3><p>When the program crashes, Java tells you where. Look for the <strong>first line that has our own file in it</strong>.</p>" },
        { type: "code", code: "Error: Unhandled exception: java.lang.NullPointerException:\n  Cannot invoke \"Shooter.stop()\" because \"this.shooter\" is null\n    at frc.robot.RobotContainer.stopAll(RobotContainer.java:88)\n    at frc.robot.Robot.disabledInit(Robot.java:41)\n    at org.wpilib.framework.IterativeRobotBase.loopFunc(IterativeRobotBase.java:377)" },
        { type: "question", id: "method-3", prompt: "Which line do you open first?",
          options: [
            { text: "RobotContainer.java, line 88", correct: true },
            { text: "IterativeRobotBase.java, line 377", why: "That's WPILib. Thousands of teams use it, so the bug is probably ours." },
            { text: "Robot.java, line 41", why: "It called the code that crashed. It's the next place to look." }
          ], explain: "The top line from our own code is where it happened. The ones below tell you how it got there." },
        { type: "question", id: "method-4", prompt: "What does <code>\"this.shooter\" is null</code> mean?",
          options: [
            { text: "Nobody ever made the shooter, so there's nothing to call", correct: true },
            { text: "The shooter's motor is unplugged", why: "Java can't tell. A missing motor gives a CAN error instead." },
            { text: "The shooter is stopped already", why: "Then calling <code>stop()</code> would be fine." }
          ], explain: "Look for the line that should say <code>shooter = new Shooter()</code>." }
      ]
    },
    {
      id: "connect", title: "It won't connect", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Sometimes the bug isn't in the code at all. The laptop can't reach the robot, or the robot can't run the program. The Driver Station's column of lights tells you which.</p>" },
        { type: "image", src: "software/ds-lights.png", alt: "Part of the Driver Station. A column of seven lights: FMS is red, DS, radio, ping, robot and code are green, and the gamepad is red", caption: "Read it from the top. FMS is the field, so it's always red in the shop. Here, the gamepad is the problem. Screenshot: <a href=\"https://docs.wpilib.org/\" target=\"_blank\" rel=\"noopener\">WPILib</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>." },
        { type: "order", id: "connect-1", prompt: "The Driver Station can't reach the robot. Check in order.",
          steps: [
            "Is the robot on?",
            "Is the radio on, and are its lights normal?",
            "Is the computer on the robot's network?",
            "Is the team number right?",
            "Is another program or firewall blocking it?",
            "Does it work with a cable?"
          ],
          hint: "Power, then network, then settings.", explain: "The cable tells you whether the Wi-Fi is to blame." },
        { type: "sort", id: "connect-2", prompt: "Where do you look?", bins: ["Robot link", "Robot code", "Controllers"],
          items: [
            { text: "The radio and robot lights are red", bin: 0, why: "The computer can't reach the robot." },
            { text: "The robot lights are green, and the code light is red", bin: 1, why: "The robot is there, but the program isn't running." },
            { text: "Everything is green except the gamepad", bin: 2, why: "Check its USB plug, then its slot." }
          ], explain: "The lights tell you where to look." },
        { type: "question", id: "connect-3", prompt: "The robot lights are green, and the code light turns red right after a deploy. What do you do?",
          options: [
            { text: "Read the error messages", correct: true },
            { text: "Restart the radio", why: "The link is fine." },
            { text: "Plug in the gamepad again", why: "It has nothing to do with the robot's code." }
          ], explain: "The program probably crashed as it started. The first error will tell you the line." },
        { type: "question", id: "connect-4", prompt: "The Driver Station works over Wi-Fi, but the dashboard is empty. What does that tell you?",
          options: [
            { text: "The network is fine. Check the dashboard's own settings", correct: true },
            { text: "The radio is broken", why: "Then the Driver Station wouldn't work either." },
            { text: "The robot's code isn't running", why: "The code light would be red." }
          ], explain: "If one app can reach the robot, they all can. Check the address that the dashboard is using." }
      ]
    },
    {
      id: "kuruk", title: "Bugs from Kuruk", minutes: 7,
      blocks: [
        { type: "note", title: "This is our own code", html: "<p>These bugs are real. They're in the code from Kuruk's 2026 season. That's normal, and now you get to learn from them. This is v2 code, so some words are different.</p>" },
        { type: "question", code: true, id: "kuruk-1", prompt: "The driver holds <strong>Start</strong> to climb. The climber doesn't go up. Which line is wrong?",
          options: [
            { text: "JoystickButton climberUp   = new JoystickButton(gamepad2, Button.kStart.value);", why: "Start is the button we want for “up.” Is anything else using it?" },
            { text: "climberUp.whileTrue(new ClimberUp(m_Climber));", why: "It connects the button to the right command." },
            { text: "JoystickButton climberDown = new JoystickButton(gamepad2, Button.kStart.value);", correct: true },
            { text: "climberDown.whileTrue(new ClimberDown(m_Climber));", why: "It connects climberDown to the right command. Which button is climberDown, though?" }
          ],
          fix: "JoystickButton climberDown = new JoystickButton(gamepad2, Button.kBack.value);",
          explain: "Up and down are both on Start. Both commands need the climber, so the one that starts second cancels the first. It's a <strong>copy and paste</strong> bug: someone copied the first two lines and forgot to change one word." },
        { type: "question", id: "kuruk-2", prompt: "How could you have caught that without the robot?",
          options: [
            { text: "Make a table of every button and what it does, and look for repeats", correct: true },
            { text: "Read the code faster", why: "You'd be more likely to miss it." },
            { text: "Wait until the drivers complain", why: "They might not try climbing until a match." }
          ], explain: "Drivers need that table anyway. Print it, and tape it to the driver station." },
        { type: "question", code: true, id: "kuruk-3", prompt: "Each button on Kuruk was connected <strong>twice</strong>. Keep the first call. Which line is the extra copy?",
          options: [
            { text: "public RobotContainer() {", why: "This only starts the constructor." },
            { text: "  m_drivetrain.setDefaultCommand(driveWithSticks);", why: "The drivetrain needs a default command, and it's set only once." },
            { text: "  configureButtonBindings();     // connect the buttons", why: "This is the first call, and we're keeping it. Find the copy." },
            { text: "  m_chooser.addOption(\"Test: drive forward\", testDrive);", why: "It adds one choice to the list. That's fine." },
            { text: "  configureButtonBindings();     // connect the buttons", correct: true },
            { text: "  SmartDashboard.putData(\"Auto Mode\", m_chooser);", why: "It shows the chooser to the drivers." },
            { text: "}", why: "Java needs this one." }
          ],
          fix: "public RobotContainer() {\n  m_drivetrain.setDefaultCommand(driveWithSticks);\n  configureButtonBindings();     // connect the buttons\n  m_chooser.addOption(\"Test: drive forward\", testDrive);\n  SmartDashboard.putData(\"Auto Mode\", m_chooser);\n}",
          explain: "The same method is called two times. Taking out either one would fix it. Nothing crashed, so nobody noticed. Quiet bugs like this waste time later, when you're looking for something else." },
        { type: "sort", id: "kuruk-4", prompt: "Kuruk's shots get shorter during a match. Bug or battery?", bins: ["Points to the code", "Points to the battery"],
          items: [
            { text: "Shots are short only at the end of a match", bin: 1, why: "The voltage drops as the battery drains." },
            { text: "Shots are short from the first ball, with a fresh battery", bin: 0, why: "The battery is fine, so look at the setting." },
            { text: "A fresh battery makes them long again", bin: 1, why: "You changed one thing, and it fixed it." },
            { text: "They got short right after somebody changed a number", bin: 0, why: "Look at what changed last." }
          ], explain: "Swapping the battery is a great test. It takes one minute, and it rules out half of the causes." }
      ]
    },
    {
      id: "ursula", title: "Bugs from Ursula", minutes: 7,
      blocks: [
        { type: "question", code: true, id: "ursula-1", prompt: "The coral arm goes up slowly until it hits a switch, and that spot becomes zero. If the driver <strong>cancels it halfway</strong>, all the arm's positions are wrong afterward. Which line does it?",
          options: [
            { text: "// in the command", why: "That line does what it should. Say each line out loud, and compare it with what went wrong." },
            { text: "public boolean isFinished() {", why: "It asks whether the job is done. That's right." },
            { text: "  return !arm.switchReached();   // reads false when pressed", why: "This switch reads false when it's pressed, so the “!” is right." },
            { text: "}", why: "Java needs this one." },
            { text: "public void end(boolean interrupted) {", why: "It runs when the command finishes or is canceled. That's a clue!" },
            { text: "  arm.stop();", why: "The arm does have to stop. Look inside stop()." },
            { text: "}", why: "Java needs this one." },
            { text: "// in the arm", why: "That line does what it should. Say each line out loud, and compare it with what went wrong." },
            { text: "public void stop() {", why: "The name is fine. Does everything inside it belong under “stop”?" },
            { text: "  armMotor.stopMotor();", why: "That's just what stop should do." },
            { text: "  armEncoder.setPosition(0);", correct: true },
            { text: "}", why: "Java needs this one." }
          ],
          fix: "public void end(boolean interrupted) {\n  arm.stop();\n  if (!interrupted) {\n    arm.setZero();     // only when we really reached the switch\n  }\n}",
          explain: "It sets zero <strong>every</strong> time the arm stops, even halfway up. A method should do what its name says. “Stop” shouldn't also mean “this is zero.”" },
        { type: "question", code: true, id: "ursula-2", prompt: "Suppose that Ursula's Driver Station shows CAN errors for IDs 21 and 22. The elevator works fine, on motors 25 and 26. Which line causes the errors?",
          options: [
            { text: "private final ElevatorPID elevatorPID = new ElevatorPID();     // motors 25, 26", why: "This is the elevator that works." },
            { text: "private final CoralArmPID coralArm    = new CoralArmPID();     // motor 28", why: "It uses ID 28. The errors are for 21 and 22." },
            { text: "public  final Climber     climber     = new Climber();         // motor 24", why: "It uses ID 24. The errors are for 21 and 22." },
            { text: "public  final Elevator    elevator    = new Elevator();        // motors 21, 22", correct: true },
            { text: "public  final CoralIntake coralIntake = new CoralIntake();     // motor 27", why: "It uses ID 27. The errors are for 21 and 22." }
          ],
          fix: "// Delete the old line, and then delete Elevator.java too.\nprivate final ElevatorPID elevatorPID = new ElevatorPID();     // motors 25, 26",
          explain: "It's old code that was never taken out. The numbers came from the 2024 robot. Real CAN errors can hide in a list full of old ones, so clean it up." },
        { type: "question", id: "ursula-3", prompt: "You're afraid to delete old code, because you might need it again. What do you do?",
          options: [
            { text: "Delete it. Git remembers every old version", correct: true },
            { text: "Turn it into a comment, and leave it there", why: "Ursula and Kuruk are full of these, and they make the real code hard to find." },
            { text: "Make a copy called Elevator_old_2.java", why: "Now there are two elevators to get confused by." }
          ], explain: "That's what Git is for. Write a clear message when you delete it." }
      ]
    },
    {
      id: "v3", title: "Practice with v3", minutes: 7,
      blocks: [
        { type: "note", title: "These are planted", html: "<p>The next four aren't from our robots. We put the bugs there on purpose. They're the mistakes that people make most often in v3.</p>" },
        { type: "question", code: true, id: "v3-1", prompt: "You press the button, and the <strong>whole robot</strong> freezes. Which line needs help?",
          options: [
            { text: "public Command raise() {", why: "This only starts the method." },
            { text: "  return run(coroutine -&gt; {", why: "run() is right for a command that owns this mechanism." },
            { text: "        while (!atTop()) { motor.setThrottle(0.5); }", correct: true },
            { text: "      })", why: "It ends the coroutine." },
            { text: "      .whenExited(() -&gt; motor.setThrottle(0))", why: "It stops the motor. We need that." },
            { text: "      .named(\"Raise\");", why: "Every command needs a name." },
            { text: "}", why: "Java needs this one." }
          ],
          fix: "while (!atTop()) {\n  motor.setThrottle(0.5);\n  coroutine.yield();        // let everyone else have a turn\n}",
          explain: "There's no <code>coroutine.yield()</code>, so nothing else ever gets a turn. When the whole robot freezes, look for a loop without a yield." },
        { type: "question", code: true, id: "v3-2", prompt: "The intake keeps running after the driver lets go. Which line is wrong?",
          options: [
            { text: "public Command collect() {", why: "This only starts the method." },
            { text: "  return run(coroutine -&gt; {", why: "That's the right way to start." },
            { text: "        motor.setThrottle(0.8);", why: "It turns the motor on, and it should." },
            { text: "        coroutine.park();", why: "It keeps the command going until it's canceled. That's right." },
            { text: "        motor.setThrottle(0);", correct: true },
            { text: "      })", why: "It ends the coroutine." },
            { text: "      .named(\"Collect\");", why: "Every command needs a name." },
            { text: "}", why: "Java needs this one." }
          ],
          fix: "return run(coroutine -> {\n      motor.setThrottle(0.8);\n      coroutine.park();\n    })\n    .whenExited(() -> motor.setThrottle(0))\n    .named(\"Collect\");",
          explain: "The code never gets past <code>park()</code>, so that line never runs. Cleaning up belongs in <code>whenExited</code>." },
        { type: "question", code: true, id: "v3-3", prompt: "The elevator should stop at the top, but it stops right away at the <strong>bottom</strong>. Which line is wrong?",
          options: [
            { text: "private final DigitalInput topSwitch = new DigitalInput(1);  // reads false when pressed", why: "Read the comment. It's a clue." },
            { text: "public boolean atTop() {", why: "The name is right. Is the answer right?" },
            { text: "  return topSwitch.get();", correct: true },
            { text: "}", why: "Java needs this one." },
            { text: "public Command raise() {", why: "This only starts the method." },
            { text: "  return run(coroutine -&gt; {", why: "That's the right way to start." },
            { text: "        while (!atTop()) {", why: "“While we're not at the top.” That's what we want." },
            { text: "          motor.setThrottle(0.5);", why: "It goes up at half power, as it should." },
            { text: "          coroutine.yield();", why: "Good. It lets the others have a turn." },
            { text: "        }", why: "Java needs this one." },
            { text: "      })", why: "It ends the coroutine." },
            { text: "      .whenExited(() -&gt; motor.setThrottle(0))", why: "It stops the motor. We need that." },
            { text: "      .named(\"Raise\");", why: "Every command needs a name." },
            { text: "}", why: "Java needs this one." }
          ],
          fix: "public boolean atTop() {\n  return !topSwitch.get();     // the switch reads false when it's pressed\n}",
          explain: "The answer is backward. At the bottom, the switch isn't pressed, so it reads true, and the code thinks that it's at the top. Show the switch on the dashboard, and press it by hand." },
        { type: "question", code: true, id: "v3-4", prompt: "“Drive, then score” starts scoring <strong>while the robot is still driving</strong>. Which line is wrong?",
          options: [
            { text: "return Command.requiring(drive, arm, intake)", why: "It uses all three, so it needs all three." },
            { text: "    .executing(coroutine -&gt; {", why: "That's the right way to start." },
            { text: "      coroutine.fork(drive.toGoal());", correct: true },
            { text: "      coroutine.await(arm.goToHigh());", why: "It waits for the arm. That's right." },
            { text: "      coroutine.await(intake.eject());", why: "It ejects last, and it should." },
            { text: "    })", why: "It ends the coroutine." },
            { text: "    .named(\"Drive and Score\");", why: "Every command needs a name." }
          ],
          fix: "coroutine.await(drive.toGoal());      // wait until we're there\ncoroutine.await(arm.goToHigh());\ncoroutine.await(intake.eject());",
          explain: "<code>fork</code> starts a command and goes straight on. <code>await</code> waits until it's done." },
        { type: "question", id: "v3-5", prompt: "You fixed a bug, and it works on the first try. What's next?",
          options: [
            { text: "Break it again on purpose, or try the old steps, and then test what's near it", correct: true },
            { text: "Move on to the next bug, since it works", why: "It may have worked by luck." },
            { text: "Delete the code around it, in case it causes trouble too", why: "You'd break things that work." }
          ], explain: "Do the exact thing that failed before. Then check that you didn't break anything else." },
        { type: "links", title: "Our real code", items: [
          { text: "Kuruk 2026", url: "https://github.com/5041CyBears/Kuruk-2026-Robot-Code" },
          { text: "Ursula 2025", url: "https://github.com/5041CyBears/Ursula-2025-Robot-Code" }
        ] }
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
          { text: "Because it's faster to deploy", why: "It takes the same time." }
        ], explain: "Three changes at once give you three suspects." },
      { id: "f3", lesson: "method", prompt: "A crash message lists ten files. Which one do you open?",
        options: [
          { text: "The first one that's ours", correct: true },
          { text: "The last one in the list", why: "That's usually deep inside WPILib." },
          { text: "The longest one", why: "The length doesn't tell you anything." }
        ], explain: "Look for <code>frc.robot</code>." },
      { id: "f14", lesson: "connect", prompt: "The robot lights are green, but the code light is red. What's wrong?",
        options: [
          { text: "The program isn't running", correct: true },
          { text: "The battery is unplugged", why: "Then every robot light would be red." },
          { text: "The radio is off", why: "Then you couldn't reach the robot over Wi-Fi." }
        ], explain: "Read the errors." },
      { id: "f15", lesson: "connect", prompt: "Everything else is green, and the robot ignores the gamepad. What do you check?",
        options: [
          { text: "That it's plugged in, and in the right slot", correct: true },
          { text: "The radio", why: "It's working." },
          { text: "The main breaker, and the battery's plug", why: "The robot is on." }
        ], explain: "Press a button and see whether the Driver Station shows it." },
      { id: "f16", lesson: "connect", prompt: "Why try a cable?",
        options: [
          { text: "To see whether the Wi-Fi is the problem", correct: true },
          { text: "To charge the robot", why: "It doesn't." },
          { text: "To make the robot's code run faster than before", why: "It doesn't." }
        ], explain: "If the cable works, look at the radio or network." },
      { id: "f4", lesson: "kuruk", prompt: "Two commands that need the same mechanism are on the same button. What happens?",
        options: [
          { text: "The second one to start cancels the first", correct: true },
          { text: "They both run at half speed", why: "Only one can own the mechanism." },
          { text: "The program doesn't compile", why: "It compiles. That's why it's easy to miss." }
        ], explain: "Give each one its own button." },
      { id: "f5", lesson: "kuruk", prompt: "How do you find two jobs on the same button?",
        options: [
          { text: "Make a table of all the buttons", correct: true },
          { text: "Press every button at the same time", why: "That would make a mess, and it isn't safe." },
          { text: "Look at the wiring", why: "It's in the code." }
        ], explain: "One row for each button." },
      { id: "f6", lesson: "kuruk", prompt: "You think that a tired battery is making the shots short. What's a good test?",
        options: [
          { text: "Put in a fresh battery, and change nothing else", correct: true },
          { text: "Put in a fresh battery, and raise the shooter speed too", why: "If it works, you won't know which one did it." },
          { text: "Shoot from closer", why: "That hides the problem." }
        ], explain: "One change, one answer." },
      { id: "f7", lesson: "ursula", prompt: "A method called <code>stop()</code> also resets the encoder to zero. What's wrong with that?",
        options: [
          { text: "It does something that its name doesn't say", correct: true },
          { text: "Encoders can't be reset while the program is running", why: "They can." },
          { text: "It should be called twice", why: "That would reset it twice." }
        ], explain: "Someone who calls <code>stop()</code> won't expect to lose the arm's position." },
      { id: "f8", lesson: "ursula", prompt: "The Driver Station shows errors for a CAN ID that isn't on the robot. Where does it come from?",
        options: [
          { text: "Code that still creates that device", correct: true },
          { text: "A loose battery", why: "That would affect everything." },
          { text: "The driver's gamepad", why: "It isn't on the CAN bus." }
        ], explain: "Search the code for that number." },
      { id: "f9", lesson: "ursula", prompt: "Why is it safe to delete old code?",
        options: [
          { text: "Git keeps every version that you committed", correct: true },
          { text: "The robot saves a copy each time you deploy", why: "Don't count on it." },
          { text: "Nobody ever needs old code", why: "Sometimes we do. Git has it." }
        ], explain: "Commit first, then delete." },
      { id: "f10", lesson: "v3", prompt: "The whole robot freezes when a command starts. What do you look for?",
        options: [
          { text: "A loop without <code>coroutine.yield()</code>", correct: true },
          { text: "A command without a name", why: "It gives an error, but it doesn't freeze." },
          { text: "A motor with the wrong ID", why: "You'd get a CAN error, and the rest would run." }
        ], explain: "One greedy loop stops everyone." },
      { id: "f11", lesson: "v3", prompt: "Where does “turn the motor off” go?",
        options: [
          { text: "In <code>whenExited</code>", correct: true },
          { text: "After <code>coroutine.park()</code>", why: "The code never gets there." },
          { text: "In the button's code", why: "The command should clean up after itself." }
        ], explain: "Then it stops, however the command ends." },
      { id: "f12", lesson: "v3", prompt: "You used <code>fork</code>, but you wanted to wait. What do you change it to?",
        options: [
          { text: "<code>await</code>", correct: true },
          { text: "<code>park</code>", why: "That stays there forever." },
          { text: "<code>yield</code>", why: "That only skips to the next loop." }
        ], explain: "Fork goes on. Await waits." },
      { id: "f13", lesson: "v3", prompt: "A limit switch seems to work backward. What do you do first?",
        options: [
          { text: "Show it on the dashboard, and press it by hand", correct: true },
          { text: "Unplug it, and drive without it", why: "Then nothing stops the mechanism." },
          { text: "Turn the switch upside down", why: "The signal would be the same." }
        ], explain: "See what it really says. Then fix the <code>!</code>." }
    ]
  }
};
