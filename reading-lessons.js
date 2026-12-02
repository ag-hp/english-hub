import { choice, gap, written } from './comprehension-questions.js';

export const readingLessons = [
    {
        id: 'mara-library', level: 'A2', title: 'Mara at the library', format: 'Correo',
        text: [
            'Hi Jamie,',
            'I have a new job at the town library. I work there on Tuesdays and Thursdays after school. First, I put the books back on the shelves. Then I help visitors find the books they want. My favourite part of the job is reading stories to young children on Thursday afternoons.',
            'The library closes at six, so I usually get home at half past six. This Saturday there is a book sale in the library garden. Would you like to come with me?',
            'See you, Mara'
        ],
        questions: [
            choice('Where does Mara work?', ['At a school', 'At the town library', 'At a bookshop'], 1, 'Mara names the library in the first paragraph.'),
            gap('Mara works on Tuesdays and ____.', 'Thursdays', ['Thursday'], 'She works twice a week.'),
            written('What does Mara do after putting the books back?', 'She helps visitors find the books they want.', [/\b(help\w*|show\w*|assist\w*)\b/, /\b(find\w*|look\w* for|locat\w*|choos\w*)\b.*\bbook\w*\b/], 'Look at the order signalled by “First” and “Then”.'),
            gap('The Saturday book sale is in the library ____.', 'garden', [], 'Mara mentions the sale at the end of the email.'),
            choice('Which part of her job does Mara like most?', ['Going home at half past six', 'Putting books away', 'Reading to young children'], 2, 'She calls reading stories to children her favourite part.')
        ]
    },
    {
        id: 'bike-day', level: 'A2', title: 'A bike ride by the river', format: 'Aviso',
        text: [
            'Come on our family bike ride this Sunday. We meet outside the sports centre at nine thirty and leave at ten. The ride follows the river for eight kilometres. There is a café at the end, but please bring a bottle of water for the ride.',
            'Children under twelve must come with an adult. The ride is free, but you need to put your name on our list by Friday. If it rains on Sunday, check our website in the morning. We will put a message there by eight.'
        ],
        questions: [
            gap('The group leaves at ____.', 'ten', ['10', '10:00', 'ten o clock'], 'Nine thirty is the meeting time.'),
            choice('How far is the ride?', ['Four kilometres', 'Eight kilometres', 'Ten kilometres'], 1, 'The notice gives the length of the route along the river.'),
            gap('Bring a bottle of ____ for the ride.', 'water', [], 'The café is at the end of the route.'),
            written('What should a rider do if it rains on Sunday?', 'They should check the website in the morning.', [/\b(check\w*|look\w*|visit\w*|read\w*)\b/, /\b(website|web site|online|site)\b/], 'The organisers will post a message online by eight.'),
            choice('What does a child aged eleven need to do?', ['Bring an adult', 'Pay for the ride', 'Wait at the café'], 0, 'Children under twelve must come with an adult.')
        ]
    },
    {
        id: 'roof-garden', level: 'B1', title: 'From empty roof to shared garden', format: 'Artículo',
        text: [
            'When Salma moved into her building, she noticed that the roof was almost empty. The building manager agreed to let her try a garden, but only if residents could move the containers easily. Salma borrowed a few buckets, drilled holes in the bottom and planted beans. She chose beans because they grew quickly enough for people to see the garden developing.',
            'Water soon became a problem. There was no tap on the roof, and carrying water up the stairs every evening was tiring. The residents drew up a rota and bought two large watering cans. They also agreed that anyone who could not manage the stairs could swap watering for another task, such as buying seeds.',
            'By the end of summer, people who had never spoken to each other were leaving notes about the plants. The garden produced only a few meals, but Salma considered it a success. The neighbours had found a practical reason to talk.'
        ],
        questions: [
            choice('What condition did the manager set?', ['The containers had to be easy to move', 'Visitors had to pay', 'Only green vegetables could be planted'], 0, 'The agreement depended on using movable containers.'),
            gap('Salma first planted ____.', 'beans', ['bean'], 'She chose a crop that would grow quickly.'),
            choice('How did the residents share watering?', ['They paid for a new tap', 'They made a rota', 'They stopped growing plants'], 1, 'They drew up a rota and bought watering cans.'),
            written('Why did Salma call the garden a success despite the small harvest?', 'It gave neighbours a reason to talk and get to know one another.', [/\b(neighbou?r\w*|residents|people)\b/, /\b(talk\w*|spoke|speak\w*|know|communica\w*|connect\w*)\b/], 'Salma judged the social result as well as the food.'),
            written('What could a resident do if they could not manage the stairs?', 'They could swap watering for another task, such as buying seeds.', [/\b(swap\w*|chang\w*|trad\w*|instead|other|different|another)\b/, /\b(task\w*|seed\w*|job\w*|water\w*)\b/], 'Residents could contribute in a different way.')
        ]
    },
    {
        id: 'missing-train', level: 'B1', title: 'The train I was glad to miss', format: 'Relato',
        text: [
            'I was halfway to the station when I realised I had left my notebook at the bakery. I needed it for a meeting at ten, so I turned back even though I knew I would probably miss the train. The woman behind the counter had put the notebook in a drawer to keep it safe.',
            'While I was waiting for her to find it, I called my colleague Priya. She told me the meeting had been moved online because a guest was ill. Instead of spending the morning on the train, I could take part from home. But my phone battery was low, and by then it was raining hard.',
            'The baker offered me a table near a socket. I joined the meeting with a cup of tea, and Priya laughed when she saw the bread ovens behind me. I had been annoyed at myself for losing time. In the end, the delay had saved me a journey.'
        ],
        questions: [
            gap('The notebook was in a ____.', 'drawer', [], 'The baker stored it somewhere safe.'),
            choice('Why was the meeting moved online?', ['The train stopped running', 'A guest was ill', 'The office was too noisy'], 1, 'Priya gives the reason in the phone call.'),
            gap('The baker offered a table near a ____.', 'socket', ['power socket', 'plug socket', 'power outlet', 'outlet'], 'The narrator’s phone battery was low.'),
            written('Why did the narrator return to the bakery?', 'They had left a notebook there and needed it for the meeting.', [/\b(notebook|note book|notes)\b/, /\b(meeting|needed|left|forgot\w*)\b/], 'The notebook mattered more than catching the train.'),
            choice('How does the narrator feel about the delay at the end?', ['Grateful it saved a journey', 'Angry with Priya', 'Worried about missing the meeting'], 0, 'The delay turned out to be useful.')
        ]
    },
    {
        id: 'shop-refill', level: 'B2', title: 'Making refills worth the trip', format: 'Caso práctico',
        text: [
            'A grocery shop introduced a refill station for household products. In its first month, staff recorded many interested visitors but very few purchases. The owner expected that price would be the obstacle. Customers, however, said they often remembered the refill station only after they had left home without a suitable bottle.',
            'The shop tried two changes. It lent bottles against a small deposit and moved the station from the back wall to a position beside the entrance. Sales increased, but the owner was careful about drawing a conclusion. Both changes had been made in the same week, so there was no way of knowing how much each one had contributed. A newspaper article about the shop appeared that week too.',
            'The owner now plans to test reminders without moving the station again. Printed shopping lists will carry a simple note: “Bring a bottle.” The experiment is modest, but it answers a practical question. If one cheap reminder changes behaviour, the shop can use the money it saves on things its customers actually struggle with.'
        ],
        questions: [
            choice('What problem did customers report most directly?', ['They disliked the products', 'They forgot to bring a bottle', 'The deposit was too expensive'], 1, 'The reported obstacle was remembering the container.'),
            gap('The shop offered to lend bottles against a small ____.', 'deposit', [], 'Customers could borrow a container by leaving a deposit.'),
            choice('What is the next experiment testing?', ['The location of the station', 'A printed reminder', 'The price of refills'], 1, 'The reminder will appear on shopping lists.'),
            written('Why could the owner not tell which change increased sales?', 'Both changes happened in the same week, when the newspaper also published an article.', [/\b(both|two|simultaneous\w*|together|same)\b/, /\b(week|time|chang\w*|article|newspaper)\b/], 'Several things changed at once, making cause difficult to identify.'),
            written('How could the reminder help the owner make a better spending decision?', 'If a cheap reminder works, the shop can spend the saved money on problems customers still have.', [/\b(cheap\w*|cost\w*|sav\w*|money|budget)\b/, /\b(problem\w*|struggl\w*|need\w*|barrier\w*|elsewhere)\b/], 'The trial helps the shop spend on genuine barriers.')
        ]
    },
    {
        id: 'quiet-team', level: 'B2', title: 'A meeting that begins in silence', format: 'Reportaje',
        text: [
            'Every Monday, the development team used to begin its planning meeting by asking for suggestions aloud. The first couple of ideas usually determined the shape of the conversation. Maya, who leads the team, noticed that people who needed a minute to think were contributing mainly by email afterwards, when decisions were already hard to change.',
            'She introduced a four-minute silent start. Each person wrote privately and then posted one idea on a shared board. There was some resistance: one engineer worried that another procedure would make a simple meeting feel formal. Over several weeks, however, the team discovered that it spent less time going back over early decisions.',
            'Maya now uses the technique only when the team faces a real choice. For straightforward updates, she says, a round of written notes would be awkward. The effect also depends on what happens afterwards. If a team records ideas and then ignores them, a silent start merely gives the appearance of participation.'
        ],
        questions: [
            gap('The silent start lasts ____ minutes.', 'four', ['4'], 'The length is given when Maya introduces the method.'),
            choice('What problem did Maya notice before the change?', ['Everyone wanted fewer Mondays', 'Quieter thinkers contributed after decisions were made', 'The team could not send email'], 1, 'People who needed thinking time sent ideas too late.'),
            choice('When does Maya now use the method?', ['For routine updates', 'When there is a real choice', 'At every meeting'], 1, 'She limits it to decisions that benefit from multiple ideas.'),
            written('What benefit did the team find after several weeks?', 'The team spent less time revisiting decisions made at the start.', [/\b(less|fewer|sav\w*|reduc\w*)\b/, /\b(decision\w*|revis\w*|going back|reconsider\w*|rework)\b/], 'The process reduced the need to go over decisions again.'),
            written('When would the method merely appear to involve people?', 'When the team records ideas but then ignores them.', [/\b(idea\w*|suggestion\w*|contribution\w*|input)\b/, /\b(ignor\w*|dismiss\w*|disregard\w*|overlook\w*|not consider|no follow)\b/], 'The written input has to influence the discussion.')
        ]
    },
    {
        id: 'archive-voices', level: 'C1', title: 'Who is missing from the archive?', format: 'Ensayo',
        text: [
            'A town digitised thousands of photographs from its old newspaper. Search traffic immediately rose, which the project team took as evidence that residents had regained access to their own history. That was true, but only up to a point. Coverage in the newspaper had always been uneven, and the archive was now magnifying the omissions that had existed when the pictures were taken.',
            'The problem was unusually clear in a district built around a clothing factory. The archive had dozens of images of company dinners, yet almost none of the workers travelling to and from their shifts. Those journeys had mattered deeply to the people who made them. They had simply seemed unremarkable to the people choosing what counted as news.',
            'The library started inviting residents to bring in their own photographs. Some staff worried that this would lead to multiple, incompatible accounts of the same event. In practice, that was precisely what made the project interesting. A date might still be disputed, but identifying the dispute showed whose testimony was available and whose was missing. The revised archive does not offer a single coherent portrait of the town. It offers a clearer account of why a coherent portrait would be hard to produce.'
        ],
        questions: [
            choice('What limitation of digitisation does the author emphasise?', ['It made the searches slower', 'It amplified omissions already present in the collection', 'It prevented staff from adding photographs'], 1, 'Making a collection easier to find does not fill the gaps in how it was originally made.'),
            gap('Most missing photographs involved workers travelling to and from their ____.', 'shifts', ['shift', 'work', 'jobs'], 'The example contrasts company dinners with ordinary journeys.'),
            choice('What is the tone of the final paragraph?', ['Dismissive of personal memories', 'Defensive about search traffic', 'Interested in what disagreement can reveal'], 2, 'Disagreement is treated as evidence about the archive itself.'),
            written('Why had workers’ journeys rarely appeared in the newspaper?', 'The people choosing the news thought the journeys were too ordinary, even though they mattered to workers.', [/\b(ordinary|routine|unremarkable|everyday|mundane|not newsworthy)\b/, /\b(news\w*|edit\w*|journal\w*|choos\w*|cho[sc]e|select\w*|decision\w*)\b/], 'The example distinguishes what mattered locally from what editors considered noteworthy.'),
            written('What did the library learn from incompatible accounts?', 'Disputes helped show whose testimony was present and whose was missing.', [/\b(disput\w*|disagree\w*|conflict\w*|account\w*|testimon\w*)\b/, /\b(missing|absent|excluded|omitt\w*|whose|represented)\b/], 'The disagreement reveals limits in the evidence instead of merely obstructing the record.')
        ]
    },
    {
        id: 'bus-bench', level: 'C1', title: 'A seat is part of the journey', format: 'Artículo de opinión',
        text: [
            'When our city reviewed its bus network, its analysts measured the distance between houses and stops. A service was considered accessible if a passenger lived within a prescribed radius. That definition was easy to map, but the resulting picture bore little resemblance to the experience of people who could walk to a stop and could not remain standing there for fifteen minutes.',
            'The transport committee initially dismissed seating as a matter of street furniture. It had a budget for routes and vehicles, while benches belonged to a different department. An accessibility group brought the departments together by asking them to follow a volunteer completing her usual shopping trip. On paper her route was well served. In reality, she often took a bus in the wrong direction because that stop had a seat and a shelter.',
            'The lesson is not that every stop needs the same equipment. Some have frequent buses; at others, passengers expect a long wait. The lesson is that the times and places where a passenger pauses belong in the definition of a journey. A map that excludes waiting can be accurate about distance while being badly misleading about access.'
        ],
        questions: [
            gap('The analysts originally measured the ____ to stops.', 'distance', ['distances'], 'The radius calculation is based on distance.'),
            choice('Why did the volunteer sometimes board in the wrong direction?', ['She could wait at a stop that had a seat and shelter', 'Her route was absent from the map', 'She preferred riding a different bus'], 0, 'The better waiting facilities changed her choice of stop.'),
            choice('What is the author’s central recommendation?', ['Use identical equipment at all stops', 'Include the conditions of waiting when assessing access', 'Stop measuring distance altogether'], 1, 'Waiting is treated as part of the journey.'),
            written('Why did the committee initially treat seating as somebody else’s problem?', 'Its budget covered routes and vehicles, while benches belonged to another department.', [/\b(route\w*|vehicle\w*|budget\w*|street furniture)\b/, /\b(department\w*|responsib\w*|remit|elsewhere)\b/], 'The budget and departmental responsibilities separated two connected issues.'),
            written('How can a distance map be accurate yet misleading?', 'It can measure distance correctly while omitting whether passengers can wait at the stop.', [/\b(distanc\w*|radius|walk\w*)\b/, /\b(wait\w*|stand\w*|seat\w*|shelter)\b/], 'Reachability on a map is only one part of practical access.')
        ]
    },
    {
        id: 'attention-budget', level: 'C2', title: 'The cost of being reachable', format: 'Ensayo argumentativo',
        text: [
            'Organisations often praise employees for being responsive. The term sounds like a virtue because it suggests consideration for others. In practice, however, responsiveness tends to be measured at the moment when someone else makes a demand. The work interrupted by that demand is rarely as visible as the person who receives a quick answer. The difference in visibility makes it easy to confuse an observable courtesy with a net benefit.',
            'One engineering team tried setting aside two hours without internal messaging. Requests were directed to a colleague on rotation, who could interrupt someone when a decision was genuinely urgent. This arrangement did not eliminate interruptions; it made responsibility for deciding what counted as urgent explicit. In its first month the team noticed that some supposedly urgent requests had never had a deadline at all. The word “urgent” had often meant “I would prefer not to wait.”',
            'It would be tempting to conclude that fast replies are generally undesirable. An incident in which an account is compromised is different from a request for a minor formatting change. The useful question is how a team distinguishes the two, and who bears the burden when it gets that distinction wrong. If every sender acts on their own estimate of urgency, they may each behave reasonably while collectively making sustained work impossible. A policy protects attention only when it redistributes the obligation to make that judgement.'
        ],
        questions: [
            choice('Why can visible responsiveness be mistaken for a benefit?', ['Its costs are less visible than the quick reply', 'It is impossible to time a response', 'It benefits only engineers'], 0, 'The interruption’s cost is harder to see than the courtesy.'),
            gap('Urgent requests were routed to a colleague on ____.', 'rotation', ['a rota', 'rota'], 'The role was shared rather than permanently assigned.'),
            choice('Why does the author mention a compromised account?', ['To imply accidents cause most messages', 'To distinguish emergencies from ordinary requests', 'To criticise the team’s security'], 1, 'The example limits the argument against interruption.'),
            written('How can reasonable individual decisions create a collective problem?', 'Senders each judge their requests to be urgent, so accumulated interruptions make sustained work impossible.', [/\b(send\w*|individual\w*|each|personal)\b/, /\b(interrupt\w*|sustain\w*|concentrat\w*|focus\w*|disrupt\w*)\b/], 'The effect of many separate interruptions may differ from the apparent cost of any one message.'),
            written('What did the rotation system change about deciding what was urgent?', 'It made one designated colleague responsible for judging urgency before interrupting others.', [/\b(colleague|person|designat\w*|rota\w*|responsib\w*)\b/, /\b(judg\w*|decid\w*|decision\w*|assess\w*|filter\w*|triag\w*)\b/], 'One person coordinated decisions that had previously been left to individual senders.')
        ]
    },
    {
        id: 'river-boundary', level: 'C2', title: 'Where a river begins on a map', format: 'Crónica',
        text: [
            'At the opening of a riverside exhibition, a visitor asked why the display began with a bridge. The curator gave a practical answer: the bridge marked the edge of the city’s jurisdiction. The visitor had grown up upstream, however, and to her the exhibition seemed to begin halfway through the story. Factories beyond the bridge had affected the river’s water quality, and farms further away had shaped the pattern of flooding.',
            'The curator subsequently added a map of the catchment area. Several visitors praised its completeness, a description that the curator found uncomfortable. The map now captured where rainfall flowed, but it could not show all the places connected to the river by labour, trade or memory. A historian pointed out that former dock workers had since moved to other towns. Their stories remained part of the river even if their present addresses fell outside the drainage basin.',
            'The exhibition settled on two maps made for different purposes. One traced water. The other followed people and materials. Some visitors treated the disagreement between them as a fault to be corrected. The curator preferred to see it as evidence that the object of the exhibition had changed. Once a river is understood as a collection of relationships, showing what a map leaves out matters as much as establishing where it should start.'
        ],
        questions: [
            choice('Why did the original exhibition begin at the bridge?', ['It was the source of the river', 'It was the edge of the city’s jurisdiction', 'It was where all the dock workers lived'], 1, 'The boundary was administrative.'),
            gap('The first additional map showed the ____ area.', 'catchment', ['drainage basin', 'drainage'], 'The map showed where rainfall flowed.'),
            choice('How did the curator interpret the disagreement between the maps?', ['As a printing error', 'As evidence the purpose and subject had changed', 'As a reason to remove the second map'], 1, 'The maps answer different questions about the river.'),
            written('Why did the curator feel uncomfortable when the first new map was called complete?', 'It showed how water flowed but left out connections through labour, trade and memory.', [/\b(water|rain\w*|flow\w*|catchment|drainage)\b/, /\b(labou?r|trad\w*|memor\w*|people|human|social)\b/], 'A geographic explanation still leaves out other relationships.'),
            written('What does the example of former dock workers demonstrate?', 'People who moved away can still have stories that connect them with the river.', [/\b(mov\w*|outside|away|elsewhere|other town\w*)\b/, /\b(stor\w*|memor\w*|connect\w*|relat\w*|belong\w*)\b/], 'A current address does not determine whether someone belongs in the river’s history.')
        ]
    }
];
