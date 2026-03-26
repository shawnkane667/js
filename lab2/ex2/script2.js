function checkRange(val) {
    const min = 10;
    const max = 50;

    const inRange = val >= min && val <= max;

    console.log("--- 1. Перевірка діапазону ---");
    console.log(`Число для перевірки: ${val}`);
    console.log(`Чи знаходиться воно між ${min} та ${max}?`, inRange);
    
    return inRange;
}

function toggleStatus(currentState) {
    const newStatus = !currentState;

    console.log("--- 2. Зміна стану not ---");
    console.log(`Початковий стан: ${currentState}`);
    console.log(`Новий стан після !: ${newStatus}`);
    
    return newStatus;
}

const testNumber = 25; 
checkRange(testNumber);

console.log("\n")

const isHappy = true;
toggleStatus(isHappy);