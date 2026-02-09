import { useState, useEffect, useRef } from 'react';
import TimerControls from './Controls';

export default function Timer() {
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [secondsInput, setInput] = useState<string>('');
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = () => {
    const parsedSeconds = parseInt(secondsInput);
    if (isNaN(parsedSeconds) || parsedSeconds <= 0) return;
    if (timeLeft === 0) {
      setTimeLeft(parsedSeconds);
    }
    setIsActive(true);
  };

  const stop = () => {
    setIsActive(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const reset = () => {
    setIsActive(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setTimeLeft(0);
    setInput('');
  };

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  return (
    <div className="timer">
      <h1>{timeLeft}s</h1>
      <TimerControls
        input={secondsInput}
        setSecondsInput={setInput}
        onStart={start}
        onStop={stop}
        onReset={reset}
        isActive={isActive}
      />
    </div>
  );
};