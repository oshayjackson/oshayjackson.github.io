import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Portfolio } from './Portfolio';
import './style.css';
import './book.css';

const root = document.getElementById('root');
if (!root) throw new Error('Missing portfolio root');
createRoot(root).render(<StrictMode><Portfolio /></StrictMode>);
