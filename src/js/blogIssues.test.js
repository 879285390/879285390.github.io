import axios from 'axios';
import loadArticles, { isArticle } from './blogIssues';

jest.mock('axios');
const article = { state: 'open', labels: [{ name: 'blog' }, { name: 'react' }] };

test.each(['requirement', 'bug', 'enhancement'])('rejects conflicts with %s', name => {
  expect(isArticle({ ...article, labels: [...article.labels, { name }] })).toBe(false);
});

test('only publishes open blog issues', () => {
  expect(isArticle(article)).toBe(true);
  expect(isArticle({ ...article, labels: [] })).toBe(false);
  expect(isArticle({ ...article, state: 'closed' })).toBe(false);
  expect(isArticle({ ...article, pull_request: {} })).toBe(false);
});

test('continues past a full page of excluded results', async () => {
  axios.get.mockResolvedValueOnce({ data: Array(100).fill({ ...article, pull_request: {} }) })
    .mockResolvedValueOnce({ data: [article] });
  expect(await loadArticles()).toEqual([article]);
  expect(axios.get).toHaveBeenLastCalledWith(expect.any(String),
    { params: { state: 'open', labels: 'blog', per_page: 100, page: 2 } });
});
