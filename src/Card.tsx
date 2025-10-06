import React from "react";
import "./Card.css";

interface CardTemplate {
    title: string;
    description: string;
}

const Card: React.FC<CardTemplate> = ({ title, description }) => {
    return (
        <div className="card">
            <h2 className="card-title">{title}</h2>
            <p className="card-description">{description}</p>
        </div>
    );
};

export default Card;