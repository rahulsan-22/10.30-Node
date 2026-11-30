//!Global Scope
// var a = 10;
// let b = 20;
// const c = 30;
// console.log(globalThis)
// console.log(globalThis.a)
// console.log(globalThis.b)
// console.log(globalThis.c)

//!Export-Import
const { chips1, chips5 } = require("./Chips")
const { biscuits1, biscuits5 } = require("./Biscuits")
const {chocolates1,chocolates4,chocolates5} = require("./Chocolates")
console.log(chips1)
console.log(chips5())
console.log(biscuits1)
console.log(biscuits5())
console.log(chocolates1)
chocolates4()
console.log(chocolates5())

console.log(__filename)
console.log(__dirname)