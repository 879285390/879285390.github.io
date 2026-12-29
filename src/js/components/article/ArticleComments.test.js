import { render, screen } from '@testing-library/react';
import axios from 'axios';
import ArticleContent from './ArticleContent';

jest.mock('axios');
// CRA's Jest runner does not transpile the ESM-only Markdown dependencies.
jest.mock('react-markdown', () => ({ children }) => children);
jest.mock('remark-gfm', () => () => {});
jest.mock('react-syntax-highlighter', () => ({ Prism: () => null }));
jest.mock('react-syntax-highlighter/dist/esm/styles/prism', () => ({ materialLight: {} }));

const issue = {
  number: 18,
  title: '文章标题',
  body: '保留原始正文',
  updated_at: '2026-12-01T00:00:00Z',
  html_url: 'https://github.com/879285390/879285390.github.io/issues/18',
};

test('article detail still renders the title, date and body', () => {
  render(<ArticleContent issue={issue} />);
  expect(screen.getByRole('heading', { name: issue.title })).toBeTruthy();
  expect(screen.getByText('2026-12-01')).toBeTruthy();
  expect(screen.getByText(issue.body)).toBeTruthy();
});

test('article detail has no comment UI and requests no thread', () => {
  const { container } = render(<ArticleContent issue={issue} />);
  expect(screen.getByText(issue.body)).toBeTruthy();
  expect(screen.queryByText(/评论|讨论/)).toBeNull();
  expect(container.querySelector('form, textarea, [aria-label*="评论"], a[href*="comment"]')).toBeNull();
  expect(axios.get).not.toHaveBeenCalled();
  expect(axios.post).not.toHaveBeenCalled();
});
