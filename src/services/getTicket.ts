export default function getTicket(): [number, number, number] {
    const array = new Uint32Array(3);
    const values = globalThis.crypto.getRandomValues(array);
    const valuesAsString = Array.from(values).map(unit => String(unit)).join("");
    
    const uniqueDigits: string[] = [];
    for (const char of valuesAsString) {
        if (!uniqueDigits.includes(char)) {
            uniqueDigits.push(char);
        }
        if (uniqueDigits.length === 3) {
            break;
        }
    }

    const tuple = uniqueDigits.map(unit => Number(unit)) as [number, number, number];
    return tuple;
}
