"use client";

import { useState} from "react";

export default function FavoriteButton() {
    const [favorited, setFavorited] = useState(false);
    return (
        <button
            onClick={() => setFavorited(!favorited)}
            className="mt-4 inline-block underline"
        >
            {favorited ? "Favorited" : "Add to favorites"}
        </button>
    )
}