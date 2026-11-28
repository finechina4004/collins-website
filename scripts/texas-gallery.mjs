/* Minimal Texas gallery. One screen at a time; accessible links; original photographs. */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const galleryStyles = readFileSync(new URL('../public/texas-gallery.css', import.meta.url));
const galleryVersion = createHash('sha256').update(galleryStyles).digest('hex').slice(0, 12);
const contactStyles = readFileSync(new URL('../public/texas-contact.css', import.meta.url));
const contactVersion = createHash('sha256').update(contactStyles).digest('hex').slice(0, 12);
const wallpaperStyles = readFileSync(new URL('../public/dfw-wallpapers.css', import.meta.url));
const wallpaperVersion = createHash('sha256').update(wallpaperStyles).digest('hex').slice(0, 12);
const designStyles = readFileSync(new URL('../public/texas-design.css', import.meta.url));
const designVersion = createHash('sha256').update(designStyles).digest('hex').slice(0, 12);
const portfolioStyles = readFileSync(new URL('../public/portfolio-wallpaper.css', import.meta.url));
const portfolioVersion = createHash('sha256').update(portfolioStyles).digest('hex').slice(0, 12);

export function applyGalleryEdition(pages){
 const e=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const decode=s=>s.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
 const link=(label,href)=>`<a href="${e(href)}">${e(label)}</a>`;
 const actions=(...links)=>links.length?`<div class="gallery-actions">${links.join("")}</div>`:"";
 const back=(href="#main",label="Back")=>`<a class="gallery-back" href="${e(href)}">← ${e(label)}</a>`;
 const d="/assets/dfw/";
 const artworks={
  dallas:{src:"/assets/collins-home-sunset.png",alt:"Backyard pool design inspiration with the Dallas skyline",credit:"Dallas skyline · Design inspiration",pos:"58% center",mobile:"64% center",grade:"none"},
  pegasus:{src:d+"magnolia-pegasus-collins.webp",alt:"Black-and-white Dallas skyline with the Magnolia Pegasus and an added Collins rooftop sign",credit:"Magnolia Pegasus · Dallas · Collins edit",pos:"51% top",mobile:"52% top",grade:"none",layout:"dfw-wallpaper pegasus"},
  stadium:{src:d+"arlington-fireworks-collins.webp",mobileSrc:d+"arlington-fireworks-collins-mobile.webp",alt:"Fireworks over Arlington Stadium with Collins Pools across the outfield wall",credit:"Arlington Stadium · Collins edit",pos:"50% 43%",mobile:"center",grade:"none",layout:"portrait-print"},
  tex:{src:d+"big-tex-collins.webp",mobileSrc:d+"big-tex-collins-mobile.webp",alt:"Vintage Big Tex at the State Fair of Texas with an added vertical Collins sign",credit:"Big Tex · State Fair of Texas · Collins edit",pos:"50% 39%",mobile:"center",grade:"none",layout:"portrait-print"},
  southfork:{src:d+"southfork-ranch-collins.webp",mobileSrc:d+"southfork-ranch-collins-mobile.webp",alt:"Southfork Ranch house and entrance arch with Collins lettering on the pasture",credit:"Southfork Ranch · Parker · Collins edit",pos:"53% 52%",mobile:"center",grade:"none",layout:"dfw-wallpaper southfork"},
  sixflags:{src:d+"six-flags-collins.webp",alt:"Black-and-white Six Flags entrance with a marquee edited to read Welcome to Collins Custom Pools & Backyards, Summer Never Closes",credit:"Six Flags Over Texas · Collins edit",pos:"55% 50%",mobile:"center",grade:"none",layout:"portrait-print"},
  // Denton Chamber of Commerce Collection: https://texashistory.unt.edu/ark:/67531/metadc1996991/
  contact:{src:d+"campus-theatre-collins.webp",alt:"Denton's Campus Theatre at dusk with its vertical green neon sign edited to read Collins",credit:"Campus Theatre · Denton, Texas",pos:"30% 75%",mobile:"38% 65%",grade:"none",layout:"campus-contact"}
 };
 const serviceArt=(id,alt,credit,pos="center")=>({
  src:d+"vintage-"+id+"-desktop.webp",
  mobileSrc:d+"vintage-"+id+"-mobile.webp",
  alt,credit,pos,mobile:pos,grade:"none",layout:"vintage-service",mobileMedia:"(max-width: 700px)"
 });
 const picture = (art, detail, className="wallpaper") => {
  const image = `<img src="${e(art.src)}" alt="${e(art.alt)}" ${detail ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">`;
  const mobile = art.mobileSrc ? `<source media="${e(art.mobileMedia || "(orientation: portrait)")}" srcset="${e(art.mobileSrc)}">` : "";
  const wide = art.wideSrc ? `<source media="(min-aspect-ratio: 3/2)" srcset="${e(art.wideSrc)}">` : "";
  return `<picture class="${className}">${mobile}${wide}${image}</picture>`;
 };
 const frame = (art, title, sub, links, {id="", detail=false, extra="", credit=art.credit, backLink=""} = {}) =>
  `<section${id ? ` id="${e(id)}" tabindex="-1"` : ""} class="gallery-frame ${detail ? "gallery-detail" : "gallery-home"}${art.layout ? " " + art.layout : ""}" style="--position:${art.pos};--mobile-position:${art.mobile};--grade:${art.grade}">${picture(art, detail)}<div class="gallery-copy"><div>${backLink ? back(backLink) : ""}<h1>${e(title)}</h1>${sub ? `<p>${e(sub)}</p>` : ""}${extra}${actions(...links)}</div>${credit ? `<p class="gallery-caption">${e(credit)}</p>` : ""}</div></section>`;
 const draftingRoom = {
  src:d+"vintage-design-desktop.webp",
  mobileSrc:d+"vintage-design-mobile.webp",
  mobileMedia:"(max-width: 700px)",
  alt:"Architects at drawing boards with a scale model in an Austin drafting room in 1960",
  source:"https://texashistory.unt.edu/ark:/67531/metapth1011262/"
 };
 const design = `<section class="design-hero" aria-labelledby="design-title">
  <div class="design-plan">
    ${picture(draftingRoom,false,"design-photo")}
  </div>
  <div class="design-copy">
    <div><h1 id="design-title">Design</h1><p>Your backyard, designed around you.</p>${actions(link("Start designing","/contact"),link("Find inspiration","/work#albums"))}</div>
    <a class="design-credit" href="${e(draftingRoom.source)}">Dewey G. Mears · Austin, 1960<br>Austin History Center</a>
  </div>
 </section>`;
 const work=pages.get("work.html");
 const cards=[...work.matchAll(/<a href="(\/albums\/[^"]+)"[^>]*data-album-slug="[^"]+"[^>]*>([\s\S]*?)<\/a>/g)].map(m=>{
  const src=m[2].match(/<img src="([^"]+)"/)?.[1],alt=m[2].match(/<img[^>]*alt="([^"]*)"/)?.[1],name=m[2].match(/<h3>([\s\S]*?)<\/h3>/)?.[1];
  if(!src||alt===undefined||!name)throw Error("Invalid album cover "+m[1]);
  return {url:m[1],src,alt,name};
 });
 if(cards.length!==8)throw Error("Expected all eight album covers");
 // 1908 postcard scan, U.S. public domain:
 // https://commons.wikimedia.org/wiki/File:Chute_the_Chutes_Oak_Cliff_Dallas_Texas_(Postcard_-_Lake_Cliff_Park).jpg
 const index=`<section class="gallery-frame gallery-detail album-index" id="albums" tabindex="-1">
   <picture class="wallpaper"><img src="${d}lake-cliff-water-chute-1908.webp" alt="" loading="lazy" decoding="async"></picture>
   <div class="album-index-inner">
    <div class="album-index-header"><h1>Our work.</h1>${back()}</div>
    <div class="album-index-grid">${cards.map(c=>`<a href="${c.url}"><img src="${c.src}" alt="${c.alt}" loading="lazy" decoding="async"><span>${c.name}</span></a>`).join("")}</div>
    <p class="album-index-credit">Lake Cliff Park · Oak Cliff, Dallas · 1908</p>
   </div>
  </section>`;
 const service=(id,alt,credit,title,sub,pos)=>frame(serviceArt(id,alt,credit,pos),title,sub,[link("See Collins projects","/work#albums"),link("Contact","/contact")],{id,detail:true,backLink:"#main"});
 const steps=`<ol class="gallery-process"><li><strong>Meet.</strong><p>Walk the yard.</p></li><li><strong>Design.</strong><p>Scope, price and permits.</p></li><li><strong>Build.</strong><p>Excavation through finishes.</p></li><li><strong>Swim.</strong><p>Startup and walkthrough.</p></li></ol>`;
 const home=pages.get("index.html");
 const legacy=home.match(/<script>\(\(\)=>\{const m=\{[\s\S]*?<\/script>/)?.[0]?.replace("'#project':'#contact'","'#project':'/contact'").replace("'#work':'/work'","'#work':'/work'")||"";
 const definitions={
  "index.html":frame(artworks.dallas,"Stay out past sunset.","Custom pools & complete backyards. North DFW.",[link("Our work","/work#albums"),link("Start a project","/contact")],{id:"backyard"})+legacy,
  "about.html":frame(artworks.pegasus,"Texas raised.","Family-owned in Aubrey. Decades of pool-building experience.",[link("Meet us","/contact"),link("Our work","/work#albums")]),
  "services.html":frame(artworks.stadium,"Home field. Every season.","",[link("Custom pools","#custom-pools"),link("Complete backyards","#complete-backyards"),link("Spas & remodels","#spas-and-remodels")])+
  service("custom-pools","A swimmer diving into a backyard pool","Joe Scherschel · LIFE, 1960","Custom pools.","Designed for your home and the way you live.","center 55%")+
  service("complete-backyards","A curving pool, brick patio and warmly lit covered lounge at dusk","Covered patio and pools · 1960","Complete backyards.","Patios, kitchens, pergolas, turf, fire features, saunas and courts.","center 48%")+
  service("spas-and-remodels","A round wooden hot tub built into a backyard deck","Vintage redwood hot tub","Spas & remodels.","A new finish, an added spa or a whole new look.","center 64%"),
  "design.html":design,
  "process.html":frame(artworks.tex,"Right this way.","",[link("Our process","#chapter-content")])+frame(artworks.tex,"From dirt to water.","",[link("Start a project","/contact")],{id:"chapter-content",detail:true,extra:steps,backLink:"#main",credit:""}),
  "work.html":frame(artworks.southfork,"Life out back.","",[link("Explore projects","#albums")])+index,
  "financing.html":frame(artworks.sixflags,"Plan for summer.","Let's talk budget. Financing provider not yet announced.",[link("Contact us","/contact")]),
  "contact.html":frame(artworks.contact,"Howdy.","Aubrey, Texas · Denton County",[link("469-500-7713","tel:+14695007713"),link("Text us","sms:+14695007713"),link("info@collinscustompools.com","mailto:info@collinscustompools.com")])
 };
 const wallpapers = {
  'about.html': artworks.pegasus,
  'work.html': artworks.southfork,
 };
 function page(file,body){
  let html=pages.get(file);
  if(!html||!html.includes('<main id="main">'))throw Error("Missing main "+file);
  html=html.replace(/<body(?:\s[^>]*)?>/,'<body class="collins-gallery">').replace(/<main id="main">[\s\S]*?<\/main>/,()=>`<main id="main" tabindex="-1">${body}</main>`).replace(/<footer class="site-footer">[\s\S]*?<\/footer>/,"").replace(/<dialog class="photo-viewer"[\s\S]*?<\/dialog>/,"").replace(/<script src="\/gallery\.js[^"]*"[^>]*><\/script>/,"").replace("</head>",`  <link rel="stylesheet" href="/texas-gallery.css?v=${galleryVersion}">\n</head>`);
  if(file==='index.html')html=html.replace(/(<meta property="og:image" content=")[^"]+"/,'$1https://collinscustompools.com/assets/collins-home-sunset.png"').replace(/(<meta property="og:image:alt" content=")[^"]+"/,'$1Backyard pool design inspiration with the Dallas skyline at sunset"');
  if (file === 'design.html') html = html.replace('class="collins-gallery"', 'class="collins-gallery design-page"');
  const featuredPhoto = file === 'contact.html' ? artworks.contact : file === 'design.html' ? draftingRoom : wallpapers[file];
  if (featuredPhoto) {
   html = html
    .replace(/(<meta property="og:image" content=")[^"]+"/, `$1https://collinscustompools.com${e(featuredPhoto.src)}"`)
    .replace(/(<meta property="og:image:alt" content=")[^"]+"/, `$1${e(featuredPhoto.alt)}"`);
   const stylesheet = file === 'contact.html'
    ? `/texas-contact.css?v=${contactVersion}`
    : file === 'design.html'
     ? `/texas-design.css?v=${designVersion}`
     : `/dfw-wallpapers.css?v=${wallpaperVersion}`;
   html = html.replace('</head>', `  <link rel="stylesheet" href="${stylesheet}">\n</head>`);
  }
  if (file === 'work.html') {
   html = html.replace('</head>', `  <link rel="stylesheet" href="/portfolio-wallpaper.css?v=${portfolioVersion}">\n</head>`);
  }
  pages.set(file,html);
 }
 for(const [file,body] of Object.entries(definitions))page(file,body);
 for(const [file,html] of [...pages]){
  if(!file.startsWith("albums/")||!file.endsWith(".html"))continue;
  const title=html.match(/<header class="album-intro">\s*<div><h1>([\s\S]*?)<\/h1>/)?.[1];
  const photos=[...html.matchAll(/<a class="photo-open"[^>]*>[\s\S]*?<\/a>/g)].map(m=>{
   const t=m[0];return {id:t.match(/data-photo="(\d+)"/)?.[1],src:t.match(/<img src="([^"]+)"/)?.[1],alt:t.match(/<img[^>]*alt="([^"]*)"/)?.[1],caption:t.match(/data-caption="([^"]*)"/)?.[1]};
  });
  if(!title||!photos.length||photos.some(p=>!p.id||!p.src||p.alt===undefined||p.caption===undefined))throw Error("Invalid album "+file);
  page(file,photos.map((p,i)=>`<section class="album-photo${i===0?" album-first":""}" id="photo-${p.id}" tabindex="-1" aria-label="${e(decode(title))}, photograph ${i+1} of ${photos.length}"><div class="album-picture"><img src="${p.src}" alt="${p.alt}" ${i===0?'fetchpriority="high"':'loading="lazy"'} decoding="async"></div><div class="gallery-controls"><div><h1>${title}</h1><p class="photo-description">${p.caption}</p></div><div class="album-navigation">${back("/work#albums","All projects")}<a href="#photo-${photos[(i+photos.length-1)%photos.length].id}" aria-label="Previous photograph">← Prev</a><span>${i+1} / ${photos.length}</span><a href="#photo-${photos[(i+1)%photos.length].id}" aria-label="Next photograph">Next →</a></div></div></section>`).join(""));
 }
}
