function encontrarConjunto(M: number[], N: number): number[] | string {
  // Validar que el conjunto no esté vacío
  if (M.length === 0) {
    return 'Error: El conjunto M está vacío';
  }

  // Validar que hay al menos 2 números
  if (M.length < 2) {
    return 'Error: El conjunto debe tener al menos 2 números';
  }

  // Usar un Set para evitar números duplicados
  const vistos = new Set<number>();

  // Recorrer cada número en el arreglo
  for (const num of M) {
    const complement = N - num;

    // Si el complemento ya ha sido visto, encontramos el par
    if (vistos.has(complement)) {
      return [complement, num];
    }

    // Agregar el número actual al conjunto visto
    vistos.add(num);
  }

  // Si no se encontró ningún par
  return `Error: No se encontraron dos números en M que sumen ${N}`;
}

// Ejemplos
console.log(encontrarConjunto([2, 5, 8, 14, 0], 10)); // [2, 8]
console.log(encontrarConjunto([1, 3, 7, 9], 10)); // [3, 7]
console.log(encontrarConjunto([2, 4, 6, 8], 15)); // Error: No se encontraron dos números en M que sumen
console.log(encontrarConjunto([], 10)); // Error: El conjunto M está vacío
console.log(encontrarConjunto([5], 10)); // Error: El conjunto debe tener al menos 2 números
console.log(encontrarConjunto([-3, 5, 8, 13], 10)); // [-3, 13]

// Usar 'npx tsx game-01.ts' en la terminal para correr el código 
