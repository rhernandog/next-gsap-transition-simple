"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { useRef } from "react";
import { useTransitionState } from "next-transition-router";

import { pathEase } from "../helpers/pathEase";
import styles from "./svg-animations.module.css";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(CustomEase, DrawSVGPlugin, MorphSVGPlugin, ScrollTrigger);
}

export default function PageTwo() {
  const { stage, isReady } = useTransitionState();
  
  const morphContainer = useRef();
  const drawSection = useRef();

  useGSAP(() => {
    if (isReady === false && stage !== "none") return;
    const shapes = gsap.utils.toArray(".shape");

    const tl = gsap.timeline({
      defaults: { duration: 2, ease: "expo.inOut" },
      repeat: -1
    });

    shapes.forEach((shape, i) => {
      tl.to("#morph", { morphSVG: shapes[i] });
    });
  }, {
    scope: morphContainer
  });

  useGSAP(() => {
    const easing = pathEase('#drawPath', { 
      smooth:true,
    });
    gsap.from("#drawPath", {
      drawSVG: 0,
      duration: 1,
      ease: "none",
      // ease: CustomEase.create("custom", "M0,0 C0,0 0.302,0.302 0.574,0.574 0.629,0.629 0.869,0.805 0.934,0.84 0.972,0.86 1,1 1,1"),
      // ease: easing,
      scrollTrigger: {
        trigger: drawSection.current,
        start: "top center",
        end: "bottom 75%",
        scrub: true,
        // markers: true,
      },
    });
    ScrollTrigger.batch("h3", {
      start: "center 70%",
      end: "center 70%",
      // markers: true,
      onEnter: (e) => {
        gsap.to(e, { autoAlpha: 1, duration: 0.35, ease: "power1.inOut" });
      },
      onLeaveBack: (e) => {
        gsap.to(e, { autoAlpha: 0, duration: 0.35, ease: "power1.inOut" });
      },
    });
  }, {
    scope: drawSection,
  });

  return (
    <main className="page-wrapper">
      <section className={styles.hero}>
        <div className={styles["svg-container"]}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
            height="100%"
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id="bg1" cx="20%" cy="30%" r="60%">
                <stop offset="0%" stopColor="#ff8709"></stop>
                <stop offset="100%" stopColor="#e5cfe6"></stop>
              </radialGradient>
              <radialGradient id="bg2" cx="85%" cy="75%" r="55%">
                <stop offset="0%" stopColor="#e5cfe6"></stop>
                <stop offset="100%" stopColor="#ff8709" stopOpacity="0.5"></stop>
              </radialGradient>
              <radialGradient id="blob1" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ff8709" stopOpacity="0.75"></stop>
                <stop offset="100%" stopColor="#ff8709" stopOpacity="0"></stop>
              </radialGradient>
              <radialGradient id="blob2" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#e5cfe6" stopOpacity="0.9"></stop>
                <stop offset="100%" stopColor="#e5cfe6" stopOpacity="0"></stop>
              </radialGradient>
              <radialGradient id="blob3" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#e5cfe6" stopOpacity="0.55"></stop>
                <stop offset="100%" stopColor="#ff8709" stopOpacity="0"></stop>
              </radialGradient>
              <linearGradient id="bgBottom" x1="0%" x2="100%" y1="60%" y2="100%">
                <stop offset="0%" stopColor="#ff8709" stopOpacity="0.4"></stop>
                <stop offset="100%" stopColor="#e5cfe6" stopOpacity="0.6"></stop>
              </linearGradient>
              <filter id="glow" width="140%" height="140%" x="-20%" y="-20%">
                <feGaussianBlur result="blur" stdDeviation="4"></feGaussianBlur>
                <feMerge>
                  <feMergeNode in="blur"></feMergeNode>
                  <feMergeNode in="SourceGraphic"></feMergeNode>
                </feMerge>
              </filter>
            </defs>
            <path fill="url(#bg1)" d="M0 0h1200v800H0z"></path>
            <path fill="url(#bg2)" d="M0 0h1200v800H0z" opacity="0.7"></path>
            <path fill="url(#bgBottom)" d="M0 0h1200v800H0z" opacity="0.55"></path>
            <ellipse
              cx="200"
              cy="150"
              fill="url(#blob1)"
              opacity="0.85"
              rx="400"
              ry="320"
            ></ellipse>
            <ellipse
              cx="1000"
              cy="640"
              fill="url(#blob2)"
              opacity="0.9"
              rx="380"
              ry="300"
            ></ellipse>
            <ellipse
              cx="650"
              cy="380"
              fill="url(#blob3)"
              opacity="0.5"
              rx="480"
              ry="340"
            ></ellipse>
            <ellipse
              cx="1100"
              cy="100"
              fill="#ff8709"
              opacity="0.2"
              rx="280"
              ry="220"
            ></ellipse>
            <g fill="none" stroke="#e4ed93" strokeLinecap="round" filter="url(#glow)">
              <path
                strokeWidth="1.6"
                d="M-20 80c200-60 440 60 680-20s300-80 580 40"
                opacity="0.18"
              ></path>
              <path
                strokeWidth="1.4"
                d="M-20 120c270 80 570-40 820 60s250 80 440-20"
                opacity="0.15"
              ></path>
              <path
                strokeWidth="1.9"
                d="M-20 155c170-95 520 45 770-35s350-80 490 10"
                opacity="0.2"
              ></path>
              <path
                strokeWidth="1.3"
                d="M-20 190c320-10 620-30 870 30s250 80 390-10"
                opacity="0.14"
              ></path>
              <path
                strokeWidth="2"
                d="M-20 225c120-125 470 35 800-45s270-60 460 70"
                opacity="0.19"
              ></path>
              <path
                strokeWidth="1.5"
                d="M-20 260c240 80 500-120 780 0s260 120 480 30"
                opacity="0.16"
              ></path>
              <path
                strokeWidth="1.7"
                d="M-20 310c220-90 540-130 840-70s260-60 420 80"
                opacity="0.18"
              ></path>
              <path
                strokeWidth="1.4"
                d="M-20 350c370 70 670-50 970 30s200 60 290-20"
                opacity="0.14"
              ></path>
              <path
                strokeWidth="1.8"
                d="M-20 385c200-85 420 55 700-45s270-80 560 60"
                opacity="0.17"
              ></path>
            </g>
          </svg>
        </div>
        <div className={styles.content + " panel"}>
          <h1>SVG Animations</h1>
          <h3>Morph and Draw your SVG paths as you saw fit with our powerful SVG Plugins</h3>
          <a className="button" href="https://gsap.com/svg/" target="_blank" rel="noopener noreferrer">Explore our SVG Tools</a>
        </div>
      </section>
      <section className={`${styles["svg-section"]} panel light`}>
        <h1 className={styles.title}>Morph SVG Plugin</h1>
        <div
          className={styles["morph-svg-container"]}
          ref={morphContainer}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            id="svg-stage"
            fill="none"
            viewBox="0 0 100 100"
          >
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="99" y2="99" gradientUnits="userSpaceOnUse">
                <stop offset="0.2" stopColor="rgb(255, 135, 9)" />
                <stop offset="0.7" stopColor="rgb(247, 189, 248)" />
              </linearGradient>
              <path
                id="flower"
                fill="#FF8709"
                d="M73.866 3.508c12.488 0 22.612 10.127 22.612 22.619s-10.124 22.62-22.612 22.62c-1.64 0-3.239-.178-4.78-.51v4.032c1.541-.331 3.14-.507 4.78-.507 12.488 0 22.612 10.127 22.612 22.619S86.354 97 73.866 97 51.254 86.873 51.254 74.38c0-1.485.145-2.936.418-4.342h-3.851c.273 1.406.418 2.857.418 4.343C48.239 86.873 38.116 97 25.627 97S3.015 86.873 3.015 74.38c0-12.491 10.124-22.618 22.612-22.618 1.55 0 3.062.156 4.523.453v-3.923a22.7 22.7 0 0 1-4.523.454c-12.488 0-22.612-10.127-22.612-22.619S13.14 3.507 25.627 3.507c12.488.001 22.612 10.128 22.612 22.62 0 1.55-.156 3.062-.452 4.523h3.92a22.7 22.7 0 0 1-.453-4.523c0-12.492 10.124-22.62 22.612-22.62"
                className="shape"
              ></path>
              <path
                id="windmill"
                fill="#0AE448"
                d="M60.486 49.396h34.973a.54.54 0 0 1 .541.535v44.424c0 .297-.246.54-.547.538-24.956-.287-45.135-20.232-45.452-44.908v44.48a.54.54 0 0 1-.541.535H4.547a.54.54 0 0 1-.544-.54c.292-24.88 20.771-44.957 45.996-44.96H4.54A.54.54 0 0 1 4 48.965V4.54c0-.297.246-.541.547-.538 24.956.286 45.135 20.231 45.452 44.908V4.536A.54.54 0 0 1 50.54 4h44.913c.3 0 .547.244.544.54-.251 21.365-15.39 39.19-35.633 43.8-.625.142-.52 1.056.125 1.056z"
                className="shape"
              ></path>
              <path
                id="keyframe"
                fill="#FF8709"
                fillRule="evenodd"
                d="M53.491 46.194a4 4 0 0 0 0 5.612l35.811 36.388C91.792 90.724 90 95 86.452 95H13.548c-3.549 0-5.34-4.277-2.851-6.806l35.81-36.388a4 4 0 0 0 0-5.612L10.699 9.806C8.208 7.276 10 3 13.548 3h72.903c3.549 0 5.34 4.277 2.851 6.806z"
                className="shape"
                clipRule="evenodd"
              ></path>
              <path
                id="lightning"
                fill="#0AE448"
                fillRule="evenodd"
                d="M65.843 4a2 2 0 0 1 1.784 2.903l-8.141 16.093c-.673 1.33.293 2.903 1.784 2.903h8.123c1.57 0 2.528 1.727 1.697 3.059L29.228 96 41.37 46.864a2 2 0 0 0-1.941-2.48h-9.426a2 2 0 0 1-1.846-2.77L43.356 5.229A2 2 0 0 1 45.201 4z"
                className="shape"
                clipRule="evenodd"
              ></path>
              <path
                id="keyhole"
                fill="#0AE448"
                d="m10.05 88.306 18.72-37.144a26.76 26.76 0 0 1-5.419-16.538C23.541 20.086 35.471 8.21 50.1 8.003 64.727 7.795 77.65 19.947 77.65 34.984c0 6.07-2.017 11.67-5.42 16.18l18.718 37.144a.478.478 0 0 1-.43.692H10.481a.48.48 0 0 1-.43-.692z"
                className="shape"
              ></path>
              <path
                id="union"
                fill="#FF8709"
                d="M92.509 9a.49.49 0 0 1 .491.49C92.753 30.564 76.591 47.835 55.897 50 76.59 52.165 92.75 69.436 93 90.51a.49.49 0 0 1-.491.49H10.49a.49.49 0 0 1-.491-.49C10.247 69.436 26.408 52.165 47.103 50 26.408 47.835 10.249 30.564 10 9.49a.49.49 0 0 1 .491-.49z"
                className="shape"
              ></path>
              <path
                id="scrolltrigger"
                fill="#0AE448"
                d="M71.398 63.06H88C88 81.802 71.436 97 51 97S14 81.802 14 63.06h16.603C20.597 56.987 14 46.57 14 34.738h19.157C21.737 28.96 14 17.806 14 5h74c0 12.806-7.737 23.96-19.157 29.738H88c0 11.831-6.598 22.249-16.602 28.32z"
                className="shape"
              ></path>
              <path
                id="star"
                fill="#FF8709"
                d="M94.99 43.075H65.401l20.909-20.9a2.02 2.02 0 0 0 0-2.836l-5.545-5.527a2 2 0 0 0-2.833 0L56.926 34.81V5.003A2.017 2.017 0 0 0 54.916 3h-7.833a2.007 2.007 0 0 0-1.997 2.003v28.95L24.14 13.015a2.014 2.014 0 0 0-2.845 0l-5.533 5.539a1.984 1.984 0 0 0 0 2.823l21.708 21.71H7.01c-1.114 0-2.01.892-2.01 2.002v7.832a2.01 2.01 0 0 0 2.01 2.003h29.819L15.703 76.043a1.984 1.984 0 0 0 0 2.823l5.532 5.539a1.99 1.99 0 0 0 2.845 0l21.006-20.997v29.589c0 1.098.896 2.003 1.997 2.003h7.834c1.101 0 2.01-.905 2.01-2.003V62.539L77.98 83.585a1.993 1.993 0 0 0 2.845 0l5.533-5.527a2 2 0 0 0 0-2.836l-20.315-20.31H94.99A2.01 2.01 0 0 0 97 52.91v-7.832c0-1.11-.896-2.003-2.01-2.003M56.2 53.163l-.085-.06h.049v-.036l.072.072-.072-.036z"
                className="shape"
              ></path>
              <path
                id="bang"
                fill="#0AE448"
                d="M33.807 67.483 19.185 97.147c-.277.56.39 1.109.88.725L50.48 73.956a.58.58 0 0 1 .885.212l7.323 15.655a.582.582 0 0 0 1.081-.065l7.494-22.642a.58.58 0 0 1 .965-.229l21.55 21.703c.467.47 1.23-.082.933-.678l-14.269-28.74c-.233-.466.213-.985.705-.818l21.082 7.078c.583.197 1.032-.534.597-.971L76.48 41.957a.588.588 0 0 1 .227-.971l20.456-6.867c.626-.211.478-1.144-.184-1.144H76.903a.586.586 0 0 1-.484-.913L91.102 9.881c.332-.502-.21-1.121-.746-.851L59.909 24.36a.58.58 0 0 1-.813-.341L51.61 1.4c-.178-.535-.93-.535-1.104 0l-7.401 22.36a.58.58 0 0 1-.965.229L27.84 9.588c-.423-.426-1.128-.015-.976.566l5.603 21.107a.585.585 0 0 1-.83.675L4.854 18.068c-.591-.305-1.148.463-.679.936l21.458 21.609a.588.588 0 0 1-.227.971L4.95 48.451c-.626.21-.478 1.144.184 1.144h20.87c.471 0 .748.534.477.924L10.807 73.07c-.323.464.128 1.074.662.892l21.63-7.295c.492-.167.938.35.708.819z"
                className="shape"
              ></path>
              <path
                id="leaf"
                fill="#FF8709"
                d="M90.513 8.183a.486.486 0 0 1 .487.485v40.514C90.901 71.771 72.538 90.046 49.913 90 27.241 89.954 9 71.284 9 48.608V8.485c0-.268.22-.487.487-.485C31.907 8.26 50 26.516 50 48.999 50.099 26.6 68.154 8.444 90.513 8.183"
                className="shape"
              ></path>
              <path
                id="join"
                fill="#0AE448"
                d="M38.848 4c18.141 0 32.848 14.746 32.848 32.936q0 .285-.007.57H96V95H38.658V69.867C20.604 69.765 6 55.061 6 36.935 6 18.746 20.706 4 38.848 4"
                className="shape"
              ></path>
              <path
                id="horizontal"
                fill="#FF8709"
                d="M93 49.5C93 74.076 86.957 94 79.502 94c-3.902 0-7.416-5.46-9.878-14.192C67.159 88.539 63.645 94 59.743 94c-4.353 0-8.226-6.796-10.691-17.346C46.584 87.204 42.71 94 38.358 94c-3.928 0-7.465-5.531-9.93-14.361C25.96 88.469 22.426 94 18.498 94 11.043 94 5 74.076 5 49.5S11.043 5 18.498 5c3.928 0 7.462 5.531 9.93 14.361C30.893 10.531 34.43 5 38.358 5c4.353 0 8.226 6.794 10.694 17.344C51.517 11.794 55.39 5 59.743 5c3.902 0 7.418 5.46 9.88 14.192C72.084 10.462 75.6 5 79.503 5 86.957 5 93 24.92 93 49.5"
                className="shape"
              ></path>
              <path
                id="chess"
                fill="#0AE448"
                d="M35.456 64.999a.53.53 0 0 1 .53.53V94.47a.53.53 0 0 1-.53.529H6.53A.53.53 0 0 1 6 94.47V65.529A.53.53 0 0 1 6.53 65zM95.471 5c.29 0 .529.238.529.53v28.942c0 .29-.238.529-.53.529H66.548a.53.53 0 0 0-.53.53V64.47c0 .29.239.529.53.529H95.47c.29 0 .529.238.529.53V94.47c0 .29-.238.529-.53.529H66.545a.53.53 0 0 1-.53-.53V65.529a.53.53 0 0 0-.529-.529H36.56a.53.53 0 0 1-.529-.53V35.53c0-.29.239-.529.53-.529h28.924c.291 0 .53-.238.53-.53V5.53c0-.29.238-.529.529-.529zM35.5 5a.53.53 0 0 1 .53.53v28.942a.53.53 0 0 1-.53.529H6.574a.53.53 0 0 1-.53-.53V5.53A.53.53 0 0 1 6.575 5z"
                className="shape"
              ></path>
            </defs>
            <path
              id="morph"
              fill="url(#grad)"
              d="M97 65.5C97 69.9183 93.4183 73.5 89 73.5L50.6065 73.5C50.2703 73.5 49.9965 73.7703 49.9922 74.1064C49.6705 86.8049 39.2759 97 26.5 97C13.5213 97 3 86.4787 3 73.5C3 63.2737 9.53201 54.573 18.6514 51.3426C22.8161 49.8673 26.5 46.4183 26.5 42L26.5 11C26.5 6.58172 30.0817 3 34.5 3L89 3C93.4183 3 97 6.58172 97 11L97 65.5Z"
              className="shape"
            ></path>
          </svg>
        </div>
        <p className={styles.description}>The MorphSVG plugin lets you seamlessly animate any SVG shape into any other SVG shape, regardless of the number of points or path complexity. It intelligently maps the coordinates between two paths and tweens them smoothly, enabling fluid, organic transformations. Perfect for creative UI animations, logo reveals, icon transitions and much more! Read more</p>
      </section>
      <section className={styles["draw-section"]} ref={drawSection}>
        <svg
          className={styles["draw-svg"]}
          viewBox="0 0 100 250"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 50 0 C 50 4, 53 8, 55 16 C 58 30, 51 37, 44 44 C 33 54, 24 67, 28 81 C 32 95, 47 101, 56 113 C 65 125, 76 137, 72 151 C 68 165, 46 172, 37 183 C 28 194, 22 204, 26 218 C 30 232, 50 240, 50 250"
            fill="none"
            stroke="#0ae448"
            strokeWidth={20}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            id="drawPath"
          />
        </svg>
        {/* top soft right curve → label on the LEFT */}
        <h3 className={styles["draw-label"]} style={{ top: "8%", left: "16%" }}>
          DrawSVG Plugin
          <span>Reveal or hide the stroke of an SVG</span>
        </h3>
        {/* Curve 1: path bends LEFT → label on the RIGHT */}
        <h3 className={styles["draw-label"]} style={{ top: "27%", left: "58%" }}>
          any svg element
          <span>path, line, circle, ellipse, etc.</span>
        </h3>
        {/* Curve 2: path bends RIGHT → label on the LEFT */}
        <h3 className={styles["draw-label"]} style={{ top: "55%", left: "16%" }}>
          draw anyway you want
          <span>you can start and end at any point of your svg</span>
        </h3>
        {/* Curve 3: path bends LEFT → label on the RIGHT */}
        <h3 className={styles["draw-label"]} style={{ top: "82%", left: "58%" }}>
          docs & demos
          <span><a href="https://gsap.com/docs/v3/Plugins/DrawSVGPlugin" target="_blank">read more</a></span>
        </h3>
      </section>
      <footer className="footer">
        <Image
          src="https://assets.codepen.io/16327/gsap-logo-green.svg"
          alt="Footer Logo"
          loading="lazy"
          fill
        />
      </footer>
    </main>
  );
}