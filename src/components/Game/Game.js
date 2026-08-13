import React from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';
import GuessInput from '../GuessInput';
import GuessList from '../GuessList';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants';

function Game() {
  const [answer, setAnswer] = React.useState(sample(WORDS))
  const [guessList, setGuessList] = React.useState([])
  const [disableInput, setDisableInput] = React.useState(false)
  const [showSuccessBanner, setShowSuccessBanner] = React.useState(false)
  const [showFailureBanner, setShowFailureBanner] = React.useState(false)
  const [showRestartButton, setShowRestartButton] = React.useState(false)

  if(guessList.length === 0){
    console.info({ answer });
  }

  var onGuessSubmit = (guess) => {
    console.log({ guess });

    var newGuessList = guessList.concat(guess)
    setGuessList(newGuessList)

    if(guess === answer) {
      setDisableInput(true)
      setShowSuccessBanner(true)
      setShowRestartButton(true)
    }
    else if (newGuessList.length === NUM_OF_GUESSES_ALLOWED){
      setDisableInput(true)
      setShowFailureBanner(true)
      setShowRestartButton(true)
    }
  }

  return <>
      { showRestartButton && <div>
          <button onClick={() => { 
            setAnswer(sample(WORDS))
            setGuessList([])
            setShowRestartButton(false)
            setShowSuccessBanner(false)
            setShowFailureBanner(false)
            setDisableInput(false)
          }}>
            Restart game
          </button>
        </div>}

      <GuessList guessList={guessList} answer={answer}/>
      <GuessInput onGuessSubmit={onGuessSubmit} disabled={disableInput}/>

      { showSuccessBanner && <div className="happy banner">
          <p>
            <strong>Congratulations!</strong> Got it in {' '}
            <strong>{guessList.length} guesses</strong>.
          </p>
        </div>}
      { showFailureBanner && <div className="sad banner">
          <p>Sorry, the correct answer is <strong>{answer}</strong>.</p>
        </div>}
    </>;
}

export default Game;
