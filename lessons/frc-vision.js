// FRC Vision with USB cameras on Systemcore.
// Source: REVrobotics/SystemCoreTesting LimelightVision.md (December 2026, beta).
// Check it again after Kickoff: names and camera lists are still changing.
window.TRAINING_LESSON = {
  certificateTitle: "FRC Vision: AprilTags on Systemcore",
  goals: [
    "Decide whether a job needs a camera.",
    "Choose a USB camera and set it up on Systemcore.",
    "Read an AprilTag in Java.",
    "Turn a reading into a small, safe movement.",
    "Know what to do when the camera sees nothing."
  ],

  lessons: [
    {
      id: "need", title: "Do you need a camera?", minutes: 5,
      blocks: [
        { type: "note", title: "This is new for 5041", html: "<p>We've used limit switches and a navX gyro, but not vision. In 2027, a USB webcam plugs <strong>straight into Systemcore</strong>, with no extra computer. Our first goal is simple: <strong>find an AprilTag and turn to face it</strong>.</p>" },
        { type: "cards", items: [
          { title: "AprilTag", html: "A square code with a number. The camera knows how big it is, so it can work out where it is." },
          { title: "Color or shape", html: "Finds a game piece by its look. Changing light can fool it." },
          { title: "AI model", html: "Learns from many photos. It takes more work, so save it for later." }
        ] },
        { type: "sort", id: "need-1", prompt: "Camera or a simpler sensor?", bins: ["Camera", "Simpler sensor"],
          items: [
            { text: "Is there a piece inside the intake?", bin: 1, why: "A limit switch or a beam break is faster and more reliable." },
            { text: "Line up with a goal from 8 feet away", bin: 0, why: "It can see the AprilTag near the goal." },
            { text: "Has the elevator reached the bottom?", bin: 1, why: "Use a limit switch." },
            { text: "Which way is the robot facing?", bin: 1, why: "A gyro tells you, all the time." },
            { text: "Which of two goals is in front of us?", bin: 0, why: "Each one has its own tag number." }
          ], explain: "Use the simplest sensor that answers the question." },
        { type: "question", id: "need-2", prompt: "Why can't the gyro line us up with a goal by itself?",
          options: [
            { text: "It knows our angle, but not where we're standing", correct: true },
            { text: "It's too slow for a moving robot", why: "It's very fast." },
            { text: "It only works in autonomous", why: "It works all the time." }
          ], explain: "From two different spots, you need two different angles to face the same goal. The camera sees the goal itself." }
      ]
    },
    {
      id: "setup", title: "Set up the camera", minutes: 7,
      blocks: [
        { type: "cards", items: [
          { title: "Global shutter", html: "Takes the whole picture at once. Best for a moving robot. <em>For example, the Arducam OV9281.</em>" },
          { title: "Rolling shutter", html: "Takes it line by line, so moving tags look bent. Fine for learning. <em>Most webcams.</em>" }
        ] },
        { type: "text", html: "<p>Systemcore has a built-in setup page for each camera. Some cameras come with a <strong>default calibration</strong>, so distances work right away. The Arducam OV9281, Logitech C270 and C920, and Microsoft LifeCam HD-3000 are on that list.</p>" },
        { type: "image", src: "5041/cad-camera-holder.jpg", alt: "CAD model of a 3D-printed camera holder", caption: "A camera holder that we designed for our 2026 robot. A camera has to sit still, so it needs a real mount." },
        { type: "order", id: "setup-1", prompt: "Get a camera ready.",
          steps: [
            "Print a mount, and bolt the camera on firmly",
            "Plug it into a USB port on Systemcore",
            "Open Systemcore's web page, and find it on the Cameras tab",
            "Choose an AprilTag pipeline",
            "Lower the exposure until moving tags stay sharp",
            "Compare its distance with a tape measure"
          ],
          hint: "You can't tune a picture until you have one, and you can't trust it until you've measured.", explain: "Do it with the camera on the robot. If you move it, measure again." },
        { type: "question", id: "setup-2", prompt: "The camera's page shows a red calibration banner. What does it mean?",
          options: [
            { text: "It's using a generic calibration, so don't trust its distances yet", correct: true },
            { text: "The camera is broken", why: "You'd see no picture." },
            { text: "The camera is too hot", why: "The banner is about calibration." }
          ], explain: "You can still turn to face a tag. Calibrate it before you use distances." },
        { type: "question", id: "setup-3", prompt: "It sees tags well when we stand still, and loses them when we drive. What do you try first?",
          options: [
            { text: "A lower exposure", correct: true },
            { text: "The highest resolution", why: "It gets slower, and the blur is still there." },
            { text: "A stronger USB cable", why: "The picture is arriving. It's just blurry." }
          ], explain: "A dark, sharp picture beats a bright, blurry one." },
        { type: "question", id: "setup-4", prompt: "Someone asks, “Do we put the camera's USB cable through the intake? It's shorter.” What do you say?",
          options: [
            { text: "“No. Keep it away from moving parts, and support the plug.”", correct: true },
            { text: "“Yes, because short cables are faster.”", why: "A few inches make no difference." },
            { text: "“Yes, if we tape it down.”", why: "Tape comes loose in a match." }
          ], explain: "A loose camera plug is one of the most common vision failures." }
      ]
    },
    {
      id: "read", title: "Read a tag in Java", minutes: 6,
      blocks: [
        { type: "code", code: "// Camera in USB port 0 on Systemcore\nprivate final Limelight camera = new Limelight(Limelight.SYSTEMCORE_USB0);\n\npublic boolean seesTag() {\n  return camera.hasTarget();       // false if nothing is there, or the picture is old\n}\n\npublic double degreesToTag() {\n  return camera.getTXDegrees();    // + means that the tag is to the right\n}" },
        { type: "text", html: "<p>The code looks the same for a Limelight camera. The name comes from the company that wrote the vision software in Systemcore.</p>" },
        { type: "question", id: "read-1", prompt: "What does <code>hasTarget()</code> protect you from?",
          options: [
            { text: "Driving toward a tag that isn't there any more", correct: true },
            { text: "Seeing two tags at once", why: "It can still be true with two." },
            { text: "Running out of battery", why: "It only looks at the camera." }
          ], explain: "Check it before every use. If the camera is unplugged, it turns false by itself." },
        { type: "calc", title: "How far off are we?",
          intro: "The tag is 8 feet away. See how many inches we'd miss by if we drove straight ahead.",
          inputs: [
            { id: "a", label: "Degrees to the tag", min: 0, max: 20, step: 0.5, value: 5, unit: "°" },
            { id: "d", label: "Distance", min: 2, max: 20, step: 1, value: 8, unit: "ft" }
          ],
          outputs: [{ label: "Miss", unit: "in", digits: 1, calc: (v) => v.d * 12 * Math.tan(v.a * Math.PI / 180) }],
          say: (v) => v.d * 12 * Math.tan(v.a * Math.PI / 180) < 3 ? "Close enough for most goals." : "Too far off. Turn before you drive or shoot.",
          note: "A small angle matters more the farther away you are." },
        { type: "question", id: "read-2", prompt: "There are three tags in view, and you want tag 7. What do you do?",
          options: [
            { text: "Tell the camera to put tag 7 first, or skip the others", correct: true },
            { text: "Use the biggest one, since it's closest", why: "It may be the wrong goal." },
            { text: "Take the average of all three", why: "You'd aim between them." }
          ], explain: "<code>camera.setPriorityTagIDOverride(7)</code> makes tag 7 the main target." }
      ]
    },
    {
      id: "move", title: "From seeing to turning", minutes: 7,
      blocks: [
        { type: "code", code: "public Command faceTag(Drivetrain drive) {\n  return drive.run(coroutine -> {\n        while (!camera.hasTarget() || Math.abs(camera.getTXDegrees()) > 1.5) {\n          double turn = 0;\n          if (camera.hasTarget()) {\n            turn = clamp(-0.02 * camera.getTXDegrees(), -0.3, 0.3);\n          }\n          drive.turnAt(turn);\n          coroutine.yield();\n        }\n      })\n      .whenExited(() -> drive.turnAt(0))\n      .named(\"Face Tag\");\n}" },
        { type: "cards", items: [
          { title: "−0.02", html: "How hard to turn for each degree. It's a P controller." },
          { title: "clamp", html: "Never turn faster than 30%, whatever the camera says." },
          { title: "1.5", html: "Close enough. Without it, the robot would never stop." },
          { title: "whileTrue", html: "Put it on a button that the driver holds. Let go, and it stops." }
        ] },
        { type: "question", id: "move-1", prompt: "You press the button and the robot turns <em>away</em> from the tag. What's wrong?",
          options: [
            { text: "The sign is backward", correct: true },
            { text: "The camera needs calibration", why: "It can see the tag. The turn is just reversed." },
            { text: "The exposure is too low", why: "Then it wouldn't see the tag at all." }
          ], explain: "Change −0.02 to 0.02. Always test a new turn slowly, with the wheels off the ground first." },
        { type: "question", id: "move-2", prompt: "It swings left and right past the tag. What do you change?",
          options: [
            { text: "A smaller number than 0.02", correct: true },
            { text: "A bigger number than 0.02", why: "It would swing more." },
            { text: "A smaller “close enough” zone", why: "It would be even harder to stop." }
          ], explain: "The picture is always a little late. Slow down so that it can keep up. The PID module has more." },
        { type: "sort", id: "move-3", prompt: "What should the robot do?", bins: ["Keep going", "Stop and let the driver aim"],
          items: [
            { text: "The tag is in view, and we're 4° off", bin: 0, why: "It's working." },
            { text: "The tag disappears behind another robot", bin: 1, why: "Don't guess." },
            { text: "The camera comes unplugged", bin: 1, why: "The driver can still win the match." },
            { text: "The tag is in view, but it's the wrong number", bin: 1, why: "Never line up with the wrong goal." }
          ], explain: "Practice a full match with the camera covered. You need to know that you can." },
        { type: "text", html: "<h3>What comes next</h3><p>When this works well, the camera can also tell the robot <strong>where it is on the field</strong>. That uses the tags together with a gyro, such as Systemcore's built-in one or a navX. Get “turn to the tag” reliable first.</p>" },
        { type: "links", title: "Learn more", items: [
          { text: "Systemcore vision guide (beta)", url: "https://github.com/REVrobotics/SystemCoreTesting/blob/main/LimelightVision.md" },
          { text: "WPILib: what are AprilTags?", url: "https://docs.wpilib.org/en/stable/docs/software/vision-processing/apriltag/apriltag-intro.html" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "need", prompt: "What's an AprilTag?",
        options: [
          { text: "A printed code that a camera can find and measure from", correct: true },
          { text: "A sticker on each robot that shows its team number", why: "They're on the field, not on robots." },
          { text: "A sensor that measures the color of a game piece", why: "It's only a printed pattern." }
        ], explain: "Each one has its own number." },
      { id: "f2", lesson: "need", prompt: "Which job doesn't need a camera?",
        options: [
          { text: "Knowing whether a piece is in the intake", correct: true },
          { text: "Facing a goal from across the field", why: "A camera is right for that." },
          { text: "Telling two goals apart", why: "The tag numbers do that." }
        ], explain: "A limit switch is simpler." },
      { id: "f3", lesson: "need", prompt: "What do you need to use a USB webcam for vision in 2027?",
        options: [
          { text: "Just Systemcore. The vision software is built in", correct: true },
          { text: "A second computer on the robot", why: "It was needed before, but not now." },
          { text: "A phone that runs a camera app", why: "It isn't part of the robot." }
        ], explain: "Plug it in, and open the Cameras tab." },
      { id: "f4", lesson: "setup", prompt: "Why is a global shutter camera better on a moving robot?",
        options: [
          { text: "It takes the whole picture at once, so tags don't bend", correct: true },
          { text: "It sees in color, so it can find more kinds of tags", why: "Many of them see only black and white." },
          { text: "It can see much farther than any other camera", why: "That depends on the lens and the resolution." }
        ], explain: "Straight tags give better answers." },
      { id: "f5", lesson: "setup", prompt: "What does a lower exposure do?",
        options: [
          { text: "Makes a darker picture with less blur", correct: true },
          { text: "Makes a brighter picture with more detail", why: "It's the other way around." },
          { text: "Makes the camera see farther", why: "It doesn't, on its own." }
        ], explain: "Good for a robot on the move." },
      { id: "f6", lesson: "setup", prompt: "How do you check the distance that the camera gives?",
        options: [
          { text: "Compare it with a tape measure", correct: true },
          { text: "See whether it looks about right from where you're standing", why: "You need a real number." },
          { text: "Trust it if there's no red banner", why: "It's a good sign, but measure anyway." }
        ], explain: "Check close, middle and far." },
      { id: "f7", lesson: "read", prompt: "What do you check before you use a reading?",
        options: [
          { text: "<code>hasTarget()</code>", correct: true },
          { text: "The battery voltage", why: "It doesn't tell you about the tag." },
          { text: "The match time", why: "It won't change what the camera sees." }
        ], explain: "No tag, no turn." },
      { id: "f8", lesson: "read", prompt: "<code>getTXDegrees()</code> returns 6. What does that mean?",
        options: [
          { text: "The tag is 6 degrees to the right", correct: true },
          { text: "The tag is 6 feet away", why: "It's an angle." },
          { text: "It's tag number 6", why: "The ID is a different value." }
        ], explain: "Zero means straight ahead." },
      { id: "f9", lesson: "read", prompt: "Why does the tag's number matter?",
        options: [
          { text: "It tells you which goal it is", correct: true },
          { text: "It tells you how bright the picture is", why: "It's just a name." },
          { text: "A higher number means that it's closer", why: "The number never changes." }
        ], explain: "Right tag first. Then move." },
      { id: "f10", lesson: "move", prompt: "Why limit the turning speed?",
        options: [
          { text: "So a bad reading can't make the robot jump", correct: true },
          { text: "So the camera uses less power", why: "It has no effect on that." },
          { text: "Because the rules set a limit for cameras", why: "They don't." }
        ], explain: "A wrong answer should be slow." },
      { id: "f11", lesson: "move", prompt: "Why stop when you're within 1.5 degrees?",
        options: [
          { text: "Otherwise the robot would keep twitching", correct: true },
          { text: "Because the camera can't measure smaller angles than that", why: "It can." },
          { text: "Because the tag gets too small to see", why: "It's right in front of you." }
        ], explain: "Choose a zone that still scores." },
      { id: "f12", lesson: "move", prompt: "The tag goes out of view halfway through a turn. What should happen?",
        options: [
          { text: "The robot stops turning", correct: true },
          { text: "It turns faster to find it again", why: "That's dangerous." },
          { text: "It keeps turning at the last speed until the tag comes back", why: "It could spin for the rest of the match." }
        ], explain: "Then the driver decides." },
      { id: "f13", lesson: "move", prompt: "How should the driver control automatic aiming?",
        options: [
          { text: "It runs only while they hold a button", correct: true },
          { text: "It's always on, so they don't have to think about it", why: "It would fight them all the time." },
          { text: "The programmer turns it on from a laptop", why: "Nobody can do that in a match." }
        ], explain: "Let go, and you're back in charge." }
    ]
  }
};
