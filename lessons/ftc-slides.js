// FTC Linear Slides, built around one real kit for teams that have never made a slide.
// Example: goBILDA 2 Stage Viper-Slide Kit, belt-driven, 336mm slides (SKU 3210-0003-0002).
// Sources, checked January 1, 2027:
//   Sizes, travel, 120 mm per turn, 435 RPM as the fastest motor, prices: gobilda.com product page and schematic
//   Build order: goBILDA assembly instructions. 24 mm off the floor on a chassis: goBILDA Product Insight #1
//   Motor strength and encoder counts: goBILDA 5203 Series specs
//   R102, R105, R503: 2026-27 FTC Competition Manual, Team Update 16
//   Rigging: Game Manual 0, linear motion guide
// Pictures are our own simplified 3D drawings. goBILDA doesn't allow its pictures to be copied.
window.TRAINING_LESSON = {
  certificateTitle: "FTC Linear Slides & Elevators",
  goals: [
    "Name the parts of a linear slide, and follow its belt.",
    "Check that a slide fits the size rules, closed and open.",
    "Build a goBILDA slide kit in an order that saves rework.",
    "Choose a motor, and write code that stops in time.",
    "Test it safely, and find out why it sticks."
  ],

  lessons: [
    {
      id: "parts", title: "How a slide works", minutes: 6,
      blocks: [
        { type: "text", html: "<p>A <strong>linear slide</strong> works like a kitchen drawer. Short pieces slide out of each other, so a robot that starts small can reach far.</p><p>Our example is a kit from goBILDA, the <strong>2 Stage Viper-Slide Kit</strong>. It bolts onto the channel we already use, and it's a good first slide.</p>" },
        { type: "views", html: "<p>Each piece that moves is a <strong>stage</strong>. The gray base never moves. Here the <strong>middle stage is black</strong>, and the <strong>top stage is red</strong>.</p>",
          items: [
            { title: "Closed", image: "ftc-slides/closed.jpg", alt: "Drawing of a closed slide. A red stage sits in a black one on a gray base, with a motor and a belt pulley at the bottom", html: "All the way down, it's about 15 inches long. That fits inside the 18-inch starting size." },
            { title: "Open", image: "ftc-slides/open.jpg", alt: "The same slide open. The black stage has gone up out of the base, and the red stage has gone up out of the black one", html: "All the way up, it's about 34 inches long. Each stage adds a little under 10 inches." },
            { title: "Belt path", image: "ftc-slides/belt.jpg", alt: "The slide drawn see-through, with its belt in red. The belt goes from the motor pulley up and down between the stages", html: "One long belt zigzags between the stages. It's fixed to the bottom of the top stage. When the motor pulls it in, the zigzag gets shorter, and the stages have to go up." },
            { title: "Motor end", image: "ftc-slides/motor.jpg", alt: "Close-up of the bottom. A yellow motor goes through a gray block and turns a black pulley that drives the belt", html: "The motor turns a 60-tooth pulley. One turn moves the belt 120 mm, a bit less than 5 inches. Small wheels called <strong>idlers</strong> guide the belt." }
          ] },
        { type: "widget", name: "slideLab", title: "Run the belt" },
        { type: "question", id: "vs-parts-1", prompt: "With one long belt, the motor pulls in 10 inches of belt. How far does the claw go up?",
          options: [
            { text: "About 10 inches", correct: true },
            { text: "About 20 inches", why: "That's cascade rigging. Try both in the lab." },
            { text: "About 5 inches", why: "The belt doesn't lose any distance." }
          ], explain: "It's one to one, and that makes the code easy." },
        { type: "question", id: "vs-parts-2", prompt: "Each slide is 336 mm long, but it only opens 244 mm. Why not use all of it?",
          options: [
            { text: "The part still inside keeps it straight and strong", correct: true },
            { text: "The belt isn't long enough to pull it any farther", why: "The belt is cut to fit the slide, not the other way around." },
            { text: "The motor would run out of turns", why: "A motor can turn as long as you like." }
          ], explain: "About 3½ inches stay inside. That's the <strong>overlap</strong>. With too little, the slide bends and jams." },
        { type: "sort", id: "vs-parts-3", prompt: "Do you need a slide for it?", bins: ["Use a slide", "Use something simpler"],
          items: [
            { text: "Reach straight up, higher than the robot starts", bin: 0, why: "This is what slides are for." },
            { text: "Swing a claw from the floor to the back of the robot", bin: 1, why: "An arm does that with one motor or servo." },
            { text: "Reach out over a wall and pull back in a straight line", bin: 0, why: "Slides work sideways too." },
            { text: "Open and close a small gate", bin: 1, why: "One servo is enough." }
          ], explain: "A slide costs money, weight, and one of your 8 motors. Check that the game needs it first." }
      ]
    },
    {
      id: "rules", title: "Does it fit the rules?", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Check this <strong>before</strong> you buy anything. In the 2026–27 season:</p><ul><li><strong>At the start (R102):</strong> the whole robot fits in an 18-inch cube.</li><li><strong>During the match (R105):</strong> it stays inside 18 by 24 inches, and no more than <strong>29 inches</strong> tall, measured from the floor.</li></ul>" },
        { type: "note", warning: true, title: "Code doesn't count as a limit", html: "<p>R105 says something <strong>physical</strong> has to stop the robot from getting too big. At inspection, you show how far it can really go. If it can reach 35 inches, it fails, even if your code stops it at 28.</p>" },
        { type: "calc", title: "Will our slide fit?",
          intro: "This is the kit standing straight up. It starts with goBILDA's own chassis example.",
          inputs: [
            { id: "b", label: "Bottom of the slide above the floor", min: 0, max: 5, step: 0.1, value: 0.9, unit: "in" },
            { id: "t", label: "How far the hard stop lets it open", min: 2, max: 19.3, step: 0.1, value: 19.3, unit: "in" },
            { id: "c", label: "How far the claw sticks up above it", min: 0, max: 5, step: 0.1, value: 0, unit: "in" }
          ],
          outputs: [
            { label: "Height at the start", unit: "in", digits: 1, calc: (v) => v.b + 15.3 + v.c },
            { label: "Height when it's open", unit: "in", digits: 1, calc: (v) => v.b + 15.3 + v.t + v.c }
          ],
          say: (v) => v.b + 15.3 + v.c > 18 ? "Too tall to start. The limit is 18 inches." : v.b + 15.3 + v.t + v.c > 29 ? "It starts fine, but it opens too far. Lower the hard stop until it's under 29 inches." : v.b + 15.3 + v.t + v.c > 28.5 ? "It fits, but barely. Leave yourself some room." : "It fits at the start and when it's open.",
          note: "Check R102 and R105 every season. These numbers change." },
        { type: "question", id: "vs-rules-1", prompt: "The kit opens 19.3 inches, and this season that's too tall. What do you do?",
          options: [
            { text: "Bolt on a metal stop that blocks it sooner", correct: true },
            { text: "Set a lower limit in the code", why: "R105 doesn't accept a limit that's only in software." },
            { text: "Tell the drivers never to go all the way up", why: "It can still reach too far, so it fails inspection." }
          ], explain: "You can also lean the slide, or use fewer stages. Keep the code limit too. It should stop the slide <em>before</em> it hits the metal." },
        { type: "question", id: "vs-rules-2", prompt: "On a chassis, the closed slide is 16.2 inches tall. How much can it go up before it breaks the 29-inch rule?",
          options: [
            { text: "About 12.8 inches", correct: true },
            { text: "About 19.3 inches", why: "That's how far the kit opens with no stop." },
            { text: "About 11 inches", why: "That's 29 minus 18. Your robot starts shorter than 18." }
          ], explain: "29 − 16.2 = 12.8. Take off more for a claw that sticks up, and leave a little room." },
        { type: "sort", id: "vs-rules-3", prompt: "Would it pass R105?", bins: ["Passes", "Fails"],
          items: [
            { text: "A bolt stops the slide at 27 inches", bin: 0, why: "It's physical, and it's under 29." },
            { text: "The code stops at 27 inches, but by hand it pulls out to 35", bin: 1, why: "Inspectors check how far it can really go." },
            { text: "It's 28 inches tall, and the claw sticks up 2 more", bin: 1, why: "The claw counts. That's 30." },
            { text: "It leans, so it reaches 26 inches up and stays within 18 by 24", bin: 0, why: "All three directions are inside the limit." }
          ], explain: "Measure it on the floor with all the wheels on, claw and all." }
      ]
    },
    {
      id: "build", title: "Build the kit", minutes: 7,
      blocks: [
        { type: "image", src: "ftc-slides/robot.jpg", alt: "Drawing of a slide standing on a four-wheel channel chassis, partly open, with a simple claw at the top", caption: "Our drawing of the kit on a channel chassis. Four screws hold the bottom." },
        { type: "list", title: "What to order", items: [
          "<strong>The kit:</strong> 3210-0003-0002. It was $160 in January 2027, or about $120 with goBILDA's FTC team discount.",
          "<strong>A 5203 Series motor.</strong> It doesn't come with the kit. You'll choose one in the next lesson.",
          "<strong>Two cables</strong> for a REV hub: the motor adaptor and the encoder cable.",
          "<strong>A touch sensor</strong> for the bottom, and hardware for your hard stop."
        ] },
        { type: "links", title: "Keep these open while you build", items: [
          { text: "goBILDA: assembly instructions (PDF)", url: "https://www.gobilda.com/content/user_manuals/3210-0003-0002_assembly_instructions.min.pdf" },
          { text: "goBILDA: video on rigging the belt", url: "https://youtu.be/rWjMMt87GOA" },
          { text: "goBILDA: kit page, with a CAD file to put in your robot", url: "https://www.gobilda.com/2-stage-viper-slide-kit-belt-driven-336mm-slides/" }
        ] },
        { type: "order", id: "vs-build-1", prompt: "Put the build in order.",
          steps: [
            "Pull the slides apart",
            "Bolt the first outer piece to the base channel",
            "Join the middle stage with its brackets",
            "Slide the stages together, and check that they move",
            "Add the motor block and the idlers",
            "Mount the motor and its pulley",
            "Run the belt and clamp it"
          ],
          hint: "Structure first, then the motor, then the belt. Check that it moves before you cover it up.", explain: "The instructions have more detail for each step. Follow them, not this list, when you're at the bench." },
        { type: "question", id: "vs-build-2", prompt: "The stages are together, but there's no belt yet. Why slide them by hand now?",
          options: [
            { text: "If it sticks, it's easy to fix before the belt is on", correct: true },
            { text: "It spreads the grease so the belt won't slip", why: "The belt doesn't touch the slides." },
            { text: "It tells the encoder where the top is", why: "The motor isn't even connected yet." }
          ], explain: "A slide that's rough by hand will be worse with a motor." },
        { type: "text", html: "<h3>Keep it straight</h3><p>When a slide sticks, more power isn't the answer. Something is usually crooked. If one side gets ahead of the other, it twists and jams. That's called <strong>racking</strong>.</p>" },
        { type: "sort", id: "vs-build-3", prompt: "Will it help the slide or make it stick?", bins: ["Helps", "Makes it stick"],
          items: [
            { text: "The belt runs in a straight line over each idler", bin: 0, why: "A crooked belt rubs and can jump off." },
            { text: "The claw hangs 6 inches out to one side", bin: 1, why: "It twists the stages." },
            { text: "A brace holds the base upright", bin: 0, why: "It can't rock when the robot turns." },
            { text: "A screw is long enough to touch the next stage", bin: 1, why: "It scrapes each time it goes by. Use the length in the instructions." },
            { text: "Wires tied so they can follow the claw up", bin: 0, why: "A wire that's too short or too loose will catch." }
          ], explain: "Move it slowly by hand, all the way up and down. Feel for the spot where it drags." },
        { type: "question", id: "vs-build-4", prompt: "Some teams use string instead of a belt. Why is this kit's belt easier for a first slide?",
          options: [
            { text: "Its teeth keep it from slipping, and it can't pile up on a spool", correct: true },
            { text: "It's lighter than string, so the motor has less to lift", why: "String is lighter. That isn't the reason." },
            { text: "It never needs to be checked once it's on", why: "It can still wear, loosen or skip. Check it before each match." }
          ], explain: "String can stretch, fray, tangle, or wind up in layers. A belt pulls the same amount each turn." }
      ]
    },
    {
      id: "motor", title: "Pick a motor and code it", minutes: 7,
      blocks: [
        { type: "text", html: "<p>These goBILDA motors are the same motor with different gearboxes. A faster one is weaker. goBILDA says <strong>435 RPM</strong> is the fastest one to use on this kit.</p>" },
        { type: "widget", name: "slideMotorLab", title: "Choose the motor" },
        { type: "question", id: "vs-motor-1", prompt: "In the lab, the load is 8 pounds. Which motor meets the goal?",
          options: [
            { text: "223 RPM", correct: true },
            { text: "312 RPM", why: "It's quick, but it uses more than a quarter of its strength." },
            { text: "435 RPM", why: "It's the fastest, and it works the hardest." }
          ], explain: "It's a little slower and a lot stronger. Lift less, and a faster motor makes sense." },
        { type: "text", html: "<h3>Count to the right height</h3><p>The motor's <strong>encoder</strong> counts as it turns. The 312 RPM motor counts 537.7 each turn, and each turn lifts the claw 120 mm.</p><p class=\"lesson-chain\">537.7 ÷ 120 = about 4.5 counts for each mm</p>" },
        { type: "code", code: "static final double COUNTS_PER_MM = 537.7 / 120.0;  // 312 RPM motor\nstatic final double TOP_MM = 300;                   // a little below our hard stop\n\n// In init, with the slide all the way down:\nslide.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);\nslide.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);\n\nvoid goTo(double mm) {\n  double safe = Range.clip(mm, 0, TOP_MM);          // never past the ends\n  slide.setTargetPosition((int) (safe * COUNTS_PER_MM));\n  slide.setMode(DcMotor.RunMode.RUN_TO_POSITION);   // after the target\n  slide.setPower(0.6);                              // keeps holding when it gets there\n}" },
        { type: "question", id: "vs-motor-2", prompt: "With that code, about how many counts is 200 mm up?",
          options: [
            { text: "About 900", correct: true },
            { text: "About 45", why: "That's 200 divided by 4.5. You need to multiply." },
            { text: "About 2,400", why: "Use 4.5 counts for each mm." }
          ], explain: "200 × 4.48 = 896. Measure the real height, and check that it matches." },
        { type: "question", code: true, id: "vs-motor-3", prompt: "The driver asks for 200 mm, and the slide <strong>barely moves</strong>. Which line is wrong?",
          options: [
            { text: "static final double COUNTS_PER_MM = 120.0 / 537.7;", correct: true },
            { text: "double safe = Range.clip(200, 0, TOP_MM);", why: "200 is between 0 and 300, so it stays 200." },
            { text: "slide.setTargetPosition((int) (safe * COUNTS_PER_MM));", why: "The math is right, if the number it uses is right." },
            { text: "slide.setMode(DcMotor.RunMode.RUN_TO_POSITION);", why: "It tells the motor to go to the target." },
            { text: "slide.setPower(0.6);", why: "That's plenty of power for a test." }
          ],
          explain: "It's upside down. The target comes out as 44 counts, which is only about 10 mm.",
          fix: "static final double COUNTS_PER_MM = 537.7 / 120.0;" },
        { type: "question", id: "vs-motor-4", prompt: "You turn the robot on while the slide is halfway up. What goes wrong?",
          options: [
            { text: "The code thinks halfway is zero, so it tries to go too high", correct: true },
            { text: "Nothing, because the encoder remembers the last match", why: "We reset it at the start, and it only counts from there." },
            { text: "It won't move until the battery is changed", why: "The battery has nothing to do with it." }
          ], explain: "That's called a bad <strong>home</strong>. Start all the way down, and use a touch sensor at the bottom to set the count to zero." }
      ]
    },
    {
      id: "run", title: "Test it and fix it", minutes: 5,
      blocks: [
        { type: "note", warning: true, title: "Keep your hands out", html: "<p>The stages slide past each other like scissors, and this one can open in about a second. Keep fingers, hair and sleeves away when the robot is on. To work on it, lower it, switch the robot off and unplug the battery. If it has to stay up, block it with something solid.</p>" },
        { type: "order", id: "vs-run-1", prompt: "Put the first tests in order.",
          steps: [
            "Move it by hand, all the way up and down",
            "Check the hard stop, and measure the height",
            "Run it slowly, and check that up is really up",
            "Test the touch sensor and the code limits",
            "Run it with the real claw and game piece",
            "Raise the speed a little at a time"
          ],
          hint: "By hand, then slow, then limits, then the real load, then speed.", explain: "Have one person ready to press stop the whole time." },
        { type: "sort", id: "vs-run-2", prompt: "Where do you look first?", bins: ["Belt", "Something crooked", "Code"],
          items: [
            { text: "It clicks, and then every height is a bit too low", bin: 0, why: "The belt skipped some teeth. Check its tension and the idlers." },
            { text: "It always slows down at the same height", bin: 1, why: "Look for a screw, a wire or a bent part at that spot." },
            { text: "It drives down when you press up", bin: 2, why: "Reverse the motor's direction." },
            { text: "It's smooth low down, and it sticks near the top", bin: 1, why: "There's the least overlap up there, so any twist shows." },
            { text: "It reaches the height, then sinks slowly", bin: 2, why: "Something turned the power off. Keep holding the target." }
          ], explain: "Try it by hand with the robot off. If it still sticks, it isn't the code." },
        { type: "question", id: "vs-run-3", prompt: "The slide sticks halfway. A teammate wants to set the power from 0.6 to 1.0. What do you say?",
          options: [
            { text: "Let's find what's rubbing first", correct: true },
            { text: "Good idea, it needs more force", why: "It could bend a stage or strip the belt." },
            { text: "Let's loosen the belt so it moves more easily", why: "A loose belt skips, and the slide still sticks." }
          ], explain: "Power hides the problem until something breaks, usually in a match." },
        { type: "list", title: "Before every match", items: [
          "Slide it by hand. It should feel the same as yesterday.",
          "Look at the belt and its clamps.",
          "Check the screws on the brackets and the pulley.",
          "Make sure it's all the way down before you turn the robot on."
        ] },
        { type: "links", title: "Go deeper", items: [
          { text: "Game Manual 0: linear motion guide", url: "https://gm0.org/en/latest/docs/common-mechanisms/linear-motion-guide/index.html" },
          { text: "Game Manual 0: rigging", url: "https://gm0.org/en/latest/docs/common-mechanisms/linear-motion-guide/rigging.html" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "vf1", lesson: "parts", prompt: "Why use a slide instead of one long pole?",
        options: [
          { text: "It starts short and still reaches far", correct: true },
          { text: "It weighs less than a pole of the same length", why: "It usually weighs more." },
          { text: "It doesn't need a motor to move it", why: "It does." }
        ], explain: "The robot has to start inside an 18-inch cube." },
      { id: "vf2", lesson: "parts", prompt: "What does overlap do?",
        options: [
          { text: "Keeps the slide stiff when it's open", correct: true },
          { text: "Makes the slide reach a little farther", why: "More overlap means less reach." },
          { text: "Keeps the belt tight on its pulley", why: "The belt has its own clamps." }
        ], explain: "Too little, and it bends or jams." },
      { id: "vf3", lesson: "parts", prompt: "In cascade rigging, both stages move together. What's the catch?",
        options: [
          { text: "The motor has to pull about twice as hard", correct: true },
          { text: "The slide only opens half as far", why: "It opens just as far, with fewer turns." },
          { text: "The top stage can't carry a claw", why: "It can." }
        ], explain: "You get speed, and you pay for it in force." },
      { id: "vf4", lesson: "rules", prompt: "What has to stop the slide from getting too tall under R105?",
        options: [
          { text: "Something physical, like a bolt", correct: true },
          { text: "A limit in the code", why: "It's a good idea, but it doesn't count." },
          { text: "The driver watching the height", why: "People miss things." }
        ], explain: "Inspectors check how far it can really go." },
      { id: "vf5", lesson: "rules", prompt: "When do you check the size rules?",
        options: [
          { text: "Before you design or buy the slide", correct: true },
          { text: "At inspection, when the robot is measured", why: "That's too late to change much." },
          { text: "After the first match, if somebody complains", why: "You could be stopped before then." }
        ], explain: "The limits also change from season to season." },
      { id: "vf6", lesson: "rules", prompt: "A slide is 17 inches tall when it's closed, and it opens 14 more. Is it under 29 inches?",
        options: [
          { text: "No, it's 31 inches", correct: true },
          { text: "Yes, because it opens less than 29", why: "Add the closed height too." },
          { text: "Yes, because it starts under 18", why: "That's the other rule." }
        ], explain: "17 + 14 = 31. The stop has to come 2 inches sooner." },
      { id: "vf7", lesson: "build", prompt: "What do you do before you put the belt on?",
        options: [
          { text: "Slide the stages by hand, and fix any rough spots", correct: true },
          { text: "Run the motor at full speed to loosen it up", why: "There's nothing connected yet, and it's a bad first test." },
          { text: "Put the claw on, so it has weight to pull it down", why: "Check the empty slide first." }
        ], explain: "It's much harder to find the problem later." },
      { id: "vf8", lesson: "build", prompt: "What is racking?",
        options: [
          { text: "One side gets ahead, so the stage twists and jams", correct: true },
          { text: "The belt jumps over a few teeth on the pulley", why: "That's skipping." },
          { text: "The slide drops when the power goes off", why: "That's gravity." }
        ], explain: "Think of a drawer that you pull from one corner." },
      { id: "vf9", lesson: "build", prompt: "Where's the best place for a heavy claw?",
        options: [
          { text: "Close to the slide, in the middle", correct: true },
          { text: "Out to one side, so the drivers can see it", why: "It twists the slide." },
          { text: "As far in front as it can go", why: "It bends the slide forward." }
        ], explain: "The farther out the weight is, the more it twists." },
      { id: "vf10", lesson: "motor", prompt: "You switch from a 435 RPM motor to a 223 RPM one. What changes?",
        options: [
          { text: "It lifts slower, and it can lift more", correct: true },
          { text: "It lifts slower, and it lifts less", why: "A slower gearbox gives more force." },
          { text: "It lifts higher than it did before", why: "The height depends on the slide." }
        ], explain: "And the encoder counts per turn change, so update the code." },
      { id: "vf11", lesson: "motor", prompt: "One turn lifts the claw 120 mm. How many turns lift it 300 mm?",
        options: [
          { text: "2.5", correct: true },
          { text: "4.1", why: "That's for the whole 488 mm." },
          { text: "0.4", why: "That's 120 divided by 300." }
        ], explain: "300 ÷ 120 = 2.5." },
      { id: "vf12", lesson: "motor", prompt: "Why put a touch sensor at the bottom?",
        options: [
          { text: "So the code knows where zero is", correct: true },
          { text: "So the slide lands more softly", why: "The code does that, by slowing down." },
          { text: "So the slide passes the height rule", why: "That needs a stop at the top." }
        ], explain: "Every height is counted from there." },
      { id: "vf13", lesson: "run", prompt: "You need to change a screw on a raised slide. What's first?",
        options: [
          { text: "Lower or block it, switch off, and unplug the battery", correct: true },
          { text: "Ask a friend to hold it up while you work", why: "People slip." },
          { text: "Leave the motor on so it holds still", why: "It could move at any time." }
        ], explain: "The stages can close on your fingers." },
      { id: "vf14", lesson: "run", prompt: "The slide slows down at the same height every time. What does it mean?",
        options: [
          { text: "Something is rubbing at that spot", correct: true },
          { text: "The battery is running low", why: "It would be slow everywhere." },
          { text: "The motor is too fast for the kit", why: "It would show at every height." }
        ], explain: "Find it while it's small." },
      { id: "vf15", lesson: "run", prompt: "You hear clicking, and the heights are suddenly wrong. What happened?",
        options: [
          { text: "The belt skipped teeth on the pulley", correct: true },
          { text: "The encoder cable came unplugged", why: "Then it wouldn't know its height at all." },
          { text: "The claw got heavier", why: "A heavy claw can cause it, but the belt is what slipped." }
        ], explain: "Tighten it, check the idlers, and home the slide again." }
    ]
  }
};
