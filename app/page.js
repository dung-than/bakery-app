"use client";

import { use, useEffect, useState } from "react";

export default function Home() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("/api/products")
            .then((res) => res.json())
            .then((data) => setProducts(data));
    
    }, []);

    return (
        <main>
            <h1>Welcome to the Bakery!</h1>
            {
                products.map((p) => (
                    <div key={p._id}>
                        <h3>{p.name} - ${p.price}</h3>
                        <p>{p.description}</p>
                    </div>
                ))            
            }
        </main>
    );   
}