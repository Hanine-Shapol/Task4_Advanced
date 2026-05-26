import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import styles from "./ReadItems.module.css"; 
import type { Item } from "../interfaces";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import defaultImage from "/assets/imgs/defaultImage.png"; 
import PopUp from "../components/PopUp";

const ReadItems = () => {
    const [items, setItems] = useState<Array<Item>>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [loading, setLoading] = useState<boolean>(true);
    const [deletedItemId , setDeletedItemId]=useState< number | null >(null)
    const [refresh ,setrefresh] = useState<boolean>(false);
    const itemsPerPage = 8; 
    const navigator =useNavigate()
useEffect(() => {
    setLoading(true);

    axios.get("https://dashboard-i552.onrender.com/api/items", {
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("userToken")}`,
            "Accept": "application/json"
        }
    })
    .then((response) => {
        setItems(response.data);
    })
    .catch((err) => {
        console.error("Can not bring data", err);
    })
    .finally(() => {
        setLoading(false);
    });

}, [refresh]);
        const deleteItem =(id :number)=>{
        axios.delete(`https://dashboard-i552.onrender.com/api/items/${id}` , {
            headers:{
                        "Authorization": `Bearer ${localStorage.getItem("userToken")}`,
                        "Accept": "application/json"
            }
        })
        .then(res =>{setrefresh(!refresh)
        setDeletedItemId(null)
        })
        .catch(err=>console.log(err))
    }
    const showItem =(id :number)=>{
        navigator(`/dashboard/showitem/${id}`)
    }
    const EditItem =(id :number)=>{
        navigator(`/dashboard/edititem/${id}`)
    }
    const filteredItems = items.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);

    return (
        <div className={styles.pageContainer}>
            <div className={styles.topBar}>
                <input 
                    type="text" 
                    placeholder="Search product by name" 
                    className={styles.searchBar}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Link to="/dashboard/additems" className={styles.addBtn}>ADD NEW PRODUCT</Link>
            </div>

            {loading ? (
                <p className={styles.loading}><AiOutlineLoading3Quarters /></p>
            ) : (
                <div className={styles.gridContainer}>
                    {currentItems.map((item) => (
                        <div key={item.id} className={styles.card} >
                            <img
                                src={item.image_url} 
                                alt={item.name} 
                                className={styles.productImage}
                                onError={(e) => { (e.target as HTMLImageElement).src = defaultImage; }}
                            />
                            <div className={styles.overlay} onClick={()=>showItem(item.id)}>
                                <h3>{item.name}</h3>
                            <div className={styles.BTNs}>
                                <button className={styles.edit} onClick={(event)=>{event.stopPropagation(); EditItem(item.id)}} > Edit</button>
                                <button className={styles.delete} onClick={(event)=>{event.stopPropagation(); setDeletedItemId(item.id)}}>Delete</button>
                            </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            {/* deleteItem */}
            <div className={styles.pagination}>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={currentPage === page ? styles.activePage : styles.pageBtn}
                    >
                        {page}
                    </button>
                ))}
            </div>
            {deletedItemId !== null &&(
                <PopUp
                message="Are you sure you want to delete the product?"
                buttons={[
                    {
                        content: "YES",
                        onClick :()=>deleteItem(deletedItemId)
                    },
                    {
                        content: "NO",
                        onClick:()=>setDeletedItemId(null)
                    }
                ]}
                />
            )}
        </div>
    );
};

export default ReadItems;