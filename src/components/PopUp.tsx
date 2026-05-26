import type { PopUpProps } from "../interfaces"
import styles from "./PopUp.module.css"
const PopUp = ({message , buttons} :PopUpProps) => {
  return (
    <div className={styles.overlayBackGround}>
            <div className={styles.PopContainer}>
      <h2 className={styles.message}>{message}</h2>
      <div className={styles.BTNs}>
        {buttons.map((btn , index)=>{
        return(
            <button key={index} className={styles.btn} onClick={btn.onClick}>{btn.content}</button>
        )
      })}
      </div>
    </div>
    </div>
  )
}

export default PopUp
