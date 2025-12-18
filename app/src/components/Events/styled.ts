"use client";
import styled from "styled-components";

export const EventsContainer = styled.div`
    background: linear-gradient(to bottom, transparent 50%, #022147 50%);
    max-width: 100%;
    .events-section {
        padding: 60px 20px;
        max-width: 1200px;
        margin: 0 auto;
    }

    .events-title {
        font-size: 2.5rem;
        color: #111827;
        text-align: left;
        margin-bottom: 40px;
        font-weight: 600;
    }

    .events-empty {
        width: 80%;
        margin: 0 auto;
        background: #ffffff;
        border-radius: 12px;
        padding: 60px 40px;
        text-align: center;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    }

    .events-empty h2 {
        font-size: 1.5rem;
        color: #6b7280;
        margin: 0 0 12px 0;
        font-weight: 600;
    }

    .events-empty p {
        font-size: 1rem;
        color: #9ca3af;
        margin: 0;
    }

    .events-grid {
        display: flex;
        gap: 24px;
        overflow-x: auto;
        padding-bottom: 10px;
        scroll-snap-type: x mandatory;
    }

    .events-grid::-webkit-scrollbar {
        height: 8px;
    }

    .events-grid::-webkit-scrollbar-track {
        background: transparent;
    }

    .events-grid::-webkit-scrollbar-thumb {
        background: #ff7a18;
        border-radius: 4px;
    }

    .events-grid::-webkit-scrollbar-thumb:hover {
        background: #e65100;
    }

    .event-card {
        background: #ffffff;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        overflow: hidden;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
        border: 1px solid #f0f0f0;
        flex-shrink: 0;
        width: 320px;
        max-width: 320px;
        scroll-snap-align: start;
    }

    .event-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }

    .event-content {
        padding: 24px;
        display: flex;
        flex-direction: column;
        gap: 16px;
    }

    .event-top {
        display: flex;
        gap: 20px;
        align-items: stretch;
    }

    .event-date-container {
        flex-shrink: 0;
        display: flex;
    }

    .event-date {
        background: linear-gradient(135deg, #022147, #0f3460);
        color: #ffffff;
        padding: 16px;
        border-radius: 8px;
        text-align: center;
        min-width: 80px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        flex: 1;
    }

    .event-info-section {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 16px;
    }

    .event-day {
        font-size: 2rem;
        font-weight: 700;
        line-height: 1;
        margin-bottom: 4px;
    }

    .event-month-year {
        display: block;
        font-size: 0.9rem;
        font-weight: bold;
        opacity: 0.9;
    }

    .event-details {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 16px;
    }

    .event-title {
        font-size: 1.25rem;
        font-weight: 600;
        color: #111827;
        margin: 0;
        line-height: 1.3;
    }

    .event-info {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    .event-time,
    .event-location {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0;
        font-size: 0.875rem;
        color: #6b7280;
    }

    .event-time svg,
    .event-location svg {
        color: #ff7a18;
        flex-shrink: 0;
    }

    .event-button {
        background: linear-gradient(135deg, #022147, #0f3460);
        color: #ffffff;
        border: none;
        padding: 10px 20px;
        border-radius: 6px;
        font-weight: 600;
        font-size: 0.875rem;
        width: 100%;
        cursor: pointer;
        transition: background-color 0.2s ease;
        align-self: center;
    }

    .event-button:hover {
        background: linear-gradient(135deg, #0f3460, #1a4a73);
    }

    @media (max-width: 768px) {
        .events-section {
            padding: 40px 16px;
        }

        .events-title {
            font-size: 2rem;
            margin-bottom: 32px;
        }

        .events-grid {
            gap: 16px;
        }

        .event-card {
            width: 280px;
            max-width: 280px;
        }

        .event-content {
            flex-direction: column;
            gap: 16px;
            align-items: center;
            text-align: center;
        }

        .event-date {
            min-width: 100px;
        }

        .event-details {
            align-items: center;
        }

        .event-info {
            align-items: center;
        }
        .event-button {
            align-self: center;
        }
    }

    @media (max-width: 480px) {
        .events-section {
            padding: 32px 12px;
        }

        .events-title {
            font-size: 1.75rem;
        }

        .event-content {
            padding: 20px;
        }

        .event-date {
            padding: 12px;
            min-width: 90px;
        }

        .event-day {
            font-size: 1.75rem;
        }

        .event-title {
            font-size: 1.125rem;
        }
    }
`;
