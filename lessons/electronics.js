// Electronics, Sensors and Wiring (FRC)
// Wire sizes are the long-standing FRC minimums (R622 in the 2026 manual). The page gives no year on purpose,
// so check them against each new manual and change them only if the rule changes.
// PDH wire and strip sizes: docs.revrobotics.com/ion-control/pdh. WAGO 221 ratings (UL): wago.com.
// Systemcore connectors and pins: downloads.limelightvision.io/documents/systemcore_datasheet.pdf (December 2026).
// Plug photos: REV, CTR Electronics, FRCElectrical.org and WPILib, credited where they appear.
// Crimp colors: kleintools.com ratcheting crimper 3005CR.
window.TRAINING_LESSON = {
  certificateTitle: "FRC Electronics, Sensors & Wiring",
  goals: [
    "Trace power from the battery to a motor.",
    "Match wire size to breaker size.",
    "Make crimped and WAGO connections that survive a match.",
    "Know the connectors on the PDH and the Systemcore.",
    "Route, protect and label wires so that anyone can fix them.",
    "Choose the right sensor for a job.",
    "Troubleshoot in an order that finds the problem quickly."
  ],

  lessons: [
    {
      id: "power", title: "Where the power goes", minutes: 6,
      blocks: [
        { type: "text", html: "<p>First meet the main parts. Then follow the power through them.</p>" },
        { type: "cards", items: [
          { title: "Battery", image: "Components/battery.jpg", alt: "12-volt FRC battery", html: "12 volts, and enough current to be dangerous." },
          { title: "Main breaker", image: "Components/main-breaker.png", alt: "Main breaker", html: "The robot's off switch. It must be easy to reach." },
          { title: "Power distribution", image: "Components/pdps.png", alt: "Power distribution devices", html: "Splits the power into protected circuits." },
          { title: "Robot controller", image: "Components/controllers.png", alt: "The older gray roboRIO above the black Systemcore", html: "Runs our code. This is the <strong>Systemcore</strong>, at the bottom. It replaced the roboRIO, at the top." },
          { title: "Radio", image: "Components/radio.png", alt: "Robot radio", html: "Links the robot to the field and the Driver Station." },
          { title: "Motor controllers", image: "Components/motor-controllers.png", alt: "Several motor controllers", html: "Give each motor the power that our code asks for." }
        ] },
        { type: "text", html: "<h3>Follow the power</h3><p>Everything starts at the battery and passes through the main breaker. After that, the power distribution splits it into separate circuits, each with its own breaker. If you can trace this path, you can find most problems.</p><p class=\"lesson-chain\">Battery → Main breaker → Power distribution → Breaker → Motor controller → Motor</p>" },
        { type: "image", wide: true, src: "Electrical-Power-Path-Flow-Chart.png", alt: "Flow chart of the robot's power. The battery feeds the main breaker and the power distribution hub. From there, arrows go to the radio, the Systemcore, a pneumatic hub, a sensor, and a SPARK MAX that runs a NEO motor", caption: "Motors get their power from a motor controller, and never straight from the power distribution. Systemcore photo: <a href=\"https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-introduction.html\" target=\"_blank\" rel=\"noopener\">WPILib</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>." },
        { type: "text", html: "<h3>Follow the messages</h3><p>The controllers talk to each other on the <strong>CAN bus</strong>: one pair of twisted yellow and green wires that runs from device to device. Every device of the same type needs its own ID number.</p>" },
        { type: "order", id: "power-1", prompt: "Put the power path in order.",
          steps: [
            "Battery",
            "Main breaker",
            "Power distribution",
            "Branch circuit breaker",
            "Motor controller",
            "Motor"
          ],
          hint: "Everything has to pass through the main shutoff before it splits.", explain: "When a motor is dead, walk this path until the power stops." },
        { type: "question", id: "power-2", prompt: "One motor is dead and everything else works. Where do you look first?",
          options: [
            { text: "Its breaker, wires and controller", correct: true },
            { text: "The battery and the main breaker", why: "If they had failed, everything would be off." },
            { text: "The radio", why: "The other motors are getting commands just fine." }
          ], explain: "Start where that motor's path splits off from the rest." }
      ]
    },
    {
      id: "wire", title: "Wire size and breakers", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Wire size is given in <strong>AWG</strong>. A <strong>smaller number means a thicker wire</strong>. Thicker wire carries more current without getting hot.</p>" },
        { type: "image", wide: true, src: "AWG-FRC.png", alt: "Chart of wire sizes used in FRC, drawn from thickest to thinnest: 6 AWG, 10 to 12 AWG, 16 to 18 AWG and 22 to 24 AWG, with what each is used for", caption: "The wires we use most, from thickest to thinnest." },
        { type: "text", html: "<h3>The smallest wire allowed for each breaker</h3>" },
        { type: "cards", items: [
          { title: "31–40 A breaker", html: "At least 12 AWG" },
          { title: "21–30 A breaker", html: "At least 14 AWG" },
          { title: "6–20 A breaker", html: "At least 18 AWG" },
          { title: "Battery to main breaker to power distribution", html: "At least 6 AWG" }
        ] },
        { type: "note", title: "Check this year's manual", html: "<p>These are the usual FRC minimums. A thicker wire is always fine. Rules can change, so confirm the sizes in the current game manual before you wire and again before inspection.</p>" },
        { type: "question", id: "wire-1", prompt: "Why does the wire have to match the breaker?",
          options: [
            { text: "The breaker has to trip before the wire overheats", correct: true },
            { text: "A thicker wire makes the motor run faster", why: "It wastes a little less voltage, but that isn't why." },
            { text: "The breaker won't fit on the wrong size of wire", why: "It may fit perfectly well. That's the danger." }
          ], explain: "The breaker protects the wire." },
        { type: "sort", id: "wire-4", prompt: "Which wire would you reach for?", bins: ["6 AWG", "12 AWG", "18 AWG", "22 AWG"],
          items: [
            { text: "Battery to the main breaker", bin: 0, why: "All of the robot's current goes through it." },
            { text: "A drive motor's controller on a 40 A breaker", bin: 1, why: "31–40 A needs at least 12 AWG." },
            { text: "Power for the radio", bin: 2, why: "It uses little current, but it must never come loose." },
            { text: "The CAN bus", bin: 3, why: "It carries messages, not power." }
          ], explain: "More current needs a thicker wire, and a thicker wire has a smaller number." }
      ]
    },
    {
      id: "connect", title: "Making connections", minutes: 14,
      blocks: [
        { type: "text", html: "<p>Most electrical failures in a match are bad <strong>connections</strong>, not bad parts. A robot shakes, crashes and gets repaired in a hurry, so every joint has to hold.</p><p>You'll use three kinds: <strong>crimped</strong> metal terminals, <strong>WAGO</strong> lever connectors and <strong>plugs</strong> made for one device.</p>" },
        { type: "cards", big: true, items: [
          { title: "Crimped terminals", image: "connectors/crimped-terminals.jpg", alt: "Six quick-disconnect terminals, three female and three male, with red, blue and yellow-green sleeves", html: "A metal barrel, squeezed onto the wire for good. Strong and small. You need the right tool, and you can't reuse one." },
          { title: "WAGO 221 lever connectors", image: "connectors/wago.jpg", alt: "Three wires joined by clear WAGO 221 inline connectors with orange levers", html: "Lift the lever, push in the wire, close the lever. No tool, easy to undo, and you can see the wire inside. We use these a lot." },
          { title: "Battery plug", image: "connectors/anderson-connector.jpg", alt: "A blue Anderson SB50 connector with thick red and black wires that end in crimped ring terminals", html: "An Anderson SB50 connects the battery. Its thick wires end in crimped <strong>ring</strong> terminals, which bolt on." },
          { title: "CAN plugs", image: "connectors/can-connectors.jpg", alt: "Twisted yellow and green CAN wires in two black 2-pin plugs and one white 4-pin plug", html: "Small plugs for the yellow and green signal wires. They carry messages, not power, and they pull out easily if nothing holds them." }
        ] },

        { type: "text", html: "<h3>Crimped metal barrels</h3><p>The plastic sleeve is only insulation. The <strong>metal barrel</strong> inside it does the work. A good crimp squashes the barrel and the strands together so tightly that they act like one piece of metal.</p><p>The sleeve's color tells you the wire size:</p><p class=\"lesson-chain\">Red: 22–16 AWG<br>Blue: 16–14 AWG<br>Yellow: 12–10 AWG</p>" },
        { type: "cards", items: [
          { title: "Ring", html: "A closed loop that a screw goes through. It can't slip off. Use it for the battery and the main breaker." },
          { title: "Fork", html: "An open loop, so you only loosen the screw. Quicker than a ring, but it can slide out if the screw loosens." },
          { title: "Quick-disconnect", html: "A flat tab that slides into a socket. Good for switches and parts that you swap." },
          { title: "Butt splice", html: "A tube that joins two wires end to end, for good. Cover it with heat shrink." },
          { title: "Ferrule", html: "A thin tube on the end of a stranded wire. It keeps the strands together inside a terminal block." }
        ] },
        { type: "posters", items: [
          { image: "crimping.png", alt: "Three steps of a crimp: push the stripped wire into the barrel, squeeze the barrel, and the finished crimp", html: "Push the bare wire all the way into the barrel. Squeeze the <strong>metal</strong>, not just the plastic, with a ratcheting crimper and the right size of slot. Then pull on it, hard." }
        ] },
        { type: "text", html: "<h3>Strip the right length</h3><p>Each connector needs its own <strong>strip length</strong>. Too short, and the connector grips the insulation or only a few strands. Too long, and bare wire sticks out where it can short.</p><p>Use the matching slot on the stripper. If you cut any strands, cut the end off and start again.</p>" },
        { type: "image", src: "stripping-lengths.png", alt: "Two wires with their insulation removed, one with a short strip length and one with a longer strip length" },
        { type: "order", id: "wire-2", prompt: "Make a good connection.",
          steps: [
            "Unplug the battery",
            "Pick a terminal that fits the wire and the screw",
            "Strip only as much insulation as you need",
            "Crimp the metal barrel with the right die",
            "Tug it firmly",
            "Label both ends"
          ],
          hint: "Safety comes first, and the label comes last.", explain: "If it fails in your hand, it would have failed in a match." },

        { type: "text", html: "<h3>WAGO lever connectors</h3><p>A spring inside clamps the bare wire against a metal bar. It works with stranded wire, which is why we like them for robots.</p>" },
        { type: "list", numbered: true, title: "Use one well", items: [
          "Strip about <strong>11 mm</strong> (just under ½ inch). The length is printed on the connector.",
          "Keep the strands straight. Don't twist them tight, and <strong>don't tin them with solder</strong>.",
          "Lift the lever all the way, and push the wire in until it stops.",
          "Close the lever until it clicks.",
          "Look through the clear side. The bare wire should reach the end, with no stray strands and no insulation under the clamp.",
          "Pull on the wire. Then secure it nearby, so that the connector doesn't carry the strain."
        ] },
        { type: "note", warning: true, title: "Check the rating before you use one for a motor", html: "<p>WAGO connectors come in different sizes. The common small 221 is rated for <strong>20 A</strong> and takes wire up to 12 AWG. The bigger one is rated for <strong>30 A</strong> and takes up to 10 AWG. Compare that with the circuit's breaker, and check this year's rules. If you aren't sure, ask an electrical mentor.</p>" },
        { type: "order", id: "connect-1", prompt: "Join two wires with a WAGO.",
          steps: [
            "Unplug the battery",
            "Check that the WAGO is rated for the wire and the current",
            "Strip each wire to the length printed on the WAGO",
            "Lift the lever and push the wire in until it stops",
            "Close the lever",
            "Look through the clear side for stray strands",
            "Pull on each wire"
          ],
          hint: "Power off first. Check the part before you cut anything, and test it at the end.", explain: "The pull test takes two seconds. Do it on every wire, every time." },

        { type: "text", html: "<h3>The REV Power Distribution Hub (PDH)</h3><p>The PDH has WAGO-style terminals built in, so there are no screws to shake loose. But not every terminal is the same size. Match the wire and the strip length to the one you're using.</p>" },
        { type: "image", src: "5041/kuruk-pdh.jpg", alt: "REV Power Distribution Hub with orange WAGO levers, numbered channels and a CAN terminator switch", caption: "The power distribution hub on Kuruk. Each channel has a number. Big levers at the bottom take the battery wires." },
        { type: "question", id: "power-3", prompt: "Look at the photo. What do the yellow and green levers near the top connect?",
          options: [
            { text: "The CAN bus", correct: true },
            { text: "The battery", why: "That's the two big levers, marked + and −." },
            { text: "A motor", why: "Motors get power from the red and black numbered channels." }
          ], explain: "Yellow is CAN High, and green is CAN Low. The switch below it turns the end-of-line terminator on." },
        { type: "cards", items: [
          { title: "Battery input", html: "Two big levers. <strong>6 AWG</strong> from the main breaker. Strip about ¾ inch." },
          { title: "High-current channels", html: "Numbered levers for motor controllers, with breakers up to 40 A. They take 24–8 AWG. Strip about ½ inch." },
          { title: "Low-current channels", html: "Smaller terminals for the radio, Systemcore and sensors, up to 15 A. Strip about ⅓ inch." },
          { title: "CAN", html: "Small terminals for the yellow and green wires, 26–14 AWG. Strip about ⅓ inch." }
        ] },
        { type: "list", title: "Common mistakes on the PDH", items: [
          "A breaker that isn't pushed in all the way. It can shake loose, or never connect.",
          "A lever closed on the insulation instead of the bare wire.",
          "Red and black swapped. Check twice before you plug in the battery. It can destroy a controller.",
          "Bare wire showing outside the terminal."
        ] },

        { type: "text", html: "<h3>The Systemcore</h3><p>Systemcore uses small plugs that <strong>click</strong> into place, instead of bare wires in a terminal. Every port is labeled, and so is every pin. Find the port names in the photo, then match them to the plugs below.</p>" },
        { type: "image", wide: true, src: "connectors/systemcore.jpg", alt: "The Systemcore from above. Along the top: PWR/BRIDGE, LINK and five CAN ports, S0 to S4. Along the bottom: RSL, six Smart I/O ports and four USB ports. At the right: Ethernet and two I2C ports", caption: "Early test units had different power and CAN connectors, so some pictures online won't match yours. Photo: <a href=\"https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-introduction.html\" target=\"_blank\" rel=\"noopener\">WPILib</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>." },
        { type: "cards", big: true, items: [
          { title: "Power: Micro-Fit+, 4 pins", image: "connectors/micro-fit.jpg", alt: "A black 2 by 2 Micro-Fit+ plug with a side latch. Yellow and green CAN wires and red and black power wires come out of it", html: "Goes in <strong>PWR/BRIDGE</strong>. Red and black carry power, and yellow and green carry CAN. It's the plug on the left, with the long latch. A power cable comes in the box with the Systemcore. Photo: <a href=\"https://www.revrobotics.com/rev-11-8020/\" target=\"_blank\" rel=\"noopener\">REV Robotics</a>." },
          { title: "CAN: Molex SL, 2 pins", image: "connectors/systemcore-can.jpg", alt: "Five twisted pairs of wires, each plugged into a CAN port on a Systemcore", html: "Goes in <strong>S0 to S4</strong>, five separate CAN buses. <strong>H/Y</strong> is CAN High, yellow. <strong>L/G</strong> is CAN Low, green. These cables use a different color for High on each bus, so you can tell them apart. Photo: <a href=\"https://store.ctr-electronics.com/products/8-pack-dupont-adapter-cable-set\" target=\"_blank\" rel=\"noopener\">CTR Electronics</a>." },
          { title: "Smart I/O: Molex SL, 3 pins", image: "connectors/molex-sl.jpg", alt: "Two halves of a 3-pin Molex SL connector. Each has a latch on top", html: "Goes in <strong>SMART I/O 0 to 5</strong>, for switches, encoders and other sensors. The pins are <strong>S</strong> for signal, <strong>+</strong> for 3.3 volts and <strong>−</strong> for ground. The left half extends a cable. The right half plugs into the port. Photo: <a href=\"https://frcelectrical.org/Making-Connections/\" target=\"_blank\" rel=\"noopener\">FRCElectrical.org</a>." },
          { title: "CAN adapter cable", image: "connectors/can-adapter.jpg", alt: "A short twisted yellow and green cable with a 2-pin Molex SL plug on one end and a black plug with two bare pins on the other", html: "Many motor controllers and sensors have older CAN plugs. This joins them to the Systemcore. The Molex SL end, lower left, goes in the Systemcore. The other end doesn't latch, so clip it or tape it. Photo: <a href=\"https://store.ctr-electronics.com/products/8-pack-dupont-adapter-cable-set\" target=\"_blank\" rel=\"noopener\">CTR Electronics</a>." }
        ] },
        { type: "cards", items: [
          { title: "I2C: Molex SL, 4 pins", image: "connectors/port-i2c.jpg", alt: "Close view of the two I2C ports, with pins marked C, D, plus and minus", html: "For sensors such as a color sensor. The pin order isn't the same as on a roboRIO, so check an old cable before you use it. Photo: <a href=\"https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-introduction.html\" target=\"_blank\" rel=\"noopener\">WPILib</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>." },
          { title: "Robot light: Molex SL, 2 pins", image: "connectors/port-rsl.jpg", alt: "Close view of the RSL port, with pins marked plus and minus", html: "The <strong>RSL</strong> port runs the orange robot signal light. Its plug is the same size as a CAN plug, so read the label first. Photo: <a href=\"https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-introduction.html\" target=\"_blank\" rel=\"noopener\">WPILib</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>." }
        ] },
        { type: "list", title: "Handle them with care", items: [
          "Press the latch, and pull the <strong>plug</strong>. Never pull the wires.",
          "A plug only fits one way. If it won't go in, turn it over. Don't force it.",
          "Molex SL pins need their own crimper. A crimper for red and blue terminals won't work. Use a finished cable when you can.",
          "On a <strong>SPARK MAX</strong>, the CAN port is a small white 4-pin plug called JST-PH."
        ] },
        { type: "question", id: "connect-4", prompt: "You're making a CAN cable for port S1. Which pin gets the yellow wire?",
          options: [
            { text: "The one marked H/Y", correct: true },
            { text: "The one marked L/G", why: "That's CAN Low, for the green wire." },
            { text: "Either one, since CAN works both ways", why: "Swap High and Low, and nothing on that bus will talk." }
          ], explain: "H/Y means High, yellow. L/G means Low, green." },
        { type: "sort", id: "connect-2", prompt: "Which connection would you use?", bins: ["Crimped ring", "WAGO or PDH lever", "Latching plug"],
          items: [
            { text: "Battery wire onto the main breaker's bolt", bin: 0, why: "A bolt needs a ring, so that it can't slip off." },
            { text: "A motor controller's power wires into the PDH", bin: 1, why: "The PDH has levers built in." },
            { text: "A limit switch into the Systemcore", bin: 2, why: "Smart I/O uses a 3-pin Molex SL plug." },
            { text: "Making a sensor's power wire longer, with parts you can undo", bin: 1, why: "An inline WAGO does this without a tool." }
          ], explain: "The device usually decides for you. Look at what it has before you cut the wire." },
        { type: "question", id: "connect-3", prompt: "You close a WAGO lever and pull. The wire slides out. What's the most likely reason?",
          options: [
            { text: "It wasn't stripped long enough, or wasn't pushed all the way in", correct: true },
            { text: "The wire should have been coated with solder first", why: "Solder makes it hold worse. It slowly flattens under the clamp." },
            { text: "WAGO connectors can't be used with stranded wire", why: "They can. That's a big reason we use them." }
          ], explain: "Cut a fresh end, strip it to the printed length, and try again." },
        { type: "sort", id: "wire-3", prompt: "Good practice or trouble?", bins: ["Good", "Trouble"],
          items: [
            { text: "Stranded wire on a moving arm", bin: 0, why: "It bends without breaking." },
            { text: "18 AWG wire on a 40 A breaker", bin: 1, why: "It could overheat before the breaker trips." },
            { text: "A crimp that slides off when you tug it", bin: 1, why: "Redo it." },
            { text: "Battery terminals that are fully covered", bin: 0, why: "Covered terminals can't short out." },
            { text: "A few cut strands from stripping too deep", bin: 1, why: "Fewer strands carry less current. Strip it again." }
          ], explain: "Most electrical failures in a match are bad connections, not bad parts." },
        { type: "links", title: "Look it up", items: [
          { text: "REV: wiring the Power Distribution Hub", url: "https://docs.revrobotics.com/ion-control/pdh/gs/wiring" },
          { text: "WPILib: wiring best practices", url: "https://frcdocs.wpilib.org/en/stable/docs/hardware/hardware-basics/wiring-best-practices.html" },
          { text: "FIRST: control system update, with the new connectors", url: "https://community.firstinspires.org/control-system-update-first-tech-challenge-edition" },
          { text: "Limelight: Systemcore datasheet, with every port and pin (PDF)", url: "https://downloads.limelightvision.io/documents/systemcore_datasheet.pdf" }
        ] }
      ]
    },
    {
      id: "route", title: "Route, protect and label", minutes: 7,
      blocks: [
        { type: "cards", items: [
          { title: "Too tight", image: "Wiring/slack-tight.png", alt: "A wire pulled too tight", html: "It pulls on the connector as the arm moves." },
          { title: "Just right", image: "Wiring/slack-controlled.png", alt: "A wire with controlled slack", html: "There's enough for full motion, and it's guided." },
          { title: "Too loose", image: "Wiring/slack-loose.png", alt: "A wire with too much slack", html: "It will find a chain to get caught in." }
        ] },
        { type: "list", title: "Protect it", items: [
          "Keep wires away from chains, gears, wheels and sharp edges.",
          "Put a <strong>grommet</strong> wherever a wire goes through a hole.",
          "Use <strong>split loom or sleeve</strong> where wires could rub.",
          "Use <strong>cable chain</strong> on elevators and arms.",
          "Don't crush CAN wires with a tight zip tie."
        ] },
        { type: "text", html: "<h3>Label it and write it down</h3><p>Label both ends of every important wire, and keep three lists: <strong>CAN IDs</strong>, <strong>breakers</strong> and <strong>sensor ports</strong>. Use the same names in the code. When the robot changes, the labels and lists change the same day.</p>" },
        { type: "image", wide: true, src: "Power-Path-Wire-Label-Example.png", alt: "Power wires from the power distribution hub to a SPARK MAX to a NEO motor. Each wire has the label PDP16, MC2, Intake at both ends", caption: "One circuit, labeled from end to end." },
        { type: "text", html: "<h3>Read the label</h3><p class=\"lesson-chain\">PDP16 &gt; MC2 &gt; Intake</p><p><strong>PDP16</strong> is breaker slot 16 on the power distribution. <strong>MC2</strong> is the motor controller with CAN ID 2. <strong>Intake</strong> is the motor's job. Every wire in the circuit has the same label, so you can pick up either end and know where the other one goes.</p>" },
        { type: "image", wide: true, src: "CAN-Wire-Label-Example.png", alt: "CAN wires from the Systemcore to motor controller 2 and on to motor controller 3. Each section has a label at both ends, such as SC to MC2", caption: "CAN wires go from device to device, so each section gets its own label. SC is the Systemcore." },
        { type: "image", wide: true, src: "Wire-Label-Examples.png", alt: "Wiring table with columns for device, CAN ID, breaker, connected devices and labels", caption: "The labels match one wiring table. Keep it with the robot." },
        { type: "question", id: "route-5", prompt: "You find a loose wire with the label <strong>PDP15 &gt; MC1 &gt; Drive2</strong>. Where does it belong?",
          options: [
            { text: "In the circuit from breaker slot 15, through controller 1, to drive motor 2", correct: true },
            { text: "In the circuit from breaker slot 1, through controller 15, to drive motor 2", why: "The number after PDP is the breaker slot." },
            { text: "On the CAN bus, between motor controller 1 and motor controller 2", why: "CAN labels name two devices. This one names a breaker and a motor." }
          ], explain: "Breaker, controller, motor. Read it left to right, just like the power." },
        { type: "question", id: "route-1", prompt: "You're running wires through a hole in an aluminum plate. What do you add?",
          options: [
            { text: "A grommet", correct: true },
            { text: "Electrical tape around the wire", why: "It wears through quickly at a sharp edge." },
            { text: "More slack, so that they can move", why: "Moving against the edge is what cuts them." }
          ], explain: "Bare metal edges cut insulation, and then the wire shorts to the frame." },
        { type: "text", html: "<h3>Kuruk's CAN list</h3>" },
        { type: "code", code: "ID       What                        Name in the code\n1-4      Shooter motors              Shooter\n5-6      Feeder motors               ShooterIntake\n7        Intake roller               FuelIntake\n8-9      Intake arm, left and right  FuelIntakeArm\n10-13    Drive motors                FL, BL, FR, BR\n14-17    Steering motors             FL, BL, FR, BR\n18-21    Wheel angle encoders        FL, BL, FR, BR\n30       Climber                     Climber" },
        { type: "question", id: "route-2", prompt: "In the pit, the front right wheel won't steer. Which device do you look for in the REV Hardware Client?",
          options: [
            { text: "ID 16", correct: true },
            { text: "ID 12", why: "That's the front right drive motor." },
            { text: "ID 20", why: "That's its encoder. It isn't a SPARK MAX, so it's not in that app." }
          ], explain: "14 is front left, 15 is back left, 16 is front right. A list saves you from guessing." },
        { type: "question", id: "route-3", prompt: "What's good about how Kuruk's IDs are numbered?",
          options: [
            { text: "Each group is together, and the corners are always in the same order", correct: true },
            { text: "Low numbers get more power, so the shooter goes first", why: "The number is only a name." },
            { text: "They're in the order that the motors were wired", why: "That order wouldn't help anyone later." }
          ], explain: "Compare it with Ursula: her front left corner was 4, 5 and 6, but her back left was 10, 11 and 15." },
        { type: "question", id: "route-4", prompt: "You move a motor controller to a different breaker at 8 p.m. What has to happen before you leave?",
          options: [
            { text: "Update the label and the breaker list", correct: true },
            { text: "Tell the person who did the wiring", why: "They may not be in the pit when it fails." },
            { text: "Nothing, if the robot still works", why: "Tomorrow someone will trust the old label." }
          ], explain: "An old label is worse than no label." }
      ]
    },
    {
      id: "sensors", title: "Sensors", minutes: 5,
      blocks: [
        { type: "cards", items: [
          { title: "Limit switch", image: "Sensors/limit-switch.jpg", alt: "Limit switch with a metal lever and a red button", html: "Something is touching it. Good for end stops." },
          { title: "Beam break", image: "Sensors/beam-break.jpg", alt: "Pair of small black beam break sensors with wires", html: "Something is in the way. Good for “do we have the game piece?”" },
          { title: "Relative encoder", image: "Sensors/relative-encoder.jpg", alt: "REV Through Bore Encoder with a hex hole", html: "How far it has turned since it was switched on. This one can also be read as an absolute encoder." },
          { title: "Absolute encoder", image: "Sensors/absolute-encoder.jpg", alt: "Small encoder circuit board with a magnet and a twisted cable", html: "The actual angle, even after a restart." },
          { title: "Gyro", image: "Sensors/gyro.jpg", alt: "CTRE Pigeon 2.0 gyro", html: "Which way the robot is facing." },
          { title: "Camera", image: "Sensors/cameras.jpg", alt: "USB webcam and a bare camera board", html: "Where a target is." },
          { title: "Distance sensor", image: "Sensors/lidar.jpg", alt: "LIDAR-Lite laser distance sensor", html: "How far away something is, using light." }
        ] },
        { type: "note", title: "What 5041 has used", html: "<p>We've used <strong>limit switches</strong> and a <strong>navX gyro</strong>. In 2027, Systemcore has a gyro built in. The newest navX (navX3) has 2027 software. If we want to use an older navX, test it on Systemcore first.</p>" },
        { type: "sort", id: "sensors-1", prompt: "Which sensor fits?", bins: ["Limit switch", "Beam break", "Absolute encoder", "Gyro"],
          items: [
            { text: "Know the arm's angle as soon as the robot turns on", bin: 2, why: "It remembers the angle without homing." },
            { text: "Know that a game piece is inside", bin: 1, why: "The piece blocks the beam." },
            { text: "Stop the elevator at the bottom", bin: 0, why: "A switch marks the end of travel." },
            { text: "Drive straight and turn exactly 90°", bin: 3, why: "A gyro measures heading." }
          ], explain: "Pick the simplest sensor that answers the question." },
        { type: "question", id: "sensors-2", prompt: "A sensor gives good readings on the bench and random ones on the robot. What do you check first?",
          options: [
            { text: "Whether it's mounted firmly and its wire is secure", correct: true },
            { text: "Whether the code has the right formula", why: "The formula worked on the bench." },
            { text: "Whether you need a more expensive sensor", why: "The same one just worked." }
          ], explain: "A sensor that moves gives you bad data." }
      ]
    },
    {
      id: "fix", title: "Finding the problem", minutes: 6,
      blocks: [
        { type: "text", html: "<p>When a robot doesn't work, don't swap parts at random. Go from simple and central to complex and local, and <strong>change one thing at a time</strong>.</p>" },
        { type: "order", id: "fix-1", prompt: "Nothing on the robot responds. Put the checks in order.",
          steps: [
            "Is the battery charged and plugged in?",
            "Is the main breaker on?",
            "Does the robot controller have power?",
            "Does the Driver Station show communication?",
            "Are all CAN devices visible?",
            "Does the mechanism move freely by hand?"
          ],
          hint: "Follow the power first, then the communication, then the device.", explain: "It takes about a minute, and it finds most problems." },
        { type: "text", html: "<h3>Brownouts</h3><p>When many motors pull hard, the battery voltage drops. If it drops too far, the controller cuts outputs to protect itself. That's a <strong>brownout</strong>. The robot stutters, then recovers.</p>" },
        { type: "question", id: "fix-2", prompt: "The robot stutters when it accelerates and lifts at the same time. The log shows voltage dips. What do you try first?",
          options: [
            { text: "A known good battery, tight terminals and current limits", correct: true },
            { text: "A new robot controller", why: "It's doing its job by protecting itself." },
            { text: "Rewriting the autonomous code", why: "The dips come from load, not from the routine." }
          ], explain: "Low voltage starts with the battery, the connections or too much current." },
        { type: "list", title: "Before every match", items: [
          "The battery is charged and strapped in. On our team, a <strong>black plug</strong> means charged, and a red plug means uncharged.",
          "Its terminals are tight and covered.",
          "No wires are loose or hanging.",
          "Every device shows up."
        ] },
        { type: "links", title: "References", items: [
          { text: "WPILib: control system hardware", url: "https://frcdocs.wpilib.org/en/stable/docs/controls-overviews/control-system-hardware.html" },
          { text: "REV ION documentation", url: "https://docs.revrobotics.com/docs/ion" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "power", prompt: "What does the main breaker do?",
        options: [
          { text: "Shuts off all power to the robot", correct: true },
          { text: "Protects one motor", why: "That's a branch breaker." },
          { text: "Sends commands to the motors", why: "That's the robot controller." }
        ], explain: "It has to be easy to reach in an emergency." },
      { id: "f2", lesson: "power", prompt: "What is the CAN bus for?",
        options: [
          { text: "Letting devices talk to each other", correct: true },
          { text: "Carrying power to the motors", why: "Its thin wires carry only signals." },
          { text: "Connecting the robot to the field", why: "The radio does that." }
        ], explain: "If one connection comes loose, several devices can disappear." },
      { id: "f3", lesson: "power", prompt: "Two motor controllers of the same type have the same CAN ID. What happens?",
        options: [
          { text: "They conflict, and you can't trust either one", correct: true },
          { text: "They share the work evenly", why: "They need their own IDs, and code to tell them to follow." },
          { text: "The second one picks a new ID by itself at startup", why: "It doesn't happen on its own." }
        ], explain: "Every device of a type needs a unique ID." },
      { id: "f4", lesson: "wire", prompt: "Which wire is thickest?",
        options: [
          { text: "6 AWG", correct: true },
          { text: "12 AWG", why: "It's thinner than 6." },
          { text: "18 AWG", why: "This is the thinnest of the three." }
        ], explain: "A lower number means thicker." },
      { id: "f5", lesson: "connect", prompt: "How do you check a crimp?",
        options: [
          { text: "Pull on it firmly", correct: true },
          { text: "See whether the motor runs", why: "A weak crimp can still work, until it shakes." },
          { text: "Look at the plastic sleeve", why: "The sleeve can hide a bad crimp." }
        ], explain: "If you can pull it off, so can a match." },
      { id: "f15", lesson: "connect", prompt: "What do you do before you push a stranded wire into a WAGO?",
        options: [
          { text: "Strip it to the length printed on the connector", correct: true },
          { text: "Coat the strands with solder so that they stay together", why: "Solder flattens under the clamp, and the wire works loose." },
          { text: "Strip it extra long so that it's sure to reach", why: "Bare wire outside the connector can short." }
        ], explain: "Then push it in until it stops, close the lever, look and pull." },
      { id: "f16", lesson: "connect", prompt: "On a red, blue or yellow crimp terminal, what does the color tell you?",
        options: [
          { text: "Which wire sizes it fits", correct: true },
          { text: "Whether the wire is positive or negative", why: "The wire's own color tells you that." },
          { text: "How many times you can crimp it", why: "Once. Then it's done." }
        ], explain: "Red is the smallest of the three, then blue, then yellow." },
      { id: "f17", lesson: "connect", prompt: "How do you unplug a cable from the Systemcore?",
        options: [
          { text: "Release the latch and pull the plug", correct: true },
          { text: "Pull on both wires evenly until it comes out", why: "That pulls the pins out of the plug." },
          { text: "Pry it out with a small screwdriver", why: "It can crack the plug or the board." }
        ], explain: "Hold the plug, never the wires." },
      { id: "f6", lesson: "wire", prompt: "Why do robots use stranded wire?",
        options: [
          { text: "It bends many times without breaking", correct: true },
          { text: "It costs less", why: "That isn't why." },
          { text: "It carries more voltage than solid wire does", why: "Voltage isn't the difference." }
        ], explain: "Solid wire cracks when it's bent again and again." },
      { id: "f7", lesson: "route", prompt: "Where do you need a grommet?",
        options: [
          { text: "Where a wire passes through a hole in metal", correct: true },
          { text: "On every zip tie", why: "Zip ties don't need one." },
          { text: "Inside a battery connector, around the contacts", why: "It doesn't go there." }
        ], explain: "It covers the sharp edge." },
      { id: "f8", lesson: "route", prompt: "What's the right amount of slack for a wire on an arm?",
        options: [
          { text: "Enough for full motion, held in a guided path", correct: true },
          { text: "As little as possible", why: "It will pull the connector out." },
          { text: "A lot of extra, so that it can never get tight anywhere", why: "It will get caught." }
        ], explain: "Move the arm through its full range and watch the wire." },
      { id: "f9", lesson: "route", prompt: "Which list helps most when a device goes missing in code?",
        options: [
          { text: "The CAN ID list", correct: true },
          { text: "The parts order list", why: "It doesn't say how devices are connected." },
          { text: "The match schedule", why: "It won't help you here." }
        ], explain: "It tells you what to look for, and where it is." },
      { id: "f10", lesson: "sensors", prompt: "Which sensor still knows its position after the power goes off?",
        options: [
          { text: "An absolute encoder", correct: true },
          { text: "A relative encoder", why: "It counts from zero each time." },
          { text: "A limit switch", why: "It only knows whether it's pressed." }
        ], explain: "No homing needed." },
      { id: "f11", lesson: "sensors", prompt: "What does a beam break tell you?",
        options: [
          { text: "Whether something is in its path", correct: true },
          { text: "How far away something is", why: "That's a distance sensor." },
          { text: "How fast the robot is moving", why: "Encoders tell you that." }
        ], explain: "It answers yes or no." },
      { id: "f12", lesson: "fix", prompt: "What do you check first when the whole robot is dead?",
        options: [
          { text: "The battery and main breaker", correct: true },
          { text: "The code", why: "Code can't run without power." },
          { text: "Each motor controller, one by one", why: "Start with what they all share." }
        ], explain: "Start with what everything depends on." },
      { id: "f13", lesson: "fix", prompt: "What is a brownout?",
        options: [
          { text: "The voltage drops so low that outputs are cut", correct: true },
          { text: "The battery gets too hot", why: "Heat can be a problem, but that isn't a brownout." },
          { text: "A breaker trips and stays off until you reset it", why: "A brownout usually recovers in a moment." }
        ], explain: "Too much current at once pulls the voltage down." },
      { id: "f14", lesson: "fix", prompt: "Why change only one thing at a time?",
        options: [
          { text: "So you know what fixed it", correct: true },
          { text: "Because the rules require it", why: "They don't." },
          { text: "Because two changes could cancel out", why: "It's possible, but the main reason is to learn the cause." }
        ], explain: "If you change three things, you still don't know the cause." }
    ]
  }
};
