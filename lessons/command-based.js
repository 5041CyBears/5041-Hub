// Command-Based Java with Commands v3 (FRC). 5041 is starting on v3 in 2027.
// API checked against wpilibsuite/allwpilib (org.wpilib.command3) in December 2026.
// WPILib 2027 is still in beta, so check the names again after Kickoff.
window.TRAINING_LESSON = {
  certificateTitle: "FRC Command-Based Java (Commands v3)",
  goals: [
    "Split a robot into mechanisms and commands.",
    "Write a command that does its job a little at a time.",
    "Make sure that a motor stops, however the command ends.",
    "Explain what happens when two commands want the same mechanism.",
    "Build an autonomous routine from small commands."
  ],

  lessons: [
    {
      id: "idea", title: "Mechanisms and commands", minutes: 7,
      blocks: [
        { type: "note", title: "We're using v3", html: "<p>5041 is moving to <strong>Commands v3</strong> in 2027. Our older robots use v2, and so do most videos. If an example says <code>extends SubsystemBase</code>, it's v2, and it won't work in our project.</p>" },
        { type: "text", html: "<p>A big robot program gets messy fast. Command-based code keeps it tidy.</p>" },
        { type: "cards", items: [
          { title: "Mechanism", html: "A part of the robot. It owns the hardware. <em>Intake, arm, drivetrain</em>" },
          { title: "Command", html: "Something that a mechanism does. <em>Run the intake, raise the arm</em>" },
          { title: "Trigger", html: "What starts a command. <em>A button, a limit switch</em>" },
          { title: "Scheduler", html: "Runs about 50 times a second. It decides which commands get a turn." }
        ] },
        { type: "image", wide: true, src: "programming/command-structure.svg", alt: "Diagram from left to right. Triggers such as a button, a sensor or autonomous go to the scheduler. Every 20 milliseconds the scheduler checks triggers, settles conflicts and runs each command a bit. The commands Collect, Go to High and Drive each control one mechanism: Intake, Elevator and Drivetrain", caption: "Follow it from left to right. Nothing reaches a motor without going through a command." },
        { type: "list", title: "Follow one button press", numbered: true, items: [
          "The driver holds the right bumper. That's a <strong>trigger</strong>.",
          "The <strong>scheduler</strong> sees it, and checks who has the intake. Nobody, so Collect can start.",
          "The <strong>Collect command</strong> tells the <strong>Intake mechanism</strong> to run its motor.",
          "20 milliseconds later, the scheduler comes around again. Collect looks at the switch: no piece yet, so it keeps going.",
          "There's a piece! Collect ends, and the intake is free for the next command."
        ] },
        { type: "sort", id: "idea-1", prompt: "Mechanism, command or trigger?", bins: ["Mechanism", "Command", "Trigger"],
          items: [
            { text: "The elevator", bin: 0, why: "It's a part that owns motors." },
            { text: "Go to the high position", bin: 1, why: "It's an action." },
            { text: "The right bumper is held", bin: 2, why: "It starts an action." },
            { text: "The shooter wheels and their encoder", bin: 0, why: "It's hardware that belongs together." },
            { text: "A limit switch is pressed", bin: 2, why: "A sensor can start a command too." }
          ], explain: "Things are mechanisms. Actions are commands." },
        { type: "text", html: "<h3>Now find them on a real robot</h3><p>A mechanism is a part that <strong>could move on its own</strong>. Look for anything with its own motor: something that lifts, something that swings, something that spins, and whatever drives the robot around.</p>" },
        { type: "image", src: "5041/ursula-front.jpg", alt: "Our 2025 robot Ursula from the front corner. Two tall aluminum uprights hold an elevator. In front are rollers on a shaft, more wheels near the floor, and four dark red covers over the swerve modules", caption: "Ursula, our 2025 robot. How many mechanisms can you count?" },
        { type: "question", id: "idea-2", prompt: "You're writing code for Ursula. Which is the best way to split it?",
          options: [
            { text: "Drivetrain, elevator, coral arm, coral rollers and algae intake", correct: true },
            { text: "One mechanism for everything, so that it can share variables", why: "Then only one thing on the whole robot can run at a time." },
            { text: "One mechanism for each motor on the robot", why: "The two elevator motors always work together, so they belong together." }
          ], explain: "Ask: could these two parts need to do different things at the same time? If so, split them." }
      ]
    },
    {
      id: "mechanism", title: "Write a mechanism", minutes: 6,
      blocks: [
        { type: "code", code: "public class Intake implements Mechanism {\n  // CAN bus S0, CAN ID 12, NEO motor\n  private final SparkMax motor =\n      new SparkMax(CANPort.CAN_S0, 12, MotorType.kBrushless);\n  private final DigitalInput pieceSwitch = new DigitalInput(0);\n\n  public boolean hasPiece() {\n    return !pieceSwitch.get();     // reads false when pressed. Check yours!\n  }\n\n  public Command collect() {\n    return run(coroutine -> {\n          while (!hasPiece()) {\n            motor.setThrottle(0.8);\n            coroutine.yield();     // let everything else have a turn\n          }\n        })\n        .whenExited(() -> motor.setThrottle(0))\n        .named(\"Collect\");\n  }\n}" },
        { type: "cards", items: [
          { title: "run(…)", html: "Makes a command that owns this mechanism." },
          { title: "coroutine.yield()", html: "“I've done my bit. Come back to me in the next loop.”" },
          { title: "whenExited(…)", html: "Runs when the command ends for <strong>any</strong> reason." },
          { title: "named(…)", html: "Every v3 command needs a name. You'll see it in the logs." }
        ] },
        { type: "question", id: "mechanism-1", prompt: "What happens if you forget <code>coroutine.yield()</code> in that loop?",
          options: [
            { text: "The whole robot program freezes", correct: true },
            { text: "The intake runs faster, because it doesn't wait", why: "Nothing else can run, not even the driving." },
            { text: "Only the intake stops", why: "All commands share the same loop." }
          ], explain: "Every <code>while</code> loop in a v3 command needs a <code>yield</code>. Look for this first when the robot freezes." },
        { type: "question", id: "mechanism-2", prompt: "The driver lets go of the button before there's a piece. What stops the motor?",
          options: [
            { text: "<code>whenExited</code>", correct: true },
            { text: "The end of the <code>while</code> loop", why: "The command was canceled, so the code never gets there." },
            { text: "<code>named</code>", why: "It only gives the command its name." }
          ], explain: "If you stop the motor on the line after the loop, it only stops when the job is finished." },
        { type: "question", id: "mechanism-3", prompt: "Why is the motor <code>private</code>?",
          options: [
            { text: "So other code has to go through the mechanism's own safe commands", correct: true },
            { text: "So the program runs faster", why: "It doesn't change the speed." },
            { text: "So other teams can't read our code", why: "It's public on GitHub. <code>private</code> is about classes." }
          ], explain: "The mechanism can check its limit switches every time, and nobody can skip it." },
        { type: "order", id: "mechanism-4", prompt: "The driver holds the button until there's a piece. Put it in order.",
          steps: [
            "The button is pressed, and the scheduler starts the command",
            "The motor turns on",
            "The command yields, and the rest of the robot gets a turn",
            "The loop checks again, and now there's a piece",
            "<code>whenExited</code> turns the motor off"
          ],
          hint: "Start, do a little, let the others go, check, clean up.", explain: "Do a little, then yield. That's the rhythm of every v3 command." }
      ]
    },
    {
      id: "share", title: "Who gets the mechanism?", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Only <strong>one command at a time</strong> can own a mechanism. When a new one wants it, the old one is canceled.</p>" },
        { type: "code", code: "driver.rightBumper().whileTrue(intake.collect());   // runs while held\ndriver.leftBumper().onTrue(arm.goToHigh());         // one press starts it\n\nintake.setDefaultCommand(intake.idle());            // when nothing else needs it" },
        { type: "question", id: "share-1", prompt: "“Collect” is running. The driver presses “eject,” which also needs the intake. What happens?",
          options: [
            { text: "Collect is canceled, and eject runs", correct: true },
            { text: "They take turns", why: "Two commands can't own the same mechanism." },
            { text: "Eject waits until collect is done", why: "With the same priority, the new one takes over." }
          ], explain: "So a driver can always change their mind. You can also give a command a higher <strong>priority</strong> if it must not be interrupted." },
        { type: "sort", id: "share-2", prompt: "Which one fits?", bins: ["whileTrue", "onTrue", "Default command"],
          items: [
            { text: "Run the intake only while the button is held", bin: 0, why: "It's canceled when you let go." },
            { text: "Send the arm up with one tap", bin: 1, why: "It keeps going until it gets there." },
            { text: "Drive with the sticks whenever nothing else is driving", bin: 2, why: "It comes back by itself after an automatic move." }
          ], explain: "Say it out loud: “while I hold it,” “when I press it,” or “the rest of the time.”" },
        { type: "question", id: "share-3", prompt: "An arm command ends when the arm reaches the top. Then the arm slowly falls. Why?",
          options: [
            { text: "Nothing is holding it up any more", correct: true },
            { text: "The encoder lost its count", why: "It would still know where it is." },
            { text: "The scheduler is too slow", why: "It's gravity, not timing." }
          ], explain: "End the command with <code>coroutine.park()</code>. The command stays in charge and holds the arm until another one takes over." }
      ]
    },
    {
      id: "kuruk", title: "Kuruk's code, then and now", minutes: 8,
      blocks: [
        { type: "text", html: "<p>This is how Kuruk fed balls to its shooter in 2026. It's v2, so the command is a <strong>class in its own file</strong>. This one is shortened. The real file has 48 lines.</p>" },
        { type: "code", code: "// Commands v2: ShooterIntakeIn.java, from Kuruk\npublic class ShooterIntakeIn extends Command {\n  public ShooterIntakeIn(ShooterIntake feeder, FuelIntake intake) {\n    m_ShooterIntake = feeder;\n    m_FuelIntake = intake;\n    addRequirements(m_ShooterIntake, m_FuelIntake);\n  }\n  public void execute() {                 // again and again\n    m_ShooterIntake.SIntakeIn();\n    m_FuelIntake.FIntakeOut();\n  }\n  public void end(boolean interrupted) {  // finished or canceled\n    m_ShooterIntake.stop();\n    m_FuelIntake.stop();\n  }\n  public boolean isFinished() { return false; }\n}" },
        { type: "text", html: "<p>Here's the same job in v3. It fits in one method.</p>" },
        { type: "code", code: "// Commands v3\npublic static Command feed(ShooterIntake feeder, FuelIntake intake) {\n  return Command.requiring(feeder, intake)\n      .executing(coroutine -> {\n        feeder.in();\n        intake.out();\n        coroutine.park();       // keep going until someone cancels it\n      })\n      .whenExited(() -> {\n        feeder.stop();\n        intake.stop();\n      })\n      .named(\"Feed\");\n}" },
        { type: "sort", id: "kuruk-1", prompt: "What does each v2 part turn into?", bins: ["requiring", "coroutine", "whenExited"],
          items: [
            { text: "addRequirements(feeder, intake)", bin: 0, why: "It says which mechanisms the command owns." },
            { text: "end(boolean interrupted)", bin: 2, why: "It runs when the command stops, for any reason." },
            { text: "isFinished() returns false", bin: 1, why: "Now it's coroutine.park(): never finish by yourself." },
            { text: "execute()", bin: 1, why: "The work goes inside the coroutine." }
          ], explain: "The ideas are the same. Only the places have moved." },
        { type: "question", id: "kuruk-2", prompt: "Kuruk had more than ten command files that did simple jobs like this one. What's the biggest win from moving them into methods?",
          options: [
            { text: "You can see what a mechanism does by opening one file", correct: true },
            { text: "The robot reacts faster, because there's less code to run", why: "It runs at the same speed." },
            { text: "You don't need to say which mechanisms a command uses any more", why: "You do. That's still what stops two commands from fighting." }
          ], explain: "Less to open, less to copy, and less to forget." },
        { type: "text", html: "<h3>Kuruk's autonomous was all timers</h3>" },
        { type: "cards", items: [
          { title: "0.25 seconds", html: "Move the intake arm" },
          { title: "2.1 seconds", html: "Drive slowly" },
          { title: "1 second", html: "Spin up the shooter" },
          { title: "10 seconds", html: "Shoot and feed" }
        ] },
        { type: "question", id: "kuruk-3", prompt: "It worked well with a fresh battery. With a tired one, which timer causes the first problem?",
          options: [
            { text: "The 2.1 seconds of driving, because the robot goes a different distance", correct: true },
            { text: "The 10 seconds of shooting, because the balls run out", why: "They run out at about the same time either way." },
            { text: "None of them, because the clock isn't affected by the battery", why: "The clock is fine. The motors aren't." }
          ], explain: "“Drive for 2.1 seconds” isn't the same as “drive 5 feet.” Use the wheel encoders to end the move, and keep a timeout for safety." },
        { type: "question", id: "kuruk-4", prompt: "How could v3 improve the “spin up for 1 second” step?",
          options: [
            { text: "<code>coroutine.waitUntil(shooter::atSpeed, Seconds.of(2))</code>", correct: true },
            { text: "<code>coroutine.wait(Seconds.of(3))</code>, to be safe", why: "It's still a guess, and it wastes two seconds." },
            { text: "Skip it, since the wheel speeds up while it's shooting", why: "The first few balls would fall short." }
          ], explain: "Wait for the wheel, but never for more than 2 seconds." }
      ]
    },
    {
      id: "combine", title: "Build a routine", minutes: 6,
      blocks: [
        { type: "code", code: "public static Command scoreAndLeave(Drivetrain drive, Arm arm, Intake intake) {\n  return Command.requiring(drive, arm, intake)\n      .executing(coroutine -> {\n        // drive and raise the arm together, and wait for both\n        coroutine.awaitAll(drive.toGoal(), arm.goToHigh());\n\n        coroutine.await(intake.eject());      // then drop the piece\n        coroutine.wait(Seconds.of(0.3));      // give it time to fall\n        coroutine.await(drive.backUp());\n      })\n      .named(\"Score and Leave\");\n}" },
        { type: "cards", items: [
          { title: "await", html: "Run this command, and wait until it's done." },
          { title: "awaitAll", html: "Run these together. Go on when <strong>all</strong> are done." },
          { title: "awaitAny", html: "Run these together. Go on when the <strong>first</strong> is done." },
          { title: "fork", html: "Start it, and don't wait." }
        ] },
        { type: "sort", id: "combine-1", prompt: "Which one do you use?", bins: ["await", "awaitAll", "awaitAny"],
          items: [
            { text: "Raise the arm, then drop the piece", bin: 0, why: "One after the other." },
            { text: "Drive and raise the arm, and go on when both are done", bin: 1, why: "Both have to finish." },
            { text: "Look for a piece, but give up after 3 seconds", bin: 2, why: "Whichever comes first." }
          ], explain: "“Then,” “and,” “or.” Say the sentence, and you'll know which one." },
        { type: "question", id: "combine-2", prompt: "In a test, the arm never quite reaches its target, so autonomous gets stuck. How do you protect the rest?",
          options: [
            { text: "Add <code>.withTimeout(…)</code>, then find out why it doesn't get there", correct: true },
            { text: "Take the arm step out", why: "You'd lose the points." },
            { text: "Make the target exact, with no tolerance", why: "It would get stuck more often." }
          ], explain: "The timeout saves the match. A good tolerance and tuning fix the cause." },
        { type: "links", title: "Official docs and examples", items: [
          { text: "WPILib's Commands v3 example robot", url: "https://github.com/wpilibsuite/allwpilib/tree/main/wpilibjExamples/src/main/java/org/wpilib/examples/hatchbotcmdv3" },
          { text: "New for 2027 (all changes)", url: "https://docs.wpilib.org/en/latest/docs/yearly-overview/yearly-changelog.html" },
          { text: "FRCSoftware.org: write your first 2027 robot program", url: "https://frcsoftware.org/learning-course/stage1/stage1a/kitbot-drivetrain/" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "idea", prompt: "What's a mechanism in Commands v3?",
        options: [
          { text: "A part of the robot that owns its hardware", correct: true },
          { text: "A list of the buttons on the driver's gamepad", why: "Those are triggers." },
          { text: "One step in the autonomous routine, such as a turn", why: "That's a command." }
        ], explain: "In v2 it was called a subsystem." },
      { id: "f2", lesson: "idea", prompt: "An example says <code>extends SubsystemBase</code>. What do you know?",
        options: [
          { text: "It's v2, so it won't work in our v3 project", correct: true },
          { text: "It's newer than our code", why: "v3 is the newer one." },
          { text: "It's for a different robot, but you can paste it in", why: "v2 and v3 commands don't mix." }
        ], explain: "Look for <code>org.wpilib.command3</code> at the top of the file." },
      { id: "f3", lesson: "idea", prompt: "What does the scheduler do?",
        options: [
          { text: "Gives each running command its turn", correct: true },
          { text: "Sets the order that code is deployed in", why: "That's not its job." },
          { text: "Plans when the team meets", why: "Wrong schedule!" }
        ], explain: "About 50 times a second." },
      { id: "f4", lesson: "mechanism", prompt: "What does <code>coroutine.yield()</code> do?",
        options: [
          { text: "Lets the rest of the robot run, then comes back", correct: true },
          { text: "Ends the command and stops its motors", why: "The command goes on in the next loop." },
          { text: "Waits one full second before the next line", why: "It waits only until the next loop, about 20 ms." }
        ], explain: "No yield, no robot." },
      { id: "f5", lesson: "mechanism", prompt: "Which one runs even when a command is canceled?",
        options: [
          { text: "<code>whenExited</code>", correct: true },
          { text: "The line right after the <code>while</code> loop", why: "A canceled command never gets there." },
          { text: "<code>named</code>", why: "It only sets the name." }
        ], explain: "Turn motors off there." },
      { id: "f6", lesson: "mechanism", prompt: "How do you make a SPARK MAX run a NEO at 80%?",
        options: [
          { text: "<code>motor.setThrottle(0.8)</code>", correct: true },
          { text: "<code>motor.set(80)</code>", why: "It was <code>set</code> before 2027, and the range is −1 to 1." },
          { text: "<code>motor.setVoltage(\"80%\")</code>", why: "That takes a number of volts." }
        ], explain: "−1 is full reverse, and 1 is full forward." },
      { id: "f7", lesson: "mechanism", prompt: "Two commands need to know if we have a piece. Where does the check go?",
        options: [
          { text: "In the intake mechanism, as <code>hasPiece()</code>", correct: true },
          { text: "Copied into both commands, so that each one has it", why: "You'd have two copies to fix." },
          { text: "On the driver's dashboard", why: "That only shows it." }
        ], explain: "Write it once." },
      { id: "f8", lesson: "share", prompt: "Two commands with the same priority want the arm. Who gets it?",
        options: [
          { text: "The newer one", correct: true },
          { text: "The one that started first", why: "It's canceled." },
          { text: "Both, half of the time each", why: "Only one can own it." }
        ], explain: "The driver's last request wins." },
      { id: "f9", lesson: "share", prompt: "What's a default command?",
        options: [
          { text: "What a mechanism does when nothing else needs it", correct: true },
          { text: "The first command to run in autonomous", why: "You choose that one yourself." },
          { text: "The command that can never be canceled", why: "It gives way to any other command." }
        ], explain: "Driving with the sticks is a good one." },
      { id: "f10", lesson: "share", prompt: "An arm has to stay up after it gets there. What do you use?",
        options: [
          { text: "<code>coroutine.park()</code>", correct: true },
          { text: "A longer timeout on the command", why: "It still ends in the end." },
          { text: "<code>coroutine.yield()</code>, just once", why: "It gives you only one more loop." }
        ], explain: "The command stays in charge until another one takes over." },
      { id: "f11", lesson: "kuruk", prompt: "In v2, a command that never ends has <code>isFinished()</code> return false. What do you write in v3?",
        options: [
          { text: "<code>coroutine.park()</code>", correct: true },
          { text: "<code>coroutine.yield()</code>, once, at the end", why: "It gives you one more loop, and then the command ends." },
          { text: "Nothing. v3 commands never end by themselves", why: "They end when the code reaches the bottom." }
        ], explain: "Stay here until someone cancels me." },
      { id: "f12", lesson: "kuruk", prompt: "An autonomous step is “drive for 2.1 seconds.” What's the weak point?",
        options: [
          { text: "The distance changes with the battery and the floor", correct: true },
          { text: "The robot's clock gets slower in a long match", why: "It keeps good time." },
          { text: "Commands can't be shorter than 3 seconds", why: "They can be any length." }
        ], explain: "End it with a sensor. Keep the timer as a backup." },
      { id: "f13", lesson: "combine", prompt: "What does <code>coroutine.await(…)</code> do?",
        options: [
          { text: "Runs a command and waits for it to finish", correct: true },
          { text: "Starts a command and goes straight on", why: "That's <code>fork</code>." },
          { text: "Waits for the driver to press a button", why: "That's a trigger." }
        ], explain: "“Do this, then go on.”" },
      { id: "f14", lesson: "combine", prompt: "You want to drive and raise the arm at the same time, and wait for both. What do you use?",
        options: [
          { text: "<code>awaitAll</code>", correct: true },
          { text: "<code>await</code> twice, one after the other", why: "The arm would wait for the drive." },
          { text: "<code>awaitAny</code>", why: "It goes on when the first one is done." }
        ], explain: "“And” means all." },
      { id: "f15", lesson: "combine", prompt: "Why add a timeout to an autonomous step?",
        options: [
          { text: "So one stuck step can't ruin the rest", correct: true },
          { text: "So every step takes exactly the same time", why: "It can end sooner." },
          { text: "So the motors use less power", why: "It isn't about power." }
        ], explain: "Hope for the best. Plan for a jam." }
    ]
  }
};
