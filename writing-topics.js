export const writingLevels = {
    A2: 'A2 Key',
    B1: 'B1 Preliminary',
    B2: 'B2 First',
    C1: 'C1 Advanced',
    C2: 'C2 Proficiency'
};

const advancedFormat = (level, part, type, group, min, max, formal = false) => ({
    level, part, type, group, min, max, formal
});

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
    'b2-report': { level: 'B2', type: 'Informe', group: 'report', min: 140, max: 190, formal: true },
    'c1-essay': advancedFormat('C1', 1, 'Ensayo', 'essay', 220, 260, true),
    'c1-letter': advancedFormat('C1', 2, 'Carta o correo formal', 'email', 220, 260, true),
    'c1-proposal': advancedFormat('C1', 2, 'Propuesta', 'proposal', 220, 260, true),
    'c1-report': advancedFormat('C1', 2, 'Informe', 'report', 220, 260, true),
    'c1-review': advancedFormat('C1', 2, 'Reseña', 'review', 220, 260),
    'c2-essay': advancedFormat('C2', 1, 'Ensayo de síntesis', 'essay', 240, 280, true),
    'c2-article': advancedFormat('C2', 2, 'Artículo', 'article', 280, 320),
    'c2-letter': advancedFormat('C2', 2, 'Carta formal', 'email', 280, 320, true),
    'c2-report': advancedFormat('C2', 2, 'Informe', 'report', 280, 320, true),
    'c2-review': advancedFormat('C2', 2, 'Reseña', 'review', 280, 320)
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

const task = (id, format, title, context, requirements, focus, sources = []) => ({
    id, format: writingFormats[format], title, context, requirements, focus: tenseFocus[focus], sources
});

function anyTwo(...patterns) {
    return { test: text => patterns.filter(pattern => pattern.test(text)).length >= 2 };
}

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
    ], 'present'),

    task('c1-learning', 'c1-essay', 'Learning beyond the classroom', 'Your class has discussed how a college can help students learn outside formal lessons. The three suggestions were peer mentoring, local volunteering and independent projects. Write an essay discussing two of these suggestions and deciding which would be most effective.', [
        ['Develop two of the three suggestions from the discussion.', anyTwo(/mentor|peer/i, /volunt|community organi/i, /independent|individual project|self.direct/i)],
        ['Compare the two options against a clear criterion, such as access, lasting skills or cost.', /whereas|compared|both|trade.off|cost|access|skill|long.term|effective/i],
        ['Explain which option the college should prioritise and justify your choice.', /prioriti[sz]|prefer|more effective|in my view|overall|on balance|therefore|should/i]
    ], 'future'),
    task('c1-city', 'c1-essay', 'Making a city more inclusive', 'You attended a seminar on making city centres more inclusive. The speakers suggested affordable public transport, accessible public buildings and free cultural events. Write an essay discussing two measures, explaining which deserves priority and why.', [
        ['Discuss two of the measures proposed in the seminar.', anyTwo(/transport|fare|bus|rail|tram/i, /building|entrance|ramp|wheelchair|lift/i, /cultur|event|concert|festival|museum/i)],
        ['Compare the benefits and limitations for different residents.', /residen|commut|young|older|disab|famil|whereas|although|however|cost/i],
        ['Reach a reasoned decision about which measure deserves priority.', /prioriti[sz]|priority|most effective|overall|on balance|in conclusion|therefore/i]
    ], 'present'),
    task('c1-hall', 'c1-proposal', 'A new use for the old hall', 'Your university has an unused hall and a modest refurbishment budget. Write a proposal to the estates committee for converting it into a useful shared space.', [
        ['Identify a need and propose a specific use for the hall.', /study|space|communi|workshop|exhibit|rehears|club|room|facility/i],
        ['Outline what resources are needed and explain how the space should be managed.', /budget|fund|cost|staff|booking|manage|equip|schedule|maintain/i],
        ['Explain how the committee could measure success after the first term.', /measure|survey|feedback|particip|attendance|evaluate|after|indicator|usage/i]
    ], 'futurePerfect'),
    task('c1-mentoring', 'c1-proposal', 'A mentoring scheme that lasts', 'A local charity wants to connect recent school leavers with volunteers who have work experience. Write a proposal for the charity’s trustees describing a scheme that could run for a full year.', [
        ['Explain how participants and mentors should be recruited and matched.', /recruit|match|applica|register|interest|experien|volunteer/i],
        ['Propose ways to support participants throughout the year.', /train|support|check.in|session|meeting|contact|coordinat|safeguard/i],
        ['Identify a likely risk and recommend a practical response.', /risk|turnover|drop.out|shortage|challenge|problem|mitigat|address/i]
    ], 'future'),
    task('c1-workshop', 'c1-report', 'How well did the repair workshop work?', 'A neighbourhood association ran a pilot repair workshop on three Saturdays. You helped collect feedback from attendees and volunteers. Write a report for the committee evaluating the pilot and recommending changes for the next round.', [
        ['Summarise the pilot and what feedback showed.', /pilot|workshop|feedback|survey|attendee|volunteer|respond/i],
        ['Evaluate one achievement and one shortcoming using examples.', /success|benefit|however|shortcoming|drawback|difficult|strength|weakness/i],
        ['Recommend a change and explain how it could be implemented.', /recommend|suggest|should|introduc|appoint|schedule|trial|implement/i]
    ], 'presentPerfect'),
    task('c1-exchange', 'c1-letter', 'Keeping the exchange programme open', 'Your college is considering suspending an exchange programme because travel costs have increased. Write a formal email to the head of international programmes arguing for a workable alternative.', [
        ['Acknowledge the financial concern and explain the value of the exchange.', /cost|budget|fund|afford|value|benefit|cultur|language/i],
        ['Propose a realistic adjustment that could reduce costs or widen access.', /shorter|virtual|online|hybrid|grant|host|subsid|partner|reduc/i],
        ['Ask the head to consider a specific next step, using a suitable register.', /could|would|please|consider|meeting|review|pilot|discuss|request/i]
    ], 'presentPerfect'),
    task('c1-podcast', 'c1-review', 'A podcast that changed my mind', 'An education magazine is looking for reviews of a podcast series that challenged an assumption or changed how a listener understood an issue. Write a review for the magazine.', [
        ['Introduce the podcast and explain the question or viewpoint it explores.', /podcast|series|episode|host|interview|question|topic|issue/i],
        ['Evaluate how the presenters made an idea persuasive or memorable.', /persuad|convinc|memorable|example|evidence|narrative|argument|interview/i],
        ['Describe a limitation and recommend it to a specific audience.', /audience|recommend|listener|limitation|however|suitable|worth/i]
    ], 'pastPerfect'),
    task('c1-library', 'c1-review', 'A library reimagined', 'A professional association is publishing reviews of recently redesigned public spaces. Write a review of a redesigned library you have visited, with particular attention to the experience of different users.', [
        ['Describe changes to the space and explain what they were intended to achieve.', /redesign|layout|renovat|change|purpose|reading|space|access/i],
        ['Evaluate how two groups of users experience the redesigned library.', /children|students|elderly|older|visitors|famil|staff|workers|users/i],
        ['Give a balanced verdict and say whether other libraries should follow this example.', /overall|verdict|recommend|would|should|however|on balance|model/i]
    ], 'presentDuration'),

    task('c2-attention', 'c2-essay', 'Who owns our attention?', 'Read the two short texts. Write an essay summarising and evaluating their key points. Integrate your own ideas and reach a reasoned position on how responsibility for digital attention should be shared.', [
        ['Summarise the first text’s argument about platform design and informed choice.', /design|platform|default|algorithm|autoplay|notification|informed choice/i],
        ['Summarise the second text’s argument about individual habits and the value of technology.', /habit|individual|literacy|agency|skill|connect|discipline/i],
        ['Evaluate both arguments and develop a position of your own.', /however|although|nevertheless|on balance|in my view|responsib|therefore|conclusion/i]
    ], 'presentPerfect', [
        ['Text 1 · Design shapes choice',
            'It is convenient to describe distraction as a failure of self-control. Yet many online services are designed to keep people engaged after the reason for opening them has disappeared. Notifications interrupt other activities, previews exploit curiosity, and autoplay makes stopping an active decision. Few users understand the cumulative effect of these features, so the idea that everyone has freely accepted the bargain deserves scrutiny. Requiring clearer settings and making less intrusive options the default would not prevent anyone from choosing to stay online. It would give people a fair opportunity to decide how much attention to spend.'],
        ['Text 2 · The case for habits',
            'The same technology that interrupts a work session can help a lonely person find a community or make it possible to learn an unfamiliar skill. Treating every extra minute online as a loss overlooks these benefits and risks setting blunt rules that fit few users. A more durable response is to teach people to notice why they reach for a device and to adjust it around their aims. Schools, families and employers can reinforce those habits by agreeing on periods when immediate replies are unnecessary. Personal agency matters most when the surrounding culture gives people permission to use it.']
    ]),
    task('c2-reuse', 'c2-essay', 'What should a city keep?', 'Read the two short texts. Write an essay summarising and evaluating their central arguments. Use your own reasoning to propose how cities should decide whether to reuse or replace a building.', [
        ['Explain the first text’s environmental and social case for retaining buildings.', /carbon|emission|embodied|materials|retain|reuse|memor|continuity/i],
        ['Explain the second text’s case for replacement under some conditions.', /replacement|replace|inefficien|accessib|adapt|safety|maintenance|layout/i],
        ['Weigh the competing priorities and propose a principle for making decisions.', /weigh|trade.off|principle|criteria|life.cycle|overall|on balance|therefore|however/i]
    ], 'futurePerfect', [
        ['Text 1 · The value already built in',
            'A building does not begin its environmental life on the day a new tenant moves in. Extracting materials, transporting them and assembling them all required energy, often long before anyone calculated those emissions. Demolition can discard that investment even when the basic structure remains sound. There is a social cost too. A familiar market or workshop holds memories and supports routines that are difficult to reproduce in a new development. Keeping the useful shell and changing its interior can therefore be both a practical climate measure and a way of letting a neighbourhood evolve without erasing its history.'],
        ['Text 2 · When replacement is justified',
            'Some existing buildings impose substantial costs on the people expected to use them. An awkward layout may exclude wheelchair users, an inefficient structure can consume energy for decades, and repeated repairs may crowd out other public spending. Preserving the shell makes sense when adaptation can address these problems, but it can be an expensive way to preserve them when it cannot. A commitment to reuse should therefore prompt a careful comparison rather than determine the answer in advance. The useful question is which option will provide the most accessible and adaptable space over its whole working life.']
    ]),
    task('c2-route', 'c2-article', 'The value of travelling slowly', 'A magazine for independent travellers is commissioning an article on whether slower journeys offer a better understanding of a place. Write an article for readers who usually choose the fastest route.', [
        ['Describe an experience that illustrates what a slower journey makes possible.', /journey|travel|walk|train|bus|route|stop|conversation|noticed/i],
        ['Recognise when speed or convenience matters and explain how to balance the two.', /speed|fast|time|convenien|however|trade.off|balance|practical/i],
        ['Leave readers with a way to put your argument into practice.', /try|choose|plan|start|next time|route|allow|suggest|consider/i]
    ], 'pastPerfect'),
    task('c2-uncertainty', 'c2-article', 'Making room for uncertainty', 'A general-interest magazine wants an article exploring whether admitting uncertainty strengthens public debate. Write for readers who may associate certainty with expertise.', [
        ['Show how someone can communicate uncertainty responsibly.', /uncertain|evidence|probab|confidence|limited|explain|transparent/i],
        ['Consider a situation in which too much hesitation can cause problems.', /hesitat|delay|urgent|decision|crisis|however|risk|action/i],
        ['Suggest how institutions or individuals can earn trust under uncertainty.', /trust|credib|accountab|update|honest|institut|publish|clarity/i]
    ], 'present'),
    task('c2-archive', 'c2-letter', 'A public archive at risk', 'A newspaper has argued that a local sound archive should be closed because its recordings attract few online visitors. Write a letter to the editor responding to that argument, weighing the costs and suggesting a viable way forward.', [
        ['Respond to the argument based on low visitor numbers.', /visitor|audience|traffic|number|online|use|metric/i],
        ['Explain what public value the archive provides and acknowledge a financial constraint.', /heritage|histor|recording|memory|cost|fund|budget|access/i],
        ['Propose a credible way to protect that value while addressing costs.', /partnership|digitis|digitiz|fund|volunteer|shared|priorit|suggest|propos/i]
    ], 'presentPerfect'),
    task('c2-agora', 'c2-report', 'A public forum built around listening', 'A foundation funded a series of public forums designed to involve residents who rarely attend local meetings. Write a report for its programme director evaluating how far the forums met that aim and advising what to retain or change.', [
        ['Explain what changed in participation and interpret the available evidence cautiously.', /particip|attendance|represent|evidence|survey|sample|feedback|data/i],
        ['Distinguish what helped participants contribute from what still excluded some residents.', /barrier|access|inclus|exclu|language|timing|confidence|childcare/i],
        ['Recommend changes for the next cycle and suggest how their effects could be assessed.', /recommend|next|trial|evaluat|monitor|indicator|track|assess/i]
    ], 'presentDuration'),
    task('c2-work', 'c2-report', 'The long-term effects of a shorter working week', 'An employer has piloted a shorter working week. Write a report for its board considering what the available evidence can and cannot show, whether the arrangement should continue and how it should be monitored.', [
        ['Separate the pilot outcomes from factors that may have influenced the evidence.', /pilot|output|result|sample|season|bias|evidence|productiv|retention/i],
        ['Consider effects on different teams and on customers.', /team|department|customer|client|workload|service|coverage/i],
        ['Recommend a decision and specify a future milestone for reviewing it.', /recommend|continue|extend|review|monitor|by |milestone|measur|indicator/i]
    ], 'futurePerfect'),
    task('c2-museum', 'c2-review', 'An exhibition that leaves gaps', 'A cultural journal is asking for reviews of exhibitions that tell a complex historical story. Write a review evaluating how an exhibition handles missing evidence, competing accounts or contested memories.', [
        ['Introduce the exhibition and describe an important curatorial choice.', /exhibition|gallery|museum|curat|choice|display|object|installation/i],
        ['Evaluate how the exhibition handles competing accounts or gaps in the evidence.', /evidence|account|memory|memories|source|gap|uncertain|perspective/i],
        ['Give a balanced judgement about the experience and the audience it would serve.', /audience|visitor|recommend|overall|suitable|accessible|worth|verdict/i]
    ], 'pastPerfect')
];
