// FTC Scouting and Strategy
window.TRAINING_LESSON = {
  certificateTitle: "FTC Scouting & Strategy",
  goals: [
    "Collect data that helps you decide something.",
    "Watch a match the same way every time.",
    "Work out what a robot really adds.",
    "Make a match plan with your partner.",
    "Pick alliance partners who fit you."
  ],

  lessons: [
    {
      id: "why", title: "Scout to answer a question", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Scouting means watching other robots so that you can make better choices. If the data won't change a choice, don't collect it.</p>" },
        { type: "cards", items: [
          { title: "Before a match", html: "What can our partner do? What will the other side try?" },
          { title: "For alliance selection", html: "Who works well with us?" },
          { title: "For ourselves", html: "Where do we lose the most points?" }
        ] },
        { type: "sort", id: "why-1", prompt: "Will it help you make a choice?", bins: ["Yes", "No"],
          items: [
            { text: "How often their autonomous works", bin: 0, why: "You can plan around it." },
            { text: "The color of their robot", bin: 1, why: "It won't change your plan." },
            { text: "Whether they can score up high", bin: 0, why: "You could split the jobs." },
            { text: "How loudly their team cheers", bin: 1, why: "It's fun, but it isn't data." },
            { text: "How often they stop moving in a match", bin: 0, why: "It tells you the risk." }
          ], explain: "Five good facts beat 50 that nobody reads." },
        { type: "question", id: "why-2", prompt: "Your form has 40 things to fill in for each match, and people leave half of it empty. What do you do?",
          options: [
            { text: "Cut it to the few that you use", correct: true },
            { text: "Tell people to try harder", why: "They can't look down that much and still watch." },
            { text: "Fill in the gaps with guesses", why: "Bad data is worse than none." }
          ], explain: "A scout should watch the robot, not the form." }
      ]
    },
    {
      id: "watch", title: "Watch the same way", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "Pit scouting", html: "Ask the team. Good for size, drivetrain, plans. Bad for “how good is it?”" },
          { title: "Match scouting", html: "Watch and count. That's the real answer." },
          { title: "Notes", html: "Short and exact. “Lift stuck twice, up high.”" }
        ] },
        { type: "sort", id: "watch-1", prompt: "Fact or opinion?", bins: ["Fact", "Opinion"],
          items: [
            { text: "“Scored 6 pieces and missed 2.”", bin: 0, why: "You counted." },
            { text: "“Bad driver.”", bin: 1, why: "What did you see?" },
            { text: "“Stopped moving for the last 30 seconds.”", bin: 0, why: "Anyone could check it." },
            { text: "“They're awesome!”", bin: 1, why: "Say at what." },
            { text: "“Took 5 seconds to line up each time.”", bin: 0, why: "You timed it." }
          ], explain: "Write what you saw. Decide what it means later, together." },
        { type: "question", id: "watch-2", prompt: "A team tells you that they score 10 pieces per match. You've seen them play three times: 4, 5 and 3. What do you write?",
          options: [
            { text: "What they said, and what you saw, in separate boxes", correct: true },
            { text: "10, because they know their robot", why: "It may be their best ever, or in practice." },
            { text: "4, and that they lied", why: "They may have meant practice. Just record both." }
          ], explain: "Trust what happens in matches, and be nice about it." },
        { type: "question", id: "watch-3", prompt: "Two scouts watch the same robot and get 7 and 4. What do you do?",
          options: [
            { text: "Agree on what counts as a score, and watch together once", correct: true },
            { text: "Use the average", why: "One of them may be counting something different." },
            { text: "Use the higher number", why: "That's a guess." }
          ], explain: "Practice on a video before the event, so that everyone counts the same way." },
        { type: "note", title: "Be kind", html: "<p>Your notes are about robots, not people. Write as if the other team might read them.</p>" }
      ]
    },
    {
      id: "numbers", title: "What the numbers mean", minutes: 6,
      blocks: [
        { type: "text", html: "<p>One great match can fool you. Look at several, and look at how much they change.</p>" },
        { type: "code", code: "Team    Match 1   Match 2   Match 3   Match 4   Average\nRed A     40        38        42        40        40\nRed B     80        10        75        0         41" },
        { type: "question", id: "numbers-1", prompt: "You need a partner whom you can count on. Who do you pick?",
          options: [
            { text: "Red A. They score about the same each time", correct: true },
            { text: "Red B. They have the higher average", why: "By one point. They also scored 0 and 10." },
            { text: "Either one, since the averages are almost equal", why: "Look at how much they change." }
          ], explain: "Pick B if you need a big risk to win. Pick A if you need a sure thing." },
        { type: "text", html: "<h3>What does one robot add?</h3><p>The score belongs to the whole alliance. A robot with a great partner looks great. Count what <strong>that robot</strong> did.</p>" },
        { type: "question", id: "numbers-2", prompt: "A team has won all its matches. Your scouts saw that it hardly moved in two of them. What do you think?",
          options: [
            { text: "Its partners did much of the work", correct: true },
            { text: "It must be the best, since it's undefeated", why: "The record belongs to the alliance." },
            { text: "The scouts must be wrong", why: "Check the video, but trust what they saw." }
          ], explain: "Rank isn't the same as ability. Schedules can be lucky." },
        { type: "calc", title: "Which plan scores more?",
          intro: "Compare two plans over many matches.",
          inputs: [
            { id: "a", label: "Plan A: points", min: 10, max: 100, step: 5, value: 60, unit: "" },
            { id: "b", label: "Plan A: how often it works", min: 10, max: 100, step: 5, value: 50, unit: "%" },
            { id: "c", label: "Plan B: points", min: 10, max: 100, step: 5, value: 40, unit: "" },
            { id: "d", label: "Plan B: how often it works", min: 10, max: 100, step: 5, value: 90, unit: "%" }
          ],
          outputs: [
            { label: "Plan A averages", unit: "points", calc: (v) => v.a * v.b / 100 },
            { label: "Plan B averages", unit: "points", calc: (v) => v.c * v.d / 100 }
          ],
          say: (v) => v.a * v.b === v.c * v.d ? "They're even. Take the safer one." : v.a * v.b > v.c * v.d ? "Plan A scores more on average." : "Plan B scores more on average.",
          note: "If you're far behind, the risky plan may still be the right one." }
      ]
    },
    {
      id: "plan", title: "Plan and pick", minutes: 6,
      blocks: [
        { type: "order", id: "plan-1", prompt: "Plan a match.",
          steps: [
            "Look up your partner and your opponents",
            "Meet your partner and ask what works today",
            "Agree on who starts where in autonomous",
            "Split up the scoring",
            "Choose a backup, in case one robot stops"
          ],
          hint: "Look, talk, agree, split, back up.", explain: "Say it back to each other. If it takes more than 30 seconds, it's too complicated." },
        { type: "question", id: "plan-2", prompt: "You and your partner are both best at the same scoring spot. What do you do?",
          options: [
            { text: "Take turns, or have one of you do something else", correct: true },
            { text: "Both go there, and see who gets it", why: "You'd block each other." },
            { text: "Tell them that you're better, so it's yours", why: "Work it out together, using the data." }
          ], explain: "Two robots in one spot score like one." },
        { type: "question", id: "plan-3", prompt: "You're picking a partner for the playoffs. Who's best?",
          options: [
            { text: "A reliable robot that's good at what you can't do", correct: true },
            { text: "Your friends' team", why: "Friends are great. Look at the data too." },
            { text: "The team with the best-looking robot", why: "Looks don't score." }
          ], explain: "Would the two of you together beat either one plus someone else?" },
        { type: "sort", id: "plan-4", prompt: "Good reason to pick a team?", bins: ["Good reason", "Weak reason"],
          items: [
            { text: "Their autonomous fits with ours", bin: 0, why: "Both can score, and you won't crash." },
            { text: "They won an award last year", bin: 1, why: "It's a different robot now." },
            { text: "They've worked in every match today", bin: 0, why: "You can count on them." },
            { text: "They asked really nicely", bin: 1, why: "It's nice, but check the data." }
          ], explain: "Make a list of your top picks before selection starts. You have only a few seconds up there." }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "why", prompt: "What should you collect?",
        options: [
          { text: "Data that helps you make a choice", correct: true },
          { text: "Everything you can see", why: "Nobody can use all that." },
          { text: "Only the final score", why: "It hides what each robot did." }
        ], explain: "Start with the question." },
      { id: "f2", lesson: "why", prompt: "Which is most useful before a match?",
        options: [
          { text: "What your partner does well today", correct: true },
          { text: "What your partner's logo looks like", why: "It won't help you play." },
          { text: "Who won last year", why: "It's another game." }
        ], explain: "Then you can split the work." },
      { id: "f3", lesson: "watch", prompt: "What's the best source for how well a robot scores?",
        options: [
          { text: "Watching its matches", correct: true },
          { text: "Asking the team", why: "They may tell you their best." },
          { text: "Looking at the robot in the pit", why: "You can't see it score there." }
        ], explain: "Count it." },
      { id: "f4", lesson: "watch", prompt: "Which is a good scouting note?",
        options: [
          { text: "“Dropped 3 of 8 pieces.”", correct: true },
          { text: "“Needs work.”", why: "On what?" },
          { text: "“They're bad.”", why: "It's unkind, and it says nothing." }
        ], explain: "What did you see?" },
      { id: "f5", lesson: "watch", prompt: "How do you help all scouts count the same way?",
        options: [
          { text: "Practice together on a video", correct: true },
          { text: "Let each person use their own way", why: "You can't compare the numbers." },
          { text: "Use only one scout all day", why: "They'll be worn out by noon." }
        ], explain: "Agree on what counts." },
      { id: "f6", lesson: "numbers", prompt: "Why look at more than the average?",
        options: [
          { text: "It hides how much the scores go up and down", correct: true },
          { text: "It's hard to work out quickly at an event", why: "It isn't." },
          { text: "It's always wrong", why: "It's useful, but it isn't the whole story." }
        ], explain: "Steady or wild? You want to know." },
      { id: "f7", lesson: "numbers", prompt: "A robot scored 0, 90 and 0. What does that tell you?",
        options: [
          { text: "It can score a lot, but you can't count on it", correct: true },
          { text: "It scores 90", why: "It did, once." },
          { text: "It never works", why: "It did, once." }
        ], explain: "Find out why it stopped." },
      { id: "f8", lesson: "numbers", prompt: "Why isn't a team's win record enough?",
        options: [
          { text: "Partners affect it", correct: true },
          { text: "Records aren't posted", why: "They are." },
          { text: "Winning doesn't matter", why: "It does, but it's shared." }
        ], explain: "Look at what that robot did." },
      { id: "f9", lesson: "plan", prompt: "What do you agree on first with a partner?",
        options: [
          { text: "Where each robot starts and goes in autonomous", correct: true },
          { text: "What to do if you win", why: "Get there first." },
          { text: "Who has the better robot", why: "It doesn't help." }
        ], explain: "It's the easiest way to avoid a crash." },
      { id: "f10", lesson: "plan", prompt: "What makes a good playoff partner?",
        options: [
          { text: "They do well what you can't", correct: true },
          { text: "They do exactly the same as you", why: "You may get in each other's way." },
          { text: "They have the most followers", why: "It doesn't score." }
        ], explain: "Two halves that fit." },
      { id: "f11", lesson: "plan", prompt: "Your plan takes three minutes to explain. What do you do?",
        options: [
          { text: "Make it simpler", correct: true },
          { text: "Talk faster", why: "They still won't remember it." },
          { text: "Write it on your hand", why: "It's too complicated." }
        ], explain: "One sentence for each robot." },
      { id: "f12", lesson: "plan", prompt: "When do you make your pick list?",
        options: [
          { text: "Before alliance selection starts", correct: true },
          { text: "While you're standing on the field", why: "You'll have only seconds." },
          { text: "After the playoffs", why: "It's too late." }
        ], explain: "And cross teams off as they get picked." },
      { id: "f13", lesson: "plan", prompt: "You're far behind with one match left to win. Which plan may be right?",
        options: [
          { text: "The riskier one that could catch up", correct: true },
          { text: "The safe one that can't score enough", why: "You'd lose for sure." },
          { text: "Not playing", why: "You owe it to your partner to play." }
        ], explain: "Match the risk to the situation." }
    ]
  }
};
