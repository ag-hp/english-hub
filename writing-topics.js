export const writingFormats = {
    'a2-email': { level: 'A2', type: 'Correo o nota', group: 'email', min: 25, max: 50, target: 'Mínimo de referencia 25 palabras' },
    'a2-story': { level: 'A2', type: 'Historia breve', group: 'story', min: 35, max: 65, target: 'Mínimo de referencia 35 palabras' },
    'a2-person': { level: 'A2', type: 'Descripción de una persona', group: 'person', min: 40, max: 70, extra: true },
    'a2-place': { level: 'A2', type: 'Descripción de un lugar', group: 'place', min: 40, max: 70, extra: true },
    'b1-email': { level: 'B1', type: 'Correo', group: 'email', min: 90, max: 120, target: 'Objetivo de referencia unas 100 palabras' },
    'b1-story': { level: 'B1', type: 'Historia', group: 'story', min: 90, max: 120, target: 'Objetivo de referencia unas 100 palabras' },
    'b1-article': { level: 'B1', type: 'Artículo', group: 'article', min: 90, max: 120, target: 'Objetivo de referencia unas 100 palabras' },
    'b1-person': { level: 'B1', type: 'Descripción de una persona', group: 'person', min: 80, max: 120, extra: true },
    'b1-place': { level: 'B1', type: 'Descripción de un lugar', group: 'place', min: 80, max: 120, extra: true },
    'b2-email': { level: 'B2', type: 'Correo formal', group: 'email', min: 140, max: 190, formal: true },
    'b2-article': { level: 'B2', type: 'Artículo', group: 'article', min: 140, max: 190 },
    'b2-essay': { level: 'B2', type: 'Ensayo', group: 'essay', min: 140, max: 190, formal: true },
    'b2-review': { level: 'B2', type: 'Reseña', group: 'review', min: 140, max: 190 },
    'b2-report': { level: 'B2', type: 'Informe', group: 'report', min: 140, max: 190, formal: true }
};

export const tenseFocus = {
    present: {
        label: 'Present Simple y Present Continuous',
        tip: 'Usa el simple para hábitos y el continuo para lo que ocurre ahora.',
        example: 'She usually works at home, but she is working at the library today.',
        guide: 'present'
    },
    past: {
        label: 'Past Simple y Past Continuous',
        tip: 'Usa el simple para lo que pasó y el continuo para la acción que estaba en curso.',
        example: 'I was waiting for the bus when a friend called me.',
        guide: 'past'
    },
    pastPerfect: {
        label: 'Past Simple y Past Perfect',
        tip: 'Sitúa la acción anterior con had + participio si necesitas aclarar en qué orden ocurrieron las cosas.',
        example: 'When we arrived, the film had already started.',
        guide: 'past'
    },
    future: {
        label: 'Future Simple y planes futuros',
        tip: 'Usa will + forma base para una promesa o un ofrecimiento, y be going to para un plan ya decidido.',
        example: 'I’m going to visit the library, and I’ll bring your book back.',
        guide: 'future'
    },
    presentPerfect: {
        label: 'Present Perfect y Past Simple',
        tip: 'Usa el perfecto para una experiencia vinculada al presente y el simple si indicas cuándo ocurrió.',
        example: 'I have tried several sports. I joined a running club last year.',
        guide: 'present'
    },
    presentDuration: {
        label: 'Present Perfect Continuous',
        tip: 'Usa have o has been seguido de -ing para destacar la duración hasta ahora.',
        example: 'They have been working on the garden since March.',
        guide: 'present'
    },
    futurePerfect: {
        label: 'Future Simple y Future Perfect',
        tip: 'Usa will have + participio para algo que habrá terminado antes de un plazo.',
        example: 'We will start next month. By July, we will have finished the first stage.',
        guide: 'future'
    }
};

const task = (id, format, title, context, requirements, focus) => ({
    id, format: writingFormats[format], title, context, requirements, focus: tenseFocus[focus]
});

export const writingTopics = [
    task('a2-cinema', 'a2-email', 'A film on Saturday', 'You want to see a film with your friend Jamie on Saturday. Write Jamie a short email.', [
        ['Invite Jamie to go to the cinema.', /cinema|film|movie|come with|join me/i],
        ['Suggest a time and a meeting place.', /meet|at \d|o['’]clock|outside|entrance|in front of/i],
        ['Ask Jamie what kind of films they like.', /what.*(film|movie)|which.*(film|movie)|like.*\?|prefer.*\?/i]
    ], 'future'),
    task('a2-borrow', 'a2-email', 'Can I borrow your bag?', 'You need a bag for a trip. Write a short note to your friend Alex.', [
        ['Explain why you need the bag.', /trip|travel|visit|journey|carry|pack/i],
        ['Ask when you can collect it.', /collect|pick.*up|get it|take it/i],
        ['Say when you will return it.', /return|bring.*back|give.*back/i]
    ], 'future'),
    task('a2-pot', 'a2-story', 'The plant on the bus', 'Write a short story from these three scene cues. A girl gets on a bus with a plant. She leaves the plant behind. Someone helps her get it back.', [
        ['Show how the girl starts her journey.', /bus|stop|ticket|journey/i],
        ['Explain when she notices the plant is missing.', /plant|pot|left|forgot|miss|lost/i],
        ['Give the story an ending that shows who helped.', /help|driver|friend|passenger|return|back|found/i]
    ], 'past'),
    task('a2-rain', 'a2-story', 'A picnic in the rain', 'Write a short story from these scene cues. Two friends prepare a picnic. It starts raining. The friends find somewhere dry to eat.', [
        ['Say what the friends brought.', /sandwich|drink|food|fruit|bag|basket|lunch/i],
        ['Describe the change in the weather.', /rain|wet|storm|cloud|weather/i],
        ['Say where they finally ate.', /shelter|under|inside|café|cafe|home|at the|bench|car/i]
    ], 'past'),
    task('a2-neighbour', 'a2-person', 'A helpful neighbour', 'Write a short introduction to a neighbour for a community noticeboard.', [
        ['Describe what your neighbour looks like or their personality.', /hair|eyes|tall|short|kind|friendly|quiet|funny|cheerful|patient/i],
        ['Describe something they usually do.', /usually|often|always|every|sometimes|regularly|helps|walks|works/i],
        ['Say why you appreciate them.', /because|thank|appreciate|like|happy|grateful|admire/i]
    ], 'present'),
    task('a2-friend', 'a2-person', 'An exchange student', 'A group is waiting to meet a new student. Write a short description so they will recognise them.', [
        ['Say where the student is from.', /from|born|comes from|lives in/i],
        ['Describe their appearance or clothes.', /wear|hair|eyes|tall|short|glasses|shirt|coat|jacket|hoodie/i],
        ['Mention something they enjoy doing.', /enjoy|like|love|interest|hobby|favourite|favorite/i]
    ], 'present'),
    task('a2-room', 'a2-place', 'My favourite room', 'Describe a room where you like spending time for your class blog.', [
        ['Say which room it is and where it is.', /room|kitchen|bedroom|upstairs|downstairs|house|flat|apartment/i],
        ['Describe at least one thing you can see in it.', /window|desk|chair|wall|sofa|bed|table|shelf|shelves|view/i],
        ['Explain what you do there and why you like it.', /because|read|relax|study|play|watch|cook|comfortable|peaceful/i]
    ], 'present'),
    task('a2-park', 'a2-place', 'A park near my home', 'A friend is visiting your neighbourhood. Describe a park they could visit.', [
        ['Explain where the park is.', /near|next to|behind|opposite|between|beside|street/i],
        ['Describe what is in the park.', /tree|lake|pond|track|bench|path|garden|playground|fountain/i],
        ['Suggest one thing to do there.', /walk|run|play|ride|picnic|relax|sport|visit/i]
    ], 'present'),

    task('b1-club', 'b1-email', 'A new club at school', 'Your friend Morgan asks why you joined a school club, what you did there last week and whether they can try it. Reply to the email.', [
        ['Explain why you chose the club.', /because|wanted|interested|decided|reason|love|enjoy/i],
        ['Describe an activity from your first session.', /last week|first|session|played|made|tried|practi[cs]ed|worked|learned|went/i],
        ['Invite Morgan and give a practical detail.', /join|come|try|visit|meet|time|next|after school/i]
    ], 'presentPerfect'),
    task('b1-visit', 'b1-email', 'A weekend visit', 'Your cousin is planning a weekend visit. They ask where to stay, what to bring and what to do together. Write back with your suggestions.', [
        ['Suggest where your cousin can stay.', /stay|hotel|room|hostel|spare|sleep|house|flat/i],
        ['Say what to bring and why.', /bring|pack|take with|clothes|shoes|coat|umbrella/i],
        ['Suggest something to do together.', /together|we can|we could|we will|let['’]s|visit|go to/i]
    ], 'future'),
    task('b1-door', 'b1-story', 'A light behind the door', 'A youth magazine wants a story beginning with “As I reached for the handle, the light went out.” You can use that sentence or continue from the same moment.', [
        ['Make it clear where the character is.', /room|hall|house|building|door|school|street|theatre|station/i],
        ['Explain what happened when the light went out.', /light|dark|heard|sound|phone|torch|sudden/i],
        ['Give the event a clear outcome.', /finally|eventually|realised|realized|found|opened|left|returned|in the end|afterwards/i]
    ], 'past'),
    task('b1-bike', 'b1-story', 'The bicycle that disappeared', 'Write a story for your school magazine about someone who goes back to where they parked their bicycle and finds it gone.', [
        ['Describe where the bicycle was left.', /bike|bicycle|parked|locked|rack|station|shop/i],
        ['Reveal what had happened before the character returned.', /had|already|before|moved|taken|borrowed|stolen/i],
        ['Resolve the mystery at the end.', /found|returned|back|finally|realised|realized|explained|in the end/i]
    ], 'pastPerfect'),
    task('b1-screen', 'b1-article', 'One evening without screens', 'Your school website wants an article about how students could spend one evening without screens.', [
        ['Describe a screen habit students may recognise.', /screen|phone|scroll|message|video|game|social media/i],
        ['Suggest an alternative activity and explain why it helps.', /activity|instead|try|read|walk|cook|talk|sport|because|helps/i],
        ['Encourage readers to try the idea.', /try|give it a go|why not|could|should|recommend|challenge/i]
    ], 'present'),
    task('b1-hobby', 'b1-article', 'A hobby worth trying', 'Write an article for a community website about a hobby you have tried and would recommend.', [
        ['Explain what the hobby is and how you tried it.', /started|tried|joined|took up|class|club|learnt|learned/i],
        ['Describe something you enjoyed or found difficult.', /enjoy|like|love|hard|difficult|fun|challenge|easy|interesting/i],
        ['Give advice to someone who wants to start.', /start|begin|try|tip|should|can|recommend|advice/i]
    ], 'presentPerfect'),
    task('b1-role-model', 'b1-person', 'Someone I look up to', 'Write a profile of someone you admire for a collection of community stories.', [
        ['Describe their personality with a concrete example.', /kind|patient|determined|brave|generous|creative|help|for example|once/i],
        ['Describe a moment when that person inspired you.', /inspir|encourag|showed|taught|helped|when|remember/i],
        ['Explain what you have learned from the person.', /learn|taught|changed|realised|realized|because|now/i]
    ], 'presentPerfect'),
    task('b1-library', 'b1-place', 'A good place to study', 'A student from another town wants a quiet place to study. Describe a library, café or shared workspace you know.', [
        ['Describe the space and where it is.', /library|café|cafe|workspace|centre|center|near|building/i],
        ['Explain what makes it a good place to work.', /quiet|desk|table|internet|wi-fi|light|comfortable|space|books/i],
        ['Suggest the best time to go.', /morning|afternoon|evening|weekday|weekend|before|after|time|busy/i]
    ], 'present'),

    task('b2-app', 'b2-essay', 'Should schools limit phone use?', 'Your class has discussed whether schools should limit phone use during the day. Write an essay giving and supporting your opinion.', [
        ['Discuss how phones affect concentration.', /concentrat|focus|distract|attention|interrupt/i],
        ['Discuss communication or safety.', /communicat|contact|safe|emergenc|parents|family/i],
        ['Add an idea of your own and give a reasoned verdict.', /however|therefore|overall|in conclusion|in my view|i (believe|think|argue)|another/i]
    ], 'present'),
    task('b2-transit', 'b2-essay', 'Cheaper public transport', 'Your class is discussing whether cities should make public transport cheaper. Write an essay with your view.', [
        ['Consider the effect on the environment.', /environment|emissions|pollution|traffic|carbon|climate/i],
        ['Consider how lower fares affect access.', /access|afford|fare|budget|equal|income|travel costs|commut/i],
        ['Include your own argument and draw a conclusion.', /however|therefore|overall|in conclusion|in my view|i (believe|think|argue)|another/i]
    ], 'future'),
    task('b2-course', 'b2-email', 'A course that changed suddenly', 'You registered for an in-person course, but the organiser has moved it online at short notice. Write a formal email to the course administrator.', [
        ['Explain the original arrangement and what has changed.', /course|class|cancel|switch|online|in.person|change|register/i],
        ['Explain how the change affects you.', /affect|difficult|internet|travel|schedule|problem|unable|access/i],
        ['Request a specific solution politely.', /could|would|please|refund|transfer|alternative|reschedule/i]
    ], 'presentPerfect'),
    task('b2-exhibition', 'b2-review', 'An exhibition worth visiting?', 'A local magazine wants reviews of an exhibition you have visited. Write a review that helps readers decide whether to go.', [
        ['Describe the exhibition and at least one memorable feature.', /exhibition|display|gallery|museum|object|artwork|photo|feature/i],
        ['Evaluate something you liked or would improve.', /impress|enjoy|disappoint|clear|crowd|however|could improve|because/i],
        ['Recommend it to a particular audience or explain why you would not.', /recommend|suitable|worth|ideal|family|families|visitor|anyone|people/i]
    ], 'presentPerfect'),
    task('b2-app-review', 'b2-review', 'A language-learning app', 'A student magazine asks for a review of an app you have used to learn a language.', [
        ['Explain what the app offers and how you have used it.', /app|lesson|practice|exercise|feature|used|learning/i],
        ['Evaluate one strength and one limitation.', /useful|help|strength|limit|however|although|drawback|difficult/i],
        ['Say who would benefit from it.', /recommend|suitable|ideal|beginner|student|learner|worth/i]
    ], 'presentDuration'),
    task('b2-study', 'b2-report', 'A better study space', 'The college wants to improve a shared study room. Write a report to the college manager on what works, what causes problems and what should happen next.', [
        ['Describe at least one feature that already works.', /desk|light|space|room|chair|internet|quiet|useful|access/i],
        ['Identify a problem and explain its impact.', /problem|noise|crowd|lack|insufficient|difficult|complain|impact/i],
        ['Make a recommendation and give a reason.', /recommend|should|suggest|propos|priority|improve|would/i]
    ], 'future'),
    task('b2-green', 'b2-report', 'A community garden by July', 'The local council has asked for a report on a community garden. Summarise the work so far and suggest what volunteers can finish by July.', [
        ['Summarise what has been done.', /plant|garden|volunteer|bed|soil|seed|prepared|cleared|completed/i],
        ['Explain a problem the team still needs to solve.', /water|equipment|fund|cost|lack|problem|difficult|fence|tool/i],
        ['Recommend a next step and give a realistic deadline.', /recommend|should|suggest|next|by July|deadline|finish|complete/i]
    ], 'futurePerfect'),
    task('b2-repair', 'b2-article', 'Repair instead of replacing', 'A community magazine wants an article encouraging people to repair everyday items. Write for readers who are new to repairing things.', [
        ['Give an example of something someone could repair.', /repair|fix|clothes|bicycle|bike|phone|appliance|zip|chair/i],
        ['Explain a benefit and acknowledge a difficulty.', /save|money|waste|environment|skills|time|however|difficult|risk/i],
        ['Offer a practical first step to the reader.', /start|first|workshop|ask|learn|try|guide|tools|help/i]
    ], 'present')
];
