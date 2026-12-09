const { URL } = require("url");

let myUrl = new URL("https://www.teabreak.com:8080/product/powder/chai/?search=chai&price=250#products");

//!1)protocol
// console.log(myUrl.protocol) //https:

//!2)hostname
// console.log(myUrl.hostname) //www.teabreak.com

//!3)port
// console.log(myUrl.port) //8080

//!4)host
// console.log(myUrl.host) //www.teabreak.com:8080

//!5)pathname
// console.log(myUrl.pathname) ///product/powder/chai/

//!6)search
// console.log(myUrl.search) //Output:?search=chai&price=250

//!7)hash
// console.log(myUrl.hash) //#products

//!8)href
// console.log(myUrl.href) //https://www.teabreak.com:8080/product/powder/chai/?search=chai&price=250#products

//!9)searchParams
// console.log(myUrl.searchParams) //returns an object
//*get()
// console.log(myUrl.searchParams.get("search")) //chai
// console.log(myUrl.searchParams.get("price")) //250
// console.log(myUrl.searchParams.get("company")) //null
//*set()
// myUrl.searchParams.set("place", "dilsukhnagar")
// myUrl.searchParams.set("search", "coffee")
// console.log(myUrl.search)
//*append()
// myUrl.searchParams.append("weight", "250g")
// console.log(myUrl.search)
//*has()
// console.log(myUrl.searchParams.has("price")) //true
// console.log(myUrl.searchParams.has("price",250)) //true
// console.log(myUrl.searchParams.has("price", 450)) //false
//*keys()
// console.log(myUrl.searchParams.keys()) //{ 'search', 'price' }
//*values()
// console.log(myUrl.searchParams.values()) //{ 'chai', '250' }

//!toString() vs toJSON()
// console.log(typeof myUrl)
// console.log(myUrl.toString())
// console.log(typeof myUrl.toString())
// console.log(myUrl.toJSON())
// console.log(typeof myUrl.toJSON())