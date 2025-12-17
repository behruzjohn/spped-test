import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Typer from './typer.jsx';

createRoot(document.getElementById('root')).render(<Typer></Typer>);
