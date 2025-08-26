import React from "react";
import Header from "./components/Header";
import Profile from "./components/ProfileCard";
import Footer from "./components/Footer";
import "./App.css"
import ProfileCard from "./components/ProfileCard";

export default function App() {
    return (
        <div className="app">
            <Header />
            <main>
                <ProfileCard />
            </main>
            <Footer />
        </div>
    );
}