import { choice, gap, written } from './comprehension-questions.js';

const elllo = 'https://elllo.org';
const recent = 'https://www.elllo.org/english/1501/';
const media = 'https://elllo-audio.s3-us-west-1.amazonaws.com/views-1501-1550/';
const cloud = track => 'https://w.soundcloud.com/player/?url=' + encodeURIComponent('https://api.soundcloud.com/tracks/' + track);

export const listeningLessons = [
    {
        id: 'favorite-fruit', level: 'A2', title: 'What’s your favourite fruit?', format: 'Conversación',
        context: 'Todd interviews Selvam about fruit and the weather in his home town.',
        source: elllo + '/english/0151/159-Delvam-Grapes.htm',
        audio: elllo + '/Audio/A0151/159-Selvam-Food.mp3',
        summary: 'Todd and Selvam talk about grapes. They then compare the kinds of weather they prefer.',
        questions: [
            choice('What is Selvam’s favourite fruit?', ['Apples', 'Grapes', 'Bananas'], 1, 'Selvam names it at the start of the interview.'),
            gap('Selvam prefers ____ grapes.', 'green', [], 'Todd offers two colours and Selvam chooses the first.'),
            choice('Which season does Selvam like best?', ['Winter', 'Summer', 'Spring'], 0, 'Todd changes the topic from fruit to seasons.'),
            gap('Selvam says winter lasts about ____ months.', 'two', ['2'], 'Listen for the number after Selvam mentions summer.'),
            written('How do Todd and Selvam differ in the kind of weather they like?', 'Todd likes warm weather and Selvam prefers cool weather.', [/\b(todd)\b/, /\b(warm|hot)\b/, /\b(cool|cold|winter)\b/], 'Todd describes his own preference as the opposite of Selvam’s.')
        ]
    },
    {
        id: 'mari-media', level: 'A2', title: 'Mari’s media habits', format: 'Entrevista',
        context: 'Ron asks Mari what she watches, reads and does in her spare time.',
        source: elllo + '/english/0901/T918-Mari-Media.htm',
        audio: elllo + '/Audio/A0901/918A-Mari-Media32.mp3',
        summary: 'Mari talks about TV news, films, reading and the kinds of live events she enjoys.',
        questions: [
            choice('When does Mari usually watch the news?', ['In the morning', 'At lunchtime', 'On Sunday evenings'], 0, 'Mari mentions the news in her first answer.'),
            gap('Mari likes watching romantic ____.', 'comedies', ['comedy'], 'She names this type of film when Ron asks about renting or downloading.'),
            choice('Why is Mari reading less at the moment?', ['She has lost her books', 'She is busy at work', 'She has no interest in books'], 1, 'She usually reads more on holiday or in her free time.'),
            gap('The film Mari mentions is called ____ Dresses.', '27', ['twenty-seven', 'twenty seven'], 'The title includes the number of times the character has been a bridesmaid.'),
            written('Which two kinds of live events does Mari say she likes?', 'She likes musicals and sporting events.', [/\bmusicals?\b/, /\b(sport\w*|games|matches)\b/], 'She contrasts these with music concerts.')
        ]
    },
    {
        id: 'living-in-tokyo', level: 'B1', title: 'Living in Tokyo', format: 'Testimonio',
        context: 'Tara describes living and working in Tokyo as someone from the UK.',
        source: elllo + '/english/0051/061-Tara-Tokyo.htm',
        audio: elllo + '/Audio/A0051/061-Tara-Tokyo.mp3',
        summary: 'Tara explains what she finds challenging and what makes her want to stay in the city.',
        questions: [
            choice('How long has Tara lived in Tokyo?', ['About three months', 'About a year and three months', 'About three years'], 1, 'She gives both years and months at the beginning.'),
            gap('Tara works in the ____.', 'evenings', ['evening'], 'Her working hours affect how she experiences the city.'),
            choice('What does Tara say about the people she meets?', ['She finds them friendly', 'She avoids making friends', 'She says no one helps her'], 0, 'She talks about the help she gets from local friends.'),
            written('Why can living in Tokyo be difficult for Tara?', 'The culture is very different from what she is used to at home.', [/\b(cultur\w*|custom\w*|way of life)\b/, /\b(differ\w*|unfamil\w*|not used)\b/], 'She connects the challenge to cultural differences.'),
            written('What is Tara’s attitude to staying in Tokyo?', 'She would like to stay longer because she has had good experiences there.', [/\b(stay\w*|remain\w*|live\w*)\b/, /\b(long\w*|good|enjoy\w*|love\w*|positive)\b/], 'Her overall view is positive despite the difficulties.')
        ]
    },
    {
        id: 'playing-in-a-band', level: 'B1', title: 'Playing in a local band', format: 'Entrevista',
        context: 'Todd interviews James about what he plays, where he performs and why he enjoys it.',
        source: elllo + '/english/0051/075-James-Music.htm',
        audio: elllo + '/Audio/A0051/075-James-Music.mp3',
        summary: 'James talks about the instruments he plays, his local gigs and what music means to him.',
        questions: [
            choice('What is James’s main instrument in the band?', ['Drums', 'Piano', 'Bass guitar'], 2, 'He mentions other instruments later, but this is what he plays in the band.'),
            gap('James has played guitar for about twelve or ____ years.', 'thirteen', ['13'], 'He gives a range rather than an exact number.'),
            choice('Where does the band usually perform?', ['In local clubs', 'On a world tour', 'Only in a recording studio'], 0, 'They perform near where they live.'),
            written('Why does James enjoy playing in the band?', 'He enjoys it because it helps him relax and have fun.', [/\b(relax\w*|unwind\w*|stress)\b/, /\b(fun|enjoy\w*|pleasur\w*)\b/], 'He describes two personal benefits.'),
            choice('How does James describe playing in the band?', ['As a full-time job', 'As a hobby', 'As part of his studies'], 1, 'He distinguishes it from his job at the end.')
        ]
    },
    {
        id: 'technology-today', level: 'B2', title: 'Is technology making life better?', format: 'Entrevista',
        context: 'John asks Patricia about information, relationships and the ways people use technology.',
        source: recent + '1531-Patricia-Technology.htm',
        audio: 'https://www.elllo.org/Audio/A1501/1531-Technology-Today.mp3',
        video: '9d5OYLhSfsc',
        summary: 'Patricia weighs access to information against changes in social relationships. She also discusses family habits and advances in medicine.',
        questions: [
            choice('How does Patricia answer the opening question?', ['It only makes life worse', 'Its effects can be both positive and negative', 'It has no effect on people'], 1, 'She immediately distinguishes between different effects and users.'),
            gap('As an advantage, Patricia says people can find an online ____ or a book.', 'tutorial', ['tutorials'], 'She gives examples of how easily people can learn about a topic.'),
            choice('What does Patricia think parents should do?', ['Model the limits they expect their children to follow', 'Turn every screen off permanently', 'Leave all decisions to the school'], 0, 'She says adults should demonstrate the habits they want to see.'),
            written('What can online messaging do, and what can it not fully replace in Patricia’s view?', 'It makes sharing messages easier, but it does not replace face-to-face interaction.', [/\b(messag\w*|online|digital|text\w*)\b/, /\b(face to face|in person|human contact|real interaction|personal contact)\b/], 'She acknowledges convenience and then explains its limits.'),
            written('Which area does Patricia single out near the end, and what example does she give?', 'She highlights medicine, giving examples such as mass-producing vaccines and using robots in surgery.', [/\b(medic\w*|health\w*)\b/, /\b(vaccin\w*|surger\w*|robot\w*)\b/], 'She names an area and illustrates it with concrete advances.')
        ]
    },
    {
        id: 'bangkok-street-food', level: 'B2', title: 'How Bangkok’s street food is changing', format: 'Entrevista',
        context: 'Natalie and Todd describe Bangkok’s food stalls and discuss changes they have noticed.',
        source: recent + '1512-Natalie-StreetFood.htm',
        embed: cloud(591909534),
        video: 'kudBR4JBMzw',
        summary: 'Natalie describes how some stalls have moved into food centres. The speakers discuss convenience, ownership and why they enjoy the stalls.',
        questions: [
            choice('What change has Natalie noticed?', ['Some street food carts are being moved into shared centres', 'Nearly all restaurants have closed', 'Street stalls now sell only imported food'], 0, 'She compares the new arrangement with food centres in Singapore.'),
            gap('Natalie gives ____ as the example of the country with hawker centres.', 'Singapore', [], 'Listen for the model that Bangkok appears to be following.'),
            choice('Why does Natalie think stalls near public transport will be difficult to remove?', ['They serve customers leaving work who need a quick meal', 'Nobody uses public transport there', 'They operate only at breakfast'], 0, 'She gives the convenience of stalls near the train as the reason.'),
            written('How does Todd explain the attitude he notices among street-stall vendors?', 'He thinks they are positive because they own their small businesses and are in control of their work.', [/\b(own\w*|control\w*|independent\w*)\b/, /\b(busines\w*|stall\w*|work\w*|vend\w*)\b/], 'Todd links their attitude to having control rather than simply being employees.'),
            written('What sight or smell does Natalie associate with the street stalls?', 'She describes grilled food or the smell of fried garlic, among other sights and sounds.', [/\b(grill\w*|garlic|papaya|colour\w*|color\w*|taxi\w*)\b/], 'She uses sensory details to convey what it feels like to walk past the stalls.')
        ]
    },
    {
        id: 'joy-of-flying', level: 'C1', title: 'Seeing a flight through an enthusiast’s eyes', format: 'Conversación',
        context: 'Steph asks Tony what he notices when he travels by plane.',
        source: recent + '1536-Tony-Travel.htm',
        audio: media + '1536-Tony-Travel.mp3',
        video: 'u7zYSHOKvG0',
        summary: 'Tony contrasts his interest in the flight itself with the usual passenger experience and explains that he also appreciates his destinations.',
        questions: [
            choice('What is Tony primarily passionate about?', ['Discovering the airport shops', 'The flight and the aircraft', 'Collecting hotel reviews'], 1, 'He locates his main interest in what takes place during the journey.'),
            gap('As a child Tony dreamed of becoming an airline ____.', 'pilot', [], 'He has visited flight decks but distinguishes that from flying an aircraft.'),
            choice('How does Steph present her own experience in contrast?', ['She attends mainly to the weather and aircraft parts', 'She relaxes and occasionally enjoys the view', 'She never takes window seats'], 1, 'Steph describes a more ordinary passenger perspective.'),
            written('What does Tony listen to on board and how is his attention different?', 'He pays attention to the details of what the pilots say over the intercom.', [/\b(pilot\w*|crew|intercom|announcement\w*)\b/, /\b(detail\w*|closely|careful\w*|technical)\b/], 'The difference lies in the detail he listens for.'),
            written('How does Tony qualify the idea that the destination does not matter to him?', 'He enjoys meeting people and seeing local culture or architecture, while aviation remains his main interest.', [/\b(people|culture|architectur\w*|art|craft\w*|glasgow|destination\w*)\b/, /\b(aviation|fly\w*|flight\w*|aircraft|plane\w*|priorit\w*)\b/], 'He corrects Steph’s inference without abandoning his original point.')
        ]
    },
    {
        id: 'beach-or-pool', level: 'C1', title: 'Beach or swimming pool?', format: 'Conversación',
        context: 'Steph and Tony compare what makes a day by the water appealing.',
        source: recent + '1535-Tony-Beach.htm',
        audio: media + '1535-Tony-Beach.mp3',
        video: 'f6lG0n3CQG0',
        summary: 'They do not agree on the ideal place to relax. Their preferences are shaped by the experience of being at the seaside as well as by swimming itself.',
        questions: [
            choice('What setting does Steph normally picture when she thinks of a beach?', ['The ocean or sea', 'A public pool', 'Any lakeside car park'], 0, 'She concedes that a lake can count but that is not her first association.'),
            gap('Tony asks whether Steph is a beach person or a ____ person.', 'pool', ['swimming pool'], 'This contrast sets up the rest of the discussion.'),
            choice('How does Steph assess her own swimming now?', ['She expects to win a race', 'She doubts she could stay afloat', 'She swims just as well as before'], 1, 'Her childhood lessons contrast with her lack of confidence as an adult.'),
            written('How does Tony account for preferring pools despite his background?', 'He grew up in the tropics, but he finds the sand and seaweed at the beach annoying.', [/\b(tropic\w*|original\w*|grew up|background)\b/, /\b(sand|seaweed|annoy\w*)\b/], 'Tony himself points out the contrast between his background and his preference.'),
            written('Why does Steph compare a beach visit to a spa day?', 'She sees the sand and salt water as a way to relax and feels they are good for her skin or hair.', [/\b(sand|salt|water|sea)\b/, /\b(relax\w*|skin|hair|rebalanc\w*|exfoliat\w*|refresh\w*)\b/], 'For her, the beach is appealing even when she is not swimming.')
        ]
    },
    {
        id: 'standardized-tests', level: 'C2', title: 'What do standardized tests really measure?', format: 'Debate',
        context: 'Gyri and Viyasan distinguish national statistics, an individual student’s priorities and admission to university.',
        source: recent + '1507-Gyri-Viyasan-Tests.htm',
        embed: cloud(528569628),
        video: 'mhP0vcO1B4I',
        summary: 'The speakers distinguish what a national test can reveal about a school system from what it can reveal about an individual. They then contrast university admissions.',
        questions: [
            choice('What distinction is central to the first half of the discussion?', ['A test can track national trends without being useful to every individual', 'A valid individual test is always useless to a country', 'The two speakers disagree about the existence of Canadian tests'], 0, 'Gyri moves from the usefulness of the statistics to what the results mean for a person.'),
            gap('For some Norwegian degrees, applicants need high ____ from high school.', 'grades', ['marks', 'results'], 'Gyri cites medicine and law as examples.'),
            choice('What reservation does Gyri add when describing Norwegian admissions?', ['Every programme follows the same process', 'Admissions depend on the degree', 'Schools cannot look at past performance at all'], 1, 'Her general description is qualified by the degree a student wants.'),
            written('How can low effort on a test distort what it tells us about a student?', 'A student may devote energy to other interests and underperform on the test, so the score can understate their abilities.', [/\b(effort|motivat\w*|care|interest\w*|prefer\w*)\b/, /\b(score\w*|perform\w*|abilit\w*|skill\w*|result\w*)\b/], 'Viyasan uses students with other priorities to qualify what an individual score can show.'),
            written('Why does Gyri find the Canadian subject-specific approach more sensible in some cases?', 'An applicant can be assessed in subjects relevant to the programme, instead of being penalized for unrelated grades.', [/\b(relev\w*|related|specific|subject\w*)\b/, /\b(program\w*|degree\w*|course\w*|art|busines\w*|admi\w*)\b/], 'The speakers use art and business to illustrate different admission criteria.')
        ]
    },
    {
        id: 'school-and-motivation', level: 'C2', title: 'Homework, motivation and feedback', format: 'Debate',
        context: 'Gyri and Viyasan compare their experience of schoolwork, class sizes and grading in Norway and Canada.',
        source: recent + '1508-Gyri-Viyasan-School-Norway.htm',
        embed: cloud(528569589),
        video: 'Mw68vkBfoq4',
        summary: 'Gyri explains what she values in a less homework-intensive system while acknowledging challenges with focus and staffing. The speakers discuss what feedback can add to grades.',
        questions: [
            choice('Which statement best captures Gyri’s position on a relaxed approach to schoolwork?', ['It guarantees all students will work harder', 'Free time can support motivation, but some students still struggle to focus', 'It leaves teachers with no way to give feedback'], 1, 'She explains the rationale and then acknowledges a tension.'),
            gap('Gyri describes a staffing goal of one teacher for every ____ pupils.', 'five', ['5'], 'She distinguishes the target from what she thinks the current figure may be.'),
            choice('Why is Viyasan’s description of his Toronto classes relevant?', ['It illustrates the practical burden of larger classes on teachers', 'It shows that Canadian teachers do not learn any names', 'It suggests both countries already have the same staffing ratio'], 0, 'He brings up how difficult it is to get to know many students.'),
            written('What advantage does Gyri see in feedback on a portfolio?', 'Detailed feedback helps students see how to improve and shifts attention from the mark to the learning.', [/\b(feedback|comment\w*|detail\w*)\b/, /\b(improv\w*|learn\w*|develop\w*|progress)\b/], 'She values information that the student can act on.'),
            written('Why does she still favour a combination of grading systems?', 'She prefers learning-focused feedback but thinks grades can still be useful, especially for competitive students.', [/\b(feedback|learn\w*|portfolio|comment\w*)\b/, /\b(grade\w*|mark\w*|competitiv\w*)\b/], 'She does not treat grades and detailed feedback as mutually exclusive.')
        ]
    }
];
