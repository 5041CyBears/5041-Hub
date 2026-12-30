// FTC Vision & AprilTags: webcams and the Limelight 3A.
// Sources: 37123's BIOBUZZ code (FTC SDK 12), FTC SDK sample SensorLimelight3A, ftc-docs.
window.TRAINING_LESSON = {
  certificateTitle: "FTC Vision & AprilTags",
  goals: [
    "Decide whether a job needs a camera.",
    "Set up a webcam or a Limelight 3A.",
    "Read distance and direction from an AprilTag.",
    "Pick the right target, and ignore the wrong ones.",
    "Turn a reading into a small, safe movement."
  ],

  lessons: [
    {
      id: "need", title: "Do you need a camera?", minutes: 5,
      blocks: [
        { type: "cards", items: [
          { title: "AprilTag", html: "A square code with a number. The camera knows its size, so it can work out how far away it is and in which direction." },
          { title: "Tag cluster", html: "A group of tags that mark one place. In BIOBUZZ, a cluster marks each HIVE CELL." },
          { title: "Color", html: "Finds a game piece by its look. Changing light can fool it." }
        ] },
        { type: "sort", id: "need-1", prompt: "Camera or a simpler sensor?", bins: ["Camera", "Simpler sensor"],
          items: [
            { text: "Is there a ball at the feeder?", bin: 1, why: "A distance sensor or a switch is simpler." },
            { text: "Aim at a HIVE CELL from 6 feet away", bin: 0, why: "It can see the tags around it." },
            { text: "Has the turret gone too far?", bin: 1, why: "Count the encoder ticks." },
            { text: "Find a ball on the floor", bin: 0, why: "You need to see where it is." },
            { text: "Which way is the robot facing?", bin: 1, why: "The Control Hub has an IMU." }
          ], explain: "Use the simplest sensor that answers the question." },
        { type: "image", src: "5041/ftc-37123-turret.jpg", alt: "Team 37123's black 3D-printed turret with a webcam on top and a flywheel inside", caption: "Team 37123's turret. The webcam rides on it, so it always looks where the shooter points." },
        { type: "question", id: "need-2", prompt: "Why put the camera on the turret and not on the frame?",
          options: [
            { text: "“Tag straight ahead” then means “shooter straight at it”", correct: true },
            { text: "It makes the USB cable shorter", why: "It makes it harder, because the cable has to move." },
            { text: "A camera on the frame isn't legal", why: "It is." }
          ], explain: "The angle to the tag is exactly how far the turret still has to turn. No extra math." }
      ]
    },
    {
      id: "webcam", title: "A webcam", minutes: 6,
      blocks: [
        { type: "code", code: "AprilTagProcessor tags = new AprilTagProcessor.Builder()\n    .setTagLibrary(AprilTagGameDatabase.getCurrentGameTagLibrary())\n    .setOutputUnits(DistanceUnit.INCH, AngleUnit.DEGREES)\n    .build();\n\nVisionPortal portal = new VisionPortal.Builder()\n    .setCamera(hardwareMap.get(WebcamName.class, \"turretCam\"))\n    .setCameraResolution(new Size(640, 480))\n    .addProcessor(tags)\n    .build();" },
        { type: "cards", items: [
          { title: "Name", html: "<code>turretCam</code> has to match the robot configuration exactly." },
          { title: "Resolution", html: "The FTC software already knows the Logitech C270's lens at <strong>640 × 480</strong>. At another size, the distances will be wrong." },
          { title: "Exposure", html: "Lower means less blur. 37123 uses 4 milliseconds." },
          { title: "Gain", html: "Brightens a dark picture. Raise it after you lower the exposure." }
        ] },
        { type: "order", id: "webcam-1", prompt: "Tune a webcam for a moving robot.",
          steps: [
            "Mount it firmly, and support the USB plug",
            "Set 640 × 480",
            "Lower the exposure as far as you can",
            "Raise the gain until it finds tags again",
            "Test at your longest shot",
            "Compare the distance with a tape measure"
          ],
          hint: "Blur first, then brightness, then proof.", explain: "Check exposure and gain again at every event. Gym lights are all different." },
        { type: "question", id: "webcam-2", prompt: "Someone changes the C270 to 1280 × 720 for a sharper picture. Now every shot is off. Why?",
          options: [
            { text: "The software doesn't know the lens at that size, so its distances are wrong", correct: true },
            { text: "A sharper picture takes longer, so the robot is late", why: "It may be slower, but that isn't why every shot is off." },
            { text: "The tags are too big at that size", why: "Bigger is easier to see." }
          ], explain: "Go back to 640 × 480, or calibrate the camera at the new size." },
        { type: "code", code: "for (AprilTagDetection tag : tags.getDetections()) {\n  if (tag.ftcPose == null) continue;         // not in the tag library\n  telemetry.addData(\"Range (in)\", tag.ftcPose.range);\n  telemetry.addData(\"Bearing (deg)\", tag.ftcPose.bearing);   // + is left\n}" },
        { type: "question", id: "webcam-3", prompt: "The bearing is +12. What does it mean?",
          options: [
            { text: "The tag is 12 degrees to the left", correct: true },
            { text: "The tag is 12 inches away", why: "That's the range." },
            { text: "The tag is 12 degrees to the right", why: "In the FTC software, left is positive." }
          ], explain: "Point at a tag, move left and right, and watch the number. Then you'll never mix it up." }
      ]
    },
    {
      id: "limelight", title: "The Limelight 3A", minutes: 5,
      blocks: [
        { type: "text", html: "<p>A Limelight is a camera with its own computer. It does the hard work, so your loop stays fast. We have a few new ones.</p>" },
        { type: "cards", items: [
          { title: "Webcam", html: "Cheap. The Control Hub does the work. Everything is set in your code." },
          { title: "Limelight 3A", html: "Costs more. Does the work itself. You set it up on a web page, in <strong>pipelines</strong>." }
        ] },
        { type: "code", code: "Limelight3A limelight = hardwareMap.get(Limelight3A.class, \"limelight\");\nlimelight.pipelineSwitch(0);     // your AprilTag pipeline\nlimelight.start();               // don't forget this!\n\nLLResult result = limelight.getLatestResult();\nif (result != null && result.isValid()) {\n  double tx = result.getTx();    // degrees. Here, + is RIGHT\n}" },
        { type: "note", warning: true, title: "Left or right?", html: "<p>The FTC AprilTag bearing is positive to the <strong>left</strong>. The Limelight's <code>tx</code> is positive to the <strong>right</strong>. If you swap cameras and the robot turns the wrong way, this is why.</p>" },
        { type: "order", id: "limelight-1", prompt: "Set up a Limelight 3A.",
          steps: [
            "Plug it into a computer with USB",
            "Open its web page, and make an AprilTag pipeline",
            "Plug it into the Control Hub's USB 3.0 port",
            "Scan for it in the robot configuration, and name it",
            "Call <code>start()</code> in your code, and check for a valid result"
          ],
          hint: "Set up the picture first, then connect it to the robot, then write code.", explain: "Its web page is at <code>limelight.local:5801</code> when it's plugged into your computer." },
        { type: "question", id: "limelight-2", prompt: "<code>isValid()</code> is always false, but the web page shows the tag. What's a likely cause?",
          options: [
            { text: "The code never called <code>start()</code>, or it's on the wrong pipeline", correct: true },
            { text: "The tag is too close to the camera", why: "The web page can see it." },
            { text: "The Limelight's lens needs a new calibration", why: "It would still find the tag." }
          ], explain: "The camera works. Look at how the code talks to it." }
      ]
    },
    {
      id: "aim", title: "Pick a target and move", minutes: 6,
      blocks: [
        { type: "text", html: "<p>Seeing a tag isn't enough. It has to be the <strong>right</strong> one. 37123's code only aims at a HIVE CELL when all of these are true:</p>" },
        { type: "list", items: [
          "It belongs to <strong>our alliance</strong>.",
          "It's <strong>right side up</strong>, so that it can score.",
          "<strong>Enough of its tags</strong> are in view: at least 25%.",
          "The picture is <strong>fresh</strong>: less than 0.4 seconds old."
        ] },
        { type: "sort", id: "aim-1", prompt: "Shoot or don't shoot?", bins: ["Good target", "Not a target"],
          items: [
            { text: "Our color, right side up, 80% of its tags in view", bin: 0, why: "Everything is right." },
            { text: "The other alliance's CELL, very close", bin: 1, why: "Close, but it's theirs." },
            { text: "Our color, upside down", bin: 1, why: "It can't score like that." },
            { text: "Our color, last seen 2 seconds ago", bin: 1, why: "It may have moved." }
          ], explain: "Write your own list for each game. What makes a target worth it?" },
        { type: "question", id: "aim-2", prompt: "The robot swings back and forth past the target. What do you try?",
          options: [
            { text: "Turn more gently as it gets close", correct: true },
            { text: "Turn faster, so it gets there before the next picture", why: "It will overshoot by more." },
            { text: "Take the “close enough” zone away", why: "Then it can never stop." }
          ], explain: "The camera is always a little late." },
        { type: "question", id: "aim-3", prompt: "In a match, the camera plug comes loose. What should the robot do?",
          options: [
            { text: "Let the driver aim by hand", correct: true },
            { text: "Stop, so that it can't do the wrong thing", why: "You'd lose the whole match for one sensor." },
            { text: "Use the last position that it saw", why: "It gets more wrong each second." }
          ], explain: "37123's gunner can take over with one stick. Practice without the camera, too." },
        { type: "links", title: "Learn more", items: [
          { text: "FTC docs: AprilTags", url: "https://ftc-docs.firstinspires.org/en/latest/apriltag/vision_portal/apriltag_intro/apriltag-intro.html" },
          { text: "Limelight 3A sample program", url: "https://github.com/FIRST-Tech-Challenge/FtcRobotController/blob/master/FtcRobotController/src/main/java/org/firstinspires/ftc/robotcontroller/external/samples/SensorLimelight3A.java" },
          { text: "Limelight documentation", url: "https://docs.limelightvision.io/docs/docs-limelight/apis/ftc-programming" }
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
          { text: "A sticker on each robot that shows its team number", why: "They're on the field." },
          { text: "A sensor that measures the color of a ball", why: "It's only a printed pattern." }
        ], explain: "The camera knows its size, so it can work out the distance." },
      { id: "f2", lesson: "need", prompt: "Which job is better without a camera?",
        options: [
          { text: "Knowing whether a ball is at the feeder", correct: true },
          { text: "Aiming at a goal across the field", why: "A camera is right for that." },
          { text: "Finding a ball on the floor", why: "A camera is right for that too." }
        ], explain: "A switch or a distance sensor is simpler." },
      { id: "f3", lesson: "need", prompt: "What's the benefit of a camera that rides on the turret?",
        options: [
          { text: "The angle to the tag is the angle left to turn", correct: true },
          { text: "The camera stays cooler", why: "It makes no difference." },
          { text: "The turret needs no encoder", why: "It still needs one to know its limits." }
        ], explain: "It looks where the shooter points." },
      { id: "f4", lesson: "webcam", prompt: "Which resolution do we use with the Logitech C270?",
        options: [
          { text: "640 × 480", correct: true },
          { text: "1280 × 720, because more is better", why: "The software doesn't know the lens at that size." },
          { text: "Any size, since the software adjusts by itself", why: "It doesn't." }
        ], explain: "Its calibration is built in at that size only." },
      { id: "f5", lesson: "webcam", prompt: "You lowered the exposure, and now it can't find tags. What do you raise?",
        options: [
          { text: "The gain", correct: true },
          { text: "The resolution", why: "It doesn't make the picture brighter." },
          { text: "The motor power", why: "It has nothing to do with the camera." }
        ], explain: "Low exposure for less blur, more gain for brightness." },
      { id: "f6", lesson: "webcam", prompt: "Which number tells you how far away the tag is?",
        options: [
          { text: "range", correct: true },
          { text: "bearing", why: "That's the direction." },
          { text: "id", why: "That's its number." }
        ], explain: "Range in inches, bearing in degrees." },
      { id: "f7", lesson: "webcam", prompt: "When should you check the camera settings?",
        options: [
          { text: "At every event", correct: true },
          { text: "Once, in September", why: "The light is different everywhere." },
          { text: "Only when it stops working", why: "That may be in a match." }
        ], explain: "It takes two minutes." },
      { id: "f8", lesson: "limelight", prompt: "What does a Limelight do that a webcam can't?",
        options: [
          { text: "Works out the answer by itself, so your loop stays fast", correct: true },
          { text: "Sees through other robots", why: "Nothing can do that." },
          { text: "Works without a USB cable", why: "It needs one." }
        ], explain: "It has its own computer." },
      { id: "f9", lesson: "limelight", prompt: "What must you call before you read results?",
        options: [
          { text: "<code>limelight.start()</code>", correct: true },
          { text: "<code>limelight.reboot()</code>", why: "You don't need that." },
          { text: "<code>telemetry.update()</code>", why: "That's for the screen." }
        ], explain: "Without it, every result is invalid." },
      { id: "f10", lesson: "limelight", prompt: "You switch from a webcam to a Limelight, and the robot turns the wrong way. Why?",
        options: [
          { text: "One counts left as positive, the other right", correct: true },
          { text: "The Limelight is mounted too high", why: "That changes the up-down angle." },
          { text: "The Limelight is too fast for the Control Hub", why: "It wouldn't turn the wrong way." }
        ], explain: "Flip the sign." },
      { id: "f11", lesson: "aim", prompt: "What do you check before you aim at a tag?",
        options: [
          { text: "That it's the right one, and seen just now", correct: true },
          { text: "That it's the closest one in view", why: "It may be the other alliance's." },
          { text: "That the battery is full", why: "It's good to know, but it isn't about the tag." }
        ], explain: "Right target, fresh picture." },
      { id: "f12", lesson: "aim", prompt: "Why ignore a target that you saw 2 seconds ago?",
        options: [
          { text: "You or it may have moved since then", correct: true },
          { text: "The camera deletes it by itself", why: "You have to check its age." },
          { text: "Old pictures are upside down", why: "They aren't." }
        ], explain: "Old data sends you to the wrong place." },
      { id: "f13", lesson: "aim", prompt: "What's your plan if the camera stops working?",
        options: [
          { text: "The driver aims by hand", correct: true },
          { text: "Leave the field and fix it", why: "You can't, during a match." },
          { text: "Hope that it comes back", why: "It may not." }
        ], explain: "Practice it before you need it." }
    ]
  }
};
