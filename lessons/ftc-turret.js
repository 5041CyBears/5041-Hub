// Turret Targeting: How 37123 Aims (FTC)
// Based on Team 37123's BIOBUZZ code (FTC SDK 12), December 2026: RobotConstants, Turret,
// AimController, ShotTable, FireControl, Shooter. Update it when their numbers change.
window.TRAINING_LESSON = {
  certificateTitle: "FTC Turret Targeting",
  goals: [
    "Explain each job in a robot that aims itself.",
    "Work out ticks per degree, and protect the cable.",
    "Keep a turret on target while the robot turns.",
    "Turn a distance into a flywheel speed.",
    "Decide when the robot is really ready to fire.",
    "Calibrate it in the right order."
  ],

  lessons: [
    {
      id: "parts", title: "Five jobs", minutes: 6,
      blocks: [
        { type: "text", html: "<p>Team 37123's robot aims itself. The driver holds one button, and the robot decides <strong>when</strong> to shoot. This module uses their real code.</p>" },
        { type: "image", src: "5041/ftc-37123-turret.jpg", alt: "Team 37123's turret: a webcam above a flywheel, on a large ring gear driven by a yellow gear", caption: "The webcam and flywheel turn together. The small gear on the right turns the big ring." },
        { type: "image", src: "5041/cad-37123-ball-path.jpg", alt: "Side view of Team 37123's CAD with a red line from the floor, up a ramp, through the turret, in front of the flywheel and out", caption: "The ball's path, from their CAD. The black sweepers push it up the ramp and through the hole in the turret. It passes in <strong>front</strong> of the flywheel and shoots out." },
        { type: "question", id: "parts-1", prompt: "Look at the path. Why does the turret need a big hole in the middle?",
          options: [
            { text: "So a ball can get in, whichever way the turret points", correct: true },
            { text: "So the turret weighs less and turns faster", why: "It helps a little, but a solid turret would still have no way in." },
            { text: "So the drivers can see whether a ball is loaded", why: "They're too far away to see it." }
          ], explain: "The center is the only place that doesn't move when the turret turns." },
        { type: "question", id: "parts-2", prompt: "Many shooters send the ball over the top of the wheel. 37123 sends it up the front. Why?",
          options: [
            { text: "Over the top gives the ball backspin, and they don't want that", correct: true },
            { text: "The flywheel can turn at a lower speed that way", why: "The speed depends on how far they shoot." },
            { text: "It keeps the ball away from the camera", why: "The camera is above, and it looks over the wheel." }
          ], explain: "The wheel drags the side of the ball that it touches. When the wheel is underneath, the ball spins backward. Some robots want backspin. This one doesn't." },
        { type: "cards", items: [
          { title: "Vision", html: "Finds the HIVE CELL and says how far away it is, and in which direction." },
          { title: "AimController", html: "Decides where the turret should point." },
          { title: "Turret", html: "Moves there and stays there." },
          { title: "Shooter", html: "Spins the flywheel at the right speed." },
          { title: "FireControl", html: "Lets balls through only when everything is ready." }
        ] },
        { type: "sort", id: "parts-3", prompt: "Whose job is it?", bins: ["Vision", "AimController", "Turret", "FireControl"],
          items: [
            { text: "“The CELL is 62 inches away.”", bin: 0, why: "It measures." },
            { text: "“Point at 35 degrees.”", bin: 1, why: "It decides." },
            { text: "“I'm at 34.2. A little more power.”", bin: 2, why: "It moves." },
            { text: "“Not yet. The wheel is too slow.”", bin: 3, why: "It holds the balls back." }
          ], explain: "Each file has one job. When something goes wrong, you know which file to open." },
        { type: "question", id: "parts-4", prompt: "The turret points at the right place, but the balls fall short. Where do you look first?",
          options: [
            { text: "The shooter's speed for that distance", correct: true },
            { text: "The turret's motor power", why: "It's already pointing the right way." },
            { text: "The camera's exposure", why: "It found the target." }
          ], explain: "The aim is good, so the problem is after that." }
      ]
    },
    {
      id: "turn", title: "Turn the turret", minutes: 8,
      blocks: [
        { type: "text", html: "<p>The code thinks in degrees. The motor counts in <strong>ticks</strong>. A 36-tooth gear turns a 100-tooth ring gear, so the motor turns 100/36, or about 2.8 times, for one full turn of the turret. The code writes the same ratio as 25/9.</p>" },
        { type: "image", src: "5041/cad-37123-turret-parts.jpg", alt: "The turret pulled apart: shooter head, black ring gear with a red drive gear beside it, a light ring, a green mounting plate and the motor below", caption: "The turret, pulled apart. The motor hangs under the green plate. Its shaft comes up through the small hole and turns the red gear. The yellow arm guides the camera's cable." },
        { type: "question", id: "turn-1", prompt: "Which parts turn with the turret?",
          options: [
            { text: "The black ring gear and everything bolted on top of it", correct: true },
            { text: "The red gear and the motor under it", why: "They stay in place on the robot. The red gear spins, but it doesn't travel around." },
            { text: "Only the flywheel", why: "The camera, flywheel, its motor and the cable arm all turn together." }
          ], explain: "Every wire to something on top has to survive the turn. That's what the yellow arm is for." },
        { type: "calc", title: "Ticks per degree",
          intro: "37123 uses a 312 RPM Yellow Jacket, which gives 537.7 ticks per turn.",
          inputs: [
            { id: "t", label: "Motor ticks per turn", min: 28, max: 1500, step: 0.1, value: 537.7, unit: "" },
            { id: "a", label: "Motor gear", min: 10, max: 60, step: 1, value: 36, unit: "teeth" },
            { id: "b", label: "Turret gear", min: 20, max: 150, step: 1, value: 100, unit: "teeth" }
          ],
          outputs: [
            { label: "Ticks per degree", digits: 2, unit: "", calc: (v) => v.t * v.b / v.a / 360 },
            { label: "One tick is", digits: 2, unit: "°", calc: (v) => 360 * v.a / v.b / v.t }
          ],
          say: (v) => Math.abs(v.t * v.b / v.a / 360 - 4.15) < 0.02 ? "That's 37123's turret: about 4.15." : "More ticks per degree means finer control.",
          note: "Always check it: turn the turret exactly 90°, and see whether the ticks agree." },
        { type: "code", code: "double err = targetDeg - getAngleDeg();\n\nif (Math.abs(err) < 0.3) {\n  power = 0;                                    // close enough\n} else {\n  power = kP * err                              // farther away, push harder\n        - kD * getVelocityDegPerSec()           // moving fast, ease off\n        + Math.signum(err) * kS;                // just enough to beat friction\n}" },
        { type: "sort", id: "turn-2", prompt: "Which number do you change?", bins: ["kP", "kD", "kS"],
          items: [
            { text: "It moves too slowly toward the target", bin: 0, why: "More push for each degree." },
            { text: "It goes past the target and comes back", bin: 1, why: "More braking as it moves fast." },
            { text: "It stops half a degree short and won't move", bin: 2, why: "It needs a bit more to beat friction." }
          ], explain: "Raise kP until it overshoots a little. Then raise kD until it stops doing that. Fix kS last." },
        { type: "text", html: "<h3>Don't break the cable</h3><p>The webcam's cable turns with the turret, so it can't spin forever. 37123's turret stops at <strong>−280°</strong> and <strong>+85°</strong>. Those limits are in the code.</p>" },
        { type: "question", id: "turn-3", prompt: "The target is at +120°, past the limit of +85°. What can the turret do?",
          options: [
            { text: "Go the other way, to −240°, which is the same direction", correct: true },
            { text: "Go to +120° quickly, before the cable notices", why: "It would pull the plug out." },
            { text: "Nothing. It can't aim there", why: "It can, the long way around." }
          ], explain: "120 − 360 = −240. That's inside the limits. The code tries each option and picks one that fits." },
        { type: "question", id: "turn-4", prompt: "Why must the turret face forward when you press INIT?",
          options: [
            { text: "The encoder calls wherever it is “zero”", correct: true },
            { text: "So the camera can see the driver", why: "It has nothing to do with that." },
            { text: "So that the robot fits the size limit", why: "It may help, but it isn't why." }
          ], explain: "Start it 20° off, and every angle and both limits are 20° off. It's on 37123's match checklist." }
      ]
    },
    {
      id: "hold", title: "Stay on target while you drive", minutes: 6,
      blocks: [
        { type: "text", html: "<p>The camera gives a new picture only some of the time, and the robot is moving. So the code doesn't remember the turret's angle. It remembers the target's <strong>direction on the field</strong>.</p><p class=\"lesson-chain\">Field direction = robot heading + turret angle + camera bearing</p><p>Then, in every loop:</p><p class=\"lesson-chain\">Turret angle = field direction − robot heading</p>" },
        { type: "posters", items: [
          { image: "5041/cad-37123-aim-0.jpg", alt: "Robot from above, facing up, with its red turret turned left toward a target", html: "The robot faces 0°. The target is at 35°, so the turret points <strong>35° left</strong>." },
          { image: "5041/cad-37123-aim-40.jpg", alt: "The same robot turned left, with its turret still pointing at the target", html: "The robot turns to 40°. The turret turns back to <strong>5° right</strong>, and still points at the target." }
        ] },
        { type: "calc", title: "Spin the robot",
          intro: "The camera saw the target straight ahead of the turret. Now turn the robot, and see where the turret has to go. Left is positive.",
          inputs: [
            { id: "f", label: "Target's direction on the field", min: -90, max: 90, step: 5, value: 40, unit: "°" },
            { id: "h", label: "Robot heading", min: -90, max: 90, step: 5, value: 0, unit: "°" }
          ],
          outputs: [{ label: "Turret should point to", unit: "°", calc: (v) => v.f - v.h }],
          say: (v) => v.f === v.h ? "The robot faces the target, so the turret points forward." : "The robot turns one way, and the turret turns the other way by the same amount.",
          note: "The gyro (IMU) in the Control Hub gives the heading, many times a second." },
        { type: "question", id: "hold-1", prompt: "The robot is facing 30°, and the target is at 70° on the field. Where should the turret point?",
          options: [
            { text: "40° to the left", correct: true },
            { text: "100° to the left", why: "That's adding them. Subtract the heading." },
            { text: "70° to the left", why: "That would only be right if the robot faced 0°." }
          ], explain: "70 − 30 = 40." },
        { type: "question", id: "hold-2", prompt: "Another robot blocks the camera for half a second. What does the turret do?",
          options: [
            { text: "It stays on target, using the gyro", correct: true },
            { text: "It goes back to the center", why: "It would lose the target." },
            { text: "It freezes at the same turret angle", why: "If the robot turns, it would point the wrong way." }
          ], explain: "The code calls this <code>IMU_HOLD</code>. The gyro fills in between pictures." },
        { type: "sort", id: "hold-3", prompt: "Which sensor tells you?", bins: ["Camera", "Gyro (IMU)", "Encoder"],
          items: [
            { text: "Where the target is", bin: 0, why: "Only the camera can see it." },
            { text: "How much the robot has turned", bin: 1, why: "It measures the robot itself." },
            { text: "Where the turret points, compared with the robot", bin: 2, why: "It counts the turret motor." }
          ], explain: "You need all three. Take one away, and the math has a hole in it." }
      ]
    },
    {
      id: "speed", title: "From distance to speed", minutes: 6,
      blocks: [
        { type: "text", html: "<p>A longer shot needs a faster wheel. But how fast? 37123 doesn't use a formula. They <strong>test</strong>, write down what works, and let the code fill in between.</p>" },
        { type: "calc", title: "Between two tests",
          intro: "Suppose 3600 RPM works at 54 inches, and 3850 RPM works at 66 inches.",
          inputs: [{ id: "r", label: "Distance", min: 54, max: 66, step: 1, value: 60, unit: "in" }],
          outputs: [
            { label: "How far along", unit: "%", calc: (v) => (v.r - 54) / 12 * 100 },
            { label: "Wheel speed", unit: "RPM", calc: (v) => 3600 + (v.r - 54) / 12 * 250 }
          ],
          say: (v) => v.r === 60 ? "Halfway between the distances means halfway between the speeds." : "The code does this for you in every loop.",
          note: "These are practice numbers. Each robot needs its own table." },
        { type: "question", id: "speed-1", prompt: "Your table goes from 30 to 120 inches. The robot is at 150. What should you expect?",
          options: [
            { text: "The shot may miss, because nobody tested it there", correct: true },
            { text: "It will work, since the code can work it out", why: "The code just uses the last number in the table." },
            { text: "The robot will refuse to shoot", why: "It'll shoot, but the screen warns you." }
          ], explain: "The table is only as good as your tests. Add a point, or drive closer." },
        { type: "order", id: "speed-2", prompt: "Record one point in the table.",
          steps: [
            "Park at the distance, and let the camera measure it",
            "Lower the speed until shots fall short",
            "Raise the speed until shots go too far",
            "Use the speed in the middle",
            "Shoot at least five to prove it",
            "Save the point, and move back a foot"
          ],
          hint: "Find both edges first. The middle is safest.", explain: "The middle gives you room for error on both sides." },
        { type: "question", id: "speed-3", prompt: "Every shot at every distance lands a little short today. What's the quickest fix?",
          options: [
            { text: "Raise the whole table a little with the trim button", correct: true },
            { text: "Make a new table before the next match", why: "You don't have the time." },
            { text: "Lower the camera", why: "Now all your distances are wrong too." }
          ], explain: "Dpad up adds 50 RPM. When <em>one</em> distance is off, fix that point. When all of them are, trim." }
      ]
    },
    {
      id: "fire", title: "Ready, wait, fire", minutes: 7,
      blocks: [
        { type: "text", html: "<p>Holding FIRE doesn't shoot right away. The robot waits until it's <strong>READY</strong>:</p>" },
        { type: "list", items: [
          "the wheel is within 75 RPM of its target, and has been for a moment",
          "the camera sees the target, and it's within 2°",
          "the turret has stopped moving"
        ] },
        { type: "question", id: "fire-1", prompt: "The first ball goes in. The wheel slows down by 150 RPM. If the 75 RPM rule still counted, what would happen?",
          options: [
            { text: "It would stop feeding after every single ball", correct: true },
            { text: "Nothing, because the wheel is still spinning", why: "150 is more than 75, so it isn't READY." },
            { text: "The second ball would go farther", why: "A slower wheel shoots shorter." }
          ], explain: "That's why there are <strong>two rules</strong>: a strict one to <em>start</em>, and a looser one (250 RPM) to <em>keep going</em>." },
        { type: "sort", id: "fire-2", prompt: "Start, keep going or stop?", bins: ["Start feeding", "Keep feeding", "Stop and wait"],
          items: [
            { text: "Not feeding yet. 40 RPM off, aimed", bin: 0, why: "It passes the strict rule." },
            { text: "Already feeding. 180 RPM off, aimed", bin: 1, why: "It's outside the strict rule, but inside the loose one." },
            { text: "Already feeding. 400 RPM off", bin: 2, why: "The next ball would fall short." },
            { text: "Not feeding yet. 180 RPM off", bin: 2, why: "It isn't READY yet." }
          ], explain: "Your home heater does the same thing. It's called hysteresis." },
        { type: "order", id: "fire-3", prompt: "Calibrate a turret shooter from the start.",
          steps: [
            "Check the direction of every motor",
            "Measure ticks per degree, and find the cable limits",
            "Tune the turret until it stops on target",
            "Tune the flywheel's speed control",
            "Check the camera's distance with a tape measure",
            "Build the shot table"
          ],
          hint: "You can't trust a shot until you can trust the wheel, the turret and the camera.", explain: "Each step needs the one before it. Skip one, and you'll blame the wrong part." },
        { type: "question", id: "fire-4", prompt: "It's 10 minutes before a match. The turret won't aim by itself. What do you do?",
          options: [
            { text: "Practice the manual controls, and fix it after the match", correct: true },
            { text: "Change numbers in the code until it works", why: "You'd be testing in a match." },
            { text: "Tell your partner that you can't play", why: "You can still drive, collect and shoot." }
          ], explain: "Gunner: right stick to aim, right bumper to fire anyway. Know your backup." },
        { type: "links", title: "Go further", items: [
          { text: "FTC docs: AprilTags", url: "https://ftc-docs.firstinspires.org/en/latest/apriltag/vision_portal/apriltag_intro/apriltag-intro.html" },
          { text: "Cypher: turret CAD from FTC 23511", url: "https://roboftc.github.io/robots/cypher.html" },
          { text: "Explorer: turret CAD from FTC 16010", url: "https://roboftc.github.io/robots/explorer.html" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "parts", prompt: "Why does 37123 split the code into several files?",
        options: [
          { text: "Each one has one job, so problems are easy to find", correct: true },
          { text: "The robot can only run small files", why: "It can run large ones." },
          { text: "So nobody can read all of it", why: "It's meant to be read." }
        ], explain: "Aim is wrong? Open AimController." },
      { id: "f2", lesson: "parts", prompt: "Which part decides when a ball goes into the flywheel?",
        options: [
          { text: "FireControl", correct: true },
          { text: "Vision", why: "It only measures." },
          { text: "Turret", why: "It only turns." }
        ], explain: "It says “not yet” until everything is ready." },
      { id: "f3", lesson: "turn", prompt: "What does “ticks per degree” tell you?",
        options: [
          { text: "How many encoder counts turn the turret one degree", correct: true },
          { text: "How many degrees the turret turns each second", why: "That's speed." },
          { text: "How many teeth the gears have", why: "You use those to work it out." }
        ], explain: "For 37123 it's about 4.15." },
      { id: "f4", lesson: "turn", prompt: "The turret goes past the target and swings back. What do you raise?",
        options: [
          { text: "kD", correct: true },
          { text: "kP", why: "It would swing more." },
          { text: "The top speed", why: "It would arrive even faster." }
        ], explain: "kD eases off when it's moving fast." },
      { id: "f5", lesson: "turn", prompt: "Why does the turret have limits in the code?",
        options: [
          { text: "So the camera's cable doesn't wrap or pull out", correct: true },
          { text: "So the motor lasts longer", why: "It may help, but that isn't why." },
          { text: "So the camera sees only one goal", why: "It can see whatever is in view." }
        ], explain: "A cable can only twist so far." },
      { id: "f6", lesson: "turn", prompt: "Which of these is the same direction as +100°?",
        options: [
          { text: "−260°", correct: true },
          { text: "−100°", why: "That's the other side." },
          { text: "+200°", why: "That's 100 degrees farther." }
        ], explain: "100 − 360 = −260." },
      { id: "f7", lesson: "hold", prompt: "Robot heading is 20°, and the target's field direction is 50°. Where does the turret point?",
        options: [
          { text: "30°", correct: true },
          { text: "70°", why: "Subtract. Don't add." },
          { text: "50°", why: "Only if the heading were 0°." }
        ], explain: "50 − 20." },
      { id: "f8", lesson: "hold", prompt: "What keeps the turret on target between camera pictures?",
        options: [
          { text: "The gyro", correct: true },
          { text: "The flywheel", why: "It only spins." },
          { text: "The driver, using the sticks", why: "It's automatic." }
        ], explain: "It knows how far the robot has turned." },
      { id: "f9", lesson: "speed", prompt: "Where do the numbers in the shot table come from?",
        options: [
          { text: "Testing at each distance", correct: true },
          { text: "The motor's data sheet", why: "It doesn't know your robot." },
          { text: "Another team's robot", why: "Theirs shoots differently." }
        ], explain: "Test, write it down, let the code fill in between." },
      { id: "f10", lesson: "speed", prompt: "All shots are a little short at an event. What do you do first?",
        options: [
          { text: "Raise the trim", correct: true },
          { text: "Rebuild the table", why: "Try the quick fix first." },
          { text: "Turn off the camera", why: "It isn't the problem." }
        ], explain: "One button for all distances." },
      { id: "f11", lesson: "fire", prompt: "Why is the rule to <em>start</em> firing stricter than the rule to <em>keep</em> firing?",
        options: [
          { text: "The wheel always slows down a little with each ball", correct: true },
          { text: "The first ball is heavier", why: "They're all the same." },
          { text: "It saves the battery", why: "It isn't about that." }
        ], explain: "Strict to start, relaxed to continue." },
      { id: "f12", lesson: "fire", prompt: "What must you do before pressing INIT on 37123's robot?",
        options: [
          { text: "Turn the turret to face forward", correct: true },
          { text: "Spin up the flywheel", why: "It can't spin before START." },
          { text: "Point the camera at the other alliance", why: "It makes no difference." }
        ], explain: "That's where its encoder is zeroed." },
      { id: "f13", lesson: "fire", prompt: "Which do you tune last?",
        options: [
          { text: "The shot table", correct: true },
          { text: "The turret", why: "You need it before you can shoot straight." },
          { text: "The flywheel's speed control", why: "The table is useless without it." }
        ], explain: "It depends on everything else." }
    ]
  }
};
