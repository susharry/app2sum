import React, { useState } from 'react';

function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [sum, setSum] = useState(null);

  const handleAddition = () => {
    const total = Number(num1) + Number(num2);
    setSum(total);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Add Two Numbers</h1>
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        placeholder="First number"
      />
      <br /><br />
      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        placeholder="Second number"
      />
      <br /><br />
      <button onClick={handleAddition}>Add</button>
      <br /><br />
      {sum !== null && <h2>Sum: {sum}</h2>}
    </div>
  );
}

export default App;