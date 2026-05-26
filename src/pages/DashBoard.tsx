import { useEffect } from "react";
import { BsBoxes } from "react-icons/bs";
import { CiBookmark } from "react-icons/ci";
import { LuLogOut } from "react-icons/lu";
import { Outlet, useNavigate } from "react-router-dom";
import Aslide from "../components/Aslide";
import styles from "./Dashboard.module.css";

const Dashboard = () => {
    const navigation = useNavigate();
    
    useEffect(() => {
        const token = localStorage.getItem("userToken");
        if (!token) {
            navigation("/login");
        }
    }, [navigation]);

    return (
        <div className={styles.layoutContainer}>
            <Aslide
                logo="/assets/imgs/logo.png"
                profile="/assets/imgs/profile.jpg"
                user_name={localStorage.getItem("user_name") ?? "Hanine"}
                BTNs={[
                    { icon: <BsBoxes />, BTNcontent: "Products" },
                    { icon: <CiBookmark />, BTNcontent: "Favorites" },
                    { icon: <CiBookmark />, BTNcontent: "order list" }
                ]}
                logoutIcon={<LuLogOut />}
                LogOutBTN="Logout"
            />
            
            <div className={styles.contentWrapper}>
                <Outlet />
            </div>
        </div>
    );
};

export default Dashboard;