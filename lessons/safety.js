// Safety & Pit Readiness, shared by FRC and FTC.
// Sources: FIRST Safety Manual (Oct 2025), 5041 Safety Agreement, 5041 battery
// cleanup instructions, 5041 tool posters, Program Handbook 2026-27 section 8. Update this file when those change.
window.TRAINING_LESSON = {
  certificateTitle: { FRC: "FRC Safety & Pit Readiness", FTC: "FTC Safety & Pit Readiness" },
  passNote: { type: "note", title: "Before you use a tool", html: "<p>Passing this module does not clear you to use every tool. You also need any training for that tool, and a mentor's permission with the mentor present, every time.</p>" },
  goals: [
    "Get ready for the shop: signed agreement, right clothes, right eye protection.",
    "Decide when gloves protect you and when they put you in danger.",
    "Set up, use and finish with a power tool safely.",
    "Make a robot safe before anyone reaches into it.",
    { only: "FRC", html: "Handle a battery, and know what to do when one leaks or burns." },
    { only: "FTC", html: "Handle and charge batteries, and know what to do when one is damaged." },
    "Speak up, report injuries and keep a pit safe at an event."
  ],

  lessons: [
    {
      id: "ready", title: "Ready for the shop", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Everyone has a place here, and everyone helps keep that place safe. Before any shop work you need two things: a <strong>signed 5041 Safety Agreement</strong> and <strong>finished safety training</strong>. This module is the training part.</p><p>Next, check what you are wearing. Most of what follows takes ten seconds at the door.</p>" },
        { type: "posters", items: [
          { image: "safety/5041-safety-glasses.png", alt: "5041 poster showing approved and unapproved safety glasses", html: "<strong>Eyes.</strong> Wear rated safety glasses in the shop, in the pit, by the field and whenever you work on the robot. Look for a marking such as <strong>Z87.1</strong>." },
          { image: "safety/5041-foot-protection.png", alt: "5041 poster showing acceptable and unacceptable shoes", html: "<strong>Feet.</strong> Wear solid shoes that cover your whole foot. Sandals, flip-flops, Crocs and soft shoes such as Hey Dudes are not allowed." }
        ] },
        { type: "text", html: "<p><strong>Hair, sleeves and jewelry.</strong> Tie back long hair, roll up loose sleeves, and take off rings, watches and dangling jewelry. Anything loose can be pulled into a spinning tool.</p>" },
        { type: "note", title: "Do you wear prescription glasses?", html: "<p>Everyday glasses are not safety glasses. If yours have no safety marking, wear rated goggles over them. If they are safety-rated, you can add rated side shields.</p>" },
        { type: "question", id: "ready-glasses", prompt: "Maya wears everyday prescription glasses with no safety marking. What does she need in the pit?",
          options: [
            { text: "Rated safety goggles over her glasses", correct: true },
            { text: "Side shields clipped onto her glasses", why: "Side shields only work with glasses that are already safety-rated." },
            { text: "Nothing more, because her lenses cover her eyes", why: "Everyday lenses can break, and they leave the sides open." }
          ], explain: "With no safety rating, regular glasses need rated goggles over them." },
        { type: "sort", id: "ready-sort", prompt: "Who is ready to walk into the shop?", bins: ["Ready", "Fix first"],
          items: [
            { text: "Safety glasses marked Z87.1", bin: 0, why: "Z87.1 is a safety rating, so these are fine." },
            { text: "Sunglasses with dark lenses", bin: 1, why: "Being dark doesn't make them rated. They need a safety marking." },
            { text: "Sneakers that cover the whole foot", bin: 0, why: "Solid, closed-toe and closed-heel shoes are what you need." },
            { text: "Crocs with the strap down", bin: 1, why: "Crocs are on the not-allowed list, strap or no strap." },
            { text: "Hair tied back and sleeves rolled up", bin: 0, why: "This keeps loose material away from moving parts." },
            { text: "A hoodie with long drawstrings at the drill press", bin: 1, why: "Drawstrings can wrap around a spinning bit. Tuck them in or take the hoodie off." }
          ], explain: "Eyes, feet, then anything loose. Check those three every time you walk in." }
      ]
    },
    {
      id: "tools", title: "Hand and power tools", minutes: 8,
      blocks: [
        { type: "text", html: "<p>Three rules cover every power tool at 5041:</p><ul><li><strong>You've been trained on that tool.</strong> This module is general training. It doesn't clear you for every machine, and a mentor can ask you to train again.</li><li><strong>A mentor has given permission and is present.</strong> Being experienced does not change this.</li><li><strong>The tool is in good shape and its guards are on.</strong> If it isn't, take it out of service and tell a mentor. Don't put it back on the shelf for the next person to find.</li></ul><p><strong>Not sure? Stop and ask.</strong> That goes for a tool, a material, the robot or an instruction that isn't clear.</p>" },
        { type: "list", title: "Every cut, every hole", numbered: true, items: [
          "Check the tool, the guards and your protective gear.",
          "Clamp the material. Never hold it in your hand.",
          "Keep your hands at least 3 inches from any blade.",
          "Let the tool come to a <strong>full stop</strong> before you reach for anything.",
          "Clean up and put the tool away."
        ] },
        { type: "note", warning: true, title: "Gloves can hurt you", html: "<p>Gloves protect you from heat, sharp edges and chemicals. Near a spinning bit or blade they do the opposite: the tool grabs the glove and pulls your hand in. <strong>Take gloves off for the drill press, band saw, miter saw, table saw and bench grinder.</strong> If you're not sure about another tool, ask your mentor.</p>" },
        { type: "sort", id: "tools-gloves", prompt: "Gloves on or gloves off?", bins: ["Gloves on", "Gloves off"],
          items: [
            { text: "Carrying freshly cut sheet metal", bin: 0, why: "Fresh edges are sharp and nothing is spinning, so gloves help." },
            { text: "Drilling on the drill press", bin: 1, why: "The bit can catch a glove and pull your hand in." },
            { text: "Picking up a part that is still hot", bin: 0, why: "Use heat-resistant work gloves for hot material." },
            { text: "Cutting tube on the band saw", bin: 1, why: "A moving blade can catch a glove." },
            { text: "Sharpening an edge at the bench grinder", bin: 1, why: "The wheel can catch a glove. Use the tool rest instead." }
          ], explain: "Ask one question: is something spinning or moving that could grab the glove?" },
        { type: "posters", items: [
          { image: "safety/5041-drill-press.png", alt: "5041 drill press safety poster", html: "<strong>Drill press.</strong> Clamp the work. Keep hands away from the bit. Let the bit stop before you clear chips or move the part." },
          { image: "safety/5041-band-saw.png", alt: "5041 band saw safety poster", html: "<strong>Band saw.</strong> Check that the teeth point down. Don't twist or bend the blade with the material." },
          { image: "safety/5041-miter-saw.png", alt: "5041 miter saw safety poster", html: "<strong>Miter saw.</strong> Keep hands clear of the blade's path. Wait for the blade to stop before you lift out the part." },
          { image: "safety/5041-bench-grinder.png", alt: "5041 bench grinder safety poster", html: "<strong>Bench grinder.</strong> Use the tool rest and keep the guards on. Grind metal only." },
          { image: "safety/5041-table-saw.png", alt: "5041 table saw safety poster", html: "<strong>Table saw.</strong> Only with a mentor helping you. Use a push stick once your hand would be within 6 inches of the blade. Never reach over the blade." },
          { image: "safety/5041-hand-tools.png", alt: "5041 hand tool safety poster", html: "<strong>Hand tools.</strong> Use the right tool for the job. Cut away from your body. Carry sharp points down and covered, never loose in a pocket." }
        ] },
        { type: "note", title: "Ears", html: "<p>Saws, grinders and air compressors are loud enough to need hearing protection. If you have to shout to be heard, put it on.</p>" },
        { type: "order", id: "tools-order", prompt: "You need one hole in an aluminum plate. Put the drill press steps in order.",
          steps: [
            "Get a mentor's permission, with the mentor staying nearby",
            "Put on safety glasses, take off gloves and tie back anything loose",
            "Clamp the plate to the table",
            "Start the drill and feed the bit slowly",
            "Turn it off and wait for the bit to stop completely",
            "Remove the plate and clean up the chips"
          ],
          hint: "Think about what must be true before the motor starts, and what must be true before your hands go near the bit.",
          explain: "Permission, gear, clamp, drill, full stop, clean up." },
        { type: "question", id: "tools-trained", prompt: "You passed this module and you've used the drill press. A mentor is in the room. Can you use the band saw today?",
          options: [
            { text: "Not until a mentor has trained you on it", correct: true },
            { text: "Yes, since the drill press is just as dangerous", why: "Each machine has its own hazards. One doesn't teach you the other." },
            { text: "Yes, because a mentor is in the room", why: "They need to train you and give permission, not only be nearby." }
          ], explain: "General training, then training on that tool, then permission." },
        { type: "question", id: "tools-broken", prompt: "You pick up a chop saw blade and see a cracked tooth. Build season is behind schedule. What do you do?",
          options: [
            { text: "Take it out of service and tell a mentor", correct: true },
            { text: "Make the cut slowly, then report it afterward", why: "A cracked blade can come apart at any speed." },
            { text: "Put it back and use a different blade", why: "Now the next person may use it without noticing the crack." }
          ], explain: "Out of service means nobody can pick it up by mistake. Tag it or hand it to a mentor." }
      ]
    },
    {
      id: "robot", title: "Working on the robot", minutes: 6,
      blocks: [
        { type: "text", html: "<p>A robot can move without warning. An arm can drop, a wheel can spin up, a spring can let go. Before you reach in, take away its energy.</p>" },
        { type: "cards", items: [
          { only: "FRC", title: "Electrical", html: "Open the main breaker, then unplug the battery." },
          { only: "FTC", title: "Electrical", html: "Turn off the main power switch, then unplug the battery." },
          { only: "FRC", title: "Pneumatic", html: "Open the main vent valve. Check that <strong>every</strong> pressure gauge reads zero." },
          { title: "Mechanical", html: "Lower anything that is raised. Release stretched springs and surgical tubing." }
        ] },
        { type: "image", src: "safety/5041-working-with-robot.png", alt: "5041 poster with rules for working around the robot" },
        { type: "note", title: "Sometimes power has to stay on", html: "<p>Deploying code and some testing need a live robot. That takes a mentor's supervision, safety glasses on everyone nearby, hands clear, and a loud call such as <strong>“Enabling!”</strong> before it moves. Leave room for every mechanism to swing to its full reach.</p>" },
        { type: "question", id: "robot-safe", multi: true, prompt: "The arm is raised and you need to tighten a bolt under it. What do you do before reaching in?",
          options: [
            { text: "Lower the arm, or have it securely supported", correct: true },
            { text: "Cut the power and unplug the battery", correct: true },
            { text: "Tell the people around you that you're working on the robot", correct: true },
            { text: "Ask the driver to hold the arm up with the motor", why: "If the power drops or a hand slips, the arm falls on you." }
          ], explain: "No power, nothing raised, and everyone knows you're in there." },
        { type: "text", html: "<h3>Moving the robot</h3><p>Agree on the path before anyone lifts. Lift with your legs, keep the robot close, and don't twist.</p>" },
        { only: "FRC", type: "image", src: "safety/first-lifting-cart.png", alt: "FIRST diagram of two people lifting a robot onto a cart", caption: "FIRST prefers at least two people for a lift, and strongly recommends a cart." },
        { only: "FTC", type: "note", title: "Carts at FTC events", html: "<p>Some venues don't allow carts everywhere. Check the event rules, and plan how your drive team will carry the robot safely without one.</p>" },
        { only: "FRC", type: "order", id: "robot-lift", prompt: "Your match is next. Put the move in order.",
          steps: [
            "Tell everyone the robot is about to move, and check that nobody is still working on it",
            "Power off, and secure any arm or loose part",
            "Bring the cart in and clear the path",
            "Agree on handholds and who gives the count",
            "Lift together and set the robot on the cart",
            "Walk the cart to the field under control"
          ],
          hint: "People first, then the robot, then the path. Lifting comes after all of those.",
          explain: "Most lifting injuries come from skipping the talk beforehand." }
      ]
    },
    {
      id: "battery", title: "Batteries", minutes: 6,
      blocks: [
        { only: "FRC", type: "text", html: "<p>An FRC battery is heavy, can deliver hundreds of amps into a short circuit, and has <strong>sulfuric acid</strong> inside. Treat every one with respect, including the old ones.</p>" },
        { only: "FTC", type: "text", html: "<p>An FTC robot battery is small, but a short circuit can still burn you or start a fire. Tool, laptop and phone batteries are usually lithium-ion, which can catch fire if crushed, overheated or charged wrong.</p>" },
        { type: "list", title: "Every day", items: [
          "Look it over before and after use. A cracked case, a bent terminal or a leak means <strong>don't use it</strong>.",
          "Never carry a battery by its wires.",
          "Keep the terminals covered. A wrench across them is a short circuit.",
          "Use the right charger, in a clean spot where air can move.",
          "If a battery is stuck, don't pry it out with a tool."
        ] },
        { only: "FRC", type: "text", html: "<h3>How we mark our batteries</h3><p>Each battery has its purchase date on it, so we know how old it is. Our custom printed terminal plugs show whether it's charged:</p>" },
        { only: "FRC", type: "list", items: [
          "<strong>Red plug:</strong> uncharged. It needs the charger.",
          "<strong>Black plug:</strong> charged. It's ready to use."
        ] },
        { only: "FRC", type: "text", html: "<p>The plug's color tells you about the <strong>charge</strong>. It doesn't tell you which terminal is positive or negative.</p>" },
        { only: "FRC", type: "question", id: "battery-plugs", prompt: "You need a battery for the next match. What do you look for?",
          options: [
            { text: "One with a black plug", correct: true },
            { text: "One with a red plug", why: "Red means uncharged. It needs the charger first." },
            { text: "The one with the newest purchase date", why: "The date tells you its age. It doesn't tell you if it's charged." }
          ], explain: "Black means charged, and red means uncharged. Change the plug when the charge changes, so the next person can trust it." },
        { only: "FTC", type: "text", html: "<h3>How we mark our batteries</h3><p>Each battery has its purchase date on it, so we know how old it is. The date doesn't tell you if it's charged, so check before a match.</p>" },
        { only: "FRC", type: "image", src: "safety/first-battery-safety.png", alt: "FIRST battery safety poster" },
        { type: "question", id: "battery-dropped", prompt: "Someone drops a battery on the shop floor. It looks fine. What now?",
          options: [
            { text: "Set it aside and tell a mentor, because cracks can be hidden", correct: true },
            { text: "Use it, since there is no crack or leak you can see", why: "A crack can be too small to see and start leaking later." },
            { text: "Charge it first to see whether it still works", why: "Charging a damaged battery adds heat and energy to something that may already be broken." }
          ], explain: "A dropped battery can have a crack you can't see. A mentor decides what happens to it." },
        { only: "FRC", type: "note", warning: true, title: "If acid touches skin", html: "<p>Flush with <strong>lots of water right away</strong>, and have someone get a mentor. Then get medical treatment. At an event, go straight to first aid.</p>" },
        { only: "FRC", type: "text", html: "<h3>If a battery leaks</h3><p>Get a mentor before you do anything else. Cleanup is done with a mentor, with safety glasses and acid-resistant rubber gloves on. Know where the baking soda is kept.</p>" },
        { only: "FRC", type: "order", id: "battery-leak", prompt: "A battery is leaking on the bench. Put the response in order.",
          steps: [
            "Move people back and get a mentor",
            "Put on safety glasses and rubber gloves",
            "Cover the acid with baking soda until the fizzing stops",
            "Place the battery in the leak-proof plastic bin",
            "Neutralize the area again and wipe it up",
            "Bag the used towels and gloves for disposal"
          ],
          hint: "People come first, then your own protection, then the acid.",
          explain: "This follows 5041's battery cleanup instructions. A leaking battery is hazardous waste, so a mentor arranges disposal." },
        { only: "FTC", type: "question", id: "battery-damaged", prompt: "A battery pack is swollen and warm, and it isn't plugged into anything. What do you do?",
          options: [
            { text: "Keep people back and get a mentor right away", correct: true },
            { text: "Put it on the charger to balance the cells", why: "Charging a damaged pack can make it fail." },
            { text: "Drop it in the shop trash can so nobody uses it", why: "It could start a fire in the trash. Batteries need proper disposal." }
          ], explain: "Swelling and heat are warning signs. Give it space and let a mentor handle it." },
        { type: "question", id: "battery-fire", prompt: "A battery starts smoking and then catches fire. What is your job as a student?",
          options: [
            { text: "Get away from the smoke, get everyone out and alert a mentor", correct: true },
            { text: "Grab the nearest extinguisher and put it out", why: "Battery smoke is toxic. Only a trained person should fight a fire, and only a very small one." },
            { text: "Carry the battery outside before it spreads", why: "Never pick up a burning battery." }
          ], explain: "Leave and get help. If the fire isn't tiny or nobody there is trained, a mentor calls 911." }
      ]
    },
    {
      id: "speakup", title: "Speaking up and the pit", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Anyone can stop unsafe work: a rookie, a senior, a parent in the pit. You don't need to be sure. Say <strong>“Stop”</strong>, then explain.</p><h3>Injuries and near misses</h3><p>Report every injury to a mentor or the Safety Captain, even a small one, and get it treated. Then fill out an Injury Report Form. Use the same form for a <strong>near miss</strong>, when something almost hurt someone. That is how we fix a hazard before it gets a second chance. For anything serious, tell the supervising adult <strong>right away</strong>. The form comes after.</p>" },
        { type: "question", id: "speak-cut", prompt: "You nick your finger on sheet metal. It has nearly stopped bleeding. What do you do?",
          options: [
            { text: "Tell a mentor, get it treated and fill out the form", correct: true },
            { text: "Rinse it off and tell someone if it gets worse", why: "The agreement you signed covers every injury, however minor." },
            { text: "Mention it to the Safety Captain at the next meeting", why: "Small cuts get infected, and the sharp edge is still there for the next person." }
          ], explain: "Reporting it gets you treated and gets the sharp edge fixed." },
        { type: "text", html: "<h3>The pit is a shop in a crowd</h3>" },
        { type: "image", src: "safety/first-pit-safety.png", alt: "FIRST poster showing a safe, organized pit" },
        { type: "list", items: [
          "Wear safety glasses in pits, in the aisles between them, and near the playing and practice fields.",
          "Keep the aisle clear. Tools, bags and batteries stay inside your pit.",
          "Plug one power strip into the wall. Never plug a strip into another strip or an extension cord.",
          "Keep food and drinks away from the robot, tools and chemicals.",
          "Walk. Don't run, even when your match is being called.",
          "When you arrive, find first aid and the Pit Administration table."
        ] },
        { type: "sort", id: "speak-pit", prompt: "You're the Safety Captain walking past your own pit. Fine, or fix it?", bins: ["Fine", "Fix it"],
          items: [
            { text: "A power strip plugged into another power strip", bin: 1, why: "That is daisy chaining. It can overload and overheat." },
            { text: "Batteries on a shelf with the terminals covered", bin: 0, why: "Stored neatly with covered terminals is right." },
            { text: "A visitor in flip-flops stepping into the pit", bin: 1, why: "Loose sandals aren't allowed in pits, for visitors either. Ask them kindly to wait outside." },
            { text: "The robot cart parked across the aisle", bin: 1, why: "Carts stay inside your pit when you aren't moving the robot." },
            { text: "A teammate calling “Enabling!” before a wheel test", bin: 0, why: "Warning people first is what you want to hear." },
            { text: "A soda sitting on the electronics bench", bin: 1, why: "Drinks stay away from the robot and tools." }
          ], explain: "Fixing small things early is most of the Safety Captain's job." },
        { type: "question", id: "speak-senior", prompt: "A senior you look up to starts the band saw without safety glasses. What is the best move?",
          options: [
            { text: "Get their attention from where they can see you, and ask them to stop and put glasses on", correct: true },
            { text: "Tap them on the shoulder and hand them a pair", why: "Startling someone at a running saw can cause the injury you're trying to prevent." },
            { text: "Let it go, because they have more experience than you", why: "Experience doesn't stop a metal chip." }
          ], explain: "Don't surprise them. Speak up calmly, and get a mentor if they don't stop." },
        { type: "links", title: "Keep these handy", items: [
          { file: "pdfs/5041-safety-contract.pdf", text: "5041 Safety Agreement (sign and turn in)" },
          { file: "pdfs/5041-CyBears-Injury-Report.pdf", text: "5041 Injury and Near Miss Report" },
          { only: "FRC", file: "pdfs/Battery-cleanup-instructions..pdf", text: "5041 battery cleanup instructions" },
          { file: "pdfs/safety-manual.pdf", text: "FIRST Safety Manual" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "ready", prompt: "What must be done before your first shop work with 5041?", explain: "The agreement you sign says no shop work happens without both.",
        options: [{ text: "Signed safety agreement and finished safety training", correct: true }, { text: "One meeting spent watching other students work", why: "Watching helps, but it doesn't replace the agreement and training." }, { text: "A verbal OK from any senior on the build team", why: "Students can't waive the agreement or the training." }] },
      { id: "f2", lesson: "ready", prompt: "Which glasses are acceptable in the pit?", explain: "A rating mark such as Z87.1 shows that they were tested.",
        options: [{ text: "Clear glasses marked Z87.1", correct: true }, { text: "Thick prescription glasses with no marking", why: "With no rating they need goggles over them." }, { text: "Mirrored sunglasses with a sporty wraparound shape", why: "Reflective lenses aren't allowed, and the shape doesn't make them rated." }] },
      { id: "f3", lesson: "ready", prompt: "Why do you take off rings and tie back long hair near machines?", explain: "Rotating parts pull in anything loose, faster than you can react.",
        options: [{ text: "Moving parts can catch them and pull you in", correct: true }, { text: "They can scratch or contaminate the finished part", why: "That isn't the danger. The danger is to you." }, { text: "They make it harder for the machine to cut straight", why: "Cut quality isn't the reason. Entanglement is." }] },
      { id: "f4", lesson: "tools", prompt: "A three-year veteran wants to use the miter saw. What do they need?", explain: "The rule is the same for every student.",
        options: [{ text: "A mentor's permission, and a mentor present", correct: true }, { text: "Another trained student keeping watch", why: "A second student helps but doesn't replace a mentor." }, { text: "Nothing extra once they have finished training", why: "Training doesn't remove the need for a mentor." }] },
      { id: "f5", lesson: "tools", prompt: "Why are gloves off at the drill press?", explain: "Skin may slip free. A glove winds around the bit.",
        options: [{ text: "The bit can grab a glove and pull your hand in", correct: true }, { text: "Gloves make it hard to feel how hot the part is", why: "The main danger is being pulled into the bit." }, { text: "Glove fibers can dull the cutting edge of the bit", why: "The bit isn't what we're protecting." }] },
      { id: "f6", lesson: "tools", prompt: "The cut is done and the blade is slowing down. When can you grab the part?", explain: "A coasting blade still cuts.",
        options: [{ text: "After the blade has fully stopped", correct: true }, { text: "As soon as you let go of the trigger", why: "The blade keeps spinning after the power is off." }, { text: "Once it is slow enough to see the teeth", why: "Even a slow blade can cut you badly." }] },
      { id: "f7", lesson: "tools", prompt: "A guard is missing from the grinder. What do you do?", explain: "No guard means no use, until it is repaired.",
        options: [{ text: "Don't use it. Take it out of service and tell a mentor", correct: true }, { text: "Use it carefully while standing to one side", why: "The guard is there for the moment when care isn't enough." }, { text: "Use it for small parts only until the guard turns up", why: "Small parts put your fingers even closer to the wheel." }] },
      { id: "f8", only: "FRC", lesson: "robot", prompt: "Before working on a pneumatic system, what do you check?", explain: "Stored air can fire a cylinder even with the battery out.",
        options: [{ text: "The air is vented and every gauge reads zero", correct: true }, { text: "The compressor is off and the battery is unplugged", why: "Pressure can still be stored in the tanks." }, { text: "The regulator is turned down to low pressure", why: "Low pressure can still move a cylinder. It must be zero." }] },
      { id: "f8b", only: "FTC", lesson: "robot", prompt: "What is the right way to cut power before a repair?", explain: "The switch alone still leaves a connected battery.",
        options: [{ text: "Turn off the main switch and unplug the battery", correct: true }, { text: "Press stop on the Driver Station and wait", why: "The robot still has power and could be started again." }, { text: "Unplug the motor closest to where you're working", why: "Everything else on the robot is still live." }] },
      { id: "f9", lesson: "robot", prompt: "The battery is out, but an elevator is still raised. Is it safe to reach underneath?", explain: "Gravity and springs don't need a battery.",
        options: [{ text: "No. It could still fall, so lower it first", correct: true }, { text: "Yes, because nothing can move without power", why: "Raised parts and stretched springs hold energy of their own." }, { text: "Yes, if the motors are in brake mode", why: "Brake mode only slows a motor. It won't reliably hold a load." }] },
      { id: "f10", lesson: "robot", prompt: "You're about to enable the robot on blocks to test a wheel. What comes first?", explain: "People can only stay clear if they know it's about to move.",
        options: [{ text: "Check that everyone is clear with glasses on, and call it out", correct: true }, { text: "Enable it briefly to see whether the wheel works", why: "Even a quick test can catch someone's hand." }, { text: "Ask one person to hold the robot steady by the frame", why: "That puts hands right next to moving parts." }] },
      { id: "f11", lesson: "battery", prompt: "How should you carry a battery?", explain: "Pulling on the wires can damage a terminal and cause a leak or a short.",
        options: [{ text: "By the case, never by the wires", correct: true }, { text: "By the wires, as long as the plug is covered", why: "The wires and terminals aren't made to hold the weight." }, { text: "By the connector, held well away from your body", why: "The connector isn't a handle either." }] },
      { id: "f12", lesson: "battery", prompt: "Why do we keep battery terminals covered?", explain: "Metal across both terminals is a short circuit. It gets hot fast.",
        options: [{ text: "Metal touching both could cause a short circuit", correct: true }, { text: "Dust on the terminals makes it charge slowly", why: "Dust isn't the danger. A short circuit is." }, { text: "The charge leaks into the air when they're bare", why: "Air doesn't drain a battery like that." }] },
      { id: "f13", only: "FRC", lesson: "battery", prompt: "Battery acid splashes on a teammate's arm. What is the first step?", explain: "Water first, right away. Then medical treatment.",
        options: [{ text: "Flush the skin with lots of water", correct: true }, { text: "Rub baking soda onto the skin", why: "Baking soda is for spills on surfaces. Skin gets water, and lots of it." }, { text: "Wipe it off with a dry shop towel", why: "That spreads the acid and wastes time." }] },
      { id: "f13b", only: "FTC", lesson: "battery", prompt: "Which battery is safe to keep using?", explain: "Cracks, swelling, leaks and drops all mean set it aside.",
        options: [{ text: "One with an intact case and covered connector", correct: true }, { text: "One that is a little swollen but still charges", why: "Swelling means the pack is damaged." }, { text: "One that was dropped but shows no crack", why: "Damage can be hidden. A mentor should decide." }] },
      { id: "f14", lesson: "battery", prompt: "A battery is on fire. Who should try to put it out?", explain: "Everyone else leaves, stays out of the smoke, and gets help.",
        options: [{ text: "Only someone trained, and only if it is very small", correct: true }, { text: "Whoever is standing closest to the extinguisher", why: "Being close doesn't make it safe. The smoke is toxic." }, { text: "The student who was last using the battery", why: "Nobody has to fight a fire because it was their battery." }] },
      { id: "f15", lesson: "speakup", prompt: "A clamp slips and a part flies past someone. Nobody is hurt. What now?", explain: "A near miss is a free warning. Report it.",
        options: [{ text: "Report it as a near miss, so it can be fixed", correct: true }, { text: "Tighten the clamp and carry on working", why: "Next time it could hit someone. The team needs to know." }, { text: "Mention it only if it happens a second time", why: "The second time might be an injury." }] },
      { id: "f16", lesson: "speakup", prompt: "You need more outlets in the pit. What is OK?", explain: "One strip, straight to the wall outlet.",
        options: [{ text: "One power strip plugged into the wall outlet", correct: true }, { text: "Two power strips, one plugged into the other", why: "That is daisy chaining, and it can overload." }, { text: "A power strip on the end of an extension cord", why: "FIRST lists this as an overload risk too." }] },
      { id: "f17", lesson: "speakup", prompt: "Who can stop work that looks unsafe?", explain: "You don't need a title, and you don't need to be certain.",
        options: [{ text: "Anyone on the team, including a first-day rookie", correct: true }, { text: "Only mentors and the Safety Captain", why: "They may not be looking. You are." }, { text: "Only the students working on that task", why: "People outside the task often see the hazard first." }] },
      { id: "f18", lesson: "speakup", prompt: "What happens after three safety violations in one season?", explain: "It's in the agreement every student signs.",
        options: [{ text: "You're asked to redo safety training", correct: true }, { text: "You're moved to a non-technical subteam", why: "The agreement asks for retraining, not a move." }, { text: "You miss the next competition", why: "That isn't what the agreement says." }] }
    ]
  }
};
