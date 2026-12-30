// FRC Software Tools. WPILib 2027 is in beta as of December 2026. Check
// docs.wpilib.org after Kickoff (January 9, 2027) and update the names and versions.
window.TRAINING_LESSON = {
  certificateTitle: "FRC Software Tools",
  goals: [
    "Say which tool does which job.",
    "Set up a computer so the versions match.",
    "Deploy code safely.",
    "Use the driver dashboard, live tools and logs for the right things.",
    "Solve “it doesn't connect” in order."
  ],

  lessons: [
    {
      id: "map", title: "Which tool for which job", minutes: 5,
      blocks: [
        { type: "note", title: "2027 is a big change", html: "<p><strong>Systemcore</strong> replaces the roboRIO, there's a new <em>FIRST</em> Driver Station, and WPILib moves to Java 25. Old videos and old code won't match exactly. Trust the 2027 docs.</p>" },
        { type: "cards", items: [
          { title: "WPILib VS Code", html: "Write code, build it and send it to the robot." },
          { title: "FIRST Driver Station", html: "Enable, disable and choose the mode. Reads the controllers." },
          { title: "Elastic", html: "A dashboard for drivers during a match." },
          { title: "Glass", html: "Live graphs and tuning at practice." },
          { title: "AdvantageScope", html: "Look at logs after a match." },
          { title: "REV Hardware Client", html: "Sets up our SPARK MAX controllers and NEO motors: IDs, firmware, tests." }
        ] },
        { type: "sort", id: "map-1", prompt: "Which tool do you open?", bins: ["VS Code", "Driver Station", "REV Hardware Client", "AdvantageScope"],
          items: [
            { text: "Set a new motor controller's CAN ID", bin: 2, why: "SPARK MAX settings live there." },
            { text: "Find out why the arm stopped in match 14", bin: 3, why: "The log has the answer." },
            { text: "Turn the robot on for practice", bin: 1, why: "Only the Driver Station can enable it." },
            { text: "Fix a typo in the intake code", bin: 0, why: "That's where the code is." },
            { text: "Update the firmware on a SPARK MAX", bin: 2, why: "REV's app does that." }
          ], explain: "If you open the wrong tool, you'll spend an hour looking in the wrong place." },
        { type: "question", id: "map-2", prompt: "A video from 2025 says to use Shuffleboard. What do you do in 2027?",
          options: [
            { text: "Check the 2027 docs, and use a current dashboard such as Elastic", correct: true },
            { text: "Install the 2025 version to follow the video", why: "It's been removed, and mixing years causes errors." },
            { text: "Skip the dashboard", why: "Drivers need to see a few things." }
          ], explain: "Look for the year on every tutorial." }
      ]
    },
    {
      id: "setup", title: "Set up your computer", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Everything has to be from the <strong>same season</strong>: WPILib, the vendor libraries, the robot controller's software and the firmware.</p>" },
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
        { type: "question", id: "setup-3", prompt: "Kickoff is over, and last year's code won't build with this year's WPILib. What's the best way to go?",
          options: [
            { text: "Follow the official migration guide, and use new vendor libraries", correct: true },
            { text: "Keep last year's WPILib to save time", why: "It won't work with this year's control system." },
            { text: "Delete the lines with errors until it builds", why: "You'd delete code that you need." }
          ], explain: "For 2027, many names moved from <code>edu.wpi.first</code> to <code>org.wpilib</code>." },
        { type: "note", warning: true, title: "This is a public team", html: "<p>Never put passwords or keys in the code. Once they're on GitHub, they're public for good.</p>" }
      ]
    },
    {
      id: "deploy", title: "Build, deploy, enable", minutes: 5,
      blocks: [
        { type: "cards", items: [
          { title: "Build", html: "Checks the code and gets it ready. Nothing moves." },
          { title: "Deploy", html: "Sends it to the robot. It restarts the robot's code." },
          { title: "Enable", html: "The robot can move." }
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
          ], explain: "The best competition code is the code that you've tested." },
        { type: "text", html: "<h3>Systemcore has its own web page</h3><p>Connect to the robot and open <code>robot.local</code> in a browser. You can update Systemcore, see the devices on each CAN bus, and set up USB cameras.</p>" }
      ]
    },
    {
      id: "watch", title: "See what the robot is doing", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "For drivers", html: "A few big things: time, mode, do we have a piece, are we ready, is something wrong." },
          { title: "For programmers", html: "Graphs, positions, currents and tuning numbers." },
          { title: "For later", html: "Logs. They record everything." }
        ] },
        { type: "sort", id: "watch-1", prompt: "Who needs it?", bins: ["Driver", "Programmer", "Log"],
          items: [
            { text: "“Ready to shoot” in big green letters", bin: 0, why: "They can see it in a glance." },
            { text: "A graph of target and real speed while tuning", bin: 1, why: "You use it at practice." },
            { text: "Battery voltage in every match", bin: 2, why: "Look for patterns afterward." },
            { text: "The P gain of the arm", bin: 1, why: "The driver can't do anything with it." }
          ], explain: "If the driver has to read it, it's too much." },
        { type: "question", id: "watch-2", prompt: "The robot stopped for 2 seconds in a match. How do you find out why?",
          options: [
            { text: "Open the match log, and look at the voltage and errors at that time", correct: true },
            { text: "Ask the driver what it felt like, then guess", why: "Ask them, but check it against the data." },
            { text: "Change the code that you think did it", why: "You don't know yet." }
          ], explain: "Match number, time and what they saw. Then the log." },
        { type: "code", code: "// 2027 style. Clear names, with units, help everyone.\nTelemetry.log(\"Shooter Ready\", shooter.isReady());\nTelemetry.log(\"Arm Angle (deg)\", arm.getAngle());" },
        { type: "note", title: "Older code looks different", html: "<p>Through 2026, teams used <code>SmartDashboard.putNumber(…)</code>. WPILib 2027 replaces it with Telemetry. The idea is the same: a name and a value.</p>" }
      ]
    },
    {
      id: "connect", title: "It won't connect", minutes: 5,
      blocks: [
        { type: "order", id: "connect-1", prompt: "The Driver Station shows no communication. Check in order.",
          steps: [
            "Is the robot on?",
            "Is the radio on, and are its lights normal?",
            "Is the computer on the robot's network?",
            "Is the team number right?",
            "Is another program or firewall blocking it?",
            "Does it work with a cable?"
          ],
          hint: "Power, then network, then settings.", explain: "The cable tells you whether the Wi-Fi is to blame." },
        { type: "sort", id: "connect-2", prompt: "What does it mean?", bins: ["Robot link", "Robot code", "Controllers"],
          items: [
            { text: "Communication is red", bin: 0, why: "The computer can't reach the robot." },
            { text: "Communication is green, and robot code is red", bin: 1, why: "The robot is there, but the program isn't running." },
            { text: "Everything is green, but the sticks do nothing", bin: 2, why: "Check USB and the order of the controllers." }
          ], explain: "The lights tell you where to look." },
        { type: "question", id: "connect-3", prompt: "Communication is green, robot code is red, right after a deploy. What do you do?",
          options: [
            { text: "Read the error messages", correct: true },
            { text: "Restart the radio", why: "The link is fine." },
            { text: "Plug in the gamepad again", why: "It has nothing to do with the robot's code." }
          ], explain: "The program probably crashed as it started. The first error will tell you the line." },
        { type: "links", title: "Official docs", items: [
          { text: "WPILib documentation", url: "https://docs.wpilib.org/en/stable/" },
          { text: "AdvantageScope", url: "https://docs.advantagescope.org/" },
          { text: "REV Hardware Client", url: "https://docs.revrobotics.com/rev-hardware-client/" }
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
      { id: "f3", lesson: "map", prompt: "Which controller do FRC robots use in 2027?",
        options: [
          { text: "Systemcore", correct: true },
          { text: "The roboRIO", why: "It was used through 2026." },
          { text: "The Control Hub", why: "That's used in FTC now." }
        ], explain: "It's a new system, so check the year on every guide." },
      { id: "f4", lesson: "setup", prompt: "Why do versions need to match?",
        options: [
          { text: "Different seasons' software may not work together", correct: true },
          { text: "It makes the code shorter", why: "It doesn't." },
          { text: "So the robot can drive as fast as it did last year", why: "It doesn't change that." }
        ], explain: "One season for everything." },
      { id: "f5", lesson: "setup", prompt: "Where do you get WPILib?",
        options: [
          { text: "From its official page", correct: true },
          { text: "From a teammate's old USB drive", why: "It's probably from last year." },
          { text: "From the first search result", why: "It might not be official." }
        ], explain: "Use the link in the docs." },
      { id: "f6", lesson: "setup", prompt: "What should never be in the code?",
        options: [
          { text: "Passwords", correct: true },
          { text: "Comments", why: "They help." },
          { text: "Constants", why: "They're a good idea." }
        ], explain: "Everyone can see our repositories." },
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
        ], explain: "That's why we record them." },
      { id: "f11", lesson: "connect", prompt: "Communication is green, but the robot code is red. What's wrong?",
        options: [
          { text: "The program isn't running", correct: true },
          { text: "The battery is unplugged", why: "Then there'd be no communication." },
          { text: "The radio is off", why: "Then there'd be no communication." }
        ], explain: "Read the errors." },
      { id: "f12", lesson: "connect", prompt: "Everything is green, and the robot ignores the gamepad. What do you check?",
        options: [
          { text: "That it's plugged in, and in the right slot", correct: true },
          { text: "The radio", why: "It's working." },
          { text: "The main breaker, and the battery's plug", why: "The robot is on." }
        ], explain: "Press a button and see whether the Driver Station shows it." },
      { id: "f13", lesson: "connect", prompt: "Why try a cable?",
        options: [
          { text: "To see whether the Wi-Fi is the problem", correct: true },
          { text: "To charge the robot", why: "It doesn't." },
          { text: "To make the robot's code run faster than before", why: "It doesn't." }
        ], explain: "If the cable works, look at the radio or network." }
    ]
  }
};
