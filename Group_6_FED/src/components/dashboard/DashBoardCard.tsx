import styles from "./DashBoardCard.module.css";

type DashboardCardProps = {
  title: string;
  value: number;
  description: string;
};

{
  /* Acts as a base for all other card components*/
}
const DashboardCard = ({ title, value, description }: DashboardCardProps) => {
  return (
    <section className={styles.card} aria-labelledby={`${title}-heading`}>
      <h2 id={`${title}-heading`}>{title}</h2>
      <p className={styles.value}>{value}</p>
      <p className={styles.description}>{description}</p>
    </section>
  );
};

export default DashboardCard;
