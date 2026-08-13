import React from 'react';
import { GUESS_LENGTH_ALLOWED } from '../../constants';

function GuessInput({ onGuessSubmit, disabled }) {
  const [guess, setGuess] = React.useState("")

  return <>
      <form 
        className="guess-input-wrapper"
        onSubmit={event => {
          event.preventDefault();
          onGuessSubmit(guess)
          setGuess("")
        }}
      >
        <label htmlFor="guess-input">
          Enter guess:<br />
        </label>
        <input
          type="text"
          id="guess-input"
          value={guess}
          disabled={disabled}
          pattern={`[A-Z]{${GUESS_LENGTH_ALLOWED}}`}
          placeholder={`Enter a ${GUESS_LENGTH_ALLOWED} letter guess`}
          onChange={(event) => {
            if(event.target.value !== undefined && event.target.value !== null ){
              setGuess(event.target.value.toUpperCase());
            }
          }}
        />
      </form>
  </>;
}

export default GuessInput;
