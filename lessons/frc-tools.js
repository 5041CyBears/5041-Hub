// FRC Software and Programming Tools: an overview of the software, WPILib and how it all connects.
// Checked against docs.wpilib.org and REVrobotics/SystemCoreTesting, December 2026.
// The apps' screens change a little each season. Connection problems live in lessons/debugging.js.
window.TRAINING_LESSON = {
  certificateTitle: "FRC Software Tools",
  goals: [
    "Say what each tool is for, and recognize its screen.",
    "Set up a computer so that all the versions match.",
    "Explain what WPILib and vendor libraries give you.",
    "Trace how the laptop, the radio, Systemcore and the devices connect.",
    "Find your way around Systemcore's web page and the Driver Station.",
    "Use the driver dashboard, live tools and logs for the right things."
  ],

  lessons: [
    {
      id: "map", title: "The tools and your computer", minutes: 9,
      blocks: [
        { type: "text", html: "<p>Programming a robot takes more than one app. Each has its own job. You don't have to master them all, but you should know <strong>which one to open</strong>.</p><h3>Write, set up and drive</h3>" },
        { type: "cards", big: true, items: [
          { title: "WPILib VS Code", image: "software/vscode.jpg", alt: "WPILib VS Code with a list of project files on the left and Java code on the right", html: "Where you <strong>write</strong> code, build it and send it to the robot. It's the normal VS Code editor with robot buttons added. Press the WPILib icon at the top right, and type what you want to do." },
          { title: "FIRST Driver Station", image: "software/ds-operation.png", alt: "The FIRST Driver Station window, with mode choices on the left and a large red Disabled button on the right", html: "The <strong>only</strong> app that can enable the robot. It reads the gamepads, shows the battery and the connection, and picks teleop or autonomous. You need it for practice and for matches." },
          { title: "REV Hardware Client", image: "software/rev-client.png", alt: "REV Hardware Client 2 on its Downloads page, with a list of REV devices and firmware versions", html: "Sets up <strong>REV devices</strong>, such as our SPARK MAX motor controllers and the power distribution hub. Give each one a CAN ID, update its firmware, and spin a motor to test it, all without any robot code." },
          { title: "PathPlanner", image: "software/pathplanner.jpg", alt: "PathPlanner with a curved robot path drawn across a top view of the field", html: "Draw where the robot should drive in <strong>autonomous</strong>. Drag points on a picture of the field, and add events such as “start the intake here.” The code follows the path." }
        ] },
        { type: "text", html: "<h3>Watch, test and understand</h3>" },
        { type: "cards", big: true, items: [
          { title: "Elastic", image: "software/elastic.jpg", alt: "An Elastic dashboard with a field map, a large match clock, battery voltage and alerts", html: "The <strong>driver's</strong> dashboard. Big, simple boxes: the match clock, a camera, the field, and which autonomous to run." },
          { title: "AdvantageScope", image: "software/advantagescope.jpg", alt: "AdvantageScope with a list of values on the left and a line graph of a match log", html: "Reads <strong>logs</strong>. Open a match afterward and see every value on a graph, or play the robot's drive back on a 3D field. It also shows live data." },
          { title: "Glass", image: "software/glass.jpg", alt: "Glass with a list of values, a field view and a live speed graph", html: "<strong>Live</strong> numbers and graphs for programmers. Good for tuning at practice, too busy for a driver." },
          { title: "Simulator", image: "software/simulator.jpg", alt: "The WPILib robot simulation window with boxes for robot state, joysticks and sensors", html: "Runs the robot's code <strong>on your laptop</strong>. Check the logic and the buttons when someone else has the robot, or before it's built." }
        ] },
        { type: "note", title: "Other brands have their own app", html: "<p>CTRE's motors, such as the Kraken and Falcon, use <strong>Phoenix Tuner X</strong>. It does the same job as the REV Hardware Client. Look at the label on the device, and open that company's app.</p><p>Screenshots: <a href=\"https://docs.wpilib.org/\" target=\"_blank\" rel=\"noopener\">WPILib docs</a> (<a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>), <a href=\"https://github.com/REVrobotics/SystemCoreTesting\" target=\"_blank\" rel=\"noopener\">REV Robotics</a>, <a href=\"https://github.com/Gold872/elastic_dashboard\" target=\"_blank\" rel=\"noopener\">Elastic</a> and <a href=\"https://pathplanner.dev/\" target=\"_blank\" rel=\"noopener\">PathPlanner</a>.</p>" },
        { type: "sort", id: "map-1", prompt: "Which tool do you open?", bins: ["VS Code", "Driver Station", "REV Hardware Client", "AdvantageScope"],
          items: [
            { text: "Set a new motor controller's CAN ID", bin: 2, why: "SPARK MAX settings live there." },
            { text: "Find out why the arm stopped in match 14", bin: 3, why: "The log has the answer." },
            { text: "Turn the robot on for practice", bin: 1, why: "Only the Driver Station can enable it." },
            { text: "Fix a typo in the intake code", bin: 0, why: "That's where the code is." },
            { text: "Update the firmware on a SPARK MAX", bin: 2, why: "REV's app does that." }
          ], explain: "If you open the wrong tool, you'll spend an hour looking in the wrong place." },
        { type: "question", id: "map-2", prompt: "A video from a few seasons ago uses a dashboard that isn't in this year's WPILib. What do you do?",
          options: [
            { text: "Check this season's docs, and use a current one such as Elastic", correct: true },
            { text: "Install the old version, so that you can follow the video", why: "Mixing seasons causes errors." },
            { text: "Skip the dashboard", why: "Drivers need to see a few things." }
          ], explain: "Tools come and go. Look for the year on every tutorial." },
        { type: "question", id: "map-3", prompt: "The robot is being rebuilt tonight, and you've just written new button code. How can you test it?",
          options: [
            { text: "Run it in the simulator on your laptop", correct: true },
            { text: "Wait until the robot is back together", why: "You'd find easy mistakes days later." },
            { text: "Open it in AdvantageScope", why: "That shows logs. It doesn't run code." }
          ], explain: "The simulator can't tell you whether a belt will slip, but it can tell you that two buttons are swapped." },
        { type: "text", html: "<h3>Set up your own computer</h3><p>One installer brings nearly everything: VS Code, Java, Glass, the simulator, AdvantageScope and Elastic. The Driver Station, the REV Hardware Client and PathPlanner are separate downloads.</p><p>Everything has to be from the <strong>same season</strong>. New seasons install next to old ones, so look for the year in the name when you open VS Code.</p>" },
        { type: "image", src: "software/installer.png", alt: "The WPILib Installer asking whether to install Tools Only or Everything", caption: "Choose Everything. Get it from the link in WPILib's docs. Screenshot: <a href=\"https://docs.wpilib.org/\" target=\"_blank\" rel=\"noopener\">WPILib</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>." },
        { type: "order", id: "setup-1", prompt: "Set up a programming computer.",
          steps: [
            "Get this season's WPILib from the official page",
            "Open or clone the team's project",
            "Add this season's vendor libraries",
            "Build it, and fix the errors before you touch a robot",
            "Connect to a test robot and deploy"
          ],
          hint: "Get the tools, then the code, then the libraries. The robot comes last.", explain: "Do it before build season. Downloads take a long time on school Wi-Fi." },
        { type: "question", id: "setup-2", prompt: "The code builds on Ana's computer but not on yours. Same code. What do you check first?",
          options: [
            { text: "Whether your WPILib and vendor library versions match hers", correct: true },
            { text: "Whether your computer is too old", why: "It might be slow, but it would still build." },
            { text: "Whether the code has a bug", why: "It builds for Ana." }
          ], explain: "Same code but a different result means a different setup." },
        { type: "note", warning: true, title: "This is a public team", html: "<p>Never put passwords or keys in the code. Once they're on GitHub, they're public for good.</p>" }
      ]
    },
    {
      id: "wpilib", title: "WPILib and vendor libraries", minutes: 7,
      blocks: [
        { type: "text", html: "<p>A <strong>library</strong> is code that someone else wrote and tested, ready for you to use. Without one, “run this motor at 50%” would mean working out every bit that goes down the wire.</p><p><strong>WPILib</strong> is the main library for FRC. It's free and open, and volunteers keep it going together with Worcester Polytechnic Institute, which is the WPI in its name. Most FRC teams use it, in Java, C++ or Python. We use Java.</p>" },
        { type: "image", wide: true, src: "software/stack.svg", alt: "Diagram in layers. Your robot code is at the top. WPILib and vendor libraries are below it. Systemcore is below them, and motors, sensors, cameras and gamepads are at the bottom", caption: "Your code talks to the libraries. The libraries talk to the robot." },
        { type: "cards", items: [
          { title: "Hardware", html: "Ready-made classes for motors, encoders, limit switches, gyros and gamepads." },
          { title: "Control", html: "PID, feedforward and motion profiles, so that mechanisms move smoothly to a target." },
          { title: "Driving", html: "Math for swerve and tank drive, and for knowing where you are on the field." },
          { title: "Commands", html: "A way to organize the whole program. We use it, and it has its own module." },
          { title: "Telemetry", html: "One line sends a value to your dashboards and logs." },
          { title: "Safety", html: "Motors stop when the robot is disabled, whatever your code says." }
        ] },
        { type: "code", code: `// Hardware: a switch plugged into port 0
DigitalInput bottomSwitch = new DigitalInput(0);

// Control: push harder when you're farther away
PIDController pid = new PIDController(2.0, 0, 0);

// Telemetry: see it live, and find it in the log later
Telemetry.log("Elevator Height (m)", height);` },
        { type: "sort", id: "wpilib-1", prompt: "Who writes it: WPILib, or us?", bins: ["WPILib", "Us"],
          items: [
            { text: "Reading a limit switch", bin: 0, why: "There's a class for that." },
            { text: "How high our elevator goes to score", bin: 1, why: "Only we know our robot." },
            { text: "The math that turns “drive left” into four swerve modules", bin: 0, why: "It's the same for every swerve robot." },
            { text: "Which button runs the intake", bin: 1, why: "We decide that with our driver." },
            { text: "Stopping the motors when the robot is disabled", bin: 0, why: "It's built in, for safety." }
          ], explain: "WPILib does what every robot needs. We write what makes ours different." },
        { type: "text", html: "<h3>Vendor libraries</h3><p>WPILib doesn't know every product. So the companies that make motor controllers and sensors write their own libraries. You add them to each project, and people call them <strong>vendordeps</strong>, which is short for vendor dependencies.</p>" },
        { type: "image", src: "software/vendor-deps.png", alt: "The WPILib Vendor Dependencies panel in VS Code, with an Update All button, a list of installed libraries, and more libraries with Install buttons", caption: "Click the WPILib logo at the side of VS Code to open this. Screenshot: <a href=\"https://docs.wpilib.org/\" target=\"_blank\" rel=\"noopener\">WPILib</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>." },
        { type: "cards", items: [
          { title: "REVLib", html: "SPARK MAX and SPARK Flex controllers, with NEO motors. <em>Our robots use this one.</em>" },
          { title: "Phoenix", html: "CTRE's Talon FX motors, such as the Kraken, and CANcoder sensors." },
          { title: "Studica", html: "The navX gyro." },
          { title: "PathPlannerLib", html: "Follows the paths that you draw in PathPlanner." },
          { title: "LimelightLib", html: "Reads AprilTags from a camera." }
        ] },
        { type: "question", id: "wpilib-2", prompt: "You start a new project and type <code>SparkMax</code>. VS Code has never heard of it. What's missing?",
          options: [
            { text: "REVLib hasn't been added to this project", correct: true },
            { text: "The SPARK MAX isn't plugged in", why: "VS Code doesn't look at the robot while you type." },
            { text: "WPILib wasn't installed correctly", why: "WPILib is fine. The SPARK MAX is REV's." }
          ], explain: "Vendor libraries are added <strong>per project</strong>. Having one in last year's project doesn't help the new one." },
        { type: "question", id: "setup-3", prompt: "Kickoff is over, and last year's code won't build with this year's WPILib. What's the best way to go?",
          options: [
            { text: "Follow the official migration guide, and use new vendor libraries", correct: true },
            { text: "Keep last year's WPILib to save time", why: "It may not work with this year's control system." },
            { text: "Delete the lines with errors until it builds", why: "You'd delete code that you need." }
          ], explain: "Names change between seasons. For example, older code says <code>edu.wpi.first</code>, and newer code says <code>org.wpilib</code>." },
        { type: "question", id: "wpilib-3", prompt: "You're leaving for an event with no internet in the pits. What should you do the night before?",
          options: [
            { text: "Go online and build the project on each laptop that you're taking", correct: true },
            { text: "Delete the vendor libraries so that the project is smaller", why: "Then it can't build at all." },
            { text: "Nothing, since libraries never need the internet", why: "They're downloaded, and the saved copies can expire after about a month." }
          ], explain: "A build while you're online downloads anything that's missing." }
      ]
    },
    {
      id: "deploy", title: "How it all connects", minutes: 7,
      blocks: [
        { type: "text", html: "<p>Your code starts on a laptop and ends up turning a motor. This is the trip it takes.</p>" },
        { type: "image", wide: true, src: "software/connections.svg", alt: "Diagram. Gamepads plug into a laptop. The laptop reaches the robot by Wi-Fi through the robot radio, or by a USB-C cable straight to Systemcore. The radio connects to Systemcore by Ethernet. Systemcore connects to motor controllers, power distribution and sensors by CAN, and to cameras by USB", caption: "In 10.TE.AM.1, TE.AM is the team number. Ours is 10.50.41.1." },
        { type: "cards", items: [
          { title: "Systemcore", html: "The robot's computer. It runs your code. It replaced the roboRIO, which you'll see on older robots." },
          { title: "USB-C cable", html: "The simplest way in. Great on the bench, and it works with the radio off." },
          { title: "Wi-Fi through the radio", html: "How we practice. At an event, the robot joins the field's Wi-Fi instead, so bring a cable for the pit." },
          { title: "CAN bus", html: "Two wires, yellow and green, that go from device to device. Every device has an ID number." }
        ] },
        { type: "sort", id: "connect-4", prompt: "How does it connect?", bins: ["USB", "CAN", "Wi-Fi or Ethernet"],
          items: [
            { text: "A gamepad to the laptop", bin: 0, why: "It plugs in." },
            { text: "A SPARK MAX to Systemcore", bin: 1, why: "Yellow and green wires." },
            { text: "The laptop to a robot that's driving", bin: 2, why: "Through the robot's radio." },
            { text: "A webcam to Systemcore", bin: 0, why: "Straight into one of its USB ports." },
            { text: "The power distribution hub to Systemcore", bin: 1, why: "That's how it reports the current." }
          ], explain: "If you know the path, you know which cable to check." },
        { type: "question", id: "connect-5", prompt: "You only have one USB cable, and it's in Systemcore. How can you set a CAN ID on a SPARK MAX?",
          options: [
            { text: "Use the REV Hardware Client on Systemcore. It reaches the devices on CAN", correct: true },
            { text: "You can't. Each SPARK MAX needs its own cable", why: "You can do it that way, but you don't have to." },
            { text: "Change the number in the code and deploy", why: "That changes who the code talks to. It doesn't rename the device." }
          ], explain: "One cable to Systemcore, and the CAN bus does the rest." },
        { type: "text", html: "<p><strong>REV Hardware Client 2</strong> can run on your laptop, or on Systemcore itself. Connect to the robot once, and it finds every REV device on the CAN bus. You don't have to crawl under the robot and plug into each one.</p>" },
        { type: "image", src: "software/rev-client-connect.png", alt: "REV Hardware Client 2 with a Local Devices menu that shows robot.local online and a Connect button", caption: "Connecting to the robot from REV Hardware Client 2. Screenshot: <a href=\"https://github.com/REVrobotics/SystemCoreTesting\" target=\"_blank\" rel=\"noopener\">REV Robotics</a>." },
        { type: "text", html: "<h3>Build, deploy, enable</h3>" },
        { type: "cards", items: [
          { title: "Build", html: "Checks the code and gets it ready. Nothing moves, and you don't need a robot." },
          { title: "Deploy", html: "Sends it to Systemcore, over the cable or Wi-Fi. The robot's code restarts." },
          { title: "Enable", html: "On the Driver Station. <strong>Now</strong> the robot can move." }
        ] },
        { type: "question", id: "deploy-1", prompt: "You've just deployed new arm code. What do you do before you enable?",
          options: [
            { text: "Clear the area, say “enabling,” and keep a hand on disable", correct: true },
            { text: "Enable quickly to see whether it works", why: "New code can move in a way that you don't expect." },
            { text: "Ask someone to hold the arm in case it's wrong", why: "Never put someone next to it to catch a mistake." }
          ], explain: "Every deploy might have a surprise in it." },
        { type: "order", id: "deploy-2", prompt: "Send new code to the robot safely.",
          steps: [
            "Commit your change with a clear message",
            "Build it with no errors",
            "Put the robot on blocks, or clear the area",
            "Deploy, and read the messages",
            "Say “enabling,” then enable",
            "Try one small motion first"
          ],
          hint: "Save, check, make it safe, send it, then move.", explain: "If something goes wrong, you can go back to the last commit." },
        { type: "question", id: "deploy-3", prompt: "It's 10 minutes before a match. A teammate has a “small improvement” to the code. What do you do?",
          options: [
            { text: "Save it for later, unless it fixes something that's broken", correct: true },
            { text: "Deploy it, since it's small", why: "Small changes have lost many matches." },
            { text: "Deploy it, and test it during the match", why: "There's no going back." }
          ], explain: "The best competition code is the code that you've tested." }
      ]
    },
    {
      id: "systemcore", title: "Systemcore and the Driver Station", minutes: 8,
      blocks: [
        { type: "text", html: "<p>These are the two screens that everyone on the team should know, not only programmers.</p><h3>Systemcore's own web page</h3><p>Connect to the robot, open a browser, and go to <code>robot.local</code>. There's nothing to install.</p>" },
        { type: "views", html: "<p>The icons down the left side open each page.</p>",
          items: [
            { title: "Home", image: "software/sc-home.jpg", alt: "Systemcore's Home page with tiles for Blocks, AdvantageScope Lite, Elastic, REV Hardware Client 2, Terminal and Add Package", html: "<p>Tools that run <strong>on the robot</strong>. Click a tile, and it opens in your browser. Elastic, AdvantageScope Lite and the REV Hardware Client are here, so any laptop or tablet can use them.</p><p><strong>Add Package</strong> adds more from other companies.</p>" },
            { title: "System", image: "software/sc-system.jpg", alt: "The System page with CAN bus use, a 3D view of the robot's tilt, inputs, USB devices and the robot program's log", html: "<p>A health check. See how busy each of the five <strong>CAN buses</strong> is, what's plugged in, which way the built-in gyro thinks it's facing, and what your program is printing.</p>" },
            { title: "Cameras", image: "software/sc-cameras.jpg", alt: "The Cameras page with a live picture from a USB camera and its details", html: "<p>A live picture from each USB camera. Click one to set it up to find AprilTags. The Vision module has more.</p>" },
            { title: "Team and Wi-Fi", image: "software/sc-network.png", alt: "The Configure and Update page with boxes for the team number, Wi-Fi name and password", html: "<p>Set the <strong>team number</strong> here first. You can also change the name and password of Systemcore's own Wi-Fi. Event rules about Wi-Fi are strict, so check the manual before you leave it on.</p>" },
            { title: "Update", image: "software/sc-update.png", alt: "The OS Update page with a file picker, a Flash Update button and a list of settings to keep", html: "<p>Each season has a new version of Systemcore's software. Choose the file, tick what you want to <strong>keep</strong>, and press Flash Update. Don't turn the robot off while it's working.</p>" },
            { title: "Support Bundle", image: "software/sc-support.png", alt: "The Support Bundle page", html: "<p>Packs the robot's reports into one file. If you ask an expert for help, they may ask for this.</p>" }
          ] },
        { type: "text", html: "<p>Screenshots: <a href=\"https://docs.wpilib.org/\" target=\"_blank\" rel=\"noopener\">WPILib docs</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>. They're from test versions, so yours may look a little different.</p>" },
        { type: "sort", id: "systemcore-1", prompt: "Which page on <code>robot.local</code>?", bins: ["Home", "System", "Cameras", "Configure & Update"],
          items: [
            { text: "Is the CAN bus too busy?", bin: 1, why: "It shows the use of each bus." },
            { text: "Set our team number on a new Systemcore", bin: 3, why: "It's at the top of that page." },
            { text: "Open Elastic on a tablet", bin: 0, why: "It has its own tile." },
            { text: "See whether the webcam works", bin: 2, why: "You'll see its picture." },
            { text: "Install this season's Systemcore software", bin: 3, why: "That's the OS update." }
          ], explain: "You can explore safely. Just don't press a red button until you know what it does." },
        { type: "text", html: "<h3>The FIRST Driver Station</h3><p>It sits along the bottom of the driver's laptop. Tabs on the left and right change what you see. The middle never changes.</p>" },
        { type: "views", html: "<p>Choose a tab.</p>",
          items: [
            { title: "Operation", image: "software/ds-operation.png", alt: "The Operation tab, with numbers 1 to 4 on the program choice, mode buttons, alliance choice and enable and disable buttons", html: "<p><strong>1</strong> Choose which programs to run. <strong>2</strong> Choose the mode: Tele, Auto, Util, or Match, which runs a whole practice match. <strong>3</strong> Alliance color and position. <strong>4</strong> Enable and disable.</p>" },
            { title: "Gamepads", image: "software/ds-gamepad.png", alt: "The Gamepad tab with a list of controllers and a drawing that shows which buttons are pressed", html: "<p>Each gamepad has a <strong>slot</strong> number, and the code asks for it by number. Press a button and watch the drawing light up. Lock the slots so that they don't swap if one is unplugged.</p>" },
            { title: "Settings", image: "software/ds-settings.png", alt: "The Settings tab with the team number, window mode and several switches", html: "<p>Team number, practice match timing, which dashboard to open, and buttons to restart the robot's code.</p>" },
            { title: "Graph", image: "software/ds-graph.png", alt: "The Graph tab with a yellow battery line near 12 volts and a red CPU line near the bottom", html: "<p><strong>Yellow</strong> is the battery. Watch how far it dips when you drive hard. <strong>Orange</strong> is lost messages, <strong>green</strong> is the delay, and <strong>red</strong> is how busy the robot's computer is.</p>" },
            { title: "Alerts", image: "software/ds-alerts.png", alt: "The Display and Alerts tab with high, medium and low alerts", html: "<p>Your code can put messages here, such as “arm encoder not found.” Red is the most serious.</p>" },
            { title: "Reporting", image: "software/ds-reporting.png", alt: "The Reporting tab with software versions and CAN information", html: "<p>Which versions are running, and what's happening on CAN. An inspector or a helper may ask for this.</p>" }
          ] },
        { type: "note", warning: true, title: "Know these keys before you drive", html: "<p><strong>Enter</strong> disables the robot. <strong>Space</strong> is the emergency stop, and it works even when another window is in front. To clear an emergency stop, hold <strong>Esc</strong> and <strong>I</strong> for one second.</p><p>At an event, the enable keys and the space bar don't work on the field. Use the big red button at your station.</p>" },
        { type: "question", id: "systemcore-2", prompt: "You're practicing in the shop, and the robot heads for a wall. What's the fastest safe thing to do?",
          options: [
            { text: "Press Enter or Space", correct: true },
            { text: "Find the mouse, and click Disabled", why: "It works, but it takes a second that you don't have." },
            { text: "Step in front and push it back", why: "Never. It weighs more than 100 pounds." }
          ], explain: "Whoever runs the Driver Station keeps one hand near the keyboard." },
        { type: "question", id: "systemcore-3", prompt: "Two gamepads are plugged in. The driver's stick moves the arm, and the operator's stick drives. What's the quickest fix?",
          options: [
            { text: "Swap their slots on the Gamepad tab, and lock them", correct: true },
            { text: "Rewrite the code so that the drivers swap too", why: "It would be wrong again the next time they're plugged in." },
            { text: "Ask the two students to trade chairs", why: "It works once. Fix the slots." }
          ], explain: "Check this before every match. Press a button on each one and see which slot lights up." }
      ]
    },
    {
      id: "watch", title: "See what the robot is doing", minutes: 6,
      blocks: [
        { type: "text", html: "<p>A robot can send hundreds of values a second. The skill is showing each person <strong>only what they need</strong>.</p>" },
        { type: "cards", items: [
          { title: "For drivers", html: "A few big things: time, mode, do we have a piece, are we ready, is something wrong. Use <strong>Elastic</strong>." },
          { title: "For programmers", html: "Graphs, positions, currents and tuning numbers. Use <strong>Glass</strong> or <strong>AdvantageScope</strong>, live." },
          { title: "For later", html: "Logs. They record everything, in every match. Open them in <strong>AdvantageScope</strong>." }
        ] },
        { type: "image", src: "software/elastic.jpg", alt: "An Elastic dashboard. A very large clock reads 1:59. There's a field map, the battery voltage, a red CanScore box and two alerts", caption: "A good driver dashboard. You can read the clock from across the room. Screenshot: <a href=\"https://github.com/Gold872/elastic_dashboard\" target=\"_blank\" rel=\"noopener\">Elastic</a>." },
        { type: "sort", id: "watch-1", prompt: "Who needs it?", bins: ["Driver", "Programmer", "Log"],
          items: [
            { text: "“Ready to shoot” in big green letters", bin: 0, why: "They can see it in a glance." },
            { text: "A graph of target and real speed while tuning", bin: 1, why: "You use it at practice." },
            { text: "Battery voltage in every match", bin: 2, why: "Look for patterns afterward." },
            { text: "The P gain of the arm", bin: 1, why: "The driver can't do anything with it." }
          ], explain: "If the driver has to read it, it's too much." },
        { type: "code", code: `// The name you choose here is the name you'll search for later.
Telemetry.log("Shooter Ready", shooter.isReady());
Telemetry.log("Arm Angle (deg)", arm.getAngle());` },
        { type: "text", html: "<p>That one line does both jobs. The value shows up on the dashboards, and it's saved in the log.</p><p>The robot only keeps logs if the code asks for them. Look for <code>DataLogManager.start()</code> near the top of <code>Robot.java</code>. It's one line, and you want it there <em>before</em> the match that goes wrong.</p><p>Older robots, such as Kuruk, use <code>SmartDashboard.putNumber(…)</code> for the same idea: a name and a value.</p>" },
        { type: "question", id: "watch-2", prompt: "The robot stopped for 2 seconds in a match. How do you find out why?",
          options: [
            { text: "Open the match log, and look at the voltage and errors at that time", correct: true },
            { text: "Ask the driver what it felt like, then guess", why: "Ask them, but check it against the data." },
            { text: "Change the code that you think did it", why: "You don't know yet." }
          ], explain: "Match number, time and what they saw. Then the log." },
        { type: "question", id: "watch-3", prompt: "You're naming a new value for the log. Which one is best?",
          options: [
            { text: "<code>\"Elevator Height (m)\"</code>", correct: true },
            { text: "<code>\"value3\"</code>", why: "In a list of 200 names, nobody will find it." },
            { text: "<code>\"height\"</code>", why: "Of what? In inches or meters?" }
          ], explain: "What it is, and its units. You'll thank yourself at 9 p.m. on a Friday at regionals." },
        { type: "links", title: "Official docs", items: [
          { text: "WPILib documentation", url: "https://docs.wpilib.org/en/stable/" },
          { text: "AdvantageScope", url: "https://docs.advantagescope.org/" },
          { text: "Elastic", url: "https://frc-elastic.gitbook.io/docs" },
          { text: "REV Hardware Client", url: "https://docs.revrobotics.com/rev-hardware-client/" },
          { text: "PathPlanner", url: "https://pathplanner.dev/" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "map", prompt: "Which tool enables the robot?",
        options: [
          { text: "The Driver Station", correct: true },
          { text: "VS Code", why: "It sends the code." },
          { text: "Elastic", why: "It shows information." }
        ], explain: "It's also how you disable it." },
      { id: "f2", lesson: "map", prompt: "What's AdvantageScope best for?",
        options: [
          { text: "Looking at logs after a match", correct: true },
          { text: "Writing code", why: "That's VS Code." },
          { text: "Setting CAN IDs on new devices", why: "That's the REV Hardware Client." }
        ], explain: "Match replays, with data." },
      { id: "f4", lesson: "map", prompt: "Why do versions need to match?",
        options: [
          { text: "Different seasons' software may not work together", correct: true },
          { text: "It makes the code shorter", why: "It doesn't." },
          { text: "So the robot can drive as fast as it did last year", why: "It doesn't change that." }
        ], explain: "One season for everything." },
      { id: "f5", lesson: "map", prompt: "Where do you get WPILib?",
        options: [
          { text: "From its official page", correct: true },
          { text: "From a teammate's old USB drive", why: "It's probably from last year." },
          { text: "From the first search result", why: "It might not be official." }
        ], explain: "Use the link in the docs." },
      { id: "f6", lesson: "map", prompt: "What should never be in the code?",
        options: [
          { text: "Passwords", correct: true },
          { text: "Comments", why: "They help." },
          { text: "Constants", why: "They're a good idea." }
        ], explain: "Everyone can see our repositories." },
      { id: "f14", lesson: "wpilib", prompt: "What's WPILib?",
        options: [
          { text: "A free library of tested code for FRC robots", correct: true },
          { text: "The computer that's bolted to the robot", why: "That's Systemcore." },
          { text: "An app for drawing autonomous paths", why: "That's PathPlanner." }
        ], explain: "It handles motors, sensors, math and more." },
      { id: "f15", lesson: "wpilib", prompt: "Why do we add REVLib to our projects?",
        options: [
          { text: "So our code can talk to SPARK MAX controllers", correct: true },
          { text: "So we can write code in VS Code", why: "That comes with WPILib." },
          { text: "So the Driver Station can find the robot", why: "It uses the team number for that." }
        ], explain: "The company that makes the part writes its library." },
      { id: "f16", lesson: "wpilib", prompt: "A project from last season has all the vendor libraries. You make a new project. What do you have to do?",
        options: [
          { text: "Add this season's versions to the new project", correct: true },
          { text: "Nothing. They're shared by every project", why: "Each project has its own." },
          { text: "Copy last season's files into it", why: "They're for last season's WPILib." }
        ], explain: "Per project, and per season." },
      { id: "f3", lesson: "deploy", prompt: "What does Systemcore do?",
        options: [
          { text: "Runs our code on the robot", correct: true },
          { text: "Splits up the battery's power", why: "That's the power distribution hub." },
          { text: "Sends the robot's Wi-Fi signal to the field", why: "That's the radio." }
        ], explain: "Older robots have a roboRIO in its place." },
      { id: "f7", lesson: "deploy", prompt: "Which step can make the robot move?",
        options: [
          { text: "Enable", correct: true },
          { text: "Build", why: "It only checks the code." },
          { text: "Commit", why: "It only saves your work." }
        ], explain: "Say it out loud first." },
      { id: "f8", lesson: "deploy", prompt: "Why commit before you deploy?",
        options: [
          { text: "So you can go back if it doesn't work", correct: true },
          { text: "Because the robot gets its code from GitHub", why: "It doesn't." },
          { text: "To make the build faster", why: "It doesn't." }
        ], explain: "Save the working version first." },
      { id: "f17", lesson: "deploy", prompt: "How does a SPARK MAX get its orders from Systemcore?",
        options: [
          { text: "Over the CAN bus", correct: true },
          { text: "Over Wi-Fi", why: "Wi-Fi links the laptop and the robot." },
          { text: "Through its red and black power wires", why: "Those carry only power." }
        ], explain: "Yellow and green wires, and an ID number for each device." },
      { id: "f18", lesson: "systemcore", prompt: "How do you open Systemcore's web page?",
        options: [
          { text: "Connect to the robot, and go to <code>robot.local</code>", correct: true },
          { text: "Search for the robot on the internet", why: "The page is on the robot, not on the internet." },
          { text: "Press the Settings tab on the Driver Station", why: "That changes the Driver Station." }
        ], explain: "A USB-C cable works even when the radio is off." },
      { id: "f19", lesson: "systemcore", prompt: "On the Driver Station's graph, the yellow line drops a lot each time you drive hard. What is it?",
        options: [
          { text: "The battery voltage", correct: true },
          { text: "The speed of the robot", why: "The graph doesn't show that." },
          { text: "The strength of the Wi-Fi", why: "Lost messages are orange." }
        ], explain: "Deep dips can mean a tired battery." },
      { id: "f20", lesson: "systemcore", prompt: "Which key is the emergency stop in practice?",
        options: [
          { text: "Space", correct: true },
          { text: "Escape", why: "It's a good guess, but it's the wrong key." },
          { text: "Delete", why: "That won't stop it." }
        ], explain: "Enter disables. Space is the emergency stop." },
      { id: "f9", lesson: "watch", prompt: "What should a driver's dashboard show?",
        options: [
          { text: "A few big, clear things", correct: true },
          { text: "All the data that you have", why: "They can't read it while driving." },
          { text: "Only the team logo", why: "It looks great, but it doesn't help." }
        ], explain: "Can they understand it in one second?" },
      { id: "f10", lesson: "watch", prompt: "How do you find a problem that happened once, in a match?",
        options: [
          { text: "Use the log from that match", correct: true },
          { text: "Run the robot until it happens again", why: "It may take days." },
          { text: "Replace the part that seems most likely", why: "It might not be the cause." }
        ], explain: "That's why we record them." }
    ]
  }
};
