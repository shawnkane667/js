function transferGradeToTextShort(grade) {
    if (grade >= 90 && grade <= 100) {
        return "Відмінно";
    } else if (grade >= 75 && grade < 90) {
        return "Добре";
    } else if (grade >= 60 && grade < 75) {
        return "Задовільно";
    } else if (grade >= 0 && grade < 60) {
        return "Незадовільно";
    } else {
        return "Невірна оцінка";
    }
}

function transferSeasonToText(month) {
    return (month >= 1 && month <= 2 || month === 12) ? "Зима" :
           (month >= 3 && month <= 5)                 ? "Весна" :
           (month >= 6 && month <= 8)                 ? "Літо" :
           (month >= 9 && month <= 11)                ? "Осінь" : 
           "Невірний місяць";
}

console.log("--- ТЕСТУВАННЯ ОЦІНОК ---");
const gradesToTest = [95, 82, 65, 40, 105]; 

gradesToTest.forEach(g => {
    const result = transferGradeToTextShort(g);
    console.log(`Бал: ${g} => Результат: ${result}`);
});

console.log("\n--- ТЕСТУВАННЯ СЕЗОНІВ ---");
const monthsToTest = [1, 4, 7, 10, 13];

monthsToTest.forEach(m => {
    const result = transferSeasonToText(m);
    console.log(`Місяць ${m} => Сезон: ${result}`);
});