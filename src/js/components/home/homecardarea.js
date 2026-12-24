import { profile } from '../../profile';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import fetchIssuesIfNeeded from '../../actions';
import HomeCard from './homecard';
import '../../../css/home/homecardarea.css';

import { projects } from '../../projects';

const demoList = projects.map(({ id, title, description, url }) => ({
  id, title: `${title} · ${description}`, url, external: true,
}));

const aboutList = profile.map(title => ({ id: title, title, url: '/about' }));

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
