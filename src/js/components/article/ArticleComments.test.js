import { fireEvent, render, screen } from '@testing-library/react';
import axios from 'axios';
import ArticleComments from './ArticleComments';

jest.mock('axios');
const issue = { number: 18, html_url: 'https://github.com/879285390/879285390.github.io/issues/18' };

test('loads the article thread across pages and links to its comment form', async () => {
  const comment = { body: '你好', created_at: '2026-12-01T00:00:00Z', user: { login: 'reader' } };
  axios.get.mockResolvedValueOnce({ data: Array.from({ length: 100 }, (_, id) => ({ ...comment, id })) })
    .mockResolvedValueOnce({ data: [{ ...comment, id: 100, body: '第二页' }] });
  render(<ArticleComments issue={issue} />);
  expect(await screen.findByText('第二页')).toBeTruthy();
  expect(axios.get).toHaveBeenLastCalledWith(expect.stringMatching(/issues\/18\/comments$/),
    { params: { per_page: 100, page: 2 } });
  expect(screen.getByRole('link').href).toBe(issue.html_url + '#new_comment_field');
});

test('can retry an unavailable thread and respects locked issues', async () => {
  axios.get.mockRejectedValueOnce(new Error()).mockResolvedValueOnce({ data: [] });
  render(<ArticleComments issue={{ ...issue, locked: true }} />);
  fireEvent.click(await screen.findByRole('button', { name: '重试' }));
  expect(await screen.findByText('暂无评论')).toBeTruthy();
  expect(screen.queryByText('在 GitHub 发表评论')).toBeNull();
});
