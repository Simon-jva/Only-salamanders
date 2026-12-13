import React, { useEffect } from "react"; // TRACKING: added useEffect
import { createRoot } from "react-dom/client";
import { Parallax, ParallaxLayer } from "@react-spring/parallax";
import mangrove from "./mangrove.jpg";
import "./style.css";
import { BrowserRouter, Routes, Route, useNavigate, Link } from "react-router-dom";
import posthog from "posthog-js"; // TRACKING
import { PostHogProvider, usePostHog } from "@posthog/react"; // TRACKING

// TRACKING: turns PostHog on using the key in your .env file
posthog.init(import.meta.env.VITE_PUBLIC_POSTHOG_KEY, {
  api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
  capture_pageview: "history_change",
  capture_pageleave: true,
});

// TRACKING: times how long someone stays on a page, sends it when they leave
function useTimeOnPage(salamanderId) {
  const ph = usePostHog();

  useEffect(() => {
    const start = Date.now();
    let sent = false;

    const sendTime = () => {
      if (sent) return;
      sent = true;
      ph.capture(
        "salamander_page_time",
        { salamander_id: salamanderId, seconds: Math.round((Date.now() - start) / 1000) },
        { transport: "sendBeacon" }
      );
    };

    window.addEventListener("pagehide", sendTime);
    return () => {
      window.removeEventListener("pagehide", sendTime);
      sendTime();
    };
  }, [salamanderId, ph]);
}

const PAGES = 4;

function Home() {
    const navigate = useNavigate();
    const ph = usePostHog(); // TRACKING

    // TRACKING: records which salamander was clicked, then opens its page
    const openSalamander = (id, path) => {
      ph.capture("salamander_clicked", { salamander_id: id });
      navigate(path);
    };

  return (
    <Parallax pages={PAGES}>
      {/* Background image, stretched across every page so you scroll down through it */}
      <ParallaxLayer
        offset={0}
        speed={0}
        factor={PAGES}
        style={{
          backgroundImage: `url(${mangrove})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Text floats over the image at a different speed */}
      <ParallaxLayer offset={0.2} speed={0.5} >
        <div className="title-box">
          <h2 className="title-text">ONLY SALAMANDERS</h2>
        </div>
      </ParallaxLayer>

      <ParallaxLayer offset={0.5} speed={0.5} >
        <div className="descrip-box">
          <h2 className="descrip-text">Your damp little corner of the internet for all things SALAMANDER</h2>
        </div>
      </ParallaxLayer>

      <ParallaxLayer offset={0.7} speed={0.5} >
        <div className="salamander-link" onClick={() => openSalamander("basic", "/basic")}>
          <h3>Basic Salamander Facts</h3>
        </div>
      </ParallaxLayer>

      <ParallaxLayer offset={0.95} speed={0.5} >
        <div className="salamander-link" onClick={() => openSalamander("fire", "/fire")}>
          <img src="/salamanders/fire_salamander.png" alt="Fire Salamander" className="fire-salamander" />
          <h3>FIRE SALAMANDER</h3>
        </div>
      </ParallaxLayer>

      <ParallaxLayer offset={1.3} speed={0.5} >
        <div className="salamander-link" onClick={() => openSalamander("Rough-skinned", "/rough-skinned")}>
          <h4>ROUGH-SKINNED NEWT</h4>
          <img src="/salamanders/Rough-Skinned-Newt.png" alt="Rough Skinned Newt" className="Rough-Skinned-Newt" />
        </div>
      </ParallaxLayer>

      <ParallaxLayer offset={1.95} speed={0.5} >
        <div className="salamander-link" onClick={() => openSalamander("Axolotl", "/axolotyl")}>
          <h5>AXOLOTYL</h5>
          <img src="/salamanders/axolotl.png" alt="axolotl" className="axolotl" />
        </div>
      </ParallaxLayer>

      <ParallaxLayer offset={2.2} speed={0.5} >
        <div className="salamander-link" onClick={() => openSalamander("mudpuppy", "/mud")}>
          <h6>MUDPUPPY</h6>
          <img src="/salamanders/mudpuppy.png" alt="mudpuppy" className="mudpuppy" />
        </div>
      </ParallaxLayer>

      <ParallaxLayer offset={2.95} speed={0.5} >
        <div className="salamander-link" onClick={() => openSalamander("japanese-giant", "/giant")}>
          <h7>JAPANASE GIANT SALAMANDER</h7>
          <img src="/salamanders/japanese-giant-salamander.png" alt="japanese-giant-salamander" className="japanese-giant-salamander" />
        </div>
      </ParallaxLayer>
    </Parallax>
  );
}
//SEPERATE PAGES----------------------------------------------------------------------------------------------------------
//SEPERATE PAGES----------------------------------------------------------------------------------------------------------

function BasicFacts() {
  useTimeOnPage("basic"); // TRACKING
  return (
    <div className="info-page">
      <b><Link className="home-link" to="/home">HOME</Link></b>
      <h1>Basic Salamander Facts</h1>
      <p>
        Many people confuse salamanders with lizards, but they are actually separate species. 
        The main difference between them is that <b>salamanders are amphibians</b> while lizards are reptiles.
      </p>
      <p>
        
      </p>
      <p><b>Summary of Basic Salamander Facts</b></p>
      <ul>
        <li>Salamanders are amphibians</li>
        <li></li>
        <li></li>
      </ul>
      <p><b>Links to External Resources</b></p>
      <ol>
        <li><a href="https://a-z-animals.com/blog/salamander-vs-lizard/">https://a-z-animals.com/blog/salamander-vs-lizard/</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Salamandra">https://en.wikipedia.org/wiki/Salamandra</a></li>
        <li><a href="https://animalstats.org/animals/fire-salamander/">https://animalstats.org/animals/fire-salamander/</a></li>
      </ol>
    </div>
  );
}

function FireSalamanderPage() {
  useTimeOnPage("fire"); // TRACKING
  return (
    <div className="info-page">
      <b><Link className="home-link" to="/home">HOME</Link></b>
      <h1>Fire Salamander</h1>
      <p>
        The <b>fire salamander</b> (Salamandra salamandra) is a toxic species of salamander 
        that can secrete toxins from its glands. 
      </p>
      <p>
        Its appearance is most often black with 
        yellow spots or stripes, which lets predators know about its toxicity.
        Fire salamanders are commonly found in Europe, living in the forests and hills there. 
        They love to hide in fallen leaves on the ground and tree trunks covered in moss.
      </p>
      <img src="/salamanders/fire_salamander.png" alt="Fire Salamander"/>
      <p>
        <b>Bonus Information</b>
        <br />
        <br />
        There are five other similar salamanders with the same category Salamandra in their scientific names. 
        All six of them are poisonous, including the fire salamander itself.
      </p>
      <ul>
        The six types of Salamandra salamanders:        
        <b><li>Salamandra salamandra (fire salamander)</li></b>
        <li>Salamandra algira (North African fire salamander)</li>
        <li>Salamandra atra (alpine salamander)</li>
        <li>Salamandra corsica (Corsican fire salamander)</li>
        <li>Salamandra infraimmaculata (Near Eastern fire salamander)</li>
        <li>Salamandra lanzai (Lanza's alpine salamander)</li>
      </ul>
      <p><b>Links to External Resources</b></p>
      <ol>
        <li><a href="https://en.wikipedia.org/wiki/Fire_salamander">https://en.wikipedia.org/wiki/Fire_salamander</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Salamandra">https://en.wikipedia.org/wiki/Salamandra</a></li>
        <li><a href="https://animalstats.org/animals/fire-salamander/">https://animalstats.org/animals/fire-salamander/</a></li>
      </ol>
    </div>
  );
}

function RoughSkinnedNewtPage() {
  useTimeOnPage("rough-skinned"); // TRACKING
  return (
    
    <div className="info-page">
      <b><Link className="home-link" to="/home">HOME</Link></b>
      <h1>Rough-skinned newt</h1>
      <p>
        The <b>rough-skinned newt</b> (Taricha granulosa) is a toxic type of salamander. 
        Its appearance is most often black with yellow spots or stripes.
        It is commonly found in Europe, especially in the forests. 
      </p>
      <img src="/salamanders/Rough-Skinned-Newt.png" alt="Rough Skinned Newt"/>
      <p>
        <b>Bonus Information</b>
        <br />
        Its scientific name is <b>Salamandra salamandra</b>, but there are also five other salamanders with this same category of Salamandra in their scientific names. 
        All six of these are poisonous, including the fire salamander itself.
      </p>
      <ul>
        <li><b>Salamandra salamandra (fire salamander)</b></li>
        <li>Salamandra algira (North African fire salamander)</li>
        <li>Salamandra atra (alpine salamander)</li>
        <li>Salamandra corsica (Corsican fire salamander)</li>
        <li>Salamandra infraimmaculata (Near Eastern fire salamander)</li>
        <li>Salamandra lanzai (Lanza's alpine salamander)</li>
      </ul>
      <p>Links to External Resources</p>
      <ol>
        <li><a href="https://en.wikipedia.org/wiki/Fire_salamander">https://en.wikipedia.org/wiki/Fire_salamander</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Salamandra">https://en.wikipedia.org/wiki/Salamandra</a></li>
      </ol>
    </div>
  );
}

function AxolotylPage() {
  useTimeOnPage("axolotl"); // TRACKING
  return (
    <div className="info-page">
      <b><Link className="home-link" to="/home">HOME</Link></b>
      <h1>Axolotl</h1>
      <p>
        The <b>axolotl</b> (ambystoma mexicanum) is a type of mole salamander. 
        Adult axolotls are full aquatic, living in natural water or aquariums.
      </p>
      <img src="/salamanders/axolotl.png" alt="axolotl"/>
      <p>
        In the past, they mostly used to occupy wetlands and lakes of Mexico, 
        but many currently live in captivity instead because of their wild habitats being destroyed.
        Axolotls are near extinction from invasive species, and are specifically considered critically endangered.
      </p>
      <ul>
        <li></li>
      </ul>
      <p>Links to External Resources</p>
      <ol>
        <li><a href="https://en.wikipedia.org/wiki/Axolotl">https://en.wikipedia.org/wiki/Axolotl</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Mole_salamander">https://en.wikipedia.org/wiki/Mole_salamander</a></li>
      </ol>
    </div>
  );
}

function MudPage() {
  useTimeOnPage("mudpuppy"); // TRACKING
  return (
    <div className="info-page">
      <b><Link className="home-link" to="/home">HOME</Link></b>
      <h1>Mudpuppy</h1>
      <p>
        The <b>common mudpuppy</b> is a toxic type of salamander. 
        Its appearance is most often black with yellow spots or stripes.
        It is commonly found in Europe, especially in the forests. 
      </p>
      <img src="/salamanders/mudpuppy.png" alt="mudpuppy"/>
      <p>
        Its scientific name is <b>Salamandra salamandra</b>, but there are also five other salamanders with this same category of Salamandra in their scientific names. 
        All six of these are poisonous, including the fire salamander itself.
      </p>
      <ul>
        <li><b>Salamandra salamandra (fire salamander)</b></li>
        <li>Salamandra algira (North African fire salamander)</li>
        <li>Salamandra atra (alpine salamander)</li>
        <li>Salamandra corsica (Corsican fire salamander)</li>
        <li>Salamandra infraimmaculata (Near Eastern fire salamander)</li>
        <li>Salamandra lanzai (Lanza's alpine salamander)</li>
      </ul>
      <p>Links to External Resources</p>
      <ol>
        <li><a href="https://en.wikipedia.org/wiki/Common_mudpuppy">https://en.wikipedia.org/wiki/Common_mudpuppy</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Salamandra">https://en.wikipedia.org/wiki/Salamandra</a></li>
      </ol>
    </div>
  );
}

function GiantPage() {
  useTimeOnPage("japanese-giant"); // TRACKING
  return (
    <div className="info-page">
      <b><Link className="home-link" to="/home">HOME</Link></b>
      <h1>Japanese giant salamander</h1>
      <p>
        The <b>Japanese giant salamander</b> is a toxic type of salamander. 
        Its appearance is most often black with yellow spots or stripes.
        It is commonly found in Europe, especially in the forests. 
      </p>
      <img src="/salamanders/japanese-giant-salamander.png" alt="japanese-giant-salamander"/>
      <p>
        Its scientific name is <b>Salamandra salamandra</b>, but there are also five other salamanders with this same category of Salamandra in their scientific names. 
        All six of these are poisonous, including the fire salamander itself.
      </p>
      <ul>
        <li><b>Salamandra salamandra (fire salamander)</b></li>
        <li>Salamandra algira (North African fire salamander)</li>
        <li>Salamandra atra (alpine salamander)</li>
        <li>Salamandra corsica (Corsican fire salamander)</li>
        <li>Salamandra infraimmaculata (Near Eastern fire salamander)</li>
        <li>Salamandra lanzai (Lanza's alpine salamander)</li>
      </ul>
      <p>Links to External Resources</p>
      <ol>
        <li><a href="https://en.wikipedia.org/wiki/Japanese_giant_salamander">https://en.wikipedia.org/wiki/Japanese_giant_salamander</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Salamandra">https://en.wikipedia.org/wiki/Salamandra</a></li>
      </ol>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/basic" element={<BasicFacts />} />
        <Route path="/fire" element={<FireSalamanderPage />} />
        <Route path="/rough-skinned" element={<RoughSkinnedNewtPage />} />
        <Route path="/axolotyl" element={<AxolotylPage />} />
        <Route path="/mud" element={<MudPage />} />
        <Route path="/giant" element={<GiantPage />} />
      </Routes>
    </BrowserRouter>
  );
}
// TRACKING: wrapped App in PostHogProvider
createRoot(document.getElementById("root")).render(
  <PostHogProvider client={posthog}>
    <App />
  </PostHogProvider>
);
