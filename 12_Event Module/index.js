//!Event Module
// Events are generally known as actions or occurences.
// It is a built-in module used to create,listen and handle events.

//!Importing Event Module
import EventEmitter from "events"

//!Creating Instance of EventEmitter (class)
const customEvent = new EventEmitter()

//!To implement events
//1)Create or Register an event
//2)Provide Listener
//3)Emit the event

//*Example 1:
// customEvent.on("love", () => {
//   console.log("Love Started")
// })
// customEvent.emit("love")

//*Example 2:
// customEvent.on("propose", (hero,response) => {
//   console.log(`${hero} bent on his knee and proposed the girl later she ${response}`)
// })
// customEvent.emit("propose","Manoj","hugs him back")
// customEvent.emit("propose","Prasad","replied that she is already in love with manoj")

//*Example 3:
// customEvent.on("breakup", () => {
//   console.log("Breakup happened")
// })
// customEvent.on("breakup", () => {
//   console.log("Started to go gym in the morning")
// })
// customEvent.on("breakup", () => {
//   console.log("Started to drink at night")
// })
// customEvent.emit("breakup")

//*Example 4:
// let count = 0;
// customEvent.on("like", () => {
//   count++;
//   console.log(`Likes : ${count}`)
// })
// customEvent.once("like", () => {
//   console.log("Heart changes to red")
// })
// customEvent.once("like", () => {
//   console.log("Notification sent to owner")
// })
// console.log(customEvent.listenerCount("like"))
// console.log(customEvent.listeners("like"))
// customEvent.emit("like")
// customEvent.emit("like")


//*Example 5:
// //Listeners
// let title = () => console.log("New Year Resolutions")
// let firstResolution = () => console.log("1.Start Waking Up Early")
// let secondResolution = () => console.log("2.Going to Gym")
// let thirdResolution = () => console.log("3.Study well and get a job")

// //Registers
// customEvent.on("newYear", title)
// customEvent.on("newYear", firstResolution)
// customEvent.on("newYear", secondResolution)
// customEvent.on("newYear", thirdResolution)

// //Emit
// customEvent.emit("newYear")
// // customEvent.removeAllListeners("newYear")
// customEvent.off("newYear", firstResolution)
// customEvent.emit("newYear")

//!Error
customEvent.on("error", (error) => {
  console.log(error)
})

customEvent.emit("error")