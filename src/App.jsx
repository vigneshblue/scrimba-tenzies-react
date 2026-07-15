import React from 'react'
import Die from "./components/Die"
import { nanoid } from "nanoid"

export default function App() {
  const [dice, setDice] = React.useState(generateAllNewDice())
  function generateAllNewDice() {
    return new Array(10)
            .fill(0)
            .map(() => ({ value:Math.ceil(Math.random() * 6), isHeld:false, id: nanoid() }))
  }

  function rollDice() {
    setDice(prevDice => prevDice.map( obj => obj.isHeld ? obj : {...obj, value:Math.ceil(Math.random() * 6)}))
  }
  
  function hold(id) {
    setDice(prevDice => prevDice.map(obj => obj.id === id ? {...obj, isHeld: !obj.isHeld} : obj))
  }

  const diceElements = dice.map(obj => <Die key={obj.id} {...obj} hold={()=>hold(obj.id)} />)
  return (
    <main>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <div className="dice-container">
        {diceElements}
      </div>
      <button className="roll-dice" onClick={rollDice}>Roll</button>
    </main>
  )
}