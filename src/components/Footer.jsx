import React from "react"
import "./Footer.css"

export default function Footer() {
    return (
        <footer className="footer">
            {new Date().getFullYear()} - {new Date().getMonth() + 1} My website. All rights reserved.
        </footer>
    )
}