test('25_es2023-1: Array findLast and findLastIndex', () => {
  //Utilitza els mètodes findLast i findLastIndex per trobar l'últim número parell i el seu índex.
  const array = [1, 2, 3, 4, 5]

  const lastEven = array.findLast(n => n % 2 === 0) // Resol aquí...
  const lastEvenIndex = array.findLastIndex(n => n % 2 === 0) // Resol aquí...

  expect(lastEven).toBe(4)
  expect(lastEvenIndex).toBe(3)
})

test('25_es2023-2: Hashbangs in JavaScript files', () => {
  //Escriu un script amb un hashbang i comprova que no causa errors.
  const script = `#!/usr/bin/env node const x = 1` // Resol aquí...

  expect(() => eval(script)).not.toThrow()
})

test('25_es2023-3: Symbol.prototype.description', () => {
  //Crea un símbol amb una descripció i comprova que la descripció és correcta.
  const symbol = Symbol('description') // Resol aquí...

  expect(symbol.description).toBe('description')
})