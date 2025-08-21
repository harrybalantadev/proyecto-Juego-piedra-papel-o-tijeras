const result = document.querySelector('.result')
 const humanScore  = document.querySelector('#human-score')
 const machineScore = document.querySelector('#machine-score')

let humanScoreNumber = 0
let machineScoreNumber = 0

const playHuman = (humanChoice) => {
    playThegame(humanChoice, playMachine())
}
const resetButton = document.getElementById("reset")

resetButton.addEventListener("click", () => {
    humanScoreNumber = 0
    machineScoreNumber = 0
    humanScore.innerHTML = humanScoreNumber
    machineScore.innerHTML = machineScoreNumber
    result.innerHTML = "Resultado reiniciado"
})

const playMachine = () => {
    const choice = ['rock', 'paper', 'scissors']
    const randomNumber = Math.floor(Math.random() * 3)

    return choice[randomNumber]
}

const playThegame = (human, machine) => {
    console.log('Humano: ' + human + " maquina :" + machine)

    if (human === machine) {
        result.innerHTML = "Empate"
    } else if (
        (human === 'paper' && machine === 'rock') ||
        (human === 'rock' && machine === 'scissors') ||
        (human === 'scissors' && machine === 'paper')
    ) {

humanScoreNumber++
humanScore.innerHTML = humanScoreNumber


        result.innerHTML = "Ganaste"
    } else {
        machineScoreNumber++
        machineScore.innerHTML = machineScoreNumber
        result.innerHTML = "Gano la maquina"
    }

}
