import React from 'react';

import { range } from '../../utils';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants';
import Guess from '../Guess';

function GuessList({ guessList }) {
  return <div className="guess-results">
    {range(0, NUM_OF_GUESSES_ALLOWED).map((i) => {
      return <p className="guess" key={i}>
        <Guess guess={guessList[i]} />
      </p>
    })}
  </div>;
}

export default GuessList;
