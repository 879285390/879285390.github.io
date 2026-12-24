import loadArticles from '../blogIssues';
import { REQUEST_ISSUES, RECEIVE_ISSUES } from '../constants/actiontype';

const requestIssues = () => ({type: REQUEST_ISSUES});
const receiveIssues = json => ({ type: RECEIVE_ISSUES, post: json });

function fetchIssues() {
  return dispatch => {
    dispatch(requestIssues());
    return loadArticles()
      .then(articles => dispatch(receiveIssues(articles)))
      .catch(error => {
        console.error(error);
        dispatch(receiveIssues([]));
      });
  };
}

export default function fetchIssuesIfNeeded() {
  return (dispatch, getState) => {
    const { pending, items } = getState();
    if (pending || items.length) return Promise.resolve();
    return dispatch(fetchIssues());
  };
}
