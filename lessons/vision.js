// Vision, AprilTags and Targeting, shared by FRC and FTC.
window.TRAINING_LESSON = {
  certificateTitle: { FRC: "FRC Vision & Targeting", FTC: "FTC Vision & AprilTags" },
  goals: [
    "Decide whether a job needs a camera.",
    "Read distance, sideways position and turn from an AprilTag.",
    "Set up a camera so you can trust it.",
    "Turn a vision reading into a small, safe movement.",
    "Test it in bad conditions."
  ],

  lessons: [
    {
      id: "need", title: "Do you need a camera?", minutes: 5,
      blocks: [
        { type: "text", html: "<p>A camera can answer three questions: <strong>Is it there? Where is it? Where am I?</strong></p>" },
        { type: "cards", items: [
          { title: "AprilTag", html: "A square code with a number. The camera knows its size, so it can work out how far away it is and at what angle. It's very reliable." },
          { title: "Color or shape", html: "Finds a game piece by its look. Light changes can fool it." },
          { title: "AI model", html: "Learns from many photos. It can find objects, but it needs training and computing power." }
        ] },
        { type: "sort", id: "need-1", prompt: "Camera or a simpler sensor?", bins: ["Camera", "Simpler sensor"],
          items: [
            { text: "Is there a piece inside the intake?", bin: 1, why: "A beam break is faster and more reliable." },
            { text: "Line up with a goal from 6 feet away", bin: 0, why: "It can see the AprilTag beside it." },
            { text: "Has the lift reached the bottom?", bin: 1, why: "Use a limit switch." },
            { text: "Find a game piece on the floor", bin: 0, why: "You need to see where it is." },
            { text: "Which way is the robot facing?", bin: 1, why: "A gyro does it, all the time." }
          ], explain: "Use the simplest sensor that answers the question." },
        { type: "question", id: "need-2", prompt: "Your robot knows roughly where it is, but it's off by a few inches after driving. How can AprilTags help?",
          options: [
            { text: "They're at known places, so seeing one corrects the position", correct: true },
            { text: "They tell the wheels to stop slipping", why: "They can't change how the wheels grip." },
            { text: "They replace the wheel encoders", why: "You still need those when no tag is in view." }
          ], explain: "Wheels give you smooth, nonstop updates. Tags fix the drift." }
      ]
    },
    {
      id: "read", title: "What a tag tells you", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "ID", html: "Which tag it is." },
          { title: "Distance", html: "How far away it is." },
          { title: "Sideways offset", html: "How far left or right it is." },
          { title: "Angle", html: "How much the robot is turned from it." }
        ] },
        { only: "FTC", type: "code", code: "// FTC: read every tag the camera can see\nfor (AprilTagDetection tag : aprilTag.getDetections()) {\n  if (tag.metadata != null) {\n    telemetry.addData(\"Tag\", tag.id);\n    telemetry.addData(\"Distance (in)\", tag.ftcPose.range);\n    telemetry.addData(\"Left/right (deg)\", tag.ftcPose.bearing);\n    telemetry.addData(\"Turned (deg)\", tag.ftcPose.yaw);\n  }\n}" },
        { only: "FRC", type: "code", code: "// FRC: the idea, in PhotonVision style\nvar result = camera.getLatestResult();\nif (result.hasTargets()) {\n  var target = result.getBestTarget();\n  double turn = target.getYaw();          // left or right, in degrees\n  int id = target.getFiducialId();        // which tag\n}" },
        { type: "question", id: "read-1", prompt: "Your code uses the best target without checking whether there is one. What happens when no tag is in view?",
          options: [
            { text: "The program can crash or use old data", correct: true },
            { text: "It waits until a tag shows up", why: "Nothing tells it to wait." },
            { text: "It uses the closest tag", why: "There isn't one." }
          ], explain: "Always check first. “Nothing seen” happens a lot." },
        { type: "question", id: "read-2", prompt: "The tag is 4 feet away and straight ahead, but the robot is turned 20° from facing it square. What needs to change?",
          options: [
            { text: "The robot's angle", correct: true },
            { text: "The distance only", why: "It would drive up crooked." },
            { text: "Nothing, because it's straight ahead", why: "You can look right at a wall from an angle." }
          ], explain: "Position and angle are two separate things." },
        { type: "question", id: "read-3", prompt: "The camera sees tag 5, and you wanted tag 7. What should the robot do?",
          options: [
            { text: "Ignore it, and keep looking or use the backup plan", correct: true },
            { text: "Drive to it, since it's close", why: "It would score in the wrong place." },
            { text: "Treat it as tag 7 with an offset", why: "That only works if you know where both tags are, and you've set it up." }
          ], explain: "Check the ID before you move." }
      ]
    },
    {
      id: "setup", title: "Set it up right", minutes: 6,
      blocks: [
        { type: "order", id: "setup-1", prompt: "Get a camera ready.",
          steps: [
            "Mount it firmly, with a clear view",
            "Focus it, then lock the focus",
            "Pick the resolution",
            "Calibrate it at that resolution",
            "Measure where it sits on the robot",
            "Compare its distance with a tape measure"
          ],
          hint: "You can't calibrate until the lens and the resolution are final.", explain: "If you change the resolution, calibrate again." },
        { type: "question", id: "setup-2", prompt: "The camera sees tags well when the robot is still, and loses them when it moves. What do you try first?",
          options: [
            { text: "Lower the exposure to cut the blur", correct: true },
            { text: "Raise the resolution as high as it goes", why: "It gets slower, and the blur is still there." },
            { text: "Print larger tags", why: "You can't change them on the field." }
          ], explain: "Short exposure freezes motion. The picture will look dark. That's fine for tags." },
        { type: "sort", id: "setup-3", prompt: "What does it affect?", bins: ["Blur", "Distance accuracy", "Speed (FPS)"],
          items: [
            { text: "Exposure time", bin: 0, why: "A long exposure smears a moving tag." },
            { text: "Calibration", bin: 1, why: "The math depends on the lens." },
            { text: "Resolution", bin: 2, why: "More pixels take longer." },
            { text: "Knowing where the camera is on the robot", bin: 1, why: "A wrong offset moves every answer." }
          ], explain: "Get it good enough, then stop. A slow, perfect picture arrives too late." },
        { type: "question", id: "setup-4", prompt: "A camera is held on with tape “for now.” Why is that a problem?",
          options: [
            { text: "If it shifts, every distance and angle is wrong", correct: true },
            { text: "Tape blocks the Wi-Fi", why: "It doesn't." },
            { text: "It makes the picture blurry", why: "It could shake, but the bigger problem is that it moves." }
          ], explain: "Check your mount after each hard match." }
      ]
    },
    {
      id: "move", title: "From seeing to moving", minutes: 6,
      blocks: [
        { type: "list", title: "Safe rules", items: [
          "Check that there's a target, and that it's the right one.",
          "Move a little, look again, and repeat.",
          "Limit the speed.",
          "Stop when you're close enough.",
          "Give up after a set time.",
          "Let the driver take over at any moment."
        ] },
        { type: "code", code: "double error = target.getYaw();              // degrees off center\ndouble turn  = clamp(error * 0.02, -0.3, 0.3);  // gentle, with a limit\n\nif (Math.abs(error) < 1.5) {\n  turn = 0;                                  // close enough\n}" },
        { type: "question", id: "move-1", prompt: "The robot swings back and forth past the tag and never settles. What do you try?",
          options: [
            { text: "Turn more gently as it gets close", correct: true },
            { text: "Turn faster, so it gets there before the next picture", why: "It will overshoot by more." },
            { text: "Take the stopping zone away", why: "Then it can never stop." }
          ], explain: "The camera is always a little late. Slow down near the target. The PID module has more." },
        { only: "FRC", type: "note", title: "Trusting one tag", html: "<p>With just one tag, the angle can sometimes flip between two answers. Ignore readings with an ambiguity above about 0.2, and trust views with two or more tags most.</p>" },
        { only: "FTC", type: "note", title: "Camera port", html: "<p>On a Control Hub, plug the webcam into the USB 3.0 port, and give the cable some support.</p>" },
        { type: "question", id: "move-2", prompt: "It works in your build space. What's the most useful test before an event?",
          options: [
            { text: "Different lights, a partly hidden tag and a moving robot", correct: true },
            { text: "The same test 50 more times", why: "It only proves that it works in your build space." },
            { text: "A tag printed on nicer paper", why: "It isn't what will go wrong." }
          ], explain: "Test what you're afraid of." },
        { type: "question", id: "move-3", prompt: "In a match, the camera cable comes loose. What should the robot do?",
          options: [
            { text: "Keep working, and let the driver line up by hand", correct: true },
            { text: "Stop, so that it can't do the wrong thing", why: "You'd lose the whole match for one sensor." },
            { text: "Use the last position it saw", why: "It gets more wrong each second." }
          ], explain: "Always have a plan for no camera, and practice it." },
        { type: "links", title: "Official docs", items: [
          { only: "FRC", text: "WPILib: AprilTags", url: "https://docs.wpilib.org/en/stable/docs/software/vision-processing/apriltag/apriltag-intro.html" },
          { only: "FRC", text: "PhotonVision", url: "https://docs.photonvision.org/en/latest/" },
          { only: "FTC", text: "FTC: AprilTags", url: "https://ftc-docs.firstinspires.org/en/latest/apriltag/vision_portal/apriltag_intro/apriltag-intro.html" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "need", prompt: "What's an AprilTag?",
        options: [
          { text: "A code that a camera can find and measure from", correct: true },
          { text: "A sticker on each robot that shows its team number", why: "It's on the field, not on your robot." },
          { text: "A sensor that measures color", why: "It's a printed pattern." }
        ], explain: "Its size and position are known." },
      { id: "f2", lesson: "need", prompt: "Which job doesn't need a camera?",
        options: [
          { text: "Knowing whether a piece is in the intake", correct: true },
          { text: "Lining up with a tag across the field", why: "A camera is right for that." },
          { text: "Finding a piece on the floor", why: "A camera is right for that too." }
        ], explain: "A beam break is simpler." },
      { id: "f3", lesson: "need", prompt: "Why might finding a game piece by color fail at an event?",
        options: [
          { text: "The lighting is different", correct: true },
          { text: "The pieces are a new shape", why: "They're the same." },
          { text: "The robot is heavier", why: "It doesn't change color." }
        ], explain: "Tune it again with the event's lights." },
      { id: "f4", lesson: "read", prompt: "What should your code check first?",
        options: [
          { text: "Whether there's a target at all", correct: true },
          { text: "How far away it is", why: "There may be nothing to measure." },
          { text: "The battery voltage under load", why: "It isn't part of reading a tag." }
        ], explain: "Then check the ID." },
      { id: "f5", lesson: "read", prompt: "Why check a tag's ID?",
        options: [
          { text: "So the robot goes to the right place", correct: true },
          { text: "So it knows how bright the lights are", why: "The ID is just a number." },
          { text: "So it can be printed again", why: "That isn't why." }
        ], explain: "Each tag marks its own spot." },
      { id: "f6", lesson: "read", prompt: "What does the sideways angle to the tag tell you?",
        options: [
          { text: "How much to turn to face it", correct: true },
          { text: "How tall it is", why: "It doesn't." },
          { text: "How fast you're driving toward it", why: "It doesn't." }
        ], explain: "Zero means that it's in the center." },
      { id: "f7", lesson: "setup", prompt: "You changed the camera's resolution. What next?",
        options: [
          { text: "Calibrate again", correct: true },
          { text: "Nothing", why: "The old calibration doesn't fit." },
          { text: "Turn the exposure up", why: "It has nothing to do with it." }
        ], explain: "Calibration belongs to one resolution." },
      { id: "f8", lesson: "setup", prompt: "What does a shorter exposure do?",
        options: [
          { text: "Cuts blur, and makes the picture darker", correct: true },
          { text: "Makes the picture brighter", why: "It's the other way around." },
          { text: "Makes the camera see farther and faster", why: "It doesn't, on its own." }
        ], explain: "Good for a moving robot." },
      { id: "f9", lesson: "setup", prompt: "How do you check the distance that the camera gives?",
        options: [
          { text: "Compare it with a tape measure at several distances", correct: true },
          { text: "See whether it looks about right", why: "You need a real number." },
          { text: "Compare it with the number that another team's robot gives", why: "Theirs is set up differently." }
        ], explain: "Check close, middle and far." },
      { id: "f10", lesson: "move", prompt: "Why limit the speed when the camera is steering?",
        options: [
          { text: "A bad reading can't make it jump", correct: true },
          { text: "It saves battery", why: "A little, but that isn't the point." },
          { text: "The rules set a limit on speed", why: "It's your choice." }
        ], explain: "A wrong answer should be slow." },
      { id: "f11", lesson: "move", prompt: "Why have a “close enough” zone?",
        options: [
          { text: "Otherwise the robot keeps twitching", correct: true },
          { text: "The rules ask for it", why: "They don't." },
          { text: "So it can go faster", why: "It doesn't change the speed." }
        ], explain: "Choose a zone that still scores." },
      { id: "f12", lesson: "move", prompt: "What happens if the target is lost halfway?",
        options: [
          { text: "The robot stops or goes to its backup plan", correct: true },
          { text: "It speeds up to find it", why: "That's dangerous." },
          { text: "It guesses the position for the rest of the match", why: "It would be more and more wrong." }
        ], explain: "Decide this before the match." },
      { id: "f13", lesson: "move", prompt: "Who should be able to stop automatic lining up?",
        options: [
          { text: "The driver, at any time", correct: true },
          { text: "Nobody, until it's done", why: "Something may be in the way." },
          { text: "Only the programmer", why: "They aren't driving." }
        ], explain: "Moving the stick should take over." }
    ]
  }
};
