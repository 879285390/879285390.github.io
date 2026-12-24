## 1. 新增 Action 常量

- [ ] 1.1 在 `src/js/constants/actiontype.js` 中新增 `REQUEST_COMMENTS` 和 `RECEIVE_COMMENTS` 两个常量

## 2. 新增评论 Reducer

- [ ] 2.1 新建 `src/js/reducers/comments.js`，处理 `REQUEST_COMMENTS` / `RECEIVE_COMMENTS`，state 结构为 `{ [issueNumber]: { isFetching: bool, items: [] } }`
- [ ] 2.2 修改 `src/js/reducers/index.js`，使用 `combineReducers` 将 `issues` reducer 和 `comments` reducer 合并为 root reducer

## 3. 更新 Store 选择器（适配 combineReducers 后的 state 结构）

- [ ] 3.1 修改 `src/js/components/article/articlePage.js`：将 `state.isFetching` 改为 `state.issues.isFetching`，`state.items` 改为 `state.issues.items`
- [ ] 3.2 修改 `src/js/components/blog/blogindex.js`：同上更新 `useSelector` 路径
- [ ] 3.3 修改 `src/js/components/category/categoryindex.js`：同上更新 `useSelector` 路径
- [ ] 3.4 修改 `src/js/components/label/labelindex.js`：同上更新 `useSelector` 路径
- [ ] 3.5 修改 `src/js/components/articleAll/articleAll.js`：同上更新 `useSelector` 路径

## 4. 新增评论 Action

- [ ] 4.1 在 `src/js/actions/index.js` 中新增 `fetchComments(issueNumber)` thunk action，调用 `https://api.github.com/repos/879285390/879285390.github.io/issues/{issueNumber}/comments`

## 5. 新增评论组件

- [ ] 5.1 新建 `src/js/components/article/ArticleComments.js`，接收 `issueNumber` prop，从 `state.comments[issueNumber]` 读取数据，展示评论列表（头像、用户名、内容、时间）
- [ ] 5.2 在组件中处理三种状态：加载中（loading）、无评论（空状态提示）、有评论（列表渲染）
- [ ] 5.3 在组件中添加"前往 GitHub 评论"按钮，链接至 `https://github.com/879285390/879285390.github.io/issues/{issueNumber}`，`target="_blank"`

## 6. 集成到文章页

- [ ] 6.1 修改 `src/js/components/article/articlePage.js`，在 `useEffect` 中 dispatch `fetchComments(number)`
- [ ] 6.2 在 `articlePage.js` 的 JSX 中，在 `<Row>` 下方引入并渲染 `<ArticleComments issueNumber={number} />`

## 7. 样式

- [ ] 7.1 在 `src/css/article/` 目录下新增或修改样式文件，为评论区添加基础样式（评论卡片、头像、用户名、时间格式）
