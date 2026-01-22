"use client";
import styled from "styled-components";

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

export const CardsSection = styled.section`
    padding: 60px 20px;
    max-width: 1200px;
    margin: 0 auto;

    .cards-container {
        width: 80%;
        margin: 0 auto;
    }

    .info-card {
        background: #ffffff;
        border-radius: 12px;
        padding: 60px 40px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 48px;
        align-items: start;
    }

    .info-card-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 16px;
    }

    .info-card-icon {
        flex-shrink: 0;
        width: 48px;
        height: 48px;
        margin-bottom: 8px;
    }

    .info-card-title {
        font-size: 1.5rem;
        color: #022147;
        font-weight: 600;
        margin: 0;
    }

    .info-card-text {
        text-align: justify;
        font-size: 1rem;
        color: #6b7280;
        line-height: 1.5;
        margin: 0;
    }

    @media (max-width: 768px) {
        padding: 40px 16px;

        .cards-container {
            width: 90%;
        }

        .info-card {
            grid-template-columns: 1fr;
            gap: 40px;
            padding: 40px 24px;
        }

        .info-card-title {
            font-size: 1.25rem;
        }

        .info-card-text {
            font-size: 0.9375rem;
        }
    }

    @media (max-width: 480px) {
        .cards-container {
            width: 95%;
        }

        .info-card {
            padding: 32px 20px;
            gap: 32px;
        }

        .info-card-icon {
            width: 40px;
            height: 40px;
        }

        .info-card-title {
            font-size: 1.125rem;
        }

        .info-card-text {
            font-size: 0.875rem;
        }
    }
`;

export const ContactSection = styled.section`
    padding: 60px 20px;
    max-width: 1200px;
    margin: 0 auto;

    .contact-title {
        text-align: center;
        font-size: 2.5rem;
        color: #022147;
        font-weight: 700;
        margin-bottom: 2rem;
        line-height: 1.2;
    }

    @media (max-width: 1024px) {
        padding: 50px 20px;

        .contact-title {
            font-size: 2.2rem;
            margin-bottom: 1.5rem;
        }
    }

    @media (max-width: 768px) {
        padding: 40px 20px;

        .contact-title {
            font-size: 1.8rem;
            margin-bottom: 1.2rem;
        }
    }

    @media (max-width: 480px) {
        padding: 32px 16px;

        .contact-title {
            font-size: 1.5rem;
            margin-bottom: 1rem;
        }
    }
`;
