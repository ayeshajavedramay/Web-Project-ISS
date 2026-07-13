import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const ProductContext = createContext();

export function ProductProvider({ children }) {
    // Initial state is empty, and will be loaded dynamically from the database
    const [products, setProducts] = useState([]);

    // Fetch products dynamically from the database when the app loads
    useEffect(() => {
        axios.post("https://iss.site.je/Database/fetch_product.php")
            .then((response) => {
                if (response.data && Array.isArray(response.data)) {
                    setProducts(response.data);
                }
            })
            .catch((error) => {
                console.error("Error loading products from database:", error);
            });
    }, []);

    return (
        <ProductContext.Provider value={{ products, setProducts }}>
            {children}
        </ProductContext.Provider>
    );
}


