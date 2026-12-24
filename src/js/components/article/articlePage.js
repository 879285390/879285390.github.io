import React, { useEffect, useRef} from 'react';
import { useSelector } from 'react-redux';
import { useParams } from "react-router-dom"
import ArticleContent from "./ArticleContent"
import ArticleSider from "./ArticleSider";
import '../../../css/article/articlepage.css'
import { Row, Col} from 'antd';

export default function ArticlePage() {
  const isFetching = useSelector(state=>state.isFetching)
  const items = useSelector(state=>state.items)
  const {number} = useParams(); 
  const node = useRef()
  // console.log(number)

  useEffect(() => {
    node.current?.scrollIntoView();
  }, [number, isFetching]);

  if (isFetching) return <p role="status">正在加载文章…</p>;
  const issue = items.find(item => item.number === Number(number));
  if (!issue) return <p>未找到可显示的文章。</p>;
    return (
      <div className="article-page"  ref={node}>
        <Row> 
          {/* 原计划有文章导航页，但是目前还没看懂，因此之后再加上    已经加上*/}
          <Col xs={24} sm={24} md={18}><ArticleContent issue={issue}/></Col>
          <Col xs={0} sm={0} md={6}><ArticleSider issue={issue}/></Col>
        </Row>
        {/* 测试代码 */}
        {/* <ArticleContent issue={issue}/>    */}
      </div>
    )
  }
