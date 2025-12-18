import { App } from './core/App';

document.addEventListener('DOMContentLoaded', async () => {
  try {
    await new Promise(resolve => setTimeout(resolve, 100));
    new App(); 
  } catch (error) {
    console.error('Failed to start game:', error);
    console.error('Error details:', error);
  }
});
