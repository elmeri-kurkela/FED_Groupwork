import type { ReactNode } from "react"
import styles from "./DashBoardCard.module.css"

type DashboardCardProps = {
  title: string
  children?: ReactNode
}

{
  /* Acts as a base for all other card components*/
}
const DashboardCard = ({ title, children }: DashboardCardProps) => {
  return (
    <section className={styles.card}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export default DashboardCard
