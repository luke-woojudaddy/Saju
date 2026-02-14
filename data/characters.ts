export interface Character {
    id: string;
    name: string;
    archetype: string;
    keywords: string[];
    description: string;
    elementColor: string;
    positiveTraits: string[];
    negativeTraits: string[];
    relationshipStyle: string;
    wealthLuck: string;
    // New Deep Content Fields
    talents: string;
    love: string;
    health: string;
    lifeTips: string;
}

export const CHARACTERS: Record<string, Character> = {
    '갑자': {
        id: '갑자',
        name: 'The Blue Wolf',
        archetype: 'The Visionary Pioneer',
        keywords: ['Innovative', 'Independent', 'Strategic'],
        description: 'A solitary yet noble leader who charts their own path with wisdom and courage.',
        elementColor: 'bg-blue-600 border-blue-400',
        positiveTraits: [
            "You possess an innate ability to see potential where others see nothing.",
            "Your independent spirit drives you to carve out unique paths in life.",
            "Intellectually curious, you are always learning and teaching others."
        ],
        negativeTraits: [
            "You may struggle with patience when others cannot keep up with your pace.",
            "A tendency to withdraw into solitude when feeling misunderstood.",
            "Sometimes too rigid in your principles, leading to unnecessary conflicts."
        ],
        relationshipStyle: "You value intellectual connection and independence. You need a partner who respects your need for solitude.",
        wealthLuck: "Success comes through innovation. You are likely to build wealth by starting new ventures or leading teams.",
        talents: "Your mind is sharp and forward-thinking. You excel in fields that require strategy and planning, such as Architecture, Urban Planning, Strategy Consulting, or Education. You have the heart of a teacher and the mind of a general.",
        love: "In love, you are noble but can be somewhat distant. You are attracted to intelligence and elegance. Be careful not to seem cold; express your warmth more openly. Your ideal partner is someone who is self-sufficient yet affectionate.",
        health: "Pay attention to your Liver and Gallbladder. Stress tends to manifest as tension in these areas. Avoid excessive alcohol and anger. Incorporate stretching or yoga to release physical tension.",
        lifeTips: "Your journey is one of self-discovery. Do not fear being different. Be cautious of becoming too isolated; remember that a wolf needs a pack, even if small. Watch out for accidents involving speed or heights."
    },
    '을축': {
        id: '을축',
        name: 'The White Ox',
        archetype: 'The Diligent Builder',
        keywords: ['Persistent', 'Reliable', 'Patient'],
        description: 'Steady and strong, achieving great things through unwavering effort like an ox tilling the winter field.',
        elementColor: 'bg-slate-200 text-slate-900 border-slate-400',
        positiveTraits: [
            "Your persistence allows you to overcome obstacles that stop others.",
            "You are deeply reliable; people know they can count on your word.",
            "A hidden creativity allows you to find practical solutions."
        ],
        negativeTraits: [
            "You can be stubborn and resistant to necessary changes.",
            "A tendency to bottle up emotions until they explode.",
            "You may work too hard and neglect your own well-being."
        ],
        relationshipStyle: "Slow to fall in love, but incredibly devoted once committed. You express love through acts of service.",
        wealthLuck: "Wealth accumulates slowly but surely. Real estate, savings, and long-term investments are your path to prosperity.",
        talents: "You are a master of endurance and detail. Careers in Banking, Real Estate, Agriculture, or Skilled Craftsmanship suit you well. You can turn barren land into a fertile harvest through sheer effort.",
        love: "You are consistent and loyal. However, you might struggle to express romantic feelings verbally. Avoid being too possessive or jealous. Your partner appreciates your stability but needs you to be more emotionally open.",
        health: "Your Stomach and Spleen are vulnerable. Digestive issues may arise from worry or overeating. prioritized warm, cooked meals and avoid irregular eating habits. Watch out for joint pain in cold weather.",
        lifeTips: "Patience is your greatest weapon, but do not let it become stagnation. Learn to let go of grudges. Be careful of injuries related to heavy lifting or strain. Your success is a marathon, not a sprint."
    },
    '병인': {
        id: '병인',
        name: 'The Red Tiger',
        archetype: 'The Passionate Leader',
        keywords: ['Charismatic', 'Energetic', 'Bold'],
        description: 'A vibrant sun rising over the forest, radiating warmth and enthusiasm to everyone around.',
        elementColor: 'bg-red-600 border-red-400',
        positiveTraits: [
            "Your optimism is contagious, lifting the spirits of everyone around you.",
            "You are action-oriented and never afraid to take the first step.",
            "A natural leader who leads with heart and passion."
        ],
        negativeTraits: [
            "Your impulsiveness can lead to hasty decisions you regret later.",
            "You may struggle with routine and crave constant excitement.",
            "A temper that flares up quickly, though it usually fades fast."
        ],
        relationshipStyle: "Passionate and expressive. You love grand gestures. You need a partner who can handle your intensity.",
        wealthLuck: "Money flows easily to you through public visibility or leadership, but be mindful of impulsive spending.",
        talents: "Your energy is limitless. You thrive in Politics, Media, Entertainment, or Sales. Any role where you can speak, lead, and inspire others is perfect for you. You are a natural-born celebrity.",
        love: "You fall in love quickly and deeply. You are charming and popular but can be fickle. Cultivate patience in relationships. Avoid letting your temper damage your bond. Your partner loves your warmth but needs reassurance of your commitment.",
        health: "Monitor your Heart and Small Intestine. High blood pressure or anxiety can be issues. You need vigorous exercise to burn off excess energy but remember to rest. Protect your eyes from strain.",
        lifeTips: "Shine bright but do not burn out. Learn the art of pausing before acting. Be cautious of fire-related accidents or rushing in traffic. Your smile is your greatest asset; use it to heal, not just to charm."
    },
    '정묘': {
        id: '정묘',
        name: 'The Red Rabbit',
        archetype: 'The Intuitive Artist',
        keywords: ['Sensitive', 'Creative', 'Warm'],
        description: 'A candlelight flickering in the garden, possessing a delicate touch and a fiery heart for artistic expression.',
        elementColor: 'bg-rose-500 border-rose-300',
        positiveTraits: [
            "You have a keen aesthetic sense and a talent for creating beauty.",
            "Your detailed-oriented nature makes you excellent at refining ideas.",
            "You are nurturing and deeply caring toward those close to you."
        ],
        negativeTraits: [
            "You can be overly sensitive to criticism and take things personally.",
            "A tendency to be moody or fluctuate in energy levels.",
            "You may avoid direct confrontation, leading to unresolved issues."
        ],
        relationshipStyle: "You seek a deep, emotional bond. Small, thoughtful gestures mean more to you than grand displays.",
        wealthLuck: "Success often comes through specialized skills, arts, or consultancy. You thrive in niche markets.",
        talents: "You are an artist at heart. Design, Fashion, Writing, or Counseling are excellent paths. You have a unique ability to understand human emotions and express them beautifully. You are a healer of souls.",
        love: "You are romantic and delicate. You need a partner who is gentle and understanding. You can be prone to suspicion or insecurity; trust is your lesson. Avoid relationships that are too turbulent or aggressive.",
        health: "Your Heart and Vision needs care. You are prone to stress-related ailments and eye fatigue. Meditation and calming teas are essential for you. Avoid late nights that drain your 'Fire' energy.",
        lifeTips: "Trust your intuition, for it is rarely wrong. Do not let the harshness of the world extinguish your inner light. Be careful with sharp objects or minor cuts. Surround yourself with beauty to recharge."
    },
    '무진': {
        id: '무진',
        name: 'The Golden Dragon',
        archetype: 'The Majestic Ruler',
        keywords: ['Ambitious', 'Powerful', 'Confident'],
        description: 'A massive mountain towering over the land, born with a grand destiny to command respect and achieve greatness.',
        elementColor: 'bg-yellow-500 text-yellow-900 border-yellow-300',
        positiveTraits: [
            "You possess an aura of authority that naturally commands respect.",
            "Your vision is vast; you dream big and have the drive to achieve it.",
            "You are trustworthy and keep secrets well, making you a great confidant."
        ],
        negativeTraits: [
            "You can be overly dominant or stubborn in your views.",
            "A tendency to be secretive or hard to read for others.",
            "You may struggle to admit when you are wrong or need help."
        ],
        relationshipStyle: "You are protective and generous. You look for a partner who respects you and whom you can support.",
        wealthLuck: "Great potential for massive wealth. You are suited for business, politics, or high-level management.",
        talents: "You are built for scale. CEO, Politician, Developer, or Religious Leader. You have the capacity to manage large organizations and handle heavy responsibilities. You are a pillar of your community.",
        love: "You love with a sense of duty and protection. However, you can be overwhelming. Learn to listen to your partner as an equal. Avoid being too controlling. Your loyalty is unmatched, and you provide immense stability.",
        health: "Watch your Stomach and Skin. Digestive issues or skin troubles may arise from internal heat or stress. Stay hydrated and eat fresh foods. Avoid gambling or high-risk behaviors that spike your adrenaline.",
        lifeTips: "Humility will be your greatest teacher. Your power is immense; use it to uplift others, not just to rule. Be careful of landslides or accidents in high places. Build a legacy that outlasts you."
    },
    '경신': {
        id: '경신',
        name: 'The White Tiger',
        archetype: 'The Justice Seeker',
        keywords: ['Decisive', 'Principled', 'Strong'],
        description: 'A sharp sword and a powerful beast, a guardian who upholds justice and cuts through confusion.',
        elementColor: 'bg-stone-300 text-stone-900 border-stone-400',
        positiveTraits: [
            "You have a strong sense of justice and fairness.",
            "Decisive and action-oriented; you get things done.",
            "Loyal to your principles and those you consider your own."
        ],
        negativeTraits: [
            "Can be overly blunt or harsh with words.",
            "May struggle to compromise or see grey areas.",
            "A tendency towards rigidity or inflexibility."
        ],
        relationshipStyle: "Direct and honest. You value loyalty above all else. You may not be the most romantic, but you are dependable.",
        wealthLuck: "Success comes through competitive fields, law, military, or management. You thrive where structure is rewarded.",
        talents: "You are a problem solver. Law, Military, Engineering, or Surgery. You have the precision and strength to handle difficult tasks that others shy away from. You are the one people call in a crisis.",
        love: "You are intense and possessive. You love fiercely but can be demanding. Learn to soften your words. Avoid conflicts with your partner over minor issues. Your partner needs a thick skin but will appreciate your unwavering protection.",
        health: "Your Lungs and Large Intestine are sensitive. Respiratory issues or allergies can be common. Fresh air and aerobic exercise are vital. Avoid smoking or polluted environments. Watch out for bone or metal-related injuries.",
        lifeTips: "Strength without compassion is brutality. Learn to temper your steel with warmth. Be careful of car accidents or sharp tools. Your mission is to protect the weak, not to judge them."
    },
    '임자': {
        id: '임자',
        name: 'The Black Turtle',
        archetype: 'The Deep Sage',
        keywords: ['Wise', 'Fluid', 'Mysterious'],
        description: 'The vast, deep ocean at midnight, possessing infinite wisdom and adaptability.',
        elementColor: 'bg-cyan-900 text-cyan-100 border-cyan-700',
        positiveTraits: [
            "Deeply intuitive and able to understand complex situations.",
            "Adaptable and flowing; you can survive in any environment.",
            "You possess a quiet wisdom that others seek out."
        ],
        negativeTraits: [
            "Can be secretive or manipulative if not careful.",
            "May overthink or become paralyzed by too many options.",
            "A tendency to drift or lack focus on a single goal."
        ],
        relationshipStyle: "Deep and merging. You seek a soul connection. You value privacy and intimacy.",
        wealthLuck: "Wealth comes through knowledge, strategy, and adaptability. You are good at navigating changing markets.",
        talents: "You are a strategist and a thinker. Research, Philosophy, Trade, or Logistics. You understand the flow of things, whether it be water, money, or information. You operate best behind the scenes.",
        love: "You are extremely charming and have a strong sexual appeal. However, you can be elusive. Do not hide your true self from your partner. Avoid secret affairs or complicated love triangles. Your depth is mesmerizing to others.",
        health: "Your Kidneys and Bladder are your weak points. Coldness is your enemy; keep your body warm. Reproductive health should also be monitored. Drink plenty of warm water and avoid excessive salt.",
        lifeTips: "Clarity is your goal. Do not let your emotions murky your waters. Be careful of water-related accidents or getting lost in your own thoughts. Use your wisdom to guide others to the shore."
    }
};

export function getCharacter(pillarLike: string): Character | undefined {
    return CHARACTERS[pillarLike];
}

export function getCharacterByElement(element: string): Character {
    switch (element) {
        case 'Wood': return CHARACTERS['갑자']; // Gap-Ja
        case 'Fire': return CHARACTERS['병인']; // Byeong-In
        case 'Earth': return CHARACTERS['무진']; // Mu-Jin
        case 'Metal': return CHARACTERS['경신']; // Gyeong-Sin (New)
        case 'Water': return CHARACTERS['임자']; // Im-Ja (New)
        default: return CHARACTERS['갑자'];
    }
}
