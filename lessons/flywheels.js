// Flywheel Shooters (FRC)
// Back roller and spin facts: frcdesign.org/mechanism-examples/shooter/1678_2022_shooter. Its pictures are credited where they appear.
window.TRAINING_LESSON = {
  certificateTitle: "FRC Flywheel Shooters",
  goals: [
    "Compare hooded shooters, back rollers and two-wheel shooters.",
    "Explain where spin comes from, and how to control it.",
    "Tune compression, wheel speed and angle with tests.",
    "Explain why shots drop, and how to recover faster.",
    "Know when the robot is ready to shoot.",
    "Work safely around fast wheels."
  ],

  lessons: [
    {
      id: "parts", title: "How a flywheel shoots", minutes: 9,
      blocks: [
        { type: "text", html: "<p>A flywheel is a fast, heavy wheel. It grabs the game piece, speeds it up and lets go. Every shot takes some energy out of the wheel, so it slows down for a moment.</p>" },
        { type: "image", src: "5041/kuruk-shooters.jpg", alt: "Two flywheel shooters side by side on our 2026 robot, with curved black hoods", caption: "Kuruk had two shooters side by side. Each had wheels and a curved hood that we printed." },
        { type: "cards", items: [
          { title: "Flywheel", html: "Speeds up the piece. Its surface speed sets how far the shot goes." },
          { title: "Hood", html: "A curved backplate. It squeezes the piece against the wheel, and its end sets the launch angle." },
          { title: "Feeder", html: "Pushes the piece into the wheel the same way each time." }
        ] },
        { type: "text", html: "<h3>Four common layouts</h3><p>They all squeeze a piece against something fast. What's on the <strong>other side</strong> of the piece makes the difference: a still hood, a roller or a second wheel.</p>" },
        { type: "image", wide: true, src: "shooters/configurations.svg", alt: "Four shooter layouts from the side: one wheel with a fixed hood, one wheel with an adjustable hood, a hood with a back roller, and two wheels with the piece between them" },
        { type: "views", html: "<h3>See them on real robots</h3><p>Pick a layout.</p>",
          items: [
            { title: "One wheel, fixed hood", image: "5041/cad-hood.jpg", alt: "CAD of Kuruk's curved black hood", html: "<p>Kuruk's hood. The ball rolls up this curve with the wheel pushing on its other side.</p><p><strong>Good:</strong> few parts, and easy to build. <strong>Watch for:</strong> one angle only, so distance comes from speed alone.</p>" },
            { title: "Adjustable hood", image: "frcdesign/1678-2022-shooter.jpg", alt: "CAD of Team 1678's 2022 shooter with a wide flywheel below and a tall hood that pivots on a curved gear rack", html: "<p>Team 1678, 2022. A small gear drives a curved rack on the hood, so the robot changes its angle for each distance.</p><p><strong>Good:</strong> scores from near and far. <strong>Watch for:</strong> one more thing to home, control and keep tight.</p><p>Picture: <a href=\"https://www.frcdesign.org/mechanism-examples/shooter/1678_2022_shooter/\" target=\"_blank\" rel=\"noopener\">FRCDesign.org</a>, from Team 1678's CAD.</p>" },
            { title: "Hood with back rollers", image: "frcdesign/1678-back-rollers.jpg", alt: "Close view of three blue rollers at the top of Team 1678's hood, driven by belts", html: "<p>The same shooter, closer. The blue rollers at the end of the hood spin the <strong>opposite</strong> way to the flywheel, and take away some of the backspin.</p><p>In 2022, balls with a lot of backspin bounced out of the goal. Less spin kept them in.</p><p>Picture: <a href=\"https://www.frcdesign.org/mechanism-examples/shooter/1678_2022_shooter/\" target=\"_blank\" rel=\"noopener\">FRCDesign.org</a>, from Team 1678's CAD.</p>" },
            { title: "Two sets of wheels", image: "frcdesign/6328-2024-shooter.jpg", alt: "CAD of Team 6328's 2024 shooter with four blue wheel sets, two on the left and two on the right", html: "<p>Team 6328, 2024. The ring goes between the top and bottom wheels. The left and right halves have <strong>separate motors</strong>. Run one side faster, and the ring spins flat like a frisbee.</p><p><strong>Good:</strong> you choose the spin. <strong>Watch for:</strong> more motors, and both sides have to be at speed.</p><p>Picture: <a href=\"https://www.frcdesign.org/mechanism-examples/shooter/\" target=\"_blank\" rel=\"noopener\">FRCDesign.org</a>, from Team 6328's CAD.</p>" },
            { title: "FTC: wheel behind the ball", image: "5041/ftc-37123-turret.jpg", alt: "FTC Team 37123's turret with a camera above a single flywheel on a large ring gear", html: "<p>37123 is one of our <strong>FTC</strong> robots. It's smaller, but the ideas are the same: one flywheel, a steady feed and a measured speed.</p><p>The ball comes up through the turret and passes in <strong>front</strong> of the wheel, not over the top. That way it doesn't get backspin.</p>" }
          ] },
        { type: "calc", title: "Two wheels: choose your spin",
          intro: "A ball 6 inches across goes between a bottom wheel and a top wheel. Set how fast each wheel's surface moves.",
          inputs: [
            { id: "b", label: "Bottom wheel", min: 0, max: 80, step: 5, value: 60, unit: "ft/s" },
            { id: "t", label: "Top wheel", min: 0, max: 80, step: 5, value: 40, unit: "ft/s" }
          ],
          outputs: [
            { label: "Exit speed", unit: "ft/s", digits: 1, calc: (v) => (v.b + v.t) / 2 },
            { label: "Spin", unit: "RPM", calc: (v) => Math.abs(v.b - v.t) / 2 * 60 / (Math.PI * 0.5) },
            { label: "Kind of spin", calc: (v) => v.b > v.t ? "Backspin" : v.b < v.t ? "Topspin" : "None" }
          ],
          say: (v) => !v.t && v.b ? "The top is standing still. That's the same as a hood: half the speed, and the most backspin." : v.b === v.t ? "Equal speeds: no spin." : v.b > v.t ? "Backspin helps a ball float and carry." : "Topspin makes a ball drop sooner.",
          note: "This assumes that the ball doesn't slip. Real shots are slower, with less spin." },
        { type: "sort", id: "parts-1", prompt: "One wheel or two?", bins: ["One wheel", "Two wheels"],
          items: [
            { text: "Adds backspin that steadies the shot", bin: 0, why: "The piece rolls along the hood." },
            { text: "Can change the spin by running one wheel faster", bin: 1, why: "You set each side's speed." },
            { text: "Fewer moving parts to keep in tune", bin: 0, why: "There's only one wheel to control." },
            { text: "Grips the piece evenly from both sides", bin: 1, why: "Neither side drags along a hood." }
          ], explain: "Neither one is best for every game. The game piece decides." },
        { type: "question", id: "parts-3", prompt: "Your hooded shooter hits the goal, but the ball spins hard and bounces back out. What could you add to the hood?",
          options: [
            { text: "A back roller that turns the opposite way to the flywheel", correct: true },
            { text: "A back roller that turns the same way as the flywheel", why: "Its surface would drag the ball backward and add even more backspin." },
            { text: "A rougher hood surface that grips the ball better", why: "The hood still doesn't move, so the ball still rolls and spins." }
          ], explain: "The roller moves its side of the ball forward, so both sides leave at closer to the same speed." },
        { type: "question", id: "parts-4", prompt: "You want a shot with <strong>no</strong> spin from a shooter with a top and a bottom wheel. What do you set?",
          options: [
            { text: "The same surface speed on both", correct: true },
            { text: "The bottom wheel faster than the top", why: "That adds backspin." },
            { text: "The top wheel stopped", why: "That acts like a hood, which gives the most backspin." }
          ], explain: "Spin comes from the <strong>difference</strong> between the two sides." },
        { type: "question", id: "parts-2", prompt: "One flywheel's surface moves at 60 ft/s, and the piece rolls along a fixed hood. About how fast does the piece leave?",
          options: [
            { text: "About half as fast, or 30 ft/s", correct: true },
            { text: "The full 60 ft/s", why: "One side touches a hood that isn't moving." },
            { text: "Twice as fast, or 120 ft/s", why: "It can't go faster than the wheel pushing it." }
          ], explain: "One side moves at 60 and the other at 0, so the middle moves at 30. With two wheels at 60, it leaves close to 60." }
      ]
    },
    {
      id: "tune", title: "Compression, speed and angle", minutes: 7,
      blocks: [
        { type: "cards", items: [
          { title: "Compression", html: "How much the piece is squeezed. Too little, and it slips. Too much, and it jams or tears." },
          { title: "Speed", html: "How fast the wheel's surface moves." },
          { title: "Angle", html: "How high the shot goes. Steeper is safer from close. Flatter reaches farther." }
        ] },
        { type: "calc", title: "Wheel surface speed",
          intro: "The surface speed of the wheel sets how fast the piece can leave.",
          inputs: [
            { id: "d", label: "Wheel diameter", min: 2, max: 6, step: 0.5, value: 4, unit: "in" },
            { id: "r", label: "Wheel speed", min: 500, max: 6000, step: 100, value: 3000, unit: "RPM" }
          ],
          outputs: [
            { label: "Surface speed", unit: "ft/s", digits: 1, calc: (v) => Math.PI * v.d * v.r / 720 },
            { label: "Best exit speed, one wheel", unit: "ft/s", digits: 1, calc: (v) => Math.PI * v.d * v.r / 1440 }
          ],
          say: () => "Real shots are slower, because the piece slips a little.",
          note: "Check the wheel's top safe speed with the company that makes it. Some wheels grow or come apart when they spin too fast." },
        { type: "image", src: "5041/shooter-prototype.jpg", alt: "A shooter layout on paper with a wheel, rollers and a curved hood", caption: "Before we cut anything, we laid out Kuruk's shooter on paper with real wheels." },
        { type: "question", id: "tune-1", prompt: "Why lay it out on paper with real wheels first?",
          options: [
            { text: "You can move a wheel in seconds and check the compression", correct: true },
            { text: "It's what the judges want to see", why: "They like it, but that isn't why." },
            { text: "You don't need CAD after that", why: "You still do. Now you know what to draw." }
          ], explain: "Paper is the cheapest prototype there is." },
        { type: "order", id: "tune-2", prompt: "Tune a new shooter.",
          steps: [
            "Add a guard and safety glasses for everyone",
            "Feed the pieces the same way every time",
            "Try a few compressions at one speed",
            "Pick the most consistent one",
            "Then change the speed and angle for each distance",
            "Write down what worked"
          ],
          hint: "Make it safe, then make it consistent, then make it accurate.", explain: "Change one thing at a time. Shoot at least ten each time." },
        { type: "question", id: "tune-3", prompt: "Your shots land in a tight group, but 2 feet short. What do you change?",
          options: [
            { text: "A little more speed or angle", correct: true },
            { text: "The compression", why: "The group is tight, so the grip is already good." },
            { text: "The feeder", why: "It's feeding the same way each time." }
          ], explain: "Tight but off target is easy to fix. Spread out is the hard problem." },
        { type: "question", id: "tune-4", prompt: "Your shots land everywhere. What do you look at first?",
          options: [
            { text: "Whether each piece goes in the same way, at the same wheel speed", correct: true },
            { text: "The aim", why: "You can't aim something that isn't consistent." },
            { text: "The launch angle", why: "It didn't change from one shot to the next." }
          ], explain: "Same feed, same speed, same grip. Then aim." }
      ]
    },
    {
      id: "recover", title: "Recovery and “ready”", minutes: 6,
      blocks: [
        { type: "text", html: "<p>After each shot, the wheel slows down. <strong>Recovery</strong> is getting back to speed. If the next piece goes in too soon, it falls short.</p>" },
        { type: "cards", items: [
          { title: "More inertia", html: "A heavier wheel slows down less. But it takes longer to spin up." },
          { title: "More power", html: "Brings the speed back sooner. Uses more current." },
          { title: "Better control", html: "<strong>Feedforward</strong> gives about the right voltage. <strong>Feedback</strong> fixes the rest." }
        ] },
        { type: "question", id: "recover-1", prompt: "You fire three fast. The first goes in, and the other two fall short. What's the best fix in code?",
          options: [
            { text: "Wait until the wheel is back at speed before you feed", correct: true },
            { text: "Set a much higher speed for all three", why: "The first one would go long." },
            { text: "Feed them faster, before the wheel slows down", why: "The wheel slows on each shot, so it gets worse." }
          ], explain: "Let the sensor decide, not a timer." },
        { type: "text", html: "<h3>What Kuruk did</h3><p>Kuruk's four shooter motors all ran at one setting: <code>set(0.4)</code>. That means <strong>40% of whatever the battery has</strong>. Nothing measured the wheel.</p>" },
        { type: "calc", title: "40% of what?",
          intro: "A NEO turns about 473 RPM for each volt when nothing is slowing it down.",
          inputs: [
            { id: "p", label: "Setting", min: 10, max: 100, step: 5, value: 40, unit: "%" },
            { id: "b", label: "Battery", min: 9, max: 13, step: 0.1, value: 12.6, unit: "V" }
          ],
          outputs: [
            { label: "Volts to the motor", unit: "V", digits: 1, calc: (v) => v.p / 100 * v.b },
            { label: "Motor speed", unit: "RPM", calc: (v) => v.p / 100 * v.b * 473 }
          ],
          say: (v) => v.b < 11.5 ? "A tired battery gives a slower wheel and a shorter shot. The code didn't change." : "Now slide the battery down to 10.5, like at the end of a hard match.",
          note: "This is the motor, not the wheel. Kuruk's gears spun the shooter up to 4 times faster. A real one is a little slower, because of friction and the balls." },
        { type: "question", id: "recover-2", prompt: "In match 1, a robot like Kuruk scores from its favorite spot. By match 9, with an older battery, the same shot falls short. What's the best fix?",
          options: [
            { text: "Measure the wheel's speed, and let the controller hold a target RPM", correct: true },
            { text: "Change 0.4 to 0.45", why: "Then it shoots long with a fresh battery." },
            { text: "Always use a brand-new battery", why: "We can't, and it drops during a match anyway." }
          ], explain: "Ask for a <strong>speed</strong>, not a percentage. NEOs have an encoder inside, and the SPARK MAX can do the rest." },
        { type: "question", id: "recover-3", prompt: "Which “ready to shoot” check is best?",
          options: [
            { text: "Wheel at speed, aimed, and both steady for a moment", correct: true },
            { text: "The wheel has been on for 2 seconds", why: "A low battery may need longer." },
            { text: "The driver thinks that it sounds right", why: "It's hard to hear in a loud arena." }
          ], explain: "“At speed” should be a range, such as within 50 RPM. It'll never be perfect." },
        { type: "code", code: "// The idea, in plain code\nboolean atSpeed = Math.abs(targetRpm - measuredRpm) < 50;\nboolean ready   = atSpeed && aimed;\n\nif (ready) {\n  feeder.run();\n}" },
        { type: "sort", id: "recover-4", prompt: "What does it help most?", bins: ["Recovery", "Accuracy at a distance"],
          items: [
            { text: "Adding weight to the wheel", bin: 0, why: "It slows down less on each shot." },
            { text: "An adjustable hood", bin: 1, why: "You can change the arc." },
            { text: "A table of speeds for each distance", bin: 1, why: "The robot picks the right shot." },
            { text: "Good feedforward and feedback", bin: 0, why: "The speed comes back quickly." }
          ], explain: "Fix recovery first. A table of speeds only works if the wheel reaches them." }
      ]
    },
    {
      id: "safe", title: "Safety and service", minutes: 4,
      blocks: [
        { type: "note", warning: true, title: "A flywheel keeps spinning after you turn it off", html: "<p>Wait until it has stopped completely. Then unplug the battery before you reach in.</p>" },
        { type: "list", title: "Before you test", items: [
          "Everyone nearby wears safety glasses.",
          "Nobody stands in front of the shooter, or in line with the edge of the wheel.",
          "There's a guard around fast wheels.",
          "One person is ready to disable, and says “shooting!” out loud.",
          "You start slow, and listen for wobble."
        ] },
        { type: "question", id: "safe-1", prompt: "At 4,000 RPM the shooter begins to shake, and it didn't yesterday. What do you do?",
          options: [
            { text: "Stop, and check the wheel, screws and bearings", correct: true },
            { text: "Go faster to get past the shaking", why: "If something is coming loose, more speed makes it worse." },
            { text: "Finish the test, then write it down", why: "A loose wheel can come apart at speed." }
          ], explain: "New noise or shaking means stop." },
        { type: "question", id: "safe-2", prompt: "A piece is stuck against the wheel. The robot is disabled, but the wheel is still turning. What next?",
          options: [
            { text: "Wait until it stops, unplug the battery, then clear it", correct: true },
            { text: "Slow the wheel with a gloved hand", why: "It can pull your glove in." },
            { text: "Run the feeder backward to push it out", why: "Good idea on the field, but not while hands are close." }
          ], explain: "Disabled isn't the same as stopped." },
        { type: "links", title: "Go deeper", items: [
          { text: "WPILib: tuning a flywheel", url: "https://docs.wpilib.org/en/stable/docs/software/advanced-controls/introduction/tuning-flywheel.html" },
          { text: "FRCDesign.org: shooter examples", url: "https://www.frcdesign.org/mechanism-examples/shooter/" },
          { text: "ReCalc flywheel calculator", url: "https://www.reca.lc/" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "parts", prompt: "What does the hood do?",
        options: [
          { text: "Guides the piece and sets the angle", correct: true },
          { text: "Adds extra power to each shot", why: "It doesn't move. It adds friction, if anything." },
          { text: "Cools the motor", why: "That isn't its job." }
        ], explain: "It's the other half of a one-wheel shooter." },
      { id: "f2", lesson: "parts", prompt: "What's an advantage of two flywheels?",
        options: [
          { text: "You can set each side's speed", correct: true },
          { text: "They use only one motor's worth of power", why: "They usually need more." },
          { text: "They never need tuning", why: "They need it on both sides." }
        ], explain: "Different speeds put spin on the piece. Equal speeds don't." },
      { id: "f3", lesson: "parts", prompt: "Why does a flywheel slow down when it shoots?",
        options: [
          { text: "It gives some of its energy to the piece", correct: true },
          { text: "The battery cuts off for a moment to rest", why: "The voltage may dip, but that isn't the main cause." },
          { text: "The code tells it to", why: "The code is trying to keep the speed up." }
        ], explain: "The energy has to come from somewhere." },
      { id: "f14", lesson: "parts", prompt: "What do back rollers on a hood do?",
        options: [
          { text: "Reduce the backspin on the piece", correct: true },
          { text: "Slow the flywheel down after each shot", why: "They don't touch the flywheel." },
          { text: "Change the launch angle while it's moving", why: "An adjustable hood does that." }
        ], explain: "They spin opposite to the flywheel, so both sides of the piece move forward." },
      { id: "f4", lesson: "tune", prompt: "What happens with too little compression?",
        options: [
          { text: "The piece slips, and shots vary", correct: true },
          { text: "The piece tears", why: "That's too much compression." },
          { text: "The wheel spins too slowly to shoot", why: "It'll spin freely. It just can't grip." }
        ], explain: "It has to grip without crushing." },
      { id: "f5", lesson: "tune", prompt: "Your group is tight but lands to the left every time. What do you adjust?",
        options: [
          { text: "The aim", correct: true },
          { text: "The compression", why: "It's consistent already." },
          { text: "The wheel's weight", why: "That's about recovery." }
        ], explain: "Consistent errors are easy to correct." },
      { id: "f6", lesson: "tune", prompt: "How many shots should you take before you judge a setting?",
        options: [
          { text: "At least ten", correct: true },
          { text: "One good one", why: "It could be luck." },
          { text: "As many as it takes to get one in", why: "That tells you how lucky you are." }
        ], explain: "Look at the whole group." },
      { id: "f7", lesson: "recover", prompt: "What does a heavier flywheel do?",
        options: [
          { text: "Slows down less per shot, but spins up slower", correct: true },
          { text: "Spins up faster and slows down less", why: "More weight takes longer to spin up." },
          { text: "Shoots pieces twice as fast", why: "The speed depends on RPM, not on weight." }
        ], explain: "It stores more energy." },
      { id: "f8", lesson: "recover", prompt: "When should the feeder run?",
        options: [
          { text: "When the wheel is at speed and the robot is aimed", correct: true },
          { text: "As soon as the driver presses shoot", why: "The wheel may not be ready." },
          { text: "Exactly one second after the wheel starts to spin", why: "The time changes with the battery." }
        ], explain: "Use a sensor." },
      { id: "f9", lesson: "recover", prompt: "What does feedforward do for a flywheel?",
        options: [
          { text: "Gives the voltage that should hold the speed", correct: true },
          { text: "Pushes the piece into the wheel", why: "That's the feeder." },
          { text: "Measures the speed and fixes small errors", why: "That's feedback." }
        ], explain: "Feedforward does most of the work. Feedback cleans up." },
      { id: "f10", lesson: "recover", prompt: "Why use a range for “at speed”?",
        options: [
          { text: "The speed always moves around a little", correct: true },
          { text: "The motor can't be measured", why: "It can." },
          { text: "It makes the shot go farther each time", why: "It doesn't." }
        ], explain: "Too narrow, and it never says ready. Too wide, and shots miss." },
      { id: "f11", lesson: "safe", prompt: "You've disabled the robot. Can you reach into the shooter?",
        options: [
          { text: "Not until it has stopped and the battery is unplugged", correct: true },
          { text: "Yes, because a disabled robot can't move anything", why: "The wheel can spin for many seconds." },
          { text: "Yes, with gloves", why: "Gloves can get caught." }
        ], explain: "Stopped and unplugged." },
      { id: "f12", lesson: "safe", prompt: "Where is it safe to stand during a test?",
        options: [
          { text: "Behind or beside it, away from the line of the wheel's edge", correct: true },
          { text: "In front, but far away", why: "It may shoot farther than you think." },
          { text: "Right next to the wheel, so that you can hear any problems", why: "A loose part could hit you." }
        ], explain: "Things fly off along the edge of the wheel." },
      { id: "f13", lesson: "safe", prompt: "Which test speed comes first?",
        options: [
          { text: "A slow one", correct: true },
          { text: "Full speed, to find problems early", why: "You'd find them the dangerous way." },
          { text: "Whatever the last game used", why: "The shooter is different." }
        ], explain: "Work up in steps." }
    ]
  }
};
