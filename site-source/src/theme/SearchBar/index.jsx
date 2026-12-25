import React,{useEffect,useRef,useState} from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import index from '../../search-index.json';
export default function SearchBar(){
 const dialog=useRef(null),field=useRef(null),trigger=useRef(null);
 const [query,setQuery]=useState('');
 const location=useLocation();
 const open=()=>{setQuery('');if(dialog.current&&!dialog.current.open){dialog.current.showModal();field.current?.focus()}};
 const close=()=>{dialog.current?.close();trigger.current?.focus()};
 useEffect(()=>{if(dialog.current?.open)dialog.current.close()},[location.pathname]);
 useEffect(()=>{const listener=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}};document.addEventListener('keydown',listener);return()=>document.removeEventListener('keydown',listener)},[]);
 const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const results=(terms.length? index.filter(d=>terms.every(t=>(d.title+' '+d.intro+' '+d.text).toLowerCase().includes(t))).sort((a,b)=>Number(b.title.toLowerCase().includes(query.toLowerCase()))-Number(a.title.toLowerCase().includes(query.toLowerCase()))):index.filter(d=>d.path!=='/').slice(0,6));
 return <><button ref={trigger} type="button" className="manual-search" onClick={open} aria-label="ドキュメントを検索"><span aria-hidden="true" className="search-glass"/><span className="search-label">検索</span><kbd>Ctrl K</kbd></button>
 <dialog ref={dialog} className="manual-search-dialog" aria-label="ドキュメント検索" onClick={e=>{if(e.target===dialog.current){const r=dialog.current.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}}}>
 <div className="manual-search-head"><span aria-hidden="true" className="search-glass"/><input ref={field} placeholder="キーワードで検索…" aria-label="検索キーワード" value={query} onChange={e=>setQuery(e.target.value)}/><button type="button" className="button button--secondary button--sm" onClick={close}>閉じる</button></div>
 <div className="manual-search-results" aria-live="polite">{results.length?results.map(d=>{const i=d.text.toLowerCase().indexOf(query.trim().toLowerCase());return <Link onClick={close} to={d.path} key={d.path}><strong>{d.title}</strong><small>{terms.length&&i>=0?d.text.slice(Math.max(0,i-20),i+80):d.intro}</small></Link>}):<p>一致するページが見つかりませんでした。</p>}</div></dialog></>
}
