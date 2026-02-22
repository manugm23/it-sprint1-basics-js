import * as Mathy from '../common/Mathy'
import * as IndexImport from '../common'
// WRITE YOUR IMPORT STATEMENTS HERE
import { sqrt as mySqrt, square as mySquare } from '../common/Mathy'
import _ from 'lodash'
import lodash from 'lodash'

test('can import Mathy', () => {
  // this one's already done! You're welcome :)
  expect(Mathy.sqrt).toBeDefined()
  expect(Mathy.square).toBeDefined()
  expect(Mathy.diag).toBeDefined()
})

test('06_modules-1: can specify what to import, to only retain pieces of the import', () => {
  // Import `Mathy` again, but pull out only the `sqrt` as mySqrt, and `square` as mySquare
  expect(mySqrt).toBeDefined()
  expect(mySquare).toBeDefined()
  expect(mySqrt).toBe(Mathy.sqrt)
  expect(mySquare).toBe(Mathy.square)
})

test('06_modules-1: can import from my node_modules', () => {
  // import `lodash`
  expect(_).toBeDefined()
})

test('06_modules-2: can import Mathy', () => {
  // Importa el mòdul Mathy i comprova que funciona correctament
  expect(Mathy.sqrt(4)).toBe(2)
})

test('06_modules-3: can specify what to import, to only retain pieces of the import', () => {
  // Importa només les parts necessàries del mòdul Mathy
  expect(mySqrt(4)).toBe(2)
})

test('06_modules-4: can import from my node_modules', () => {
  // Importa un mòdul des de node_modules i comprova que funciona
  expect(lodash.isEmpty([])).toBe(true)
})

//////// EXTRA CREDIT ////////
test.skip('Index import', () => {
  //I have noticed that using index.js is pretty common pattern
  //If someone has been confused about that maybe this helps
  expect(IndexImport.variable1).toBe(/* ENTER YOUR GUESS HERE */)
  expect(IndexImport.variable2).toBe(/* ENTER YOUR GUESS HERE */)
  expect(IndexImport.variable3).toBe(/* ENTER YOUR GUESS HERE */)
  expect(IndexImport.variable4).toBe(/* ENTER YOUR GUESS HERE */)
})
