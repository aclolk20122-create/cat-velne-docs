import React,{useState,useEffect} from 'react';
const prefix='cv-check-';
export function Checklist({items}) {
 const [checked,setChecked]=useState({});
 useEffect(()=>{try{setChecked(Object.fromEntries(items.map(([id])=>[id,localStorage.getItem(prefix+id)==='true'])))}catch{}},[]);
 function change(id,value){setChecked(previous=>({...previous,[id]:value}));try{localStorage.setItem(prefix+id,String(value))}catch{}}
 function reset(){setChecked({});try{items.forEach(([id])=>localStorage.removeItem(prefix+id))}catch{}}
 return <><ul className="check-list">{items.map(([id,label])=><li key={id}><label><input type="checkbox" checked={!!checked[id]} onChange={e=>change(id,e.target.checked)}/>{label}</label></li>)}</ul><button type="button" className="button button--secondary button--sm" onClick={reset}>チェックをすべて解除</button></>;
}
export function CopyReport({template}) {
 const [status,setStatus]=useState('');
 return <div className="report-snippet"><button type="button" className="copy-report" onClick={async()=>{try{await navigator.clipboard.writeText(template);setStatus('コピーしました。')}catch{setStatus('テンプレートを選択してコピーしてください。')}}}>コピー</button><pre>{template}</pre><span className="copy-status" role="status">{status}</span></div>
}
