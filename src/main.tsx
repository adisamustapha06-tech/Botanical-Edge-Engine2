import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {registerBeeServiceWorker} from './lib/pwa';

registerBeeServiceWorker();

createRoot(document.getElementById('root')!).render(<App />);
