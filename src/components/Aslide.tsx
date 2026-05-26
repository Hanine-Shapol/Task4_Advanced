import { useNavigate } from "react-router-dom";
import type { SlideBarProps } from "../interfaces";
import "./Aslide.css";
import { useState } from "react";
import { TiThMenu } from "react-icons/ti";

const Aslide = ({ logo, profile, user_name, BTNs, LogOutBTN, logoutIcon }: SlideBarProps) => {
    const navigation = useNavigate();
    const [isActive, setIsActive] = useState<number | null>(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const Activation = (index: number) => {
        setIsActive(index);
    };

    const handleLogout = () => {
        localStorage.removeItem("userToken");
        navigation("/login");
    };

    return (
        <>
            <button 
                className="menu-btn" 
                onClick={() => setSidebarOpen(!sidebarOpen)}
            >
                <TiThMenu />
            </button>
            <aside className={`aslide ${sidebarOpen ? 'open' : ''}`}>
                <img src={logo} alt="LOGO Focal" className="logo" />
                <img src={profile} alt="Profile img" className="profile" />
                <p className="userName">{user_name}</p>
                <div className="BTNs">
                    {BTNs.map((BTN, index) => {
                        return (
                            <button 
                                key={index} 
                                onClick={() => Activation(index)} 
                                className={`BTN ${isActive === index ? "act" : ""}`}
                            >
                                {BTN.icon} {BTN.BTNcontent}
                            </button>
                        );
                    })}
                </div>
                <button className={`BTN LogOutBTN`} onClick={handleLogout}>
                    {LogOutBTN} {logoutIcon}
                </button>
            </aside>
        </>
    );
};

export default Aslide;