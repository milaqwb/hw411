const startBtn = document.getElementById('startBtn')
const display = document.querySelector('#timer')

startBtn.addEventListener('click',  ()=> {
    let firstTime = 60

const timer = setInterval(() => {
    firstTime--
    
    display.textContent = `left time ${firstTime}`

        console.log(`left time: ${firstTime}`)

        if (firstTime === 30) {
            alert('you have less than 30min')
        }
        if (firstTime <= 0) {
            clearInterval(timer)
            alert('you have no time bro')
        }
    }, 60000)
})

// task 2

const btn = document.querySelector('#btn')
const secDisplay = document.querySelector('#secondTimer')

btn.addEventListener('click', () => {
    let secTime = 30000

    btn.disabled = true

    const secTimer = setInterval(() => {
        secTime--

        let seconds = (secTime / 1000).toFixed(3);

        secDisplay.textContent = `left time ${seconds} brooo`
        
        if (secTime === 10000) {
             secDisplay.style.color = "red";
             secDisplay.style.transform = "scale(1.3)";
             secDisplay.style.transition = "0.3s";
        }
        if (secTime <= 0) {
            clearInterval(secTimer)
            secDisplay.textContent = 'no time bro'
            btn.disabled = false
        }
    })
},1)