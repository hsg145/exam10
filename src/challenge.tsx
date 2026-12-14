import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { WeatherChallenge } from './weather/WeatherChallenge';
import './styles/weather.css';
import './styles/quiz.css';
import './styles/results.css';
import './styles/responsive.css';

const host = document.getElementById('root');
if (!host) throw new Error('#root not found');

createRoot(host).render(
  <StrictMode>
    <WeatherChallenge />
  </StrictMode>,
);
