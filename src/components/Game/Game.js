import React from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';
import GuessInput from '../GuessInput';
import GuessList from '../GuessList';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guessList, setGuessList] = React.useState([])
  const [disableInput, setDisableInput] = React.useState(false)
  const [showSuccessBanner, setShowSuccessBanner] = React.useState(false)
  const [showFailureBanner, setShowFailureBanner] = React.useState(false)

  var onGuessSubmit = (guess) => {
    console.log({ guess });

    var newGuessList = guessList.concat(guess)
    setGuessList(newGuessList)

    if(guess === answer) {
      setDisableInput(true)
      setShowSuccessBanner(true)
    }
    else if (newGuessList.length === NUM_OF_GUESSES_ALLOWED){
      setDisableInput(true)
      setShowFailureBanner(true)
    }
  }

  return <>
      <GuessList guessList={guessList} answer={answer}/>
      <GuessInput onGuessSubmit={onGuessSubmit} disabled={disableInput}/>

      {showSuccessBanner && <div className="happy banner">
        <p>
          <strong>Congratulations!</strong> Got it in {' '}
          <strong>{guessList.length} guesses</strong>.
        </p>
      </div>}
      {showFailureBanner && <div className="sad banner">
          <p>Sorry, the correct answer is <strong>{answer}</strong>.</p>
      </div>}
    </>;
}

export default Game;
