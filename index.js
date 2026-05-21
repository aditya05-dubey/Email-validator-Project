console.log("This is my script")

submitBtn.addEventListener("click", async (e) => {
    e.preventDefault()

    console.log("Clicked!")

    resultCont.innerHTML = `<img width="123" src="img/loading.svg" alt="">`

    let key = "ema_live_QW0jvR0zGeUwTA3YpIBOsz1nm8kR1fV1XnwvDVzW"

    let email = document.getElementById("username").value

    // FIXED URL
    let url = `https://api.emailvalidation.io/v1/info?apikey=${key}&email=${email}`

    let res = await fetch(url)

    let result = await res.json()

    console.log(result)

    let str = ""

    for (let key of Object.keys(result)) {

        if (result[key] !== "" && result[key] !== null) {

            str += `<div>${key}: ${result[key]}</div>`

        }
    }

    resultCont.innerHTML = str
})