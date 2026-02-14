const { Solar } = require('lunar-javascript');

// Map Korean targets to Chinese for search
const targets = {
    '甲子': '갑자',
    '乙丑': '을축',
    '丙寅': '병인',
    '丁卯': '정묘',
    '戊辰': '무진'
};
const found = {};

// Search in 2024
let date = new Date(2024, 0, 1);
// Check 60 days to ensure we cover a cycle, or a year
const end = new Date(2025, 0, 1);

while (date <= end && Object.keys(found).length < 5) {
    const solar = Solar.fromYmd(date.getFullYear(), date.getMonth() + 1, date.getDate());
    const lunar = solar.getLunar();
    const pillar = lunar.getDayGan() + lunar.getDayZhi(); // Returns Chinese e.g. 甲子

    if (targets[pillar] && !found[targets[pillar]]) {
        found[targets[pillar]] = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    }

    date.setDate(date.getDate() + 1);
}

console.log(JSON.stringify(found, null, 2));
