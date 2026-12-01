import type { ClubCategory, ClubStatus } from '../clubs/interfaces/clubs.interface';

export interface SeedUserSpec {
  email: string;
  firstName: string;
  lastName: string;
  bio: string;
  isAdmin: boolean;
}

export interface SeedMessageSpec {
  senderEmail: string;
  text: string;
  isAnnouncement?: boolean;
}

export interface SeedChannelSpec {
  title: string;
  messages: SeedMessageSpec[];
}

export interface SeedClubSpec {
  name: string;
  category: ClubCategory;
  status: ClubStatus;
  description: string;
  meeting: {
    day: string;
    time: string;
    location: string;
  };
  proposerEmail: string;
  officerEmail?: string;
  memberEmails?: string[];
  channels?: SeedChannelSpec[];
}

export interface SeedGroupChatSpec {
  title: string;
  participantEmails: string[];
  messages: SeedMessageSpec[];
}

export interface SeedDirectMessageSpec {
  participantEmails: [string, string];
  messages: SeedMessageSpec[];
}

export const DEMO_USERS: SeedUserSpec[] = [
  {
    email: 'michael.capelli@ufl.edu',
    firstName: 'Michael',
    lastName: 'Capelli',
    bio: 'Platform admin and Gator Cybersecurity Guild officer.',
    isAdmin: true,
  },
  {
    email: 'andres.godoy@ufl.edu',
    firstName: 'Andres',
    lastName: 'Godoy',
    bio: 'CS senior building Chomp in Marston basement.',
    isAdmin: false,
  },
  {
    email: 'alejandrojimenez@ufl.edu',
    firstName: 'Alejandro',
    lastName: 'Jimenez',
    bio: 'AI & ML officer, Gator Runner, and Reitz bowling regular.',
    isAdmin: false,
  },
  {
    email: 'spierrelouis@ufl.edu',
    firstName: 'Sephora',
    lastName: 'Pierre-Louis',
    bio: 'Caribbean Students Association officer and Lake Alice photographer.',
    isAdmin: false,
  },
  {
    email: 'mpatel@ufl.edu',
    firstName: 'Maya',
    lastName: 'Patel',
    bio: 'Currently living in the Marston basement until finals are over.',
    isAdmin: false,
  },
  {
    email: 'jordan.brooks@ufl.edu',
    firstName: 'Jordan',
    lastName: 'Brooks',
    bio: 'Will fight someone for a quiet booth on Lib West 5th floor.',
    isAdmin: false,
  },
  {
    email: 'sramirez2@ufl.edu',
    firstName: 'Sofia',
    lastName: 'Ramirez',
    bio: 'Successfully dodged 14 Turlington flyers today, new personal record.',
    isAdmin: false,
  },
  {
    email: 'marcuschen@ufl.edu',
    firstName: 'Marcus',
    lastName: 'Chen',
    bio: 'Only goes to the Reitz Union for bowling and free t-shirts.',
    isAdmin: false,
  },
  {
    email: 'c.bennett@ufl.edu',
    firstName: 'Chloe',
    lastName: 'Bennett',
    bio: 'Waiting for a squat rack at Southwest Rec since 2024.',
    isAdmin: false,
  },
  {
    email: 'liamoconnor@ufl.edu',
    firstName: 'Liam',
    lastName: "O'Connor",
    bio: 'Powered entirely by Broward Dining waffles and iced coffee.',
    isAdmin: false,
  },
  {
    email: 'pnair@ufl.edu',
    firstName: 'Priya',
    lastName: 'Nair',
    bio: 'Sets all alarms by Century Tower bells.',
    isAdmin: false,
  },
  {
    email: 'noah.alvarez@ufl.edu',
    firstName: 'Noah',
    lastName: 'Alvarez',
    bio: 'Professional hammock napper at Plaza of the Americas.',
    isAdmin: false,
  },
  {
    email: 'hkim3@ufl.edu',
    firstName: 'Hannah',
    lastName: 'Kim',
    bio: 'Counts the gators at Lake Alice every sunset.',
    isAdmin: false,
  },
  {
    email: 'dwashington@ufl.edu',
    firstName: 'Devon',
    lastName: 'Washington',
    bio: 'Lost my voice in Ben Hill Griffin section 12 and never got it back.',
    isAdmin: false,
  },
  {
    email: 'elena.volkov@ufl.edu',
    firstName: 'Elena',
    lastName: 'Volkov',
    bio: 'Newell Hall 3am regular, send snacks.',
    isAdmin: false,
  },
  {
    email: 'cfoster@ufl.edu',
    firstName: 'Caleb',
    lastName: 'Foster',
    bio: 'Biked to Paynes Prairie once and now it is my whole personality.',
    isAdmin: false,
  },
  {
    email: 'tmorales1@ufl.edu',
    firstName: 'Tessa',
    lastName: 'Morales',
    bio: 'Nearly took out three people on a Midtown scooter, my bad.',
    isAdmin: false,
  },
  {
    email: 'owenreynolds@ufl.edu',
    firstName: 'Owen',
    lastName: 'Reynolds',
    bio: 'Debugging in Malachowsky Hall until my laptop fan lifts off.',
    isAdmin: false,
  },
  {
    email: 'zhassan@ufl.edu',
    firstName: 'Zara',
    lastName: 'Hassan',
    bio: 'Rowdy Reptile first, computer science major second.',
    isAdmin: false,
  },
  {
    email: 'lucas.pereira@ufl.edu',
    firstName: 'Lucas',
    lastName: 'Pereira',
    bio: 'Gator Corner pasta line veteran.',
    isAdmin: false,
  },
];

const EMAIL = {
  michael: 'michael.capelli@ufl.edu',
  andres: 'andres.godoy@ufl.edu',
  alejandro: 'alejandrojimenez@ufl.edu',
  sephora: 'spierrelouis@ufl.edu',
  maya: 'mpatel@ufl.edu',
  jordan: 'jordan.brooks@ufl.edu',
  sofia: 'sramirez2@ufl.edu',
  marcus: 'marcuschen@ufl.edu',
  chloe: 'c.bennett@ufl.edu',
  liam: 'liamoconnor@ufl.edu',
  priya: 'pnair@ufl.edu',
  noah: 'noah.alvarez@ufl.edu',
  hannah: 'hkim3@ufl.edu',
  devon: 'dwashington@ufl.edu',
  elena: 'elena.volkov@ufl.edu',
  caleb: 'cfoster@ufl.edu',
  tessa: 'tmorales1@ufl.edu',
  owen: 'owenreynolds@ufl.edu',
  zara: 'zhassan@ufl.edu',
  lucas: 'lucas.pereira@ufl.edu',
} as const;

export const DEMO_CLUBS: SeedClubSpec[] = [
  {
    name: 'Gator Software Engineering Club',
    category: 'ACADEMIC',
    status: 'APPROVED',
    description:
      'Students build full stack web applications and collaborate on open source projects for campus needs. Members gain practical git workflow experience.',
    meeting: {
      day: 'Thursday',
      time: '6:00 PM',
      location: 'Malachowsky Hall 1000',
    },
    proposerEmail: EMAIL.andres,
    officerEmail: EMAIL.andres,
    memberEmails: [EMAIL.alejandro, EMAIL.sephora, EMAIL.michael, EMAIL.owen, EMAIL.zara],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.andres,
            isAnnouncement: true,
            text: 'Demo night is this Thursday at 6pm in Malachowsky Hall room 1000. Free pizza from Satchels if you show up before the seniors inhale it all.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'Wait actual Satchels pizza or are we getting Dominoes again? Asking for my dinner plans.',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'Real Satchels, we actually got club funding approved before the semester ended.',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'Praying the Malachowsky elevators do not trap anyone for twenty minutes before demos start.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'I am taking the stairs, I do not trust those elevators after midterm week.',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'If we get stuck in the elevator at least we can finish debugging on hotspot.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Reminder that the Reitz food court is right across the way before the meeting if anyone wants Panda Express first.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'Panda Express plus Satchels in the same day is peak Gainesville living.',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'Wait does anyone know if RTS bus 20 is actually running on time today or is it still a myth?',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'Bus 20 is a social construct, just walk or grab a scooter.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Last time I trusted the RTS tracker I waited 35 minutes in the rain by Norman Hall.',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'Pro tip, never trust the bus tracker when it says 2 minutes away. It will stay at 2 minutes forever.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Also bring HDMI adapters if you are presenting, the room dongle mysteriously vanished last week.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'Classic UF classroom tech, either the dongle is missing or the projector turns everything neon green.',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'I have two USBC to HDMI adapters in my backpack, I got everyone covered.',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'Zara carrying the entire club on her back as usual.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Are we doing lightning talks after the main demos or straight to networking?',
          },
          {
            senderEmail: EMAIL.andres,
            isAnnouncement: true,
            text: 'Quick update: lightning talks will be 3 minutes each right after the main demos, then pizza in the atrium.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Awesome, I am signing up for a lightning talk on making modals actually accessible.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'See everyone at 6pm, saving a slice of pepperoni for whoever fixes my merge conflict.',
          },
        ],
      },
      {
        title: 'Projects',
        messages: [
          {
            senderEmail: EMAIL.michael,
            text: 'Anyone else still haunted by the time we tried to run Docker on campus WiFi right next to the French Fries sculpture?',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Hey do not disrespect the Marston French Fries, that sculpture has seen more late night commits than GitHub.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'If anyone needs a React code review before Thursday drop your branch in here.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Just pushed the club channel view branch, can someone check if the mobile sidebar stacks cleanly?',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'Looking at it now, also make sure the skip link does not shove the sidebar sideways.',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'Wait is anyone else getting TypeScript errors after pulling main or is it just my VS Code?',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'Restart the TS server, VS Code forgets new files exist half the time.',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'That fixed it, thank you. I was about to nuke node_modules.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'Never nuke node_modules on campus WiFi unless you have an hour to spare.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Learned that lesson the hard way at 1am in Lib West.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Who set up the Vite proxy for Socket.IO? It worked on the first try and I am honestly suspicious.',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'Do not question it, just let it work and back away slowly.',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'If anyone wants to pair program on the seed script tonight I will be in Marston basement.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'Which floor? Wait basement only has one floor, my brain is fried.',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'Finals week brain rot is hitting early this semester.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Just grabbed a cold brew from the Marston Starbucks, ready to squash every CSS bug left.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Can we agree to ban inline color overrides on Bootstrap outline buttons forever?',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'Signed and notarized. Dark blue text on a blue hover button was a crime.',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'Tests are green on CI, nobody breathe near the repo until Thursday.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'Too late, I just found a typo in the README, opening a 1 line PR.',
          },
        ],
      },
      {
        title: 'Interview Prep',
        messages: [
          {
            senderEmail: EMAIL.zara,
            text: 'Just got hit with a dynamic programming question in an OA and immediately stared at the ceiling for ten minutes.',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'Classic. We are running mock interviews tomorrow at 5pm in Marston 3rd floor, bring your worst LeetCode trauma.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Count me in, I still need to practice explaining graphs without waving my hands wildly.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'Every time an interviewer asks for time complexity I suddenly forget what a logarithm is.',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'Just say O of n log n with confidence and hope they do not ask follow ups.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Please do not actually do that, they always ask follow ups.',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'Has anyone done a behavioral round lately? I need better stories than my group project almost caught fire.',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'Honestly the group project almost catching fire is the best STAR method story if you fixed it.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'True, recruiters love hearing about actual bugs you debugged under deadline.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'Does fixing a merge conflict 10 minutes before a Zoom demo count as leadership?',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'Put it on the resume as release engineering under high pressure.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'I am bringing whiteboard markers tomorrow because Marston never has any that actually write.',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'Half the markers in Marston are dry enough to start a campfire.',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'We will do two 30 minute rounds tomorrow, one coding and one system design.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Can we cover rate limiting or chat architecture for system design? We basically just built one.',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'Yeah talking about Socket.IO rooms and MongoDB indexes is free points in system design.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'Wait should I study trees or sliding window tonight?',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'Sliding window, it shows up in like half of all intern OAs.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Also practice talking out loud while coding, silence on a technical screen feels ten times longer.',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'See everyone tomorrow at 5pm on Marston 3rd floor, first person there grab the corner table.',
          },
        ],
      },
    ],
  },
  {
    name: 'Gator Tabletop & Board Games',
    category: 'OTHER',
    status: 'APPROVED',
    description:
      'Students gather weekly to play strategy board games and cooperative card games in the student union.',
    meeting: {
      day: 'Friday',
      time: '7:00 PM',
      location: 'Reitz Union Room 2365',
    },
    proposerEmail: EMAIL.andres,
    officerEmail: EMAIL.andres,
    memberEmails: [EMAIL.sephora, EMAIL.marcus, EMAIL.elena, EMAIL.lucas],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.andres,
            isAnnouncement: true,
            text: 'Friday board game night is moved to Reitz Union room 2365 at 7pm. We finally got the big tables so Catan does not spill onto the floor.',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'Huge upgrade, last week someone bumped the table and sent three settlements into the shadow realm.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Are we bringing Codenames and Wingspan again or trying that new Dune game?',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'Please bring Wingspan, I need a cozy bird game after surviving three midterms.',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'I am bringing Settlers of Catan plus the 6 player expansion so nobody gets stuck watching.',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'Also bringing Ticket to Ride and Coup for warmups while people walk over from Broward.',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'Warning everyone right now, I am not trading sheep for wheat unless it is a 2 for 1 deal.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Marcus turns into a ruthless Wall Street broker the second Catan hits the table.',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'Last time he monopolized brick for forty minutes and still lost to longest road.',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'Never forget the great brick embargo of October.',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'If anyone wants food before 7pm a few of us are hitting Gator Corner at 6.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Let me know if the soft serve machine at Gator Corner is actually working today or if it is broken again.',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'It was working at lunch, which means it will definitely be broken by 6pm.',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'I am grabbing a Pub sub on the way over, zero trust in dining hall ice cream.',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'Can we play one round of Secret Hitler at the end of the night?',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'Yes if we have at least 7 people, which we usually do once the Reitz bowling crowd wanders over.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Reminder to put all the dice back in the right boxes before we leave so Andres does not lose his mind.',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'Wait who still has my metal d20 from two weeks ago?',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'Check your backpack pocket, you literally put it in there yourself.',
          },
          {
            senderEmail: EMAIL.andres,
            isAnnouncement: true,
            text: 'Doors open at 6:45pm in Reitz 2365. Snacks and soda are on the club budget tonight.',
          },
        ],
      },
      {
        title: 'Campaigns',
        messages: [
          {
            senderEmail: EMAIL.andres,
            text: 'marston basement conference room three is booked for our dnd session tonight so bring your character sheets',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'thank god because study hotel is way too loud with everyone stressing over organic chemistry',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'i am bringing extra dice because last week someone rolled three natural ones in a row and cried',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'my wizard is level four and ready to fireball the goblin cave near gator corner',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'do we have enough snacks or should someone make a quick Publix run before we start',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'grab some sub sandwiches and sweet tea if you walk past the deli on university avenue',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'i will bring a bag of chips and some cookies from home so nobody starves',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'make sure to lock the doors when you get to marston so random freshmen do not wander into our campaign',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'my rogue is hiding behind the bookshelf just in case anyone tries to enter uninvited',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'rolling initiative right now because i want the first turn against the boss monster',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'save your attacks for the actual encounter instead of rolling random dice on the table',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'see everyone at six sharp and do not forget to update your hit points',
          },
        ],
      },
      {
        title: 'Game Night',
        messages: [
          {
            senderEmail: EMAIL.andres,
            text: 'Who brought the snacks from Publix because these cookies are already gone',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Marcus ate half of them before we even set up the board',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'I needed fuel for this campaign my character has zero defense',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'We reserved the study room at Reitz but someone locked us out',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'Just use your student ID at the side entrance it worked for me',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'Alright everyone grab your character sheets and miniatures',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'My miniature still has wet paint so do not touch the cape',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'Rolling a natural one on my first perception check is peak Gainesville luck',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'At least it is better than walking across campus in this humidity',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'Who wants to order a pizza to Broward hall after we finish',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Count me in for extra garlic sauce',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'Session ends at ten sharp so pack up your dice cleanly',
          },
        ],
      },
    ],
  },
  {
    name: 'UF AI & Machine Learning Society',
    category: 'ACADEMIC',
    status: 'APPROVED',
    description:
      'Members explore neural networks and computer vision models using Python libraries. Weekly sessions feature hands on coding tutorials and guest speakers from industry.',
    meeting: {
      day: 'Wednesday',
      time: '6:00 PM',
      location: 'Malachowsky Hall 2000',
    },
    proposerEmail: EMAIL.alejandro,
    officerEmail: EMAIL.alejandro,
    memberEmails: [EMAIL.andres, EMAIL.maya, EMAIL.owen, EMAIL.priya],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.alejandro,
            isAnnouncement: true,
            text: 'Workshop this Wednesday at 6pm in Malachowsky Hall room 2000 on fine tuning open source models on HiPerGator. Bring your UF GatorLink login.',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'Wait do we actually get GPU quota on HiPerGator or am I about to stare at a Slurm queue for three hours?',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'We got a club allocation on the A100 nodes for the workshop so nobody has to wait in the general queue.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'Huge. My laptop sounded like it was preparing for takeoff last time I tried training a CNN locally.',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'Remember when someone accidentally left a training job running all weekend and burned half the lab allocation?',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'We do not speak of the great epoch 500 incident.',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'Can we cover LoRA adapters during the workshop? I keep seeing it everywhere on r/LocalLLaMA.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Yes, we are running a live LoRA fine tune on a small dataset so everyone leaves with working code.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'Is there going to be food or should I hit Panda Express at the Reitz first?',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'Always assume you need food before a 6pm workshop in Malachowsky.',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'Wait the vending machine on the ground floor of the Reitz Union ate my two dollars yesterday, do not trust it.',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'That vending machine has a personal vendetta against CS majors.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'We have snacks and water from Publix for everyone who RSVPs before Wednesday noon.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'Are we recording the session? I have a lab in CSE until 6:15.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Yep, I will drop the slides and notebook link right here in General after we wrap up.',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'Also shoutout to whoever posted the PyTorch cheat sheet last week, that saved my midterm project.',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'That was Owen, he literally wrote it at 2am in Marston.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'Powered by iced coffee and pure panic.',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'See everyone Wednesday, praying HiPerGator VPN behaves.',
          },
          {
            senderEmail: EMAIL.alejandro,
            isAnnouncement: true,
            text: 'Reminder: install the UF Cisco AnyConnect VPN before 6pm so we do not spend twenty minutes troubleshooting SSH.',
          },
        ],
      },
      {
        title: 'Paper Reading',
        messages: [
          {
            senderEmail: EMAIL.alejandro,
            text: 'anyone read the new transformer paper dropped yesterday or are we all still recovering from ml midterm',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'i tried reading it at marston basement but the wifi died right when section two started',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'classic marston experience i just went to malachowsky atrium where the signal is actually stable',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'did anyone test that architecture on hipergator yet or is my job queue still pending',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'hipergator queue takes forever right now because everyone is training their final projects',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'true i am running my ablation study on a local laptop and hoping my fans do not melt',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'my fan sounds like a jet engine taking off in lib west third floor right now',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'campus library staff definitely hate us during paper reading season',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'worth it if we finally beat baseline accuracy on the benchmark dataset',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'speaking of benchmarks did anyone figure out why the loss function spikes around epoch fifty',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'check the learning rate warmup schedule because mine did that until I lowered the peak value',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'updating my script now thanks for saving my grade alejandro',
          },
        ],
      },
      {
        title: 'Kaggle Squad',
        messages: [
          {
            senderEmail: EMAIL.alejandro,
            text: 'anyone else training models in malachowsky basement because my laptop fans are sounding like a jet turbine',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'i ran my xgboost script on hipergator and it queued for three hours just to throw an out of memory error',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'classic move and now marston third floor is completely packed so good luck finding an outlet',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'at least publix subs are on sale this week so we can stress eat chicken tenders while tuning hyperparameters',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'do not talk about publix tenders because i am already crying over my validation loss plateauing at zero point five',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'try adjusting your learning rate before crying in the library stairwell please',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'easy for you to say alejandro when your neural network actually converges on the first try',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'he probably hardcoded the test set into his training data again',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'that explains why his accuracy metric looks suspiciously like one point zero',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'time to grab iced coffee from hub and pretend we know what gradient descent is actually doing',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'bring me a cold brew too and remember dataset cleaning counts as machine learning research',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'surely the kaggle leaderboard will forgive us for our terrible feature engineering choices by midnight',
          },
        ],
      },
    ],
  },
  {
    name: 'Gator Running Club',
    category: 'SPORTS',
    status: 'APPROVED',
    description:
      'Distance runners meet for group training sessions around campus and local trails. Paces range from easy recovery jogs to speed workouts.',
    meeting: {
      day: 'Tuesday',
      time: '6:00 PM',
      location: 'Ben Hill Griffin Stadium',
    },
    proposerEmail: EMAIL.alejandro,
    officerEmail: EMAIL.alejandro,
    memberEmails: [EMAIL.chloe, EMAIL.caleb, EMAIL.hannah, EMAIL.devon],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.alejandro,
            isAnnouncement: true,
            text: 'Tuesday evening 5k group run meets at 6pm by the Ben Hill Griffin Stadium north entrance. Pace groups from 7 minute miles up to 11 minute miles.',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'Thank goodness it finally cooled down under 85 degrees, August runs felt like jogging inside a dishwasher.',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'Are we doing the Lake Alice loop or heading down toward Depot Park today?',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Lake Alice loop for the 5k group and Depot Park out and back for anyone doing 5 miles.',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'Watch out for the geese near Lake Alice, one of them hissed at me at mile two yesterday.',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'The Lake Alice geese do not fear god or Gatorade, give them a wide berth.',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'Anyone doing stadium stairs after the run or are we pretending legs do not exist today?',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'My calves are still screaming from Sunday morning stairs, hard pass.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Stairs are optional on Tuesdays, Thursday morning is our dedicated stadium workout.',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'Who is carpooling to the Hawthorne Trail long run this Saturday at 7:30am?',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'I can fit four people in my Civic if nobody minds a trunk full of extra running shoes.',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'Claiming front seat before Caleb steals the aux cord.',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'Hey my running playlist is elite, you just hate 2000s rock.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Remember to bring reflective gear or a headlamp if you are staying out past 6:30, Museum Road gets dark fast.',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'I have two extra clip on lights in my bag if anyone forgot theirs.',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'Wait are we grabbing smoothies or hitting Publix after the run?',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'Publix fruit cup and chocolate milk is undefeated post run recovery.',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'Agreed, best five dollars you can spend in Gainesville.',
          },
          {
            senderEmail: EMAIL.alejandro,
            isAnnouncement: true,
            text: 'Signups for the Gainesville Five Points of Life race close next Friday, drop your shirt size in Race Carpools if you want the club group discount.',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'See everyone at the stadium at 6, stretching right now so I do not pull a hamstring.',
          },
        ],
      },
      {
        title: 'Morning Runs',
        messages: [
          {
            senderEmail: EMAIL.alejandro,
            text: 'we are hitting lake alice at six am so do not sleep through your alarms',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'six am is completely evil alejandro some of us stayed up late studying for ochem',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'chem is temporary running from gators is forever',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'did someone actually see a gator by lake alice yesterday or was that just a rumor',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'it was massive and sitting right on the boardwalk near the trail',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'adds character to the morning route just run faster',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'if i get chased by a reptile before sunrise i am dropping out',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'just stay behind devon he runs slow enough for both of us',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'meanwhile my shoes are still soaked from that huge puddle near ben hill griffin stadium',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'that is just standard gainesville humidity puddles never dry',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'be at the arch by five fifty or we leave without you',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'fine but someone owes me iced coffee after this',
          },
        ],
      },
      {
        title: 'Race Carpools',
        messages: [
          {
            senderEmail: EMAIL.alejandro,
            text: 'Who is driving us out to Hawthorne Trail this Saturday morning',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'I can take my sedan but Depot Park is much closer if anyone wants to carpool from there instead',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'My civic has space for four people and all our running gear plus post race Publix subs',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'That sounds amazing because waking up at five in the morning requires heavy bribery',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'Count me in for the ride and make sure we stop by the Butler Plaza location for snacks',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Awesome so Caleb takes Hannah and Devon while Chloe and I drive separately with extra water jugs',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'Just remember Gainesville humidity at dawn feels like running inside a steaming dishwasher',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'At least the finish line has free bananas and lukewarm sports drinks waiting for us',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'My legs are already sore just thinking about those rolling hills on the trail',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'We will survive as long as nobody plays country music at full blast during the drive',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Playlist control belongs to whoever arrives at the parking lot first so be early',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'See everyone at dawn and do not forget your running shoes this time Caleb',
          },
        ],
      },
    ],
  },
  {
    name: 'Caribbean Students Association',
    category: 'CULTURAL',
    status: 'APPROVED',
    description:
      'Celebrates Caribbean culture through traditional dance, music, and food sharing events. The organization provides a supportive home away from home for all students interested in Caribbean heritage.',
    meeting: {
      day: 'Friday',
      time: '6:30 PM',
      location: 'Reitz Union Room 2355',
    },
    proposerEmail: EMAIL.sephora,
    officerEmail: EMAIL.sephora,
    memberEmails: [EMAIL.sofia, EMAIL.devon, EMAIL.tessa, EMAIL.noah],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.sephora,
            isAnnouncement: true,
            text: 'General body meeting and Caribbean Trivia Night is this Friday at 6:30pm in Reitz Union room 2355. Patties and sorrel while supplies last.',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'Say no more, I am getting there at 6:15 before the beef patties disappear.',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'Are we getting spicy beef patties and veggie patties both?',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Yes, half spicy beef, a quarter chicken, and a quarter veggie so everyone is covered.',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'Wait who is making the music round playlist for trivia? Please tell me there is soca and dancehall.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'I am hosting the music round and yes, heavy soca, dancehall, kompa, and reggae.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'I am already practicing my trivia buzzer speed, my team is taking first place this time.',
          },
          {
            senderEmail: EMAIL.devon,
            text: "Last month Noah's team got second place only because they guessed Jamaica on every geography question.",
          },
          {
            senderEmail: EMAIL.noah,
            text: 'Hey it worked three times, do not knock the strategy.',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'Also are we tabling on Turlington Plaza next Tuesday for the cultural showcase?',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Yes, from 11am to 2pm right near the potato statue. Drop your available hour in Events.',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'I can cover 11 to 12 right after my class in Little Hall.',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'I got 12 to 1, bringing the Bluetooth speaker so our table actually has good energy.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'Just do not blast it too loud or the Turlington preachers will try to out yell the speaker.',
          },
          {
            senderEmail: EMAIL.sofia,
            text: "Honestly the speaker might save everyone's ears on Turlington.",
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'If anyone wants to help set up the trivia projector on Friday meet me at Reitz 2355 at 6pm.',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'I will be there at 6, bringing extra napkins and cups from Publix.',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'Wait is there a prize for the winning trivia team?',
          },
          {
            senderEmail: EMAIL.sephora,
            isAnnouncement: true,
            text: 'First place team gets free tickets to the spring cultural showcase plus bragging rights until next semester.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'Say less, studying Caribbean flags all night.',
          },
        ],
      },
      {
        title: 'Events',
        messages: [
          {
            senderEmail: EMAIL.sephora,
            text: 'Hey everyone we need to finalize the flyer designs before our table setup at Turlington Plaza tomorrow.',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'I can print the flyers at Marston Science Library after my ten o clock class finishes.',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'Make sure you grab extra tape because the wind near the podium always tears down our posters.',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'Can someone bring the bluetooth speaker from the storage locker in Reitz Union.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'I got the speaker and charged it fully so the bass will actually shake the courtyard.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Awesome work Noah because we want everyone walking across Plaza of the Americas to hear our music.',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'Are we still doing the plantain chips and patties tasting table during the social hour.',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'Yes my aunt is baking three trays of beef patties and picking them up from Publix early Saturday.',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'I can bring boxes of soda and cups so people do not crowd around the cooler.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'That sounds solid and I will set up the sign up sheet near the front entrance.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Remember wear your green club shirts so new members can spot us easily in the crowd.',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'Got my shirt washed and ready see yall at the tables by noon.',
          },
        ],
      },
      {
        title: 'Music & Food',
        messages: [
          {
            senderEmail: EMAIL.sephora,
            text: 'Welcome everyone to the music and food channel for our caribbean students association.',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'Who is bringing plantains to the next potluck because my air fryer is working overtime.',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'Publix chicken tender subs are good but nothing beats actual stewed chicken and rice.',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'We need a massive playlist for the upcoming social at Reitz Union.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'Put some reggaeton and soca on there and the dance floor will fill up immediately.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Make sure you add some kompa tracks too so the vibe is complete.',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'I tried cooking oxtail yesterday and it took four hours but it was so worth it.',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'Four hours is dedication and honestly you deserve an award for that.',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'Let us order from that Caribbean spot near campus for our next meeting.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'Their curry goat is legendary and everyone in this chat needs to try it.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Agreed and we will finalize the food menu during our general body meeting.',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'Can not wait for the music lineup reveal because last semester was iconic.',
          },
        ],
      },
    ],
  },
  {
    name: 'Lake Alice Photography Club',
    category: 'OTHER',
    status: 'APPROVED',
    description:
      'Members explore local wildlife photography and master manual camera settings around campus nature spots.',
    meeting: {
      day: 'Thursday',
      time: '5:15 PM',
      location: 'Baughman Center Lawn',
    },
    proposerEmail: EMAIL.sephora,
    officerEmail: EMAIL.sephora,
    memberEmails: [EMAIL.hannah, EMAIL.jordan, EMAIL.priya, EMAIL.caleb],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.sephora,
            isAnnouncement: true,
            text: 'Golden hour photo walk meets Thursday at 5:15pm by the Baughman Center. Bring tripods if you want to stay for the bat emergence.',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'Finally a week where it is not pouring rain at 5pm.',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'Anyone have a 70 to 200 lens I can test out for five minutes? I want to get a sharp gator shot without standing two feet from the water.',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'I got you, bringing my telephoto lens and an extra SD card.',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'Reminder to charge your batteries now, I showed up with 4 percent last Thursday and had to shoot on my phone.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Phone cameras are totally welcome too, half our best sunset shots last month came off iPhones.',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'Are we walking all the way to the bat houses or staying near the wooden boardwalk?',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Boardwalk first for reflections, then bat houses around 5:55pm.',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'Praying the mosquitoes do not carry me off into the swamp this week.',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'Bringing two cans of bug spray for the group, nobody gets eaten on my watch.',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'Can we do a Lightroom editing session next week in Lib West? My night shots still look super grainy.',
          },
          {
            senderEmail: EMAIL.sephora,
            isAnnouncement: true,
            text: 'Good idea, I will book a study room on Lib West 3rd floor for Tuesday night editing critique.',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'Count me in, see everyone at the Baughman Center Thursday.',
          },
        ],
      },
      {
        title: 'Sunset Walks',
        messages: [
          {
            senderEmail: EMAIL.sephora,
            text: 'everyone meet by the bat houses before sunset so we do not miss the golden hour light',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'my camera battery is at ten percent because I forgot to charge it after our last outing',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'classic move hannah just use your phone and pretend it is aesthetic film photography',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'did anyone see the huge alligator hanging out near the boardwalk by lake Alice earlier today',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'that gator is just trying to get a free modeling session for his portfolio',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'please keep a safe distance everyone we do not want any wildlife incidents on our walk',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'we should head toward the baughman center next the reflections on the pond look amazing right now',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'plaza of the Americas had so many flyers today my shoes are basically glued down with paper scraps',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'walking past library west always makes me stressed even when I am just going to take pictures',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'sunset over the trees by century tower is actually unbeatable if we catch the angle right',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'upload your best shots to our shared drive tonight so we can pick favorites for the club showcase',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'sounds good see you all at our next meeting on Thursday',
          },
        ],
      },
      {
        title: 'Gear Talk',
        messages: [
          {
            senderEmail: EMAIL.sephora,
            text: 'who brought the heavy carbon fiber tripod to lake alice because my shoulders are screaming',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'that was me and honestly it doubles as a defense weapon against aggressive alligators',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'speaking of alligators I dropped my favorite prime lens in the swamp water yesterday',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'please tell me you fished it out before the gators used it as a chew toy',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'rice bags will not save that lens after a swim in lake alice muck',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'reminder that club dues cover lens rentals so stop crying over your drowned gear',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'does the rental pool include that massive telephoto zoom lens everyone fights over',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'only if you sign up three weeks in advance and promise not to drop it',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'i tried reserving it for the sunset shoot but someone booked it for bird watching',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'guilty as charged those ospreys by the bat houses demand high shutter speeds',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'meet at lib west courtyard at midnight for our campus light trails project',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'bring extra batteries because my camera dies the second I step outside',
          },
        ],
      },
    ],
  },
  {
    name: 'Gator Cybersecurity Guild',
    category: 'ACADEMIC',
    status: 'APPROVED',
    description:
      'Students practice ethical hacking techniques and participate in collegiate capture the flag cybersecurity tournaments. Members learn network defense fundamentals and cryptography basics.',
    meeting: {
      day: 'Friday',
      time: '6:00 PM',
      location: 'Malachowsky Hall 3001',
    },
    proposerEmail: EMAIL.michael,
    officerEmail: EMAIL.michael,
    memberEmails: [EMAIL.andres, EMAIL.owen, EMAIL.zara, EMAIL.elena],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.michael,
            isAnnouncement: true,
            text: 'Weekly CTF practice is tonight at 6pm in Malachowsky Hall room 3001. We are running a fresh set of web and binary challenges.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'Already spinning up Kali in a VM, apologies in advance for my laptop sounding like a leaf blower.',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'Wait are we allowed to use Burp Suite Community or are we doing raw curl tonight?',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'Burp Suite is totally fine, just do not run automated scanners against actual UF servers please.',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'Speaking from experience, UFIT will email you faster than your professor replies to Canvas messages.',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'Haha wait did someone actually nmap a campus printer last semester?',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'We will neither confirm nor deny the Marston printer incident.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'Are there beginner friendly web challenges tonight? My friend wants to come check out the club.',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'Yep, challenges 1 through 3 are beginner friendly SQL injection and broken auth.',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'Broken auth is basically our favorite topic after making sure logout actually kills WebSocket sessions.',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'Too soon, I literally just wrote the tests for that today.',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'Bringing extra energy drinks from Publix for anyone staying past 8pm for the binary reverse engineering round.',
          },
          {
            senderEmail: EMAIL.michael,
            isAnnouncement: true,
            text: 'SunshineCTF team signups close this Sunday night. Drop your handle in CTF Team if you want a spot on the UF roster.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'See everyone in Malachowsky 3001 at 6.',
          },
        ],
      },
      {
        title: 'CTF Team',
        messages: [
          {
            senderEmail: EMAIL.michael,
            text: 'everyone login to the ctf platform before the meeting starts in malachowsky',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'my kali vm crashed right when the crypto challenge dropped',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'did anyone grab subs from publix before coming to marston',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'sunshine ctf starts tonight so do not schedule any sleep',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'my sql injection script keeps throwing syntax errors on port 80',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'check your quotes in the payload before running sqlmap again',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'finally cracked the hash after three hours of brute forcing',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'marston basement wifi is dropping packets again',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'stop torrenting linux isos during the competition',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'who brought energy drinks because my caffeine level is zero',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'we are currently in second place on the leaderboard keep pushing',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'gator nation is about to sweep this entire CTF',
          },
        ],
      },
      {
        title: 'Lab Help',
        messages: [
          {
            senderEmail: EMAIL.owen,
            text: 'anyone know why wireshark keeps dropping packets on the fourth floor of marston',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'probably because the concrete bunker blocks all the wifi signals',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'true wait let me check my interface settings in linux again',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'michael are you holding office hours in malachowsky today',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'yeah in room three hundred and twelve until five pm',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'awesome bring your hardware token for the key exchange lab please',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'wait my ssh key just threw permission denied again',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'did you check file permissions on your id rsa file',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'chmod six hundred fixed it thanks zara',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'anytime just make sure you dont push keys to github public repos',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'lol learned that the hard way freshman year',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'see everyone in the lab in ten minutes',
          },
        ],
      },
    ],
  },
  {
    name: 'Gator Robotics Collective',
    category: 'ACADEMIC',
    status: 'APPROVED',
    description:
      'Engineering majors design autonomous mobile robots and test sensor navigation code in the lab. Teams compete annually in regional robotics competitions.',
    meeting: {
      day: 'Monday',
      time: '5:30 PM',
      location: 'Malachowsky Hall 300',
    },
    proposerEmail: EMAIL.owen,
    officerEmail: EMAIL.owen,
    memberEmails: [EMAIL.michael, EMAIL.maya, EMAIL.zara, EMAIL.liam],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.owen,
            isAnnouncement: true,
            text: 'Hey everyone remember our meeting tonight at Malachowsky Hall room three hundred for the annual soldering workshop.',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'Can someone swipe me into Reitz for a chicken sandwich before meeting because my id card stopped working again.',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'Just take the RTS bus 11 it gets you right past Reitz in ten minutes.',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'Publix sub is way better than anything at Reitz though.',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'True but Panda Express orange chicken at Reitz is elite when you are starving after Marston.',
          },
          {
            senderEmail: EMAIL.owen,
            isAnnouncement: true,
            text: 'Also please bring your laptops with Arduino IDE installed so we can flash the motor controllers.',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'My laptop battery dies if I look at it wrong so I need a desk near an outlet in Marston floor two.',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'Marston second floor is impossible to find a seat in during midterm season.',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'Just go to Library West instead or hang out in the Malachowsky lobby.',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'Malachowsky lobby has those nice big tables where we can test the drive base without running over someone.',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'Who left their soldering iron plugged in on the workbench because the tip looks completely fried.',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'That was probably me sorry I rushed to catch the 122 bus.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'Please check your gear before leaving the lab so we do not lose more tools.',
          },
        ],
      },
      {
        title: 'Build Lab',
        messages: [
          {
            senderEmail: EMAIL.michael,
            text: 'The new ultrasonic sensor wiring keeps throwing an error on the serial monitor.',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'Check your ground pin connection because mine was loose earlier today.',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'Did anyone grab extra zip ties from Gator Corner storage or are we out.',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'We have a whole box of zip ties under the main assembly table.',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'The motor driver is getting super hot after running for just two minutes.',
          },
          {
            senderEmail: EMAIL.owen,
            text: 'We need to add a heat sink or lower the PWM frequency on those pins.',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'I can solder a heat sink on right now if someone hands me the thermal paste.',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'Thermal paste is in the top drawer next to the wire strippers.',
          },
        ],
      },
    ],
  },
  {
    name: 'Pre-Med Peer Network',
    category: 'ACADEMIC',
    status: 'APPROVED',
    description:
      'Undergraduate students share MCAT study strategies and organize medical school application workshops. Upperclassmen mentor newer members through prerequisite coursework.',
    meeting: {
      day: 'Thursday',
      time: '6:00 PM',
      location: 'Little Hall 101',
    },
    proposerEmail: EMAIL.priya,
    officerEmail: EMAIL.priya,
    memberEmails: [EMAIL.maya, EMAIL.hannah, EMAIL.elena, EMAIL.chloe],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.priya,
            isAnnouncement: true,
            text: 'organic chemistry review session is tomorrow at marston fourth floor bring your flashcards',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'does anyone have past exams for biochemistry',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'check the drive i uploaded a folder last night',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'bless you i was drowning in amino acids',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'shands volunteering starts at five so i might be late',
          },
          {
            senderEmail: EMAIL.priya,
            isAnnouncement: true,
            text: 'mandatory meeting next tuesday wear your club shirts for the group photo',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'where even are the club shirts',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'they are sitting on my desk in my dorm at broward hall',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'classic broward hall energy',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'can someone grab me a sub from publix before the meeting',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'only if you buy me a sweet tea',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'deal see you all at reitz',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'leaving newell now see you soon',
          },
        ],
      },
      {
        title: 'MCAT Study',
        messages: [
          {
            senderEmail: EMAIL.priya,
            text: 'who wants to drill cars passages tonight',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'please no cars destroys my soul',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'we can do biology instead if you prefer',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'biology sounds much better than cars right now',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'lib west third floor is pretty quiet right now lets meet there',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'sounds good grabbing my notes from my apartment',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'bring extra highlighter fluid mine died',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'see you all in ten minutes',
          },
        ],
      },
    ],
  },
  {
    name: 'Hispanic Student Association',
    category: 'CULTURAL',
    status: 'APPROVED',
    description:
      'Fosters community and cultural awareness through social events and professional networking. Members celebrate Hispanic heritage and collaborate on campus wide cultural showcases.',
    meeting: {
      day: 'Tuesday',
      time: '7:00 PM',
      location: 'Reitz Union Room 2355',
    },
    proposerEmail: EMAIL.sofia,
    officerEmail: EMAIL.sofia,
    memberEmails: [EMAIL.alejandro, EMAIL.noah, EMAIL.tessa, EMAIL.lucas],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.sofia,
            isAnnouncement: true,
            text: 'Welcome everyone to our new semester chat space please check our website for upcoming GBM details.',
          },
          {
            senderEmail: EMAIL.sofia,
            isAnnouncement: true,
            text: 'Remember that dues are due before our next social event on Friday.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Does anyone want to grab coffee at Reitz before the meeting starts.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'I am already at Turlington trying to dodge flyer people good luck out there.',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'Grab me an iced cafecito from Mi Apa on your way over please.',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'Mi Apa lines are insane right now because everyone woke up late.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'True student lifestyle at its finest right before noon exams.',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'Did anyone finish the accounting homework because I am completely lost.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'Accounting is impossible this semester we should form a study group.',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'Count me in if we meet near Library West.',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'Focus on club tasks first before planning study sessions guys.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'We are multitasking like true Gators here.',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'Publix sub run after this meeting who is down.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'Chicken tender sub is the only correct choice.',
          },
        ],
      },
      {
        title: 'Events',
        messages: [
          {
            senderEmail: EMAIL.sofia,
            text: 'We need volunteers for our cultural showcase booth at the Plaza of the Americas.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Put me down for setup duty in the morning.',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'I can bring extra speakers and aux cables for the music.',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'I will help with flyer distribution around Beaty Towers.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'Can I manage the food station because I make great empanadas.',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'Noah you are definitely in charge of food logistics now.',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'Make sure we have extra extension cords for the sound system.',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'Everything is set for an amazing turnout this year.',
          },
        ],
      },
    ],
  },
  {
    name: 'UF Asian Student Union',
    category: 'CULTURAL',
    status: 'APPROVED',
    description:
      'Unites Asian American and Pacific Islander student organizations to promote cultural education and civic engagement. Weekly meetings feature guest speakers and collaborative community service projects.',
    meeting: {
      day: 'Wednesday',
      time: '6:30 PM',
      location: 'Reitz Union Room 329',
    },
    proposerEmail: EMAIL.marcus,
    officerEmail: EMAIL.marcus,
    memberEmails: [EMAIL.maya, EMAIL.hannah, EMAIL.priya, EMAIL.zara],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.marcus,
            isAnnouncement: true,
            text: 'general body meeting is tomorrow at reitz union room three two nine remember to bring your laptop',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'does anyone want bento before the meeting starts',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'i am down for some bento but tea stori boba sounds even better right now',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'tea stori line is going to be so long because everyone has classes ending at the same time',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'we can just mobile order ahead so we do not have to wait',
          },
          {
            senderEmail: EMAIL.marcus,
            isAnnouncement: true,
            text: 'please remember that night market planning committee meets right after this in libwest',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'lib west is so packed today i could barely find a single seat near the outlets',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'marston basement is worse the silence there is almost loud',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'turlington plaza flyers are out of control today my backpack is full of club cards',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'publix sub is the only thing keeping me awake through my afternoon lecture',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'make sure everyone fills out the attendance form before leaving tonight',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'already submitted it five minutes ago so you are good',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'see you all tomorrow at reitz',
          },
        ],
      },
      {
        title: 'Night Market',
        messages: [
          {
            senderEmail: EMAIL.marcus,
            text: 'we need more volunteers for the dumpling folding station this year',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'i can help out with folding if someone teaches me the proper technique',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'i got you covered since my grandma taught me how to do it fast',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'what about music production for the outdoor stage area',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'i have a playlist ready to go with all the best tracks',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'sounds great let us test the sound system setup this weekend',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'bring snacks because testing always takes way longer than expected',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'will bring some pastries from the asian market near archer road',
          },
        ],
      },
    ],
  },
  {
    name: 'Gator Film & Cinema Society',
    category: 'CULTURAL',
    status: 'APPROVED',
    description:
      'Explores international and independent cinema through weekly screenings and post film discussions. Members collaborate on short film projects and attend local film festivals.',
    meeting: {
      day: 'Friday',
      time: '7:00 PM',
      location: 'Reitz Union Auditorium',
    },
    proposerEmail: EMAIL.jordan,
    officerEmail: EMAIL.jordan,
    memberEmails: [EMAIL.andres, EMAIL.marcus, EMAIL.tessa, EMAIL.liam],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.jordan,
            isAnnouncement: true,
            text: 'welcome everyone to our new semester of movie nights in the Reitz Union auditorium',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'anyone else staying up past three am in Lib West studying film theory',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'that place feels like a medieval dungeon during finals week',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'at least the vending machines still take cash',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'we are showing nosferatu this Friday night so bring your blankets',
          },
          {
            senderEmail: EMAIL.jordan,
            isAnnouncement: true,
            text: 'remember dues are due before the screening starts or bring snacks to share',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'bringing two bags of publix popcorn to save the day',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'publix subs are the real reason I joined this club',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'we are discussing film critiques after the credits roll',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'do not forget we need someone to run the projector upstairs',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'i can do it since my laptop actually has an HDMI port',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'miracles do happen on campus',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'see you all at seven pm sharp',
          },
        ],
      },
      {
        title: 'Watch Parties',
        messages: [
          {
            senderEmail: EMAIL.liam,
            text: 'who is coming to watch parasite at my apartment tonight',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'i am bringing soda and cups',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'i will bring extra folding chairs since my car is full',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'hope your AC works because my apartment feels like a swamp',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'we can also walk over to the Hippodrome downtown next week if anyone wants indie films',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'that sounds amazing let us check ticket prices',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'student discounts usually apply on weekdays',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'sounds like a plan see you guys tonight',
          },
        ],
      },
    ],
  },
  {
    name: 'UF International Coffee Hour',
    category: 'CULTURAL',
    status: 'APPROVED',
    description:
      'Connects domestic and international students over coffee and cultural exchange activities. Weekly gatherings provide a relaxed environment to practice languages and build global friendships.',
    meeting: {
      day: 'Thursday',
      time: '6:00 PM',
      location: 'Reitz Union Room 365',
    },
    proposerEmail: EMAIL.liam,
    officerEmail: EMAIL.liam,
    memberEmails: [EMAIL.sephora, EMAIL.sofia, EMAIL.elena, EMAIL.lucas],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.liam,
            isAnnouncement: true,
            text: 'welcome everyone to another semester of global coffee tasting and avoiding 8am classes',
          },
          {
            senderEmail: EMAIL.liam,
            isAnnouncement: true,
            text: 'our first meeting is this Thursday at the Reitz Union room 365 starting at 6pm',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'does anyone know if Opus Coffee is still doing that loyalty card deal',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'only on Tuesdays if you bring your own mug from home',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'I tried bringing a thermos last week and the barista looked at me like I spoke ancient Greek',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'that is just standard Gainesville customer service energy',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'stop bullying the local baristas we need their iced lattes to survive finals',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'speaking of finals does anyone want to study at Marston Science Library basement later',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'only if we can secure the corner table near the vending machines that take tap to pay',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'Marston basement after midnight feels like a psychology experiment without the consent forms',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'true but the whiteboard markers actually work down there unlike Library West',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'reminder to please RSVP on the portal so we know how many bags of Colombian beans to buy',
          },
        ],
      },
      {
        title: 'Weekly Hangouts',
        messages: [
          {
            senderEmail: EMAIL.lucas,
            text: "who is heading over to Wyatt's Coffee on Downtown for the afternoon shift",
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'I will be there around three after my organic chemistry lecture finishes',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'save me a seat by the window because my laptop battery charger broke',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'you can use my portable brick if you buy me a blueberry muffin',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'deal but you owe me five dollars for gas from last weekend',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'stop arguing about five dollars and bring some ground cinnamon for the cold brew batch',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'cinnamon in cold brew sounds like a trap invented by senior engineering majors',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'trust the process it tastes incredible when it is eighty degrees outside in November',
          },
        ],
      },
    ],
  },
  {
    name: 'UF Intramural Pickleball Club',
    category: 'SPORTS',
    status: 'APPROVED',
    description:
      'Students gather at the outdoor courts to play competitive matches and casual rallies. Membership is open to all skill levels.',
    meeting: {
      day: 'Friday',
      time: '6:00 PM',
      location: 'Southwest Rec',
    },
    proposerEmail: EMAIL.devon,
    officerEmail: EMAIL.devon,
    memberEmails: [EMAIL.michael, EMAIL.chloe, EMAIL.marcus, EMAIL.caleb],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.devon,
            isAnnouncement: true,
            text: 'our match against the engineering society is locked in for friday night at southwest rec so bring your best paddle game',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'my backhand is still recovering from running into a pole near broward hall last week',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'just bought a pack of neon balls at publix so we will actually be able to see them when the sun goes down',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'flavet field is way too windy today my serves were literally landing in the next zip code',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'anyone want to grab some late night cookies at insomnia before practice starts',
          },
          {
            senderEmail: EMAIL.devon,
            isAnnouncement: true,
            text: 'remember dues are due before midnight or else you lose your priority court booking slot',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'sent my venmo over to devon check your notifications',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'caleb you better not show up in crocs again because you tripped over your own shoes last time',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'crocs are aerodynamic mode you just do not understand high fashion',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'honestly the foam gives me extra bounce on every volley',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'surely physics works that way caleb',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'cant wait to see everyone get destroyed by physics on court four',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'see you all at six sharp',
          },
        ],
      },
      {
        title: 'Court Signups',
        messages: [
          {
            senderEmail: EMAIL.devon,
            text: 'dropping the new court schedule for next week so claim your slots fast',
          },
          {
            senderEmail: EMAIL.michael,
            text: 'locking down court two for monday afternoon with caleb',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'make sure we get court two near the shade because afternoon heat is brutal',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'claiming court one for tuesday morning before my eight am lecture',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'putting my name down for wednesday night doubles with anyone who is brave enough',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'i will play with you marcus but only if you promise to actually run for the drop shots',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'deal as long as we get boba afterwards',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'schedule is finalized everyone double check your times before heading over',
          },
        ],
      },
    ],
  },
  {
    name: 'Swamp Climbing Collective',
    category: 'SPORTS',
    status: 'APPROVED',
    description:
      'Bouldering enthusiasts practice technique and share training tips on the wall. Shoes and chalk are available for new members.',
    meeting: {
      day: 'Thursday',
      time: '6:00 PM',
      location: 'Southwest Rec',
    },
    proposerEmail: EMAIL.chloe,
    officerEmail: EMAIL.chloe,
    memberEmails: [EMAIL.alejandro, EMAIL.caleb, EMAIL.noah, EMAIL.jordan],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.chloe,
            isAnnouncement: true,
            text: 'hey everyone meeting at southwest rec tonight for bouldering bring your chalk bags',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'i am bringing extra tape for my fingers',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'did anyone leave a left climbing shoe at the knot last week',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'that was probably mine actually',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'classic noah losing gear again',
          },
          {
            senderEmail: EMAIL.chloe,
            isAnnouncement: true,
            text: 'remember dues are due before regionals next month',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'paying mine via venmo right now',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'publix sub run before we head to southwest rec',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'classic order chicken tender sub of course',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'always the chicken tender sub',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'meet at the front entrance at six pm sharp',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'sounds good see you all there',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'stoked for this session',
          },
        ],
      },
      {
        title: 'Gym Carpools',
        messages: [
          {
            senderEmail: EMAIL.jordan,
            text: 'who has space in their civic for depot park climbing tomorrow morning',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'i can drive three people from rawlings hall',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'i will hop in with you noah',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'save a seat for me as well',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'perfect we have a full car',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'i am driving separately straight from class at Little Hall',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'meet by the bike racks at eight am',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'sounds like a plan',
          },
        ],
      },
    ],
  },
  {
    name: 'UF Ultimate Frisbee',
    category: 'SPORTS',
    status: 'APPROVED',
    description:
      'Players scrimmage and drill throwing mechanics during weekly pickup games. All experience levels join in every session.',
    meeting: {
      day: 'Wednesday',
      time: '6:00 PM',
      location: 'Flavet Field',
    },
    proposerEmail: EMAIL.caleb,
    officerEmail: EMAIL.caleb,
    memberEmails: [EMAIL.devon, EMAIL.liam, EMAIL.tessa, EMAIL.lucas],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.caleb,
            isAnnouncement: true,
            text: 'practice at flavet field tonight unless the humidity melts our discs',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'i am bringing sub sandwiches from publix so nobody passes out',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'can someone please bring extra cones because we lost three last week',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'lucas has them in his trunk probably buried under dirty cleats',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'they are safe and sound in my room stop slandering me',
          },
          {
            senderEmail: EMAIL.caleb,
            isAnnouncement: true,
            text: 'bring both white and dark jerseys so we can actually run scrimmages',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'my white jersey is currently pink because i washed it with red socks',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'bold fashion choice for ultimate frisbee',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'flavet grass is super muddy after that morning storm anyway',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'my cleats are going to weigh ten pounds by the end of practice',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'classic gainesville weather keeping us humble',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'see everyone at the field in twenty minutes',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'remember to stretch before we start throwing',
          },
        ],
      },
      {
        title: 'Scrimmages',
        messages: [
          {
            senderEmail: EMAIL.liam,
            text: 'who is setting up the cones at hume field today',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'i can do it if someone gives me a ride from southwest rec',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'i am leaving southwest rec right now hop in',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'save me a spot on the handler line please',
          },
          {
            senderEmail: EMAIL.caleb,
            text: 'stack offense today because our vertical game needs serious work',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'as long as we do not run zone defense in this heat',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'zone defense is literally cardio torture',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'stop complaining and start running',
          },
        ],
      },
    ],
  },
  {
    name: 'Gator Rowing & Kayak Club',
    category: 'SPORTS',
    status: 'APPROVED',
    description:
      'Members practice on the water and use ergometers for endurance training. Sessions prepare crews for regional regattas.',
    meeting: {
      day: 'Friday',
      time: '5:00 AM',
      location: 'Lake Wauburg',
    },
    proposerEmail: EMAIL.hannah,
    officerEmail: EMAIL.hannah,
    memberEmails: [EMAIL.chloe, EMAIL.noah, EMAIL.devon, EMAIL.sofia],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.hannah,
            isAnnouncement: true,
            text: 'Remember practice starts at five in the morning tomorrow so set your alarms.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'Why does the sun refuse to exist when we row.',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'My soul leaves my body every time my alarm goes off at four thirty.',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'At least we get Publix subs after we finish on the water.',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'Publix chicken tender subs are the only reason I wake up.',
          },
          {
            senderEmail: EMAIL.hannah,
            isAnnouncement: true,
            text: 'Please remember to wipe down the erg machines after practice or I will make everyone run Paynes Prairie.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'Paynes Prairie sounds like a medieval torture method.',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'Has anyone seen my water bottle with the stickers.',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'I think it is still sitting by the dock at Lake Wauburg.',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'We should stop by Cupbop after practice instead.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'Cupbop sounds amazing right now.',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'Just make sure you are all on time tomorrow morning.',
          },
        ],
      },
      {
        title: 'Lake Wauburg',
        messages: [
          {
            senderEmail: EMAIL.chloe,
            text: 'The water is actually glass this morning.',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'Watch out for alligators near the boathouse.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'An alligator stole my sandal last week so I am taking no chances.',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'Newnans Lake was way windier yesterday compared to here.',
          },
          {
            senderEmail: EMAIL.hannah,
            text: 'Great job on the drills everyone.',
          },
          {
            senderEmail: EMAIL.chloe,
            text: 'My arms feel like overcooked noodles.',
          },
          {
            senderEmail: EMAIL.devon,
            text: 'Time to go back to Hume Hall and sleep for ten hours.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'See you all tomorrow before sunrise.',
          },
        ],
      },
    ],
  },
  {
    name: 'Plaza Hammock Society',
    category: 'OTHER',
    status: 'APPROVED',
    description:
      'Campus residents hang hammocks between historic oak trees to relax and study between classes.',
    meeting: {
      day: 'Monday',
      time: '4:00 PM',
      location: 'Plaza of the Americas',
    },
    proposerEmail: EMAIL.noah,
    officerEmail: EMAIL.noah,
    memberEmails: [EMAIL.sephora, EMAIL.jordan, EMAIL.tessa, EMAIL.liam],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.noah,
            isAnnouncement: true,
            text: 'Welcome everyone to another semester of optimal tree placement across Plaza of the Americas.',
          },
          {
            senderEmail: EMAIL.noah,
            isAnnouncement: true,
            text: 'Century Tower chimes start at eight so do not sleep through your morning classes.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'I secured the prime double oak spot right near Library West.',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'Save me some shade because Marston coffee is keeping me awake against my will.',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'Has anyone seen the aggressive squirrel near Turlington who stole my granola bar.',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'That squirrel is basically the campus mascot now and pays no tuition.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'True but tuition prices are already high enough without campus wildlife taxing our snacks.',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'Bringing my portable hammock stand to the Reitz lawn later if trees fail us.',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'The lawn grass is damp from morning sprinklers so bring a tarp.',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'Good looking out because soggy canvas ruins the entire afternoon nap vibe.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'Remember our monthly club photo happens tomorrow at noon under the big arch.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'I will bring my hammock with built in mosquito netting just in case.',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'See you all tomorrow morning before the humidity hits peak levels.',
          },
        ],
      },
      {
        title: 'Spot Checks',
        messages: [
          {
            senderEmail: EMAIL.noah,
            text: 'Spot check time report your current suspension coordinates.',
          },
          {
            senderEmail: EMAIL.sephora,
            text: 'Hanging between two pines behind the Reitz Union.',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'Currently dangling near Broward Hall with zero productivity detected.',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'Attached to the concrete pillars near the architecture building because campus security hates us.',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'Classic architecture building spot check failure incoming.',
          },
          {
            senderEmail: EMAIL.noah,
            text: 'That spot is legendary for campus security telling you to unhook.',
          },
          {
            senderEmail: EMAIL.tessa,
            text: 'They gave me a polite warning about historic preservation so I am moving to the Hub trees.',
          },
          {
            senderEmail: EMAIL.liam,
            text: 'Wise choice since campus cops take landscaping rules way too seriously.',
          },
        ],
      },
    ],
  },
  {
    name: 'Gator Culinary & Baking Club',
    category: 'OTHER',
    status: 'APPROVED',
    description:
      'Student bakers share homemade pastry recipes and master beginner cooking techniques in campus kitchens.',
    meeting: {
      day: 'Thursday',
      time: '7:00 PM',
      location: 'Reitz Union Kitchen',
    },
    proposerEmail: EMAIL.lucas,
    officerEmail: EMAIL.lucas,
    memberEmails: [EMAIL.alejandro, EMAIL.sofia, EMAIL.marcus, EMAIL.priya],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.lucas,
            isAnnouncement: true,
            text: 'our next meeting is this thursday at the reitz union kitchen and we are making empanadas',
          },
          {
            senderEmail: EMAIL.lucas,
            isAnnouncement: true,
            text: 'bring your own rolling pins if you have them because department supply is low',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'does anyone want to carpool from rawlings hall around five pm',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'i can drive but my AC is broken so windows go down',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'worth it for empanadas honestly',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'should we buy the bulk flour from Wards Supermarket or just grab a bag from Publix',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'let us do Publix because it is closer to campus and on sale this week',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'did anyone leave a tupperware container in the communal sink after the cookie bake',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'that was mine and it has ghost pepper residue so wash with caution',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'someone accidentally used salt instead of sugar in the vegan batch yesterday',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'that explains why my mouth felt like absolute sandpaper during my chem lecture',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'reminder that cleanup duty falls on the freshmen this time around',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'cant wait to see what disaster happens at gator corner this weekend',
          },
        ],
      },
      {
        title: 'Recipes',
        messages: [
          {
            senderEmail: EMAIL.sofia,
            text: 'here is my abuelitas flan recipe without condensed milk',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'pro tip use whole milk from the local dairy farm if you can find it',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'does substituting honey for white sugar mess up the caramel structure',
          },
          {
            senderEmail: EMAIL.sofia,
            text: 'it burns way faster so watch the pot like a hawk',
          },
          {
            senderEmail: EMAIL.alejandro,
            text: 'my sourdough starter finally bubbled today after three weeks of neglect',
          },
          {
            senderEmail: EMAIL.lucas,
            text: 'name it Albert or Alberta or it will die',
          },
          {
            senderEmail: EMAIL.marcus,
            text: 'mine smells like stale beer and chemistry lab equipment',
          },
          {
            senderEmail: EMAIL.priya,
            text: 'that is just authentic college fermentation science',
          },
        ],
      },
    ],
  },
  {
    name: 'UF Stargazing & Astronomy Club',
    category: 'OTHER',
    status: 'APPROVED',
    description:
      'Astronomy enthusiasts set up telescopes to observe planetary alignments and distant constellations.',
    meeting: {
      day: 'Friday',
      time: '8:00 PM',
      location: 'Bryant Space Science Center Roof',
    },
    proposerEmail: EMAIL.elena,
    officerEmail: EMAIL.elena,
    memberEmails: [EMAIL.andres, EMAIL.jordan, EMAIL.maya, EMAIL.zara],
    channels: [
      {
        title: 'General',
        messages: [
          {
            senderEmail: EMAIL.elena,
            isAnnouncement: true,
            text: 'we are meeting tonight at the Bryant Space Science Center roof at eight pm',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'anyone else spending all night at Marston before this',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'definitely because my physics homework is destroying my soul right now',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'at least the weather is clear unlike last week when it was completely cloudy',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'i heard someone brought a massive Dobsonian telescope to the last sesh',
          },
          {
            senderEmail: EMAIL.elena,
            isAnnouncement: true,
            text: 'remember parking by the physics building is ticketed after seven so park near the Reitz instead',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'good looking out Elena because campus cop golf carts are relentless lately',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'true they gave my scooter a ticket while i was grabbing coffee',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'classic UF parking enforcement moment',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'can we look at Saturn tonight because the rings look unreal through high magnification',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'only if the humidity cooperates and stops fogging up my lenses',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'bring lens wipes or we are doomed',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'see everyone on the roof in ten minutes',
          },
        ],
      },
      {
        title: 'Telescope Nights',
        messages: [
          {
            senderEmail: EMAIL.zara,
            text: 'who brought the snacks because stargazing makes me ravenous',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'i have a box of graham crackers in my backpack',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'point that ten inch reflector toward Jupiter right now because the moons are lined up',
          },
          {
            senderEmail: EMAIL.maya,
            text: 'woah you can actually see the bands of clouds on the surface',
          },
          {
            senderEmail: EMAIL.jordan,
            text: 'that view beats looking at swamp gas over Paynes Prairie any day',
          },
          {
            senderEmail: EMAIL.zara,
            text: 'someone play some indie rock while we wait for the clouds to move',
          },
          {
            senderEmail: EMAIL.andres,
            text: 'my phone battery is at three percent so keep dreaming',
          },
          {
            senderEmail: EMAIL.elena,
            text: 'pack up the gear carefully and check that nothing gets left behind on the roof',
          },
        ],
      },
    ],
  },
  // 4 Pending clubs for /club-review
  {
    name: 'UF Quantum Computing Interest Group',
    category: 'ACADEMIC',
    status: 'PENDING',
    description:
      'Physics and computer science majors study quantum algorithms and circuit simulation software. Group discussions cover current hardware developments and research papers.',
    meeting: {
      day: 'Monday',
      time: '8:00 PM',
      location: 'Turlington Hall 2320',
    },
    proposerEmail: EMAIL.maya,
  },
  {
    name: 'Gator Lo-Fi & Vinyl Listening Club',
    category: 'CULTURAL',
    status: 'PENDING',
    description:
      'Brings together music enthusiasts to share vintage vinyl records and discuss analog audio production techniques. Members host casual listening sessions and trade rare cassette tapes.',
    meeting: {
      day: 'Thursday',
      time: '9:00 PM',
      location: 'Newell Hall Room 12',
    },
    proposerEmail: EMAIL.marcus,
  },
  {
    name: 'Midnight Reitz Bowling League',
    category: 'SPORTS',
    status: 'PENDING',
    description:
      'Night owls bowl competitive frames and casual games under neon lights. Equipment rentals are included with dues.',
    meeting: {
      day: 'Friday',
      time: '10:00 PM',
      location: 'Reitz Union Game Room',
    },
    proposerEmail: EMAIL.chloe,
  },
  {
    name: 'Gainesville Stray Cat Appreciation Society',
    category: 'OTHER',
    status: 'PENDING',
    description:
      'Animal lovers coordinate food drops and document local feline friends around residence halls.',
    meeting: {
      day: 'Saturday',
      time: '10:00 AM',
      location: 'Turlington Plaza Benches',
    },
    proposerEmail: EMAIL.hannah,
  },
];

export const DEMO_GROUP_CHATS: SeedGroupChatSpec[] = [
  {
    title: 'Chomp Project Warroom',
    participantEmails: [EMAIL.andres, EMAIL.alejandro, EMAIL.sephora, EMAIL.michael],
    messages: [
      {
        senderEmail: EMAIL.alejandro,
        text: 'Okay I fixed the stacked modals on the club info dialog. Deleting a channel uses an inline confirmation now instead of opening a second popup.',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'Nice, merged it. Also saw the club view PR, tabbing to skip to messages was shoving the whole sidebar sideways.',
      },
      {
        senderEmail: EMAIL.alejandro,
        text: 'Fixed that too and dropped the extra members fetch since conversation details already tells us who is an officer.',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'Cool, and I opened a backend PR to keep club channels out of the messaging inbox so you do not have to filter them on the client.',
      },
      {
        senderEmail: EMAIL.michael,
        text: 'Speaking of messaging, Socket.IO reconnects are finally behaving. No more double history fetches after dropping WiFi.',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'Wait what happens when someone logs out? Are their open tabs still getting live messages?',
      },
      {
        senderEmail: EMAIL.michael,
        text: 'Uh... yeah, let me open an issue for that.',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'Already fixed it in PR 198. Logout now kicks every tab on that session out of all rooms without touching your phone.',
      },
      {
        senderEmail: EMAIL.alejandro,
        text: 'Just pushed the Create Club button on My Clubs. Reused the edit club form instead of building a second one.',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'Heads up, hovering Create Club turns it dark blue text on a blue button, and hitting Enter twice sends two pending clubs to Michael.',
      },
      {
        senderEmail: EMAIL.alejandro,
        text: 'Fixed the button colors and added a submit lock so nobody can spam the review queue.',
      },
      {
        senderEmail: EMAIL.sephora,
        text: 'Quick question, if I click the header logo while logged in, am I supposed to land on Messaging or the signup page?',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'Messaging. Nobody who is already signed in wants a landing page with fake club IDs that 404.',
      },
      {
        senderEmail: EMAIL.sephora,
        text: 'Fixed and pushed. Admins go straight to club review now too.',
      },
      {
        senderEmail: EMAIL.michael,
        text: 'Just pushed the Discovery fix. Joined clubs show Open Club instead of Join now.',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'Your PR title still says Chat instead of Open Club.',
      },
      {
        senderEmail: EMAIL.michael,
        text: 'Listen, it opens the club chat, we are calling that a win. Also if the demo crashes live tomorrow I am blaming Andres directly.',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'Fair enough. I am building a one command bootstrapper with 200+ seeded records so nobody has to touch MongoDB before presenting. Just run npm run demo and log in with Gators2026.',
      },
      {
        senderEmail: EMAIL.sephora,
        text: 'Wait do the orange and blue colors on the slides look okay? Zoom screen share always makes orange look weird.',
      },
      {
        senderEmail: EMAIL.alejandro,
        text: 'It looks super Gator on my screen, just make sure nobody forgets to unmute before talking.',
      },
      {
        senderEmail: EMAIL.michael,
        text: 'Also are we sure our presentation is not too short? Last presentation felt a bit short.',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'The live demo will eat half the time once we show club creation, admin approval, live messaging, and logout kicking tabs.',
      },
      {
        senderEmail: EMAIL.sephora,
        text: 'Okay who is actually sharing their screen and driving the demo while everyone else talks? Not it.',
      },
      {
        senderEmail: EMAIL.michael,
        text: 'Definitely Andres, he wrote the bootstrapper so if anything blows up on Zoom he is right there on the keyboard.',
      },
    ],
  },
  {
    title: 'Marston Basement Study Squad',
    participantEmails: [EMAIL.andres, EMAIL.maya, EMAIL.jordan, EMAIL.owen, EMAIL.elena],
    messages: [
      {
        senderEmail: EMAIL.maya,
        text: 'Anyone already in Marston basement? I need to know if there are any tables with working outlets left.',
      },
      {
        senderEmail: EMAIL.owen,
        text: 'I grabbed a table near the back wall. Two outlets work and one sparks if you look at it wrong.',
      },
      {
        senderEmail: EMAIL.elena,
        text: 'On my way from the Starbucks by Marston with iced coffee. Do not give away my chair.',
      },
      {
        senderEmail: EMAIL.jordan,
        text: 'Why do we always study in the basement when Lib West 5th floor has actual sunlight?',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'Because the basement has zero distractions and maximum finals panic energy.',
      },
      {
        senderEmail: EMAIL.maya,
        text: 'Walking down the stairs now. If someone stole the whiteboard markers again I am transferring.',
      },
    ],
  },
  {
    title: 'Reitz Bowling & Tacos',
    participantEmails: [EMAIL.alejandro, EMAIL.sephora, EMAIL.marcus, EMAIL.sofia, EMAIL.noah],
    messages: [
      {
        senderEmail: EMAIL.marcus,
        text: 'Lane 4 at Reitz is open right now if anyone wants to ditch studying.',
      },
      {
        senderEmail: EMAIL.alejandro,
        text: 'Give me 10 minutes, I just got out of lecture at Turlington.',
      },
      {
        senderEmail: EMAIL.sofia,
        text: 'I am only coming if we get tacos right after.',
      },
      {
        senderEmail: EMAIL.sephora,
        text: 'Count me in, I need a break before club photography prep.',
      },
      {
        senderEmail: EMAIL.noah,
        text: 'On my way from Plaza of the Americas, save me the weird green bowling ball.',
      },
    ],
  },
  {
    title: 'Southwest Rec Bench Press Waitlist',
    participantEmails: [EMAIL.michael, EMAIL.chloe, EMAIL.devon, EMAIL.caleb],
    messages: [
      {
        senderEmail: EMAIL.chloe,
        text: 'Every single bench and squat rack at Southwest Rec is taken. Why is the whole campus lifting at 5pm?',
      },
      {
        senderEmail: EMAIL.devon,
        text: 'Just walked in and immediately turned around. Catch me at Student Rec instead.',
      },
      {
        senderEmail: EMAIL.caleb,
        text: 'I am literally stretching for 20 minutes just waiting for someone to finish their last set.',
      },
      {
        senderEmail: EMAIL.michael,
        text: 'Pro tip, go at 7am or accept your fate as a cardio person.',
      },
      {
        senderEmail: EMAIL.chloe,
        text: 'Never. I will stand here with my water bottle until a rack opens up.',
      },
    ],
  },
];

export const DEMO_DIRECT_MESSAGES: SeedDirectMessageSpec[] = [
  {
    participantEmails: [EMAIL.andres, EMAIL.alejandro],
    messages: [
      {
        senderEmail: EMAIL.andres,
        text: 'Did you test the officer badge in club channels after merging?',
      },
      {
        senderEmail: EMAIL.alejandro,
        text: 'Yeah it pulls straight from conversation participants now, zero extra API calls.',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'Nice. Are you actually going to 8:30am lecture tomorrow or are we skipping to study for the stats exam in Weimer Hall?',
      },
      {
        senderEmail: EMAIL.alejandro,
        text: 'Skipping for sure. We are totally going to wake up early and grind practice problems.',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'Right, surely we are studying at 8:30am and definitely not sleeping in until noon.',
      },
      {
        senderEmail: EMAIL.alejandro,
        text: 'Hey do not call me out like that, I already set three alarms I plan to snooze.',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'See you in Weimer Hall tomorrow running on pure caffeine and vibes.',
      },
    ],
  },
  {
    participantEmails: [EMAIL.andres, EMAIL.sephora],
    messages: [
      {
        senderEmail: EMAIL.sephora,
        text: 'Just pushed the login redirect fix for admins.',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'Saw it and merged. Thanks for catching the header logo redirect too.',
      },
      {
        senderEmail: EMAIL.sephora,
        text: 'No problem. Also are you surviving finals week or is Marston officially your new dorm?',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'Marston basement has better WiFi than my apartment at this point.',
      },
      {
        senderEmail: EMAIL.sephora,
        text: 'Honestly fair, see you on Zoom for the demo.',
      },
    ],
  },
  {
    participantEmails: [EMAIL.andres, EMAIL.michael],
    messages: [
      {
        senderEmail: EMAIL.michael,
        text: "Are you sure MongoMemoryReplSet will boot fast enough on everyone's laptop?",
      },
      {
        senderEmail: EMAIL.andres,
        text: 'Takes a couple seconds once the binary is cached, way easier than making everyone configure rs0 manually.',
      },
      {
        senderEmail: EMAIL.michael,
        text: 'True, I will take a two second wait over debugging local mongod.',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'Also you are platform admin in the demo seed so you get to approve or reject the pending clubs live.',
      },
      {
        senderEmail: EMAIL.michael,
        text: 'Nice, I am definitely approving Gainesville Stray Cat Appreciation Society first.',
      },
      {
        senderEmail: EMAIL.michael,
        text: 'Shame we cut the moderation and reporting features though, I really wanted to ban you live during the demo.',
      },
      {
        senderEmail: EMAIL.andres,
        text: 'Closing those issues as out of scope was strictly self defense.',
      },
    ],
  },
  {
    participantEmails: [EMAIL.alejandro, EMAIL.sephora],
    messages: [
      {
        senderEmail: EMAIL.alejandro,
        text: 'Are we still doing Lake Alice photos after class on Thursday?',
      },
      {
        senderEmail: EMAIL.sephora,
        text: 'Yes, golden hour is at 5:30 so do not be late.',
      },
      {
        senderEmail: EMAIL.alejandro,
        text: 'Bringing my camera and bug spray. Also praying the bats actually fly out on time.',
      },
      {
        senderEmail: EMAIL.sephora,
        text: 'Last time we waited forty minutes and three bats came out, I was so mad.',
      },
      {
        senderEmail: EMAIL.alejandro,
        text: 'If they flake on us again we are walking straight to University Ave for boba and sushi from Bento.',
      },
      {
        senderEmail: EMAIL.sephora,
        text: 'Wait or Mi Apa for croquetas and a cafecito so we can survive studying afterward.',
      },
      {
        senderEmail: EMAIL.alejandro,
        text: 'Sold. Lake Alice photos first, Mi Apa second, pretending to study third.',
      },
    ],
  },
  {
    participantEmails: [EMAIL.sephora, EMAIL.maya],
    messages: [
      {
        senderEmail: EMAIL.maya,
        text: 'Hey are you coming to Caribbean Students Association trivia night on Friday?',
      },
      {
        senderEmail: EMAIL.sephora,
        text: 'Of course, I am hosting the music round so I cannot bail.',
      },
      {
        senderEmail: EMAIL.maya,
        text: 'Oh no, my team is going to get destroyed unless there is a 2010s pop category.',
      },
      {
        senderEmail: EMAIL.sephora,
        text: 'Bring snacks from Publix and maybe I will throw in one easy question.',
      },
      {
        senderEmail: EMAIL.maya,
        text: 'Deal, grabbing plantain chips and a Pub sub right after my lab ends.',
      },
    ],
  },
  {
    participantEmails: [EMAIL.michael, EMAIL.owen],
    messages: [
      {
        senderEmail: EMAIL.owen,
        text: 'Is the Cybersecurity Guild CTF practice in Malachowsky again?',
      },
      {
        senderEmail: EMAIL.michael,
        text: 'Yeah room 3001 at 6pm, bring your laptop and a charger.',
      },
      {
        senderEmail: EMAIL.owen,
        text: 'Nice, my laptop fan sounds like a jet engine whenever I spin up a VM.',
      },
      {
        senderEmail: EMAIL.michael,
        text: 'Sit near the back then so we can still hear the walkthrough.',
      },
      {
        senderEmail: EMAIL.owen,
        text: 'Fair enough. Are we doing web exploits or binary reverse engineering tonight?',
      },
      {
        senderEmail: EMAIL.michael,
        text: 'Web exploits first, then one nasty binary challenge that took me two hours to crack.',
      },
      {
        senderEmail: EMAIL.owen,
        text: 'Say less, I am grabbing a chicken tender Pub sub on the way over so I have brain fuel.',
      },
      {
        senderEmail: EMAIL.michael,
        text: 'Get one for me too and I will give you a hint on flag three.',
      },
    ],
  },
];
