import { cn } from "@/lib/utils";
import styles from "./portrait.module.css";

export default function Portrait({ className, lazy = false }: { className?: string; lazy?: boolean }) {
  return (
    <div className={cn(styles.portrait, className)}>
      <div className={styles.ring} aria-hidden="true" />
      <div className={styles.window}>
        <img src="/assets/me/abhinav-cutout.webp" alt="Abhinav Srivastava" width={720} height={840} loading={lazy ? "lazy" : "eager"} />
      </div>
    </div>
  );
}
