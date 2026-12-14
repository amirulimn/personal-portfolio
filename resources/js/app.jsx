import './bootstrap';

import React from 'react';
import { createRoot } from 'react-dom/client';

import Portfolio from './layouts/portfolio';

import { ThemeProvider } from './context/ThemeContext';


createRoot(document.getElementById('root')).render(

    <React.StrictMode>

        <ThemeProvider>

            <Portfolio />

        </ThemeProvider>

    </React.StrictMode>

);