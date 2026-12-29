import React from 'react';

export default function Button({ text = 'Click Me', onClick }) {
  return (
    <button type="button" onClick={onClick}>
      {text}
    </button>
  );
}
