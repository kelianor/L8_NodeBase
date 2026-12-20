import os from 'node:os';
import 'dotenv/config'

const MIN_REQUIRED_MEMORY_BYTES = 4 * 1024 ** 3;
const ADMIN_ROLE = "admin";

function isAdmin()
{
    return process.env.MODE === ADMIN_ROLE;
}

export function printSystemProperties() {
    console.log(`Платформа: ${os.platform()}`);
    console.log(`Свободная память: ${os.freemem()}`);
    console.log(`Главная директория: ${os.homedir()}`);
    console.log(`Имя: ${os.hostname()}`);
    console.log("Интерфейс сети:", os.networkInterfaces());
}

export function isEnoughMem() {
    return os.freemem() > MIN_REQUIRED_MEMORY_BYTES;
}

export function printStudentProperties() {
    if (!isAdmin()) {
        throw new Error("Недостаточно прав пользователя! Требуются права доступа admin или выше!");
    }

    console.log(`Имя:  ${process.env.FIRST_NAME}`);
    console.log(`Фамилия:  ${process.env.LAST_NAME}`);
    console.log(`Номер группы:  ${process.env.GROUP_NUMBER}`);
    console.log(`Номер по списку: ${process.env.GROUP_LIST_NUMBER}`);
}