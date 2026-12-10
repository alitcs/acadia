import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles.css';
import App, { getPage } from './App';

const root = document.getElementById('root')!;
const app = <React.StrictMode><App page={getPage(window.location.pathname)}/></React.StrictMode>;
if (root.querySelector('header')) hydrateRoot(root, app);
else createRoot(root).render(app);
