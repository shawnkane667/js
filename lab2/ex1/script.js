
function findMinMax(numbers) {
    const min = Math.min(...numbers);
    const max = Math.max(...numbers);
    
    console.log("--- 1. Пошук Min/Max ---");
    console.log("Вхідні дані:", numbers);
    console.log("Мінімум:", min);
    console.log("Максимум:", max);
    
    return { min, max };
}

function compareObjects(obj1, obj2) {
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);

    console.log("--- 2. Порівняння об'єктів ---");
    console.log("Об'єкт 1:", obj1);
    console.log("Об'єкт 2:", obj2);

    if (keys1.length !== keys2.length) return false;

    for (let key of keys1) {
        if (obj1[key] !== obj2[key]) {
            return false;
        }
    }
    return true;
}

const myNumbers = [10, 5, 22, -3, 45, 12];
findMinMax(myNumbers);

console.log("\n"); 

const user1 = { id: "1", name: "Олексій", role: "admin" };
const user2 = { id: 1, name: "Олексій", role: "admin" };

const resultComp = compareObjects(user1, user2);
console.log("Чи об'єкти однакові?", resultComp);