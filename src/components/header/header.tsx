"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./style.module.scss";
import { opacity } from "./anim";
import Nav from "./nav";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { config } from "@/data/config";
import OnlineUsers from "../realtime/online-users";
import { GameTrigger } from "../game/game-trigger";

interface HeaderProps {
  loader?: boolean;
  // server-rendered slot; client header can't fetch it itself without a mount-time shift
  githubStars?: React.ReactNode;
}

const Header = ({ loader, githubStars }: HeaderProps) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const isHome = usePathname() === "/";
  // the 3D scene rests while the menu covers it
  useEffect(() => {
    document.body.toggleAttribute("data-menu-open", isActive);
    return () => document.body.removeAttribute("data-menu-open");
  }, [isActive]);
  return (
    <motion.header
      className={cn(
        styles.header,
        "transition-colors delay-100 duration-500 ease-in z-[1000]"
      )}
      style={{
        background: isActive ? "rgb(5 9 17)" : "linear-gradient(rgb(5 9 17 / 0.94) 70%, transparent)",
        // backgroundImage:
        //   "linear-gradient(0deg, rgba(0, 0, 0, 0), rgb(0, 0, 0))",
      }}
      initial={{
        y: -80,
      }}
      animate={{
        y: 0,
      }}
      transition={{
        delay: loader ? 3.5 : 0, // 3.5 for loading, .5 can be added for delay
        duration: 0.8,
      }}
    >
      {/* <div
        className="absolute inset-0 "
        style={{
          mask: "linear-gradient(rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0) 12.5%)",
        }}
      >
      </div> */}
      <div className={cn(styles.bar, "flex items-center justify-between")}>
        <Link href="/" className="flex items-center justify-center">
          <Button variant={"link"} className="text-md">
            {config.author}
          </Button>
        </Link>

        {isHome && process.env.NEXT_PUBLIC_WS_URL && (
          <div className="flex items-center">
            <GameTrigger className="mr-3" />
            <OnlineUsers />
          </div>
        )}
        {githubStars}
        <Link href="/profile" className="!static ml-auto mr-5 whitespace-nowrap text-sm font-semibold normal-case !text-[#ffb86b] underline-offset-4 hover:underline">
          Quick profile
        </Link>
        <Button
          variant={"ghost"}
          onClick={() => setIsActive(!isActive)}
          aria-label={isActive ? "Close menu" : "Open menu"}
          aria-expanded={isActive}
          className={cn(
            styles.el,
            "m-0 p-0 h-6 bg-transparent flex items-center justify-center"
          )}
        >
          <div className="relative hidden md:flex items-center">
            <motion.p
              variants={opacity}
              animate={!isActive ? "open" : "closed"}
            >
              Menu
            </motion.p>
            <motion.p variants={opacity} animate={isActive ? "open" : "closed"}>
              Close
            </motion.p>
          </div>
          <div
            className={`${styles.burger} ${isActive ? styles.burgerActive : ""
              }`}
          ></div>
        </Button>
      </div>
      {isActive && (
        <div onClick={() => setIsActive(false)} className={styles.background}></div>
      )}
      <AnimatePresence mode="wait">
        {isActive && <Nav setIsActive={setIsActive} />}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
