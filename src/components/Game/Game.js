import React from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';
import GuessInput from '../GuessInput';
import GuessList from '../GuessList';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guessList, setGuessList] = React.useState([])

  var onGuessSubmit = (guess) => {
    console.log({ guess });
    var newGuessList = guessList.concat(guess)
    setGuessList(newGuessList)
  }

  return <div className="game-wrapper">
      <GuessList guessList={guessList}/>
      <GuessInput onGuessSubmit={onGuessSubmit}/>
    </div>;
}

export default Game;
