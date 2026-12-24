import { render, screen } from '@testing-library/react';
import DemoList from './demoList';

test('links the LiCode card directly to its repository', () => {
  render(<DemoList />);
  const card = screen.getByRole('link', { name: /LiCode.*Claude Code/ });
  expect(card.getAttribute('href')).toBe('https://github.com/879285390/LiCoding');
});
