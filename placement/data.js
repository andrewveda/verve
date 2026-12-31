// One continuous mock interview with Arun, split into short quests.
// An answer's first line carries 'why' and 'science' for the whole answer.
const QuestDatabase = {
  "quest_01": {
    "questID": "Quest 1",
    "title": "Introduction and profile, part 1",
    "subtitle": "The panel opens with Arun's introduction",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "Good morning, Arun. Please be seated and tell us about yourself.",
        "targets": [
          "morning",
          "seated",
          "tell",
          "yourself"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Good morning, and thank you.",
        "targets": [
          "morning",
          "thank",
          "Good"
        ],
        "why": "Greeting, identity and one clear interest, with no preamble.",
        "science": "Primacy effect: early impressions can colour how later answers are read."
      },
      {
        "speaker": "candidate",
        "text": "I am Arun, a final-year Computer Science and Engineering student at SRM Valliammai Engineering College.",
        "targets": [
          "Engineering",
          "Valliammai",
          "final-year",
          "Computer"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I enjoy backend development.",
        "targets": [
          "backend",
          "development",
          "enjoy"
        ]
      },
      {
        "speaker": "candidate",
        "text": "My main academic project was a hostel complaint system, where I was responsible for the login module.",
        "targets": [
          "responsible",
          "complaint",
          "academic",
          "project"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Working on it showed me that I like the logic behind an application.",
        "targets": [
          "application",
          "Working",
          "showed",
          "behind"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I am now looking for an opportunity to begin my career as a software developer.",
        "targets": [
          "opportunity",
          "developer",
          "software",
          "looking"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What are your key technical skills?",
        "targets": [
          "key",
          "technical",
          "skills",
          "What"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I work with Java, MySQL and Git.",
        "targets": [
          "Java",
          "MySQL",
          "Git",
          "work"
        ],
        "why": "Names only tools he can defend and says where he used them.",
        "science": "Chunking: a small group of skills is easier to remember than a long list."
      },
      {
        "speaker": "candidate",
        "text": "I have used all three in an academic project.",
        "targets": [
          "academic",
          "project",
          "three",
          "have"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I wrote the login module in Java and designed the user table in MySQL.",
        "targets": [
          "designed",
          "module",
          "wrote",
          "login"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Git helped our team keep track of changes.",
        "targets": [
          "changes",
          "helped",
          "track",
          "team"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I am still learning, but I can explain how I applied each of them.",
        "targets": [
          "learning",
          "explain",
          "applied",
          "still"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Which of these is your strongest?",
        "targets": [
          "strongest",
          "Which",
          "these",
          "your"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Java.",
        "targets": [
          "Java"
        ],
        "why": "One choice with a stated boundary.",
        "science": "Calibration: confidence that matches ability is more credible than claiming expertise."
      },
      {
        "speaker": "candidate",
        "text": "I am comfortable writing and debugging the kind of program my project required.",
        "targets": [
          "comfortable",
          "debugging",
          "program",
          "required"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I used it to check the user's details and to handle errors such as empty fields.",
        "targets": [
          "details",
          "handle",
          "errors",
          "fields"
        ]
      },
      {
        "speaker": "candidate",
        "text": "When something failed, I read the error message and traced the problem step by step.",
        "targets": [
          "something",
          "message",
          "problem",
          "failed"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I would like to strengthen my knowledge of larger Java applications.",
        "targets": [
          "applications",
          "strengthen",
          "knowledge",
          "larger"
        ]
      }
    ]
  },
  "quest_02": {
    "questID": "Quest 2",
    "title": "Introduction and profile, part 2",
    "subtitle": "The panel opens with Arun's introduction",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "Your resume mentions a hostel complaint system. Please explain it.",
        "targets": [
          "resume",
          "complaint",
          "system",
          "explain"
        ]
      },
      {
        "speaker": "candidate",
        "text": "It is an academic project that lets students follow their hostel complaints.",
        "targets": [
          "project",
          "follow",
          "complaints",
          "academic"
        ],
        "why": "One line on the project, one on his part.",
        "science": "Attention framing: stating his own part early directs follow-up questions to it."
      },
      {
        "speaker": "candidate",
        "text": "I built the login module.",
        "targets": [
          "login",
          "module",
          "built"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Earlier, students could not easily tell what had happened after they reported a problem.",
        "targets": [
          "students",
          "happened",
          "reported",
          "Earlier"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Was it an individual project?",
        "targets": [
          "individual",
          "project"
        ]
      },
      {
        "speaker": "candidate",
        "text": "No, it was a team project.",
        "targets": [
          "team",
          "project"
        ],
        "why": "Corrects the picture and states his share.",
        "science": "Self-serving bias check: stating limits avoids taking credit for others' work."
      },
      {
        "speaker": "candidate",
        "text": "My part was the login module and the user table.",
        "targets": [
          "part",
          "login",
          "user",
          "module"
        ]
      },
      {
        "speaker": "candidate",
        "text": "My teammates developed the complaint screens and the status updates.",
        "targets": [
          "teammates",
          "developed",
          "complaint",
          "screens"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Which area of software development interests you, and why?",
        "targets": [
          "Which",
          "development",
          "interests",
          "software"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Backend development, because I enjoy deciding how data is stored, checked and retrieved.",
        "targets": [
          "Backend",
          "data",
          "stored",
          "retrieved"
        ],
        "why": "A direct choice followed by the reason.",
        "science": "Intrinsic motivation: enjoying the work itself tends to support persistence."
      },
      {
        "speaker": "candidate",
        "text": "I like the fact that a user's simple action depends on several careful checks behind the screen.",
        "targets": [
          "depends",
          "several",
          "careful",
          "simple"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Building the login module gave me my first real experience of this.",
        "targets": [
          "experience",
          "Building",
          "module",
          "login"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "How would you describe your academic progress?",
        "targets": [
          "describe",
          "academic",
          "progress",
          "would"
        ]
      },
      {
        "speaker": "candidate",
        "text": "It has been steady.",
        "targets": [
          "steady",
          "been"
        ],
        "why": "Honest, without listing marks that were not asked for.",
        "science": "Growth orientation: showing how difficulty was handled says more than claiming ease."
      },
      {
        "speaker": "candidate",
        "text": "I found some subjects demanding at first and improved through regular practice.",
        "targets": [
          "found",
          "demanding",
          "practice",
          "subjects"
        ]
      },
      {
        "speaker": "candidate",
        "text": "When I found database design difficult, I did not depend only on memorising definitions.",
        "targets": [
          "definitions",
          "memorising",
          "difficult",
          "database"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I drew the tables, entered sample records and looked for repeated information.",
        "targets": [
          "information",
          "repeated",
          "entered",
          "records"
        ]
      }
    ]
  },
  "quest_03": {
    "questID": "Quest 3",
    "title": "Introduction and profile, part 3",
    "subtitle": "The panel opens with Arun's introduction",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "Have you completed an internship?",
        "targets": [
          "completed",
          "internship",
          "Have"
        ]
      },
      {
        "speaker": "candidate",
        "text": "No, I have not.",
        "targets": [
          "have"
        ],
        "why": "A plain 'no', followed by what he can offer.",
        "science": "Calibration: an accurate account of experience protects trust."
      },
      {
        "speaker": "candidate",
        "text": "My academic project has been my main practical experience so far.",
        "targets": [
          "academic",
          "practical",
          "experience",
          "project"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Through it, I applied my learning to a problem in our hostel.",
        "targets": [
          "learning",
          "Through",
          "applied",
          "problem"
        ]
      },
      {
        "speaker": "candidate",
        "text": "It gave me practice in gathering information, writing code and testing it with my team.",
        "targets": [
          "information",
          "gathering",
          "practice",
          "writing"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I hope to build on this through an internship or an entry-level role.",
        "targets": [
          "entry-level",
          "internship",
          "through",
          "build"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "How would your classmates describe you?",
        "targets": [
          "classmates",
          "describe",
          "you",
          "would"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I think they would say I am patient.",
        "targets": [
          "patient",
          "think",
          "would",
          "they"
        ],
        "why": "'I think' is modest, and behaviour supports the word.",
        "science": "Concreteness: an observable action is easier to picture and believe than a label."
      },
      {
        "speaker": "candidate",
        "text": "When code fails, they often see me trace it one step at a time.",
        "targets": [
          "fails",
          "trace",
          "step",
          "often"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I prefer to check one possible cause before moving to the next.",
        "targets": [
          "possible",
          "prefer",
          "before",
          "moving"
        ]
      },
      {
        "speaker": "candidate",
        "text": "If I still cannot solve it, I explain to a teammate what I have already tried.",
        "targets": [
          "teammate",
          "explain",
          "already",
          "cannot"
        ]
      },
      {
        "speaker": "candidate",
        "text": "That usually helps both of us think more clearly.",
        "targets": [
          "usually",
          "clearly",
          "helps",
          "think"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What did your project teach you about teamwork?",
        "targets": [
          "project",
          "teach",
          "teamwork",
          "about"
        ]
      },
      {
        "speaker": "candidate",
        "text": "It taught me to agree early on how each part will connect, so that problems surface sooner.",
        "targets": [
          "agree",
          "part",
          "connect",
          "sooner"
        ],
        "why": "A specific lesson rather than a slogan.",
        "science": "Shared mental models: teams coordinate better when members understand the plan alike."
      },
      {
        "speaker": "candidate",
        "text": "My module worked only as one part of the whole system.",
        "targets": [
          "module",
          "worked",
          "system",
          "whole"
        ]
      },
      {
        "speaker": "candidate",
        "text": "If we had described that connection differently, the screens and the login would not have worked together.",
        "targets": [
          "differently",
          "connection",
          "described",
          "together"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I now write such decisions down at the beginning.",
        "targets": [
          "decisions",
          "beginning",
          "write",
          "such"
        ]
      }
    ]
  },
  "quest_04": {
    "questID": "Quest 4",
    "title": "Background and motivation, part 1",
    "subtitle": "Why Arun chose his path",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "Why did you choose Computer Science?",
        "targets": [
          "Why",
          "choose",
          "Computer",
          "Science"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I liked solving logical problems at school, and programming let me test a solution immediately.",
        "targets": [
          "liked",
          "problems",
          "test",
          "immediately"
        ],
        "why": "Links an early interest to a specific attraction.",
        "science": "Intrinsic motivation: enjoying the work itself tends to support persistence."
      },
      {
        "speaker": "candidate",
        "text": "I was curious about how everyday applications actually worked.",
        "targets": [
          "applications",
          "everyday",
          "actually",
          "curious"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Computer Science gave me a way to learn that and to build something of my own.",
        "targets": [
          "something",
          "Computer",
          "Science",
          "learn"
        ]
      },
      {
        "speaker": "candidate",
        "text": "My project later strengthened that interest.",
        "targets": [
          "strengthened",
          "interest",
          "project",
          "later"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Was there a particular moment that confirmed your choice?",
        "targets": [
          "moment",
          "confirmed",
          "choice",
          "particular"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Yes.",
        "targets": [
          "Yes"
        ],
        "why": "A modest moment sounds real.",
        "science": "Narrative: a specific episode is more memorable than a general claim of passion."
      },
      {
        "speaker": "candidate",
        "text": "My first working program was small, but seeing it respond correctly made me want to learn more.",
        "targets": [
          "program",
          "seeing",
          "learn",
          "correctly"
        ]
      },
      {
        "speaker": "candidate",
        "text": "The program accepted input and produced the result I had planned.",
        "targets": [
          "accepted",
          "produced",
          "program",
          "planned"
        ]
      },
      {
        "speaker": "candidate",
        "text": "When I entered something unexpected, it failed, and I had to work out why.",
        "targets": [
          "unexpected",
          "something",
          "entered",
          "failed"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I found that process of correcting it very satisfying.",
        "targets": [
          "correcting",
          "satisfying",
          "process",
          "found"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Which subject has influenced you most?",
        "targets": [
          "subject",
          "influenced",
          "most",
          "Which"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Database Management Systems, because it taught me that good design prevents confusion later.",
        "targets": [
          "Database",
          "design",
          "confusion",
          "Management"
        ],
        "why": "Subject, reason and lesson in one sentence.",
        "science": "Elaboration: stating what a subject taught shows deeper processing than naming it."
      },
      {
        "speaker": "candidate",
        "text": "I had earlier thought mainly about writing code.",
        "targets": [
          "earlier",
          "thought",
          "writing",
          "mainly"
        ]
      },
      {
        "speaker": "candidate",
        "text": "This subject showed me that the way information is organised affects how easily the code can use it.",
        "targets": [
          "information",
          "organised",
          "subject",
          "affects"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I applied that idea when I designed the user table.",
        "targets": [
          "designed",
          "applied",
          "table",
          "that"
        ]
      }
    ]
  },
  "quest_05": {
    "questID": "Quest 5",
    "title": "Background and motivation, part 2",
    "subtitle": "Why Arun chose his path",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "What did you find difficult in that subject?",
        "targets": [
          "find",
          "difficult",
          "subject",
          "What"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Normalisation was difficult at first.",
        "targets": [
          "Normalisation",
          "first",
          "difficult"
        ],
        "why": "Names a real difficulty and the method used.",
        "science": "Deliberate practice: targeted work on a weak point builds skill."
      },
      {
        "speaker": "candidate",
        "text": "I practised by splitting one crowded table into related tables.",
        "targets": [
          "practised",
          "table",
          "splitting",
          "crowded"
        ]
      },
      {
        "speaker": "candidate",
        "text": "The rules seemed confusing when I only read them.",
        "targets": [
          "confusing",
          "seemed",
          "rules",
          "when"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Can you explain normalisation in simple words?",
        "targets": [
          "explain",
          "normalisation",
          "simple",
          "words"
        ]
      },
      {
        "speaker": "candidate",
        "text": "It means organising data into related tables so that the same fact is not repeated unnecessarily.",
        "targets": [
          "organising",
          "tables",
          "fact",
          "repeated"
        ],
        "why": "A plain definition with its purpose.",
        "science": "Plain explanation: saying a term simply is a good check of understanding it."
      },
      {
        "speaker": "candidate",
        "text": "For example, a department's name need not be typed again in every student record.",
        "targets": [
          "department",
          "example",
          "student",
          "record"
        ]
      },
      {
        "speaker": "candidate",
        "text": "It can be stored once in a department table and linked using an identifier.",
        "targets": [
          "department",
          "identifier",
          "stored",
          "linked"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Why backend rather than screen design?",
        "targets": [
          "backend",
          "screen",
          "design",
          "rather"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I respect screen design, but I most enjoy rules and data flow.",
        "targets": [
          "respect",
          "enjoy",
          "flow",
          "screen"
        ],
        "why": "Respects one field while choosing another.",
        "science": "Autonomy: a choice explained through one's own interests sounds committed."
      },
      {
        "speaker": "candidate",
        "text": "For instance, I like working out what should happen when a user enters an incorrect password.",
        "targets": [
          "incorrect",
          "instance",
          "password",
          "working"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Such decisions are not always visible, but they affect how reliable the application is.",
        "targets": [
          "application",
          "decisions",
          "reliable",
          "visible"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What have you done beyond your syllabus?",
        "targets": [
          "beyond",
          "syllabus",
          "What",
          "have"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I completed NPTEL courses in Database Management Systems and Programming in Java.",
        "targets": [
          "NPTEL",
          "Programming",
          "Java",
          "Management"
        ],
        "why": "Exact names that can be verified.",
        "science": "Costly signalling: voluntary study takes effort, so it carries information."
      },
      {
        "speaker": "candidate",
        "text": "In these courses I practised concepts that I could try out in my own work.",
        "targets": [
          "practised",
          "concepts",
          "courses",
          "these"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I preferred writing small programs to only watching the lessons.",
        "targets": [
          "preferred",
          "programs",
          "watching",
          "writing"
        ]
      },
      {
        "speaker": "candidate",
        "text": "That helped me connect the theory with our project.",
        "targets": [
          "connect",
          "project",
          "helped",
          "theory"
        ]
      }
    ]
  },
  "quest_06": {
    "questID": "Quest 6",
    "title": "Background and motivation, part 3",
    "subtitle": "Why Arun chose his path",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "How did those courses change your work?",
        "targets": [
          "courses",
          "change",
          "work",
          "those"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I began to plan tables before writing code, which reduced changes later.",
        "targets": [
          "plan",
          "code",
          "changes",
          "later"
        ],
        "why": "Shows use, not collection.",
        "science": "Transfer of learning: applying an idea in a new task demonstrates understanding."
      },
      {
        "speaker": "candidate",
        "text": "I first identified what information a user record really needed.",
        "targets": [
          "information",
          "identified",
          "record",
          "really"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I also separated the database operations from the screen code.",
        "targets": [
          "operations",
          "separated",
          "database",
          "screen"
        ]
      },
      {
        "speaker": "candidate",
        "text": "As a result, it was easier for me to locate an error.",
        "targets": [
          "result",
          "easier",
          "locate",
          "error"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Which programming language are you most comfortable with?",
        "targets": [
          "programming",
          "language",
          "comfortable",
          "Which"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Java.",
        "targets": [
          "Java"
        ],
        "why": "Names one language and states the level honestly.",
        "science": "Calibration: confidence that matches ability is more credible than claiming expertise."
      },
      {
        "speaker": "candidate",
        "text": "I used it for my project and can write and debug basic programs without much help.",
        "targets": [
          "project",
          "write",
          "debug",
          "programs"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I know the basics of classes, methods and exception handling.",
        "targets": [
          "exception",
          "handling",
          "classes",
          "methods"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I have also used Java to connect to a MySQL database.",
        "targets": [
          "database",
          "connect",
          "MySQL",
          "have"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I still refer to documentation for unfamiliar libraries, and then I test what I have written.",
        "targets": [
          "documentation",
          "unfamiliar",
          "libraries",
          "written"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What led you to take up your project?",
        "targets": [
          "led",
          "project",
          "What",
          "take"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Our hostel complaints were hard to track, and I saw a chance to use what I was learning.",
        "targets": [
          "complaints",
          "track",
          "use",
          "learning"
        ],
        "why": "Bridges study to a real need.",
        "science": "Narrative coherence: connected causes make a life story easier to follow."
      },
      {
        "speaker": "candidate",
        "text": "Students usually reported problems and then had to follow up in person.",
        "targets": [
          "Students",
          "reported",
          "problems",
          "usually"
        ]
      },
      {
        "speaker": "candidate",
        "text": "A digital record seemed a practical way to show the current position.",
        "targets": [
          "practical",
          "position",
          "digital",
          "current"
        ]
      },
      {
        "speaker": "candidate",
        "text": "It was also small enough for our team to attempt.",
        "targets": [
          "attempt",
          "enough",
          "small",
          "also"
        ]
      }
    ]
  },
  "quest_07": {
    "questID": "Quest 7",
    "title": "The project problem, part 1",
    "subtitle": "Situation and task",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "Describe the problem in your hostel.",
        "targets": [
          "Describe",
          "problem",
          "hostel",
          "your"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Students could not easily see whether a complaint had been received, assigned or resolved.",
        "targets": [
          "see",
          "received",
          "resolved",
          "complaint"
        ],
        "why": "Three states make the gap clear.",
        "science": "Concreteness: a visible problem gives the listener a mental picture."
      },
      {
        "speaker": "candidate",
        "text": "A student might report a broken fan and then hear nothing for some time.",
        "targets": [
          "student",
          "nothing",
          "report",
          "broken"
        ]
      },
      {
        "speaker": "candidate",
        "text": "The student could not tell whether to wait or to report it again.",
        "targets": [
          "student",
          "whether",
          "report",
          "could"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "How did you know it was a real problem?",
        "targets": [
          "know",
          "real",
          "problem"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I spoke to students on my floor.",
        "targets": [
          "spoke",
          "students",
          "floor"
        ],
        "why": "Evidence without invented figures.",
        "science": "Perspective taking: checking users' experience counters the assumption that others see what we see."
      },
      {
        "speaker": "candidate",
        "text": "Several said they had to ask repeatedly for updates.",
        "targets": [
          "ask",
          "repeatedly",
          "Several",
          "updates"
        ]
      },
      {
        "speaker": "candidate",
        "text": "This helped us understand that it was not only my own concern.",
        "targets": [
          "understand",
          "concern",
          "helped",
          "This"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Who else did you consult?",
        "targets": [
          "else",
          "consult"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Our team spoke to the warden to understand how complaints were recorded and passed on.",
        "targets": [
          "warden",
          "understand",
          "recorded",
          "passed"
        ],
        "why": "Says 'our team' for shared work.",
        "science": "Confirmation bias check: a second viewpoint tests the first explanation."
      },
      {
        "speaker": "candidate",
        "text": "The warden explained how a complaint moved from the student to the person responsible for the work.",
        "targets": [
          "responsible",
          "explained",
          "complaint",
          "student"
        ]
      },
      {
        "speaker": "candidate",
        "text": "That helped us decide which stages the system should show.",
        "targets": [
          "helped",
          "decide",
          "stages",
          "system"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What was your project objective?",
        "targets": [
          "project",
          "objective",
          "What",
          "your"
        ]
      },
      {
        "speaker": "candidate",
        "text": "To give each complaint one record and a status that the student could follow.",
        "targets": [
          "complaint",
          "record",
          "student",
          "follow"
        ],
        "why": "A short, testable objective.",
        "science": "Goal setting: a specific goal gives a clear standard for success."
      },
      {
        "speaker": "candidate",
        "text": "We did not try to replace the whole hostel administration process.",
        "targets": [
          "administration",
          "replace",
          "process",
          "hostel"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Our aim was to record a complaint, update its status and show that status to the student.",
        "targets": [
          "complaint",
          "student",
          "record",
          "update"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Keeping the objective narrow helped us complete it.",
        "targets": [
          "objective",
          "complete",
          "Keeping",
          "narrow"
        ]
      }
    ]
  },
  "quest_08": {
    "questID": "Quest 8",
    "title": "The project problem, part 2",
    "subtitle": "Situation and task",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "What was your own responsibility?",
        "targets": [
          "your",
          "responsibility",
          "What"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I was responsible for the login module and the user table.",
        "targets": [
          "responsible",
          "login",
          "user",
          "table"
        ],
        "why": "Precise ownership.",
        "science": "Self-serving bias check: stating limits avoids taking credit for others' work."
      },
      {
        "speaker": "candidate",
        "text": "I had to check a user's ID and password and allow access to the correct records.",
        "targets": [
          "password",
          "correct",
          "records",
          "access"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I also had to handle incorrect or missing details.",
        "targets": [
          "incorrect",
          "missing",
          "details",
          "handle"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I tested these cases before we combined the module with the other parts.",
        "targets": [
          "combined",
          "tested",
          "before",
          "module"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What did your teammates handle?",
        "targets": [
          "teammates",
          "handle",
          "What",
          "your"
        ]
      },
      {
        "speaker": "candidate",
        "text": "They handled the complaint screens and status updates.",
        "targets": [
          "handled",
          "screens",
          "updates",
          "complaint"
        ],
        "why": "Credits others and shows coordination.",
        "science": "Warmth and competence: fair credit shows you can be capable and good to work with."
      },
      {
        "speaker": "candidate",
        "text": "We agreed how the parts would connect.",
        "targets": [
          "agreed",
          "connect",
          "parts",
          "would"
        ]
      },
      {
        "speaker": "candidate",
        "text": "My login module supplied the user's identity to those screens.",
        "targets": [
          "supplied",
          "identity",
          "screens",
          "module"
        ]
      },
      {
        "speaker": "candidate",
        "text": "We discussed this connection early and checked it again when we joined the code.",
        "targets": [
          "connection",
          "discussed",
          "checked",
          "joined"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I helped investigate problems that involved my part.",
        "targets": [
          "investigate",
          "problems",
          "involved",
          "helped"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What constraints did you face?",
        "targets": [
          "constraints",
          "face",
          "What"
        ]
      },
      {
        "speaker": "candidate",
        "text": "We had limited time and experience, so we kept the first version small.",
        "targets": [
          "limited",
          "time",
          "experience",
          "kept"
        ],
        "why": "Constraint, then decision.",
        "science": "Planning fallacy: reducing scope allows for tasks taking longer than expected."
      },
      {
        "speaker": "candidate",
        "text": "We also had classes and examinations during the same period.",
        "targets": [
          "examinations",
          "classes",
          "during",
          "period"
        ]
      },
      {
        "speaker": "candidate",
        "text": "We therefore chose the features that were necessary for the basic process.",
        "targets": [
          "therefore",
          "necessary",
          "features",
          "process"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Additional ideas were written down for later.",
        "targets": [
          "Additional",
          "written",
          "ideas",
          "later"
        ]
      }
    ]
  },
  "quest_09": {
    "questID": "Quest 9",
    "title": "The project problem, part 3",
    "subtitle": "Situation and task",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "Which feature did you leave out?",
        "targets": [
          "feature",
          "leave",
          "Which"
        ]
      },
      {
        "speaker": "candidate",
        "text": "We left out automatic messages.",
        "targets": [
          "automatic",
          "messages",
          "left"
        ],
        "why": "Shows a reasoned trade-off.",
        "science": "Opportunity cost: naming what was given up shows deliberate choice."
      },
      {
        "speaker": "candidate",
        "text": "A reliable status page was more important.",
        "targets": [
          "reliable",
          "important",
          "status",
          "page"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Messages would have been useful to students.",
        "targets": [
          "Messages",
          "students",
          "useful",
          "would"
        ]
      },
      {
        "speaker": "candidate",
        "text": "However, they would have added more work to build and test.",
        "targets": [
          "However",
          "would",
          "added",
          "build"
        ]
      },
      {
        "speaker": "candidate",
        "text": "We first wanted the complaint record and its status to work correctly.",
        "targets": [
          "complaint",
          "correctly",
          "wanted",
          "record"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "How did you plan your work?",
        "targets": [
          "plan",
          "work",
          "your"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I listed the login steps, designed the table, and then tested each step.",
        "targets": [
          "listed",
          "steps",
          "table",
          "tested"
        ],
        "why": "Ordered verbs make the plan easy to follow.",
        "science": "Task decomposition: smaller steps reduce cognitive load."
      },
      {
        "speaker": "candidate",
        "text": "I started with the successful login and then added the error cases.",
        "targets": [
          "successful",
          "started",
          "login",
          "added"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Testing in stages helped me identify where a fault had been introduced.",
        "targets": [
          "introduced",
          "identify",
          "Testing",
          "stages"
        ]
      },
      {
        "speaker": "candidate",
        "text": "After that, we checked the module with the complaint screens.",
        "targets": [
          "complaint",
          "checked",
          "screens",
          "module"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "How long did the project take?",
        "targets": [
          "How",
          "long",
          "project",
          "take"
        ]
      },
      {
        "speaker": "candidate",
        "text": "About one semester.",
        "targets": [
          "semester",
          "About"
        ],
        "why": "A direct answer with a brief outline.",
        "science": "Task decomposition: stages show the work was managed."
      },
      {
        "speaker": "candidate",
        "text": "We planned first, then built and tested it in stages.",
        "targets": [
          "planned",
          "built",
          "tested",
          "stages"
        ]
      },
      {
        "speaker": "candidate",
        "text": "We began by discussing the problem and listing the essential features.",
        "targets": [
          "discussing",
          "essential",
          "features",
          "problem"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Each member then worked on an assigned part.",
        "targets": [
          "assigned",
          "member",
          "worked",
          "Each"
        ]
      },
      {
        "speaker": "candidate",
        "text": "We combined the parts and tested the complete flow before the demonstration.",
        "targets": [
          "demonstration",
          "combined",
          "complete",
          "tested"
        ]
      }
    ]
  },
  "quest_10": {
    "questID": "Quest 10",
    "title": "Technical actions, part 1",
    "subtitle": "How Arun built his part",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "Please explain your login process.",
        "targets": [
          "explain",
          "login",
          "process",
          "Please"
        ]
      },
      {
        "speaker": "candidate",
        "text": "The user enters an ID and password.",
        "targets": [
          "enters",
          "password",
          "user"
        ],
        "why": "Follows the order of events.",
        "science": "Processing fluency: a logical sequence is easier to understand and judge."
      },
      {
        "speaker": "candidate",
        "text": "The program finds the record and verifies the password against its stored hash.",
        "targets": [
          "finds",
          "verifies",
          "hash",
          "password"
        ]
      },
      {
        "speaker": "candidate",
        "text": "If the details match, the program identifies the user and allows access to that user's complaints.",
        "targets": [
          "identifies",
          "complaints",
          "details",
          "program"
        ]
      },
      {
        "speaker": "candidate",
        "text": "If they do not match, access is refused.",
        "targets": [
          "refused",
          "access",
          "match",
          "they"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I also check that the required fields are not empty.",
        "targets": [
          "required",
          "fields",
          "check",
          "empty"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Why did you not store the password itself?",
        "targets": [
          "not",
          "store",
          "password",
          "itself"
        ]
      },
      {
        "speaker": "candidate",
        "text": "If the database were exposed, readable passwords would put users at risk.",
        "targets": [
          "exposed",
          "passwords",
          "users",
          "risk"
        ],
        "why": "Cause, consequence and concern for users.",
        "science": "Perspective taking: framing security around users shows who bears the harm."
      },
      {
        "speaker": "candidate",
        "text": "Instead, the database holds a salted hash created by a password-hashing function.",
        "targets": [
          "password-hashing",
          "database",
          "function",
          "Instead"
        ]
      },
      {
        "speaker": "candidate",
        "text": "During login, the program checks the entered password against that stored value.",
        "targets": [
          "password",
          "program",
          "entered",
          "against"
        ]
      },
      {
        "speaker": "candidate",
        "text": "The original password does not need to be read back.",
        "targets": [
          "original",
          "password",
          "does",
          "need"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What does a salt do?",
        "targets": [
          "salt",
          "do",
          "What",
          "does"
        ]
      },
      {
        "speaker": "candidate",
        "text": "It is a random value used with each password, so identical passwords produce different hashes.",
        "targets": [
          "random",
          "produce",
          "different",
          "hashes"
        ],
        "why": "A short definition with its effect.",
        "science": "Plain explanation: saying a term simply is a good check of understanding it."
      },
      {
        "speaker": "candidate",
        "text": "This makes it harder to use one precomputed list against every account.",
        "targets": [
          "precomputed",
          "against",
          "account",
          "harder"
        ]
      },
      {
        "speaker": "candidate",
        "text": "It does not make a weak password strong.",
        "targets": [
          "password",
          "strong",
          "does",
          "make"
        ]
      },
      {
        "speaker": "candidate",
        "text": "So password rules and limits on repeated attempts are still important.",
        "targets": [
          "important",
          "password",
          "repeated",
          "attempts"
        ]
      }
    ]
  },
  "quest_11": {
    "questID": "Quest 11",
    "title": "Technical actions, part 2",
    "subtitle": "How Arun built his part",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "How did you prevent SQL injection?",
        "targets": [
          "prevent",
          "injection"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I used prepared statements, so user input was treated as data rather than as part of the command.",
        "targets": [
          "prepared",
          "statements",
          "treated",
          "command"
        ],
        "why": "Names the method, then explains it.",
        "science": "Specificity: an explained mechanism is harder to fake than a buzzword."
      },
      {
        "speaker": "candidate",
        "text": "The query is prepared with placeholders for the user's values.",
        "targets": [
          "placeholders",
          "prepared",
          "values",
          "query"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Those values are then supplied separately.",
        "targets": [
          "separately",
          "supplied",
          "values",
          "Those"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Why did you choose MySQL?",
        "targets": [
          "choose",
          "MySQL"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Our data had clear relationships, and I already understood MySQL well enough to use it carefully.",
        "targets": [
          "data",
          "relationships",
          "understood",
          "carefully"
        ],
        "why": "Gives technical and practical reasons.",
        "science": "Bounded rationality: a good choice under real limits need not claim to be perfect."
      },
      {
        "speaker": "candidate",
        "text": "The user and complaint records needed to be connected, which suited a relational database.",
        "targets": [
          "relational",
          "complaint",
          "connected",
          "database"
        ]
      },
      {
        "speaker": "candidate",
        "text": "MySQL also worked well with the Java application we were building.",
        "targets": [
          "application",
          "building",
          "worked",
          "MySQL"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "How did you use Git?",
        "targets": [
          "use",
          "Git"
        ]
      },
      {
        "speaker": "candidate",
        "text": "We committed small changes with clear messages and reviewed them before merging.",
        "targets": [
          "committed",
          "changes",
          "messages",
          "reviewed"
        ],
        "why": "Concrete team habit.",
        "science": "Feedback loops: early review catches errors while they are cheap to correct."
      },
      {
        "speaker": "candidate",
        "text": "We used separate branches for separate pieces of work.",
        "targets": [
          "separate",
          "branches",
          "pieces",
          "used"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Before merging, we checked the changes and resolved any conflicts together.",
        "targets": [
          "conflicts",
          "resolved",
          "together",
          "merging"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "How did you test your module?",
        "targets": [
          "test",
          "module",
          "your"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I tried correct details, a wrong password, empty fields and an unknown user.",
        "targets": [
          "tried",
          "password",
          "fields",
          "unknown"
        ],
        "why": "Lists distinct cases.",
        "science": "Considering the opposite: testing for failure counters the wish to confirm success."
      },
      {
        "speaker": "candidate",
        "text": "I wrote down what I expected in each case and compared it with what happened.",
        "targets": [
          "expected",
          "compared",
          "happened",
          "wrote"
        ]
      },
      {
        "speaker": "candidate",
        "text": "When a result differed, I corrected the code and repeated the earlier cases too.",
        "targets": [
          "corrected",
          "differed",
          "repeated",
          "earlier"
        ]
      },
      {
        "speaker": "candidate",
        "text": "That helped me check that a new change had not broken something else.",
        "targets": [
          "something",
          "helped",
          "change",
          "broken"
        ]
      }
    ]
  },
  "quest_12": {
    "questID": "Quest 12",
    "title": "Technical actions, part 3",
    "subtitle": "How Arun built his part",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "What message did a failed login show?",
        "targets": [
          "message",
          "failed",
          "show",
          "login"
        ]
      },
      {
        "speaker": "candidate",
        "text": "It said the ID or password was incorrect, without revealing which one.",
        "targets": [
          "said",
          "incorrect",
          "revealing",
          "password"
        ],
        "why": "Small detail with a security purpose.",
        "science": "Choice of information: what a system reveals shapes what an intruder can learn."
      },
      {
        "speaker": "candidate",
        "text": "The same message was used for either kind of incorrect detail.",
        "targets": [
          "incorrect",
          "message",
          "either",
          "detail"
        ]
      },
      {
        "speaker": "candidate",
        "text": "This avoids confirming whether a particular ID exists.",
        "targets": [
          "confirming",
          "particular",
          "whether",
          "avoids"
        ]
      },
      {
        "speaker": "candidate",
        "text": "The user can still understand that the details need to be checked.",
        "targets": [
          "understand",
          "details",
          "checked",
          "still"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Is your login system completely secure?",
        "targets": [
          "login",
          "system",
          "secure",
          "completely"
        ]
      },
      {
        "speaker": "candidate",
        "text": "No, I would not claim that.",
        "targets": [
          "No",
          "would",
          "claim",
          "that"
        ],
        "why": "Honest limit plus next improvement.",
        "science": "Calibration: confidence that matches the evidence is more credible than certainty."
      },
      {
        "speaker": "candidate",
        "text": "It was a student project, and I would add limits on repeated attempts.",
        "targets": [
          "project",
          "limits",
          "attempts",
          "repeated"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I would also review how the signed-in session is managed and how access is checked.",
        "targets": [
          "signed-in",
          "session",
          "managed",
          "checked"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Before real use, I would ask an experienced developer to review the system.",
        "targets": [
          "experienced",
          "developer",
          "Before",
          "review"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Security needs more than a working login page.",
        "targets": [
          "Security",
          "working",
          "needs",
          "login"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Did students benefit?",
        "targets": [
          "students",
          "benefit"
        ]
      },
      {
        "speaker": "candidate",
        "text": "In our demonstration, a student could follow a complaint in one place.",
        "targets": [
          "demonstration",
          "follow",
          "place",
          "complaint"
        ],
        "why": "Reports only what was observed.",
        "science": "Overclaiming check: separating results from hopes protects trust."
      },
      {
        "speaker": "candidate",
        "text": "We have not measured wider use.",
        "targets": [
          "measured",
          "use",
          "wider",
          "have"
        ]
      },
      {
        "speaker": "candidate",
        "text": "The demonstration showed that the basic flow worked from submission to status viewing.",
        "targets": [
          "demonstration",
          "submission",
          "viewing",
          "showed"
        ]
      },
      {
        "speaker": "candidate",
        "text": "To measure the benefit, I would ask students to use it and compare their experience with the earlier process.",
        "targets": [
          "experience",
          "students",
          "measure",
          "benefit"
        ]
      },
      {
        "speaker": "candidate",
        "text": "We have not completed that study.",
        "targets": [
          "completed",
          "study",
          "have",
          "that"
        ]
      }
    ]
  },
  "quest_13": {
    "questID": "Quest 13",
    "title": "Setbacks and teamwork, part 1",
    "subtitle": "How Arun handles difficulty",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "Please describe a difficulty you faced in the project.",
        "targets": [
          "describe",
          "difficulty",
          "faced",
          "project"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Login worked on my computer but failed on a teammate's system.",
        "targets": [
          "worked",
          "failed",
          "teammate's",
          "computer"
        ],
        "why": "States the problem plainly.",
        "science": "Narrative tension: a clear obstacle gives the following actions meaning."
      },
      {
        "speaker": "candidate",
        "text": "This became clear when we tried to run the complete project before the demonstration.",
        "targets": [
          "demonstration",
          "complete",
          "project",
          "became"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Since the code was the same, I looked at what differed between the two computers.",
        "targets": [
          "computers",
          "differed",
          "between",
          "looked"
        ]
      },
      {
        "speaker": "candidate",
        "text": "That narrowed the search.",
        "targets": [
          "narrowed",
          "search",
          "That"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "How did you respond?",
        "targets": [
          "respond"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I compared the settings and error messages, and found that our database configurations differed.",
        "targets": [
          "compared",
          "error",
          "found",
          "configurations"
        ],
        "why": "Shows a method.",
        "science": "Problem-focused coping: acting on the cause is useful when it can be changed."
      },
      {
        "speaker": "candidate",
        "text": "I checked the database name, connection settings and table structure one by one.",
        "targets": [
          "connection",
          "structure",
          "database",
          "settings"
        ]
      },
      {
        "speaker": "candidate",
        "text": "My teammate shared the error from the other computer.",
        "targets": [
          "teammate",
          "computer",
          "shared",
          "error"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Once we found the difference, we corrected it and repeated the test.",
        "targets": [
          "difference",
          "corrected",
          "repeated",
          "found"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What did you change afterwards?",
        "targets": [
          "change",
          "afterwards",
          "What"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I wrote short setup notes and kept local passwords out of the shared code.",
        "targets": [
          "wrote",
          "setup",
          "notes",
          "code"
        ],
        "why": "A fix that helps the team.",
        "science": "Process improvement: changing the system helps more than relying on memory."
      },
      {
        "speaker": "candidate",
        "text": "The notes listed the software needed and the steps to create the database.",
        "targets": [
          "software",
          "database",
          "listed",
          "needed"
        ]
      },
      {
        "speaker": "candidate",
        "text": "A teammate then followed them to check whether anything was missing.",
        "targets": [
          "teammate",
          "followed",
          "anything",
          "whether"
        ]
      },
      {
        "speaker": "candidate",
        "text": "This made the next setup easier.",
        "targets": [
          "easier",
          "setup",
          "This",
          "made"
        ]
      }
    ]
  },
  "quest_14": {
    "questID": "Quest 14",
    "title": "Setbacks and teamwork, part 2",
    "subtitle": "How Arun handles difficulty",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "Did you make a mistake yourself?",
        "targets": [
          "make",
          "mistake",
          "yourself"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Yes.",
        "targets": [
          "Yes"
        ],
        "why": "Owns the error without excuses.",
        "science": "Growth orientation: treating a mistake as information supports learning."
      },
      {
        "speaker": "candidate",
        "text": "I assumed everyone had the same setup and did not check early enough.",
        "targets": [
          "assumed",
          "check",
          "early",
          "everyone"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I had concentrated on making my own module work.",
        "targets": [
          "concentrated",
          "making",
          "module",
          "work"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I did not think enough about how others would run it.",
        "targets": [
          "enough",
          "others",
          "think",
          "about"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I told the team what I had missed and helped prepare the correction.",
        "targets": [
          "correction",
          "prepare",
          "missed",
          "helped"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "How did you feel about it?",
        "targets": [
          "feel",
          "it",
          "about"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I was frustrated at first.",
        "targets": [
          "frustrated",
          "first"
        ],
        "why": "Names the feeling briefly, then the response.",
        "science": "Emotion regulation: shifting attention to facts can steady problem solving."
      },
      {
        "speaker": "candidate",
        "text": "Writing down what I knew helped me stay focused.",
        "targets": [
          "knew",
          "focused",
          "Writing",
          "helped"
        ]
      },
      {
        "speaker": "candidate",
        "text": "The demonstration was approaching, so the problem felt urgent.",
        "targets": [
          "demonstration",
          "approaching",
          "problem",
          "urgent"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I stopped changing several things at once and recorded each result.",
        "targets": [
          "changing",
          "recorded",
          "stopped",
          "several"
        ]
      },
      {
        "speaker": "candidate",
        "text": "That gave me a calmer and more organised way to continue.",
        "targets": [
          "organised",
          "continue",
          "calmer",
          "That"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Have you disagreed with a teammate?",
        "targets": [
          "disagreed",
          "teammate",
          "Have",
          "with"
        ]
      },
      {
        "speaker": "candidate",
        "text": "We disagreed on how many details the registration form should ask for.",
        "targets": [
          "disagreed",
          "form",
          "ask",
          "registration"
        ],
        "why": "A specific, work-related disagreement.",
        "science": "Task conflict: disagreement about work differs from a personal quarrel."
      },
      {
        "speaker": "candidate",
        "text": "I preferred a short form, while my teammate wanted to collect more information at the start.",
        "targets": [
          "information",
          "preferred",
          "teammate",
          "collect"
        ]
      },
      {
        "speaker": "candidate",
        "text": "We both had a reasonable concern.",
        "targets": [
          "reasonable",
          "concern",
          "both"
        ]
      },
      {
        "speaker": "candidate",
        "text": "My teammate wanted complete records, and I wanted students to finish easily.",
        "targets": [
          "teammate",
          "complete",
          "students",
          "records"
        ]
      }
    ]
  },
  "quest_15": {
    "questID": "Quest 15",
    "title": "Setbacks and teamwork, part 3",
    "subtitle": "How Arun handles difficulty",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "How did you resolve it?",
        "targets": [
          "resolve"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I asked what each field would help us do, and we removed the ones we could not justify.",
        "targets": [
          "asked",
          "help",
          "removed",
          "justify"
        ],
        "why": "A shared test replaces argument.",
        "science": "Interest-based negotiation: asking for the purpose moves people beyond fixed positions."
      },
      {
        "speaker": "candidate",
        "text": "We kept the information needed to identify the user and act on the complaint.",
        "targets": [
          "information",
          "complaint",
          "identify",
          "needed"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Optional details were not made compulsory.",
        "targets": [
          "compulsory",
          "Optional",
          "details",
          "were"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What if your teammate had still disagreed?",
        "targets": [
          "disagreed",
          "teammate",
          "still",
          "What"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I would suggest a quick trial with a few students and follow what we learned.",
        "targets": [
          "suggest",
          "trial",
          "students",
          "learned"
        ],
        "why": "Offers evidence, not insistence.",
        "science": "Psychological safety: testing ideas lets people disagree without losing face."
      },
      {
        "speaker": "candidate",
        "text": "We would agree beforehand what we were trying to learn, such as which fields caused confusion.",
        "targets": [
          "beforehand",
          "confusion",
          "trying",
          "fields"
        ]
      },
      {
        "speaker": "candidate",
        "text": "After listening to the students, we would revise the form together.",
        "targets": [
          "listening",
          "students",
          "together",
          "revise"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "How do you take criticism of your code?",
        "targets": [
          "take",
          "criticism",
          "code",
          "your"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I ask for the example that concerns the reviewer, then check it before replying.",
        "targets": [
          "ask",
          "example",
          "check",
          "replying"
        ],
        "why": "A repeatable habit.",
        "science": "Ego defensiveness: focusing on the example keeps criticism about the work."
      },
      {
        "speaker": "candidate",
        "text": "If I disagree with a suggestion, I explain the reason and ask for an example.",
        "targets": [
          "suggestion",
          "disagree",
          "explain",
          "example"
        ]
      },
      {
        "speaker": "candidate",
        "text": "If the reviewer has found a real issue, I correct it and thank them.",
        "targets": [
          "reviewer",
          "correct",
          "found",
          "issue"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What would you do differently now?",
        "targets": [
          "do",
          "differently",
          "would",
          "What"
        ]
      },
      {
        "speaker": "candidate",
        "text": "At the start of a project, I will agree the setup and test it on every member's computer.",
        "targets": [
          "start",
          "agree",
          "test",
          "member's"
        ],
        "why": "A specific future action with a trigger.",
        "science": "Implementation intentions: 'when this, I will do that' plans aid follow-through."
      },
      {
        "speaker": "candidate",
        "text": "I will keep a short setup checklist and update it whenever the project changes.",
        "targets": [
          "checklist",
          "whenever",
          "project",
          "changes"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I will also combine our parts earlier instead of waiting until the end.",
        "targets": [
          "combine",
          "earlier",
          "instead",
          "waiting"
        ]
      },
      {
        "speaker": "candidate",
        "text": "That gives the team more time to correct problems.",
        "targets": [
          "problems",
          "correct",
          "gives",
          "That"
        ]
      }
    ]
  },
  "quest_16": {
    "questID": "Quest 16",
    "title": "Strengths and development, part 1",
    "subtitle": "Self-awareness and life outside class",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "What is your greatest strength?",
        "targets": [
          "greatest",
          "strength",
          "What",
          "your"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Patience in debugging.",
        "targets": [
          "Patience",
          "debugging"
        ],
        "why": "Strength with earlier evidence.",
        "science": "Consistency: linking to a story already told makes the claim credible."
      },
      {
        "speaker": "candidate",
        "text": "The setup problem showed me the value of checking one cause at a time.",
        "targets": [
          "problem",
          "checking",
          "cause",
          "showed"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I do not assume that the first explanation is correct.",
        "targets": [
          "explanation",
          "correct",
          "assume",
          "first"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I check the error, test one possibility and note the result.",
        "targets": [
          "possibility",
          "result",
          "check",
          "error"
        ]
      },
      {
        "speaker": "candidate",
        "text": "This helps me avoid repeating the same attempt.",
        "targets": [
          "repeating",
          "attempt",
          "helps",
          "avoid"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What is a weakness you are working on?",
        "targets": [
          "weakness",
          "working",
          "What"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I sometimes spend too long alone on a problem before asking for help.",
        "targets": [
          "spend",
          "problem",
          "help",
          "sometimes"
        ],
        "why": "A real, manageable weakness.",
        "science": "Self-awareness: a genuine limit is more informative than a disguised strength."
      },
      {
        "speaker": "candidate",
        "text": "I used to think that asking early meant I had not tried enough.",
        "targets": [
          "asking",
          "enough",
          "think",
          "early"
        ]
      },
      {
        "speaker": "candidate",
        "text": "The project showed me that a delay can also affect my teammates.",
        "targets": [
          "teammates",
          "project",
          "showed",
          "affect"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I am learning to ask with a clear account of the problem.",
        "targets": [
          "learning",
          "account",
          "problem",
          "clear"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What are you doing about it?",
        "targets": [
          "doing",
          "it",
          "about",
          "What"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I give myself thirty minutes, note what I have tried, and then ask.",
        "targets": [
          "give",
          "minutes",
          "tried",
          "ask"
        ],
        "why": "A rule that can be observed.",
        "science": "Implementation intentions: a time trigger turns a wish into an action."
      },
      {
        "speaker": "candidate",
        "text": "If the problem is urgent or blocks others, I ask sooner.",
        "targets": [
          "problem",
          "urgent",
          "blocks",
          "others"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I include the error, the steps to reproduce it and what I have already checked.",
        "targets": [
          "reproduce",
          "include",
          "already",
          "checked"
        ]
      },
      {
        "speaker": "candidate",
        "text": "This makes it easier for another person to help.",
        "targets": [
          "another",
          "easier",
          "person",
          "makes"
        ]
      }
    ]
  },
  "quest_17": {
    "questID": "Quest 17",
    "title": "Strengths and development, part 2",
    "subtitle": "Self-awareness and life outside class",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "Your resume mentions chess. Have you played competitively?",
        "targets": [
          "resume",
          "chess",
          "played",
          "competitively"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Yes, I have represented our college in chess for three years.",
        "targets": [
          "Yes",
          "represented",
          "years",
          "college"
        ],
        "why": "Confirms what he said earlier and adds one new detail.",
        "science": "Commitment: sustained participation says more than a list of brief activities."
      },
      {
        "speaker": "candidate",
        "text": "It has required regular practice alongside my studies.",
        "targets": [
          "alongside",
          "required",
          "practice",
          "regular"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I enjoy preparing for matches and reviewing them afterwards.",
        "targets": [
          "afterwards",
          "preparing",
          "reviewing",
          "matches"
        ]
      },
      {
        "speaker": "candidate",
        "text": "It is something I have continued even when results were disappointing.",
        "targets": [
          "disappointing",
          "something",
          "continued",
          "results"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What has chess taught you?",
        "targets": [
          "chess",
          "taught",
          "What"
        ]
      },
      {
        "speaker": "candidate",
        "text": "To pause and consider the reply to a move before I make it.",
        "targets": [
          "pause",
          "consider",
          "make",
          "before"
        ],
        "why": "A behaviour, not a slogan.",
        "science": "Reflective thinking: pausing can check a quick first impulse."
      },
      {
        "speaker": "candidate",
        "text": "In a match, a quick move can create a problem several turns later.",
        "targets": [
          "problem",
          "several",
          "create",
          "match"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I have learnt to consider the other player's possible reply.",
        "targets": [
          "consider",
          "possible",
          "learnt",
          "player"
        ]
      },
      {
        "speaker": "candidate",
        "text": "It has also taught me to stay attentive after making an error.",
        "targets": [
          "attentive",
          "taught",
          "making",
          "after"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Does that help in programming?",
        "targets": [
          "help",
          "programming",
          "Does",
          "that"
        ]
      },
      {
        "speaker": "candidate",
        "text": "It reminds me to ask what a change might affect.",
        "targets": [
          "ask",
          "change",
          "affect",
          "reminds"
        ],
        "why": "Makes a careful, limited link.",
        "science": "Far transfer check: skills from games do not move automatically to other fields."
      },
      {
        "speaker": "candidate",
        "text": "Testing still has to confirm it.",
        "targets": [
          "confirm",
          "Testing",
          "still"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Before changing my login code, for example, I consider which screens depend on it.",
        "targets": [
          "changing",
          "consider",
          "example",
          "screens"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I then test those connections after the change.",
        "targets": [
          "connections",
          "change",
          "those",
          "after"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Good programming habits still have to be learnt through programming itself.",
        "targets": [
          "programming",
          "through",
          "habits",
          "learnt"
        ]
      }
    ]
  },
  "quest_18": {
    "questID": "Quest 18",
    "title": "Strengths and development, part 3",
    "subtitle": "Self-awareness and life outside class",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "How do you handle a loss?",
        "targets": [
          "handle",
          "loss"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I review the game, find the turning point, and choose one thing to practise.",
        "targets": [
          "review",
          "turning",
          "point",
          "practise"
        ],
        "why": "Loss becomes a next step.",
        "science": "Attribution: focusing on controllable causes supports renewed effort."
      },
      {
        "speaker": "candidate",
        "text": "I avoid judging the whole game only by the result.",
        "targets": [
          "judging",
          "result",
          "avoid",
          "whole"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I look for the decision that changed my position and consider an alternative.",
        "targets": [
          "alternative",
          "decision",
          "position",
          "consider"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "How do you manage chess and studies?",
        "targets": [
          "manage",
          "studies",
          "chess"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I fix practice days and reduce play before examinations.",
        "targets": [
          "fix",
          "days",
          "reduce",
          "examinations"
        ],
        "why": "Shows priorities.",
        "science": "Pre-commitment: deciding in advance reduces repeated temptation and conflict."
      },
      {
        "speaker": "candidate",
        "text": "I plan the week around classes, assignments and practice.",
        "targets": [
          "assignments",
          "practice",
          "classes",
          "around"
        ]
      },
      {
        "speaker": "candidate",
        "text": "When there is a clash, I speak to the people concerned early.",
        "targets": [
          "concerned",
          "people",
          "there",
          "clash"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "How do you work under pressure?",
        "targets": [
          "work",
          "pressure",
          "under"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I list what is urgent, tell my team what may be delayed, and finish one item at a time.",
        "targets": [
          "list",
          "urgent",
          "delayed",
          "finish"
        ],
        "why": "Three actions in order.",
        "science": "Cognitive load: writing priorities down frees attention for the task."
      },
      {
        "speaker": "candidate",
        "text": "I check which task other people are waiting for.",
        "targets": [
          "waiting",
          "people",
          "check",
          "which"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I also allow time for testing instead of leaving it until the last minute.",
        "targets": [
          "testing",
          "instead",
          "leaving",
          "minute"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What do you need to learn next?",
        "targets": [
          "need",
          "learn",
          "next",
          "What"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I need to learn automated testing and how larger applications are deployed.",
        "targets": [
          "learn",
          "automated",
          "applications",
          "deployed"
        ],
        "why": "Two specific gaps.",
        "science": "Learning goal orientation: aiming to build skill makes gaps useful to name."
      },
      {
        "speaker": "candidate",
        "text": "So far, I have mainly checked my project by entering different inputs myself.",
        "targets": [
          "different",
          "entering",
          "checked",
          "project"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I want to learn how to repeat those checks automatically.",
        "targets": [
          "automatically",
          "repeat",
          "checks",
          "learn"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I also want to understand how an application is safely moved to the people who use it.",
        "targets": [
          "application",
          "understand",
          "safely",
          "people"
        ]
      }
    ]
  },
  "quest_19": {
    "questID": "Quest 19",
    "title": "Aspiration and close, part 1",
    "subtitle": "Arun joins the story and finishes",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "What role are you seeking?",
        "targets": [
          "role",
          "seeking",
          "What"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I am seeking an entry-level software developer role with backend responsibilities.",
        "targets": [
          "entry-level",
          "software",
          "backend",
          "responsibilities"
        ],
        "why": "Exact and realistic.",
        "science": "Person-job fit: a defined role helps the panel compare skills with needs."
      },
      {
        "speaker": "candidate",
        "text": "I would like to work with a team where my code is reviewed and I can learn good development practices.",
        "targets": [
          "development",
          "practices",
          "reviewed",
          "would"
        ]
      },
      {
        "speaker": "candidate",
        "text": "My project has given me a starting point.",
        "targets": [
          "starting",
          "project",
          "given",
          "point"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I am prepared to build on it with guidance.",
        "targets": [
          "prepared",
          "guidance",
          "build",
          "with"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What can you bring to our organisation?",
        "targets": [
          "bring",
          "organisation",
          "What"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I bring basic Java and database skills, careful debugging, and readiness to learn.",
        "targets": [
          "Java",
          "skills",
          "debugging",
          "readiness"
        ],
        "why": "Matches claims to earlier evidence.",
        "science": "Consistency: repeating supported themes helps them stick."
      },
      {
        "speaker": "candidate",
        "text": "In my project, I learnt to break a feature into smaller checks and follow a problem to its cause.",
        "targets": [
          "project",
          "feature",
          "smaller",
          "problem"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I am also willing to document my work and accept review.",
        "targets": [
          "document",
          "willing",
          "accept",
          "review"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I understand that I will need time to learn your systems.",
        "targets": [
          "understand",
          "systems",
          "learn",
          "that"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Why should we consider you?",
        "targets": [
          "consider",
          "you",
          "should"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I have built and tested a small part of a real need, and I can explain both its value and its limits.",
        "targets": [
          "built",
          "tested",
          "need",
          "explain"
        ],
        "why": "Confident without comparing himself with others.",
        "science": "Competence with humility: evidence plus limits sounds assured, not boastful."
      },
      {
        "speaker": "candidate",
        "text": "My experience is still at an entry level, but it is practical.",
        "targets": [
          "experience",
          "practical",
          "still",
          "entry"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I can discuss the decisions I made and the improvements my system needs.",
        "targets": [
          "improvements",
          "decisions",
          "discuss",
          "system"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I would bring the same openness to my work here.",
        "targets": [
          "openness",
          "would",
          "bring",
          "same"
        ]
      }
    ]
  },
  "quest_20": {
    "questID": "Quest 20",
    "title": "Aspiration and close, part 2",
    "subtitle": "Arun joins the story and finishes",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "Where do you hope to be in three years?",
        "targets": [
          "hope",
          "years",
          "Where",
          "three"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I hope to own larger backend features and help new team members settle in.",
        "targets": [
          "hope",
          "backend",
          "help",
          "settle"
        ],
        "why": "Ambition tied to contribution.",
        "science": "Possible selves: a concrete future picture can guide present effort."
      },
      {
        "speaker": "candidate",
        "text": "I want to become dependable at understanding a requirement, building it and testing it.",
        "targets": [
          "understanding",
          "requirement",
          "dependable",
          "building"
        ]
      },
      {
        "speaker": "candidate",
        "text": "After gaining that experience, I would like to guide newcomers with the setup and code.",
        "targets": [
          "experience",
          "newcomers",
          "gaining",
          "After"
        ]
      },
      {
        "speaker": "candidate",
        "text": "That would be a meaningful next step for me.",
        "targets": [
          "meaningful",
          "would",
          "That",
          "next"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Are you open to other kinds of work?",
        "targets": [
          "open",
          "other",
          "work",
          "kinds"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Yes, I am open to testing or support work at first, especially where I can learn the product.",
        "targets": [
          "Yes",
          "testing",
          "learn",
          "especially"
        ],
        "why": "Flexible, with a reason.",
        "science": "Adaptability signal: openness with a purpose avoids sounding directionless."
      },
      {
        "speaker": "candidate",
        "text": "I see testing and support as ways to learn how users experience a product.",
        "targets": [
          "experience",
          "testing",
          "support",
          "product"
        ]
      },
      {
        "speaker": "candidate",
        "text": "My longer-term interest is backend development.",
        "targets": [
          "longer-term",
          "development",
          "interest",
          "backend"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I would discuss opportunities to move towards it after meeting the responsibilities of my first role.",
        "targets": [
          "responsibilities",
          "opportunities",
          "discuss",
          "towards"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "What if our technology is new to you?",
        "targets": [
          "technology",
          "new",
          "What"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I would study the basics, build a small example, and ask for review.",
        "targets": [
          "study",
          "build",
          "ask",
          "review"
        ],
        "why": "A clear learning plan.",
        "science": "Self-efficacy: a known method supports confidence in unfamiliar tasks."
      },
      {
        "speaker": "candidate",
        "text": "I would begin with what the team actually uses rather than try to learn every feature.",
        "targets": [
          "actually",
          "feature",
          "rather",
          "would"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I would compare it with concepts I already know and note the differences.",
        "targets": [
          "differences",
          "concepts",
          "compare",
          "already"
        ]
      },
      {
        "speaker": "candidate",
        "text": "If I were stuck after a reasonable effort, I would ask for guidance.",
        "targets": [
          "reasonable",
          "guidance",
          "effort",
          "stuck"
        ]
      }
    ]
  },
  "quest_21": {
    "questID": "Quest 21",
    "title": "Aspiration and close, part 3",
    "subtitle": "Arun joins the story and finishes",
    "conversation": [
      {
        "speaker": "interview panel",
        "text": "Do you have any questions for us?",
        "targets": [
          "any",
          "questions",
          "us",
          "have"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Yes.",
        "targets": [],
        "why": "Asks about the work before the benefits.",
        "science": "Proactive information seeking: newcomers who ask tend to adjust more smoothly."
      },
      {
        "speaker": "candidate",
        "text": "What does a new developer usually work on in the first few months?",
        "targets": [
          "developer",
          "work",
          "first",
          "months"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I would like to understand what support is available during that period.",
        "targets": [
          "understand",
          "available",
          "support",
          "during"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "New developers usually begin with small tasks under a mentor. Do you have any other questions?",
        "targets": [
          "any",
          "other",
          "questions",
          "developers"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Is there any training for new joiners in the first months?",
        "targets": [
          "training",
          "new",
          "months",
          "joiners"
        ],
        "why": "One practical question, politely asked.",
        "science": "Proactive information seeking: newcomers who ask tend to adjust more smoothly."
      },
      {
        "speaker": "candidate",
        "text": "I am keen to improve through regular feedback.",
        "targets": [
          "feedback",
          "improve",
          "through",
          "regular"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Knowing about the initial training would help me understand what to revise before joining.",
        "targets": [
          "understand",
          "training",
          "Knowing",
          "initial"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Yes, there is an induction programme for new joiners. Are you willing to relocate?",
        "targets": [
          "willing",
          "relocate",
          "induction",
          "programme"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Yes, I am willing to relocate.",
        "targets": [
          "Yes",
          "willing",
          "relocate"
        ],
        "why": "A clear yes and one reasonable need.",
        "science": "Clarity: a definite answer removes doubt about availability."
      },
      {
        "speaker": "candidate",
        "text": "I would appreciate some notice to arrange accommodation.",
        "targets": [
          "appreciate",
          "notice",
          "accommodation",
          "arrange"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I have no difficulty with moving for the right role.",
        "targets": [
          "difficulty",
          "moving",
          "right",
          "have"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I would be grateful to know the location and joining date when they are decided.",
        "targets": [
          "grateful",
          "location",
          "joining",
          "decided"
        ]
      },
      {
        "speaker": "interview panel",
        "text": "Thank you, Arun. That concludes the interview.",
        "targets": [
          "Thank",
          "concludes",
          "interview",
          "Arun"
        ]
      },
      {
        "speaker": "candidate",
        "text": "Thank you for your time.",
        "targets": [
          "Thank",
          "time",
          "your"
        ],
        "why": "Courteous and brief, with no pleading.",
        "science": "Peak-end rule: the ending can weigh heavily in how an experience is remembered."
      },
      {
        "speaker": "candidate",
        "text": "I enjoyed discussing my project and my goals.",
        "targets": [
          "discussing",
          "enjoyed",
          "project",
          "goals"
        ]
      },
      {
        "speaker": "candidate",
        "text": "I look forward to hearing from you.",
        "targets": [
          "forward",
          "hearing",
          "look",
          "from"
        ]
      }
    ]
  }
};