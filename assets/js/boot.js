document.documentElement.classList.add('js');
/* 圖片載入失敗先重試（網路抖動不該讓圖永久消失），兩次仍失敗才顯示占位標籤 */
window.imgRetry=function(img){
  var n=+(img.getAttribute('data-retry')||0);
  var src=img.getAttribute('src');
  if(n>=2||!src){img.classList.add('broken');return;}
  img.setAttribute('data-retry',n+1);
  setTimeout(function(){
    img.removeAttribute('srcset');
    img.src=src.split('?')[0]+'?r='+(n+1);
  },700*(n+1));
};
document.addEventListener('load',function(e){
  if(e.target&&e.target.tagName==='IMG')e.target.classList.remove('broken');
},true);
/* 若主程式沒能啟動 reveal 觀察，4 秒後直接全部顯示，內容不許整片空白 */
setTimeout(function(){
  if(!window.__revealReady)document.documentElement.classList.add('reveal-all');
},4000);
