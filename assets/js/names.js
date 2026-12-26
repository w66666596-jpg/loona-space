/* 成員與團體中文名（繁體字形；簡體由三語層轉換）。小分隊保留英文原名，不標註。 */
(function(){
var NAMES={
"HeeJin":"田姬振","HyunJin":"金賢真","HaSeul":"趙夏瑟","YeoJin":"林汝真",
"ViVi":"黃珈熙","Kim Lip":"金定恩","JinSoul":"鄭真率","Choerry":"崔藝冧",
"Yves":"河秀映","Chuu":"金智雨","Go Won":"朴彩嫚","Olivia Hye":"孫慧舟","HyeJu":"慧舟",
"LOONA":"本月少女","ARTMS":"阿爾忒彌斯","Loossemble":"盧森堡"};
var PROTECT={"LOONA 1/3":1,"LOONA yyxy":1,"ODD EYE CIRCLE":1,"Odd Eye Circle":1};
var RE=/\b(LOONA 1\/3|LOONA yyxy|ODD EYE CIRCLE|Odd Eye Circle|Olivia Hye|Kim Lip|Go Won|HeeJin|HyunJin|HaSeul|YeoJin|JinSoul|Choerry|Loossemble|ARTMS|LOONA|HyeJu|ViVi|Yves|Chuu)\b/g;
window.__zhAnnotate=function(s,target){
  return String(s).replace(RE,function(m,full,offset,str){
    if(PROTECT[m])return m;
    /* Loossemble 簡體標註「盧森堡」（轉換為「卢森堡」）；繁體不加中文譯名 */
    if(m==="Loossemble"&&target==="hant")return m;
    var ann="（"+NAMES[m]+"）";
    if(str.substr(offset+m.length,ann.length)===ann)return m;
    return m+ann;
  });
};
var SIMP_NAME={"賢":"贤","趙":"赵","黃":"黄","鄭":"郑","孫":"孙","盧":"卢","爾":"尔","彌":"弥"};
window.__zhSearchText=function(s){
  var a=window.__zhAnnotate(s),out="";
  for(var i=0;i<a.length;i++)out+=SIMP_NAME[a[i]]||a[i];
  return a+" "+out;
};
})();
