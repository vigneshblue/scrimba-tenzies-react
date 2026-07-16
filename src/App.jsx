import React from 'react'
import Die from "./components/Die"
import { nanoid } from "nanoid"
import Confetti from 'react-confetti'

export default function App() {
  const [dice, setDice] = React.useState(()=>generateAllNewDice())
  const buttonRef = React.useRef(null)

  const gameWon = (dice.every(obj => obj.isHeld) && dice.every(obj => obj.value === dice[0].value))

  React.useEffect(() => {
    if (gameWon)  { 
      buttonRef.current.focus()
    }
  }, [gameWon])

  function generateAllNewDice() {
    return new Array(10)
            .fill(0)
            .map(() => ({ value:Math.ceil(Math.random() * 6), isHeld:false, id: nanoid() }))
  }

  function rollDice() {
    if (!gameWon) {
      setDice(oldDice => oldDice.map(die =>
        die.isHeld ?
          die :
          { ...die, value: Math.ceil(Math.random() * 6) }
      ))
  } else {
      setDice(generateAllNewDice())
  }
  }
  
  function hold(id) {
    setDice(prevDice => prevDice.map(obj => obj.id === id ? {...obj, isHeld: !obj.isHeld} : obj))
  }

  const diceElements = dice.map(obj => <Die key={obj.id} {...obj} hold={()=>hold(obj.id)} />)
  return (
    <main>
      {gameWon && <Confetti />}
      <h1 className="title">Tenzies</h1>
      <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <div className="dice-container">
        {diceElements}
      </div>
      <button ref={buttonRef} className="roll-dice" onClick={rollDice}>{gameWon ? 'New Game' : 'Roll'}</button>
    </main>
  )
}