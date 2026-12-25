import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
if (ExecutionEnvironment.canUseDOM && window.location.hash.startsWith('#/')) {
  const [key, anchor] = window.location.hash.slice(2).split('/');
  const allowed = ['intro','install','quickstart','register','motion','presets','collider','limits','backup','split','faq','changelog','contact','terms'];
  if (allowed.includes(key)) {
    const path = key === 'intro' ? 'hairmotion-manager/' : 'hairmotion-manager/' + key + '/';
    window.location.replace('/cat-velne-docs/' + path + (anchor ? '#' + encodeURIComponent(anchor) : ''));
  } else if (key === 'home') window.history.replaceState(null,'',window.location.pathname);
}
