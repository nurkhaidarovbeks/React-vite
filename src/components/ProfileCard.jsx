import React from "react";
import "./ProfileCard.css";

export default function ProfileCard(props) {
    return (
        <div className="card">
            <img
                src="https://i.pravatar.cc/150"
                alt="User Avatar"
                className="avatar"
            />
            <h2>Nurkhaidarov Beksultan</h2>
            <p>Email: bnurkhaidarov@gmail.com</p>
        </div>
    );
}