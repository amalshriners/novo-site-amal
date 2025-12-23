'use client'
import styled from "styled-components";
import callToActionImg from "../../imgs/calltoaction.jpg";

export const Container = styled.section`
    display: flex;
    justify-content: center;
    padding: 0 20px 60px;

    .need-you-card {
        position: relative;
        width: 80%;
        min-height: 6rem;
        border-radius: 12px;
        overflow: hidden;
        background-image: url(${callToActionImg.src});
        background-position: center;
        background-size: cover;
        background-repeat: no-repeat;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        display: flex;
        align-items: center;
        padding: 16px 24px;
        color: #ffffff;
    }

    .need-you-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(
            90deg,
            rgba(2, 33, 71, 0.72),
            rgba(2, 33, 71, 0.25)
        );
    }

    .need-you-content {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        width: 100%;
    }

    .need-you-text {
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-width: 70%;
    }

    .need-you-kicker {
        margin: 0;
        font-size: 0.9rem;
        font-weight: 600;
        letter-spacing: 0.02em;
    }

    .need-you-title {
        margin: 0;
        font-size: 1.1rem;
        font-weight: 700;
        line-height: 1.3;
    }

    .need-you-button {
        position: relative;
        z-index: 1;
        background: transparent;
        color: #ffffff;
        border: 2px solid #ffffff;
        border-radius: 10px;
        padding: 12px 20px;
        font-weight: 700;
        letter-spacing: 0.02em;
        text-transform: uppercase;
        cursor: pointer;
        transition: background-color 0.2s ease, color 0.2s ease,
            transform 0.2s ease;
    }

    .need-you-button:hover {
        background: rgba(255, 255, 255, 0.16);
        transform: translateY(-1px);
    }

    @media (max-width: 900px) {
        .need-you-card {
            width: 90%;
        }

        .need-you-text {
            max-width: 65%;
        }
    }

    @media (max-width: 640px) {
        padding: 0 16px 40px;

        .need-you-card {
            width: 100%;
            border-radius: 10px;
            padding: 16px;
        }

        .need-you-content {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
        }

        .need-you-text {
            max-width: 100%;
        }

        .need-you-button {
            align-self: center;
        }
    }
`;
