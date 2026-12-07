import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import MoviePage from "./pages/MoviePage";
import "./App.css";

export default function App() {
    const [loggedInUser, setLoggedInUser] = useState(null);
    const [checkingAuth, setCheckingAuth] = useState(true);

    useEffect(() => {
        async function checkCurrentUser() {
            try {
                const response = await fetch("/api/me", {
                    credentials: "include",
                });

                if (response.ok) {
                    const data = await response.json();
                    setLoggedInUser(data.username);
                } else {
                    setLoggedInUser(null);
                }
            } catch (err) {
                setLoggedInUser(null);
            } finally {
                setCheckingAuth(false);
            }
        }

        checkCurrentUser();
    }, []);

    if (checkingAuth) {
        return <p className="status">Loading...</p>;
    }

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        loggedInUser ? (
                            <Navigate to="/app" replace />
                        ) : (
                            <AuthPage
                                loggedInUser={loggedInUser}
                                setLoggedInUser={setLoggedInUser}
                            />
                        )
                    }
                />
                <Route
                    path="/app"
                    element={
                        loggedInUser ? (
                            <MoviePage
                                loggedInUser={loggedInUser}
                                setLoggedInUser={setLoggedInUser}
                            />
                        ) : (
                            <Navigate to="/" replace />
                        )
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}