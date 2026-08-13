import React from 'react';

function GuessInput({ guess, setGuess }) {
  return <>
      <form 
        className="guess-input-wrapper"
        onSubmit={event => {
          event.preventDefault();
          console.log("guess:", guess);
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
          pattern="[A-Z]{5}"
          placeholder="Enter a 5 letter guess."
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
