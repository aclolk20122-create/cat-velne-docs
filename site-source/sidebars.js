module.exports = {
  docs: [
    {type:'doc', id:'home', label:'製品一覧'},
    {type:'category',label:'HairMotion Manager',link:{type:'doc',id:'intro'},collapsed:false,items:[
      {type:'category',label:'スタートガイド',collapsed:false,items:['install','quickstart','register']},
      {type:'category',label:'機能の使い方',collapsed:false,items:['motion','presets','collider','limits','backup','split']},
      {type:'category',label:'サポート',collapsed:false,items:['faq','changelog','contact','terms']},
    ]},
  ],
};
