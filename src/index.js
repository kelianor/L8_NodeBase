import { isEnoughMem, printStudentProperties, printSystemProperties } from "../os/index.js";

console.log("Свойства студента: ");

try {
    printStudentProperties();
} catch (e) {
    console.error("ОШИБКА!", e.message);
}

console.log("\nСвойства системы: ");
printSystemProperties();

console.log("\nСвободная память устройства больше 4ГБ:", isEnoughMem());