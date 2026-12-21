/* Shared bilingual and theme controls; no dependencies. */
(function(){
  var root=document.documentElement;
  function read(key,fallback){try{return localStorage.getItem(key)||fallback}catch(e){return fallback}}
  function save(key,value){try{localStorage.setItem(key,value)}catch(e){}}
  function setLanguage(lang,persist){
    if(lang!=="vi")lang="en";
    root.dataset.language=lang;root.lang=lang;
    if(persist)save("nhta-language",lang);
    document.querySelectorAll("[data-set-language]").forEach(function(el){el.setAttribute("aria-pressed",String(el.dataset.setLanguage===lang))});
  }
  function setTheme(theme,persist){
    if(theme!=="dark")theme="light";
    root.dataset.theme=theme;
    if(persist)save("nhta-theme",theme);
    document.querySelectorAll("[data-theme-toggle]").forEach(function(el){
      el.setAttribute("aria-pressed",String(theme==="dark"));
      var glyph=el.querySelector("[data-theme-glyph]");if(glyph)glyph.textContent=theme==="dark"?"☀":"☾";
    });
  }
  setLanguage(read("nhta-language","en"),false);
  setTheme(read("nhta-theme","light"),false);
  document.addEventListener("DOMContentLoaded",function(){
    setLanguage(root.dataset.language,false);setTheme(root.dataset.theme,false);
    document.querySelectorAll("[data-set-language]").forEach(function(el){el.addEventListener("click",function(){setLanguage(el.dataset.setLanguage,true)})});
    document.querySelectorAll("[data-theme-toggle]").forEach(function(el){el.addEventListener("click",function(){setTheme(root.dataset.theme==="dark"?"light":"dark",true)})});
    var filters=document.querySelectorAll("[data-filter]");
    filters.forEach(function(el){el.addEventListener("click",function(){
      var kind=el.dataset.filter;
      filters.forEach(function(other){other.setAttribute("aria-pressed",String(other===el))});
      document.querySelectorAll(".all-projects [data-category]").forEach(function(card){card.hidden=kind!=="all"&&card.dataset.category!==kind});
    })});
    var print=document.querySelector("[data-print]");if(print)print.addEventListener("click",function(){window.print()});
  });
})();
