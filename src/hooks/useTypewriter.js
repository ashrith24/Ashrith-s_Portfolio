import { useEffect, useState } from 'react';

/** Types each word, holds, deletes, moves to the next. */
export function useTypewriter(words, { typeSpeed = 80, deleteSpeed = 40, hold = 1600, enabled = true } = {}) {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!enabled) return undefined;
    const word = words[index % words.length];
    let delay = deleting ? deleteSpeed : typeSpeed;
    if (!deleting && text === word) delay = hold;
    if (deleting && text === '') delay = 250;

    const id = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(id);
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, hold, enabled]);

  return text;
}
