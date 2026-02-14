import { Solar } from 'lunar-javascript';

export interface Pillar {
    gan: { korean: string; english: string; element: string };
    zhi: { korean: string; english: string; animal: string; element: string };
}

export interface SajuResult {
    korean: string;
    english: string;
    element: string;
    animal: string;
    elementCounts: {
        Wood: number;
        Fire: number;
        Earth: number;
        Metal: number;
        Water: number;
    };
    pillars: {
        year: Pillar;
        month: Pillar;
        day: Pillar;
        hour: Pillar;
    };
}

const STEMS: Record<string, { korean: string; english: string; element: string }> = {
    '甲': { korean: '갑', english: 'Gap', element: 'Wood' },
    '乙': { korean: '을', english: 'Eul', element: 'Wood' },
    '丙': { korean: '병', english: 'Byeong', element: 'Fire' },
    '丁': { korean: '정', english: 'Jeong', element: 'Fire' },
    '戊': { korean: '무', english: 'Mu', element: 'Earth' },
    '己': { korean: '기', english: 'Gi', element: 'Earth' },
    '庚': { korean: '경', english: 'Gyeong', element: 'Metal' },
    '辛': { korean: '신', english: 'Sin', element: 'Metal' },
    '壬': { korean: '임', english: 'Im', element: 'Water' },
    '癸': { korean: '계', english: 'Gye', element: 'Water' },
};

const BRANCHES: Record<string, { korean: string; english: string; animal: string; element: string }> = {
    '子': { korean: '자', english: 'Ja', animal: 'Rat', element: 'Water' },
    '丑': { korean: '축', english: 'Chuk', animal: 'Ox', element: 'Earth' },
    '寅': { korean: '인', english: 'In', animal: 'Tiger', element: 'Wood' },
    '卯': { korean: '묘', english: 'Myo', animal: 'Rabbit', element: 'Wood' },
    '辰': { korean: '진', english: 'Jin', animal: 'Dragon', element: 'Earth' },
    '巳': { korean: '사', english: 'Sa', animal: 'Snake', element: 'Fire' },
    '午': { korean: '오', english: 'O', animal: 'Horse', element: 'Fire' },
    '未': { korean: '미', english: 'Mi', animal: 'Sheep', element: 'Earth' },
    '申': { korean: '신', english: 'Sin', animal: 'Monkey', element: 'Metal' },
    '酉': { korean: '유', english: 'Yu', animal: 'Rooster', element: 'Metal' },
    '戌': { korean: '술', english: 'Sul', animal: 'Dog', element: 'Earth' },
    '亥': { korean: '해', english: 'Hae', animal: 'Pig', element: 'Water' },
};

function getStemInfo(char: string) {
    return STEMS[char] || { korean: char, english: char, element: 'Unknown' };
}

function getBranchInfo(char: string) {
    return BRANCHES[char] || { korean: char, english: char, animal: 'Unknown', element: 'Unknown' };
}

export function calculateDayPillar(year: number, month: number, day: number, hour: number, minute: number = 0): SajuResult | null {
    try {
        const solar = Solar.fromYmdHms(year, month, day, hour, minute, 0);
        const lunar = solar.getLunar();

        // Four Pillars Characters (Gan + Zhi)
        const yearGan = lunar.getYearGan();
        const yearZhi = lunar.getYearZhi();
        const monthGan = lunar.getMonthGan();
        const monthZhi = lunar.getMonthZhi();
        const dayGan = lunar.getDayGan();
        const dayZhi = lunar.getDayZhi();
        const timeGan = lunar.getTimeGan();
        const timeZhi = lunar.getTimeZhi();

        // Main Day Pillar Info
        const stemInfo = STEMS[dayGan];
        const branchInfo = BRANCHES[dayZhi];

        if (!stemInfo || !branchInfo) {
            console.error('Invalid Gan/Zhi returned:', dayGan, dayZhi);
            return null;
        }

        // Calculate Element Counts (Four Pillars = 8 characters)
        const counts = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };

        const pillarsRaw = [
            yearGan, yearZhi,
            monthGan, monthZhi,
            dayGan, dayZhi,
            timeGan, timeZhi
        ];

        pillarsRaw.forEach(char => {
            // Check Stem
            if (STEMS[char]) {
                counts[STEMS[char].element as keyof typeof counts]++;
            }
            // Check Branch
            else if (BRANCHES[char]) {
                counts[BRANCHES[char].element as keyof typeof counts]++;
            }
        });

        return {
            korean: `${stemInfo.korean}${branchInfo.korean}`,
            english: `${stemInfo.english}-${branchInfo.english}`,
            element: stemInfo.element,
            animal: branchInfo.animal,
            elementCounts: counts,
            pillars: {
                year: { gan: getStemInfo(yearGan), zhi: getBranchInfo(yearZhi) },
                month: { gan: getStemInfo(monthGan), zhi: getBranchInfo(monthZhi) },
                day: { gan: getStemInfo(dayGan), zhi: getBranchInfo(dayZhi) },
                hour: { gan: getStemInfo(timeGan), zhi: getBranchInfo(timeZhi) }
            }
        };
    } catch (e) {
        console.error('Error calculating Saju:', e);
        return null;
    }
}
