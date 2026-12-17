"use client";

import { useEffect, useState } from "react";

export default function Admin() {
    const [products, setProducts] = useState([]);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");

    async function loadProducts() {
        const res = await fetch("/api/products");
        const data = await res.json();
        setProducts(data);
    }

    useEffect(() => {
        loadProducts();
    }, []);
    
    async function addProduct(e) {
        e.preventDefault();
        await fetch("/api/products", {
            method: "POST",
            headers: {"Content-Type": "application/json" },
            body: JSON.stringify({ name, price: Number(price), description }),
        });
        setName("");
        setPrice("");
        setDescription("");
        loadProducts();
    }

    async function deleteProduct(id) {
        await fetch(`/api/products/${id}`, {method: "DELETE"});
        loadProducts();
    }
    
    return (
        <main>
            <h1>Admin: Manage Products</h1>

            <form onSubmit={addProduct}>
                <input 
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    placeholder="Price"
                    type="number"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                />
                <input
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <button type="submit">Add Product</button>
            </form>

        {products.map((p) => (
            <div key={p._id}>
                <h3>
                    {p.name} - ${p.price}
                </h3>
                <p>{p.description}</p>
                <button onClick={() => deleteProduct(p._id)}>Delete</button>
            </div>
        ))}
        </main>
    );
}