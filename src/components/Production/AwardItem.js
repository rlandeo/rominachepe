import { storyblokEditable } from "@storyblok/react/rsc";
import { AWARD_ICONS } from "@/components/ui/Icons";
import styles from "./AwardItem.module.css";

export default function AwardItem({ blok }) {
  if (!blok?.text) return null;
  const Icon = AWARD_ICONS[blok.icon] || AWARD_ICONS.trophy;
  return (
    <div {...storyblokEditable(blok)} className={styles.award}>
      <span className={styles.icon}>
        <Icon />
      </span>
      <p className={styles.text}>{blok.text}</p>
    </div>
  );
}
