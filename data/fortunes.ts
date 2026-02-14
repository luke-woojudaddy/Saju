export type FortuneCategory = 'Wealth' | 'Love' | 'Career';

export const FORTUNES: Record<FortuneCategory, string[]> = {
    Wealth: [
        "A golden opportunity is on the horizon. Be ready to seize it.",
        "Your financial intuition is sharp today. Trust your gut.",
        "Unexpected gains may come from a forgotten investment.",
        "A conservative approach will yield steady growth today.",
        "Fortune favors the bold. Take a calculated risk.",
        "Your hard work is about to pay off in a tangible way.",
        "Be mindful of small expenses; they add up quickly.",
        "A partnership could lead to significant prosperity.",
        "Today is a good day to plan for long-term financial security.",
        "Review your budget; hidden savings are waiting to be found."
    ],
    Love: [
        "Romance is in the air. Open your heart to new possibilities.",
        "A meaningful conversation will deepen a special bond.",
        "Someone from your past may spark a new connection.",
        "Your charm is irresistible today. Use it wisely.",
        "Patience is key in matters of the heart right now.",
        "A surprise gesture of affection will brighten your day.",
        "Listen more than you speak to truly understand your partner.",
        "New friendships could blossom into something more.",
        "Trust works both ways. Be transparent with your feelings.",
        "Self-love is the foundation of all other relationships."
    ],
    Career: [
        "Your leadership skills will be recognized by those in charge.",
        "A challenge today is actually a stepping stone to success.",
        "Networking will open doors you didn't know existed.",
        "Focus on finishing what you've started before taking on more.",
        "Your creativity is flowing. Apply it to complex problems.",
        "A calm demeanor will help you navigate workplace stress.",
        "Stay organized; clarity will lead to efficiency.",
        "A mentor figure will offer valuable advice. Listen closely.",
        "Your dedication is inspiring your colleagues.",
        "Now is the perfect time to learn a new skill."
    ]
};
