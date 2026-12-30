// Creating an Inclusive and Productive Culture, shared by FRC and FTC.
// ROAR rules: Program Handbook 2026-27, section 7.
window.TRAINING_LESSON = {
  certificateTitle: "Inclusive & Productive Team Culture",
  goals: [
    "Turn “Everyone has a place here” into things you do at a meeting.",
    "Teach a skill without taking the tool away.",
    "Give feedback about work without making it about the person.",
    "Handle a disagreement before it becomes a grudge.",
    "Know when to get an adult, and how a ROAR report works."
  ],

  lessons: [
    {
      id: "place", title: "What our motto asks of you", minutes: 5,
      blocks: [
        { type: "text", html: "<p><strong>Everyone has a place here.</strong> It's easy to agree with and easy to forget at 8:45 on a build night. It holds up when each of us does small things on purpose.</p>" },
        { type: "image", src: "inclusion/stem-everyone-2026.png", alt: "5041 “STEM is for everyone” graphic from 2026" },
        { type: "cards", items: [
          { title: "Someone new", html: "Say hello first. Tell them what the group is doing and give them something real to do with you." },
          { title: "Someone quiet", html: "Ask a direct, easy question: “Which of these two would you pick?” Then wait for the answer." },
          { title: "Someone younger", html: "Give them real work with support. Sweeping is everyone's job, so it shouldn't be their only job." },
          { title: "Someone with experience", html: "Ask them to teach it or write it down. That is how the team keeps the skill after they graduate." }
        ] },
        { type: "note", title: "Every role builds the team", html: "<p>Business, media, safety, outreach, scouting and code all count as the team's work. If you catch yourself saying “just” in front of one of them, try the sentence again.</p>" },
        { type: "question", id: "place-newstudent", prompt: "Your group is wiring a practice board. A new student has been watching from a few feet away for 20 minutes. What do you do?",
          options: [
            { text: "Invite them over and have them strip the next wire while you explain", correct: true },
            { text: "Tell them they're welcome to jump in whenever they feel ready", why: "That sounds kind, but it leaves the hard part to them. Offer a specific job." },
            { text: "Ask them to organize the wire bin so they feel useful", why: "It's a job, but it keeps them away from what they came to learn." }
          ], explain: "A specific, real task is easier to say yes to than an open invitation." },
        { type: "sort", id: "place-sort", prompt: "Does this open the door or close it?", bins: ["Opens", "Closes"],
          items: [
            { text: "Explaining what “COTS” means without being asked", bin: 0, why: "Nobody has to admit that they didn't know." },
            { text: "The same two students run every tool", bin: 1, why: "Nobody means harm, but no one else gets to learn." },
            { text: "Using the name and pronouns someone asks for", bin: 0, why: "It's basic respect, and it costs nothing." },
            { text: "An inside joke in the welcome message", bin: 1, why: "New people can tell that it isn't for them." },
            { text: "Posting meeting notes so that people who were away can catch up", bin: 0, why: "Jobs, sports and family shouldn't shut anyone out." },
            { text: "“Everyone knows that.”", bin: 1, why: "The person asking just learned not to ask again." }
          ], explain: "Most closed doors are accidents. That's good news, because habits can change." }
      ]
    },
    {
      id: "teach", title: "Teach, don't take over", minutes: 5,
      blocks: [
        { type: "text", html: "<p>When you know how to do something, it's faster to do it yourself. It's also how a team ends up with one person who can fix the robot, and that person is sick on Saturday.</p>" },
        { type: "list", title: "Show, share, step back", numbered: true, items: [
          "<strong>Show</strong> it once, slowly, and say why as you go.",
          "<strong>Share</strong> it. They do it while you watch and answer questions.",
          "<strong>Step back.</strong> They do it alone, then teach the next person."
        ] },
        { type: "note", title: "When to step in", html: "<p>Step in right away if someone could get hurt. If it's only slow, or not how you'd do it, keep your hands to yourself.</p>" },
        { type: "question", id: "teach-crimp", prompt: "You're teaching Sam to crimp. The third crimp in a row is loose, and practice starts in an hour. What helps most?",
          options: [
            { text: "Watch one more, point out what you see, and let Sam try again", correct: true },
            { text: "Finish these yourself and promise to teach Sam after the event", why: "After the event rarely comes, and Sam learned that mistakes cost you the job." },
            { text: "Tell Sam not to worry, since the crimps are probably fine", why: "A loose crimp can stop the robot mid-match. Honest feedback is kinder." }
          ], explain: "Name what you see (“the wire isn't all the way in”) and give the tool back." },
        { type: "order", id: "teach-order", prompt: "Put these in order for teaching someone a new tool.",
          steps: ["Go over the safety rules for that tool", "Do it once while explaining why", "Have them do it while you watch", "Let them work alone and check the result", "Ask them to teach someone else"],
          hint: "Safety comes first. Then your hands, then theirs.", explain: "Teaching it to someone else is the best test of whether they've got it." },
        { type: "question", id: "teach-listen", prompt: "Which one teaches the most?",
          options: [
            { text: "“What do you think happens if we make this gear bigger?”", correct: true },
            { text: "“Make that gear bigger. Trust me, it'll work.”", why: "It gets the part made, but only you know why." },
            { text: "“Good job! That's perfect!”", why: "It's friendly, but it doesn't tell them what was good or what to try next." }
          ], explain: "A question lets them do the thinking, and you find out what they already know." }
      ]
    },
    {
      id: "feedback", title: "Mistakes and feedback", minutes: 5,
      blocks: [
        { type: "text", html: "<p>FIRST calls it <strong>Gracious Professionalism</strong>: do high-quality work, and value the people you do it with. You need both halves. Being nice about a cracked weld helps no one. Neither does being right in a way that makes someone quit.</p><h3>Talk about the work</h3><p>Say what you see, why it matters, and what could come next.</p>" },
        { type: "cards", items: [
          { title: "About the person", html: "“You always mess up the wiring.”" },
          { title: "About the work", html: "“This wire is loose, so we could lose the arm in a match. Want to redo it together?”" }
        ] },
        { type: "sort", id: "feedback-sort", prompt: "Is this about the work or about the person?", bins: ["The work", "The person"],
          items: [
            { text: "“The bracket flexes when I push here.”", bin: 0, why: "Anyone can check it, and anyone can fix it." },
            { text: "“You're not really a build person.”", bin: 1, why: "It tells them they don't belong, and gives them nothing to fix." },
            { text: "“This part of the code is hard to follow. Could we add comments?”", bin: 0, why: "It's specific, and it offers a next step." },
            { text: "“Who wrote this mess?”", bin: 1, why: "Now everyone is looking for someone to blame." },
            { text: "“We missed two of our inspection items. Let's use the checklist.”", bin: 0, why: "It fixes the process, so it won't happen again." }
          ], explain: "If they can do something about it tomorrow, it's probably about the work." },
        { type: "text", html: "<h3>When it's your mistake</h3><p>Say so early. “I drilled that hole in the wrong place” takes five seconds, and the team can plan around it. Then write down what would have caught it.</p>" },
        { type: "question", id: "feedback-match", prompt: "The intake fails in a match because a bolt wasn't tightened. Everyone is looking at Jordan. What do you say first?",
          options: [
            { text: "“Let's get it fixed for the next match, then add bolts to the pit checklist.”", correct: true },
            { text: "“Jordan, you need to be more careful. We lost because of that.”", why: "Jordan already knows. Blame won't tighten the next bolt." },
            { text: "“It's fine, these things happen. Let's not talk about it.”", why: "It's kind, but the bolt will come loose again. Fix the process too." }
          ], explain: "Fix the robot, fix the process, and make sure Jordan still wants to be in the pit." }
      ]
    },
    {
      id: "conflict", title: "Conflict and getting help", minutes: 6,
      blocks: [
        { type: "text", html: "<p>People who care about the robot will disagree about the robot. That's normal. Here is how to keep it useful:</p>" },
        { type: "list", numbered: true, items: [
          "<strong>Pause.</strong> Lower your voice, or take five minutes.",
          "<strong>Say their idea back</strong> until they agree that you've got it right.",
          "<strong>Choose a test.</strong> A prototype or a measurement settles more than volume does.",
          "<strong>Move on together.</strong> Once the group decides, everyone helps build it."
        ] },
        { type: "question", id: "conflict-design", prompt: "Two students have argued about intake designs for half an hour. Both have a point. What moves the team forward?",
          options: [
            { text: "Agree on what “better” means, then build a quick test of each", correct: true },
            { text: "Have the group vote so that everyone can get back to work", why: "A vote is fast, but it measures popularity, not which intake works." },
            { text: "Go with the student who has been on the team longer", why: "Experience is worth hearing, but it isn't evidence." }
          ], explain: "Decide how you'll judge it before you test, so that nobody can move the goalposts." },
        { type: "text", html: "<h3>Some things aren't conflict</h3><p>Bullying, harassment, threats, and comments about someone's race, religion, body, disability, gender or sexuality are not disagreements, and you don't have to work them out yourself. The same goes for anyone who makes you feel unsafe, <strong>including an adult</strong>.</p><p>If you see it happen and it's safe to, step in with something short, such as “That's not okay here.” Check on the person it was aimed at. Then tell a mentor or another adult you trust.</p>" },
        { type: "note", warning: true, title: "If someone may be in danger", html: "<p>Tell an adult in person right now, or call 911. Don't wait on a form.</p>" },
        { type: "text", html: "<h3>ROAR reports</h3><p><strong>ROAR</strong> stands for Report, Observe, Assess, Respond. Use the online form to report something that happened to you or that you saw. You don't need proof, and you can choose “Other / unsure.” A report made in good faith is always okay, even if it turns out that nothing was wrong.</p>" },
        { type: "links", items: [{ page: "roar-report.html", text: "Open the ROAR report form" }] },
        { type: "cards", items: [
          { title: "Other ways to report", html: "Tell a ROAR Mentor Representative, the faculty advisor or another school adult you trust. A Student ROAR Leader can listen and take you to an adult." },
          { title: "Who finds out", html: "Only people who need to know, so that they can help. Nobody can promise to keep it completely secret." },
          { title: "What happens next", html: "Adults look at how serious it is, and choose what to do. It could be a talk, support, a safety plan or a school process." },
          { title: "No payback", html: "Nobody may punish, pressure or gossip about someone for reporting." }
        ] },
        { type: "question", id: "conflict-secret", prompt: "A teammate says, “I'll tell you what happened, but promise you won't tell anyone.” What do you say?",
          options: [
            { text: "“I can't promise that, but I'll listen, and I'll help you find an adult.”", correct: true },
            { text: "“I promise.” Then you tell a mentor later", why: "Telling a mentor is right, but breaking a promise costs you their trust. Be honest first." },
            { text: "“I promise.” Then you keep it to yourself", why: "If they're being hurt, keeping it secret leaves them alone with it." }
          ], explain: "Listen, don't judge, don't investigate. Your job is to get them to an adult." },
        { type: "sort", id: "conflict-sort", prompt: "Can you work it out together, or should you get an adult?", bins: ["Work it out", "Get an adult"],
          items: [
            { text: "Two students both want to drive at the next event", bin: 0, why: "It's a fair disagreement. Agree on tryouts or a schedule." },
            { text: "Someone keeps making jokes about a teammate's accent", bin: 1, why: "It targets who they are, and it keeps happening. That's harassment." },
            { text: "Your subteam disagrees about which motor to use", bin: 0, why: "Test it and see." },
            { text: "A teammate is being sent threatening messages", bin: 1, why: "Threats always go to an adult, right away." },
            { text: "An adult volunteer asks a student to keep a secret from their parents", bin: 1, why: "Safe adults don't ask for that. Tell another adult you trust." },
            { text: "Someone forgot to credit you in the slides", bin: 0, why: "Ask them directly. It was probably an accident." }
          ], explain: "If it targets a person, repeats, threatens someone or involves a secret, bring in an adult." },
        { type: "question", id: "conflict-friend", prompt: "A friend says someone on the team is making them feel unsafe, and asks you not to tell. What do you do?",
          options: [
            { text: "Listen, take it seriously, and tell them you need to bring in an adult you both trust", correct: true },
            { text: "Keep your promise, but stay close to your friend at every meeting", why: "Staying close is kind, but it doesn't stop what's happening." },
            { text: "Talk to the other person yourself to hear their side first", why: "That could make things worse for your friend. An adult should handle it." }
          ], explain: "You can offer to go with them. You don't have to solve it, only to get it to someone who can." }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "place", prompt: "A new student says, “I don't know anything about robots.” What's the best reply?", explain: "A specific first job beats reassurance.",
        options: [{ text: "“Come help me measure this. I'll show you how.”", correct: true }, { text: "“Don't worry, you'll pick it up if you keep coming.”", why: "It's friendly, but they still have nothing to do." }, { text: "“There are great videos you could watch first.”", why: "It sends them away to earn a place they already have." }] },
      { id: "f2", lesson: "place", prompt: "One student hasn't said anything in a design meeting. What helps?", explain: "An easy, specific question gives them a way in.",
        options: [{ text: "Ask which of two options they'd choose, and wait", correct: true }, { text: "Ask why they've been so quiet today", why: "That puts them on the spot in front of everyone." }, { text: "Leave them alone, since they'd speak if they wanted to", why: "Many people won't talk over a loud group, even with a good idea." }] },
      { id: "f3", lesson: "place", prompt: "You can't pronounce a new teammate's name. What do you do?", explain: "Asking shows that you care about getting it right.",
        options: [{ text: "Ask how to say it, and practice until you have it", correct: true }, { text: "Ask whether they have a shorter nickname", why: "Let them offer a nickname if they want one." }, { text: "Avoid using their name until you've heard others say it", why: "They'll notice, and others may be saying it wrong." }] },
      { id: "f4", lesson: "place", prompt: "Which one is a sign that a team is accidentally shutting people out?", explain: "Look at who gets to do the work, not only at what people say.",
        options: [{ text: "The same few people always run the tools", correct: true }, { text: "New students ask a lot of questions", why: "That's a good sign. They feel safe asking." }, { text: "Meeting notes are posted for everyone", why: "That lets people who were away catch up." }] },
      { id: "f5", lesson: "teach", prompt: "What does “step back” mean when you're teaching?", explain: "They own it now, and you're still around to help.",
        options: [{ text: "They do it alone, and you check the result", correct: true }, { text: "You leave the room so that they feel trusted", why: "Being nearby matters, especially with tools." }, { text: "You do the hard parts and they do the easy ones", why: "Then they never learn the hard parts." }] },
      { id: "f6", lesson: "teach", prompt: "When should you take over from someone right away?", explain: "Safety can't wait. Speed and style can.",
        options: [{ text: "When someone could get hurt", correct: true }, { text: "When they're slower than you", why: "Slow is how learning looks." }, { text: "When they do it differently from you", why: "Different isn't wrong. You might learn something." }] },
      { id: "f7", lesson: "teach", prompt: "Why should more than one person know each job?", explain: "It protects the robot, and it gives more people real work.",
        options: [{ text: "The team can keep going when someone is away", correct: true }, { text: "It lets the expert avoid the boring work", why: "Sharing skills isn't about handing off chores." }, { text: "FIRST requires two people for every pit job", why: "There's no such rule. It's just good sense." }] },
      { id: "f8", lesson: "feedback", prompt: "What is Gracious Professionalism?", explain: "It has two halves, and you need both.",
        options: [{ text: "Doing high-quality work while valuing other people", correct: true }, { text: "Being polite even when the work isn't good enough", why: "Quality is half of it. You can be honest and kind." }, { text: "Putting other teams' success ahead of your own", why: "You can compete hard and still help others." }] },
      { id: "f9", lesson: "feedback", prompt: "Which feedback is most useful?", explain: "It says what you saw, why it matters and what to do next.",
        options: [{ text: "“This edge is sharp and could cut someone. Can you file it?”", correct: true }, { text: "“This isn't great. Could you take another look at it?”", why: "They don't know what to look for." }, { text: "“You need to pay more attention to detail.”", why: "It's about the person, with nothing to act on." }] },
      { id: "f10", lesson: "feedback", prompt: "You notice that you cut a part 1 cm short. What do you do?", explain: "Early news is cheap to fix.",
        options: [{ text: "Tell the group now, so you can plan around it", correct: true }, { text: "Recut it quietly and say nothing", why: "Someone may be counting on that material, and nobody learns from it." }, { text: "Wait to see whether it still fits", why: "If it doesn't, you've lost time for everyone." }] },
      { id: "f11", lesson: "feedback", prompt: "After fixing a mistake, what stops it from happening again?", explain: "Change the process and you help everyone after you too.",
        options: [{ text: "Adding a check to the list the team uses", correct: true }, { text: "Asking the person to be more careful", why: "Everyone is careful until they're tired." }, { text: "Giving the job to someone more experienced", why: "They'll be tired too one day, and nobody else learns." }] },
      { id: "f12", lesson: "conflict", prompt: "A design argument is getting loud. What's a good first step?", explain: "Pause first. People can't hear ideas when they're defending themselves.",
        options: [{ text: "Pause, and say the other person's idea back to them", correct: true }, { text: "List every reason that your idea is better", why: "They'll do the same, and it gets louder." }, { text: "Drop it, and build your version later on your own", why: "Now the team has two half-built parts and a grudge." }] },
      { id: "f13", lesson: "conflict", prompt: "The group chose the other design. What do you do now?", explain: "You can disagree and still help it work.",
        options: [{ text: "Help build it as well as you can", correct: true }, { text: "Let the others build it, since it was their idea", why: "The team decided together, so the team builds it together." }, { text: "Keep bringing up yours until it's reconsidered", why: "Bring new evidence if you have it. Otherwise, move on." }] },
      { id: "f14", lesson: "conflict", prompt: "You hear a joke about a teammate's disability. What do you do?", explain: "Short is fine. Then check in, and tell an adult.",
        options: [{ text: "Say it's not okay, check on them and tell a mentor", correct: true }, { text: "Stay quiet, but be extra nice to them later", why: "They may think that everyone agreed with the joke." }, { text: "Wait and see whether it happens again", why: "Once is enough to say something." }] },
      { id: "f15", lesson: "conflict", prompt: "What is the ROAR form for?", explain: "You can report something you saw, even if you're unsure what to call it.",
        options: [{ text: "Reporting concerns to authorized adults", correct: true }, { text: "Getting help fast when someone is in danger", why: "In danger, tell an adult in person or call 911. A form is too slow." }, { text: "Settling disagreements about robot design", why: "Test the designs instead." }] },
      { id: "f16", lesson: "conflict", prompt: "The person making you uncomfortable is an adult on the team. What do you do?", explain: "The rules are the same for adults.",
        options: [{ text: "Tell another adult you trust, or file a ROAR report", correct: true }, { text: "Give them another chance, since adults know the rules", why: "Knowing the rules doesn't mean they're following them." }, { text: "Skip meetings when you know they'll be there", why: "You have a place here. They're the one who needs to stop." }] },
      { id: "f17", lesson: "conflict", prompt: "What can a Student ROAR Leader do?", explain: "Listening and connecting is the job. Adults do the rest.",
        options: [{ text: "Listen, and help you reach an adult", correct: true }, { text: "Question witnesses and decide who's right", why: "Students don't investigate. Adults do." }, { text: "Promise that nobody else will ever know", why: "Nobody can promise that. Some things have to be shared to keep people safe." }] },
      { id: "f18", lesson: "conflict", prompt: "You report something, and it turns out to be a misunderstanding. Are you in trouble?", explain: "If you aren't sure whether it counts, report it anyway.",
        options: [{ text: "No, because you reported it in good faith", correct: true }, { text: "Yes, because you needed proof first", why: "You don't need proof. Adults look into it." }, { text: "Only if the other person is upset about it", why: "Nobody may punish you for an honest report." }] }
    ]
  }
};
