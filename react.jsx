import React, { useEffect, useState } from "react"; // TRACKING: added useEffect
import { createRoot } from "react-dom/client";
import { Parallax, ParallaxLayer } from "@react-spring/parallax";
import mangrove from "./mangrove.jpg";
import fireSalamanderImage from "./salamanders/fire_salamander.png";
import roughSkinnedNewtImage from "./salamanders/Rough-Skinned-Newt.png";
import axolotlImage from "./salamanders/axolotl.png";
import mudpuppyImage from "./salamanders/mudpuppy.png";
import japaneseGiantSalamanderImage from "./salamanders/japanese-giant-salamander.png";
import lizardVsSalamanderImage from "./salamanders/Lizard-vs-Salamander.png";
import fireInfoImage from "./salamanders/fire-info.png";
import roughInfoImage from "./salamanders/rough-info.png";
import axolotlInfoImage from "./salamanders/axolotl-info.png";
import mudInfoImage from "./salamanders/mud-info.png";
import mudMapImage from "./salamanders/mud-map.png";
import giantInfoImage from "./salamanders/giant-info.png";
import giantZooImage from "./salamanders/giant-zoo.png";
import "./style.css";
import { HashRouter, Routes, Route, useNavigate, Link } from "react-router-dom";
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
          <h1 className="title-text">ONLY SALAMANDERS</h1>
        </div>
      </ParallaxLayer>

      <ParallaxLayer offset={0.8} speed={0.5} >
        <div className="descrip-box">
          <h1 className="descrip-text">Your damp little corner of the internet for all things salamander</h1>
        </div>
      </ParallaxLayer>

      <ParallaxLayer offset={1} speed={0.5} >
        <div onClick={() => openSalamander("basic", "/basic")}>
          <h3>Basic Salamander Information</h3>
        </div>
      </ParallaxLayer>

      <ParallaxLayer offset={1.3} speed={0.5} >
        <div className="salamander-link" onClick={() => openSalamander("fire", "/fire")}>
          <h3>FIRE SALAMANDER</h3>
          <img src={fireSalamanderImage} alt="Fire Salamander" className="fire-salamander" />
        </div>
      </ParallaxLayer>

      <ParallaxLayer offset={1.95} speed={0.5} >
        <div className="salamander-link" onClick={() => openSalamander("Rough-skinned", "/rough")}>
          <h4>ROUGH-SKINNED NEWT</h4>
          <img src={roughSkinnedNewtImage} alt="Rough Skinned Newt" className="rough-skinned-newt" />
        </div>
      </ParallaxLayer>

      <ParallaxLayer offset={2} speed={0.5} >
        <div className="salamander-link" onClick={() => openSalamander("Axolotl", "/axolotl")}>
          <h5>AXOLOTYL</h5>
          <img src={axolotlImage} alt="axolotl" className="axolotl" />
        </div>
      </ParallaxLayer>

      <ParallaxLayer offset={2.75} speed={0.5} >
        <div className="salamander-link" onClick={() => openSalamander("mudpuppy", "/mud")}>
          <h6>MUDPUPPY</h6>
          <img src={mudpuppyImage} alt="mudpuppy" className="mudpuppy" />
        </div>
      </ParallaxLayer>

      <ParallaxLayer offset={3} speed={0.5} >
        <div className="salamander-link" onClick={() => openSalamander("japanese-giant", "/giant")}>
          <h5>JAPANASE GIANT SALAMANDER</h5>
          <img src={japaneseGiantSalamanderImage} alt="japanese-giant-salamander" className="japanese-giant-salamander" />
        </div>
      </ParallaxLayer>
    </Parallax>
  );
}
//SEPERATE PAGES----------------------------------------------------------------------------------------------------------
//SEPERATE PAGES----------------------------------------------------------------------------------------------------------

function BasicFacts() {
  useTimeOnPage("basic"); // TRACKING

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSignup(event) {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      setSubmitted(false);
      return;
    }

    setError("");
    setSubmitted(true);
  }
  return (
    <div className="info-page">
      <div class="navbar">
        <div class="dropdown">
          <button class="dropbtn">&#9776;
            <i class="fa fa-caret-down"></i>
          </button>
          <div class="dropdown-content">
            <Link to="/fire">Fire salamander</Link>
            <Link to="/rough">Rough-skinned newt</Link>
            <Link to="/axolotl">Axolotl</Link>
            <Link to="/mud">Mudpuppy</Link>
            <Link to="/giant">Japanese giant salamander</Link>
          </div>
        </div>
        <b><Link to="/home">HOME</Link></b>
        <div className="dropdown signup-dropdown">        
          <button className="dropbtn signup-btn" type="button">SIGN UP FOR EMAILS</button>
          <div className="dropdown-content signup-content">
            {submitted ? (
              <div role="status">
                <p>Welcome!</p>
                <p>You have signed up for Only Salamanders blog emails!</p>
              </div>
            ) : (
              <form onSubmit={handleSignup} noValidate>
                <label htmlFor="signup-email">Enter a valid email address:</label>
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError("");
                  }}
                />
                {error && <p role="alert">{error}</p>}
                <button type="submit" className="submit-btn">Submit</button>
              </form>
            )}
          </div>
        </div>
      </div>
      <h1>Basic Salamander Information</h1>
      <p>
        Many people confuse salamanders with lizards, but despite looking similar to one another, they are actually two separate types of species. 
        The main difference between them is that <b>salamanders are amphibians</b> while lizards are reptiles. 
      </p>
      <img src={lizardVsSalamanderImage} alt="lizard-vs-salamander photo"/>
      <p>
        Because of their appearances, salamanders can be described as the amphibian equivalent of lizards. 
        To distinguish them visually, amphibians have moist and scaleless skin, 
        while reptiles have the opposite of that with dry and scaly skin.
      </p>
      <h2>Cool Fun Facts</h2>
      <p>
        Salamanders are mostly small in size, but some can grow to be much larger like 
        the <b><Link to="/giant">Japanese giant salamander</Link></b>.
      </p>
      <p>
        Most salamanders live near the water, and can go in or out of it as they need, 
        but certain types of salamanders are required to live underwater completely 
        (such as the <b><Link to="/axolotl">axolotl</Link></b> and <b><Link to="/mud">mudpuppy</Link></b>).
      </p>
      <p>
        Salamanders are nocturnal (most active at night), and capable of regeneration for their lost limbs.
        Some species of salamanders are poisonous like 
        the <b><Link to="/fire">fire salamander</Link></b> and <b><Link to="/rough">rough-skinned newt</Link></b>.
      </p>
      <p>
        The diet of salamanders depends on their species and habitat. 
        Many salamanders are carnivores and willing to eat whatever little creatures come their way.
      </p>
      <h2><b>Summary of Basic Info</b></h2>
      <ul>
        <li>Salamanders are amphibians</li>
        <li>Amphibians have moist and scaleless skin, in contrast to reptiles with dry and scaly skin</li>
        <li>Most alamanders live nearby water, but some need to remain only in water</li>
        <li>Salamanders are nocturnal, and capable of regenerating lost limbs</li>
        <li>Some salamanders are poisonous</li>
        <li>Many salamanders are carnivores</li>
      </ul>
      <h2><b>Links to Other Websites</b></h2>
      <ol>
        <li><a href="https://a-z-animals.com/blog/salamander-vs-lizard/">Salamander-vs-Lizard</a></li>
        <li><a href="https://www.sheddaquarium.org/stories/amphibian-or-reptile-here-s-the-difference">Amphibian or Reptile?</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Salamander">Wikipedia - Salamander</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Amphibian">Wikipedia - Amphibian</a></li>
        <li><a href="https://www.reptilegardens.com/animals/amphibians-and-bugs/salamanders/">Reptile Gardens - Salamanders</a></li>
        <li><a href="https://a-z-animals.com/animals/salamander/what-do-salamanders-eat-the-salamander-diet-explained/">Salamander Diet Explained</a></li>
      </ol>
    </div>
  );
}

function FireSalamanderPage() {
  useTimeOnPage("fire"); // TRACKING

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSignup(event) {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      setSubmitted(false);
      return;
    }

    setError("");
    setSubmitted(true);
  }
  return (
    <div className="info-page">
      <div class="navbar">
        <div class="dropdown">
          <button class="dropbtn">&#9776;
            <i class="fa fa-caret-down"></i>
          </button>
          <div class="dropdown-content">
            <Link to="/basic">Basic Salamander Info</Link>
            <Link to="/rough">Rough-skinned newt</Link>
            <Link to="/axolotl">Axolotl</Link>
            <Link to="/mud">Mudpuppy</Link>
            <Link to="/giant">Japanese giant salamander</Link>
          </div>
        </div>
        <b><Link to="/home">HOME</Link></b>
        <div className="dropdown signup-dropdown">        
          <button className="dropbtn" type="button">SIGN UP FOR EMAILS</button>
          <div className="dropdown-content signup-content">
            {submitted ? (
              <div role="status">
                <p>Welcome!</p>
                <p>You have signed up for Only Salamanders blog emails!</p>
              </div>
            ) : (
              <form onSubmit={handleSignup} noValidate>
                <label htmlFor="signup-email">Enter a valid email address:</label>
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError("");
                  }}
                />
                {error && <p role="alert">{error}</p>}
                <button type="submit" className="submit-btn">Submit</button>
              </form>
            )}
          </div>
        </div>
      </div>
      <h1>Fire Salamander</h1>
      <p>
        The <b>fire salamander</b> (Salamandra salamandra) is a toxic species of salamander 
        that can secrete toxins from its glands. Even if only some salamanders are toxic, 
        there are other toxic salamanders as well, such as the <b><Link to="/rough">rough-skinned newt</Link></b>.
      </p>
      <img src={fireInfoImage} alt="fire salamander info page photo"/>
      <h8>Fire Salamander - Photo: Marek R. Swadzba/Shutterstock </h8>
      <p>
        Its appearance is most often black with 
        yellow spots or stripes, which lets predators know about its toxicity.
        Fire salamanders are commonly found in Europe, living in the forests and hills there. 
        They love to hide in fallen leaves on the ground and tree trunks covered in moss.
      </p>
      <h2>Bonus Information</h2>
      <p>
        There are five other similar salamanders with the same category Salamandra in their scientific names. 
        All six of them are poisonous, including the fire salamander itself.
      </p>
      <ul>    
        <b><li>Salamandra salamandra (fire salamander)</li></b>
        <li>Salamandra algira (North African fire salamander)</li>
        <li>Salamandra atra (alpine salamander)</li>
        <li>Salamandra corsica (Corsican fire salamander)</li>
        <li>Salamandra infraimmaculata (Near Eastern fire salamander)</li>
        <li>Salamandra lanzai (Lanza's alpine salamander)</li>
      </ul>
      <h2><b>Links to Other Websites</b></h2>
      <ol>
        <li><a href="https://en.wikipedia.org/wiki/Fire_salamander">Wikipedia - Fire salamander</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Salamandra">Wikipedia - Salamandra</a></li>
        <li><a href="https://animalstats.org/animals/fire-salamander/">Animal Stats - Fire salamander</a></li>
      </ol>
    </div>
  );
}

function RoughSkinnedNewtPage() {
  useTimeOnPage("rough-skinned"); // TRACKING

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSignup(event) {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      setSubmitted(false);
      return;
    }

    setError("");
    setSubmitted(true);
  }
  return (
    
    <div className="info-page">
      <div class="navbar">
        <div class="dropdown">
          <button class="dropbtn">&#9776;
            <i class="fa fa-caret-down"></i>
          </button>
          <div class="dropdown-content">
            <Link to="/basic">Basic Salamander Info</Link>
            <Link to="/fire">Fire salamander</Link>
            <Link to="/axolotl">Axolotl</Link>
            <Link to="/mud">Mudpuppy</Link>
            <Link to="/giant">Japanese giant salamander</Link>
          </div>
        </div>
        <b><Link to="/home">HOME</Link></b>
        <div className="dropdown signup-dropdown">        
          <button className="dropbtn" type="button">SIGN UP FOR EMAILS</button>
          <div className="dropdown-content signup-content">
            {submitted ? (
              <div role="status">
                <p>Welcome!</p>
                <p>You have signed up for Only Salamanders blog emails!</p>
              </div>
            ) : (
              <form onSubmit={handleSignup} noValidate>
                <label htmlFor="signup-email">Enter a valid email address:</label>
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError("");
                  }}
                />
                {error && <p role="alert">{error}</p>}
                <button type="submit" className="submit-btn">Submit</button>
              </form>
            )}
          </div>
        </div>
      </div>
      <h1>Rough-skinned newt</h1>
      <p>
        The <b>rough-skinned newt</b> (Taricha granulosa) is a salamander with toxic skin.
        Glands in the skin produce toxins that releases when disturbed by touch, or the newt getting eaten.
        Another toxic type of salamander is the <b><Link to="/fire">fire salamander</Link></b>. 
      </p>
      <img src={roughInfoImage} alt="rough skinned info page photo"/>
      <h8>Rough-skinned newt (Taricha granulosa) | Photo by John Clare via Flickr</h8>
      <p>
        Its appearance is usually a brown-black back, with a yellow to orange-red belly.
        They tend to have leathery and grainy or warty textured skin, 
        but the males get smoother skin during their breeding season. 
      </p>
      <h2><b>Bonus Information</b></h2>
      <ul>
        <li>They are prey to garter snakes, but these predator snakes evovled to resist toxins from the newt.</li>
        <li>Their poison can be fatal to humans, and it is most dangerous if swallowed.</li>
        <li>This species is believed to be the most toxic newt, even if it is not the most toxic salamander
          (all newts are salamanders, but not all salamanders are newts).</li>
      </ul>
      <h2><b>Links to Other Websites</b></h2>
      <ol>
        <li><a href="https://en.wikipedia.org/wiki/Rough-skinned_newt">Wikipedia - Rough-skinned newt</a></li>
        <li><a href="https://www.oregonencyclopedia.org/articles/rough_skinned_newt/">Oregon Encyclopedia - Rough-skinned newt</a></li>
        <li><a href="https://www.animalspot.net/rough-skinned-newt.html">Animal Spot - Rough Skinned Newt</a></li>
      </ol>
    </div>
  );
}

function AxolotlPage() {
  useTimeOnPage("axolotl"); // TRACKING

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSignup(event) {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      setSubmitted(false);
      return;
    }

    setError("");
    setSubmitted(true);
  }
  return (
    <div className="info-page">
      <div class="navbar">
        <div class="dropdown">
          <button class="dropbtn">&#9776;
            <i class="fa fa-caret-down"></i>
          </button>
          <div class="dropdown-content">
            <Link to="/basic">Basic Salamander Info</Link>
            <Link to="/fire">Fire salamander</Link>
            <Link to="/rough">Rough-skinned newt</Link>
            <Link to="/mud">Mudpuppy</Link>
            <Link to="/giant">Japanese giant salamander</Link>
          </div>
        </div>
        <b><Link to="/home">HOME</Link></b>
        <div className="dropdown signup-dropdown">        
          <button className="dropbtn" type="button">SIGN UP FOR EMAILS</button>
          <div className="dropdown-content signup-content">
            {submitted ? (
              <div role="status">
                <p>Welcome!</p>
                <p>You have signed up for Only Salamanders blog emails!</p>
              </div>
            ) : (
              <form onSubmit={handleSignup} noValidate>
                <label htmlFor="signup-email">Enter a valid email address:</label>
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError("");
                  }}
                />
                {error && <p role="alert">{error}</p>}
                <button type="submit" className="submit-btn">Submit</button>
              </form>
            )}
          </div>
        </div>
      </div>
      <h1>Axolotl</h1>
      <p>
        The <b>axolotl</b> (ambystoma mexicanum) is a type of mole salamander. 
        Adult axolotls are fully aquatic, living in natural water or aquariums, 
        and breathing with their external gills. 
        Aside from axolotl, two other fully aquatic salamanders are 
        the <b><Link to="/mud">mudpuppy</Link></b> and <b><Link to="/giant">Japanese giant salamander</Link></b>.
      </p>
      <img src={axolotlInfoImage} alt="axolotl info page photo"/>
      <h8>Source: San Diego Zoo</h8>
      <p>
        In the past, they used to mostly occupy wetlands and lakes of Mexico.
        Nowadays, many currently live in captivity because of their wild habitats being destroyed,
        along with invasive species taking over their space.
        Axolotls are near extinction, and they are considered to be critically endangered.
      </p>
      <h2><b>Bonus Information</b></h2>
      <ul>
        <li></li>
        <li></li>
        <li></li>
      </ul>
      <h2><b>Links to Other Websites</b></h2>
      <ol>
        <li><a href="https://en.wikipedia.org/wiki/Axolotl">Wikipedia - Axolotl</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Mole_salamander">Wikipedia - Mole salamander</a></li>
        <li><a href="https://animals.sandiegozoo.org/animals/axolotl">San Diego Zoo - Axolotl</a></li>
      </ol>
    </div>
  );
}

function MudPage() {
  useTimeOnPage("mudpuppy"); // TRACKING

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSignup(event) {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      setSubmitted(false);
      return;
    }

    setError("");
    setSubmitted(true);
  }
  return (
    <div className="info-page">
      <div class="navbar">
        <div class="dropdown">
          <button class="dropbtn">&#9776;
            <i class="fa fa-caret-down"></i>
          </button>
          <div class="dropdown-content">
            <Link to="/basic">Basic Salamander Info</Link>
            <Link to="/fire">Fire salamander</Link>
            <Link to="/rough">Rough-skinned newt</Link>
            <Link to="/axolotl">Axolotl</Link>
            <Link to="/giant">Japanese giant salamander</Link>
          </div>
        </div>
        <b><Link to="/home">HOME</Link></b>
        <div className="dropdown signup-dropdown">        
          <button className="dropbtn" type="button">SIGN UP FOR EMAILS</button>
          <div className="dropdown-content signup-content">
            {submitted ? (
              <div role="status">
                <p>Welcome!</p>
                <p>You have signed up for Only Salamanders blog emails!</p>
              </div>
            ) : (
              <form onSubmit={handleSignup} noValidate>
                <label htmlFor="signup-email">Enter a valid email address:</label>
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError("");
                  }}
                />
                {error && <p role="alert">{error}</p>}
                <button type="submit" className="submit-btn">Submit</button>
              </form>
            )}
          </div>
        </div>
      </div>
      <h1>Mudpuppy</h1>
      <p>
        The <b>common mudpuppy</b> (Necturus maculosus) is an entirely aquatic salamander 
        like the <b><Link to="/axolotl">axolotl</Link></b> and <b><Link to="/giant">Japanese giant salamander</Link></b>. 
        They are most active at night and usually stay hidden during the day.
      </p>
      <img src={mudInfoImage} alt="mudpuppy info page photo"/>
      <h8>Photo by Mike Graziano</h8>
      <p>
        Same as the <b><Link to="/axolotl">axolotl</Link></b>, it also retains its bushy external gills as an adult.  
        Its appearance is a flattened body with a wide tail, square head, and short limbs.
        It has smooth, slippery skin that can vary in color depending on the individual mudpuppy.
      </p>
      <h2><b>Bonus Information</b></h2>
      <ul>
        <li>Found in North America, centered around the Great Lakes 
          (as shown below in the range map)</li>
        <img src={mudMapImage} alt="mudpuppy range map"/>
        <li></li>
        <li></li>
      </ul>
      <h2><b>Links to Other Websites</b></h2>
      <ol>
        <li><a href="https://en.wikipedia.org/wiki/Common_mudpuppy">Wikipedia - Common mudpuppy</a></li>
        <li><a href="https://www.activewild.com/common-mudpuppy/">Active Wild - Common Mudpuppy Facts</a></li>
        <li><a href="https://www.machac.org/species/common-mudpuppy-necturus-maculosus/">MAC HAC - Common Mudpuppy</a></li>
      </ol>
    </div>
  );
}

function GiantPage() {
  useTimeOnPage("japanese-giant"); // TRACKING

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSignup(event) {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      setSubmitted(false);
      return;
    }

    setError("");
    setSubmitted(true);
  }
  return (
    <div className="info-page">
      <div class="navbar">
        <div class="dropdown">
          <button class="dropbtn">&#9776;
            <i class="fa fa-caret-down"></i>
          </button>
          <div class="dropdown-content">
            <Link to="/basic">Basic Salamander Info</Link>
            <Link to="/fire">Fire salamander</Link>
            <Link to="/rough">Rough-skinned newt</Link>
            <Link to="/axolotl">Axolotl</Link>
            <Link to="/mud">Mudpuppy</Link>
          </div>
        </div>
        <b><Link to="/home">HOME</Link></b>
        <div className="dropdown signup-dropdown">        
          <button className="dropbtn" type="button">SIGN UP FOR EMAILS</button>
          <div className="dropdown-content signup-content">
            {submitted ? (
              <div role="status">
                <p>Welcome!</p>
                <p>You have signed up for Only Salamanders blog emails!</p>
              </div>
            ) : (
              <form onSubmit={handleSignup} noValidate>
                <label htmlFor="signup-email">Enter a valid email address:</label>
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError("");
                  }}
                />
                {error && <p role="alert">{error}</p>}
                <button type="submit" className="submit-btn">Submit</button>
              </form>
            )}
          </div>
        </div>
      </div>
      <h1>Japanese giant salamander</h1>
      <p>
        The <b>Japanese giant salamander</b> (Andrias japonicus) is the second largest species of salamander in the world (behind the Chinese giant salamander). 
        They typically grow more than 4 feet in length, but up to 5 feet at the maximum.
      </p>
      <img src={giantInfoImage} alt="japanese giant info page photo"/>
      <h8>Source: Detroit Zoo</h8>
      <p>
        They are fully aquatic (just like the <b><Link to="/axolotl">axolotl</Link></b> and <b><Link to="/mud">mudpuppy</Link></b>).
        They have really small eyes and poor eyesight, so they rely on other senses to detect their surroundings and prey.
      </p>
      <h2><b>Bonus Information</b></h2>
      <ul>
        <li>There are five Japanese giant salamander at the Detroit Zoo in Royal Oak, Michigan. 
          The photo below is the exhibit for their habitat.</li>
        <img src={giantZooImage} alt="japanese giant detroit zoo"/>
        <li></li>
        <li></li>
      </ul>
      <h2><b>Links to Other Websites</b></h2>
      <ol>
        <li><a href="https://en.wikipedia.org/wiki/Japanese_giant_salamander">Wikipedia - Japanese giant salamander</a></li>
        <li><a href="https://nationalzoo.si.edu/animals/japanese-giant-salamander">Smithsonian's National Zoo - Japanese giant salamander</a></li>
        <li><a href="https://detroitzoo.org/animal/japanese-giant-salamander/">Detroit Zoo - Japanese Giant Salamander</a></li>
        <li><a href="https://detroitzoo.org/animal/japanese-giant-salamander/">Detroit Zoo Salamander Exhibit</a></li>
      </ol>
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/basic" element={<BasicFacts />} />
        <Route path="/fire" element={<FireSalamanderPage />} />
        <Route path="/rough" element={<RoughSkinnedNewtPage />} />
        <Route path="/axolotl" element={<AxolotlPage />} />
        <Route path="/mud" element={<MudPage />} />
        <Route path="/giant" element={<GiantPage />} />
      </Routes>
    </HashRouter>
  );
}
// TRACKING: wrapped App in PostHogProvider
createRoot(document.getElementById("root")).render(
  <PostHogProvider client={posthog}>
    <App />
  </PostHogProvider>
);
