import { Outlet } from "react-router-dom"
import styles from "./Register.module.css"
const Register = () => {
  return (
    <div className={styles.container}>
      <Outlet/>
    </div>
  )
}

export default Register
