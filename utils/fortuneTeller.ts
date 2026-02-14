import { FORTUNES, FortuneCategory } from '@/data/fortunes';

export function getDailyFortune(birthDate: string, category: FortuneCategory): string {
    // birthDate format: YYYY-MM-DD
    // today format: YYYYMMDD (server time or client time)

    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const dateString = `${year}${month}${day}`;

    const birthSum = getDigitSum(birthDate.replace(/-/g, ''));
    const todaySum = getDigitSum(dateString);

    const totalSum = birthSum + todaySum;
    const sentences = FORTUNES[category];

    const index = totalSum % sentences.length;
    return sentences[index];
}

function getDigitSum(str: string): number {
    return str.split('').reduce((sum, char) => {
        const num = parseInt(char, 10);
        return isNaN(num) ? sum : sum + num;
    }, 0);
}
