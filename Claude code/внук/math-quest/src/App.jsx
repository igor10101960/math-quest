import React, { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import ArithmeticSection from './sections/Arithmetic/ArithmeticSection';
import AlgebraSection from './sections/Algebra/AlgebraSection';
import GeometrySection from './sections/Geometry/GeometrySection';
import RecordsScreen from './screens/RecordsScreen';

function App() {
  const [screen, setScreen] = useState('home');

  return (
    <div className="App">
      {screen === 'home'       && <HomeScreen onNavigate={setScreen} />}
      {screen === 'arithmetic' && <ArithmeticSection onBack={() => setScreen('home')} />}
      {screen === 'algebra'    && <AlgebraSection onBack={() => setScreen('home')} />}
      {screen === 'geometry'   && <GeometrySection onBack={() => setScreen('home')} />}
      {screen === 'records'    && <RecordsScreen onBack={() => setScreen('home')} />}
    </div>
  );
}

export default App;
