// Render original Journal diagrams. Run from the project root with node scripts/journal-art.mjs.
import sharp from "sharp";
import articles from "../src/data/articles.json" with { type: "json" };

const posts = [
  "top-10-ui-ux-terms-every-designer-should-know",
  "designing-for-accessibility-a-practical-guide-for-ui-ux-designer",
  "10-practical-ways-to-use-ai-in-daily-life",
  "how-small-businesses-can-integrate-ai-affordably",
  "figma-for-beginners-complete-guide",
  "roadmap-to-becoming-a-successful-freelancer",
  "the-rise-of-short-form-video-marketing",
  "how-to-start-career-in-ui-ux-design-with-no-experience",
  "best-free-and-paid-tools-for-ui-ux-designers",
  "mern-stack-vs-mean-stack-which-one-is-better",
  "why-developers-are-moving-from-react-to-next-js",
  "building-your-first-mern-stack-project-step-by-step",
  "product-designing-from-idea-to-user-experience",
  "marketing-and-branding-explained",
  "project-management-explained",
  "top-ai-skills-you-should-learn",
  "ai-vs-human-decision-making-in-business",
  "product-marketing-without-investment-for-beginners",
  "website-ranking-on-google-free-platforms",
  "how-mobile-apps-are-developed-step-by-step",
  "booking-recovery",
  "website-project-brief"
].map(slug => articles.find(post => post.slug === slug));
const themes = [
  ["#22215a","#d5d1ff","#ff805a"], ["#c5eadd","#143730","#16846a"],
  ["#ffe4bc","#452022","#ef492a"], ["#173c39","#c9f1bb","#ffca65"],
  ["#d8d8ff","#312477","#6450dd"], ["#492136","#ffded9","#fe7851"],
];
const ink = "#191b22", white = "#fffdf8";
function diagram(i, accent, second) {
  const box=(x,y,w,h,c,r=16)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const point=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const line=(x,y,u,v,c=ink,w=8)=>`<path d="M${x} ${y} L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const each=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join("");
  const frame=box(4,62,420,303,ink,24)+box(0,50,420,303,white,24)+each(3,j=>point(32+22*j,78,6,j?ink:accent))+line(0,102,420,102,ink,3);
  const check=(x,y)=>point(x,y,26,accent)+line(x-11,y,x-2,y+10,white,5)+line(x-2,y+10,x+13,y-10,white,5);
  const card=box(42,12,328,394,ink,22)+box(33,1,328,394,white,22)+box(68,43,154,24,ink);
  const cursor=(x,y)=>`<path transform="translate(${x} ${y})" d="M0 0L35 120L55 74L100 50Z" fill="${ink}" stroke="white" stroke-width="6"/>`;
  const rows=each(4,j=>line(74,114+j*58,260-(j%2)*55,114+j*58,ink,11));
  const chip=(x,y,c)=>box(x,y,112,77,c,16)+point(x+56,y+38,13,white);
  const network=line(84,83,210,210)+line(84,337,210,210)+line(210,210,338,210)+chip(28,45,ink)+chip(28,299,ink)+chip(154,172,accent)+chip(282,172,ink);
  const phone=box(90,0,230,424,ink,36)+box(102,12,206,399,white,26)+box(166,25,74,10,ink);
  const bars=each(5,j=>box(56+j*66,320-32*(j+1),42,32*(j+1),j===4?accent:ink,7));
  const star=(x,y,c)=>each(6,j=>`<g transform="translate(${x} ${y}) rotate(${j*30})">${box(-11,-83,22,166,c)}</g>`);
  const calendar=each(15,j=>box(38+(j%5)*72,137+Math.floor(j/5)*65,56,46,j===8?accent:"#dcdce6",9));
  const doc=card+rows+box(70,327,171,35,accent);
  const magnify=point(273,207,91,ink)+point(273,207,75,white)+line(331,270,406,349,ink,23);
  return [
    frame+calendar+cursor(275,220),
    frame+box(33,145,353,90,accent,10)+box(40,152,339,76,white,5)+line(62,189,218,189)+check(337,189)+box(35,270,157,48,ink),
    card+rows+each(4,j=>check(295,115+j*58)),
    network+check(388,172),
    frame+box(59,156,290,131,accent)+each(4,j=>box(50+j%2*290,147+Math.floor(j/2)*131,18,18,ink,1))+cursor(282,248),
    doc+check(314,341),
    phone+box(119,57,172,251,accent)+`<path d="M181 138v88l77-44z" fill="white"/>`+line(134,344,275,344)+point(222,344,12,accent),
    frame+box(30,136,165,177,ink)+star(112,224,accent)+each(3,j=>line(225,163+j*40,380-j*20,163+j*40,ink,10)),
    each(3,j=>`<g transform="rotate(${j*24-24} 208 334)">${box(140,5,132,402,ink,28)+box(148,13,116,386,[white,second,accent][j],21)+point(206,336,16,ink)+each(5,k=>line(150,55+32*k,176+k%2*20,55+32*k,ink,4))}</g>`),
    frame+each(2,j=>box(33+j*189,134,161,182,j?accent:ink)+each(3,k=>line(60+j*189,174+k*40,155+j*189-k*20,174+k*40,white,8))),
    frame+line(200,102,200,352,ink,3)+star(102,225,accent)+each(3,j=>box(225,145+j*60,160-j*23,29,ink)),
    network+cursor(185,207),
    frame+box(32,131,144,188,ink)+point(104,210,43,accent)+line(103,209,103,283,white,6)+line(103,253,127,235,white,6)+line(207,164,370,164)+line(207,202,315,202)+box(207,256,157,51,accent)+cursor(301,281),
    frame+star(125,224,accent)+star(305,224,ink),
    frame+each(4,j=>box(27+j*46,137+49*j,163,28,j%2?accent:ink)),
    each(4,j=>box(25+j*99,335-75*j,85,65+75*j,j===3?accent:ink,9))+star(102,114,white),
    doc+magnify+check(273,207),
    frame+bars+cursor(311,181),
    frame+each(3,j=>line(34,153+56*j,290-22*j,153+56*j))+magnify+line(226,209,321,209,accent,14),
    phone+each(3,j=>box(123,70+j*91,162,74,j===1?accent:ink,12))+check(266,335),
    frame+calendar+line(259,208,280,238,white,6)+line(280,208,259,238,white,6)+check(341,288),
    doc+line(240,298,397,141,ink,28)+line(252,286,398,140,accent,14)
  ][i];
}
const labels = [
  "UI/UX|terms", "Accessible|forms", "Everyday|AI", "Small teams,|useful AI", "First Figma|prototype", "Freelance|scope",
  "Short-form|video", "Your first|case study", "Free UX|tools", "MERN or|MEAN?", "React or|Next.js?", "Build a|task app",
  "Product|design", "Brand &|marketing", "Website|planning", "AI skills|roadmap", "Human|review", "Organic|marketing",
  "Search|visibility", "Mobile app|design", "Booking|recovery", "A website|brief"
];
const escapeText=s=>s.replaceAll("&","&amp;");
async function build(){
  for (const [i,label] of labels.entries()) {
    const [bg,fg,accent]=themes[(i*5+Math.floor(i/6))%6];
    const [a,b]=label.split("|");
    const svg=`<svg width="1260" height="720" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${bg}"/>
      <g fill="${fg}" font-family="Arial, sans-serif">
      <text x="76" y="108" font-size="22" font-weight="bold" letter-spacing="4">SHIVAM  /  JOURNAL</text>
      <text x="70" y="355" font-weight="bold" font-size="${a.length>10?93:105}" letter-spacing="-4">${escapeText(a)}</text>
      <text x="70" y="461" font-weight="bold" font-size="${b.length>9?92:105}" letter-spacing="-4">${escapeText(b)}</text>
      <path d="M76 602h500" stroke="${fg}" stroke-width="2" opacity=".55"/>
      <text x="76" y="650" font-size="26">${escapeText(posts[i].category)}</text>
      <circle cx="937" cy="363" r="277" fill="${fg}" opacity=".11"/>
      <g transform="translate(739,157) rotate(${i%2?5:-5} 210 210)">${diagram(i,accent,fg)}</g>
      </g></svg>`;
    await sharp(Buffer.from(svg)).webp({quality:85}).toFile("public/images/journal/"+posts[i].slug+"-v2.webp");
  }
}
build().catch(error=>{console.error(error);process.exitCode=1});
