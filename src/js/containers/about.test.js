import { render, screen } from '@testing-library/react';
import About from './about';

test('shows current education, experience and skills', () => {
  const original = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = jest.fn();
  try {
    render(<About />);
    screen.getByText(/2023 年硕士毕业于西安电子科技大学/);
    screen.getByText(/3 年前端开发经验/);
    screen.getByText(/JavaScript 和 React/);
  } finally {
    Element.prototype.scrollIntoView = original;
  }
});
