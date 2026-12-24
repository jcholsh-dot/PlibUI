import { mount } from 'svelte';
import '../../dist/styles.css';
import './workbench.css';
import App from './App.svelte';

const target = document.getElementById('app');
if (!target) {
  throw new Error('Missing #app mount node');
}

mount(App, { target });
