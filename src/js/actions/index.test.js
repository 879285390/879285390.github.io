import axios from 'axios';
import configureStore from '../store/configureStore';
import fetchIssuesIfNeeded from './index';

jest.mock('axios');

const article = { number: 18, state: 'open', labels: [{ name: 'blog' }] };

test('home and blog share both in-flight and loaded articles', async () => {
  const store = configureStore();
  axios.get.mockResolvedValueOnce({ data: [article] });
  const first = store.dispatch(fetchIssuesIfNeeded());
  store.dispatch(fetchIssuesIfNeeded());
  await first;
  await store.dispatch(fetchIssuesIfNeeded());
  expect(axios.get).toHaveBeenCalledTimes(1);
  expect(store.getState().items).toEqual([article]);
});

test('a failed request can be retried on navigation', async () => {
  const store = configureStore();
  const log = jest.spyOn(console, 'error').mockImplementation(() => {});
  try {
    axios.get.mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce({ data: [article] });
    await store.dispatch(fetchIssuesIfNeeded());
    expect(store.getState().isFetching).toBe(false);
    await store.dispatch(fetchIssuesIfNeeded());
    expect(store.getState().items).toEqual([article]);
  } finally {
    log.mockRestore();
  }
});
