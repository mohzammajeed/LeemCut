(function(){
var c=window.LC,d=document,$=function(i){return d.getElementById(i)};
function el(t,x,p){var e=d.createElement(t);if(x)e.textContent=x;if(p)p.appendChild(e);return e}
function save(v){try{localStorage.setItem("lang",v)}catch(e){}}
var lang="en";try{lang=localStorage.getItem("lang")||"en"}catch(e){}
function t(en,ur){return lang=="ur"?ur:en}
function media(id,list,n){var b=$(id);if(!b)return;b.textContent="";
  if(list.length)list.forEach(function(s){var i=el("img","",b);i.src=s;i.loading="lazy";i.alt="LeemCut"});
  else for(var k=0;k<n;k++)el("div",t("Preview coming soon","تصویر جلد آ رہی ہے"),b)}
function render(){
  d.documentElement.lang=lang;d.documentElement.dir=lang=="ur"?"rtl":"ltr";
  d.querySelectorAll("[data-ur]").forEach(function(e){
    if(e.dataset.en==null)e.dataset.en=e.textContent;e.textContent=t(e.dataset.en,e.dataset.ur)});
  $("lang").textContent=t("اردو","English");
  d.querySelectorAll(".apk").forEach(function(a){a.href=c.apkUrl});
  d.querySelectorAll(".meta").forEach(function(e){e.textContent=t("Version ","ورژن ")+c.version+" | "+c.size+" | Android"});
  if($("phones"))$("phones").textContent=c.minAndroid?t("Android "+c.minAndroid+" and newer.","اینڈرائیڈ "+c.minAndroid+" اور اس سے نئے فون۔"):t("Android phones. The minimum version will be listed here.","اینڈرائیڈ فون۔ کم از کم ورژن یہاں لکھا جائے گا۔");
  if($("offline"))$("offline").textContent=t(c.offline.en||"Details coming soon.",c.offline.ur||"تفصیل جلد آ رہی ہے۔");
  media("shots",c.screenshots,4);media("temps",c.templates,4);
  var s=$("social");s.textContent="";for(var n in c.socials)if(c.socials[n]){var a=el("a",n,s);a.href=c.socials[n];a.rel="noopener"}
  var m=$("methods");if(m){m.textContent="";c.donate.forEach(function(x){if(!x.number)return;
    var r=el("div","",m);r.className="box";el("h3",x.name,r);if(x.title)el("p",x.title,r);el("p",x.number,r).dir="ltr";
    var b=el("button",t("Copy number","نمبر کاپی کریں"),r);b.onclick=function(){navigator.clipboard.writeText(x.number).then(function(){b.textContent=t("Copied","کاپی ہو گیا")})}});
    if(!m.children.length)el("p",t("Payment details will be added soon.","ادائیگی کی تفصیل جلد شامل ہوگی۔"),m)}
}
$("lang").onclick=function(){lang=lang=="en"?"ur":"en";save(lang);render()};
render();
})();
