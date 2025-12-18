"use client";
import styled from "styled-components";
import callToActionImg from "../../imgs/calltoaction.jpg";

export const AboutContainer = styled.section`
    padding: 60px 20px;
    max-width: 1200px;
    margin: 0 auto;

    .about-content {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 60px;
        align-items: start;
    }

    .about-left {
        display: flex;
        flex-direction: column;
        gap: 24px;
    }

    .about-title {
        font-size: 2.5rem;
        color: #022147;
        font-weight: 700;
        line-height: 1.2;
        margin: 0;
    }

    .about-description {
        font-size: 1rem;
        color: #6b7280;
        line-height: 1.6;
        margin: 0;
    }

    .stats-container {
        display: flex;
        flex-direction: column;
        gap: 24px;
        margin-top: 20px;
    }

    .stat-card {
        display: flex;
        align-items: center;
        gap: 20px;
    }

    .graph {
        position: relative;
        width: 100px;
        height: 100px;
        border-radius: 50%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: white;
        border: 8px solid transparent;
        background-clip: padding-box;
    }

    .graph::before {
        content: "";
        position: absolute;
        inset: -8px;
        border-radius: 50%;
        padding: 8px;
        background: conic-gradient(
            var(--circle-color) 0% 75%,
            #e5e7eb 75% 100%
        );
        -webkit-mask: linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        z-index: -1;
    }

    .graph-1 {
        --circle-color: #ff7a18;
    }

    .graph-2 {
        --circle-color: #022147;
    }

    .stat-number {
        font-size: 2rem;
        font-weight: 700;
        color: #022147;
        line-height: 1;
        display: flex;
        align-items: baseline;
        gap: 2px;
    }

    .stat-suffix {
        font-size: 1.5rem;
        font-weight: 700;
        color: #ff7a18;
    }

    .stat-info {
        flex: 1;
    }

    .stat-label {
        font-size: 1rem;
        font-weight: 600;
        color: #022147;
        margin: 0 0 8px 0;
    }

    .stat-text {
        font-size: 0.875rem;
        color: #6b7280;
        line-height: 1.5;
        margin: 0;
    }

    .about-right {
        position: relative;
        height: 520px;
    }

    .about-image-small {
        position: absolute;
        top: 0;
        right: 0;
        width: 80%;
        height: 340px;
        border-radius: 12px;
        overflow: hidden;
        z-index: 0;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }

    .about-image-small img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .about-image-large {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 80%;
        height: 340px;
        border-radius: 12px;
        overflow: hidden;
        z-index: 1;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }

    .about-image-large img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    @media (max-width: 768px) {
        padding: 40px 16px;

        .about-content {
            grid-template-columns: 1fr;
            gap: 40px;
        }

        .about-title {
            font-size: 2rem;
        }

        .about-right {
            height: 420px;
        }

        .about-image-small {
            width: 70%;
            height: 220px;
            right: 10%;
        }

        .about-image-large {
            width: 85%;
            height: 280px;
        }
    }

    @media (max-width: 480px) {
        .about-title {
            font-size: 1.75rem;
        }

        .about-right {
            height: 360px;
        }

        .about-image-small {
            width: 80%;
            height: 180px;
            right: 0;
        }

        .about-image-large {
            width: 90%;
            height: 240px;
        }

        .graph {
            width: 80px;
            height: 80px;
        }

        .stat-number {
            font-size: 1.5rem;
        }

        .stat-suffix {
            font-size: 1.2rem;
        }
    }
`;

export const NeedYouSection = styled.section`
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

export const FAQSection = styled.section`
    padding: 60px 20px;
    max-width: 1200px;
    margin: 0 auto;

    .faq-content {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 60px;
        align-items: start;
    }

    .faq-left {
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .faq-left img {
        width: 100%;
        max-width: 450px;
        height: auto;
        object-fit: contain;
    }

    .faq-right {
        display: flex;
        flex-direction: column;
        gap: 32px;
    }

    .faq-header {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .faq-tag {
        display: inline-block;
        background: #ff7a18;
        color: #ffffff;
        padding: 6px 16px;
        border-radius: 20px;
        font-size: 0.875rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        width: fit-content;
    }

    .faq-title {
        font-size: 2.5rem;
        color: #022147;
        font-weight: 700;
        line-height: 1.2;
        margin: 0;
    }

    .faq-subtitle {
        font-size: 1rem;
        color: #6b7280;
        line-height: 1.6;
        margin: 0;
    }

    @media (max-width: 768px) {
        padding: 40px 16px;

        .faq-content {
            grid-template-columns: 1fr;
            gap: 40px;
        }

        .faq-title {
            font-size: 2rem;
        }

        .faq-left img {
            max-width: 300px;
        }
    }

    @media (max-width: 480px) {
        .faq-title {
            font-size: 1.75rem;
        }
    }
`;
