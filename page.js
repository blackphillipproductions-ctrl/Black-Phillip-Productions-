 "use client";

import { useState } from "react";

const projects = [
  { title: "PURGATORY", type: "Dark Fantasy • Original Series", desc: "A cursed antihero discovers that every power comes with a price.", tag: "IN DEVELOPMENT" },
  { title: "JUST US", type: "Adventure • Feature Concept", desc: "Three siblings search for hope in a world overrun by the undead.", tag: "FEATURE CONCEPT" },
  { title: "HELL HOUNDS", type: "Crime Drama • Comic / Series", desc: "Family, loyalty, and life on the edge collide in a gritty biker saga.", tag: "COMIC & SERIES" }
];

const comics = [
  { title: "Purgatory: What's Your Soul Worth?", desc: "Supernatural action with a dangerous price." },
  { title: "Hell Hounds MC", desc: "A family-built outlaw world of loyalty and consequences." },
  { title: "Just Us: After the Fall", desc: "A survival adventure told through the eyes of siblings." }
];

const merch = ["Graphic tees & apparel", "Collectible character figures", "Prints, posters & creator drops"];

export default function Home() {
  const [votes, setVotes] = useState([0, 0, 0]);
  const [voted, setVoted] = useState(-1);
  function vote(i) {
    if (voted !== -1) return;
    setVotes(old => old.map((v, n) => n === i ? v + 1 : v));
    setVoted(i);
  }
  return (
    <main>
      <header className="nav">
        <a className="brand" href="#top"><span className="mark">BP</span><span>BLACK PHILLIP <small>PRODUCTIONS</small></span></a>
        <nav><a href="#stories">Stories</a><a href="#comics">Comics</a><a href="#vote">Vote</a><a href="#art">Art & Services</a><a href="#shop">Shop</a></nav>
        <a className="nav-cta" href="#contact">Work With Us ↗</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-glow"></div>
        <div className="hero-copy">
          <p className="eyebrow">INDEPENDENT STORIES. UNCOMMON WORLDS.</p>
          <h1>MAKE ROOM<br/>FOR THE <em>UNREAL.</em></h1>
          <p className="lead">Original dramas, comics, characters, and creative worlds built to entertain, challenge, and stay with you.</p>
          <div className="hero-actions"><a className="button red" href="#stories">Explore Our Stories</a><a className="button outline" href="#vote">Help Choose What’s Next</a></div>
          <div className="hero-foot"><span>FILM · SERIES · COMICS · ART</span><span>CREATED WITH ATTITUDE</span></div>
        </div>
        <div className="hero-art"><div className="art-card"><div className="moon"></div><div className="goat">♟</div><div className="art-title">BLACK<br/><b>PHILLIP</b><small>PRODUCTIONS</small></div><span className="art-stamp">999</span></div><div className="vertical-note">STORIES WORTH TELLING</div></div>
      </section>

      <section className="ticker"><span>ORIGINAL WORLDS</span><b>✦</b><span>FRESH CHARACTERS</span><b>✦</b><span>FAN-POWERED FUTURES</span><b>✦</b><span>INDEPENDENT CREATION</span></section>

      <section className="section" id="stories">
        <div className="section-head"><div><p className="eyebrow">THE STORYVERSE</p><h2>Worlds in the <em>making.</em></h2></div><p>Meet the stories in development. Some are ready to grow; others are waiting for their moment.</p></div>
        <div className="project-grid">{projects.map((p,i)=><article className={`project p${i}`} key={p.title}><div className="project-number">0{i+1}</div><div className="project-info"><span className="tag">{p.tag}</span><h3>{p.title}</h3><p className="type">{p.type}</p><p>{p.desc}</p><a href="#vote">Discover / Vote ↗</a></div></article>)}</div>
      </section>

      <section className="vote-section" id="vote"><div className="vote-intro"><p className="eyebrow">YOU HELP SHAPE THE SLATE</p><h2>What should we<br/>make <em>next?</em></h2><p>Vote for the concept you want to see move forward. This demo saves votes in the page while you’re here; it isn’t connected to a live voting database yet.</p><div className="vote-note">ONE VISIT · ONE DEMO VOTE</div></div><div className="vote-list">{projects.map((p,i)=><div className="vote-item" key={p.title}><div><span className="tag">CONCEPT 0{i+1}</span><h3>{p.title}</h3><p>{p.desc}</p><div className="meter"><span style={{width:`${Math.max(5,(votes[i]+1)*13)}%`}}></span></div><small>{votes[i]} demo {votes[i]===1?"vote":"votes"}</small></div><button onClick={()=>vote(i)} disabled={voted!==-1} className={voted===i?"voted":""}>{voted===i?"Voted ✓":"Vote +"}</button></div>)}{voted!==-1&&<p className="success">Thanks for voting! This is a visual prototype; votes reset when the page reloads.</p>}</div></section>

      <section className="section split" id="comics"><div><p className="eyebrow">PANEL BY PANEL</p><h2>Stories built<br/>for <em>comic fans.</em></h2><p className="body-copy">Explore original comic concepts, character art, and story worlds with room to expand into animation, film, and series.</p><a className="button outline" href="#contact">Ask About Comics ↗</a></div><div className="comic-stack">{comics.map((c,i)=><article className={`comic c${i}`} key={c.title}><span>BP COMICS / 00{i+1}</span><h3>{c.title}</h3><p>{c.desc}</p><b>ORIGINAL STORY</b></article>)}</div></section>

      <section className="art-section" id="art"><div className="section-head"><div><p className="eyebrow">BEYOND THE SCREEN</p><h2>Art. Ideas. <em>Impact.</em></h2></div><p>Creative offerings for collectors, creators, and businesses who want a bold visual identity.</p></div><div className="service-grid"><article><span>01 / VISUAL ART</span><h3>Digital & Canvas Art</h3><p>Original artwork, character concepts, custom pieces, and prints.</p></article><article><span>02 / CREATIVE STUDIO</span><h3>Production Services</h3><p>Concept development, story design, creative direction, and promotional visuals.</p></article><article><span>03 / COLLECTIBLES</span><h3>Characters & Worlds</h3><p>Character design, collectible concepts, and world-building experiences.</p></article></div></section>

      <section className="section shop" id="shop"><div><p className="eyebrow">TAKE A PIECE OF THE STORY</p><h2>Creator-made<br/><em>merchandise.</em></h2><p className="body-copy">Shop future drops, art prints, apparel, and collectibles inspired by our original worlds.</p></div><div className="shop-card"><span className="shop-label">THE BP STORE</span><div className="shirt">BP<br/><b>999</b></div><ul>{merch.map(x=><li key={x}>{x} <span>↗</span></li>)}</ul><small>STORE PREVIEW · PRODUCTS COMING SOON</small></div></section>

      <section className="contact" id="contact"><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let’s create something<br/><em>people remember.</em></h2><p>For collaborations, commissions, production inquiries, or general questions.</p><a className="button red" href="mailto:hello@blackphillipproductions.com">Contact Black Phillip ↗</a><small>Replace this email with your preferred business contact before launch.</small></section>
      <footer><a className="brand" href="#top"><span className="mark">BP</span><span>BLACK PHILLIP <small>PRODUCTIONS</small></span></a><span>INDEPENDENT ENTERTAINMENT & CREATIVE STUDIO</span><span>© {new Date().getFullYear()} BLACK PHILLIP PRODUCTIONS</span></footer>
    </main>
  );
}
