import styles from "./SectionTitle.module.css";

// Título de sección (h2). size: "md" (Subtítulo 56px) | "lg" (Cita XL 72px).
export default function SectionTitle({ children, size = "md", accent = false, as: Tag = "h2", className = "" }) {
  if (!children) return null;
  return (
    <Tag className={`${styles.title} ${styles[size]} ${accent ? styles.accent : ""} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
