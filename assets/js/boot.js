/* 注意：index.html 已內嵌 boot 邏輯（首屏零外部請求、防桌面白屏），此檔僅作備份，改邏輯請改 index.html 內嵌的 <script>。 */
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
/* 內容不許整片空白：主程式報錯、reveal 觀察沒啟動，或視口內的內容遲遲沒被點亮，
   都直接全部顯示（桌面端白屏的保險絲） */
window.addEventListener('error',function(e){
  if(e&&e.message)document.documentElement.classList.add('reveal-all');
});
setTimeout(function(){
  if(!window.__revealReady){document.documentElement.classList.add('reveal-all');return;}
  var stuck=document.querySelectorAll('.reveal:not(.in)');
  for(var i=0;i<stuck.length;i++){
    if(stuck[i].getBoundingClientRect().top<window.innerHeight){
      document.documentElement.classList.add('reveal-all');return;
    }
  }
},4000);
