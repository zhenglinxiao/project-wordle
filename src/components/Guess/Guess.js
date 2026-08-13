import React from 'react';

import { range } from '../../utils';
import { checkGuess } from '../../game-helpers';

import { GUESS_LENGTH_ALLOWED } from '../../constants';

function Guess({ guess, answer }) {
  if(guess === undefined) {
     return <>
      {range(0, GUESS_LENGTH_ALLOWED).map((i) => {
        return <span className="cell" key={i}></span>
      })}
    </>;
  }

  var checkedGuess = checkGuess(guess, answer)
  
  return <>
    {range(0, GUESS_LENGTH_ALLOWED).map((i) => {
      return <span className={`cell ${checkedGuess[i].status}`} key={i}>{checkedGuess[i].letter}</span>
    })}
  </>;
}

export default Guess;
