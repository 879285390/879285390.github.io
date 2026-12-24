import { profile } from '../profile';
import React, {useEffect, useRef} from 'react';
import '../../css/about/about.css'
export default function About() {
  const node = useRef()
  useEffect(()=>{
     node.current.scrollIntoView();
  },[])
    return (
      <div className="aboutme_index" ref={node}>
        <div className="main-contain">
          <div className="about-detail">
            <h1>关于我</h1>
            {profile.map(line => <p key={line}>{line}</p>)}
          </div>
          <hr/>
          <div className="contect-me">
            <h1>联系方式</h1>
            <p>个人主页: http://lin2333.cn</p>
            <p>Github: https://github.com/879285390</p>
            <p>Email: lyqdewyyx@163.com</p>
            <p>微信: lyqdewxhao</p>
          </div>
          <hr/>
          <a href="https://github.com/879285390">友情链接</a>
        </div>
      </div>
    )
  }