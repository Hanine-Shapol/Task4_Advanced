import { IoIosArrowDropleft } from "react-icons/io";
import Registerform from "../components/Registerform/Registerform";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import type { ItemAdded } from "../interfaces"; 
import styles from "./AddItems.module.css";

const AddItems = () => {
    const navigate = useNavigate();
    const [data, setdata] = useState<ItemAdded | null>(null);

    useEffect(() => {
        if (data) {
            const formData = new FormData();
            formData.append("name", data.name);
            formData.append("price", data.price.toString());
            if (data.image) {
                formData.append("image", data.image);
            }

            const token = localStorage.getItem("userToken");

            axios.post("https://dashboard-i552.onrender.com/api/items", formData, {
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json",
                    "Content-Type": "multipart/form-data"
                },
            })
            .then(res => {
                console.log("Item added successfully", res.data);
                navigate("/dashboard");
            })
            .catch(err => {
                console.error("Somthing wrong happend with connection ", err.response?.data || err.message);
            });
        }
    }, [data, navigate]);

    return (
        <div>
            <button onClick={() => navigate("/dashboard")} className={styles.BackBTN}>
                <IoIosArrowDropleft className={styles.BackIcon} />
            </button>
            <Registerform
                variant="add"
                title="ADD NEW ITEM"
                inputs={[
                    { type: "text", placeholder: "Enter the product name", name: "name" },
                    { type: "text", placeholder: "Enter the product price", name: "price" },
                    { type: "file", name: "image" }
                ]}
                submitBTN="Save"
                setdata={setdata} 
            />
        </div>
    );
};

export default AddItems;