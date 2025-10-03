import styles from "./ProfileCard.module.css";

export default function ProfileCard({
  name = "Your Name",
  age = 20,
  description = "This is a short description about me.",
  imageUrl = "https://picsum.photos/200"
}) {
  return (
    <div className={styles.card}>
      <img
        src={imageUrl}
        alt={name}
        className={styles.avatar}
      />
      <h2 className={styles.name}>{name}</h2>
      <p className={styles.age}>Age: {age}</p>
      <p className={styles.desc}>{description}</p>
    </div>
  );
}
