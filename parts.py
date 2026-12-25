# Shared pieces: icons, pictures, keys, header and footer
import json, re
SITE = 'https://mym.nexlyr.solutions'
# class f = the soft gold fill behind the line work
I = dict(
 live='<rect class="f" x="9" y="13" width="30" height="18"/><rect x="5" y="9" width="38" height="26" rx="4"/><path d="M9 13h30v18H9z"/><path class="s" d="M21 17l8 5-8 5z"/><path d="M24 35v5M15 41h18"/><path d="M36 28h.1"/>',
 paper='<path class="f" d="M12 5h17l8 8v30H12z"/><path d="M12 5h17l8 8v30H12z"/><path d="M29 5v8h8"/><path d="M18 20h13M18 26h13M18 32h8"/><path class="s" d="M33 32l2 3-6 6-3 .8.8-3z"/>',
 test='<rect class="f" x="9" y="8" width="30" height="35" rx="4"/><rect x="9" y="8" width="30" height="35" rx="4"/><path class="s" d="M18 5h12v7H18z"/><path d="M15 20l2.5 2.5 4.5-5M15 31l2.5 2.5 4.5-5M27 20h7M27 31h7"/>',
 mark='<path class="f" d="M9 6h22v36H9z"/><path d="M30 12V6H9v36h22v-9"/><path d="M14 14h11M14 20h8M14 26h5"/><path class="s" d="M24 31l1.5-6L38 12.5l4.5 4.5L30 29.5z"/><path d="M35 15.5l4.5 4.5"/>',
 rec='<circle class="f" cx="24" cy="24" r="18"/><circle cx="24" cy="24" r="18"/><circle cx="24" cy="24" r="13.5"/><path d="M24 14v10l7 4"/><path d="M24 6v3M24 39v3M6 24h3M39 24h3"/><circle class="s" cx="24" cy="24" r="1.8"/>',
 lms='<path class="f" d="M24 12c-5-4-11-4-18-3v28c7-1 13-1 18 3 5-4 11-4 18-3V9c-7-1-13-1-18 3z"/><path d="M24 12c-5-4-11-4-18-3v28c7-1 13-1 18 3 5-4 11-4 18-3V9c-7-1-13-1-18 3z"/><path d="M24 12v28"/><path d="M11 16c3-.3 6 0 8.5 1.200M11 22c3-.3 6 0 8.5 1.200M11 28c3-.3 6 0 8.5 1.200"/><path class="s" d="M31 9.300v12l3-2.400 3 2.100V8.600z"/>',
 ai='<path class="f" d="M9 5h21l8 8v30H9z"/><path d="M38 24V13l-8-8H9v38h16"/><path d="M30 5v8h8"/><path d="M15 17h9M15 23h12M15 29h7"/><path class="s" d="M35 27l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
 stu='<path class="f" d="M3 18L24 8l21 10-21 10z"/><path d="M3 18L24 8l21 10-21 10z"/><path d="M12 23v10c7 6 17 6 24 0V23"/><path d="M24 18l17 5v10"/><path class="s" d="M39 33h4l1 7h-6z"/>',
 par='<path class="f" d="M24 4l17 6v13c0 11-8 17-17 21C15 40 7 34 7 23V10z"/><path d="M24 4l17 6v13c0 11-8 17-17 21C15 40 7 34 7 23V10z"/><circle cx="20" cy="17" r="4.5"/><path d="M12 31c0-10 16-10 16 0"/><circle class="s" cx="31" cy="22" r="3"/><path d="M28.5 29c3-3 7.5-1.5 7.5 2"/>',
 plan='<rect class="f" x="6" y="9" width="36" height="33" rx="4"/><rect x="6" y="9" width="36" height="33" rx="4"/><path d="M6 19h36M16 5v8M32 5v8"/><path d="M13 26h4M22 26h4M13 34h4"/><path class="s" d="M27 33l4 4 7-8"/>',
 att='<circle class="f" cx="19" cy="15" r="7"/><circle cx="19" cy="15" r="7"/><path d="M5 41c0-17 28-17 28 0z"/><path class="s" d="M32 20l4 4 8-9"/>',
 pan='<rect class="f" x="5" y="7" width="38" height="28" rx="4"/><rect x="5" y="7" width="38" height="28" rx="4"/><path d="M12 28v-6M20 28V16M28 28v-9M36 28V13"/><path class="s" d="M12 17l8-5 8 4 8-7"/><path d="M24 35v6M15 42h18"/>',
 home='<path class="f" d="M11 20v21h26V20L24 9z"/><path d="M5 23L24 7l19 16"/><path d="M11 19v22h26V19"/><path class="s" d="M20 41V29h8v12z"/><path d="M33 14V8h4v9"/>',
 note='<path class="f" d="M10 5h28v38H10z"/><path d="M10 5h28v38H10z"/><path d="M16 5v38"/><path d="M21 14h12M21 21h12M21 28h7"/><path class="s" d="M30 33h5v10l-2.5-2-2.5 2z"/>',
 fee='<rect class="f" x="4" y="13" width="36" height="22" rx="3"/><rect x="4" y="13" width="36" height="22" rx="3"/><path d="M9 9h32a3 3 0 0 1 3 3v18"/><circle class="s" cx="22" cy="24" r="5"/><path d="M10 19v10M34 19v10"/><path d="M22 21.5v5"/>',
 book='<path class="f" d="M10 6h25a4 4 0 0 1 4 4v32H14a4 4 0 0 1-4-4z"/><path d="M10 6h25a4 4 0 0 1 4 4v32H14a4 4 0 0 1-4-4z"/><path d="M10 38a4 4 0 0 1 4-4h25"/><path d="M16 6v28"/><path class="s" d="M27.5 12l1.900 3.900 4.300.6-3.100 3 .7 4.200-3.8-2-3.8 2 .7-4.200-3.100-3 4.300-.6z"/>',
 pic='<rect class="f" x="5" y="8" width="38" height="32" rx="4"/><rect x="5" y="8" width="38" height="32" rx="4"/><path d="M5 34l11-12 8 9 6-6 13 11"/><circle class="s" cx="32" cy="17" r="3.5"/><path d="M10 13h6"/>',
 cup='<path class="f" d="M14 6h20v14a10 10 0 0 1-20 0z"/><path d="M14 6h20v14a10 10 0 0 1-20 0z"/><path d="M14 10H6c0 9 3 12 9 13M34 10h8c0 9-3 12-9 13"/><path d="M24 30v6M17 36h14v6H17z"/><path class="s" d="M24 11l1.600 3.300 3.600.5-2.600 2.5.6 3.5-3.200-1.700-3.200 1.700.6-3.5-2.600-2.5 3.600-.5z"/>',
 play='<rect class="f" x="4" y="9" width="40" height="30" rx="8"/><rect x="4" y="9" width="40" height="30" rx="8"/><path class="s" d="M20 17l11 7-11 7z"/><path d="M10 33h4M36 15h2"/>',
 chat='<path class="f" d="M6 8h32v22H20l-8 8v-8H6z"/><path d="M6 8h32v22H20l-8 8v-8H6z"/><path d="M13 16h18M13 22h12"/><path d="M42 16v22h-5v6l-7-6h-6"/>',
 pawn='<path class="f" d="M17 20h14l-3 4c0 7 2 10 6 14H14c4-4 6-7 6-14z"/><circle class="s" cx="24" cy="12" r="6.5"/><path d="M17 20h14M20 20.5c.5 8-1.5 12-6 17M28 20.5c-.5 8 1.5 12 6 17"/><path d="M12 38h24v5H12z"/>',
 rank='<path class="f" d="M18 14h12v28H18z"/><path d="M18 42V14h12v28M6 42V24h12M30 20h12v22M4 42h40"/><path class="s" d="M24 3l1.5 3 3.300.5-2.400 2.3.6 3.200-3-1.5-3 1.5.6-3.200-2.400-2.3 3.300-.5z"/>',
 bell='<path class="f" d="M12 34V22a12 12 0 0 1 24 0v12l4 4H8z"/><path d="M12 34V22a12 12 0 0 1 24 0v12l4 4H8z"/><path d="M24 6v4M20 42c1.5 2.5 6.5 2.5 8 0"/><circle class="s" cx="35" cy="12" r="4"/>',
 user='<circle class="f" cx="24" cy="17" r="8"/><circle cx="24" cy="17" r="8"/><path d="M8 42c0-20 32-20 32 0z"/>',
 out='<path class="f" d="M8 7h20v34H8z"/><path d="M28 14V7H8v34h20v-7"/><path class="s" d="M35 17l7 7-7 7"/><path d="M18 24h23"/>')
def ic(n): return '<svg class="ic" viewBox="0 0 48 48" aria-hidden="true">' + I[n].replace('/>', ' pathLength="1"/>') + '</svg>'
def i3(n, s=120): return f'<img class="i3" src="img/i3-{n}.webp" width="{s}" height="{s}" alt="" loading="lazy">'
YT = 'https://www.youtube.com/@muhammadyousufmemon687'; IG = 'https://www.instagram.com/muhammadyousufmemon_mym/'
SC = [ # key, title, year, group, text, paper, image size
 ('minar','Minar-e-Pakistan','1940','mov','The Lahore Resolution was passed on this ground in March 1940. The tower was built later to mark it.','Pakistan Studies Paper 1'),
 ('redfort','The Red Fort','1857','mov','Delhi became the centre of the War of Independence when the sepoys turned to the last Mughal emperor, Bahadur Shah Zafar.','Pakistan Studies Paper 1'),
 ('medina','Medina','622','isl','The Hijrah brought the Prophet Muhammad ﷺ to Medina, where the first Islamic community was built.','Islamiyat Paper 1'),
 ('train','The 1947 trains','1947','mov','Partition moved millions of people across the new border, many of them by rail.','Pakistan Studies Paper 1'),
 ('badshahi','Badshahi Mosque','1673','mov','Built in Lahore under Aurangzeb, whose long reign came just before the Mughal decline.','Pakistan Studies Paper 1'),
 ('desert','The wells of Badr','624','isl','The first major battle of Islam was fought in 2 AH beside the wells of Badr.','Islamiyat Paper 1'),
 ('aligarh','The Aligarh Movement','1875','mov','Sir Syed Ahmad Khan founded a school at Aligarh that became the MAO College, and the heart of the movement. This is an artist\'s impression of a college of that time.','Pakistan Studies Paper 1'),
 ('mountain','K2 and the Karakoram','8611','geo','The northern mountains feed the Indus with meltwater. Rivers, relief and climate all begin here. K2 is 8,611 metres high.','Pakistan Studies Paper 2'),
 ('mazar','Mazar-e-Quaid','1948','mov','Quaid-e-Azam Muhammad Ali Jinnah died in September 1948, a year after Pakistan was founded. He is buried in Karachi.','Pakistan Studies Paper 1'),
 ('desk','The written answer','2027','isl','Every event here ends up on one exam sheet. Know it, explain it, and finish on time.','Every paper')]
SD = {k:(t,y,p) for k,t,y,g,x,p in SC}
SZ = dict(minar=(948,650),redfort=(965,663),medina=(1026,657),train=(893,484),badshahi=(999,579),desert=(979,579),aligarh=(722,510),mountain=(983,705),mazar=(1090,657),desk=(942,724))
def pics(n, lazy=' loading="lazy"'):
    w,h = SZ[n]; i = f'<img src="img/art-{n}.webp" alt=""{lazy} width="{w}" height="{h}">'; return i+i
def sk(n): return f'<span class="sk" aria-hidden="true">{pics(n)}</span>'
def art(n, cap=True):
    t,y,p = SD[n]; w,h = SZ[n]
    return f'<figure class="art" style="--r:{w}/{h}"><b class="yr" aria-hidden="true">{y}</b><span class="pic">{pics(n)}</span>' + (f'<figcaption><b>{t}</b><span>{p}</span></figcaption>' if cap else '') + '</figure>'
def key(t, href, icon, cls='', x=''): return f'<a class="btn {cls}" href="{href}"{x}>{ic(icon)}{t}<u></u></a>'
def bigkey(t, sub, href, icon, cls=''): return f'<a class="btn bk {cls}" href="{href}">{ic(icon)}<span><b>{t}</b><small>{sub}</small></span><u></u></a>'
def h(s, a, b, lead='', x=''): return f'<div class="hd"{x}><h2><em class="sc">{s}</em>{a} <i class="ho">{b}</i></h2>' + (f'<p class="lead">{lead}</p>' if lead else '') + '</div>'
def hp(s, a, b, lead, n): return f'<div class="hd pic"><div><h2><em class="sc">{s}</em>{a} <i class="ho">{b}</i></h2><p class="lead">{lead}</p></div>{art(n)}</div>'
def ph(s, a, b, lead, right, x='', cls=''): return f'<section class="ph {cls}"><div class="w"><div class="ht"><h1><em class="sc">{s}</em>{a} <i class="ho">{b}</i></h1><p class="lead">{lead}</p>{x}</div>{art(right) if right in SD else right}</div></section>'
def facts(rows): return '<ul class="facts">' + ''.join(f'<li>{ic(i)}<b data-n>{n}</b><span>{t}</span></li>' for i,n,t in rows) + '</ul>'
def card(n, t, p, tag='', cls='', i=0, href=''):
    e = 'a' if href else 'article'; at = f' href="{href}"' if href else ''
    return f'<{e} class="card up {cls}" style="--i:{i}"{at}>{i3(n)}{tag}<h3>{t}</h3><p>{p}</p></{e}>'
def gh(t): return f'<div class="gh" data-fill aria-hidden="true">{t}</div>'
def faq(i, q, a, o=''): return f'<details{o}><summary>{ic(i)}<span>{q}</span></summary><p>{a}</p></details>'
def crest(n, name): return f'<span class="crest"><img src="img/st-{n}.webp" alt="{name}" loading="lazy" width="380" height="475"></span>'
def play(src, label='Play the voice', cls=''): return f'<button class="play {cls}" data-a="audio/{src}.m4a" aria-label="{label}"><i></i><span class="wv" aria-hidden="true">' + ''.join(f'<s style="--v:{v}"></s>' for v in (.3,.55,.8,.45,1,.7,.35,.6,.95,.5,.75,.4,.85,.6,.3,.7,.5,.9,.4,.6)) + '</span><b>0:00</b></button>'
NAV = [('results','Results'),('gallery','Gallery'),('forte','Forte'),('about','Sir MYM')]
DD = [('courses','fee','Crash course','Fees, papers, exam dates'),('lessons','play','Free lessons','354 videos on YouTube'),('services','lms','Services','Everything that is included'),('ai-check','ai','Paper checker','Marks, comments, model answer'),('student','stu','Student portal','Sign in or open the demo'),('parent','par','Parent portal','Marks, attendance, fees')]
PAWN = '<svg viewBox="0 0 32 40" aria-hidden="true"><path d="M16 3a7 7 0 0 1 4.7 12.200h2.3v3h-3c.3 6.3 1.8 9.8 5.5 13.300h1.5v5H5v-5h1.5C10.200 28 11.700 24.5 12 18.200H9v-3h2.3A7 7 0 0 1 16 3z"/></svg>'
def header(cur):
    c = lambda s: ' aria-current="page"' if s==cur else ''
    q = lambda s,i,t: f'<a href="{s}.html" aria-label="{t}"{c(s)}>{ic(i)}</a>'
    return ('<header class="nav"><button class="mb" id="mb" aria-expanded="false" aria-controls="menu" aria-label="Menu"><i></i><i></i></button><ul class="m" id="menu"><li><button id="pb" aria-expanded="false" aria-controls="dd">Learn</button><div class="dd glass" id="dd">' + ''.join(f'<a href="{s}.html"{c(s)}>{ic(i)}<span><b>{t}</b><small>{d}</small></span></a>' for s,i,t,d in DD) + '</div></li>' + ''.join(f'<li><a href="{s}.html"{c(s)}>{t}</a></li>' for s,t in NAV)
      + '</ul><a class="brand" href="index.html" aria-label="Sir Yousuf Memon, home"><img src="img/lion.webp" width="170" height="266" alt=""></a><div class="qk">' + q('courses','fee','Fees') + q('lessons','play','Free lessons') + q('ai-check','ai','Paper checker') + q('student','stu','Student portal') + q('parent','par','Parent portal')
      + f'</div><button class="sw" id="sw" role="switch" aria-checked="false" aria-label="Dark theme"><i>{PAWN}</i></button>' + key('Register','register.html','pawn','y s') + '<i class="pr"></i></header>'
      + '<nav class="dock" aria-label="Quick links">' + ''.join(f'<a href="{s}.html"{c(s)}>{ic(i)}<span>{t}</span></a>' for s,i,t in [('index','home','Home'),('courses','fee','Fees'),('register','pawn','Join'),('ai-check','ai','Checker'),('student','stu','Portal')]) + '</nav>')
FOOT = f'''<footer class="dark"><div class="w"><div class="t"><a href="forte.html"><img data-logo="dark" src="img/logo-dark.png" width="454" height="188" alt="Forte Institute" loading="lazy"></a><ul><li><a href="courses.html">Fees</a></li><li><a href="results.html">Results</a></li><li><a href="lessons.html">Free lessons</a></li><li><a href="services.html">Services</a></li><li><a href="gallery.html">Sketchbook</a></li><li><a href="ai-check.html">Paper checker</a></li><li><a href="student.html">Student portal</a></li><li><a href="parent.html">Parent portal</a></li><li><a href="register.html">Register</a></li></ul><ul class="so"><li><a href="https://wa.me/923253025031" target="_blank" rel="noopener">0325 3025031</a></li><li><a href="mailto:connectwithforte@gmail.com">Email</a></li><li><a href="{IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="{YT}" target="_blank" rel="noopener">YouTube</a></li></ul></div><ul class="e"><li>Website concept by Nexlyr Solutions, awaiting approval from Sir Yousuf Memon.</li><li><button id="cs">Cookie settings</button></li></ul></div></footer><div class="ck glass" id="ck" role="region" aria-label="Cookies" hidden><p>This site remembers your theme, subjects and planner. Visitor statistics stay off unless you accept them.</p><label id="cl" hidden><input type="checkbox" id="cx">Allow visitor statistics</label><div class="row"><button class="btn y s" id="cy">Accept</button><button class="btn o s" id="cn">Reject</button><button class="btn o s" id="ce">Settings</button></div></div><audio id="au" preload="none"></audio>'''
CTA = '<section class="dark cta"><div class="w"><div class="glass up"><div><h2><em class="sc">your move</em>Take <i class="ho">your seat</i></h2><p class="lead">Registration is open for the May/June 2027 crash course, online and in Karachi.</p><div class="row">'+bigkey('Register for 2027','Four short steps','register.html','pawn','y')+key('Watch a free lesson','lessons.html','play','o')+'</div></div>'+art('desk',False)+'</div></div></section>'
CD = '<section class="dark cdn"><div class="w"><div class="cd" data-cd><b class="num">0</b><p></p></div>'+art("mountain",False)+'</div></section>'
LD = json.dumps({"@context":"https://schema.org","@type":"Person","name":"Muhammad Yousuf Memon","url":SITE,"image":SITE+"/img/og.jpg","alternateName":["MYM","Sir MYM","Sir Yousuf Memon"],"jobTitle":"O Level and IGCSE teacher of Islamiyat and Pakistan Studies","worksFor":{"@type":"EducationalOrganization","name":"Forte Institute","address":{"@type":"PostalAddress","addressLocality":"Karachi","addressCountry":"PK"},"email":"connectwithforte@gmail.com","telephone":"+923253025031","sameAs":["https://www.instagram.com/forte.institute/"]},"sameAs":[YT,IG]})
OG = {'index':'Sir Yousuf Memon on a chessboard of crystal and obsidian pieces','results':'All 992 grades published, 581 A* and A','courses':'Crash course May/June 2027','ai-check':'Paper checker','gallery':'The history sketchbook','forte':'Forte Institute','about':'Sir MYM'}
def head(slug, t, d, V, extra=''):
    url = SITE + ('/' if slug=='index' else f'/{slug}.html'); t=t.replace('&','&amp;'); o = slug if slug in OG else 'index'
    im = f'{SITE}/img/og{"" if o=="index" else "-"+o}.jpg?v={V}'
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>{t}</title>
{extra}<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="description" content="{d}"><meta name="theme-color" content="#f3ecd9" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#1c1912" media="(prefers-color-scheme:dark)">
<link rel="canonical" href="{url}"><link rel="icon" href="img/icon.png"><link rel="apple-touch-icon" href="img/icon.png"><meta property="og:type" content="website"><meta property="og:site_name" content="Sir Yousuf Memon"><meta property="og:locale" content="en_GB"><meta property="og:url" content="{url}"><meta property="og:title" content="{t}"><meta property="og:description" content="{d}"><meta property="og:image" content="{im}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{OG[o]}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{t}"><meta name="twitter:description" content="{d}"><meta name="twitter:image" content="{im}">
<script>try{{const t=localStorage.getItem('mym-theme');if(t)document.documentElement.dataset.theme=t}}catch(e){{}}</script>
<link rel="preload" href="fonts/league-gothic.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="css/site.css?v={V}"><script type="application/ld+json">{LD}</script></head>'''
