export const choice = (prompt, options, answer, explanation) => ({ type: 'choice', prompt, options, answer, explanation });
export const gap = (prompt, answer, alternatives, explanation) => ({ type: 'gap', prompt, answer, alternatives, explanation });
export const written = (prompt, answer, ideas, explanation) => ({ type: 'written', prompt, answer, ideas, explanation });

export function normaliseAnswer(text) {
    return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[’']/g, '')
        .replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/^(?:a|an|the) /, '');
}

export function markComprehension(questions, answers) {
    const results = questions.map((question, index) => {
        const response = answers[index]?.trim() ?? '';
        const value = normaliseAnswer(response);
        const max = question.type === 'written' ? 2 : 1;
        let points = 0;
        if (response) {
            if (question.type === 'choice') {
                points = Number(response === String(question.answer));
            } else if (question.type === 'gap') {
                points = Number([question.answer, ...question.alternatives].some(answer => normaliseAnswer(answer) === value));
            } else {
                // Check the main ideas, allowing alternative wording supplied with each question.
                const covered = question.ideas.filter(idea => idea.test(value)).length;
                points = max * covered / question.ideas.length;
            }
        }
        return { question, response, points, max };
    });
    const earned = results.reduce((sum, item) => sum + item.points, 0);
    const total = results.reduce((sum, item) => sum + item.max, 0);
    const score = Math.max(1, Math.round(100 * earned / total) / 10);
    return { results, score };
}
