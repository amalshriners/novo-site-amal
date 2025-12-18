"use client";
import styled from "styled-components";

export const FAQContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;

    .faq-item {
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        overflow: hidden;
        transition: all 0.3s ease;
    }

    .faq-item.active {
        border-color: #ff7a18;
        box-shadow: 0 2px 8px rgba(255, 122, 24, 0.1);
    }

    .faq-question {
        width: 100%;
        background: #ffffff;
        border: none;
        padding: 20px 24px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        cursor: pointer;
        font-size: 1rem;
        font-weight: 600;
        color: #022147;
        text-align: left;
        transition: background 0.2s ease;
    }

    .faq-question:hover {
        background: #f9fafb;
    }

    .faq-item.active .faq-question {
        background: #fff5ed;
        color: #ff7a18;
    }

    .faq-icon {
        font-size: 1.5rem;
        font-weight: 300;
        color: #ff7a18;
        flex-shrink: 0;
        width: 24px;
        text-align: center;
        transition: transform 0.3s ease;
    }

    .faq-item.active .faq-icon {
        transform: rotate(180deg);
    }

    .faq-answer-wrapper {
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .faq-answer-wrapper.open {
        max-height: 500px;
    }

    .faq-answer {
        background: #f9fafb;
        padding: 20px 24px;
    }

    .faq-answer p {
        margin: 0;
        font-size: 0.9375rem;
        color: #6b7280;
        line-height: 1.6;
    }

    @media (max-width: 480px) {
        .faq-question {
            padding: 16px 20px;
            font-size: 0.9375rem;
        }

        .faq-answer {
            padding: 16px 20px;
        }
    }
`;
