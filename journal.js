const main = document.getElementById("main");
const siteName = "Free Crochet Patterns | Crochet Ideas";
const pages = {
about:["About Crochet Ideas","Crochet Ideas is a small pattern journal built around the way you learn at the worktable. Each project pairs a written pattern in US terminology with a closer look at the fabric, plus ways to adjust the size and finish."],
privacy:["Privacy Policy","Category filters run in your browser. The English edition loads its photographs and styles from the site itself. Your hosting provider may record technical request information. If you use the email link, your email provider handles the message."],
terms:["Terms of Use","You are welcome to use these patterns for personal crochet projects. Yarn, hook size and individual tension affect the finished dimensions. Make a sample before committing your yarn to a fitted project."],
contact:["Contact","Have a question about a pattern? Include the project title, the row or round, and the stitch count you have on your hook. <a href='mailto:contact@carolynadamsulo-creator.github.io'>Email Crochet Ideas</a>."]
};
let category = "All";
function filterCards(){
  for(const button of main.querySelectorAll("[data-filter]")) button.setAttribute("aria-pressed",button.dataset.filter===category);
  for(const card of main.querySelectorAll("[data-category]")) card.hidden=category!=="All" && category!==card.dataset.category;
}
function home(){
  main.innerHTML = `<section class="hero"><div class="copy"><p class="label">The crochet journal</p><h1>Free crochet<br><i>patterns.</i></h1><p>From a first square of moss stitch to a market bag that folds into your pocket. Find your next piece, one row at a time.</p><a class="action" href="#patterns">Explore the patterns ↓</a></div><img class="cover" src="./assets/worktable.png" alt="Crochet yarn and a hook on sunlit linen"></section><section class="collection" id="patterns" tabindex="-1"><div class="collection-head"><h2>The pattern shelf</h2><div class="filters" role="group" aria-label="Filter patterns">${["All","Home","Accessories"].map(x=>`<button class="filter" data-filter="${x}">${x}</button>`).join("")}</div></div><div class="grid">${posts.map(p=>`<article class="card" data-category="${p.category}"><a href="#${p.id}"><img loading="lazy" src="${p.image}" alt="${p.alt}"><p class="label">${p.category} · ${p.stitch}</p><h3>${p.title} ↗</h3></a><details><summary>Project notes</summary>${p.excerpt}</details><time>${p.date}</time></article>`).join("")}</div></section>`;
  main.querySelector(".filters").onclick=e=>{if(e.target.dataset.filter){category=e.target.dataset.filter;filterCards()}};
  filterCards();
}
function route(focus=false){
  const id=location.hash.slice(1);
  const archiveRoutes = ["sac-filet-au-crochet","carres-granny-fleuris","bouquet-de-fleurs-au-crochet","dessous-de-verre-au-crochet","lapin-amigurumi","pochette-rayee-au-crochet","granny-square-market-tote","crochet-daisy-coasters"];
  if (archiveRoutes.includes(id)) { location.replace("./fr.html#"+id); return; }
  document.title=siteName;
  if(["","patterns","home","main"].includes(id)){
    home();
    if(id==="patterns"){const shelf=document.getElementById(id);shelf.focus({preventScroll:true});shelf.scrollIntoView();return}
  }else{
    const p=posts.find(p=>p.id===id||p.alias===id);
    const [title,body]=p?[p.title,p.content]:Object.hasOwn(pages,id)?pages[id]:["Page not found","Browse the pattern shelf to find your project."];
    document.title=title+" | Crochet Ideas";
    main.innerHTML=`<article class="reading"><a href="#patterns">← Pattern shelf</a><p class="label">${p?p.category+" · "+p.stitch:"Crochet Ideas"}</p><h1>${title}</h1>${p?`<time>${p.date}</time><img src="${p.image}" alt="${p.alt}">`:""}<section>${p?body:"<p>"+body+"</p>"}</section></article>`;
  }
  if(focus)main.focus({preventScroll:true});
  window.scrollTo(0,0);
}
document.querySelector(".skip").onclick=e=>{e.preventDefault();main.focus()};
window.addEventListener("hashchange",()=>route(true));route();

