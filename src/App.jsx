import React, { useState } from 'react';
import Landing from './components/Landing';
import Proposal from './components/Proposal';
import Success from './components/Success';

function App() {
  const [stage, setStage] = useState('landing'); // landing, proposal, success

  return (
    <div className="app-container">
      {stage === 'landing' && <Landing onStart={() => setStage('proposal')} />}
      {stage === 'proposal' && <Proposal onYes={() => setStage('success')} />}
      {stage === 'success' && <Success />}
    </div>
  );
}

export default App;
