"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    async function handleLogin(e) {
        e.preventDefault();
        const res = await fetch("/api/login", {
            method: "POST",
            headers: {"Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });
        const data = await res.json();

        if (!res.ok) {
            setMessage(data.message);
            return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);
        router.push(data.role === "admin" ? "/admin" : "/");
        }

        async function handleRegister() {
            const res = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();
            setMessage(res.ok ? "Registered! Now click Log in." : data.message);
        }

        return (
            <main>
                <h1>Log in</h1>
                <form onSubmit={handleLogin}>
                    <input
                        placeholder="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        placeholder="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit">Log in</button>
                    <button type="button" onClick={handleRegister}>
                        Register
                    </button>
                </form>
                <p>{message}</p>
            </main>
        );
    }
         