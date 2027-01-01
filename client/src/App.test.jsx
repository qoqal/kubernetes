import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import axios from 'axios';
import App from './App';

vi.mock('axios', () => ({ default: { get: vi.fn(), post: vi.fn() } }));

beforeEach(() => {
  window.history.replaceState({}, '', '/');
  vi.clearAllMocks();
  axios.get.mockImplementation(url => Promise.resolve({
    data: url.endsWith('/current') ? { 5: 8 } : [{ number: 5 }],
  }));
  axios.post.mockResolvedValue({ data: { working: true } });
});

test('loads saved indexes and calculated values', async () => {
  render(<App />);
  expect(await screen.findByText('For index 5 I calculated 8')).toBeInTheDocument();
  expect(axios.get).toHaveBeenCalledWith('/api/values/all');
  expect(axios.get).toHaveBeenCalledWith('/api/values/current');
  expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument();
});

test('submits an index using the upgraded HTTP client', async () => {
  render(<App />);
  await screen.findByText('For index 5 I calculated 8');
  fireEvent.change(screen.getByRole('textbox'), { target: { value: '7' } });
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
  await waitFor(() => expect(axios.post).toHaveBeenCalledWith('/api/values', { index: '7' }));
  await waitFor(() => expect(screen.getByRole('textbox')).toHaveValue(''));
});

test('navigates between both routes', async () => {
  render(<App />);
  await screen.findByText('For index 5 I calculated 8');
  fireEvent.click(screen.getByRole('link', { name: 'Other Page' }));
  expect(screen.getByText('Im some other page!')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: 'Go back home' }));
  expect(await screen.findByText('For index 5 I calculated 8')).toBeInTheDocument();
});
