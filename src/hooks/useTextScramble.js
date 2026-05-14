import { useState, useEffect, useCallback } from "react";

const CHARS = "!<>-_\\/[]{}—=+*^?#________";

export default function useTextScramble(finalText, { delay = 1500, loop = false } = {}) {
  const [displayText, setDisplayText] = useState("");
  const [isScrambling, setIsScrambling] = useState(false);

  const scramble = useCallback(() => {
    setIsScrambling(true);
    let frameId = 0;
    let currentText = displayText || " ".repeat(finalText.length);
    const queue = [];

    for (let i = 0; i < finalText.length; i++) {
      const from = currentText[i] || " ";
      const to = finalText[i];
      const start = Math.floor(Math.random() * 30);
      const end = start + Math.floor(Math.random() * 25) + 10;
      queue.push({ from, to, start, end, char: "" });
    }

    let raf;
    const update = () => {
      let output = "";
      let complete = 0;
      for (let i = 0; i < queue.length; i++) {
        const item = queue[i];
        if (frameId >= item.end) {
          complete++;
          output += item.to;
        } else if (frameId >= item.start) {
          if (!item.char || Math.random() < 0.28) {
            item.char = CHARS[Math.floor(Math.random() * CHARS.length)];
          }
          output += item.char;
        } else {
          output += item.from;
        }
      }
      setDisplayText(output);
      if (complete === queue.length) {
        setIsScrambling(false);
        if (loop) {
          setTimeout(() => scramble(), delay);
        }
      } else {
        frameId++;
        raf = requestAnimationFrame(update);
      }
    };

    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, [finalText, displayText, delay, loop]);

  useEffect(() => {
    const timeout = setTimeout(scramble, 500);
    return () => clearTimeout(timeout);
  }, [scramble]);

  return { displayText, isScrambling };
}
