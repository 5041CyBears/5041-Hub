// Motors (FRC). Motor numbers come from REV's NEO V1.1 page:
// https://docs.revrobotics.com/brushless/neo/v1.1
window.TRAINING_LESSON = {
  certificateTitle: "FRC Motors",
  goals: [
    "Explain speed, torque, voltage, current and stall in plain words.",
    "Predict what a motor does when the load goes up.",
    "Tell brushed and brushless motors apart, and match each to a controller.",
    "Use a gear ratio to trade speed for torque.",
    "Choose a motor by starting from the job, and set limits that protect it."
  ],

  lessons: [
    {
      id: "basics", title: "What a motor does", minutes: 6,
      blocks: [
        { type: "text", html: "<p>A motor turns electrical energy into rotation. On our robot the energy takes this path:</p><p class=\"lesson-chain\">Battery → Motor controller → Motor → Gears → Mechanism</p><p>Two numbers describe what comes out of the shaft.</p>" },
        { type: "cards", big: true, items: [
          { title: "Speed", image: "motors/Angular-Velocity.png", alt: "Diagram of angular velocity on a rotating wheel", html: "How fast the shaft turns, in <strong>RPM</strong> (revolutions per minute). FRC motors spin at thousands of RPM with no load." },
          { title: "Torque", image: "motors/torque.png", alt: "Diagram of a force applied at a distance from a shaft", html: "How hard it twists, in <strong>newton-meters (N·m)</strong>. Torque is force times distance from the shaft, so a longer arm needs more torque for the same weight." }
        ] },
        { type: "text", html: "<h3>The trade</h3><p>For a given voltage, a motor can't give you top speed and top torque together. With nothing attached it spins fastest and makes almost no useful torque. Add load and it slows down while its torque rises to match. At some point it can't turn at all. That point is called <strong>stall</strong>.</p>" },
        { type: "question", id: "basics-load", prompt: "An intake roller spins freely. Then it grabs a game piece. What happens at the motor?",
          options: [
            { text: "It slows down and its torque goes up", correct: true },
            { text: "It speeds up to pull the piece in", why: "Load slows a motor. A controller has to raise the voltage to get speed back." },
            { text: "Its speed and torque both stay the same", why: "The roller now has to push on something, so the torque must rise." }
          ], explain: "More load means more torque and less speed." },
        { type: "question", id: "basics-arm", prompt: "You make an arm twice as long and hang the same weight on the end. Ignoring the arm's own weight, how much torque do you need to hold it level?",
          options: [
            { text: "Twice as much", correct: true },
            { text: "The same, because the weight didn't change", why: "The force is the same, but it now acts twice as far from the shaft." },
            { text: "Half as much, because longer arms have more leverage", why: "The leverage helps the weight, not your motor." }
          ], explain: "Torque = force × distance. Double the distance, double the torque." }
      ]
    },
    {
      id: "current", title: "Voltage, current and stall", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "Voltage", html: "The electrical push. More voltage means more speed. A 12 V battery sags when many motors pull hard at once." },
          { title: "Current", html: "How much electricity is flowing, in <strong>amps (A)</strong>. More torque takes more current, and more current makes more heat." }
        ] },
        { type: "text", html: "<h3>What stall costs</h3><p>REV lists the NEO V1.1 at about <strong>1.8 A</strong> spinning freely and <strong>105 A</strong> stalled. When it's stalled, the shaft isn't moving, so nearly all of that power becomes heat inside the motor.</p>" },
        { type: "list", title: "Where we see stall", items: [
          "A climber or elevator pushing against its hard stop.",
          "A jammed intake that is still being told to run.",
          "A drivetrain shoving a robot that won't budge.",
          "An arm with too little gear reduction, trying to hold itself up."
        ] },
        { type: "note", title: "Current limits", html: "<p>A current limit in the motor controller caps how hard the motor can pull. It protects the motor, wires and breakers, and helps keep the battery voltage from dropping so low that parts of the robot shut off. That drop is a <strong>brownout</strong>.</p>" },
        { type: "sort", id: "current-sort", prompt: "Would you expect high current or low current?", bins: ["High", "Low"],
          items: [
            { text: "Drivetrain accelerating from a stop", bin: 0, why: "Getting the whole robot moving takes a lot of torque." },
            { text: "Flywheel already at speed, with no shot", bin: 1, why: "It only has to beat friction and air drag." },
            { text: "Elevator jammed against its top stop", bin: 0, why: "That's stall: maximum torque and no motion." },
            { text: "Empty roller spinning freely", bin: 1, why: "There's almost no load, so there's little current." },
            { text: "Climber lifting the robot", bin: 0, why: "The whole robot's weight is on that motor." }
          ], explain: "Ask how hard the motor is twisting. Current follows torque." },
        { type: "question", id: "current-climber", prompt: "Your climber reaches the top and keeps running into the stop. The motor is getting hot. What is the best fix?",
          options: [
            { text: "Stop it with a limit switch or soft limit, and set a current limit", correct: true },
            { text: "Swap in a more powerful motor that can take the load", why: "A stronger motor pushes harder on the stop and may break it." },
            { text: "Tell the driver to let go of the button sooner", why: "In a match they'll be watching the robot, not the clock." }
          ], explain: "Let the robot protect itself. The driver has enough to do." }
      ]
    },
    {
      id: "types", title: "Brushed and brushless", minutes: 7,
      blocks: [
        { type: "text", html: "<p>A motor turns because magnets pull on each other. Current in a coil of wire makes that coil a magnet, and it pulls the moving part around to meet it.</p><p>But once they line up, the pull stops turning anything. So just before that happens, the current has to <strong>switch</strong> to the next coil. This happens over and over, many times each turn. It's called <strong>commutation</strong>.</p>" },
        { type: "image", wide: true, src: "motors/commutation.svg", alt: "Three steps of a simple brushless motor. Coil A is on and pulls the red end of the magnet, then coil B, then coil C", caption: "A simple brushless motor with three coils. The red end of the magnet always chases the coil that's on, and never catches it. Real motors have more coils and magnets, but the idea is the same." },
        { type: "text", html: "<h3>Who does the switching?</h3><p>In a <strong>brushed</strong> motor, the coils are on the part that spins. Small contacts called brushes press on a ring that's split into sections. As the shaft turns, the brushes touch the next section, so the motor switches itself.</p><p>In a <strong>brushless</strong> motor, the magnets spin and the coils stay still. Nothing inside does the switching. A sensor tells the <strong>motor controller</strong> where the magnets are, and the controller powers the right coils at the right moment. That's why a brushless motor can't run without its controller, and why a loose sensor cable can make it shake or stop.</p>" },
        { type: "question", id: "types-switch", prompt: "What would happen if the current stayed on the same coil the whole time?",
          options: [
            { text: "The motor would turn a little, then hold still and heat up", correct: true },
            { text: "The motor would keep turning, but only at half its speed", why: "With nothing new to chase, the magnet lines up and stays there." },
            { text: "The motor would turn faster, since nothing has to switch", why: "The switching is what keeps it turning." }
          ], explain: "The magnet lines up with the coil and stops. Current still flows, so it turns into heat." },
        { type: "cards", items: [
          { title: "Brushed", image: "motors/cim.png", alt: "CIM motor", items: ["Brushes rub on the shaft and switch the current as it turns.", "Two power wires, simple to run.", "Brushes wear out, and more energy is lost as heat.", "Usually no built-in sensor.", "Example: CIM."] },
          { title: "Brushless", image: "motors/neo.png", alt: "REV NEO motor", items: ["The motor controller switches the current electronically.", "Three power wires, plus a sensor in the motors we use.", "More power for the weight, and no brushes to wear out.", "Needs a <strong>brushless</strong> controller.", "Examples: NEO, Kraken X60."] }
        ] },
        { type: "note", warning: true, title: "Never wire a brushless motor straight to a battery", html: "<p>REV warns against this for the NEO. It needs a compatible brushless controller, set to brushless mode. The wrong setup can destroy the motor.</p>" },
        { type: "sort", id: "types-sort", prompt: "Brushed or brushless?", bins: ["Brushed", "Brushless"],
          items: [
            { text: "Has contacts that rub and wear down", bin: 0, why: "Those contacts are the brushes." },
            { text: "Has three power wires", bin: 1, why: "Each wire feeds one of three sets of coils." },
            { text: "The controller does the switching", bin: 1, why: "No brushes means the electronics have to do it." },
            { text: "A CIM motor", bin: 0, why: "The CIM is the classic FRC brushed motor." },
            { text: "A REV NEO", bin: 1, why: "NEO motors are brushless, with a built-in sensor." }
          ], explain: "Count the power wires if you aren't sure: two usually means brushed, three means brushless." },
        { type: "question", id: "types-swap", prompt: "You're replacing a CIM with a NEO. What else do you need to check?",
          options: [
            { text: "That the controller supports brushless motors and is set up for one", correct: true },
            { text: "Nothing, because the NEO fits the same bolt pattern", why: "It may bolt on, but the electrical side is different." },
            { text: "That the battery has a high enough voltage", why: "Both run on the robot's 12 V system." }
          ], explain: "Check the mounting, the shaft, the controller and the controller's settings." }
      ]
    },
    {
      id: "gearing", title: "Gearing for the job", minutes: 7,
      blocks: [
        { type: "text", html: "<p>Our motors are fast, and most mechanisms need slow and strong. A <strong>gear reduction</strong> makes the trade. With a 20:1 reduction the output turns 20 times slower with about 20 times the torque, minus a little lost to friction.</p>" },
        { type: "widget", name: "motorLab", title: "Lift a 20 N·m arm with one NEO" },
        { type: "question", id: "gearing-lab", prompt: "In the lab above, what happens to current when you raise the gear ratio?",
          options: [
            { text: "It goes down, because the motor needs less torque", correct: true },
            { text: "It goes up, because the motor spins faster", why: "It does spin faster, but current follows torque, and torque went down." },
            { text: "It stays the same, because the load is the same", why: "The arm's load is the same, but the gears share the work." }
          ], explain: "The gears multiply the motor's torque, so the motor doesn't have to twist as hard." },
        { type: "text", html: "<h3>What we use</h3><p>Most of our mechanisms have a <strong>NEO</strong>, a <strong>SPARK MAX</strong> controller and a REV <strong>MAXPlanetary</strong> gearbox. The gearbox is a stack of <strong>cartridges</strong>. Each one slows the motor down, and the ratios multiply: a 4:1 and a 5:1 make 20:1.</p>" },
        { type: "image", src: "5041/kuruk-neo-gearbox.jpg", alt: "Two NEO motors driving a flywheel shooter on our 2026 robot", caption: "NEO motors on Kuruk's shooter. A flywheel needs speed, so these are geared <strong>up</strong>, not down: the motors turn big 72-tooth gears, which spin a small 18-tooth gear 4 times faster." },
        { type: "question", id: "gearing-cartridges", prompt: "Your arm needs about 60:1. You have 3:1, 4:1 and 5:1 cartridges. What do you stack?",
          options: [
            { text: "3:1, 4:1 and 5:1", correct: true },
            { text: "5:1 and 5:1, plus a 4:1", why: "That multiplies to 100:1. The arm would be slower than you need." },
            { text: "Twelve 5:1 cartridges, because 12 × 5 is 60", why: "Ratios multiply. They don't add. Twelve would be far too much." }
          ], explain: "3 × 4 × 5 = 60. Check REV's load ratings before you stack for a heavy arm." },
        { type: "question", id: "gearing-toohigh", prompt: "So why not gear everything 200:1?",
          options: [
            { text: "The mechanism would be too slow to be useful in a match", correct: true },
            { text: "The motor would draw too much current", why: "It's the other way around: more reduction lowers the current." },
            { text: "The motor would lose power at high speed", why: "The main cost is output speed. You pay for torque with speed." }
          ], explain: "Use enough reduction for the load, then stop. Extra reduction only costs you time." },
        { type: "cards", big: true, items: [
          { title: "Geared down", image: "frcdesign/gear-reduction.jpg", alt: "A small 12-tooth gear driving a large 84-tooth gear", html: "12 teeth drive 84. Seven times slower, and about seven times the torque. Picture: <a href=\"https://www.frcdesign.org/learning-course/stage1/1b/gears/\" target=\"_blank\" rel=\"noopener\">FRCDesign.org</a>." },
          { title: "Geared up", image: "frcdesign/gear-upduction.jpg", alt: "A 48-tooth gear driving a smaller 24-tooth gear", html: "48 teeth drive 24. Twice as fast, and about half the torque. Picture: <a href=\"https://www.frcdesign.org/learning-course/stage1/1b/gears/\" target=\"_blank\" rel=\"noopener\">FRCDesign.org</a>." }
        ] },
        { type: "sort", id: "gearing-sort", prompt: "What does each one need most at the output?", bins: ["Torque", "Speed"],
          items: [
            { text: "Climber lifting the robot", bin: 0, why: "It has to lift the full weight of the robot." },
            { text: "Shooter flywheel", bin: 1, why: "The wheel's surface speed sets how far the shot goes." },
            { text: "Arm holding a game piece out level", bin: 0, why: "Weight at a distance means high torque." },
            { text: "Light intake roller", bin: 1, why: "It needs to grab quickly, and the load is small." },
            { text: "Elevator raising a manipulator", bin: 0, why: "It's lifting weight against gravity." }
          ], explain: "If it fights gravity or another robot, think torque. If it throws or grabs, think speed." }
      ]
    },
    {
      id: "choose", title: "Choosing a motor", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Start with the job, not with your favorite motor. Answer these in order:</p>" },
        { type: "list", numbered: true, items: [
          "<strong>What moves, and how heavy is it?</strong> This gives you the torque.",
          "<strong>How fast does it need to be?</strong> This gives you the output speed.",
          "<strong>What gear ratio gets you both?</strong>",
          "<strong>How will the robot know where it is?</strong> Encoder, limit switch or both.",
          "<strong>What stops it from hurting itself?</strong> Current limit, soft limits, hard stops.",
          "<strong>Is it legal, and do we have the parts?</strong> Check this year's game manual for allowed motors."
        ] },
        { type: "order", id: "choose-order", prompt: "You're designing a new arm. Put the decisions in order.",
          steps: ["Work out the load and how fast the arm should move", "Pick a motor and gear ratio that can do it", "Check that the motor is legal and that we have a controller for it", "Add an encoder and end stops", "Set current and soft limits before the first full-speed test"],
          hint: "Start with what the mechanism needs. Testing at full speed comes last.", explain: "Needs, motor and ratio, legality, sensing, protection, and only then full speed." },
        { type: "question", id: "choose-hot", prompt: "An arm works, but the motor is too hot to touch after every match. What would you look at first?",
          options: [
            { text: "The gear ratio and anything that's binding", correct: true },
            { text: "A bigger motor in the same place", why: "It may hide the problem. Find out why the load is so high first." },
            { text: "A fan pointed at the motor", why: "Cooling treats the symptom. The motor is still working too hard." }
          ], explain: "Heat comes from current, and current comes from torque. Lower the torque the motor has to make." },
        { type: "note", title: "Design it together", html: "<p>A motor choice touches mechanical, electrical and programming. Get one person from each to look at it before parts are ordered.</p>" }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "basics", prompt: "What does torque measure?", explain: "Torque is force times distance from the shaft.",
        options: [{ text: "How hard the shaft twists", correct: true }, { text: "How fast the shaft turns", why: "That's speed, in RPM." }, { text: "How much power the battery holds", why: "That's a battery measurement, not a motor output." }] },
      { id: "f2", lesson: "basics", prompt: "The load on a motor goes up and the voltage stays the same. What happens?", explain: "Speed falls as torque rises.",
        options: [{ text: "Speed goes down and torque goes up", correct: true }, { text: "Speed goes up and torque goes down", why: "That happens when load is removed." }, { text: "Speed and torque both go up", why: "At a fixed voltage, you give up one to get the other." }] },
      { id: "f3", lesson: "basics", prompt: "Which part sits between the battery and the motor and controls it?", explain: "It sets the voltage the motor gets, many times each second.",
        options: [{ text: "The motor controller", correct: true }, { text: "The gearbox", why: "The gearbox comes after the motor." }, { text: "The encoder", why: "An encoder only measures position or speed." }] },
      { id: "f4", lesson: "current", prompt: "What is stall?", explain: "Full effort, no motion, and lots of heat.",
        options: [{ text: "The motor is powered but not turning", correct: true }, { text: "The motor is turning with no load", why: "That's called free speed." }, { text: "The motor is off but still coasting", why: "It isn't powered, so it isn't stalled." }] },
      { id: "f5", lesson: "current", prompt: "Why is stall hard on a motor?", explain: "The energy has to go somewhere. Without motion, it becomes heat.",
        options: [{ text: "Current is very high, and it turns into heat", correct: true }, { text: "The shaft spins too fast for the bearings", why: "A stalled shaft isn't spinning at all." }, { text: "The voltage rises above 12 V", why: "The battery voltage tends to sag when current is high." }] },
      { id: "f6", lesson: "current", prompt: "The robot browns out when it accelerates while lifting. Which change helps most?", explain: "Less total current means less voltage sag.",
        options: [{ text: "Set current limits on the big motors", correct: true }, { text: "Raise the speed of the drive motors", why: "That asks for even more current." }, { text: "Use longer wires to the motors", why: "Longer wires waste more voltage." }] },
      { id: "f7", lesson: "types", prompt: "What switches the current in a brushless motor?", explain: "That's why the controller must be made for brushless motors.",
        options: [{ text: "The motor controller's electronics", correct: true }, { text: "Contacts that rub on the shaft", why: "That's a brushed motor." }, { text: "The gearbox on the output shaft", why: "Gears change speed and torque, not current." }] },
      { id: "f8", lesson: "types", prompt: "What is an advantage of brushless motors?", explain: "They also have no brushes to wear out.",
        options: [{ text: "More power for their weight", correct: true }, { text: "They can connect straight to the battery", why: "Never do this. They need a brushless controller." }, { text: "They work with any motor controller", why: "They need one that supports brushless motors." }] },
      { id: "f9", lesson: "types", prompt: "A motor has three thick power wires. What is it most likely to be?", explain: "Three wires feed three sets of coils.",
        options: [{ text: "Brushless", correct: true }, { text: "Brushed", why: "Brushed motors usually have two power wires." }, { text: "A servo with an extra ground", why: "Servo wires are thin, and FRC motors this size aren't servos." }] },
      { id: "f10", lesson: "gearing", prompt: "A motor turns at 5,000 RPM into a 25:1 reduction. How fast is the output?", explain: "5,000 ÷ 25 = 200.",
        options: [{ text: "200 RPM", correct: true }, { text: "2,000 RPM", why: "Divide by 25, not by 2.5." }, { text: "125,000 RPM", why: "A reduction slows the output, so divide." }] },
      { id: "f11", lesson: "gearing", prompt: "What do you give up when you add more gear reduction?", explain: "Torque up, speed down.",
        options: [{ text: "Output speed", correct: true }, { text: "Output torque", why: "Reduction raises the output torque." }, { text: "Battery voltage", why: "More reduction lowers current, so voltage sags less." }] },
      { id: "f12", lesson: "gearing", prompt: "Which mechanism would you gear for speed?", explain: "A flywheel's surface speed decides the shot.",
        options: [{ text: "A shooter flywheel", correct: true }, { text: "A climber", why: "It lifts the whole robot, so it needs torque." }, { text: "A long, heavy arm", why: "Weight at a distance needs torque." }] },
      { id: "f13", lesson: "choose", prompt: "What do you work out first when choosing a motor?", explain: "The job tells you what the motor has to do.",
        options: [{ text: "The load, and how fast it needs to move", correct: true }, { text: "Which motor has the highest top speed", why: "Top speed means little until you know the load." }, { text: "Which motor the best teams are using", why: "Their mechanism isn't yours. Start with your own needs." }] },
      { id: "f14", lesson: "choose", prompt: "Where do you confirm that a motor is allowed this season?", explain: "Rules change. Check every year.",
        options: [{ text: "The current game manual", correct: true }, { text: "Last season's robot", why: "The list can change between seasons." }, { text: "The motor maker's website", why: "They sell motors for many uses. The manual decides." }] },
      { id: "f15", lesson: "choose", prompt: "Before the first full-speed test of an arm, what should be set?", explain: "Protect the mechanism before you find its limits by accident.",
        options: [{ text: "Current limits and soft limits", correct: true }, { text: "The highest speed the motor can reach", why: "Start slow and work up." }, { text: "Nothing yet, because limits hide problems", why: "The first problem could break the arm." }] }
    ]
  }
};
