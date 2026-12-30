// Command-Based Java (FRC). WPILib 2027 adds Commands v3 and keeps v2.
// The ideas here fit both. Code samples use v2 style; check the 2027 docs for package names.
window.TRAINING_LESSON = {
  certificateTitle: "FRC Command-Based Java",
  goals: [
    "Split a robot into subsystems and commands.",
    "Write a subsystem that hides its hardware.",
    "Explain what starts and stops a command.",
    "Use requirements to prevent two commands fighting.",
    "Build a routine from small commands."
  ],

  lessons: [
    {
      id: "idea", title: "Subsystems and commands", minutes: 5,
      blocks: [
        { type: "text", html: "<p>A big robot program gets messy fast. Command-based code keeps it tidy with two ideas.</p>" },
        { type: "cards", items: [
          { title: "Subsystem", html: "A part of the robot. It owns the hardware. <em>Intake, arm, drivetrain</em>" },
          { title: "Command", html: "Something that a subsystem does. <em>Run the intake, raise the arm</em>" },
          { title: "Trigger", html: "What starts a command. <em>A button, a sensor</em>" },
          { title: "Scheduler", html: "Runs in the background about 50 times a second. It decides which commands are running." }
        ] },
        { type: "sort", id: "idea-1", prompt: "Subsystem, command or trigger?", bins: ["Subsystem", "Command", "Trigger"],
          items: [
            { text: "The elevator", bin: 0, why: "It's a part that owns motors." },
            { text: "Go to the high position", bin: 1, why: "It's an action." },
            { text: "The right bumper is held", bin: 2, why: "It starts an action." },
            { text: "The shooter wheels and their encoder", bin: 0, why: "It's hardware that belongs together." },
            { text: "The beam break sees a piece", bin: 2, why: "A sensor can start a command too." }
          ], explain: "Things are subsystems. Actions are commands." },
        { type: "note", title: "v2 or v3?", html: "<p>WPILib 2027 has a new version, Commands v3, and still supports v2. They use the same ideas, but the code looks different. In v3, for example, a subsystem is called a <strong>mechanism</strong>. The code here is v2. Ask which one we're using, and don't mix examples from both.</p>" },
        { type: "question", id: "idea-2", prompt: "Where should the intake motor's code be?",
          options: [
            { text: "In the intake subsystem only", correct: true },
            { text: "In each command that uses the intake", why: "If the motor changes, you'd have to fix all of them." },
            { text: "In the main Robot file, so it's easy to find", why: "It fills up with everything." }
          ], explain: "One owner for each motor." }
      ]
    },
    {
      id: "subsystem", title: "Write a subsystem", minutes: 6,
      blocks: [
        { type: "text", html: "<p>Keep the motor <code>private</code>. Give other code clear actions to call.</p>" },
        { type: "code", code: "public class Intake extends SubsystemBase {\n  private final SparkMax motor = new SparkMax(12, MotorType.kBrushless);\n  private final DigitalInput beam = new DigitalInput(0);\n\n  public boolean hasPiece() {\n    return !beam.get();          // the beam reads false when it's blocked\n  }\n\n  public Command collect() {\n    return run(() -> motor.set(0.8))\n        .until(this::hasPiece)\n        .finallyDo(() -> motor.set(0));\n  }\n}" },
        { type: "question", id: "subsystem-1", prompt: "In <code>collect()</code>, what makes the intake stop when it has a piece?",
          options: [
            { text: "<code>.until(this::hasPiece)</code>", correct: true },
            { text: "<code>motor.set(0.8)</code>", why: "That's what runs it." },
            { text: "<code>private final</code>", why: "That keeps other code from touching the motor." }
          ], explain: "Read it out loud: run the motor, until it has a piece, and finally set it to 0." },
        { type: "question", id: "subsystem-2", prompt: "Why is <code>finallyDo</code> better than stopping the motor only when the piece arrives?",
          options: [
            { text: "It also stops if the command is interrupted", correct: true },
            { text: "It stops the motor sooner", why: "It's the same moment if a piece arrives." },
            { text: "It uses less battery", why: "It's about safety, not power." }
          ], explain: "A driver may let go early. The motor should stop then too." },
        { type: "question", id: "subsystem-3", prompt: "<code>private</code> stops other classes from using the motor directly. Why is that good?",
          options: [
            { text: "Everything goes through the subsystem's own safe actions", correct: true },
            { text: "It makes the program run faster", why: "It doesn't change the speed." },
            { text: "It keeps other teams from reading our code", why: "It's public on GitHub. <code>private</code> is about classes." }
          ], explain: "Limits and checks can't be skipped." }
      ]
    },
    {
      id: "life", title: "The life of a command", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "initialize", html: "Once, when it starts." },
          { title: "execute", html: "Again and again, about every 20 ms." },
          { title: "isFinished", html: "Checked each time. True means stop." },
          { title: "end", html: "Once, at the end. It's told whether the command was interrupted." }
        ] },
        { type: "order", id: "life-1", prompt: "A button starts a “raise arm” command. Put the steps in order.",
          steps: [
            "The driver presses the button",
            "<code>initialize</code> runs once",
            "<code>execute</code> runs again and again",
            "<code>isFinished</code> returns true",
            "<code>end</code> runs once"
          ],
          hint: "Start once, repeat, check, finish once.", explain: "Even with short lambda commands, this is what happens underneath." },
        { type: "question", id: "life-2", prompt: "Someone puts <code>while (!atTarget()) { }</code> inside a command. What happens?",
          options: [
            { text: "The whole robot program freezes until the loop ends", correct: true },
            { text: "The arm gets to the target faster", why: "Nothing else can run, not even the code that moves it." },
            { text: "Only that command waits", why: "Everything shares one loop." }
          ], explain: "Never wait in a loop. Do a little bit each time, and let <code>isFinished</code> check." },
        { type: "text", html: "<h3>Requirements</h3><p>A command <strong>requires</strong> the subsystems it uses. Only one command can use a subsystem at a time. If a new one starts, the old one is interrupted.</p>" },
        { type: "question", id: "life-3", prompt: "“Collect” is running. The driver presses “eject.” Both require the intake. What happens?",
          options: [
            { text: "Collect is interrupted, and eject runs", correct: true },
            { text: "They both run and take turns", why: "Two commands can't own the same subsystem." },
            { text: "Eject waits until collect is done", why: "By default, the new one takes over." }
          ], explain: "That's why drivers can always change their minds." },
        { type: "question", id: "life-4", prompt: "You forget to add a requirement. What could you see?",
          options: [
            { text: "A motor that jerks between two commands", correct: true },
            { text: "An error message when you build", why: "Java can't tell that you forgot." },
            { text: "The command never starts", why: "It would start. That's the trouble." }
          ], explain: "Commands made with the subsystem's own <code>run()</code> add the requirement for you." }
      ]
    },
    {
      id: "combine", title: "Buttons and routines", minutes: 6,
      blocks: [
        { type: "code", code: "driver.rightBumper().whileTrue(intake.collect());\ndriver.a().onTrue(arm.goTo(ArmPosition.HIGH));\n\n// An autonomous routine, one small step at a time\nCommand scoreAndLeave = Commands.sequence(\n    arm.goTo(ArmPosition.HIGH).withTimeout(2.0),\n    intake.eject().withTimeout(0.5),\n    drivetrain.driveBack(1.5));" },
        { type: "cards", items: [
          { title: "sequence", html: "One after the other." },
          { title: "parallel", html: "All together. Ends when all are done." },
          { title: "race", html: "All together. Ends when the first is done." },
          { title: "deadline", html: "All together. Ends when one chosen command is done." }
        ] },
        { type: "sort", id: "combine-1", prompt: "Which group fits?", bins: ["Sequence", "Parallel", "Race"],
          items: [
            { text: "Raise the arm, then drop the piece", bin: 0, why: "Order matters." },
            { text: "Raise the arm and drive, and wait for both", bin: 1, why: "Both have to finish." },
            { text: "Run the intake until it has a piece, or for 3 seconds", bin: 2, why: "Whichever comes first ends it." }
          ], explain: "Say it in a sentence. “Then” means sequence. “And” means parallel. “Or” means race." },
        { type: "question", id: "combine-2", prompt: "Autonomous gets stuck on the first step, because the arm never quite reaches its target. How do you protect the rest?",
          options: [
            { text: "Add a timeout, then find out why it doesn't get there", correct: true },
            { text: "Take the arm step out", why: "You'd lose the points." },
            { text: "Make the target exact, with no tolerance", why: "It would get stuck more often." }
          ], explain: "A timeout saves the match. A good tolerance and tuning fix the cause." },
        { type: "question", id: "combine-3", prompt: "The intake should run only while the button is held. Which one do you use?",
          options: [
            { text: "<code>whileTrue</code>", correct: true },
            { text: "<code>onTrue</code>", why: "It starts when pressed, and doesn't stop when you let go." },
            { text: "<code>toggleOnTrue</code>", why: "One press starts it, and another stops it." }
          ], explain: "The name says it: while it's true." },
        { type: "links", title: "Keep learning", items: [
          { text: "WPILib: command-based programming", url: "https://docs.wpilib.org/en/stable/docs/software/commandbased/index.html" },
          { text: "WPILib: the Command API", url: "https://docs.wpilib.org/en/stable/docs/software/commandbased/commands.html" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "idea", prompt: "What's a subsystem?",
        options: [
          { text: "A part of the robot that owns its hardware", correct: true },
          { text: "A list of buttons", why: "Those are triggers." },
          { text: "One step in the autonomous routine, such as a turn", why: "That's a command." }
        ], explain: "Intake, arm, drivetrain." },
      { id: "f2", lesson: "idea", prompt: "What's a command?",
        options: [
          { text: "An action that the robot does", correct: true },
          { text: "A motor", why: "A subsystem owns it." },
          { text: "A file of numbers and settings for the robot", why: "That's constants." }
        ], explain: "Collect, raise, drive." },
      { id: "f3", lesson: "idea", prompt: "What does the scheduler do?",
        options: [
          { text: "Decides which commands are running", correct: true },
          { text: "Sets the order that code is deployed in", why: "Wrong schedule." },
          { text: "Sends code to the robot", why: "That's deploying." }
        ], explain: "It runs about 50 times a second." },
      { id: "f4", lesson: "subsystem", prompt: "Why should motors be private?",
        options: [
          { text: "So other code has to use the safe actions", correct: true },
          { text: "So they use less power", why: "It doesn't change that." },
          { text: "So nobody can see which CAN ID it's on", why: "Anyone can read the code." }
        ], explain: "The subsystem can apply limits every time." },
      { id: "f5", lesson: "subsystem", prompt: "Two commands need to know if we have a piece. Where does the check go?",
        options: [
          { text: "In the intake subsystem, as <code>hasPiece()</code>", correct: true },
          { text: "Copied into both commands, so each one has it", why: "You'd have two copies to fix." },
          { text: "In the Driver Station", why: "It doesn't read our sensors." }
        ], explain: "Write it once." },
      { id: "f6", lesson: "subsystem", prompt: "A motor should stop even when the driver lets go early. What do you use?",
        options: [
          { text: "<code>finallyDo</code>", correct: true },
          { text: "<code>until</code>", why: "It ends the command, but it doesn't stop the motor." },
          { text: "A longer timeout", why: "It would run longer." }
        ], explain: "It runs however the command ends." },
      { id: "f7", lesson: "life", prompt: "How often does <code>execute</code> run?",
        options: [
          { text: "Again and again, about every 20 ms", correct: true },
          { text: "Once", why: "That's <code>initialize</code> or <code>end</code>." },
          { text: "Only at the moment when a button is pressed", why: "It runs as long as the command does." }
        ], explain: "About 50 times a second." },
      { id: "f8", lesson: "life", prompt: "Why is a long <code>while</code> loop bad in a command?",
        options: [
          { text: "It blocks everything else on the robot", correct: true },
          { text: "Java doesn't allow it", why: "It does. That's why it's dangerous." },
          { text: "It uses up the battery much more quickly", why: "It's a timing problem." }
        ], explain: "Everything shares one loop." },
      { id: "f9", lesson: "life", prompt: "What does a requirement prevent?",
        options: [
          { text: "Two commands using one subsystem at once", correct: true },
          { text: "The robot from being enabled", why: "It doesn't do that." },
          { text: "A command from running twice in a match", why: "You can run it as often as you like." }
        ], explain: "One user at a time." },
      { id: "f10", lesson: "life", prompt: "A new command needs the arm while another is using it. What happens by default?",
        options: [
          { text: "The old one is interrupted", correct: true },
          { text: "The new one is ignored until the old one ends", why: "You can set that up, but it isn't the default." },
          { text: "The robot is disabled", why: "It keeps running." }
        ], explain: "The newest one wins." },
      { id: "f11", lesson: "combine", prompt: "Which runs steps one after another?",
        options: [
          { text: "A sequence", correct: true },
          { text: "A parallel group", why: "That runs them together." },
          { text: "A race", why: "That ends when the first is done." }
        ], explain: "“Then” means sequence." },
      { id: "f12", lesson: "combine", prompt: "What does <code>.withTimeout(2.0)</code> do?",
        options: [
          { text: "Ends the command after 2 seconds if it isn't done", correct: true },
          { text: "Waits 2 seconds before starting", why: "It starts right away." },
          { text: "Makes it take exactly 2 seconds", why: "It can end earlier." }
        ], explain: "It's a safety net." },
      { id: "f13", lesson: "combine", prompt: "A button should raise the arm with one tap. What do you use?",
        options: [
          { text: "<code>onTrue</code>", correct: true },
          { text: "<code>whileTrue</code>", why: "The arm would stop when you let go." },
          { text: "<code>whileFalse</code>", why: "It would run when you're not pressing it." }
        ], explain: "One press starts it, and it finishes by itself." }
    ]
  }
};
