import { REQUEST_ISSUES, RECEIVE_ISSUES } from "../constants/actiontype";

export default function issues(state = {
  isFetching: true,
  pending: false,
  items:[] 
}, action) {
  switch (action.type) {
    case REQUEST_ISSUES:
      return Object.assign({}, state, {
        isFetching:true,
        pending: true,
      });
    case RECEIVE_ISSUES:
      return Object.assign({}, state, {
        isFetching:false,
        pending: false,
        items:action.post,
      });
    default:
      return state;
  }
}