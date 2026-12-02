import React, { useEffect, useRef, useState } from 'react';
import { profile, strengths } from './content';
import './profile-pages.css';

export function ContactLinks() {
  const [notice, setNotice] = useState('');
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy(value) {
    try { await navigator.clipboard.writeText(value); setNotice('已复制'); }
    catch { setNotice('复制未成功，请选中地址手动复制'); }
    clearTimeout(timer.current); timer.current = setTimeout(() => setNotice(''), 2400);
  }
  return <div className="contact-details">
    <div className="contact-addresses">{profile.emails.map((email, i) => <div className="contact-row" key={email}><span className="contact-channel">{['GMAIL', '163 邮箱', 'QQ 邮箱'][i]}</span><a href={`mailto:${email}`}>{email}</a><button type="button" aria-label={`复制 ${email}`} onClick={() => copy(email)}>复制</button></div>)}</div>
    <a className="github-link" href={profile.github} target="_blank" rel="noopener noreferrer"><span>GitHub</span><span>AC-2-18 ↗</span></a>
    <p className="copy-status" role="status">{notice}</p>
  </div>;
}

export function ContactPage() {
  return <section className="panel main-card profile-page" aria-labelledby="contact-title">
    <a className="center-back" href="#home">← 返回主页</a><p className="eyebrow">LET'S CONNECT</p>
    <h1 id="contact-title">从一句「你好」开始。</h1><p className="profile-lead">欢迎交流设计、技术，或下一个有趣的想法。</p>
    <ContactLinks />
  </section>;
}

export function AboutPage() {
  return <article className="panel main-card profile-page" aria-labelledby="profile-title">
    <div className="profile-page-top"><a className="center-back" href="#home">← 返回主页</a></div>
    <p className="eyebrow">ABOUT ME</p>
    <h1 id="profile-title">你好，我是{profile.nickname}。</h1>
    <p className="profile-lead">{profile.intro}</p>
    <div className="profile-direction"><span>视觉设计</span><span>AI 设计</span><span>品牌设计</span><span>跨域工程</span></div>
    <section className="profile-section"><h2>我在探索什么</h2><p>以设计表达想法，以技术把想法落地。关注视觉、动态与交互，也在嵌入式、机器视觉和机器人项目里，练习从观察到验证的完整过程。</p><div className="profile-strengths">{strengths.map(item => <div key={item.title}><h3>{item.title}</h3><p>{item.text}</p></div>)}</div></section>
    <section className="profile-section"><h2>和我联系</h2><ContactLinks /></section>
  </article>;
}
