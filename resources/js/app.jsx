import './bootstrap';

import React from 'react';
import { createRoot } from 'react-dom/client';
import Portfolio from './layouts/portfolio';

createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <Portfolio />
    </React.StrictMode>
);