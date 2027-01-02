// FRC Vision and AprilTags.
// Camera names and Java methods: REVrobotics/SystemCoreTesting LimelightVision.md. Tag facts: docs.wpilib.org.
// The ideas stay the same each season. Check the method names and the camera list after Kickoff.
// The mount and camera drawings (vision/mount-*.jpg, camera-1, camera-3) are our own.
window.TRAINING_LESSON = {
  certificateTitle: "FRC Vision and AprilTags",
  goals: [
    "Decide whether a job needs a camera.",
    "Explain how a camera finds a tag and measures from it.",
    "Choose a legal camera, and a good place to mount it.",
    "Set up a camera so that it works while the robot is moving.",
    "Read an AprilTag in Java, and turn to face it.",
    "Explain how tags tell a robot where it is on the field."
  ],

  lessons: [
    {
      id: "need", title: "What can a camera do?", minutes: 6,
      blocks: [
        { type: "text", html: "<p>A good driver can line up with a goal by eye. But they're standing up to 50 feet away, often with another robot in the way. A camera on the robot is always close, and it never gets nervous.</p>" },
        { type: "image", wide: true, src: "vision/field-tags.jpg", alt: "Part of the 2026 FRC field. Black and white square tags are on the wall, on the tower, on small stands and on all sides of the hub", caption: "The 2026 field. How many AprilTags can you find? There are at least nine in this picture. Photo: <a href=\"https://commons.wikimedia.org/wiki/File:2026_FRC_Field_ONCMP.jpeg\" target=\"_blank\" rel=\"noopener\">Rebeltronic</a>, <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>, cropped." },
        { type: "cards", big: true, items: [
          { title: "AprilTags", image: "vision/field-hub-tags.jpg", alt: "A close view of a field hub with pairs of AprilTags near the top of two sides", html: "Square codes that are fixed to the field, each with its own <strong>number</strong>. The camera knows how big they are, so it can measure from them. <strong>Start here.</strong>" },
          { title: "Game pieces", image: "vision/object-detection.jpg", alt: "A test picture with four orange rings. The software has drawn a red box and a number on each one", html: "Software that learned from hundreds of photos can find game pieces. It's more work, and light can fool it. Save it for when tags work well. Picture: <a href=\"https://docs.photonvision.org/\" target=\"_blank\" rel=\"noopener\">PhotonVision</a>." }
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
      id: "tags", title: "How a camera reads a tag", minutes: 7,
      blocks: [
        { type: "text", html: "<p>To you, a tag is a square with a pattern. To a computer, a picture is just a grid of numbers. Here's how it gets from one to the other, many times a second.</p>" },
        { type: "views", html: "<p>Go through the steps in order.</p>",
          items: [
            { title: "1. Take a picture", image: "vision/read-1.jpg", alt: "A color photo of two boxes on a table. Each box has AprilTags on its sides", html: "<p>A normal photo. There are three tags on the boxes, and a lot of other stuff.</p>" },
            { title: "2. Drop the color", image: "vision/read-2.jpg", alt: "The same photo in black and white", html: "<p>Tags are black and white, so color doesn't help. That's why many robot cameras can't see color at all.</p>" },
            { title: "3. Find the edges", image: "vision/read-3.jpg", alt: "The photo turned into sharp black and white outlines on gray", html: "<p>Keep only the places where dark meets light. <strong>A blurry picture fails here</strong>, because its edges are soft.</p>" },
            { title: "4. Look for four sides", image: "vision/read-4.jpg", alt: "The dark photo with thin white outlines around anything with four sides, including the tags", html: "<p>Outline everything with four sides. It also finds papers, switches and shiny spots. The next step sorts them out.</p>" },
            { title: "5. Read the pattern", image: "vision/read-5.jpg", alt: "The same photo with a grid of small numbers over each tag", html: "<p>Lay a grid over each shape, and read the squares as black or white. If the pattern is on the list, it's a tag, and now we know its <strong>number</strong>. If not, throw it away.</p>" },
            { title: "6. Measure", image: "vision/read-6.jpg", alt: "The color photo again. Each tag has its number and a yellow 3D box that sticks out of it", html: "<p>The camera knows the tag's real size. From how big and how tilted it looks, it works out the <strong>distance and angle</strong>.</p>" }
          ] },
        { type: "text", html: "<p>Pictures: <a href=\"https://docs.wpilib.org/en/stable/docs/software/vision-processing/apriltag/apriltag-intro.html\" target=\"_blank\" rel=\"noopener\">WPILib</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>.</p>" },
        { type: "order", id: "tags-1", prompt: "Put the steps in order.",
          steps: [
            "Take a picture",
            "Find the edges between dark and light",
            "Look for shapes with four sides",
            "Read the black and white squares inside",
            "Work out the distance and angle"
          ],
          hint: "You can't read the pattern until you know where the square is.", explain: "If tags won't show up, work through these steps. Is the picture sharp? Are all four corners in view?" },
        { type: "list", title: "Good to know", items: [
          "The <strong>whole</strong> black square has to be in view. If a robot covers one corner, the tag is gone.",
          "On recent fields, the black part is 6.5 inches wide, and the white border matters too.",
          "The code has a map of the field that says where each number is.",
          "For practice, print tags at full size and glue them to something stiff. A curled tag gives wrong answers."
        ] },
        { type: "question", id: "tags-2", prompt: "You print a practice tag to fit the page, and it comes out 5 inches wide instead of 6.5. What goes wrong?",
          options: [
            { text: "The robot thinks that it's farther away than it is", correct: true },
            { text: "The camera reads a different number", why: "The pattern is the same, so the number is too." },
            { text: "Nothing. The camera measures the tag's size", why: "It can't. It trusts the size that you told it." }
          ], explain: "A small tag nearby looks just like a big tag far away. Measure every tag that you print." },
        { type: "text", html: "<h3>One tag can fool you</h3><p>From far away, or straight in front, a tag tilted a little left looks almost the same as one tilted a little right. The distance is fine, but the robot may get its own <strong>angle</strong> wrong, and the answer can flip back and forth.</p>" },
        { type: "image", src: "vision/ambiguity.png", alt: "The same flat square drawn twice. A green box shows it tilted one way, and a blue box shows it tilted the other way", caption: "Same square, two possible answers. Picture: <a href=\"https://docs.wpilib.org/en/stable/docs/software/vision-processing/apriltag/apriltag-intro.html\" target=\"_blank\" rel=\"noopener\">WPILib</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>." },
        { type: "sort", id: "tags-3", prompt: "Can you trust the distance and angle?", bins: ["Good", "Be careful"],
          items: [
            { text: "Two tags in view, 6 feet away", bin: 0, why: "Two tags can't both be fooled the same way." },
            { text: "One tag, 20 feet away, straight ahead", bin: 1, why: "It's small, and hard to tell how it's tilted." },
            { text: "One tag, 4 feet away, seen from an angle", bin: 0, why: "It's big, and its shape shows the angle clearly." },
            { text: "One tag at the very edge of the picture", bin: 1, why: "Lenses bend the picture most at the edges." }
          ], explain: "Close, sharp, and more than one. That's the best view." }
      ]
    },
    {
      id: "cameras", title: "Choose a camera", minutes: 7,
      blocks: [
        { type: "cards", big: true, items: [
          { title: "Global shutter USB camera", image: "vision/camera-1.jpg", alt: "Drawing of a small green circuit board with a black lens on it", html: "A small board with a lens. It takes the <strong>whole picture at once</strong>, so tags stay square when the robot moves. Usually black and white. The best choice for AprilTags. <em>Examples: Arducam OV9281, ThriftyBot ThriftiestCam.</em>" },
          { title: "USB webcam", image: "vision/camera-2.jpg", alt: "A Microsoft LifeCam HD-3000 webcam on its folding stand", html: "Cheap, in color, and easy to find. It takes the picture <strong>line by line</strong> (a rolling shutter), so tags lean when you drive. Good for learning, and for showing drivers a picture. <em>Examples: Logitech C920, Microsoft LifeCam HD-3000 (shown).</em>" },
          { title: "Smart camera", image: "vision/camera-3.jpg", alt: "Drawing of a black box with a lens in the middle and three small lights on each side", html: "A camera and a computer in one box. It finds the tags itself, and sends the answers over the network. More expensive, but it leaves Systemcore free for other work. <em>Example: Limelight 4.</em>" },
          { title: "Camera plus a small computer", image: "vision/photonvision.jpg", alt: "PhotonVision's web page. It shows a camera view of a field with two tags outlined, and a table with their distances and angles", html: "USB cameras plug into an extra computer on the robot, such as an Orange Pi, which runs free software such as <strong>PhotonVision</strong> (shown). Good for three or four fast cameras. One more thing to power and look after. Picture: <a href=\"https://docs.photonvision.org/\" target=\"_blank\" rel=\"noopener\">PhotonVision</a>." }
        ] },
        { type: "text", html: "<p>The LifeCam photo is from WPILib's docs, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>.</p><h3>What's the simplest way to start?</h3><p>Plug a USB camera straight into <strong>Systemcore</strong>. The vision software is built in, and it can run up to four cameras. There's nothing else to buy.</p>" },
        { type: "note", title: "Is my camera legal?", html: "<p>FRC doesn't have a list of approved cameras. A camera is legal if it follows the same rules as any other part. Look these up in <strong>this year's</strong> manual:</p><ul><li><strong>Price.</strong> There's a limit for any single item.</li><li><strong>Power.</strong> It has to be wired the way the rules allow, with the right breaker.</li><li><strong>No Wi-Fi or Bluetooth of its own.</strong> Turn it off, or choose a camera without it.</li><li><strong>Video to the drivers</strong> has to stay under the field's limit for data.</li></ul><p>FTC is different. It does limit which smart cameras you can use, so don't assume that an FRC camera is fine on an FTC robot.</p>" },
        { type: "sort", id: "cameras-1", prompt: "Which one would you choose?", bins: ["Global shutter camera", "Webcam", "Smart camera"],
          items: [
            { text: "Aim at tags while driving fast, plugged into Systemcore", bin: 0, why: "Fast motion needs a global shutter." },
            { text: "Learn the software this fall, with what's in the drawer", bin: 1, why: "It's free, and it's good enough for learning." },
            { text: "Show the driver a color view of the intake", bin: 1, why: "People like color, and a little lean doesn't matter." },
            { text: "You want the camera to do all the vision work itself", bin: 2, why: "It has its own computer inside." }
          ], explain: "Start with what you have. Buy the better camera when you know that you need it." },
        { type: "question", id: "cameras-2", prompt: "Why is a black and white camera not a problem for AprilTags?",
          options: [
            { text: "The tags are black and white, so there's no color to miss", correct: true },
            { text: "The software adds the color back", why: "It throws color away in the second step." },
            { text: "It is a problem, so you should always choose color", why: "For tags, color only slows things down." }
          ], explain: "For finding an orange game piece, you <em>would</em> want color." },
        { type: "question", id: "cameras-3", prompt: "A camera on sale has its own Wi-Fi for watching on your phone. What do you do?",
          options: [
            { text: "Check the wireless rules, and turn its Wi-Fi off or choose another", correct: true },
            { text: "Use it, since a camera's Wi-Fi is too weak to matter", why: "Robots can't bring extra wireless signals, weak or not." },
            { text: "Use it, and watch the match on your phone", why: "That breaks the rules, and it could cause trouble for the field." }
          ], explain: "Inspectors ask about this." }
      ]
    },
    {
      id: "mount", title: "Where do you put it?", minutes: 8,
      blocks: [
        { type: "text", html: "<p>A great camera in a bad place is a bad camera. Before you choose a spot, ask: <strong>what does it need to see, and when?</strong></p>" },
        { type: "views", html: "<p>Four common places. The colored shape shows what the camera sees.</p>",
          items: [
            { title: "Fixed to the frame", image: "vision/mount-fixed.jpg", alt: "Drawing of a robot with two red cameras on its uprights. Each looks forward and a little up", html: "<p>Two cameras bolted to the frame, tilted up toward the tags. They never move, so the math is simple and always right.</p><p><strong>Use it for:</strong> knowing where you are on the field, and driving up to a goal. <strong>Start with this one.</strong></p><p><strong>Watch for:</strong> an arm or elevator that blocks the view when it moves.</p>" },
            { title: "On a turret", image: "vision/mount-turret.jpg", alt: "Drawing of a robot with a shooter on a round turret. A red camera on the turret looks the same way as the shooter", html: "<p>The camera turns with the shooter, so it always looks where you're aiming, even when the robot is driving somewhere else.</p><p><strong>Use it for:</strong> a shooter that turns to follow the goal. “Turn until the tag is in the middle” just works.</p><p><strong>Watch for:</strong> the cable, which has to bend as it turns. And to find the robot's own position, the code has to know the turret's angle.</p>" },
            { title: "On an arm or elevator", image: "vision/mount-arm.jpg", alt: "Drawing of a robot with a long red arm. A red camera sits on the arm behind the gripper and looks past it", html: "<p>The camera rides on the part that scores, close behind the gripper. It sees exactly what the gripper is about to touch.</p><p><strong>Use it for:</strong> the last few inches, where a fixed camera's view is blocked by the arm.</p><p><strong>Watch for:</strong> shaking, long cables and hits. The camera's position changes all the time, so the code has to update it in every loop.</p>" },
            { title: "For the driver", image: "vision/mount-driver.jpg", alt: "Drawing of a robot with a red camera high on a frame. It looks down at the intake and a ring on the floor", html: "<p>High up, looking down at the intake. No tags and no math. It's only a picture on the dashboard.</p><p><strong>Use it for:</strong> picking up game pieces on the far side of the field, where the driver can't see them.</p><p><strong>Watch for:</strong> too much video. Keep the picture small, and turn the quality down.</p>" }
          ] },
        { type: "sort", id: "mount-1", prompt: "Where would you mount it?", bins: ["Fixed to the frame", "Turret", "Arm or elevator", "For the driver"],
          items: [
            { text: "Keep track of where the robot is for the whole match", bin: 0, why: "A camera that never moves gives the most reliable position." },
            { text: "Keep a shooter on the goal while the robot drives sideways", bin: 1, why: "It turns with the shooter." },
            { text: "Line up a gripper for the last 6 inches, behind a big arm", bin: 2, why: "From the frame, the arm would be in the way." },
            { text: "Help the driver find a piece behind a wall", bin: 3, why: "They only need to see it." }
          ], explain: "Many strong teams use more than one. Get one working first." },
        { type: "text", html: "<h3>Build a real mount</h3>" },
        { type: "cards", big: true, items: [
          { title: "Ours", image: "5041/cad-camera-holder.jpg", alt: "CAD model of a 3D-printed camera holder", html: "A holder that we designed for our 2026 robot and 3D printed." },
          { title: "Team 6328", image: "vision/mount-real.jpg", alt: "CAD of a gray, round-based 3D-printed mount that holds a small board camera at an upward angle", html: "From their 2024 robot. The angle is built into the print, and it bolts down with several screws, so it can't be bumped out of line. Picture: <a href=\"https://www.frcdesign.org/\" target=\"_blank\" rel=\"noopener\">FRCDesign.org</a>, from Team 6328's CAD." }
        ] },
        { type: "list", title: "A good mount", items: [
          "<strong>Can't move.</strong> One degree of droop is about 4 inches of error at 20 feet.",
          "<strong>Protects the lens</strong> from game pieces and other robots.",
          "<strong>Holds the cable too</strong>, so that a tug doesn't pull the plug out.",
          "<strong>Comes off and goes back</strong> in exactly the same place.",
          "<strong>Doesn't face the lights</strong> or a window if you can help it."
        ] },
        { type: "calc", title: "What does a bumped camera cost?",
          intro: "Someone leans on the camera, and it turns a little. How far off will you aim?",
          inputs: [
            { id: "a", label: "The camera turned", min: 0, max: 5, step: 0.5, value: 2, unit: "°" },
            { id: "d", label: "Distance to the goal", min: 2, max: 25, step: 1, value: 15, unit: "ft" }
          ],
          outputs: [{ label: "You miss by", unit: "in", digits: 1, calc: (v) => v.d * 12 * Math.tan(v.a * Math.PI / 180) }],
          say: (v) => v.d * 12 * Math.tan(v.a * Math.PI / 180) < 3 ? "You might still score." : "That's a miss, and the code thinks that everything is fine.",
          note: "So check the aim before each match, and use a mount that can't turn." },
        { type: "text", html: "<h3>Tell the code where it is</h3><p>The camera measures from <strong>itself</strong>, but you want to know about the <strong>robot</strong>. So measure from the center of the robot, at floor level, to the lens: how far forward, how far left, how far up, and how it's tilted.</p>" },
        { type: "code", code: `// 0.30 m forward of center, in the middle, 0.20 m up, not tilted
Limelight camera = new Limelight(
    Limelight.SYSTEMCORE_USB0, new Pose3d(0.30, 0.0, 0.20, new Rotation3d()));

// On an elevator, the height changes, so do this in every loop
camera.setCameraPose_RobotSpaceOverride(
    new Pose3d(0.30, 0.0, 0.20 + elevator.getHeight(), new Rotation3d()), false);` },
        { type: "question", id: "mount-2", prompt: "You move the camera 6 inches to the left to make room for the intake, and change nothing else. What happens?",
          options: [
            { text: "The robot lines up about 6 inches off", correct: true },
            { text: "The camera can't read the tags any more", why: "It still sees them. It just doesn't know that it moved." },
            { text: "Nothing, because the camera measures its own position", why: "It can't. You have to tell it." }
          ], explain: "If the camera moves, measure again and update the code." },
        { type: "question", id: "setup-4", prompt: "Someone asks, “Do we put the camera's USB cable through the intake? It's shorter.” What do you say?",
          options: [
            { text: "“No. Keep it away from moving parts, and support the plug.”", correct: true },
            { text: "“Yes, because short cables are faster.”", why: "A few inches make no difference." },
            { text: "“Yes, if we tape it down.”", why: "Tape comes loose in a match." }
          ], explain: "A loose camera plug is one of the most common vision failures." }
      ]
    },
    {
      id: "setup", title: "Set it up and tune it", minutes: 7,
      blocks: [
        { type: "text", html: "<p>Every vision system has a web page where you can see what the camera sees. On Systemcore, open <code>robot.local</code> and choose <strong>Cameras</strong>.</p>" },
        { type: "image", src: "software/sc-cameras.jpg", alt: "Systemcore's Cameras page with a live black and white picture from an Arducam OV9281 on USB port 0", caption: "An Arducam OV9281 plugged into Systemcore. Click the picture to set it up. Screenshot: <a href=\"https://docs.wpilib.org/\" target=\"_blank\" rel=\"noopener\">WPILib</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>." },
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
        { type: "text", html: "<h3>Exposure: the setting that matters most</h3><p><strong>Exposure</strong> is how long the camera collects light for each picture. A long exposure is bright, but anything that moves gets smeared. A short one is dark, but sharp.</p>" },
        { type: "image", wide: true, src: "vision/motion-blur.jpg", alt: "Diagram of four groups of bottles. On the left, a long exposure captures more light and the bottles are very blurred. On the right, a short exposure captures less light and the bottles are sharp", caption: "For tags on a moving robot, stay toward the right. Picture: <a href=\"https://docs.photonvision.org/\" target=\"_blank\" rel=\"noopener\">PhotonVision</a>." },
        { type: "question", id: "setup-3", prompt: "It sees tags well when we stand still, and loses them when we drive. What do you try first?",
          options: [
            { text: "A lower exposure", correct: true },
            { text: "The highest resolution", why: "It gets slower, and the blur is still there." },
            { text: "A stronger USB cable", why: "The picture is arriving. It's just blurry." }
          ], explain: "A dark, sharp picture beats a bright, blurry one." },
        { type: "text", html: "<h3>Calibration: teaching it about its lens</h3><p>Every lens bends the picture a little. <strong>Calibration</strong> measures that bend, so that distances come out right. You show the camera a printed checkerboard from many angles, and the software does the math.</p><p>Systemcore already knows some popular cameras, such as the Arducam OV9281, the Logitech C920 and the LifeCam HD-3000. Those work right away. Calibrating your own camera is still better.</p>" },
        { type: "question", id: "setup-2", prompt: "The camera's page shows a red calibration banner. What does it mean?",
          options: [
            { text: "It's using a generic calibration, so don't trust its distances yet", correct: true },
            { text: "The camera is broken", why: "You'd see no picture." },
            { text: "The camera is too hot", why: "The banner is about calibration." }
          ], explain: "You can still turn to face a tag. Calibrate it before you use distances." },
        { type: "sort", id: "setup-5", prompt: "What would you try first?", bins: ["Lower the exposure", "Raise the exposure", "Calibrate", "Measure the mount"],
          items: [
            { text: "Tags vanish whenever the robot turns", bin: 0, why: "It's motion blur." },
            { text: "The picture is so dark that you can't see the tag at all", bin: 1, why: "It went too far the other way. Or add light." },
            { text: "It says 10 feet, and the tape measure says 9", bin: 2, why: "The angle is fine, but the distance isn't." },
            { text: "The camera's numbers are right, but the robot stops 4 inches to one side", bin: 3, why: "The code has the wrong camera position." }
          ], explain: "Change one thing, then test again." },
        { type: "note", title: "Do it again at the event", html: "<p>The lights in an arena aren't like the lights in our shop. Teams usually get time on the field before matches start. Take a laptop, and check the exposure and two or three distances.</p>" }
      ]
    },
    {
      id: "read", title: "Read a tag in Java", minutes: 6,
      blocks: [
        { type: "text", html: "<p>For each tag, the camera reports three main things: <strong>which one</strong> it is, <strong>what angle</strong> it's at and <strong>how far</strong> away it is.</p>" },
        { type: "image", wide: true, src: "vision/what-it-reports.svg", alt: "A robot seen from above. Its camera sees a cone in front of it. Tag 7 is 28 degrees to the right of straight ahead and 8 feet away", caption: "Right of center is a plus angle. Left is a minus." },
        { type: "code", code: "// Camera in USB port 0 on Systemcore\nprivate final Limelight camera = new Limelight(Limelight.SYSTEMCORE_USB0);\n\npublic boolean seesTag() {\n  return camera.hasTarget();       // false if nothing is there, or the picture is old\n}\n\npublic double degreesToTag() {\n  return camera.getTXDegrees();    // + means that the tag is to the right\n}" },
        { type: "text", html: "<p>The code says <code>Limelight</code> even for a webcam, because Limelight is the company that wrote the vision software in Systemcore. A Limelight smart camera uses the same methods.</p>" },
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
          ], explain: "Practice a full match with the camera covered. You need to know that you can." }
      ]
    },
    {
      id: "field", title: "Where am I on the field?", minutes: 7,
      blocks: [
        { type: "text", html: "<p>Turning to face a tag is useful. But tags can do something even better: they can tell the robot <strong>exactly where it is</strong>.</p>" },
        { type: "image", wide: true, src: "vision/field-pose.svg", alt: "A field seen from above, with tags on the walls. A robot sees tags 1 and 2. The code already knows where every tag is, so 2 meters from tag 1 becomes: I'm here", caption: "It's like finding yourself on a map from two street signs." },
        { type: "text", html: "<p>A robot's position and the way it's facing are together called its <strong>pose</strong>: X, Y and an angle. Once you know it, the robot can aim at goals that it can't even see, and drive a path from anywhere.</p>" },
        { type: "cards", items: [
          { title: "Wheels", html: "Count the turns. <strong>Always there, and smooth</strong>, but small errors add up, and wheels slip." },
          { title: "Gyro", html: "Which way we're facing. <strong>Fast and steady</strong>, with a little drift." },
          { title: "Tags", html: "The real position. <strong>No drift</strong>, but a bit late, a bit jumpy, and only when a tag is in view." }
        ] },
        { type: "text", html: "<p>None of them is good enough alone. WPILib's <strong>pose estimator</strong> blends them. The wheels and gyro carry it along between pictures, and each tag pulls it back to the truth.</p>" },
        { type: "sort", id: "field-1", prompt: "Which one helps most?", bins: ["Wheels and gyro", "Tags"],
          items: [
            { text: "A robot blocks every tag for 2 seconds", bin: 0, why: "They keep going with nothing in view." },
            { text: "We were hit hard, and the wheels slid sideways", bin: 1, why: "The wheels don't know that. A tag shows where we really are." },
            { text: "It's been 2 minutes, and small errors have added up", bin: 1, why: "One good look at a tag fixes it." },
            { text: "Updating the position 50 times a second", bin: 0, why: "They're quick and smooth." }
          ], explain: "That's why we use all three." },
        { type: "code", code: `// In every loop: say which way we're facing, then use what the camera saw
Limelight.setSharedRobotOrientation(headingDegrees);

for (var estimate : camera.readAcceptedPoseEstimates(
    Limelight.PoseEstimateType.MT2_WPIBLUE)) {
  poseEstimator.addVisionMeasurement(
      estimate.pose, estimate.timestampSeconds, estimate.stdDevs);
}` },
        { type: "cards", items: [
          { title: "readAccepted…", html: "Gives you only the good ones. Tags that are too far away or hard to read are thrown out." },
          { title: "timestampSeconds", html: "When the picture was <strong>taken</strong>. The robot has moved since then, and the estimator allows for it." },
          { title: "stdDevs", html: "How much to trust it. Close, with two tags: a lot. Far, with one: a little." }
        ] },
        { type: "question", id: "field-2", prompt: "With one tag 15 feet away, the robot's position jumps around by a foot. What's the best fix?",
          options: [
            { text: "Trust far-away, single tags less", correct: true },
            { text: "Use only the camera, and ignore the wheels", why: "Then every jump goes straight into the position." },
            { text: "Take the average of the last 5 seconds", why: "The robot has moved a long way in 5 seconds." }
          ], explain: "The wheels are smooth, so let them lead. The tag can pull gently until you get closer." },
        { type: "question", id: "field-3", prompt: "Why do many teams use two or more cameras?",
          options: [
            { text: "So that a tag is nearly always in view", correct: true },
            { text: "Because one camera can read only one tag", why: "One camera can read many at the same time." },
            { text: "Because the rules ask for a spare", why: "They don't." }
          ], explain: "When the robot turns, one camera loses a tag and another one picks it up. Two views also catch each other's mistakes." },
        { type: "order", id: "field-4", prompt: "Build up your vision in steps.",
          steps: [
            "See a tag on the camera's web page",
            "Print the angle to the tag on the dashboard",
            "Turn to face the tag while a button is held",
            "Show the robot's position on a field map, and check it with a tape measure",
            "Use that position in autonomous"
          ],
          hint: "See it, read it, use it for something small, then trust it with more.", explain: "Each step is useful by itself. If you run out of time, you still have something that works." },
        { type: "links", title: "Learn more", items: [
          { text: "WPILib: what are AprilTags?", url: "https://docs.wpilib.org/en/stable/docs/software/vision-processing/apriltag/apriltag-intro.html" },
          { text: "WPILib: choosing a vision setup", url: "https://docs.wpilib.org/en/stable/docs/software/vision-processing/introduction/strategies-for-vision-programming.html" },
          { text: "Limelight docs", url: "https://docs.limelightvision.io/" },
          { text: "PhotonVision docs", url: "https://docs.photonvision.org/" },
          { text: "Vision on Systemcore", url: "https://github.com/REVrobotics/SystemCoreTesting/blob/main/LimelightVision.md" }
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
      { id: "f3", lesson: "need", prompt: "What does a USB webcam need to find tags on a robot with Systemcore?",
        options: [
          { text: "Just Systemcore. The vision software is built in", correct: true },
          { text: "A second computer on the robot", why: "You can add one, but you don't have to." },
          { text: "A phone that runs a camera app", why: "It isn't part of the robot." }
        ], explain: "Plug it in, and open the Cameras tab." },
      { id: "f4", lesson: "cameras", prompt: "Why is a global shutter camera better on a moving robot?",
        options: [
          { text: "It takes the whole picture at once, so tags don't bend", correct: true },
          { text: "It sees in color, so it can find more kinds of tags", why: "Many of them see only black and white." },
          { text: "It can see much farther than any other camera", why: "That depends on the lens and the resolution." }
        ], explain: "Straight tags give better answers." },
      { id: "f14", lesson: "tags", prompt: "How does a camera work out its distance from a tag?",
        options: [
          { text: "It knows the tag's real size, and sees how big it looks", correct: true },
          { text: "It bounces a beam of light off the tag and times it", why: "That's a laser sensor. A camera only takes pictures." },
          { text: "The distance is written in the tag's pattern", why: "The pattern holds only its number." }
        ], explain: "So practice tags have to be printed at the right size." },
      { id: "f15", lesson: "tags", prompt: "A robot is covering one corner of a tag. What does the camera see?",
        options: [
          { text: "No tag at all", correct: true },
          { text: "The same tag, with a smaller number", why: "It can't read part of a pattern." },
          { text: "The same tag, but farther away", why: "It needs all four corners to measure anything." }
        ], explain: "The whole square has to be in view." },
      { id: "f16", lesson: "cameras", prompt: "Where do you find out whether a camera is legal this season?",
        options: [
          { text: "In this year's FRC manual", correct: true },
          { text: "On the camera's box", why: "The maker doesn't decide." },
          { text: "On a list from last season", why: "Rules change, and FRC doesn't have a camera list." }
        ], explain: "Price, power and wireless are the rules to check." },
      { id: "f17", lesson: "mount", prompt: "Which place is best for keeping track of the robot's position?",
        options: [
          { text: "Bolted to the frame", correct: true },
          { text: "On the end of the arm", why: "It's always moving, so the math is harder." },
          { text: "On the intake, near the floor", why: "It would get hit, and see mostly bumpers." }
        ], explain: "If it never moves, its position is always right." },
      { id: "f18", lesson: "mount", prompt: "What's the main reason to put a camera on a turret?",
        options: [
          { text: "It always looks where the shooter is aiming", correct: true },
          { text: "It's the easiest place to run a cable", why: "It's one of the hardest, because it turns." },
          { text: "It can see the whole field at once", why: "It still sees only a cone in front of it." }
        ], explain: "Center the tag, and the shooter is centered too." },
      { id: "f19", lesson: "field", prompt: "What's a robot's <strong>pose</strong>?",
        options: [
          { text: "Where it is, and which way it's facing", correct: true },
          { text: "How high its arm is raised", why: "That's the arm's own position." },
          { text: "The tag that it's looking at", why: "A tag helps you find the pose." }
        ], explain: "X, Y and an angle." },
      { id: "f20", lesson: "field", prompt: "Why blend the camera with the wheels and the gyro?",
        options: [
          { text: "Each one covers for what the others are bad at", correct: true },
          { text: "The camera can't work unless the wheels are turning", why: "It works fine standing still." },
          { text: "Three sensors use less power than one", why: "It isn't about power." }
        ], explain: "Smooth and always there, plus no drift." },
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
