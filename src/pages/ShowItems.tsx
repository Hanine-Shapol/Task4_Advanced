import axios from "axios"
import { useEffect, useState } from "react"
import { AiOutlineLoading3Quarters } from "react-icons/ai"
import { useNavigate, useParams } from "react-router-dom"
import styles from "./ShowItem.module.css"
import type { ItemShowed } from "../interfaces"
import { IoIosArrowDropleft } from "react-icons/io"
import defaultImage from "/assets/imgs/defaultImage.png";
const ShowItems = () => {
    const { id } = useParams()
    const [Item, setItem] = useState<ItemShowed>()
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()
    useEffect(() => {
        setLoading(true)
        axios.get(`https://dashboard-i552.onrender.com/api/items/${id}`, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("userToken")}`,
                "Accept": "application/json"
            }
        })
            .then((res) => {
                console.log(res.data)
                setItem(res.data)
            })
            .catch(err => console.log(err))
            .finally(() => {
                setLoading(false)
            })
    }, [id])
    if (loading) {
        return (
            <p className={styles.loading}><AiOutlineLoading3Quarters /></p>
        )
    }
    if (!Item) {
        return (
            <p>Item Not Found</p>
        )
    }
    return (
        <div className={styles.ItemContainer}>
            <button onClick={() => navigate("/dashboard")} className={styles.BackBTN}>
                <IoIosArrowDropleft className={styles.BackIcon} />
            </button>
            <h2 className={styles.ItemName}>{Item.name}</h2>
            <img src={Item.image_url} alt={Item.name} className={styles.ItemImg}
                onError={(e) => { (e.target as HTMLImageElement).src = defaultImage; }}
            />
            <div className={styles.div}>
                <p className={styles.ItemDetails}>Price : <span className={styles.Itemspan}>{Item.price} $</span></p>
                <p className={styles.ItemDetails}>Added At : <span className={styles.Itemspan}>{new Date(Item.created_at).toLocaleDateString("en-GB")}</span></p>
            </div>
            <p className={styles.padding}>Updated At : <span className={styles.Itemspan}>{new Date(Item.updated_at).toLocaleDateString("en-GB")}</span></p>
        </div>
    )
}
export default ShowItems
