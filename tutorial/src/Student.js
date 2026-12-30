import React from 'react'

export default function Student({ name, roll }) {
  let a = 5
  let b = 4
  let sum = a + b

  return (
    <div>
      <h1>My name is {name} and roll is {roll}</h1>
      <h1>{a} + {b} = {sum}</h1>
    </div>
  )
}