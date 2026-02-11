import { useState } from 'react';
import ValentineAskPage from './components/ValentineAskPage';
import SuccessView from './components/SuccessView';

function App() {
  const [hasAccepted, setHasAccepted] = useState(false);

  return (
    <div className="min-h-screen hearts-bg">
      {!hasAccepted ? (
        <ValentineAskPage onAccept={() => setHasAccepted(true)} />
      ) : (
        <SuccessView />
      )}
    </div>
  );
}

export default App;

