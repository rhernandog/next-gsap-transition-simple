import Image from "next/image";
import { Link as TransitionLink } from "next-transition-router";

export default function Header () {
  return (
    <header className="header">
      <div className="brand">
        <Image
          src="https://assets.codepen.io/16327/gsap-logo-light.svg"
          alt="Logo"
          loading="eager"
          fill
        />
      </div>

      <nav>
        <ul>
          <li>
            <TransitionLink href="/">Home</TransitionLink>
          </li>
          <li>
            <TransitionLink href="/svg-animations">SVG Animations</TransitionLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};