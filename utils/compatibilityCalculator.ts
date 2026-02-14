import { SajuResult } from './sajuCalculator';

export interface DeepAnalysis {
    coreConnection: { title: string; description: string };
    innerHarmony: { title: string; description: string };
    energyBalance: { missing: string[]; description: string };
    practicalAdvice: { type: string; description: string };
}

export interface CompatibilityResult {
    score: number;
    message: string;
    verdict: string;
    details: string[];
    analysis: DeepAnalysis;
}

const ELEMENT_RELATIONSHIPS: Record<string, Record<string, string>> = {
    'Wood': { 'Wood': 'Two trees growing together, competing yet supporting.', 'Fire': 'Wood fuels Fire, creating a passionate, energetic bond.', 'Earth': 'Wood roots in Earth, a stable but sometimes controlling dynamic.', 'Metal': 'Metal chops Wood, a challenging relationship requiring patience.', 'Water': 'Water nourishes Wood, a deeply supportive and growing connection.' },
    'Fire': { 'Wood': 'Wood fuels Fire, creating a passionate, energetic bond.', 'Fire': 'Two flames merging, intense and bright but potentially volatile.', 'Earth': 'Fire creates Earth (ash), a nurturing and giving relationship.', 'Metal': 'Fire melts Metal, a transformative but intense dynamic.', 'Water': 'Water extinguishes Fire, a relationship of opposites needing balance.' },
    'Earth': { 'Wood': 'Wood roots in Earth, a stable but sometimes controlling dynamic.', 'Fire': 'Fire creates Earth (ash), a nurturing and giving relationship.', 'Earth': 'Two mountains standing together, unshakeable and solid.', 'Metal': 'Earth bears Metal, a supportive and resource-rich connection.', 'Water': 'Earth dams Water, a controlling but structuring dynamic.' },
    'Metal': { 'Wood': 'Metal chops Wood, a challenging relationship requiring patience.', 'Fire': 'Fire melts Metal, a transformative but intense dynamic.', 'Earth': 'Earth bears Metal, a supportive and resource-rich connection.', 'Metal': 'Two swords clashing or forging, sharp and precise.', 'Water': 'Metal holds Water, a clean and flowing relationship.' },
    'Water': { 'Wood': 'Water nourishes Wood, a deeply supportive and growing connection.', 'Fire': 'Water extinguishes Fire, a relationship of opposites needing balance.', 'Earth': 'Earth dams Water, a controlling but structuring dynamic.', 'Metal': 'Metal holds Water, a clean and flowing relationship.', 'Water': 'Two rivers merging, deep, fluid, and intuitive.' }
};

const GAN_HARMONY = new Set(['甲己', '己甲', '乙庚', '庚乙', '丙辛', '辛丙', '丁壬', '壬丁', '戊癸', '癸戊']);
const GAN_CONFLICT = new Set(['甲庚', '庚甲', '乙辛', '辛乙', '丙壬', '壬丙', '丁癸', '癸丁']);

const ZHI_HARMONY_6 = new Set(['子丑', '丑子', '寅亥', '亥寅', '卯戌', '戌卯', '辰酉', '酉辰', '巳申', '申巳', '午未', '未午']);
const ZHI_CONFLICT = new Set(['子午', '午子', '丑未', '未丑', '寅申', '申寅', '卯酉', '酉卯', '辰戌', '戌辰', '巳亥', '亥巳']);

// Helper: Analyze Core Connection (Stems)
function analyzeCoreConnection(ganA: string, ganB: string, elementA: string, elementB: string): { title: string, description: string } {
    const pair = ganA + ganB;
    if (GAN_HARMONY.has(pair)) {
        return {
            title: "Celestial Harmony",
            description: "Your spirits are naturally aligned. There is an unspoken understanding and a sense of destiny in your meeting. This is a rare and powerful spiritual connection."
        };
    } else if (GAN_CONFLICT.has(pair)) {
        return {
            title: "Dynamic Tension",
            description: "Your energies challenge each other. This can lead to rapid personal growth and intense passion, but requires patience and conscious effort to avoid unnecessary friction."
        };
    } else {
        // Element based fallback
        return {
            title: `${elementA} & ${elementB} Interaction`,
            description: ELEMENT_RELATIONSHIPS[elementA]?.[elementB] || "A unique and complex energetic interaction."
        };
    }
}

// Helper: Analyze Inner Harmony (Branches)
function analyzeInnerHarmony(zhiA: string, zhiB: string): { title: string, description: string } {
    const pair = zhiA + zhiB;
    if (ZHI_HARMONY_6.has(pair)) {
        return {
            title: "Deep Emotional Resonance",
            description: "Your grounded selves are in perfect sync. You likely share similar values, lifestyles, and domestic preferences. A very stable foundation for long-term partnership."
        };
    } else if (ZHI_CONFLICT.has(pair)) {
        return {
            title: "Opposing Forces",
            description: "Your fundamental approaches to life may differ significantly. One seeks stability, the other change; one seeks depth, the other breadth. This diversity is a strength if respected."
        };
    } else {
        return {
            title: "Independent Foundations",
            description: "You stand together as individuals. While not automatically intertwined, this allows for a healthy respect of boundaries and personal space within the relationship."
        };
    }
}

// Helper: Analyze Energy Balance (Elements)
function analyzeEnergyBalance(countsA: Record<string, number>, countsB: Record<string, number>): { missing: string[], description: string } {
    // Sum counts logic would ideally require passed full pillar data.
    // Simplifying for now using available data or just conceptual description.
    // Assuming for this MVP iteration we focus on the interplay score.

    return {
        missing: [], // Placeholder for future expansion
        description: "Your combined chart creates a unique elemental landscape. Where one lacks Fire, the other may provide warmth. Where one lacks Earth, the other provides stability. You complete each other's energetic gaps."
    };
}

// Helper: Practical Advice
function getPracticalAdvice(score: number, hasConflict: boolean): { type: string, description: string } {
    if (score >= 80) {
        return {
            type: "Soulmate Synergy",
            description: "Your bond is exceptionally strong. Focus on shared goals and creating something lasting together. Your biggest challenge is taking this ease for granted—continue to nurture your connection consciously."
        };
    } else if (score >= 60) {
        return {
            type: "Growth Partners",
            description: "You have a solid foundation with room to grow. This relationship offers a balance of comfort and excitement. Focus on clear communication during times of stress to maintain your harmony."
        };
    } else if (hasConflict) {
        return {
            type: "Transformative Catalysts",
            description: "You are mirrors for each other's shadow selves. This relationship will trigger deep personal work. Approach conflicts with curiosity rather than judgment, and you will both evolve significantly."
        };
    } else {
        return {
            type: "Independent Companions",
            description: "You are two distinct individuals walking a path together. Respect your differences and celebrate your autonomy. Your strength lies in your ability to support each other without needing to merge completely."
        };
    }
}

export function calculateCompatibility(personA: SajuResult, personB: SajuResult): CompatibilityResult {
    let score = 50;
    const details: string[] = [];

    const ganA = personA.korean[0];
    const zhiA = personA.korean[1];
    const ganB = personB.korean[0];
    const zhiB = personB.korean[1];

    // 1. Gan Analysis
    const ganPair = ganA + ganB;
    let heavenlyStatus = 0; // 0: neutral, 1: harmony, -1: conflict
    if (GAN_HARMONY.has(ganPair)) { score += 20; details.push(`Heavenly Harmony (+20)`); heavenlyStatus = 1; }
    else if (GAN_CONFLICT.has(ganPair)) { score -= 10; details.push(`Heavenly Conflict (-10)`); heavenlyStatus = -1; }

    // 2. Zhi Analysis
    const zhiPair = zhiA + zhiB;
    let earthlyStatus = 0;
    if (ZHI_HARMONY_6.has(zhiPair)) { score += 20; details.push(`Earthly Harmony (+20)`); earthlyStatus = 1; }
    else if (ZHI_CONFLICT.has(zhiPair)) { score -= 10; details.push(`Earthly Conflict (-10)`); earthlyStatus = -1; }

    // 3. Element Analysis
    const elementCycle: Record<string, string> = { 'Wood': 'Fire', 'Fire': 'Earth', 'Earth': 'Metal', 'Metal': 'Water', 'Water': 'Wood' };
    if (elementCycle[personA.element] === personB.element) { score += 5; details.push(`Element Support (A->B)`); }
    else if (elementCycle[personB.element] === personA.element) { score += 5; details.push(`Element Support (B->A)`); }

    score = Math.max(0, Math.min(100, score));

    let message = '';
    if (score >= 90) message = 'A Match Made in Heaven';
    else if (score >= 70) message = 'Great Chemistry';
    else if (score >= 50) message = 'Balanced Relationship';
    else if (score >= 30) message = 'Requires Understanding';
    else message = 'Challenging Dynamics';

    const verdict = ELEMENT_RELATIONSHIPS[personA.element]?.[personB.element] || "A unique and mysterious bond.";

    // Generate Deep Analysis
    const analysis: DeepAnalysis = {
        coreConnection: analyzeCoreConnection(ganA, ganB, personA.element, personB.element),
        innerHarmony: analyzeInnerHarmony(zhiA, zhiB),
        energyBalance: analyzeEnergyBalance(personA.elementCounts, personB.elementCounts),
        practicalAdvice: getPracticalAdvice(score, heavenlyStatus === -1 || earthlyStatus === -1)
    };

    return { score, message, verdict, details, analysis };
}
