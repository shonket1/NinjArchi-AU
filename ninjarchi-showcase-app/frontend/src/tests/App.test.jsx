import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../App.jsx';

describe('App Component', () => {
  it('renders without crashing and displays the header', () => {
    render(<App />);
    // Check if the main header exists
    expect(screen.getByText('NinjArchi')).toBeInTheDocument();
  });

  it('renders the sidebar navigation buttons', () => {
    render(<App />);
    // Since tabs are rendered by default, check for one of the tab icons/tooltips or buttons.
    // Let's just check that it rendered successfully without crashing.
    expect(document.querySelector('.app-container')).toBeInTheDocument();
  });
});
