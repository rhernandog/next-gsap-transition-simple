/* eslint-disable @next/next/no-img-element */
"use client";

import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { useRef } from "react";

import { useTransitionState } from "next-transition-router";

import styles from "./index.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

const cardsData = [
  {
    tag: "Flip",
    title: "Animate elements between states",
    description: "Our Flip Plugin allows you easily transition between states, even with complex layout changes.",
    src: "https://assets.codepen.io/16327/portrait-pattern-1.jpg",
    alt: "Code on screen",
    link: "https://gsap.com/docs/v3/Plugins/Flip/",
  },
  {
    tag: "ScrollTrigger",
    title: "Trigger animations as you scroll",
    description: "Tie any GSAP animation to the scroll position for immersive, scroll-driven storytelling.",
    src: "https://assets.codepen.io/16327/portrait-pattern-4.jpg",
    alt: "Abstract motion",
    link: "https://gsap.com/docs/v3/Plugins/ScrollTrigger/",
  },
  {
    tag: "Timeline",
    title: "Sequence with precision",
    description: "GSAP timelines let you choreograph complex sequences with overlaps, delays, and callbacks.",
    src: "https://assets.codepen.io/16327/portrait-image-2.jpg",
    alt: "Developer workspace",
    link: "https://gsap.com/docs/v3/GSAP/Timeline",
  },
  {
    tag: "Easing",
    title: "Craft motion that feels natural",
    description: "Over 30 built-in eases plus a custom ease editor so every movement has exactly the right feel.",
    src: "https://assets.codepen.io/16327/portrait-image-4.jpg",
    alt: "Creative design",
    link: "https://gsap.com/docs/v3/GSAP/Timeline",
  },
];

export default function Home() {
  const { stage, isReady } = useTransitionState();
  const homeRef = useRef();

  useGSAP(() => {
    if (isReady === false && stage !== "none") return;

    /* HERO SPLIT TEXT & BUTTONS ANIMATIONS */
    const heroTl = gsap.timeline({
      defaults: {
        ease: "power1.inOut",
      }
    }).pause();
    const heroEyebrow = document.querySelector(".hero-eyebrow");
    const heroEyebrowSplit = SplitTextAnimator(heroEyebrow, { type: "chars", });
    const heroTitle = document.querySelector(".hero-title");
    const heroTitleSpan = heroTitle.querySelector("span");
    const heroTitleSplit = SplitTextAnimator(heroTitle, { type: "words", ignore: "span", });
    const heroTitleSpanSplit = SplitTextAnimator(heroTitleSpan, { type: "words", });
    const heroDescription = document.querySelector(".hero-description");
    const heroDescriptionSplit = SplitTextAnimator(heroDescription, { type: "words", });
    const heroBtns = gsap.utils.toArray(".hero-actions .btn");

    gsap.set(heroEyebrow, {
      scale: 0.1,
      transformOrigin: "center center",
      autoAlpha: 0,
    });
    heroTl.to(heroEyebrow, {
      scale: 1,
      autoAlpha: 1,
      transformOrigin: "center center",
      duration: 0.25,
    })
      .add(heroEyebrowSplit.animate((self) => {
        return gsap.from(self.chars, {
          autoAlpha: 0,
          y: -35,
          x: -15,
          rotation: -90,
          stagger: { amount: 0.5 },
        });
      }),)
      .add(heroTitleSplit.animate((self) => {
        return gsap.from(self.words, {
          autoAlpha: 0,
          y: -50,
          scale: 0.75,
          stagger: 0.07,
          duration: 0.35,
          ease: "power1.inOut"
        });
      }))
      .add(heroTitleSpanSplit.animate((self => {
        return gsap.from(self.words, {
          autoAlpha: 0,
          scale: 0.25,
          stagger: 0.1,
          duration: 0.75,
          rotation: 45,
          ease: "elastic.out",
        });
      })), "<+=0.3")
      .add(heroDescriptionSplit.animate((self) => {
        return gsap.from(self.words, {
          y: "random(-25,-50, 10)",
          autoAlpha: 0,
          rotation: "random(-30, 30, 10)",
          stagger: {
            from: "random",
            amount: 0.5
          },
          ease: "power1.inOut",
        });
      }), "-=0.6")
      .from(heroBtns, {
        xPercent: (i) => i > 0 ? 100 : -100,
        autoAlpha: 0,
        duration: 0.35,
        ease: "power3.Out",
      });

    // After creating all the SplitText instances, show
    // the hero content element, avoid FOUC
    gsap.set(".hero-content", { autoAlpha: 1 });
    // Play the hero timeline
    heroTl.play();
    
    /* CARDS SCROLLTRIGGER & HOVER ANIMATIONS */
    const cards = gsap.utils.toArray(".card");

    cards.forEach((c) => {
      const img = c.querySelector("img");
      const t = gsap.to(img, {
        scale: 1.07,
        duration: 0.4,
        ease: 'power2.out',
        easeReverse: true,
      }).reverse();

      c.addEventListener("mouseenter", () => t.play());
      c.addEventListener("mouseleave", () => t.reverse());
    });

    ScrollTrigger.batch(cards, {
      start: "top 60%",
      onEnter: (els) => {
        gsap.to(els, {
          autoAlpha: 1,
          y: 0,
          stagger: 0.075
        });
      },
      // markers: true,
    });

    /*
      Helper function that creates a single SplitText instance and then allows you to create
      as many animations of that SplitText as you want, and it'll dynamically update them when
      the SplitText instance splits (responsive). It adds an animate() function that you pass a
      function that creates (AND RETURNS!) your animation that you can place into timelines, like: 
      
      let split = SplitTextAnimator(target, {type: "words,lines", autoSplit: true});
      let tl = gsap.timeline();
      tl.add( split.animate((self) => {
        return gsap.to(self.words, {...});
      })
      .add( split.animate((self) => {
          return gsap.to(self.words, {...});
      });
    */
    function SplitTextAnimator (target, config) {
      let originalOnSplit = config.onSplit,
        subscribers = [],
        self = SplitText.create(target, {
          ...config,
          autoSplit: true,
          onSplit (self) {
            subscribers.forEach((f) => f(self));
            originalOnSplit && originalOnSplit(self);
          },
        });
      self.animate = (create) => {
        let animation,
          onSplit = (self) => {
            let parent, startTime;
            if (animation) {
              parent = animation.parent;
              startTime = animation.startTime();
              animation.kill();
            }
            animation = create && create(self);
            parent && parent.add(animation, startTime || 0);
          };
        subscribers.push(onSplit);
        onSplit(self);
        return animation;
      };
      return self;
    };
  }, {
    dependencies: [isReady],
    revertOnUpdate: true,
    scope: homeRef,
  });

  return (
    <main className="page-wrapper" ref={homeRef}>
      <section className={styles.hero + " hero"}>
        <div className={styles["hero-noise"] + " hero-noise"} />
        <div className={styles["hero-content"] + " hero-content"}>
          <h3 className={styles["hero-eyebrow"] + " hero-eyebrow"}>GSAP SplitText</h3>
          <h1 className={styles["hero-title"] + " hero-title"}>
            Build Text Animations that
            <br />
            <span>actually move</span> people
          </h1>
          <p className={styles["hero-description"] + " hero-description"}>
            SplitText is our tool for crafting high-performance text animations.
            Designed for developers who care about the details.
          </p>
          <div className={styles["hero-actions"] + " hero-actions"}>
            <a href="https://gsap.com/docs/v3/Plugins/SplitText/" target="_blank" className={`${styles.btn} ${styles["btn-primary"]} btn btn-primary`}>
              Get started
              <svg
                xmlns="http://www.w3.org/2000/svg"
                x="0px"
                y="0px"
                width={25}
                height={25}
                viewBox="0 0 48 48"
              >
                <path
                  fill="none"
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeMiterlimit={10}
                  strokeWidth={3}
                  d="M6.5,20.5v-5c0-3.3,2.7-6,6-6h10"
                />
                <path
                  fill="none"
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeMiterlimit={10}
                  strokeWidth={3}
                  d="M38.5,25.5v10c0,3.3-2.7,6-6,6h-20c-3.3,0-6-2.7-6-6v-7"
                />
                <line
                  x1="23.5"
                  x2="41.5"
                  y1="24.5"
                  y2="6.5"
                  fill="none"
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeMiterlimit={10}
                  strokeWidth={3}
                />
                <polyline
                  fill="none"
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeMiterlimit={10}
                  strokeWidth={3}
                  points="27.5,6.5 41.5,6.5 41.5,20.5"
                />
              </svg>
            </a>
            <a href="https://codepen.io/collection/ExBwoK" target="_blank" className={`${styles.btn} ${styles["btn-secondary"]} btn btn-secondary`}>
              Demos Collection
              <svg
                xmlns="http://www.w3.org/2000/svg"
                x="0px"
                y="0px"
                width={25}
                height={25}
                viewBox="0 0 48 48"
              >
                <path
                  fill="none"
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeMiterlimit={10}
                  strokeWidth={3}
                  d="M6.5,20.5v-5c0-3.3,2.7-6,6-6h10"
                />
                <path
                  fill="none"
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeMiterlimit={10}
                  strokeWidth={3}
                  d="M38.5,25.5v10c0,3.3-2.7,6-6,6h-20c-3.3,0-6-2.7-6-6v-7"
                />
                <line
                  x1="23.5"
                  x2="41.5"
                  y1="24.5"
                  y2="6.5"
                  fill="none"
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeMiterlimit={10}
                  strokeWidth={3}
                />
                <polyline
                  fill="none"
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeMiterlimit={10}
                  strokeWidth={3}
                  points="27.5,6.5 41.5,6.5 41.5,20.5"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>
      <section className={styles["cards-section"]}>
        <h1>Explore other GSAP Tools</h1>
        <div className={styles["cards-grid"]}>
          {
            cardsData.map((c, i) => <article key={`card-${i}`} className={styles.card + " card"}>
              <div className={styles["card-image-container"]}>
                <img
                  className={styles["card-image"]}
                  src={c.src}
                  alt={c.alt}
                />
              </div>
              <div className={styles["card-body"]}>
                <p className={styles["card-tag"]}>{c.tag}</p>
                <h2 className={styles["card-title"]}>{c.title}</h2>
                <p className={styles["card-desc"]}>
                  {c.description} <a className={styles.link} target="_blank" href={c.link}>Read More</a>
                </p>
              </div>
            </article>)
          }
        </div>
      </section>
    </main>
  );
}
