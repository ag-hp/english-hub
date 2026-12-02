import { choice, gap, written } from './comprehension-questions.js';

export const listeningLessons = [
    {
        id: 'saturday-class', level: 'A2', title: 'The Saturday cooking class', format: 'Entrevista', context: 'Leo talks to Mina about a new cooking class.',
        turns: [
            ['Leo', 'Mina, what do you do on Saturday mornings now?'],
            ['Mina', 'I go to a cooking class at the community centre. It starts at ten. Last week we made vegetable soup. My little brother likes it, so I made it again at home.'],
            ['Leo', 'Do students have to bring anything to the class?'],
            ['Mina', 'Just an apron. The teacher buys all the food. We cook in pairs, so nobody has to work alone. Next Saturday we are making bread.']
        ],
        questions: [
            choice('Where does the class take place?', ['At Mina’s school', 'At the community centre', 'At Leo’s house'], 1, 'Mina says she goes to the community centre.'),
            gap('The class starts at ____.', 'ten', ['10', 'ten o clock', '10:00'], 'Mina gives the start time before describing the soup.'),
            gap('Students only need to bring an ____.', 'apron', [], 'The teacher provides the food.'),
            written('Why did Mina make the soup again at home?', 'She made it again because her little brother liked it.', [/\bbrother\b/, /\b(likes?|liked|loves?|loved|enjoys?|enjoyed|favourite|favorite)\b/], 'Her brother’s reaction explains her decision.'),
            choice('What are they making next Saturday?', ['Soup', 'Cake', 'Bread'], 2, 'Bread is mentioned in Mina’s last sentence.')
        ]
    },
    {
        id: 'platform-change', level: 'A2', title: 'A change at the station', format: 'Anuncio', context: 'A station announcement gives an update for passengers.',
        turns: [
            ['Anuncio', 'Good afternoon. There is a change for passengers to Brighton. The two fifteen train will leave from platform six, not platform four. The train is ten minutes late. If you have a bicycle, please wait at the back of the platform. You can buy drinks from the shop next to the ticket office. The toilets near platform six are closed today. Please use the toilets by the main entrance. Thank you.']
        ],
        questions: [
            choice('Where are the passengers going?', ['Oxford', 'London', 'Brighton'], 2, 'The first message is for passengers to Brighton.'),
            gap('The train now leaves from platform ____.', 'six', ['6'], 'Platform four was the original platform.'),
            gap('The train is ____ minutes late.', 'ten', ['10'], 'Ten is the delay, not the departure time.'),
            written('What should passengers with bicycles do?', 'They should wait at the back of the platform.', [/\b(wait|stand|go)\b/, /\b(back|rear|end)\b/], 'The announcement gives bicycle passengers a separate instruction.'),
            choice('Which toilets are open?', ['The toilets by the main entrance', 'The toilets near platform six', 'The toilets inside the ticket office'], 0, 'Passengers are directed to the main entrance.')
        ]
    },
    {
        id: 'repair-cafe', level: 'B1', title: 'A visit to the repair café', format: 'Entrevista', context: 'A radio presenter asks a volunteer about a repair café.',
        turns: [
            ['Presenter', 'Welcome, Dan. What made you start volunteering at the repair café?'],
            ['Dan', 'I brought in a lamp that I thought I would have to throw away. A volunteer showed me how to find the loose wire. At the end I could fix it myself. That was the main thing that made me want to come back.'],
            ['Presenter', 'Do people need to book a time or pay for a repair?'],
            ['Dan', 'You can turn up on the day, but booking is a good idea because mornings get busy. The advice is free. If you need a new part, we tell you where to buy it. People should bring any small item they can carry, but we cannot take large appliances like washing machines.']
        ],
        questions: [
            choice('What did Dan originally bring?', ['A radio', 'A lamp', 'A kettle'], 1, 'The lamp had a loose wire.'),
            gap('The volunteer found a loose ____.', 'wire', [], 'Dan identifies the problem before he describes fixing it.'),
            choice('Why is booking recommended?', ['The morning is often busy', 'It makes advice cheaper', 'It guarantees a free part'], 0, 'Booking is optional and saves waiting at busy times.'),
            written('Why did Dan want to volunteer after his first visit?', 'He learned how to repair the lamp himself and wanted to help in the same way.', [/\b(learn\w*|show\w*|taught|could|able)\b/, /\b(fix\w*|repair\w*)\b/], 'Learning to do the repair himself was the important part.'),
            written('What kind of item can people bring?', 'They can bring a small item that they can carry.', [/\b(small|little|portable|light|handheld)\b/, /\b(carry|carried|bring|portable|handheld)\b/], 'A washing machine is given as an example of a large item they cannot take.')
        ]
    },
    {
        id: 'flat-viewing', level: 'B1', title: 'The flat viewing', format: 'Buzón de voz', context: 'An estate agent leaves a message about a viewing.',
        turns: [
            ['Nora', 'Hello, this is Nora from Maple Street Homes. I am calling about your flat viewing on Thursday. The owner cannot be there at half past four, so could we move it to five fifteen? There is road work on Maple Street, and parking outside the building is not possible this week. If you are driving, the sports centre has a car park that is open to everyone. The walk takes about six minutes. Please meet me at the side door with the blue sign. The main door locks at five. Finally, if you want to make an offer after the visit, you do not need to bring any papers on Thursday. We will email you the forms.']
        ],
        questions: [
            gap('The new time is ____.', 'five fifteen', ['5:15', '17:15', 'quarter past five', 'a quarter past five'], 'Half past four was the original time.'),
            choice('Where can the visitor park?', ['Outside the flat', 'At the sports centre', 'In Maple Street'], 1, 'Road work means the spaces by the flat are unavailable.'),
            gap('The sign by the side door is ____.', 'blue', [], 'Nora gives the colour to help the visitor find the door.'),
            written('Why is the side door the meeting point?', 'The main door locks at five, before the new viewing time.', [/\b(main|front)\b/, /\b(lock\w*|clos\w*|shut\w*)\b/], 'The building’s main entrance will be locked before the viewing.'),
            choice('How will a visitor receive the forms?', ['By post', 'At the viewing', 'By email'], 2, 'Nora says she will email them.')
        ]
    },
    {
        id: 'night-garden', level: 'B2', title: 'The garden after dark', format: 'Entrevista', context: 'A radio guest describes a trial involving outdoor lighting.',
        turns: [
            ['Presenter', 'When people hear about your trial, they assume you turned every light off in the park. What actually happened?'],
            ['Asha', 'We left the lights along the main path on until eleven. Only the lights around the flower beds went off automatically at nine. That distinction mattered because people still needed a safe route home. At first we expected the number of visitors to drop, but it barely changed.'],
            ['Presenter', 'What did you learn about the insects?'],
            ['Asha', 'We counted more moths near the darker flower beds, but rain affected the counts on several evenings. The results are promising, though three weeks was too short to draw a firm conclusion. Our next step is to repeat the trial over a whole summer and ask visitors how safe the paths feel, rather than relying solely on the number of people using them.']
        ],
        questions: [
            choice('Which lights went off at nine?', ['The lights around flower beds', 'All lights in the park', 'The lights by the main path'], 0, 'The main path remained lit until eleven.'),
            gap('Asha counted more ____ near the darker flower beds.', 'moths', ['moth'], 'Moths were the insects mentioned explicitly.'),
            choice('What happened to visitor numbers?', ['They rose sharply', 'They dropped by half', 'They changed very little'], 2, 'Asha says they barely changed.'),
            written('Why does Asha avoid a firm conclusion about the insects?', 'The trial lasted just three weeks and rain affected the counts.', [/\b(rain|weather)\b/, /\b(three|3|short|brief|few weeks|limited time)\b/], 'She points to both weather and the short observation period.'),
            written('What does Asha want to learn directly from visitors next time?', 'She wants to ask how safe the paths feel to them.', [/\b(safe\w*|secur\w*)\b/, /\b(path\w*|route\w*|walk\w*|feel\w*|visitor\w*)\b/], 'Footfall alone does not tell her whether walkers feel safe.')
        ]
    },
    {
        id: 'tool-library', level: 'B2', title: 'Borrowing tools instead of buying', format: 'Reportaje', context: 'A short radio report follows a neighbourhood lending project.',
        turns: [
            ['Reporter', 'At first, the tool library offered annual memberships. That worked for regular users, but anyone needing a drill once was reluctant to pay for a year. After residents asked for more flexibility, the library introduced a weekend pass.'],
            ['Coordinator', 'The pass attracted new members, just as we hoped. What we had not predicted was the increase in late returns on Monday mornings. We had treated the return deadline as obvious, but it was hidden in the confirmation email.'],
            ['Reporter', 'The team now sends a separate reminder on Sunday evening and gives people the option of returning items to a staffed desk until eight. That solution cost less than fitting a new secure drop box. The next challenge is to train more volunteers to check items before they are lent again. That is what determines how quickly tools become available after a busy weekend.']
        ],
        questions: [
            choice('Why did the library introduce a weekend pass?', ['To replace all annual memberships', 'To serve people who only need a tool briefly', 'To raise its membership fee'], 1, 'An annual payment was inconvenient for occasional borrowers.'),
            gap('The deadline was hidden in the confirmation ____.', 'email', ['e-mail', 'message'], 'The coordinator says borrowers did not easily see it.'),
            gap('The library now sends a reminder on ____ evening.', 'Sunday', [], 'Monday morning was when the late returns became apparent.'),
            written('Why did the team choose a staffed desk over a drop box?', 'It cost less than installing a secure drop box.', [/\b(cost\w*|pric\w*|cheap\w*|expensive|money)\b/, /\b(less|lower|cheap\w*|sav\w*)\b/], 'The report compares the cost of the two solutions.'),
            written('What needs to happen before returned tools can be borrowed again?', 'Volunteers need to check the returned tools.', [/\b(check\w*|inspect\w*|test\w*)\b/, /\b(tool\w*|item\w*|equipment|return\w*)\b/], 'The checks determine how soon the items are available.')
        ]
    },
    {
        id: 'museum-labels', level: 'C1', title: 'What should a museum label say?', format: 'Entrevista', context: 'A curator explains why a museum changed its approach to labels.',
        turns: [
            ['Host', 'Your museum has swapped some authoritative labels for ones that admit uncertainty. Did you worry visitors would lose confidence in the exhibits?'],
            ['Curator', 'Of course, but the disagreement is often part of the story. One object was described for decades as a ceremonial bowl. The wear around its rim also makes a domestic use plausible. Rather than silently replacing one claim with another, we put both readings on the label and included a short explanation of the evidence.'],
            ['Host', 'Do you now write every label that way?'],
            ['Curator', 'No. We only do it where uncertainty changes how you understand the object. If a pot was fired on a Tuesday or a Wednesday, that rarely matters. We are also careful about imposing too much reading. That is why the label itself is now shorter and there is a separate page for visitors who want more depth.']
        ],
        questions: [
            choice('What is the curator’s main argument?', ['All labels should list competing theories', 'Relevant uncertainty can help explain an object', 'Museums should avoid technical evidence'], 1, 'The criterion is whether uncertainty changes the visitor’s interpretation.'),
            gap('Wear around the bowl’s ____ suggests a second use.', 'rim', ['edge'], 'The curator identifies a specific physical clue.'),
            choice('Why mention Tuesday and Wednesday?', ['To show that some uncertainty is insignificant', 'To explain an error in the archive', 'To date the ceremonial bowl'], 0, 'This example qualifies the policy on presenting uncertainty.'),
            written('How did the museum balance readability and detail?', 'It shortened the label and provided a separate page with more detail.', [/\b(short\w*|brief\w*|concise|less text)\b/, /\b(separate|extra|additional|another|online|page)\b/], 'The short label offers the essentials and the additional page handles depth.'),
            written('What two uses are considered for the bowl?', 'It may have been used in ceremonies or for everyday household purposes.', [/\b(ceremon\w*|ritual\w*)\b/, /\b(domestic|everyday|household|home|daily)\b/], 'Both interpretations remain plausible.')
        ]
    },
    {
        id: 'weather-votes', level: 'C1', title: 'Weather data and local decisions', format: 'Pódcast', context: 'Two speakers discuss a local project to record street temperatures.',
        turns: [
            ['Ruth', 'The pilot made every reading public and allowed residents to suggest streets for shade. People liked seeing temperatures on a map, although the darkest areas often reflected where volunteers lived, as much as where the streets were hottest.'],
            ['Elliot', 'But the council had its own network of sensors. What did a second set of readings add?'],
            ['Ruth', 'The fixed sensors were accurate but sparse. They missed things like a shaded crossing outside a school and a wide exposed space just round the corner. Residents could pick up those differences. We decided to use volunteers to identify candidate streets and the council’s team to check the shortlist with portable meters.'],
            ['Elliot', 'So the purpose of the map changed. It was still useful, but it became a way to ask better questions, rather than the final word on where trees should go.']
        ],
        questions: [
            choice('What might bias the volunteer map?', ['Where the volunteers live', 'The ages of the trees', 'A defect in all the sensors'], 0, 'Volunteer coverage reflects their locations as well as local heat.'),
            gap('Council staff checked the shortlist with portable ____.', 'meters', ['metres', 'devices', 'sensors'], 'Portable meters were used to check the candidate streets.'),
            choice('How does Elliot interpret the final role of the map?', ['It settled the planting decisions', 'It helped identify what to investigate', 'It became unnecessary'], 1, 'The map guides inquiry rather than determining the answer.'),
            written('What weakness did the council’s fixed sensors have?', 'They were accurate but too widely spaced to capture differences between nearby places.', [/\b(sparse|few|spread|spaced|far apart|limited|coverage)\b/, /\b(local|nearby|differences|variation\w*|street\w*|crossing|corner)\b/], 'A small change in location can produce a difference that sparse fixed sensors miss.'),
            written('What were volunteers asked to contribute after the roles were revised?', 'They were asked to identify streets that the council could investigate.', [/\b(suggest\w*|identif\w*|propos\w*|recommend\w*|nomina\w*)\b/, /\b(street\w*|candidate\w*|location\w*|area\w*)\b/], 'Volunteers generated the shortlist and the council checked it.')
        ]
    },
    {
        id: 'quiet-work', level: 'C2', title: 'The work we fail to measure', format: 'Entrevista', context: 'An interviewer challenges a researcher on how workplaces measure contributions.',
        turns: [
            ['Host', 'You argue that measuring visible contributions can make teams less effective. Is that an argument against tracking work at all?'],
            ['Researcher', 'No. The problem is mistaking a proxy for the thing it stands for. A support engineer may close fewer tickets precisely because she spends part of her week writing documentation that prevents those tickets from being opened. Count only closures and she appears less productive while the team becomes more effective.'],
            ['Host', 'Could you simply add documentation to the list of things you count?'],
            ['Researcher', 'You could, and then someone would produce pages nobody needs. The question is whether managers use figures to begin an inquiry or to conclude it. I would compare trends, then ask what the numbers cannot capture. There is a cultural obstacle, though. It takes confidence to say that a clear ranking is less informative than a messy discussion. Rankings offer a reassuring sense of control, especially when decisions have to be defended at a distance.']
        ],
        questions: [
            choice('Which statement best captures the researcher’s position?', ['Measurements should support judgement and inquiry', 'Tracking work is always counterproductive', 'All useful work can be counted with enough metrics'], 0, 'The key distinction is whether the figure begins or concludes an inquiry.'),
            gap('The researcher calls a substitute measure a ____.', 'proxy', [], 'The term appears at the start of the first answer.'),
            choice('What is implied about adding a documentation target?', ['It would eliminate bias', 'It could reward unnecessary output', 'It would improve rankings for everyone'], 1, 'People might produce pages nobody needs.'),
            written('How might writing documentation lower an engineer’s apparent productivity while helping the team?', 'It can prevent tickets from being opened, leaving the engineer with fewer closures to count.', [/\b(prevent\w*|avoid\w*|reduc\w*|fewer|stop\w*)\b.*\b(ticket\w*|request\w*|problem\w*)\b/, /\b(clos\w*|count\w*|appear\w*|rank\w*|metric\w*)\b/], 'Effective prevention reduces the visible work that the metric registers.'),
            written('Why might a manager prefer a ranking even when it conveys less?', 'A ranking gives a reassuring feeling of control and is easier to defend from a distance.', [/\b(control|reassur\w*|certain\w*|clear\w*)\b/, /\b(defend\w*|justif\w*|distance|remote\w*|explain\w*)\b/], 'The guest frames this preference as a cultural obstacle.')
        ]
    },
    {
        id: 'public-fountain', level: 'C2', title: 'An ordinary public fountain', format: 'Ensayo sonoro', context: 'A commentator reflects on the design of public amenities.',
        turns: [
            ['Narrator', 'When a public fountain is replaced with a sleek stainless steel model, one is tempted to judge the result by appearance. But the old fountain’s broad rim served as an informal seat. Parents set shopping bags on it, and people waiting for a friend could stand nearby without looking as if they were loitering. None of those uses appeared in its original specification. They emerged because the design left room for improvisation. The new fountain works perfectly as a dispenser and, by that narrow criterion, is an improvement. The loss is harder to name. It is the freedom to occupy a public place without a transaction or an explanation. This is not a plea to keep every obsolete fixture. It is a request to look at what people already do before deciding what a replacement should do. Otherwise, a project can succeed on paper while quietly making a street less hospitable.']
        ],
        questions: [
            choice('What is the speaker chiefly concerned about?', ['Stainless steel looks out of place', 'Useful informal functions can be lost during an upgrade', 'Public fountains rarely dispense enough water'], 1, 'The replacement fulfills its main function while losing unplanned social uses.'),
            gap('The old fountain’s broad rim served as an informal ____.', 'seat', ['bench'], 'The rim is the physical feature that invited people to sit.'),
            choice('What does “by that narrow criterion” emphasise?', ['A measurement focused only on dispensing water', 'A preference for narrower designs', 'An engineering fault in the new fountain'], 0, 'Only the fountain’s specified dispensing function is being considered.'),
            written('What does the speaker suggest doing before choosing a replacement?', 'Observe how people already use the public space before deciding what the replacement should do.', [/\b(look\w*|watch\w*|observ\w*|examin\w*|stud\w*|research\w*)\b/, /\b(use\w*|behavio\w*|already|people do|current\w*)\b/], 'The proposal is to study existing behaviour and design with that knowledge.'),
            written('What wider freedom does the speaker see in the old fountain?', 'It let people spend time in public without having to buy anything or justify being there.', [/\b(public|occup\w*|space|stay\w*|spend time|gather\w*)\b/, /\b(transaction\w*|pay\w*|buy\w*|purchas\w*|justif\w*|explanation|explain\w*)\b/], 'That ability to be present without an obligation is the wider point.')
        ]
    }
];
