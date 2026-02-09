import React from 'react';

interface Props {
  input: string;
  setSecondsInput: (val: string) => void;
  onStart: () => void;
  onStop: () => void;
  onReset: () => void;
  isActive: boolean;
}

const TimerControls: React.FC<Props> = ({
  input: secondsInput,
  setSecondsInput: setInput,
  onStart,
  onStop,
  onReset,
  isActive
}) => {
  return (
    <div className="controls">
      <input
        type="number"
        value={secondsInput}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter seconds"
        disabled={isActive}
      />
      <button className="start" onClick={onStart} disabled={isActive}>Start</button>
      <button className="stop" onClick={onStop} disabled={!isActive}>Stop</button>
      <button className="reset" onClick={onReset}>Reset</button>
    </div>
  );
};

export default TimerControls;