import { useEffect, useState } from "react";
import styles from "./Edit.module.css";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { IoIosArrowDropleft } from "react-icons/io";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import type { Item, ItemAdded, LoginProps, SignUpProps } from "../interfaces";
import Registerform from "../components/Registerform/Registerform";
const EditItem = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState<boolean>(true);
    const [oldData, setOldData] = useState<Item>();

    const handleUpdate = (formData: LoginProps | SignUpProps | ItemAdded): void => {
        const itemData = formData as ItemAdded;
        
        const payload = new FormData();
        payload.append("_method", "PUT");
        payload.append("name", itemData.name);
        payload.append("price", itemData.price.toString());

        if (itemData.image instanceof Blob) {
            payload.append("image", itemData.image);
        }

        axios.post(`https://dashboard-i552.onrender.com/api/items/${id}`, payload, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("userToken")}`,
                "Content-Type": "multipart/form-data"
            }
        })
        .then(() => {
            navigate("/dashboard");
        })
        .catch(err => console.error("Error:", err));
    };

    useEffect(() => {
        axios.get(`https://dashboard-i552.onrender.com/api/items/${id}`, {
            headers: { "Authorization": `Bearer ${localStorage.getItem("userToken")}` }
        })
        .then(res => { setOldData(res.data); setLoading(false); })
        .catch(() => setLoading(false));
    }, [id]);

    if (loading) return <p className={styles.loading}><AiOutlineLoading3Quarters /></p>;

    return (
        <div>
            <button onClick={() => navigate("/dashboard")} className={styles.BackBTN}>
                <IoIosArrowDropleft className={styles.BackIcon} />
            </button>
            {oldData && (
                <Registerform
                    variant="add"
                    title="Edit Item"
                    inputs={[
                        { name: "name", type: "text", value: oldData.name },
                        { name: "price", type: "text", value: oldData.price },
                        { name: "image", type: "file", value: oldData.image_url }
                    ]}
                    submitBTN="Save"
                    setdata={handleUpdate as (data: LoginProps | SignUpProps | ItemAdded) => void}
                />
            )}
        </div>
    );
};

export default EditItem;