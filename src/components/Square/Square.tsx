import { useState } from 'react';
import './Square.css';

function Square() {
  const [value, setValue] = useState<string | null>(null);

  const handleClick = () => {
    if (value === null) {  
      setValue('X'); 
    }
  };

  return (
    <div className="square" onClick={handleClick}>
      {value} 
    </div>
  );
}

export default Square;
