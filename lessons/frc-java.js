// FRC Java Basics. Comes before Command-Based Java, so it explains every piece of Java that module uses.
// Class and method names checked against wpilibsuite/allwpilib (org.wpilib) and REVLib for 2027.
window.TRAINING_LESSON = {
  certificateTitle: "FRC Java Basics",
  goals: [
    "Find your way around a robot project.",
    "Store values with the right type, a clear name and units.",
    "Write decisions that keep a mechanism safe.",
    "Write methods, and know why a long loop can freeze a robot.",
    "Read a class, and make objects from it.",
    "Understand the arrows and other new symbols in command code.",
    "Read an error message and go to the right line."
  ],

  lessons: [
    {
      id: "project", title: "What's in a robot program", minutes: 6,
      blocks: [
        { type: "text", html: "<p>Java is the language we write robot code in. You type instructions in plain text files. A tool called the <strong>compiler</strong> checks them and turns them into something the robot can run.</p><p>You don't need to know all of Java. This module covers the parts that you'll meet in our robots' code.</p>" },
        { type: "image", src: "software/vscode.jpg", alt: "A robot project open in WPILib VS Code. The left side lists folders. The right side shows a file called Robot.java", caption: "Files on the left, code on the right. This project is from an earlier season, so some names differ. Screenshot: <a href=\"https://docs.wpilib.org/en/stable/docs/software/vscode-overview/creating-robot-program.html\" target=\"_blank\" rel=\"noopener\">WPILib</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>." },
        { type: "cards", items: [
          { title: "src/main/java", html: "Our code. You'll spend nearly all your time here." },
          { title: "Robot.java", html: "Where the program starts. It makes the mechanisms and connects the buttons." },
          { title: "src/main/deploy", html: "Files that go to the robot with the code, such as autonomous paths." },
          { title: "vendordeps", html: "A list of extra libraries, such as REV's." },
          { title: "build.gradle", html: "Instructions for building. Leave it alone unless the docs tell you to change it." }
        ] },
        { type: "code", code: `public class Robot extends TimedRobot {
  // Runs once, when the robot's code starts
  public Robot() {
    System.out.println("Hello from 5041!");
  }

  // Runs about 50 times a second, all the time
  @Override
  public void robotPeriodic() {
    Telemetry.log("Battery (V)", RobotController.getBatteryVoltage());
  }
}` },
        { type: "list", title: "Read it like a robot", items: [
          "<strong>Curly braces</strong> <code>{ }</code> hold things that belong together. Every <code>{</code> needs a <code>}</code>.",
          "<strong>Semicolons</strong> <code>;</code> end each instruction.",
          "<strong>Two slashes</strong> <code>//</code> start a comment. Java skips it. It's a note for people.",
          "<strong>Capital letters matter.</strong> <code>Motor</code> and <code>motor</code> are two different things.",
          "<strong>@Override</strong> says “WPILib has a version of this, and I'm using mine instead.”"
        ] },
        { type: "question", id: "project-1", prompt: "About how long does the robot have to finish everything in <code>robotPeriodic()</code> before the next turn?",
          options: [
            { text: "20 milliseconds", correct: true },
            { text: "1 full second", why: "It runs about 50 times in each second." },
            { text: "The whole match", why: "It has to come back again and again." }
          ], explain: "1 second ÷ 50 = 0.02 seconds. Remember this number. It explains a lot of the rules in robot code." },
        { type: "sort", id: "project-2", prompt: "Which part of the project do you open?", bins: ["src/main/java", "vendordeps", "src/main/deploy"],
          items: [
            { text: "Change how fast the intake spins", bin: 0, why: "That's our own code." },
            { text: "See whether REV's library is installed", bin: 1, why: "Each library has a file in there." },
            { text: "Find the path for autonomous", bin: 2, why: "Paths are files that go to the robot." },
            { text: "Connect a button to a command", bin: 0, why: "Buttons are connected in our code." }
          ], explain: "When in doubt, start with <code>Robot.java</code> and follow it to the rest." },
        { type: "question", id: "project-3", prompt: "What's the best reason to write a comment?",
          options: [
            { text: "To say why, when the code can't", correct: true },
            { text: "To repeat what each line does", why: "<code>speed = 0.8; // set speed to 0.8</code> tells nobody anything." },
            { text: "To make the program run faster", why: "Java ignores comments." }
          ], explain: "<code>// 0.8, because 1.0 broke the belt</code> is a great comment." }
      ]
    },
    {
      id: "values", title: "Values, names and units", minutes: 6,
      blocks: [
        { type: "text", html: "<p>A <strong>variable</strong> is a box with a name. Its <strong>type</strong> says what can go in the box.</p>" },
        { type: "cards", items: [
          { title: "int", html: "A whole number.<br><code>int motorId = 12;</code>" },
          { title: "double", html: "A number with decimals.<br><code>double armAngleDegrees = 42.5;</code>" },
          { title: "boolean", html: "True or false.<br><code>boolean hasPiece = false;</code>" },
          { title: "String", html: "Text, in double quotes.<br><code>String autoName = \"Left Side\";</code>" }
        ] },
        { type: "sort", id: "values-1", prompt: "Which type would you use?", bins: ["int", "double", "boolean", "String"],
          items: [
            { text: "A motor controller's CAN ID", bin: 0, why: "IDs are whole numbers." },
            { text: "How much power to give a motor, from −1 to 1", bin: 1, why: "You need the decimals." },
            { text: "Whether a limit switch is pressed", bin: 2, why: "It's yes or no." },
            { text: "Battery voltage", bin: 1, why: "12.4 isn't a whole number." },
            { text: "The name of a command", bin: 3, why: "It's text." }
          ], explain: "If you try to put the wrong thing in the box, the code won't build. That's Java helping you." },
        { type: "code", code: `public final class ElevatorConstants {
  public static final int LEFT_MOTOR_ID = 25;
  public static final int RIGHT_MOTOR_ID = 26;

  public static final double MAX_HEIGHT_METERS = 1.35;
  public static final double TOLERANCE_METERS = 0.02;
}` },
        { type: "text", html: "<h3>Numbers that never change get their own home</h3><p><code>final</code> means “nobody can change this.” We put these <strong>constants</strong> in one place and write their names in capitals. If a motor gets a new ID, you fix one line, not ten.</p>" },
        { type: "question", id: "values-2", prompt: "Which name is the most useful in April?",
          options: [
            { text: "<code>scoreHeightMeters</code>", correct: true },
            { text: "<code>height2</code>", why: "Height of what? And where's height 1?" },
            { text: "<code>sh</code>", why: "You'll know what it means for about a week." }
          ], explain: "What it is, and its units. Mixing up inches and meters has broken many robots." },
        { type: "question", id: "values-3", prompt: "A gear ratio is written as <code>double ratio = 18 / 72;</code>. What does Java store?",
          options: [
            { text: "0.0", correct: true },
            { text: "0.25", why: "That's what we wanted. But 18 and 72 are both whole numbers." },
            { text: "4.0", why: "That would be 72 ÷ 18." }
          ], explain: "Dividing two ints throws away the decimals, and <em>then</em> puts 0 in the box. Write <code>18.0 / 72.0</code>. This is a very common bug in robot code." },
        { type: "calc", title: "Try it with real gears",
          intro: "See what each way of writing it gives you.",
          inputs: [
            { id: "a", label: "Driving gear", min: 8, max: 80, step: 1, value: 18, unit: "teeth" },
            { id: "b", label: "Driven gear", min: 8, max: 80, step: 1, value: 72, unit: "teeth" }
          ],
          outputs: [
            { label: "a / b, with ints", unit: "", digits: 2, calc: (v) => Math.trunc(v.a / v.b) },
            { label: "a / b, with doubles", unit: "", digits: 2, calc: (v) => v.a / v.b }
          ],
          say: (v) => v.a % v.b === 0 ? "These match, because it divides evenly. That's what makes this bug so sneaky." : "The int version dropped the decimals.",
          note: "If a mechanism reads zero all the time, look for a division like this." }
      ]
    },
    {
      id: "decide", title: "Decisions that protect the robot", minutes: 6,
      blocks: [
        { type: "text", html: "<p>An <code>if</code> runs its code only when something is true. On a robot, that's how you stop a mechanism from breaking itself.</p>" },
        { type: "code", code: `double power = -gamepad.getLeftY();     // pushing forward gives a negative number

if (Math.abs(power) < 0.1) {
  power = 0;                            // ignore tiny movements of the stick
}

if (power > 0 && height >= MAX_HEIGHT_METERS) {
  power = 0;                            // already at the top: don't go up
} else if (power < 0 && bottomSwitch.get()) {
  power = 0;                            // already at the bottom: don't go down
}

motor.setThrottle(power);` },
        { type: "cards", items: [
          { title: "==  and  !=", html: "Is equal to. Isn't equal to." },
          { title: "<  >  <=  >=", html: "Less, more, and the same with “or equal to.”" },
          { title: "&&", html: "<strong>And.</strong> Both have to be true." },
          { title: "||", html: "<strong>Or.</strong> One is enough." },
          { title: "!", html: "<strong>Not.</strong> Turns true into false." }
        ] },
        { type: "question", id: "decide-1", prompt: "The elevator is at the top, and the driver pushes the stick <strong>down</strong>. What happens?",
          options: [
            { text: "It goes down", correct: true },
            { text: "Nothing, because it's at its limit", why: "The top check also needs <code>power &gt; 0</code>. Down is allowed." },
            { text: "It goes up, past its limit", why: "Down gives a negative power, and nothing here turns it around." }
          ], explain: "A good limit blocks only the dangerous direction. If it blocked both, the elevator could never leave the top." },
        { type: "question", id: "decide-2", prompt: "Shoot only when the wheel is at speed <strong>and</strong> we're aimed. Which one is right?",
          options: [
            { text: "<code>if (atSpeed &amp;&amp; aimed)</code>", correct: true },
            { text: "<code>if (atSpeed || aimed)</code>", why: "It would shoot as soon as either one was true." },
            { text: "<code>if (atSpeed = aimed)</code>", why: "One <code>=</code> puts a value in a box. It doesn't compare." }
          ], explain: "Say the sentence out loud. “And” is <code>&amp;&amp;</code>. “Or” is <code>||</code>." },
        { type: "question", id: "decide-3", prompt: "Why not write <code>if (height == 1.0)</code> to see whether the elevator has arrived?",
          options: [
            { text: "It will almost never be exactly 1.0", correct: true },
            { text: "You can't compare doubles in Java", why: "You can. It just isn't useful here." },
            { text: "The elevator can't go that high", why: "It can. That's not the problem." }
          ], explain: "A sensor might read 0.9987. Ask whether it's <em>close enough</em>: <code>Math.abs(height - 1.0) &lt; TOLERANCE_METERS</code>." },
        { type: "sort", id: "decide-4", prompt: "The left stick reads 0.05 because it's a little worn. What does each version do?", bins: ["Robot stays still", "Robot creeps"],
          items: [
            { text: "<code>motor.setThrottle(stick);</code>", bin: 1, why: "5% power all the time." },
            { text: "<code>if (Math.abs(stick) &lt; 0.1) stick = 0;</code> first", bin: 0, why: "Small values turn into zero." },
            { text: "<code>if (stick &lt; 0.1) stick = 0;</code> first", bin: 0, why: "It stays still. But it also blocks all of reverse. Oops." },
            { text: "<code>motor.setThrottle(stick * 1.0);</code>", bin: 1, why: "Times 1 changes nothing." }
          ], explain: "This is called a <strong>deadband</strong>. <code>Math.abs</code> gives the size of a number without its sign, so the deadband works both ways." }
      ]
    },
    {
      id: "methods", title: "Methods and loops", minutes: 6,
      blocks: [
        { type: "text", html: "<p>A <strong>method</strong> is a job with a name. Some methods <em>do</em> something. Others <em>answer a question</em>.</p>" },
        { type: "code", code: `// Does a job. "void" means that it gives nothing back.
public void setSpeed(double speed) {
  motor.setThrottle(speed);
}

// Answers a question. It gives back a boolean.
public boolean isAtTop() {
  return encoder.getPosition() >= MAX_HEIGHT_METERS;
}

// Using them
setSpeed(0.5);
if (isAtTop()) {
  setSpeed(0);
}` },
        { type: "cards", items: [
          { title: "void", html: "Gives nothing back." },
          { title: "boolean, double…", html: "The type of the answer." },
          { title: "(double speed)", html: "What you have to hand over. It's called a <strong>parameter</strong>." },
          { title: "return", html: "“Here's the answer.” The method ends there." }
        ] },
        { type: "question", id: "methods-1", prompt: "Three commands need to know whether the elevator is at the top. What's the best way?",
          options: [
            { text: "Write <code>isAtTop()</code> once, and call it three times", correct: true },
            { text: "Copy the check into all three commands", why: "When the height changes, someone will fix two of them." },
            { text: "Ask the driver to watch for it", why: "They're busy." }
          ], explain: "One question, one answer, one place to fix it." },
        { type: "text", html: "<h3>Loops repeat</h3><p>A <code>for</code> loop runs a set number of times. A <code>while</code> loop runs until something changes.</p>" },
        { type: "code", code: `// Set up all four swerve modules
for (int i = 0; i < 4; i++) {
  modules[i].stop();
}

// The same thing, easier to read
for (SwerveModule module : modules) {
  module.stop();
}

// DANGER on a robot
while (!isAtTop()) {
  setSpeed(0.5);
}` },
        { type: "question", id: "methods-2", prompt: "You put that last <code>while</code> loop in <code>teleopPeriodic()</code>. The elevator takes 2 seconds to go up. What does the driver notice?",
          options: [
            { text: "The robot ignores the sticks for 2 seconds", correct: true },
            { text: "The elevator goes up faster than usual", why: "It gets the same power." },
            { text: "Nothing. Java runs both at the same time", why: "The rest of the code waits until the loop ends." }
          ], explain: "All the robot's code shares one line of work. While you're stuck in a loop, nothing else gets a turn: not the driving, and not the other mechanisms." },
        { type: "note", warning: true, title: "The robot already has a loop", html: "<p>WPILib calls your code 50 times a second. So do a little, and leave. Use <code>if</code> to check again next time. Command-based code has a neat way to write a <code>while</code> that takes turns. You'll see it in the next module.</p>" },
        { type: "sort", id: "methods-3", prompt: "Is this loop safe in code that runs 50 times a second?", bins: ["Safe", "Freezes the robot"],
          items: [
            { text: "Go through a list of 8 motors and set each one", bin: 0, why: "It's done in far less than a millisecond." },
            { text: "Wait until the arm reaches its target", bin: 1, why: "That could take seconds, or forever." },
            { text: "Add up the current of 4 motors", bin: 0, why: "Four small steps, and it's done." },
            { text: "Wait until a button is released", bin: 1, why: "The driver decides how long that takes." }
          ], explain: "Counting through a list is fine. <strong>Waiting</strong> for the real world isn't." }
      ]
    },
    {
      id: "classes", title: "Classes and objects", minutes: 7,
      blocks: [
        { type: "text", html: "<p>A <strong>class</strong> is a plan. An <strong>object</strong> is a real thing made from that plan. You write the class once, and make as many objects as you need with the word <code>new</code>.</p>" },
        { type: "image", wide: true, src: "programming/class-object.svg", alt: "Diagram. One class called Roller has a motor, knows its speed, and can spin and stop. The word new makes three objects from it: intake on motor 12, feeder on motor 13 and kicker on motor 14", caption: "One plan, three rollers. Each one has its own motor." },
        { type: "code", code: `public class Roller {
  // Fields: what each roller has
  private final SparkMax motor;
  private final double maxPower;

  // Constructor: runs once, when you say "new"
  public Roller(int canId, double maxPower) {
    this.motor = new SparkMax(CANPort.CAN_S0, canId, MotorType.kBrushless);
    this.maxPower = maxPower;
  }

  // Methods: what each roller can do
  public void spin() {
    motor.setThrottle(maxPower);
  }

  public void stop() {
    motor.setThrottle(0);
  }
}

// In another file
private final Roller intake = new Roller(12, 0.8);
private final Roller feeder = new Roller(13, 0.5);

intake.spin();      // only the intake spins` },
        { type: "cards", items: [
          { title: "Field", html: "Something that the object <strong>has</strong> or knows." },
          { title: "Constructor", html: "Sets up a new object. It has the same name as the class." },
          { title: "Method", html: "Something that the object can <strong>do</strong>." },
          { title: "The dot", html: "<code>intake.spin()</code> means “intake, do your spin.”" },
          { title: "this", html: "“My own.” <code>this.maxPower</code> is the field. Plain <code>maxPower</code> is what you were handed." }
        ] },
        { type: "sort", id: "classes-1", prompt: "You're writing a <code>Shooter</code> class. What is each of these?", bins: ["Field", "Method", "Constructor"],
          items: [
            { text: "<code>private final SparkMax flywheel;</code>", bin: 0, why: "The shooter has a motor." },
            { text: "<code>public boolean isAtSpeed()</code>", bin: 1, why: "It answers a question." },
            { text: "<code>public Shooter()</code>", bin: 2, why: "Same name as the class, and no return type." },
            { text: "<code>public void stop()</code>", bin: 1, why: "It does a job." },
            { text: "<code>private double targetRpm;</code>", bin: 0, why: "It's something that the shooter knows." }
          ], explain: "Parentheses mean “do.” No parentheses means “have.”" },
        { type: "question", id: "classes-2", prompt: "The Roller's motor is <code>private</code>. Another file tries <code>intake.motor.setThrottle(1.0)</code>. What happens?",
          options: [
            { text: "The code won't build", correct: true },
            { text: "The intake runs at full power", why: "<code>private</code> keeps other files out." },
            { text: "The robot crashes in the match", why: "You find out long before that, when you build." }
          ], explain: "<code>private</code> means “only this class.” Everyone else has to use <code>spin()</code>, which never goes past <code>maxPower</code>." },
        { type: "question", id: "classes-3", prompt: "You need a third roller on motor 14. What do you do?",
          options: [
            { text: "<code>new Roller(14, 0.6)</code>", correct: true },
            { text: "Copy Roller.java and call it Roller3.java", why: "Now there are two files to fix when you find a bug." },
            { text: "Change 12 to 14 in the first one", why: "Then the intake stops working." }
          ], explain: "That's the point of a class. The plan is already written." },
        { type: "question", id: "classes-4", prompt: "Two parts of the code both say <code>new Roller(12, 0.8)</code>. Why is that a problem?",
          options: [
            { text: "Two objects are trying to control the same motor", correct: true },
            { text: "Java allows only one object per class", why: "You can make as many as you like." },
            { text: "The motor would get 1.6 times the power", why: "They don't add up. They fight." }
          ], explain: "Make each real thing <strong>once</strong>, usually in <code>Robot.java</code>, and hand that object to whoever needs it." }
      ]
    },
    {
      id: "symbols", title: "The odd symbols in command code", minutes: 7,
      blocks: [
        { type: "text", html: "<p>Open one of our robots and you'll see some Java that beginners' books leave for later. Here are the pieces you'll need for command-based code.</p>" },
        { type: "code", code: `package first.robot;                        // the folder that this file is in

import org.wpilib.command3.Command;         // "I use this from WPILib"
import org.wpilib.command3.Mechanism;

public class Intake implements Mechanism {  // "An Intake is a kind of Mechanism"
  ...
}` },
        { type: "cards", items: [
          { title: "import", html: "Brings in a class that someone else wrote. VS Code can add the line for you." },
          { title: "extends", html: "“I'm a version of that, plus my own changes.”" },
          { title: "implements", html: "“I promise to do what one of those can do.”" },
          { title: "static", html: "Belongs to the class, not to one object. So you write <code>Math.abs(…)</code>, with no <code>new</code>." }
        ] },
        { type: "text", html: "<h3>The arrow: code to run later</h3><p>Look at this line from a command:</p>" },
        { type: "code", code: `.whenExited(() -> motor.setThrottle(0))` },
        { type: "text", html: "<p>Read <code>() -&gt;</code> as “<strong>when it's time, do this</strong>.” It doesn't stop the motor now. It hands over a note that says how, and the note gets used later. It's called a <strong>lambda</strong>.</p>" },
        { type: "code", code: `motor.setThrottle(0)            // do it now
() -> motor.setThrottle(0)      // here's how to do it later

shooter.isAtSpeed()             // the answer right now
() -> shooter.isAtSpeed()       // ask again whenever you need to
shooter::isAtSpeed              // the same thing, shorter

coroutine -> { ... }            // later, and you'll be handed a "coroutine" to use` },
        { type: "sort", id: "symbols-1", prompt: "Now, or later?", bins: ["Now", "Later"],
          items: [
            { text: "<code>intake.stop();</code>", bin: 0, why: "There's no arrow. It runs as soon as Java gets to it." },
            { text: "<code>() -&gt; intake.stop()</code>", bin: 1, why: "The arrow makes it a note for later." },
            { text: "<code>intake::stop</code>", bin: 1, why: "Two colons do the same job as the arrow." },
            { text: "<code>double h = arm.getAngle();</code>", bin: 0, why: "It reads the angle once, now." }
          ], explain: "If you see <code>-&gt;</code> or <code>::</code>, it's for later." },
        { type: "question", id: "symbols-2", prompt: "A command should end when the wheel is at speed. Why does <code>waitUntil(shooter::isAtSpeed)</code> work, and <code>waitUntil(shooter.isAtSpeed())</code> doesn't?",
          options: [
            { text: "The first one can ask again and again. The second asked only once", correct: true },
            { text: "The first one is shorter, so it runs faster", why: "Speed isn't the difference." },
            { text: "The second one is only for FTC robots", why: "It's the same Java." }
          ], explain: "The second version hands over one old answer, “false.” It could never change." },
        { type: "text", html: "<h3>A list of choices: enum</h3>" },
        { type: "code", code: `public enum ArmPosition {
  STOWED(5), INTAKE(-20), SCORE_LOW(40), SCORE_HIGH(85);

  public final double degrees;

  ArmPosition(double degrees) {
    this.degrees = degrees;
  }
}

arm.goTo(ArmPosition.SCORE_HIGH);` },
        { type: "question", id: "symbols-3", prompt: "Why is <code>arm.goTo(ArmPosition.SCORE_HIGH)</code> better than <code>arm.goTo(85)</code>?",
          options: [
            { text: "You can read it, and nobody can send the arm to a made-up angle", correct: true },
            { text: "The arm gets there sooner, because it's already worked out", why: "It's still 85 degrees." },
            { text: "Java can't hand a number to a method", why: "It can, all the time." }
          ], explain: "If someone types <code>SCORE_HGIH</code>, the code won't build. If someone types 850, it builds just fine, and then…" }
      ]
    },
    {
      id: "errors", title: "When Java complains", minutes: 6,
      blocks: [
        { type: "text", html: "<p>Errors are normal. Even good programmers see them every day. There are three kinds, and each has its own first step.</p>" },
        { type: "cards", items: [
          { title: "It won't build", html: "Java doesn't understand the code. Nothing has gone to the robot. Read the <strong>first</strong> error in the list." },
          { title: "It crashes", html: "It built, but something went wrong while it was running. Find the first line that names <strong>our</strong> file." },
          { title: "It does the wrong thing", html: "No error at all. Log the values, and see which one surprises you." }
        ] },
        { type: "code", code: `Intake.java:24: error: cannot find symbol
    moter.setThrottle(0.8);
    ^
  symbol:   variable moter
  location: class Intake
1 error
BUILD FAILED in 3s` },
        { type: "question", id: "errors-1", prompt: "What does that message tell you?",
          options: [
            { text: "In Intake.java, line 24, Java doesn't know the name “moter”", correct: true },
            { text: "The motor is unplugged from the robot", why: "This is a build error. The robot isn't part of it." },
            { text: "24 files have errors in them", why: "24 is the line number. There's just 1 error." }
          ], explain: "File, line, problem. “Cannot find symbol” is nearly always a typo or a missing <code>import</code>." },
        { type: "code", code: `Error: java.lang.NullPointerException:
  Cannot invoke "Shooter.stop()" because "this.shooter" is null
    at first.robot.Autos.cancel(Autos.java:31)
    at first.robot.Robot.disabledStart(Robot.java:58)
    at org.wpilib.framework.IterativeRobotBase.loopFunc(...)` },
        { type: "question", id: "errors-2", prompt: "This one is a crash. What is <code>null</code>?",
          options: [
            { text: "A box with nothing in it. Nobody made the shooter", correct: true },
            { text: "A zero. The shooter is going 0 RPM", why: "Zero is a number. Null means that there's no shooter at all." },
            { text: "A broken wire to the shooter", why: "Java can't see wires. It's about the object." }
          ], explain: "Someone forgot <code>shooter = new Shooter()</code>, or forgot to hand it over. Start at <code>Autos.java</code>, line 31." },
        { type: "sort", id: "errors-3", prompt: "Which kind of problem is it?", bins: ["Won't build", "Crashes", "Wrong result"],
          items: [
            { text: "A missing semicolon", bin: 0, why: "Java can't read it." },
            { text: "The arm goes down when it should go up", bin: 2, why: "The code runs fine. The sign is wrong." },
            { text: "Putting text in an <code>int</code>", bin: 0, why: "Wrong type for the box." },
            { text: "Asking for <code>modules[4]</code> when there are four", bin: 1, why: "Counting starts at 0, so the last one is <code>modules[3]</code>." },
            { text: "<code>18 / 72</code> gives 0", bin: 2, why: "No error. Just a wrong number." }
          ], explain: "Be glad when it won't build. That's the only kind that can't happen in a match." },
        { type: "order", id: "errors-4", prompt: "You get 14 errors after typing one line. What now?",
          steps: [
            "Scroll up to the first error",
            "Go to that file and line",
            "Check the spelling, the semicolons and the braces",
            "Fix that one thing",
            "Build again, and see how many are left"
          ],
          hint: "One missing brace can cause all the rest.", explain: "Often all 14 disappear together." },
        { type: "links", title: "Keep practicing", items: [
          { text: "FRCSoftware.org: Java for robots, step by step", url: "https://frcsoftware.org/learning-course/stage0/java-fundamentals/" },
          { text: "WPILib: basic programming", url: "https://docs.wpilib.org/en/latest/docs/software/basic-programming/index.html" },
          { text: "W3Schools: try Java in your browser", url: "https://www.w3schools.com/java/" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "project", prompt: "How often does WPILib run the robot's periodic code?",
        options: [
          { text: "About 50 times a second", correct: true },
          { text: "Once, when the robot turns on", why: "That's the constructor." },
          { text: "Only when a button is pressed", why: "It runs all the time." }
        ], explain: "Every 20 milliseconds." },
      { id: "f2", lesson: "project", prompt: "Where's the code that our team writes?",
        options: [
          { text: "In <code>src/main/java</code>", correct: true },
          { text: "In <code>vendordeps</code>", why: "That lists other people's libraries." },
          { text: "In <code>build.gradle</code>", why: "That says how to build it." }
        ], explain: "Start with <code>Robot.java</code>." },
      { id: "f3", lesson: "values", prompt: "Which type holds 0.75?",
        options: [
          { text: "<code>double</code>", correct: true },
          { text: "<code>int</code>", why: "It can't hold decimals." },
          { text: "<code>boolean</code>", why: "It's only true or false." }
        ], explain: "Motor power, angles and heights are usually doubles." },
      { id: "f4", lesson: "values", prompt: "Why keep motor IDs in a constants file?",
        options: [
          { text: "There's one place to change them", correct: true },
          { text: "Java can't find motors without one", why: "It can. It's just messier." },
          { text: "It makes the motors respond faster", why: "It doesn't." }
        ], explain: "And anyone can check them against the labels on the robot." },
      { id: "f5", lesson: "values", prompt: "What is <code>10 / 4</code> in Java?",
        options: [
          { text: "2", correct: true },
          { text: "2.5", why: "You'd need <code>10.0 / 4</code>." },
          { text: "3", why: "It drops the decimals. It doesn't round." }
        ], explain: "Two whole numbers give a whole number." },
      { id: "f6", lesson: "decide", prompt: "What does <code>&amp;&amp;</code> mean?",
        options: [
          { text: "Both have to be true", correct: true },
          { text: "At least one has to be true", why: "That's <code>||</code>." },
          { text: "Neither one can be true", why: "You'd use <code>!</code> for that." }
        ], explain: "“And.”" },
      { id: "f7", lesson: "decide", prompt: "How do you check that an arm has reached 40 degrees?",
        options: [
          { text: "See if it's within a small distance of 40", correct: true },
          { text: "See if it's exactly equal to 40", why: "It may read 39.97 forever." },
          { text: "Wait one second, and trust it", why: "A tired battery makes it slower." }
        ], explain: "<code>Math.abs(angle - 40) &lt; 1</code>" },
      { id: "f8", lesson: "methods", prompt: "What does <code>return</code> do?",
        options: [
          { text: "Gives the answer back and ends the method", correct: true },
          { text: "Starts the method again from the top", why: "That's what a loop does." },
          { text: "Sends the mechanism back to where it started", why: "It's about values, not motion." }
        ], explain: "<code>void</code> methods don't give anything back." },
      { id: "f9", lesson: "methods", prompt: "Why is a <code>while</code> loop that waits for a sensor dangerous?",
        options: [
          { text: "Nothing else on the robot runs until it ends", correct: true },
          { text: "It wears the sensor out", why: "Reading it does no harm." },
          { text: "Java doesn't allow it on robots", why: "It does, and that's the problem." }
        ], explain: "If the sensor breaks, it never ends." },
      { id: "f10", lesson: "classes", prompt: "What's the difference between a class and an object?",
        options: [
          { text: "The class is the plan, and the object is made from it", correct: true },
          { text: "They're two words for the same thing", why: "One class can make many objects." },
          { text: "A class is for motors, and an object is for sensors", why: "Both can be for anything." }
        ], explain: "<code>new</code> turns the plan into a thing." },
      { id: "f11", lesson: "classes", prompt: "What does <code>private</code> do?",
        options: [
          { text: "Keeps other classes from using it directly", correct: true },
          { text: "Hides the code from other teams", why: "Our code is public on GitHub." },
          { text: "Stops the value from ever changing", why: "That's <code>final</code>." }
        ], explain: "They have to use the class's safe methods instead." },
      { id: "f12", lesson: "classes", prompt: "When does a constructor run?",
        options: [
          { text: "Once, when you make an object with <code>new</code>", correct: true },
          { text: "50 times a second", why: "That's periodic code." },
          { text: "When the robot is disabled", why: "It's about making the object, not about the robot's mode." }
        ], explain: "It's a good place to set up motors." },
      { id: "f13", lesson: "symbols", prompt: "What does <code>() -&gt; motor.setThrottle(0)</code> do?",
        options: [
          { text: "Says how to stop the motor later", correct: true },
          { text: "Stops the motor right away", why: "Without the arrow, it would." },
          { text: "Runs the motor backward", why: "0 means stop. The arrow isn't a direction." }
        ], explain: "“When it's time, do this.”" },
      { id: "f14", lesson: "symbols", prompt: "What's an <code>enum</code> good for?",
        options: [
          { text: "A fixed list of named choices", correct: true },
          { text: "Counting how many times a loop has run", why: "An <code>int</code> does that." },
          { text: "Repeating the same code for each motor", why: "That's a <code>for</code> loop." }
        ], explain: "Arm positions are a good example." },
      { id: "f15", lesson: "errors", prompt: "The build fails with nine errors. Where do you start?",
        options: [
          { text: "With the first one", correct: true },
          { text: "With the last one", why: "It may only be there because of the first." },
          { text: "With the one that looks easiest to fix", why: "Fixing the first may fix it too." }
        ], explain: "Then build again." },
      { id: "f16", lesson: "errors", prompt: "What does <code>NullPointerException</code> usually mean?",
        options: [
          { text: "You used something that was never made", correct: true },
          { text: "You divided a number by zero", why: "That's a different error." },
          { text: "A motor isn't connected", why: "Java can't tell." }
        ], explain: "Look for a missing <code>new</code>." }
    ]
  }
};
