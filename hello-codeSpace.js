const readLine = require('readline').createInterface({input: process.stdin, output: process.stdout});
readLine.question('ingrese el numero :', (input)=>{const numero = Number(input);
console.log('El doble de ${numero} es ${numero * 2}');
readLine.close()});