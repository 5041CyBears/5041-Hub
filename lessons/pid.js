// PID control, shared by FRC and FTC.
window.TRAINING_LESSON = {
  certificateTitle: { FRC: "FRC PID Control", FTC: "FTC PID Control" },
  goals: [
    "Say what error, setpoint and feedback mean.",
    "Describe what P, I and D each react to.",
    "Use a constant push, called feedforward, to handle gravity.",
    "Look at a graph and say what to change next.",
    "Tune one gain at a time, safely, on a real mechanism."
  ],

  lessons: [
    {
      id: "feedback", title: "Closing the loop", minutes: 6,
      blocks: [
        { type: "text", html: "<p>You could raise an elevator by running the motor for 0.8 seconds. It works until the battery gets low or the elevator is carrying a game piece. Then it stops in the wrong place, and the robot has no idea. That is <strong>open-loop</strong> control.</p>" },
        { type: "image", wide: true, src: "pid/open-loop.svg", alt: "Open loop. A plan, run for 0.8 seconds, goes to the motor, then to the elevator, and ends in a question: where is it? Nothing comes back", caption: "Open loop: a one-way street." },
        { type: "text", html: "<p><strong>Closed-loop</strong> control checks as it goes. Many times a second, the code measures where the mechanism is, compares that with where it should be, and adjusts.</p>" },
        { type: "image", wide: true, src: "pid/closed-loop.svg", alt: "Closed loop. The setpoint of 1.0 meter minus the measurement of 0.7 meters gives an error of 0.3 meters. The controller uses the error to drive the motor and the elevator. A sensor measures the elevator and sends the measurement back to the start", caption: "Closed loop: the sensor's answer goes back to the start, and around again." },
        { type: "text", html: "<p>You do this all the time. In a shower, you feel the water, compare it with what you want, turn the handle, and feel it again. With your eyes closed and your hand out of the water, you'd be open loop.</p>" },
        { type: "cards", items: [
          { title: "Setpoint", html: "Where you want it. “1.0 meter.”" },
          { title: "Measurement", html: "Where the sensor says it is. “0.7 meters.”" },
          { title: "Error", html: "Setpoint minus measurement. “0.3 meters to go.”" }
        ] },
        { type: "question", id: "feedback-error", prompt: "The setpoint is 90° and the encoder reads 110°. What is the error?",
          options: [
            { text: "−20°", correct: true },
            { text: "+20°", why: "Subtract the measurement from the setpoint: 90 − 110." },
            { text: "110°", why: "That's the measurement. Error is how far you are from the goal." }
          ], explain: "90 − 110 = −20. The minus sign tells the controller to go back the other way." },
        { type: "sort", id: "feedback-sort", prompt: "Open loop or closed loop?", bins: ["Open", "Closed"],
          items: [
            { text: "Drive forward at half power for 2 seconds", bin: 0, why: "Nothing checks how far the robot went." },
            { text: "Turn until the gyro reads 90°", bin: 1, why: "The gyro reading decides when to stop." },
            { text: "Run the intake whenever a button is held", bin: 0, why: "The driver controls it. The code doesn't measure anything." },
            { text: "Hold a flywheel at 3,000 RPM using its encoder", bin: 1, why: "The measured speed changes the motor output." }
          ], explain: "If a sensor reading changes the output, the loop is closed." },
        { type: "note", title: "Units first", html: "<p>Setpoint and measurement must use the same units. If one is in meters and the other in motor rotations, no amount of tuning will fix it.</p>" }
      ]
    },
    {
      id: "terms", title: "P, I and D", minutes: 7,
      blocks: [
        { type: "text", html: "<p>A PID controller adds up three reactions to the error. Each is multiplied by a number that you choose, called a <strong>gain</strong>.</p>" },
        { type: "image", wide: true, src: "pid/pid-structure.svg", alt: "The inside of a PID controller. The error goes to three boxes. P is kP times the error, I is kI times all the error added up, and D is kD times how fast the error is changing. The three are added together to make the output to the motor", caption: "This is what's inside the red “Controller” box from the last lesson. The same error goes three ways, and the answers are added." },
        { type: "cards", items: [
          { title: "P: right now", html: "The bigger the error, the harder it pushes. P does most of the work. Too much and it overshoots and swings." },
          { title: "I: the past", html: "Adds up error over time, so a small leftover error eventually gets a push. It can build up too much, so use it last, if at all." },
          { title: "D: the trend", html: "Reacts to how fast the error is changing. As you close in on the target, it eases off, like braking before a stop sign. Noisy sensors make it jittery." }
        ] },
        { type: "widget", name: "pidLab", title: "Tune an elevator" },
        { type: "question", id: "terms-low", prompt: "In the lab, press <strong>Low P</strong>. The elevator stops about 15 cm short and stays there. Why?",
          options: [
            { text: "The push from that small error only just balances gravity", correct: true },
            { text: "The controller turns off once it gets close enough", why: "It's still running. Its output is just too small to climb further." },
            { text: "The motor has reached its maximum output", why: "The output is only about 1.5 volts there. The limit is 12." }
          ], explain: "P needs some error to make any output. Here it takes 15 cm of error just to hold the elevator up." },
        { type: "question", id: "terms-high", prompt: "Now press <strong>Very high P</strong>. What do you see?",
          options: [
            { text: "It shoots past the target and keeps swinging", correct: true },
            { text: "It gets there fast and stops right on target", why: "Look at the end of the graph. It's still moving." },
            { text: "It moves more slowly and more carefully", why: "Higher P pushes harder, not more gently." }
          ], explain: "The push is so strong that it can't slow down in time, so it swings back and forth." },
        { type: "sort", id: "terms-sort", prompt: "Which term is it?", bins: ["P", "I", "D"],
          items: [
            { text: "Pushes harder the farther you are from the target", bin: 0, why: "P responds to the size of the error right now." },
            { text: "Grows while the mechanism is stuck", bin: 1, why: "Error keeps adding up. This is called windup." },
            { text: "Eases off as you close in quickly", bin: 2, why: "D reacts to how fast the error is shrinking." },
            { text: "Gets jumpy when the sensor is noisy", bin: 2, why: "Noise looks like fast changes, and D reacts to change." },
            { text: "Slowly removes a small leftover error", bin: 1, why: "Even a small error adds up over time." }
          ], explain: "P is the present, I is the past, and D is the trend." }
      ]
    },
    {
      id: "gravity", title: "Give it a head start", minutes: 7,
      blocks: [
        { type: "text", html: "<p>You already know that the elevator needs a constant push to hold itself up. So don't wait for an error to find that out. Add the push yourself. This is <strong>feedforward</strong>: output that you can predict without a sensor.</p><p>For an elevator, the gravity push is about the same at every height. People often call it <strong>kG</strong>. For an arm it changes with the angle: greatest when the arm is level, and zero when it points straight up or down.</p>" },
        { type: "image", wide: true, src: "pid/feedforward.svg", alt: "The closed loop again, with one more box. Feedforward, which holds up the weight, is added to the PID output just before the motor", caption: "Feedforward joins in after PID. It doesn't wait for an error." },
        { type: "text", html: "<p>Here's the lab again. Press <strong>Low P</strong> first, and remember where it stops. Then press <strong>P plus gravity</strong>.</p>" },
        { type: "widget", name: "pidLab", title: "The lab again: add gravity" },
        { type: "question", id: "gravity-lab", prompt: "In the lab above, press <strong>P plus gravity</strong>. It uses the same low P as before. What changed?",
          options: [
            { text: "It now reaches the target without overshooting", correct: true },
            { text: "It reaches the target but swings around it", why: "Swinging comes from too much P, and P is still low." },
            { text: "It still stops short, but by less", why: "Look at the error at the end. It's about zero." }
          ], explain: "kG holds the weight, so P only has to deal with what's left." },
        { only: "FRC", type: "code", code: "// Runs every loop. Position and target are both in meters.\ndouble feedback = pid.calculate(elevator.getPosition(), targetMeters);\nelevator.setVoltage(feedback + kG);" },
        { only: "FTC", type: "code", code: "// Runs every loop. Position and target are both in encoder ticks.\ndouble error = targetTicks - lift.getCurrentPosition();\ndouble power = kP * error + kG;\nlift.setPower(Range.clip(power, -1.0, 1.0));" },
        { only: "FRC", type: "note", title: "In WPILib", html: "<p><code>calculate</code> takes the measurement first, then the setpoint. Swapping them flips the sign, and the mechanism runs away from the target.</p>" },
        { only: "FTC", type: "note", title: "Built-in options", html: "<p>FTC motors can also run closed-loop control inside the hub, with <code>RUN_TO_POSITION</code> and <code>RUN_USING_ENCODER</code>. The ideas here are the same. Writing your own loop lets you add gravity and see every number.</p>" },
        { type: "question", id: "gravity-arm", prompt: "At which position does an arm need the most push to hold still?",
          options: [
            { text: "Straight out, level with the floor", correct: true },
            { text: "Pointing straight up", why: "The weight is right above the pivot, so there's almost nothing to hold." },
            { text: "The same push everywhere", why: "That's true for an elevator. An arm's leverage changes with its angle." }
          ], explain: "When it's level, the weight is as far sideways from the pivot as it can get." }
      ]
    },
    {
      id: "tune", title: "Tuning on a real robot", minutes: 7,
      blocks: [
        { type: "note", warning: true, title: "Before you enable", html: "<p>Clear the area and put safety glasses on. Have one person ready to disable. Limit the output, set soft limits and start with small moves. A sign error can drive a mechanism into its stop at full power.</p>" },
        { type: "list", title: "A tuning order that works", numbered: true, items: [
          "<strong>Fix the mechanics.</strong> Loose belts, slop and binding can't be tuned away.",
          "<strong>Check directions.</strong> Positive output should make the measurement go up.",
          "<strong>Set gravity.</strong> Raise kG until it holds still without drifting.",
          "<strong>Raise P</strong> until it's quick and just starts to overshoot.",
          "<strong>Add D</strong> only if you need to calm the overshoot.",
          "<strong>Add I</strong> only if a small error is left and nothing else fixes it.",
          "<strong>Test it</strong> with a full battery, a tired one, empty and loaded."
        ] },
        { only: "FRC", type: "text", html: "<h3>Ursula's elevator</h3><p>In 2025, Ursula's elevator used <strong>kP = 0.27</strong>, with I and D at zero. The error was in motor turns, and 1.0 is full power.</p>" },
        { only: "FRC", type: "calc", title: "What 0.27 means",
          intro: "L4 was at 180 turns. Slide the elevator up, and watch P let go.",
          inputs: [
            { id: "k", label: "kP", min: 0.01, max: 0.5, step: 0.01, value: 0.27, unit: "" },
            { id: "x", label: "Elevator is at", min: 0, max: 180, step: 0.5, value: 100, unit: "turns" }
          ],
          outputs: [
            { label: "Error", unit: "turns", digits: 1, calc: (v) => 180 - v.x },
            { label: "P asks for", unit: "% power", calc: (v) => v.k * (180 - v.x) * 100 },
            { label: "Motor gets", unit: "% power", calc: (v) => Math.min(1, v.k * (180 - v.x)) * 100 }
          ],
          say: (v) => v.k * (180 - v.x) > 1 ? "It's asking for more than 100%, so it's just at full power." : "Now it's slowing down. This is the only part where P is really in control.",
          note: "This shows P only. The real code also had a small feedforward." },
        { only: "FRC", type: "question", id: "tune-ursula", prompt: "With kP at 0.27, P asks for full power until Ursula is less than 4 turns from the target. What's the risk?",
          options: [
            { text: "She arrives fast, and has very little room to slow down", correct: true },
            { text: "She never gets enough power to move the elevator", why: "She gets full power for almost the whole trip." },
            { text: "The motor runs out of turns before it gets to L4", why: "It can turn as many times as it needs to." }
          ], explain: "A motion profile speeds up and slows down smoothly. Then P only has to fix small errors." },
        { type: "order", id: "tune-order", prompt: "Put the tuning steps in order.",
          steps: ["Fix loose or binding parts", "Check that the motor and sensor agree on direction", "Set the gravity push so it holds still", "Raise P until it is quick", "Add a little D if it overshoots", "Test with a load and a lower battery"],
          hint: "Mechanics, directions, gravity, then the gains. Testing under different conditions comes last.", explain: "Each step depends on the one before it. Change one thing at a time." },
        { type: "sort", id: "tune-graph", prompt: "You're looking at the graph. What do you try next?", bins: ["Less P or more D", "More P", "Adjust kG"],
          items: [
            { text: "It swings back and forth around the target", bin: 0, why: "Swinging means that the feedback is too strong for the damping." },
            { text: "It holds the target, but takes far too long to get there", bin: 1, why: "It needs a stronger push. Raise P." },
            { text: "With P at zero, the elevator slowly sinks", bin: 2, why: "The gravity push is a little too small." },
            { text: "With P at zero, the elevator slowly climbs", bin: 2, why: "The gravity push is a little too big." }
          ], explain: "Graph the setpoint and the measurement together. The shape tells you what to change." },
        { type: "text", html: "<h3>Two traps</h3><p><strong>Saturation.</strong> A motor has a maximum output. If it's already there, a higher gain does nothing.</p><p><strong>Windup.</strong> If the mechanism is stuck, I keeps adding up. When it comes free, it launches past the target. Limit I, or reset it when the mechanism is disabled.</p>" },
        { type: "question", id: "tune-stuck", prompt: "An elevator jams for two seconds, then breaks free and slams into the top. The controller uses P and I. What is the most likely cause?",
          options: [
            { text: "I kept growing while it was stuck", correct: true },
            { text: "P kept growing while it was stuck", why: "P only depends on the error right now. The error stayed the same." },
            { text: "The sensor lost its zero position", why: "It's possible, but windup fits this pattern exactly." }
          ], explain: "That's windup. Limit I, reset it, or leave it out." },
        { only: "FRC", type: "note", title: "Two more tools", html: "<p><strong>Motion profiles</strong> move the setpoint smoothly instead of jumping it, which is easier on elevators and arms. <strong>Continuous input</strong> tells the controller that −180° and 180° are the same place, so a turret or swerve module takes the short way around.</p>" },
        { type: "links", title: "Go deeper", items: [
          { only: "FRC", url: "https://docs.wpilib.org/en/latest/docs/software/advanced-controls/controllers/pidcontroller.html", text: "WPILib: PID control" },
          { only: "FTC", url: "https://gm0.org/en/latest/docs/software/concepts/control-loops.html", text: "Game Manual 0: control loops" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "feedback", prompt: "What makes a control loop “closed”?", explain: "Measure, compare, adjust, repeat.",
        options: [{ text: "A sensor measurement changes the output", correct: true }, { text: "The code runs inside a repeating loop", why: "Open-loop code can repeat too. The measurement is what matters." }, { text: "The motor stops when time runs out", why: "Timing alone is open loop." }] },
      { id: "f2", lesson: "feedback", prompt: "Setpoint 50 cm, measurement 42 cm. What is the error?", explain: "50 − 42 = 8.",
        options: [{ text: "8 cm", correct: true }, { text: "−8 cm", why: "It's setpoint minus measurement, not the other way around." }, { text: "92 cm", why: "Subtract. Don't add." }] },
      { id: "f3", lesson: "feedback", prompt: "The target is in meters and the encoder reads rotations. What do you do first?", explain: "Error only makes sense when both numbers use the same units.",
        options: [{ text: "Convert them to the same units", correct: true }, { text: "Tune P until the difference goes away", why: "The error would be meaningless, so the gain would be too." }, { text: "Add I to correct the difference", why: "I would add up a meaningless number." }] },
      { id: "f4", lesson: "terms", prompt: "Which term reacts to the size of the error right now?", explain: "P is the present.",
        options: [{ text: "P", correct: true }, { text: "I", why: "I adds up past error." }, { text: "D", why: "D reacts to how fast the error is changing." }] },
      { id: "f5", lesson: "terms", prompt: "What does too much P usually look like?", explain: "It can't slow down in time.",
        options: [{ text: "Overshooting and swinging around the target", correct: true }, { text: "Stopping short and staying there", why: "That's what too little P looks like when there's a load." }, { text: "Creeping slowly toward the target", why: "That's too little P." }] },
      { id: "f6", lesson: "terms", prompt: "Why can D cause trouble with a noisy sensor?", explain: "To D, noise looks like very fast motion.",
        options: [{ text: "It reacts to quick changes, and noise is quick changes", correct: true }, { text: "It adds up the noise until the output is huge", why: "Adding up over time is what I does." }, { text: "It ignores the sensor and uses the last output", why: "D uses the sensor on every loop." }] },
      { id: "f7", lesson: "terms", prompt: "Why do many teams avoid I, or add it last?", explain: "Good mechanics and feedforward often leave nothing for I to fix.",
        options: [{ text: "It can build up and cause a big overshoot", correct: true }, { text: "It makes the mechanism stop short", why: "I tends to remove leftover error, not cause it." }, { text: "It only works on drivetrains", why: "It works on anything. It's just easy to get wrong." }] },
      { id: "f8", lesson: "gravity", prompt: "What is feedforward?", explain: "It predicts. Feedback corrects.",
        options: [{ text: "Output you can predict without waiting for an error", correct: true }, { text: "Output based on how fast the error is changing", why: "That's D." }, { text: "Output that grows until the error is gone", why: "That's I." }] },
      { id: "f9", lesson: "gravity", prompt: "An elevator with only P always stops a little low. What is the best fix?", explain: "Handle the weight directly, and P can handle the rest.",
        options: [{ text: "Add a constant push to cancel gravity", correct: true }, { text: "Set the target higher than you really want", why: "It will be wrong again as soon as the load changes." }, { text: "Raise P until the gap can't be seen", why: "It shrinks the gap, but soon it starts to swing." }] },
      { id: "f10", lesson: "gravity", prompt: "Why does an arm need a different gravity push at different angles?", explain: "The weight's sideways distance from the pivot changes.",
        options: [{ text: "Its leverage changes as it swings", correct: true }, { text: "Its weight changes as it swings", why: "The weight stays the same. The leverage changes." }, { text: "The motor is weaker at some angles", why: "The motor doesn't know what angle the arm is at." }] },
      { id: "f11", lesson: "tune", prompt: "What do you do before changing any gains?", explain: "You can't tune away a loose belt.",
        options: [{ text: "Fix mechanical problems and check directions", correct: true }, { text: "Set P, I and D to the same small number", why: "Then you can't tell which one did what." }, { text: "Copy the gains from last year's robot", why: "Gains depend on the mechanism and its units." }] },
      { id: "f12", lesson: "tune", prompt: "How many gains should you change between tests?", explain: "If you change two and it improves, you don't know why.",
        options: [{ text: "One", correct: true }, { text: "Two that balance each other", why: "You won't know which one helped." }, { text: "All of them, a little at a time", why: "It's guessing, even in small steps." }] },
      { id: "f13", lesson: "tune", prompt: "The motor is already at full output and the arm is still too slow. What will raising P do?", explain: "This is saturation. Change the gearing, the load or the motor.",
        options: [{ text: "Nothing useful, because the output can't go higher", correct: true }, { text: "Speed it up a little more", why: "The motor has nothing left to give." }, { text: "Slow it down so that it's more accurate", why: "Higher P never asks for less output." }] },
      { id: "f14", lesson: "tune", prompt: "You enable the robot and the arm races away from the target. What is the most likely cause?", explain: "Disable right away, then check the signs.",
        options: [{ text: "The motor or sensor direction is reversed", correct: true }, { text: "D is set a little too low", why: "Low D causes overshoot. It wouldn't send the arm the wrong way." }, { text: "The gravity push is slightly small", why: "The arm would sag, not race away." }] },
      { id: "f15", lesson: "tune", prompt: "Which two lines should be on your tuning graph?", explain: "The gap between them is the error.",
        options: [{ text: "Setpoint and measurement", correct: true }, { text: "Battery voltage and loop time", why: "They can help, but they don't show how well it tracks." }, { text: "kP and kD", why: "Those don't change during a test." }] }
    ]
  }
};
