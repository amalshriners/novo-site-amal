"use client";

export default function RedirectButton({
    name,
    url,
    className,
}: {
    name?: string;
    url?: string;
    className?: string;
}) {
    return (
        <button
            className={className}
            onClick={() => window.open(url, "_blank")}
        >
            {name}
        </button>
    );
}
