// Talking to Judges, shared by FRC and FTC.
// FTC interview facts: 2026-27 Competition Manual, section 6. FRC award list: firstinspires.org, 2027.
window.TRAINING_LESSON = {
  certificateTitle: { FRC: "FRC Talking to Judges", FTC: "FTC Judging & Interviews" },
  goals: [
    "Know what judges need from you.",
    "Answer with a claim, evidence and a result.",
    "Share the conversation with teammates.",
    "Match your stories to the awards they fit.",
    { only: "FTC", html: "Know how the Initial Interview works." },
    "Handle a question when you don't know the answer."
  ],

  lessons: [
    {
      id: "judges", title: "What judges want", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Judges are volunteers with a short time and a big job. They have to learn who you are, then explain it to the other judges later. Make that easy: give them something <strong>true, specific and easy to remember</strong>.</p>" },
        { type: "image", src: "judging/team-pit-judging.jpg", alt: "5041 students talking with judges in the pit" },
        { only: "FRC", type: "text", html: "<p>In FRC, judges walk around and visit teams in their pits. You don't get a set time, so be ready all day. The Impact, Leadership and Woodie Flowers awards are submitted before the event. They have their own module.</p>" },
        { only: "FTC", type: "text", html: "<h3>How it works in FTC</h3><ul><li>Every team gets an <strong>Initial Interview</strong> of at least 10 minutes.</li><li>You can present for up to the first 5 minutes without being interrupted. The judges ask questions for the rest.</li><li>One adult may watch silently. They can't help you.</li><li>Nobody may record it.</li><li>Later, judges may visit your pit to find out more.</li></ul>" },
        { type: "cards", items: [
          { title: "They need", html: "Clear words, real examples and students who did the work." },
          { title: "They don't need", html: "A memorized speech, a list of everything or a thick binder." }
        ] },
        { type: "question", id: "judges-1", prompt: "A judge asks about your robot. Which first sentence helps them most?",
          options: [
            { text: "“We built it to score quickly, so we kept the intake simple and easy to fix.”", correct: true },
            { text: "“It has four motors, six sensors and a belt-driven roller.”", why: "Those are parts. Say what it's for first." },
            { text: "“We won our last event, so it's a really good robot.”", why: "Winning doesn't tell them what you decided or learned." }
          ], explain: "Start with the goal. Add the details when they ask." },
        { only: "FTC", type: "question", id: "judges-2", prompt: "Your team wants to use the whole 10 minutes for its presentation. What's the problem?",
          options: [
            { text: "You only get the first 5 minutes without questions", correct: true },
            { text: "Presentations aren't allowed in the interview", why: "They are allowed." },
            { text: "An adult has to give the presentation", why: "Students do the talking." }
          ], explain: "Plan for 4 to 4½ minutes, so that you aren't cut off." },
        { only: "FRC", type: "question", id: "judges-3", prompt: "It's lunchtime, and only two new students are in the pit when judges arrive. What should they do?",
          options: [
            { text: "Welcome them, answer what they can and send for a teammate", correct: true },
            { text: "Ask the judges to come back when the captain is there", why: "They may not have time to come back." },
            { text: "Hand them the team's binder to read", why: "They want to talk with students." }
          ], explain: "Everyone should be ready with a greeting and one story." }
      ]
    },
    {
      id: "answer", title: "Claim, evidence, result", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "Claim", html: "One clear point." },
          { title: "Evidence", html: "What proves it: a number, a prototype, a match, a photo." },
          { title: "Result", html: "Why it mattered." }
        ] },
        { type: "image", src: "judging/mock-strong-answer.png", alt: "Example of a strong answer broken into claim, evidence and result" },
        { type: "sort", id: "answer-1", prompt: "Which part of the answer is it?", bins: ["Claim", "Evidence", "Result"],
          items: [
            { text: "“We made the intake easier to repair.”", bin: 0, why: "That's the point you're making." },
            { text: "“It comes off with four bolts, and we timed a swap at three minutes.”", bin: 1, why: "Those are facts they can write down." },
            { text: "“So when it broke in match 12, we made our next match.”", bin: 2, why: "That's why it mattered." },
            { text: "“In 20 tests, the old version jammed 6 times and the new one jammed once.”", bin: 1, why: "Numbers are strong evidence." }
          ], explain: "Then stop talking. Let them ask the next question." },
        { type: "question", id: "answer-2", prompt: "“Why did you pick this drivetrain?” Which is the strongest answer?",
          options: [
            { text: "“We needed to line up sideways. In practice it cut our lining-up time almost in half.”", correct: true },
            { text: "“It's the best drivetrain, and most of the top teams use it.”", why: "It doesn't show what you were thinking." },
            { text: "“Our mentor recommended it, and it's worked well for us.”", why: "Say why <em>you</em> agreed with it." }
          ], explain: "A need, a choice and a measured result." },
        { type: "question", id: "answer-3", prompt: "“What went wrong this season?” What do you say?",
          options: [
            { text: "“Our first arm was too heavy. We tested it, cut the weight and learned to check that earlier.”", correct: true },
            { text: "“Nothing major. It's been a really good season.”", why: "They won't believe it, and you've missed your best story." },
            { text: "“Our programmers were behind, so autonomous was late.”", why: "Blaming teammates tells them more about the team than about the robot." }
          ], explain: "Judges like to hear about failure when you can say what you learned." },
        { type: "note", title: "Only use numbers you can back up", html: "<p>If you say “cut in half,” be ready to show how you measured it. Making up a number breaks our rules and your credibility.</p>" }
      ]
    },
    {
      id: "team", title: "Talk as a team", minutes: 5,
      blocks: [
        { type: "image", src: "judging/mulitstudent-judge-interaction.jpg", alt: "Several students sharing a conversation with a judge" },
        { type: "list", title: "Good habits", items: [
          "Greet them. Say your name and what you work on.",
          "Answer the question that they asked, in under a minute.",
          "Point to the real part while you talk.",
          "Hand off: “Sam wrote that code. Sam, can you explain it?”",
          "Thank them, then get ready for the next visit."
        ] },
        { type: "question", id: "team-1", prompt: "A judge asks about code you didn't write, and Sam did. What do you do?",
          options: [
            { text: "Bring in Sam with a quick introduction", correct: true },
            { text: "Give your best guess, so that they don't have to wait", why: "A wrong guess hurts your whole team's credibility." },
            { text: "Say that you don't know, and wait for the next question", why: "That's honest, but it stops there. Hand it to someone who knows." }
          ], explain: "“I don't know, but Sam does” is a great answer." },
        { type: "sort", id: "team-2", prompt: "Does it help or hurt?", bins: ["Helps", "Hurts"],
          items: [
            { text: "Pointing to the part as you explain it", bin: 0, why: "They can see what you mean." },
            { text: "Finishing a teammate's sentence", bin: 1, why: "Let them finish. You can add something after." },
            { text: "Asking, “Would you like to see it move?”", bin: 0, why: "It lets the judge choose. Make sure that it's safe first." },
            { text: "A two-minute answer to a yes-or-no question", bin: 1, why: "Answer first, then offer more." },
            { text: "A one-page sheet with photos and numbers", bin: 0, why: "It helps them remember you." },
            { text: "A mentor answering for you", bin: 1, why: "Judges need to hear from students." }
          ], explain: "It should feel like a conversation, not a performance." }
      ]
    },
    {
      id: "awards", title: "Match your story to an award", minutes: 6,
      blocks: [
        { type: "text", html: "<p>You don't ask for an award. You make sure that your best stories get told. Pick <strong>one robot story and one team story</strong> that you can tell well.</p>" },
        { only: "FRC", type: "cards", items: [
          { title: "Robot awards", html: "Autonomous, Creativity, Excellence in Engineering, Industrial Design, Innovation in Control, Quality" },
          { title: "Team awards", html: "Engineering Inspiration, Gracious Professionalism, Imagery, Judges', Rising All-Star, Rookie All-Star, Team Spirit, Team Sustainability" }
        ] },
        { only: "FTC", type: "cards", items: [
          { title: "Robot awards", html: "<strong>Innovate</strong> (a creative mechanism that works), <strong>Control</strong> (sensors and software), <strong>Design</strong> (an elegant whole robot)" },
          { title: "Team awards", html: "<strong>Connect</strong> (STEM professionals), <strong>Reach</strong> (bringing new people to <em>FIRST</em>), <strong>Sustain</strong> (keeping the team going)" },
          { title: "Think", html: "The engineering process, shown in your portfolio." },
          { title: "Inspire", html: "Strong in everything, and a role model." }
        ] },
        { only: "FTC", type: "note", title: "Portfolio awards", html: "<p>Inspire, Think and Control need a portfolio.</p>" },
        { only: "FRC", type: "sort", id: "awards-1", prompt: "Which award does this story fit best?", bins: ["Quality", "Innovation in Control", "Imagery", "Team Sustainability"],
          items: [
            { text: "“We cycled the arm 500 times and fixed every weak spot.”", bin: 0, why: "It's about how robust the machine is." },
            { text: "“The robot uses its camera to line itself up.”", bin: 1, why: "It's about sensors and software." },
            { text: "“Our robot, pit and shirts share one theme.”", bin: 2, why: "It's about how the machine and team look." },
            { text: "“Every leader trains the person who will replace them.”", bin: 3, why: "It's about the team lasting." }
          ], explain: "A story can fit more than one award. Tell it well, and let the judges decide." },
        { only: "FTC", type: "sort", id: "awards-2", prompt: "Which award does this story fit best?", bins: ["Innovate", "Control", "Reach", "Sustain"],
          items: [
            { text: "“Our folding claw is our own idea, and it works in most matches.”", bin: 0, why: "It's a creative, reliable mechanism." },
            { text: "“The lift uses an encoder to stop at each height.”", bin: 1, why: "It's about sensors and software." },
            { text: "“We ran a summer camp, and eight campers joined teams.”", bin: 2, why: "It brought new people to <em>FIRST</em>." },
            { text: "“We track our budget and train new leaders each year.”", bin: 3, why: "It's about the team lasting." }
          ], explain: "A story can fit more than one award. Tell it well, and let the judges decide." },
        { type: "order", id: "awards-3", prompt: "Get ready for judging.",
          steps: [
            "Pick one robot story and one team story",
            "Find the evidence for each one",
            "Decide who knows each topic best",
            "Practice with someone who asks surprise questions",
            "Talk about what to improve, and practice again"
          ],
          hint: "Choose the stories first. You can't practice what you haven't chosen.", explain: "Learn the story, not the script. It should sound a little different every time." }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "judges", prompt: "What do judges need most from you?",
        options: [
          { text: "Specific examples that they can write down", correct: true },
          { text: "A polished speech", why: "It can sound good and tell them very little." },
          { text: "Every detail of how the robot works", why: "They don't have the time." }
        ], explain: "They have to explain you to other judges later." },
      { id: "f2", lesson: "judges", prompt: "Who should answer judges' questions?",
        options: [
          { text: "Students", correct: true },
          { text: "Whoever knows the most, including mentors", why: "Judges are there to learn what students did." },
          { text: "Only the team captain", why: "Several voices show real teamwork." }
        ], explain: "It's your work, so tell it yourselves." },
      { id: "f3", only: "FTC", lesson: "judges", prompt: "How long can you present without interruption in the Initial Interview?",
        options: [
          { text: "Up to 5 minutes", correct: true },
          { text: "As long as you like", why: "After 5 minutes, the judges lead with questions." },
          { text: "You can't present at all", why: "You can, but you don't have to." }
        ], explain: "The rest is questions and answers." },
      { id: "f4", only: "FRC", lesson: "judges", prompt: "Where does most FRC robot and team judging happen?",
        options: [
          { text: "In the pit", correct: true },
          { text: "On the field, after a match", why: "You need to clear the field quickly." },
          { text: "In an online form", why: "Only some awards are submitted online." }
        ], explain: "Keep your pit ready for visitors all day." },
      { id: "f5", lesson: "answer", prompt: "What are the three parts of a strong answer?",
        options: [
          { text: "Claim, evidence, result", correct: true },
          { text: "Introduction, history, thank-you", why: "It's polite, but there's no proof in it." },
          { text: "Problem, blame, solution", why: "Leave out the blame." }
        ], explain: "Say it, prove it, tell them why it mattered." },
      { id: "f6", lesson: "answer", prompt: "Which is evidence?",
        options: [
          { text: "“It jammed once in 20 tries.”", correct: true },
          { text: "“It almost never jams anymore.”", why: "How often is “almost never”?" },
          { text: "“It's super reliable.”", why: "That's a claim. Prove it." }
        ], explain: "Something you counted, measured or can show." },
      { id: "f7", lesson: "answer", prompt: "You've answered the question in 30 seconds. What next?",
        options: [
          { text: "Stop, and let the judge ask more", correct: true },
          { text: "Keep going until they interrupt", why: "You use up time they could spend on what they need." },
          { text: "Start on your next topic", why: "They may want to know more about this one." }
        ], explain: "Silence is fine. They're writing." },
      { id: "f8", lesson: "answer", prompt: "A judge asks about a failure. What do they hope to hear?",
        options: [
          { text: "What you learned and changed", correct: true },
          { text: "That it wasn't your fault", why: "It doesn't show any growth." },
          { text: "That there weren't any", why: "Every team has some." }
        ], explain: "Failure plus learning is a strong story." },
      { id: "f9", lesson: "team", prompt: "You don't know the answer. What's best?",
        options: [
          { text: "Say so, and bring in someone who does", correct: true },
          { text: "Give an answer that sounds right", why: "If it's wrong, they'll doubt the rest." },
          { text: "Change the subject to something you know", why: "They'll notice." }
        ], explain: "Honesty builds trust." },
      { id: "f10", lesson: "team", prompt: "How do you hand off to a teammate?",
        options: [
          { text: "Say their name and what they worked on", correct: true },
          { text: "Step back and look at them", why: "They may not know that it's their turn." },
          { text: "Whisper the answer to them", why: "Let them speak for themselves." }
        ], explain: "It takes one sentence." },
      { id: "f11", lesson: "team", prompt: "What should a handout be?",
        options: [
          { text: "One page with photos and key facts", correct: true },
          { text: "The full season's notes", why: "Nobody can read that in a pit visit." },
          { text: "A list of every student and their grades", why: "Don't share private information." }
        ], explain: "It reminds them of the conversation." },
      { id: "f12", lesson: "awards", prompt: "How many stories should you prepare first?",
        options: [
          { text: "One about the robot and one about the team", correct: true },
          { text: "One for every award", why: "You'll remember none of them well." },
          { text: "None, so that everything you say sounds natural", why: "You can prepare the story without memorizing the words." }
        ], explain: "Two strong stories beat ten weak ones." },
      { id: "f13", only: "FTC", lesson: "awards", prompt: "Which award needs a portfolio?",
        options: [
          { text: "Think", correct: true },
          { text: "Reach", why: "It isn't required for Reach." },
          { text: "Design", why: "It isn't required for Design." }
        ], explain: "Inspire, Think and Control need one." },
      { id: "f14", only: "FRC", lesson: "awards", prompt: "Which award is about a robot that's robust in concept and build?",
        options: [
          { text: "Quality", correct: true },
          { text: "Imagery", why: "That's about how it looks." },
          { text: "Team Spirit", why: "That's about enthusiasm and teamwork." }
        ], explain: "Test results make a great Quality story." },
      { id: "f15", lesson: "awards", prompt: "What's the best way to practice?",
        options: [
          { text: "With someone who asks unexpected questions", correct: true },
          { text: "By reading your answers aloud", why: "It helps with nerves, but not with surprises." },
          { text: "By memorizing a full script as a group", why: "One surprise question and it falls apart." }
        ], explain: "Ask a parent or a teacher who doesn't know the robot." }
    ]
  }
};
