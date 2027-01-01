const INTROS=[
["Computer Science / IT","Amazon — SDE I",`
Good morning. I'm Gandalf, a final-year B.E. Computer Science and Engineering student at SRM Valliammai Engineering College.|final-year Computer Engineering

My primary area of interest is backend engineering and database systems.|primary backend database
I work comfortably with Java, SQL, MySQL, and Git.|comfortably SQL MySQL
For my main academic project, I built the user authentication and relational database layer for a hostel complaint portal, replacing a manual notebook process with a tracked web system.|authentication relational tracked
To strengthen my fundamentals, I earned NPTEL certifications in Java Programming and Database Management Systems.|strengthen fundamentals certifications

Outside academics, I have played chess for the college team for three years and coordinated backend milestones for my three-member project group.|coordinated milestones project
I bring strong problem-solving skills, structured thinking, and steady teamwork under deadlines.|problem-solving structured deadlines

My goal is to grow into a backend engineer who builds reliable, scalable services.|reliable scalable services
I am excited about the Software Development Engineer I role at Amazon because of your focus on high-scale distributed systems, and I hope to contribute clean, maintainable code while learning from experienced engineering teams.|distributed contribute maintainable`],

["AI and Data Science","Microsoft — Associate Data Analyst",`
Hello, I'm Albus, a final-year B.Tech. Artificial Intelligence and Data Science student at SRM Valliammai Engineering College.|Artificial Intelligence Science

My main area of interest is data analytics and predictive modeling.|analytics predictive modeling
My technical skills include Python, SQL, Pandas, Scikit-learn, and Power BI.|technical Pandas Scikit-learn
In my third year, I built a student attendance prediction model where I audited the dataset to remove a leaking feature and ensure honest model accuracy.|audited dataset accuracy
I have also completed an NPTEL certification in Python for Data Science and reached the second round of an inter-college hackathon.|certification reached hackathon

Beyond coursework, I have presented two technical papers at department symposiums and mentored junior students on data cleaning basics.|presented mentored cleaning
My key strengths are analytical rigor, clear communication, and thorough preparation.|analytical communication preparation

I aim to build a career turning messy operational data into clear business decisions.|operational business decisions
I am keen on the Associate Data Analyst role at Microsoft because of the scale and real-world impact of your enterprise analytics, and I look forward to contributing accurate data preparation and reporting to your team.|enterprise accurate reporting`],

["Electronics and Communication","Qualcomm — Associate Embedded Engineer",`
Good afternoon. I'm Severus, a final-year B.E. Electronics and Communication Engineering student at SRM Valliammai Engineering College.|Electronics Communication Engineering

My core area of interest is embedded systems and firmware development.|embedded firmware development
I am proficient in Embedded C, C++, Arduino, and sensor interfacing.|proficient Arduino interfacing
For my main project, I built an automated soil moisture controller using a capacitive sensor and a manual override switch for farm irrigation pumps.|automated capacitive override
I also completed a two-week in-plant training at a telecom office and showcased our prototype at an inter-college project expo.|training showcased prototype

On campus, I coordinated registrations for our department symposium alongside two juniors.|coordinated registrations symposium
My core strengths are practical troubleshooting, adaptability, and organized delegation.|troubleshooting adaptability delegation

My career goal is to design reliable, real-time firmware for connected hardware.|reliable real-time hardware
I am very interested in the Associate Embedded Software Engineer role at Qualcomm because of your leadership in wireless and edge-device architectures, and I hope to contribute disciplined testing and firmware development to your engineering group.|wireless architectures disciplined`],

["Electrical and Instrumentation","Siemens — Graduate Trainee Engineer",`
Good morning. I'm Horace, a final-year B.E. Electrical and Electronics Engineering student at SRM Valliammai Engineering College.|Electrical Electronics Engineering

My primary area of interest is power distribution and industrial automation.|distribution industrial automation
My technical skills include PLC basics, MATLAB, circuit protection analysis, and reading electrical schematics.|protection analysis schematics
During my third-year industrial training at a substation, I studied live switchgear panels alongside site operators, and in college I built a motor control project with thermal overload protection.|substation switchgear overload
I have also earned an NPTEL certification in Industrial Automation.|earned certification Automation

Outside the classroom, I helped organize an electrical safety awareness programme for first-year students.|organize safety awareness
My key strengths are calm troubleshooting, active listening, and collaborative teamwork.|troubleshooting listening collaborative

My goal is to become an automation and reliability engineer working on critical electrical infrastructure.|reliability critical infrastructure
I am drawn to the Graduate Trainee Engineer role at Siemens because of your global work in building automation and power systems, and I hope to contribute strong fundamentals and disciplined site execution to your projects.|global fundamentals execution`],

["Mechanical Engineering","Caterpillar — Graduate Engineer Trainee",`
Hello, I'm Lily, a final-year B.E. Mechanical Engineering student at SRM Valliammai Engineering College.|final-year Mechanical Engineering

My main area of interest is mechanical design and quality assurance.|mechanical design assurance
I am skilled in SolidWorks, AutoCAD, engineering drawing tolerances, and shop-floor quality inspection.|SolidWorks tolerances inspection
During my one-month internship at a fabrication unit in Ambattur, I logged rejected components and traced recurring defects back to a single machine's calibration.|fabrication recurring calibration
In college, I also designed a motor bracket for a student electric cart team, coordinating directly with fabricators on joint reinforcement.|designed coordinating reinforcement
I hold a certification in CAD modeling and received recognition from my internship supervisor for defect tracking.|modeling recognition supervisor

Alongside academics, I am an active member of our student electric-vehicle team.|active member electric-vehicle
My key strengths are attention to detail, hands-on practicality, and clear communication with shop-floor teams.|attention practicality communication

I aspire to build a career designing durable, manufacturable mechanical assemblies.|durable manufacturable assemblies
I am excited about the Graduate Engineer Trainee role at Caterpillar because of your engineering standards in heavy machinery, and I hope to contribute careful design verification and quality focus to your manufacturing teams.|standards verification manufacturing`],

["Agricultural Engineering","Netafim — Graduate Field Engineer Trainee",`
Good morning. I'm Ginny, a final-year B.E. Agricultural Engineering student at SRM Valliammai Engineering College.|final-year Agricultural Engineering

My primary area of interest is rural water management and micro-irrigation systems.|rural management micro-irrigation
My technical skills include irrigation scheduling, field surveying, soil-water analysis, and AutoCAD for layout mapping.|scheduling surveying mapping
For my final-year field project near Madurantakam, I surveyed local irrigation channels alongside farmers to map water leakage and usage patterns.|surveyed channels leakage
I presented those findings at a student conference and completed a certified workshop on drip irrigation design.|findings conference certified

Outside academics, I volunteer regularly with NSS on rural outreach initiatives.|volunteer outreach initiatives
My key strengths are field adaptability, clear communication with stakeholders, and consistent follow-through.|adaptability stakeholders follow-through

My career goal is to design and implement water-efficient agricultural systems that directly help farmers.|implement water-efficient agricultural
I am very interested in the Graduate Field Engineer Trainee role at Netafim because of your global leadership in precision drip irrigation, and I hope to contribute grounded field research and dedicated on-site support to your projects.|leadership precision dedicated`]
];

const QuestDatabase=Object.fromEntries(INTROS.map(([dept,title,body],i)=>{
 const paras=body.trim().split(/\n\s*\n/).map(p=>p.split('\n').map(l=>l.split('|')));
 return ['intro_'+(i+1),{questID:'Intro '+(i+1),title,subtitle:dept,
  paragraphs:paras.map(p=>p.map(s=>s[0]).join(' ')),
  conversation:paras.flat().map(([text,t])=>({speaker:'candidate',text,targets:t.split(' ')}))}];
}));
