"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/project";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
    const [query, setQuery] = useState("");

    const filtered = projects.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div>
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects..."
                className="mt-4 border p-2"
            />

            {filtered.length === 0 ? (
                <p className="mt-4">No Projects found</p>
            ) : (
                <ul className="mt-4 space-y-2">
                    {filtered.map((p) => (
                        <li key={p.slug}>
                            <Link href={`/projects/${p.slug}`} className="underline">
                                {p.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}