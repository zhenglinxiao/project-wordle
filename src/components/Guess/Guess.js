import React from 'react';

import { range } from '../../utils';
import { GUESS_LENGTH_ALLOWED } from '../../constants';

function Guess({ guess }) {
  return <>
    {range(0, GUESS_LENGTH_ALLOWED).map((i) => {
      return <span className="cell" key={i}>{guess !== undefined ? guess[i] : ""}</span>
    })}
  </>;
}

export default Guess;
