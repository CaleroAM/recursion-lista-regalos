// Buscar un regalo en la lista usando recursión

const gifts = ['Muñeca', 'Carro de juguete', 'Rompecabezas', 'Lego', 'Pelota'];

function findGift(gifts, giftName, index = 0) {
  // Caso base 1: llegamos al final y no lo encontramos
  if (index === gifts.length) {
    return `${giftName} no está en la lista.`;
  }

  // Caso base 2: lo encontramos
  if (gifts[index] === giftName) {
    return `${giftName} está en la posición ${index}.`;
  }

  // Llamada recursiva: buscamos en la siguiente posición
  return findGift(gifts, giftName, index + 1);
}

let giftToFind = 'Lego';
console.log(findGift(gifts, giftToFind)); // "Lego está en la posición 3."

giftToFind = 'Camión';
console.log(findGift(gifts, giftToFind)); // "Camión no está en la lista."

console.log(findGift(gifts, 'Muñeca')); // primera posición
console.log(findGift(gifts, 'Pelota')); // última posición
console.log(findGift([], 'Lego'));      // lista vacía
