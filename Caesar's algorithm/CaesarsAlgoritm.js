function caesarCipher(text, shift) {
    const alphabetSize = 26;
    const lowerStart = 'a'.charCodeAt(0);
    const upperStart = 'A'.charCodeAt(0);

    return text.split('').map(char => {
        if (/[a-z]/i.test(char)) {
            const isUpper = char === char.toUpperCase();
            const start = isUpper ? upperStart : lowerStart;
            
            let pos = char.charCodeAt(0) - start;
            let newPos = (pos + (shift % alphabetSize) + alphabetSize) % alphabetSize;
            
            return String.fromCharCode(start + newPos);
        }
        return char;
    }).join('');
}

console.log(caesarCipher('abc', 3));
console.log(caesarCipher('def', -3));
console.log(caesarCipher('hello', 3));
console.log(caesarCipher('khoor', -3));
