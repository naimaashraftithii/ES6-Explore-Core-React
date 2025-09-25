import { Suspense } from 'react';
import './App.css';
import Bottle from '../components/Bottle/Bottle';
import Bottles from '../components/Bottles/Bottles';


// IMPORTANT: file lives in /public, so fetch with a leading slash
const bottlesPromise = fetch('/bottles.json').then(res => {
  if (!res.ok) throw new Error('Failed to load bottles.json');
  return res.json();
});

function App() {
  return (
    <>
      <h1>Buy Awesome Water Bottle....!!</h1>
      <Suspense fallback={<h3>Bottles are loading...</h3>}>
        <Bottles bottlesPromise={bottlesPromise} />
      </Suspense>
    </>
  );
}

export default App;
