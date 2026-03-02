import React, { useState } from 'react';

const ToggleSwitch = () => {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn(!isOn);
  };

  return (
    <div>
      <span>Status: {isOn ? 'On' : 'Off'}</span>
      <button onClick={handleToggle}>
        Toggle
      </button>
    </div>
  );
};

export default ToggleSwitch;
