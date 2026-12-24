import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import fetchIssuesIfNeeded from '../../actions';
import HomeCard from './homecard';
import '../../../css/home/homecardarea.css';

import { projects } from '../../projects';

const demoList = projects.map(({ id, title, description, url }) => ({
  id, title: `${title} · ${description}`, url, external: true,
}));

const aboutList = [{
  id: 1,
  title: '2023届应届生',
  url: '/about',
}, {
  id: 2,
  title: '求工作求工作求工作...',
  url: '/about',
}];

export default function HomeCardArea() {
  const dispatch = useDispatch();
  const items = useSelector(state => state.items);
  useEffect(() => {
    dispatch(fetchIssuesIfNeeded());
  }, [dispatch]);

  const articleList = items.slice(0, 3).map(({ title, number }) => ({
    title, id: number, url: `/blog/article/${number}`
  }));

  return (
    <div className="home-card-area">
      <HomeCard cardUrl="/blog" cardName="Blog" cardContent={articleList}/>
      <HomeCard cardUrl="/demo" cardName="Demo" cardContent={demoList}/>
      <HomeCard cardUrl="/about" cardName="About" cardContent={aboutList}/>
    </div>
  );
}
