const HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Axiom Safety &amp; Operations | First Aid, CPR and Basic Life Support Training, BC Interior</title>
<meta name="description" content="Axiom Safety &amp; Operations provides First Aid, CPR-C and Basic Life Support training across Vernon, Kelowna, Kamloops and the BC Interior.">
<meta property="og:title" content="Axiom Safety &amp; Operations">
<meta property="og:description" content="First Aid, CPR-C and Basic Life Support training across the BC Interior.">
<meta name="theme-color" content="#0f2238">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230f2238'/%3E%3Cpath d='M32 10 54 52H10Z' fill='none' stroke='%23f5a524' stroke-width='6' stroke-linejoin='round'/%3E%3Cpath d='M32 27v12M26 33h12' stroke='%23fff' stroke-width='5' stroke-linecap='round'/%3E%3C/svg%3E">
<style>
:root{
  --navy:#0f2238;--navy-2:#16304d;--ink:#1b2430;--muted:#5b6675;--line:#e3e7ec;
  --bg:#ffffff;--soft:#f4f6f9;--amber:#f5a524;--amber-d:#d98c0f;--white:#fff;
  --radius:14px;--max:1120px;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;color:var(--ink);background:var(--bg);line-height:1.6;font-size:17px}
a{color:inherit}
.wrap{max-width:var(--max);margin:0 auto;padding:0 20px}
header{position:sticky;top:0;z-index:20;background:rgba(15,34,56,.97);backdrop-filter:saturate(1.4) blur(6px)}
.nav{display:flex;align-items:center;justify-content:space-between;height:68px}
.brand{display:flex;align-items:center;gap:12px;text-decoration:none;color:#fff}
.brand svg{width:38px;height:38px;flex:none}
.brand b{font-size:19px;letter-spacing:.04em}
.brand small{display:block;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#a9b6c6;font-weight:600;margin-top:-2px}
.links{display:flex;gap:26px;align-items:center}
.links a{color:#d7dee8;text-decoration:none;font-size:15px;font-weight:500}
.links a:hover{color:#fff}
.btn{display:inline-block;background:var(--amber);color:#1b1300;font-weight:700;text-decoration:none;padding:12px 22px;border-radius:10px;border:0;cursor:pointer;font-size:16px;transition:background .15s}
.btn:hover{background:var(--amber-d)}
.btn.ghost{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.45)}
.btn.ghost:hover{background:rgba(255,255,255,.08)}
.links .btn{padding:9px 16px;font-size:14px;color:#1b1300}
.menu{display:none;background:none;border:0;color:#fff;font-size:26px;cursor:pointer}
.hero{background:linear-gradient(135deg,var(--navy) 0%,var(--navy-2) 60%,#1d3d5f 100%);color:#fff;position:relative;overflow:hidden}
.hero::after{content:"";position:absolute;right:-120px;top:-60px;width:520px;height:520px;border:60px solid rgba(245,165,36,.08);transform:rotate(30deg);border-radius:40px}
.hero .wrap{padding-top:96px;padding-bottom:104px;position:relative;z-index:1}
.eyebrow{display:inline-block;font-size:13px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:var(--amber);margin-bottom:18px}
.hero h1{font-size:clamp(34px,5.2vw,56px);line-height:1.1;max-width:760px;font-weight:800;letter-spacing:-.01em}
.hero p{font-size:clamp(17px,2vw,20px);color:#c9d3df;max-width:640px;margin:22px 0 34px}
.hero .ctas{display:flex;gap:14px;flex-wrap:wrap}
.trust{display:flex;gap:30px;flex-wrap:wrap;margin-top:56px;color:#a9b6c6;font-size:15px}
.trust span{display:flex;align-items:center;gap:8px}
.trust i{width:8px;height:8px;border-radius:50%;background:var(--amber);display:inline-block}
section{padding:88px 0}
.soft{background:var(--soft)}
.head{max-width:680px;margin-bottom:44px}
.head .eyebrow{color:var(--amber-d)}
h2{font-size:clamp(28px,3.4vw,38px);line-height:1.15;color:var(--navy);letter-spacing:-.01em}
.head p{color:var(--muted);margin-top:14px;font-size:18px}
.grid{display:grid;gap:22px}
.g3{grid-template-columns:repeat(3,1fr)}
.g2{grid-template-columns:repeat(2,1fr)}
.card{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:30px}
.card .ic{width:48px;height:48px;border-radius:12px;background:#fff4e0;display:grid;place-items:center;margin-bottom:18px}
.card .ic svg{width:26px;height:26px;stroke:var(--amber-d);fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.card h3{font-size:20px;color:var(--navy);margin-bottom:8px}
.card p{color:var(--muted);font-size:16px}
.course-group{margin-bottom:40px}
.course-group h3{font-size:22px;color:var(--navy);margin-bottom:16px}
.course{display:flex;justify-content:space-between;gap:20px;align-items:center;background:#fff;border:1px solid var(--line);border-left:5px solid var(--amber);border-radius:12px;padding:20px 26px;margin-bottom:14px}
.course h4{font-size:18px;color:var(--navy)}
.course p{color:var(--muted);font-size:15px;margin-top:4px}
.price{flex:none;font-size:24px;font-weight:800;color:var(--navy);text-align:right}
.price small{display:block;font-size:13px;font-weight:600;color:var(--muted)}
.addons{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:28px 30px;margin-top:8px}
.addons h3{font-size:20px;color:var(--navy);margin-bottom:8px}
.addons p{color:var(--muted);font-size:16px}
.note{margin-top:26px;color:var(--muted);font-size:15px}
.split{display:grid;grid-template-columns:1.1fr .9fr;gap:56px;align-items:center}
.checks{list-style:none;margin-top:22px}
.checks li{padding-left:34px;position:relative;margin:14px 0;color:var(--ink)}
.checks li::before{content:"";position:absolute;left:0;top:5px;width:20px;height:20px;border-radius:6px;background:var(--amber)}
.checks li::after{content:"";position:absolute;left:6px;top:9px;width:8px;height:5px;border-left:2.5px solid var(--navy);border-bottom:2.5px solid var(--navy);transform:rotate(-45deg)}
.panel{background:var(--navy);color:#fff;border-radius:18px;padding:40px}
.panel h3{font-size:22px;margin-bottom:10px}
.panel p{color:#c9d3df}
.stat{display:flex;gap:28px;margin-top:28px;flex-wrap:wrap}
.stat div{flex:1;min-width:120px;border-top:2px solid var(--amber);padding-top:12px}
.stat b{display:block;font-size:20px}
.stat span{color:#a9b6c6;font-size:14px}
.areas{display:flex;flex-wrap:wrap;gap:12px;margin-top:8px}
.areas span{background:#fff;border:1px solid var(--line);border-radius:999px;padding:10px 18px;font-weight:600;color:var(--navy);font-size:15px}
.contact{background:var(--navy);color:#fff}
.contact h2{color:#fff}
.contact .head p{color:#c9d3df}
form{display:grid;gap:14px;grid-template-columns:1fr 1fr}
form .full{grid-column:1/-1}
label{font-size:14px;font-weight:600;color:#d7dee8;display:block;margin-bottom:6px}
input,select,textarea{width:100%;font:inherit;font-size:16px;padding:13px 14px;border-radius:10px;border:1.5px solid #34506f;background:#13293f;color:#fff}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--amber)}
textarea{min-height:120px;resize:vertical}
.cinfo{display:grid;gap:18px}
.cinfo a{color:var(--amber);text-decoration:none;font-weight:600}
.cinfo small{display:block;color:#a9b6c6;font-size:13px;letter-spacing:.08em;text-transform:uppercase;font-weight:700}
footer{background:#0a1828;color:#8b99ab;font-size:14px;padding:30px 0}
footer .wrap{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
@media (max-width:900px){
  .g3{grid-template-columns:1fr 1fr}
  .split{grid-template-columns:1fr;gap:36px}
}
@media (max-width:720px){
  body{font-size:16px}
  .links{display:none;position:absolute;top:68px;left:0;right:0;background:var(--navy);flex-direction:column;align-items:flex-start;padding:16px 20px 22px;gap:16px}
  .links.open{display:flex}
  .menu{display:block}
  .g3,.g2,form{grid-template-columns:1fr}
  section{padding:64px 0}
  .hero .wrap{padding-top:64px;padding-bottom:72px}
  .course{flex-direction:column;align-items:flex-start}
  .price{text-align:left}
  .panel{padding:28px}
}
</style>
</head>
<body>
<header>
  <div class="wrap nav">
    <a class="brand" href="#top" aria-label="Axiom Safety and Operations home">
      <svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#16304d"/><path d="M32 11 53 51H11Z" fill="none" stroke="#f5a524" stroke-width="5" stroke-linejoin="round"/><path d="M32 27v12M26 33h12" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/></svg>
      <span><b>AXIOM</b><small>Safety &amp; Operations</small></span>
    </a>
    <button class="menu" aria-label="Open menu" onclick="document.querySelector('.links').classList.toggle('open')">&#9776;</button>
    <nav class="links">
      <a href="#services">Services</a>
      <a href="#courses">Courses</a>
      <a href="#business">For Business</a>
      <a href="#contact">Contact</a>
      <a class="btn" href="#contact">Book Training</a>
    </nav>
  </div>
</header>

<main id="top">
<section class="hero" style="padding:0">
  <div class="wrap">
    <span class="eyebrow">BC Interior &middot; Vernon &middot; Kelowna &middot; Kamloops</span>
    <h1>First aid, CPR and Basic Life Support training that keeps your people ready.</h1>
    <p>Axiom Safety &amp; Operations delivers First Aid, CPR-C and Basic Life Support training for individuals, teams and employers across the BC Interior, taught by experienced instructors.</p>
    <div class="ctas">
      <a class="btn" href="#contact">Book a Course</a>
      <a class="btn ghost" href="#business">Training for Your Team</a>
    </div>
    <div class="trust">
      <span><i></i>Experienced instructors</span>
      <span><i></i>Public and private classes</span>
      <span><i></i>On-site group training</span>
    </div>
  </div>
</section>

<section id="services">
  <div class="wrap">
    <div class="head">
      <span class="eyebrow">What we do</span>
      <h2>Practical training, delivered properly.</h2>
      <p>From a single CPR course to a full crew, we make training simple to book, easy to manage and done right the first time.</p>
    </div>
    <div class="grid g3">
      <div class="card">
        <div class="ic"><svg viewBox="0 0 24 24"><path d="M12 21s-7-4.4-9.3-9A5.3 5.3 0 0 1 12 6a5.3 5.3 0 0 1 9.3 6c-2.3 4.6-9.3 9-9.3 9z"/><path d="M12 10v5M9.5 12.5h5"/></svg></div>
        <h3>First Aid</h3>
        <p>Emergency and Standard First Aid with CPR-C, for workplaces, caregivers, coaches and the public.</p>
      </div>
      <div class="card">
        <div class="ic"><svg viewBox="0 0 24 24"><path d="M12 3 21 20H3Z"/><path d="M12 10v4M12 17h.01"/></svg></div>
        <h3>CPR and Basic Life Support</h3>
        <p>Full courses and recertifications, with Airway Management and Oxygen Therapy available as add-ons.</p>
      </div>
      <div class="card">
        <div class="ic"><svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg></div>
        <h3>Training Administration</h3>
        <p>Scheduling, registration, certificate tracking and renewal reminders handled for you, so nothing lapses.</p>
      </div>
    </div>
  </div>
</section>

<section id="courses" class="soft">
  <div class="wrap">
    <div class="head">
      <span class="eyebrow">Courses</span>
      <h2>Courses and pricing</h2>
      <p>Public classes run regularly, and any course can be booked privately for your group. Contact us for upcoming dates.</p>
    </div>

    <div class="course-group">
      <h3>Basic Life Support</h3>
      <div class="course"><div><h4>Basic Life Support (Full Course)</h4><p>8:30 am to 1:00 pm</p></div><span class="price">$120</span></div>
      <div class="course"><div><h4>Basic Life Support (Recertification)</h4><p>2.5 hours</p></div><span class="price">$90</span></div>
    </div>

    <div class="course-group">
      <h3>CPR-C</h3>
      <div class="course"><div><h4>CPR-C (Full Course)</h4><p>8:30 am to 4:30 pm</p></div><span class="price">$110</span></div>
      <div class="course"><div><h4>CPR-C (Recertification)</h4><p>2.5 hours</p></div><span class="price">$90</span></div>
    </div>

    <div class="course-group">
      <h3>Red Cross</h3>
      <div class="course"><div><h4>Emergency First Aid / Basic CPR-C</h4><p>8:30 am to 4:30 pm</p></div><span class="price">$140</span></div>
      <div class="course"><div><h4>Standard First Aid / Intermediate CPR-C</h4><p>2-day course</p></div><span class="price">$250</span></div>
      <div class="course"><div><h4>Standard First Aid / Intermediate CPR-C (Recertification)</h4><p>8:30 am to 4:30 pm</p></div><span class="price">$200</span></div>
    </div>

    <div class="addons">
      <h3>Optional add-ons</h3>
      <p>Airway Management and Oxygen Therapy can be added to Basic Life Support and CPR-C full courses and recertifications for $30 each.</p>
    </div>

    <p class="note">Course descriptions, skills covered and course structure will be added here soon.</p>
  </div>
</section>

<section id="business">
  <div class="wrap split">
    <div>
      <span class="eyebrow" style="color:var(--amber-d)">For employers</span>
      <h2>One partner for your team's training.</h2>
      <p style="color:var(--muted);margin-top:14px;font-size:18px">We work with businesses of every size to plan, deliver and track the training your people need.</p>
      <ul class="checks">
        <li>On-site training at your workplace, or classes at our location</li>
        <li>Flexible dates, including evenings and weekends</li>
        <li>Group bookings with a single invoice</li>
        <li>Certificate records and renewal reminders for your staff</li>
        <li>One point of contact from booking to completion</li>
      </ul>
      <div style="margin-top:26px"><a class="btn" href="#contact">Request a Group Quote</a></div>
    </div>
    <div class="panel">
      <h3>Serving the BC Interior</h3>
      <p>Based in the North Okanagan, we train individuals and crews throughout the region.</p>
      <div class="stat">
        <div><b>Group</b><span>Private classes for your team</span></div>
        <div><b>On-site</b><span>We come to you</span></div>
        <div><b>Tracked</b><span>Renewals managed</span></div>
      </div>
    </div>
  </div>
</section>

<section class="soft" style="padding:64px 0">
  <div class="wrap">
    <div class="head" style="margin-bottom:20px">
      <span class="eyebrow">Service area</span>
      <h2>Where we train</h2>
    </div>
    <div class="areas">
      <span>Vernon</span><span>Kelowna</span><span>Kamloops</span><span>Lake Country</span><span>Coldstream</span><span>Armstrong</span><span>Salmon Arm</span><span>Surrounding areas</span>
    </div>
  </div>
</section>

<section id="contact" class="contact">
  <div class="wrap split" style="align-items:start">
    <div>
      <div class="head">
        <span class="eyebrow">Get in touch</span>
        <h2>Book a course or ask a question</h2>
        <p>Tell us what you need and we will get back to you with dates and pricing.</p>
      </div>
      <form id="f" onsubmit="return sendForm(event)">
        <div><label for="n">Name</label><input id="n" required autocomplete="name"></div>
        <div><label for="o">Company (optional)</label><input id="o" autocomplete="organization"></div>
        <div><label for="p">Phone</label><input id="p" type="tel" autocomplete="tel"></div>
        <div><label for="c">Course</label>
          <select id="c">
            <option>Basic Life Support (Full Course)</option>
            <option>Basic Life Support (Recertification)</option>
            <option>CPR-C (Full Course)</option>
            <option>CPR-C (Recertification)</option>
            <option>Emergency First Aid / Basic CPR-C</option>
            <option>Standard First Aid / Intermediate CPR-C</option>
            <option>Standard First Aid / Intermediate CPR-C (Recertification)</option>
            <option>Group / on-site training</option>
            <option>Not sure yet</option>
          </select>
        </div>
        <div class="full"><label for="m">Message</label><textarea id="m" placeholder="Number of people, preferred dates, location..."></textarea></div>
        <div class="full"><button class="btn" type="submit">Send Request</button></div>
      </form>
    </div>
    <div class="cinfo" style="padding-top:8px">
      <div><small>Email</small><a href="mailto:office@axiomsafety.training">office@axiomsafety.training</a></div>
      <div><small>Area</small>Vernon and the BC Interior</div>
      <div><small>Hours</small>Monday to Friday, 8:00 am to 4:30 pm<br>Classes also run evenings and weekends</div>
    </div>
  </div>
</section>
</main>

<footer>
  <div class="wrap">
    <span>&copy; <span id="y">2026</span> Axiom Safety &amp; Operations. A Canby Group company.</span>
    <span>Vernon, British Columbia</span>
  </div>
</footer>

<script>
document.getElementById('y').textContent=new Date().getFullYear();
document.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){document.querySelector('.links').classList.remove('open')})});
function sendForm(e){
  e.preventDefault();
  var g=function(i){return document.getElementById(i).value};
  var body='Name: '+g('n')+'\\nCompany: '+g('o')+'\\nPhone: '+g('p')+'\\nCourse: '+g('c')+'\\n\\n'+g('m');
  location.href='mailto:office@axiomsafety.training?subject='+encodeURIComponent('Training request: '+g('c'))+'&body='+encodeURIComponent(body);
  return false;
}
</script>
</body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.hostname === "www.axiomsafety.ca") {
      return Response.redirect("https://axiomsafety.ca" + url.pathname, 301);
    }
    return new Response(HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=60" } });
  }
};
