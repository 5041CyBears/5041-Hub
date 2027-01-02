// FRC Swerve Drive. Images rendered from 5041's Onshape file "2025 Robot - Ursula"
// (SDS MK4i module, NEOs). Gear ratios: SDS / AndyMark MK4i pages, matching the CAD.
window.TRAINING_LESSON = {
  certificateTitle: "FRC Swerve Drive",
  goals: [
    "Explain how four wheels let a robot move any way while it turns.",
    "Trace the drive path and the steering path through a real module.",
    "Compare gear ratios for speed and push.",
    "Say why a module needs an absolute encoder.",
    "Check a module before a match, and spot common problems."
  ],

  lessons: [
    {
      id: "idea", title: "How swerve moves", minutes: 6,
      blocks: [
        { type: "text", html: "<p>A normal robot is like a car. It has to turn before it can go somewhere new. A <strong>swerve</strong> robot can go sideways, spin, or do both at once, because every wheel can <strong>steer</strong> and <strong>drive</strong> by itself.</p>" },
        { type: "widget", name: "swerveLab", title: "Drive a swerve robot" },
        { type: "question", id: "idea-1", prompt: "In the above lab, make the robot spin in place. How do the four wheels point?",
          options: [
            { text: "Tangent to a circle, all pointed in the same rotational direction", correct: true },
            { text: "All to the front, with the wheels on the left side going backward", why: "That's how a tank drive spins." },
            { text: "All to the left, with every wheel turning at the same speed", why: "Then the whole robot would slide left." }
          ], explain: "Picture a circle through all four corners. <strong>Tangent</strong> means that each wheel points along the edge of that circle, not at its center." },
        { type: "question", id: "idea-2", prompt: "You drive forward and spin at the same time. Why does each wheel need a different speed?",
          options: [
            { text: "Spinning speeds up some corners and slows down others", correct: true },
            { text: "The motors aren't exactly the same", why: "They aren't, but that's a small effect." },
            { text: "The front wheels always lead", why: "No wheel is “the leader” in a swerve drive." }
          ], explain: "The code adds the two motions together at each corner. That's all the math does." },
        { type: "sort", id: "idea-3", prompt: "Which robots can do it?", bins: ["Only swerve", "Tank drive too"],
          items: [
            { text: "Slide sideways to line up with a goal", bin: 0, why: "Tank wheels can't go sideways." },
            { text: "Drive straight ahead", bin: 1, why: "Easy for both." },
            { text: "Spin in place", bin: 1, why: "Tank drives do it by running one side backward." },
            { text: "Drive across the field while turning to face the goal", bin: 0, why: "Tank can only go where it points." }
          ], explain: "That freedom costs money, weight, four more motors and harder code." }
      ]
    },
    {
      id: "inside", title: "Inside a module", minutes: 8,
      blocks: [
        { type: "views", html: "<p>This is an SDS MK4i module, from the CAD of our 2025 robot, Ursula. There's one in each corner. It has two motors: <strong>red drives the wheel</strong>, and <strong>black steers it</strong>.</p>",
          items: [
            { title: "Whole module", image: "5041/swerve-full.jpg", alt: "CAD of a swerve module with a black motor, a red motor and a wheel below", html: "Everything together. The motors stand upright to save space." },
            { title: "Drive path", image: "5041/swerve-drive.jpg", alt: "Only the driving parts in red, from the motor to a bevel gear on the wheel", html: "Motor, then gears across the top, then a shaft down, then bevel gears turn the wheel." },
            { title: "Steering path", image: "5041/swerve-steer.jpg", alt: "Only the steering parts in black, from the motor to a big pulley that holds the wheel", html: "Motor, then a gear, then a belt, then a big pulley. The wheel's fork is bolted to the pulley." },
            { title: "Pulled apart", image: "5041/swerve-explode.jpg", alt: "The same module pulled apart from top to bottom", html: "Count how many layers you'd have to take off to change the wheel." }
          ] },
        { type: "order", id: "inside-1", prompt: "Follow the drive path, from the motor to the floor.",
          steps: [
            "The motor's 14-tooth gear",
            "A 50-tooth gear",
            "The double gear in the center",
            "The gear on top of the vertical shaft",
            "The small bevel gear at the bottom of the shaft",
            "The big bevel gear on the wheel"
          ],
          hint: "Press Drive path and follow the red parts: across the top, down, then into the wheel.", explain: "The double gear sits right on the steering axis, so the drive keeps working whichever way the wheel points." },
        { type: "question", id: "inside-2", prompt: "Why does the drive path use bevel gears?",
          options: [
            { text: "They turn the motion from a vertical shaft to a wheel that rolls", correct: true },
            { text: "They make the module quieter", why: "They're not known for being quiet." },
            { text: "They let the same motor drive the wheel and steer it", why: "Steering has its own motor." }
          ], explain: "The motors stand upright to save space. Bevel gears turn the motion 90°." },
        { type: "question", id: "inside-3", prompt: "The drive motor on one module runs, but the wheel doesn't turn. The motor's own gear is spinning. What could it be?",
          options: [
            { text: "A loose gear, key or shaft farther along the red path", correct: true },
            { text: "The steering belt has slipped a few teeth on its pulley", why: "That's the black path. The wheel would point wrong, but still roll." },
            { text: "The absolute encoder is unplugged", why: "It measures the steering angle." }
          ], explain: "Follow the path one part at a time. Find the last thing that moves." }
      ]
    },
    {
      id: "ratio", title: "Gear ratios", minutes: 5,
      blocks: [
        { type: "text", html: "<p>The MK4i comes in three ratios. Only two gears change: the double gear and the one on the shaft.</p>" },
        { type: "cards", items: [
          { title: "L1, 8.14:1", html: "25-tooth and 19-tooth gears. Slowest, most push. <strong>Kuruk used this one in 2026.</strong>" },
          { title: "L2, 6.75:1", html: "27-tooth and 17-tooth gears. In the middle." },
          { title: "L3, 6.12:1", html: "28-tooth and 16-tooth gears. Fastest, least push. <strong>Ursula's code was set up for this one in 2025.</strong>" }
        ] },
        { type: "calc", title: "How fast would it go?",
          intro: "This is a NEO with nothing to push. A real robot reaches a bit less.",
          inputs: [
            { id: "r", label: "Drive ratio", min: 5, max: 9, step: 0.01, value: 8.14, unit: ":1" },
            { id: "d", label: "Wheel diameter", min: 3.5, max: 4, step: 0.05, value: 4, unit: "in" }
          ],
          outputs: [
            { label: "Wheel speed", unit: "RPM", calc: (v) => 5676 / v.r },
            { label: "Top speed", unit: "ft/s", digits: 1, calc: (v) => 5676 / v.r * Math.PI * v.d / 12 / 60 }
          ],
          say: (v) => v.d < 3.9 ? "A worn wheel is smaller, so the robot goes slower and drives less far than the code thinks." : Math.abs(v.r - 8.14) < 0.005 ? "This is Kuruk's ratio. Try 6.12, like Ursula, to compare." : "Set it to 8.14, 6.75 and 6.12 to compare the three ratios.",
          note: "Free speed of a NEO: about 5,676 RPM." },
        { type: "question", id: "ratio-1", prompt: "The tread has worn from 4 inches to 3.8. The code still says 4. What happens in autonomous?",
          options: [
            { text: "The robot stops short of where it thinks it is", correct: true },
            { text: "The robot drives too far", why: "Each turn of a smaller wheel covers less floor." },
            { text: "Nothing, because the encoder corrects it", why: "The encoder counts turns, not distance." }
          ], explain: "It's off by 5%. That's 6 inches in 10 feet. Measure the wheels, and update the code." },
        { type: "sort", id: "ratio-2", prompt: "Which way does it push the choice?", bins: ["More push (L1)", "More speed (L3)"],
          items: [
            { text: "A heavy robot that gets into pushing matches", bin: 0, why: "Torque helps you push and speed up." },
            { text: "A light robot that crosses the field all match", bin: 1, why: "It has less weight to move." },
            { text: "The lights dim whenever you start moving", bin: 0, why: "More reduction means less current." }
          ], explain: "Top speed only matters if you have room to reach it." }
      ]
    },
    {
      id: "steer", title: "Which way is each wheel pointing?", minutes: 6,
      blocks: [
        { type: "text", html: "<p>The code has to know each wheel's <strong>angle</strong>. A normal motor encoder starts from zero every time you switch on. So each module has an <strong>absolute encoder</strong> on top. It reads the real angle, even after a restart.</p>" },
        { type: "cards", items: [
          { title: "Offset", html: "Each encoder's “zero” is in a random place. Measure it once with all the wheels straight, and save the number." },
          { title: "Take the short way", html: "A wheel never needs to turn more than 90°. It can turn less and run backward." }
        ] },
        { type: "question", id: "steer-1", prompt: "A wheel points to 0°, and the code wants 170°. What's the smart move?",
          options: [
            { text: "Turn 10° the other way, and run the motor backward", correct: true },
            { text: "Turn 170°", why: "It works, but it wastes time and scrubs the tread." },
            { text: "Turn 190° the other way", why: "That's even farther." }
          ], explain: "170° forward is the same as −10° in reverse. The code calls this <strong>optimizing</strong>." },
        { type: "code", code: "// Kuruk's offsets, in degrees\nkFrontLeftEncoderOffset  =  75;\nkBackLeftEncoderOffset   = -80;\nkFrontRightEncoderOffset = -67;\nkBackRightEncoderOffset  = -70;" },
        { type: "question", id: "steer-2", prompt: "Why are Kuruk's four offsets so different from each other?",
          options: [
            { text: "Each encoder's magnet was put in at a different angle", correct: true },
            { text: "Each wheel is supposed to point a different way", why: "At zero, they all point straight ahead." },
            { text: "The front of the robot is heavier than the back", why: "Weight doesn't change an angle sensor." }
          ], explain: "There's no “right” number. You measure it, once for each module." },
        { type: "question", id: "steer-3", prompt: "You swapped a module before lunch. Now the robot pulls to one side, and that wheel looks crooked. What was forgotten?",
          options: [
            { text: "Setting the new module's offset", correct: true },
            { text: "Tightening the bumpers after lunch", why: "They don't steer." },
            { text: "Changing the drive ratio", why: "It would run at a different speed, but it would point the right way." }
          ], explain: "New module, new encoder position, new offset." },
        { type: "text", html: "<h3>Whose “forward” is it?</h3>" },
        { type: "cards", items: [
          { title: "Robot-relative", html: "“Forward” is the front of the <strong>robot</strong>, like a car or a video game." },
          { title: "Field-relative", html: "“Forward” is always away from the <strong>driver</strong>, whichever way the robot faces. It needs a gyro." }
        ] },
        { type: "question", id: "steer-4", prompt: "In field-relative mode, the robot has turned to face the driver. The driver pushes the stick forward. Which way does it go?",
          options: [
            { text: "Away from the driver", correct: true },
            { text: "Toward the driver", why: "That's robot-relative. Its front is facing the driver." },
            { text: "It spins to face away first", why: "Swerve doesn't need to turn first." }
          ], explain: "The stick matches what the driver sees. If the gyro's zero is wrong, everything is wrong, so give the driver a “reset forward” button." },
        { type: "text", html: "<p>Kuruk could do both in 2026. Our drivers <strong>preferred robot-relative</strong>, so that was the normal mode. Holding the <strong>right bumper</strong> changed it to field-relative.</p>" },
        { type: "question", id: "steer-5", prompt: "Kuruk's code only changed modes when the robot was <strong>standing still</strong>. Why?",
          options: [
            { text: "If you switch while moving, the same stick position suddenly means a different direction", correct: true },
            { text: "The gyro only gives good readings when the robot isn't moving", why: "It works all the time." },
            { text: "Changing modes takes a few seconds, so the robot has to wait", why: "It takes one loop." }
          ], explain: "Imagine driving left at full speed, and “left” changes. That's a crash." },
        { type: "text", html: "<h3>Three things that made Kuruk easier to drive</h3>" },
        { type: "cards", items: [
          { title: "Precision trigger", html: "Squeeze the right trigger to slow down, to 40% when it's all the way in." },
          { title: "Smooth start", html: "It took ¼ second to reach full speed. Ursula was set to a full second, so she was slower to react." },
          { title: "Face buttons", html: "Hold Y, X, A or B, and the robot turns to face a set direction by itself." }
        ] },
        { type: "question", id: "steer-6", prompt: "Next year's drivers ask which one they should use. What's the best answer?",
          options: [
            { text: "Practice with both, and pick the one that you drive better", correct: true },
            { text: "Robot-relative, because last year's drivers liked it", why: "They're different people, with a different robot." },
            { text: "Field-relative, because most other teams use it", why: "It doesn't matter what others use if you drive worse with it." }
          ], explain: "Time a few laps and some scoring runs in each mode. Then choose early, so that you have weeks to practice." }
      ]
    },
    {
      id: "care", title: "Keep it running", minutes: 5,
      blocks: [
        { type: "list", title: "Check every module before a match", items: [
          "Grab the wheel and wiggle it. It shouldn't rock.",
          "Roll it by hand, and listen for grinding.",
          "Turn it by hand. It should move smoothly, with no wire catching.",
          "Look at the tread. Is it worn, torn or loose?",
          "Check the bolts to the frame, and the paint marks on the screws.",
          "Look for chips, string or carpet threads in the gears."
        ] },
        { type: "text", html: "<p>We 3D print <strong>covers</strong> for our modules. They keep chips, game pieces and fingers away from the gears. BEARthoven, our 2024 robot, had red ones.</p>" },
        { type: "image", src: "5041/bearthoven-front.jpg", alt: "Our 2024 robot with red bumpers. A dark red 3D-printed cover sits over the swerve module in the front corner", caption: "BEARthoven, 2024. Look in the front corner, just behind the 5041 on the bumper, for a red cover." },
        { type: "note", warning: true, title: "Fingers", html: "<p>Those gears and belts will pull you in. Turn off the main breaker and take out the battery before you touch a module.</p>" },
        { type: "sort", id: "care-1", prompt: "Red path or black path?", bins: ["Drive (red)", "Steering (black)"],
          items: [
            { text: "The wheel points the right way but doesn't roll", bin: 0, why: "Steering is fine." },
            { text: "The wheel rolls but points the wrong way", bin: 1, why: "Check the belt, the encoder and the offset." },
            { text: "A grinding noise only when the robot is driving straight", bin: 0, why: "Look at the drive gears and bevels." },
            { text: "The wheel shakes back and forth while the robot sits still", bin: 1, why: "The steering control is too strong. See the PID module." }
          ], explain: "Name the path first. You've just ruled out half of the module." },
        { type: "question", id: "care-2", prompt: "In the pit, you find one module with a cracked wheel fork. You have a spare module. What's the fastest safe fix?",
          options: [
            { text: "Swap the whole module, set its offset, and test it", correct: true },
            { text: "Replace only the fork, since it's the only broken part", why: "You'd have to take most of the module apart." },
            { text: "Drive carefully and fix it tonight", why: "It could break in a match, and it isn't safe." }
          ], explain: "That's why teams build a spare. Practice the swap at home, and time it." },
        { type: "links", title: "Learn more", items: [
          { text: "WPILib: swerve drive kinematics", url: "https://docs.wpilib.org/en/stable/docs/software/kinematics-and-odometry/swerve-drive-kinematics.html" },
          { text: "MK4i module page (AndyMark)", url: "https://www.andymark.com/products/mk4i-swerve-modules" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "idea", prompt: "What can each wheel on a swerve robot do?",
        options: [
          { text: "Steer and drive on its own", correct: true },
          { text: "Steer, while one big motor drives all four", why: "Each one has its own drive motor." },
          { text: "Drive, while the front two do all the steering", why: "That's a car." }
        ], explain: "Two motors in each corner, eight in all." },
      { id: "f2", lesson: "idea", prompt: "All four wheels point left at the same speed. What does the robot do?",
        options: [
          { text: "Slides left, still facing the same way", correct: true },
          { text: "Turns left like a car", why: "No wheel is pushing it to turn." },
          { text: "Spins to the left in place", why: "Then the wheels would point around a circle." }
        ], explain: "Same direction, same speed: no turning." },
      { id: "f3", lesson: "inside", prompt: "In a module, what does the belt turn?",
        options: [
          { text: "The big pulley that steers the wheel", correct: true },
          { text: "The wheel itself, so that it rolls", why: "Gears do that." },
          { text: "The absolute encoder's motor", why: "An encoder doesn't have a motor." }
        ], explain: "Belt and pulley are on the steering path." },
      { id: "f4", lesson: "inside", prompt: "What does a pair of bevel gears do here?",
        options: [
          { text: "Turns the motion 90°, from the shaft to the wheel", correct: true },
          { text: "Holds the wheel at the right angle", why: "The steering does that." },
          { text: "Lets the robot change speed while it drives", why: "There's only one ratio." }
        ], explain: "Vertical shaft in, rolling wheel out." },
      { id: "f5", lesson: "inside", prompt: "A motor spins, but the wheel doesn't roll. How do you look for the problem?",
        options: [
          { text: "Follow the drive path, and find the last part that moves", correct: true },
          { text: "Replace the motor, since motors fail most often", why: "It's spinning, so it works." },
          { text: "Change the code, and see whether it helps", why: "The motor is already doing what the code says." }
        ], explain: "The break is right after the last part that moves." },
      { id: "f6", lesson: "ratio", prompt: "Which ratio gives the most push?",
        options: [
          { text: "8.14:1", correct: true },
          { text: "6.12:1", why: "That's the fastest one, with the least push." },
          { text: "6.75:1", why: "It's in the middle." }
        ], explain: "A bigger ratio is slower and stronger." },
      { id: "f7", lesson: "ratio", prompt: "Why should you measure the wheels during the season?",
        options: [
          { text: "They wear down, and then the distances in the code are wrong", correct: true },
          { text: "The rules say you have to, before every match", why: "They don't." },
          { text: "They grow when they get warm", why: "Not enough to matter." }
        ], explain: "Smaller wheel, less distance for each turn." },
      { id: "f8", lesson: "steer", prompt: "Why does each module need an absolute encoder?",
        options: [
          { text: "To know the wheel's angle as soon as the robot is on", correct: true },
          { text: "To count how many matches the module has played", why: "It only reads the angle." },
          { text: "To make the drive motor spin faster", why: "It has no effect on speed." }
        ], explain: "A normal encoder starts at zero wherever the wheel happens to be." },
      { id: "f9", lesson: "steer", prompt: "A wheel has to go from 0° to 135°. What's the shortest way?",
        options: [
          { text: "Turn 45° the other way, and run backward", correct: true },
          { text: "Turn 135°, and run forward", why: "It works, but it's three times as far." },
          { text: "Turn 90°, and run at half speed", why: "It would point the wrong way." }
        ], explain: "It never needs more than 90°." },
      { id: "f10", lesson: "steer", prompt: "What does field-relative driving need that robot-relative doesn't?",
        options: [
          { text: "A gyro", correct: true },
          { text: "A camera on the front", why: "It can help, but you don't need one." },
          { text: "A fifth wheel", why: "Four is fine." }
        ], explain: "The code has to know which way the robot is facing." },
      { id: "f11", lesson: "care", prompt: "The wheel rolls well but points the wrong way after a module swap. What do you check?",
        options: [
          { text: "The offset", correct: true },
          { text: "The tread on the wheel", why: "It wouldn't change the angle." },
          { text: "The drive gears", why: "The wheel rolls well, so they're fine." }
        ], explain: "Every module has its own." },
      { id: "f12", lesson: "care", prompt: "What do you do before you put your fingers near a module?",
        options: [
          { text: "Main breaker off, battery out", correct: true },
          { text: "Ask the driver to let go of the sticks", why: "That's not enough. The robot is still on." },
          { text: "Disable the robot from the laptop", why: "Someone could enable it again." }
        ], explain: "Every time." },
      { id: "f13", lesson: "care", prompt: "Why do we put covers on the modules?",
        options: [
          { text: "To keep chips, game pieces and fingers out of the gears", correct: true },
          { text: "To make the robot slide past other robots more easily", why: "They add a little weight." },
          { text: "To hide the parts from other teams", why: "It's a very common module." }
        ], explain: "They're quick to print, and cheaper than a new set of gears." }
    ]
  }
};
