const plateInput = document.getElementById("plate")
const result = document.getElementById("result")
const todayText = document.getElementById("today")

// show today's date
const today = new Date()

todayText.innerText =
"Today: " +
today.toLocaleDateString(undefined,{
weekday:"long",
day:"numeric",
month:"long"
})

// detect last digit in plate
function getLastDigit(text){

let numbers = text.match(/\d/g)

if(!numbers) return null

return parseInt(numbers[numbers.length-1])

}

// find next eligible date based on odd/even
function nextEligibleDate(startDate, plateOdd){

let date = new Date(startDate)

while((date.getDate()%2)!==plateOdd){

date.setDate(date.getDate()+1)

}

return date

}

// main logic
function checkFuelDay(){

let plate = plateInput.value.trim()

if(plate===""){
result.innerHTML=""
return
}

let lastDigit = getLastDigit(plate)

if(lastDigit===null){

result.innerHTML =
'<span class="fail">Plate must contain a number</span>'

return
}

let plateOdd = lastDigit % 2

let refueled =
document.querySelector('input[name="refueled"]:checked').value

let todayDay = today.getDate()
let todayOdd = todayDay % 2

// start search from today
let searchDate = new Date(today)

// if already refueled -> start from next week
if(refueled==="yes"){

searchDate.setDate(searchDate.getDate()+7)

}

// find next eligible date
let nextDate = nextEligibleDate(searchDate,plateOdd)

let formatted =
nextDate.toLocaleDateString(undefined,{
weekday:"long",
day:"numeric",
month:"long"
})

// show result

if(refueled==="yes"){

result.innerHTML =
'<span class="fail">❌ Weekly limit reached</span><br>Next refuel day: '+formatted

}

else if(todayOdd===plateOdd){

result.innerHTML =
'<span class="success">✅ You can refuel today</span>'

}

else{

result.innerHTML =
'<span class="fail">❌ Not eligible today</span><br>Next refuel day: '+formatted

}

}

// run when inputs change
plateInput.addEventListener("input",checkFuelDay)

document.querySelectorAll('input[name="refueled"]').forEach(r=>{
r.addEventListener("change",checkFuelDay)
})

document.getElementById("vehicle")
.addEventListener("change",checkFuelDay)