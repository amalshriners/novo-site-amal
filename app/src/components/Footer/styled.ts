"use client";
import styled from "styled-components";
import footerBackgroundImg from "../../imgs/footer-background.jpg";

export const FooterContainer = styled.footer`
    position: relative;
    background-image: url(${footerBackgroundImg.src});
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    color: #ffffff;
    padding: 60px 20px 20px;
    margin-top: 80px;

    .footer-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(
            135deg,
            rgba(2, 33, 71, 0.85),
            rgba(2, 33, 71, 0.75)
        );
        z-index: 0;
    }

    .footer-content {
        max-width: 1200px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        gap: 60px;
        align-items: start;
        position: relative;
        z-index: 1;
        padding-bottom: 40px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    }

    .footer-section {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    .footer-about {
        text-align: left;
    }

    .footer-social {
        text-align: right;
    }

    .footer-section-title {
        font-size: 1.125rem;
        font-weight: 700;
        color: #ffffff;
        margin: 0;
        text-transform: uppercase;
        letter-spacing: 0.05em;
    }

    .footer-description {
        font-size: 0.9375rem;
        line-height: 1.6;
        color: rgba(255, 255, 255, 0.9);
        margin: 0;
        max-width: 90%;
    }

    .footer-contact {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .contact-item {
        display: flex;
        align-items: center;
        gap: 12px;
        margin: 0;
        font-size: 0.9375rem;
        color: rgba(255, 255, 255, 0.9);
    }

    .contact-icon {
        font-size: 1.25rem;
        display: inline-block;
        width: 24px;
        text-align: center;
    }

    .contact-item a {
        color: #ff7a18;
        text-decoration: none;
        transition: color 0.2s ease;

        &:hover {
            color: #ffffff;
            text-decoration: underline;
        }
    }

    .footer-logo {
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .logo-button {
        background: none;
        border: none;
        padding: 0;
        cursor: pointer;
    }

    .footer-logo img {
        filter: brightness(1.1);
        transition: transform 0.2s ease, filter 0.2s ease;

        &:hover {
            transform: scale(1.05);
        }
    }

    .social-icons {
        display: flex;
        gap: 12px;
        justify-content: flex-end;
        flex-wrap: wrap;
    }

    .social-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: transparent;
        color: #ffffff;
        transition: background-color 0.3s ease, transform 0.2s ease,
            color 0.3s ease;
        cursor: pointer;

        svg {
            width: 28px;
            height: 28px;
        }

        &:hover {
            background-color: #ff7a18;
            transform: translateY(-2px);
        }
    }

    .footer-bottom {
        position: relative;
        z-index: 1;
        text-align: center;
        padding-top: 20px;
    }

    .footer-cnpj {
        font-size: 0.875rem;
        color: rgba(255, 255, 255, 0.7);
        margin: 0;
    }

    @media (max-width: 968px) {
        padding: 40px 16px 16px;

        .footer-content {
            grid-template-columns: 1fr;
            gap: 40px;
            padding-bottom: 30px;
        }

        .footer-about {
            text-align: center;
        }

        .footer-social {
            text-align: center;
        }

        .social-icons {
            justify-content: center;
        }
    }

    @media (max-width: 480px) {
        padding: 30px 16px 12px;
        margin-top: 60px;

        .footer-content {
            gap: 30px;
            padding-bottom: 20px;
        }

        .footer-section-title {
            font-size: 1rem;
        }

        .footer-description {
            font-size: 0.875rem;
            max-width: 100%;
        }

        .contact-item {
            font-size: 0.875rem;
        }

        .footer-logo img {
            width: 100px !important;
            height: 100px !important;
        }

        .social-icon {
            width: 40px;
            height: 40px;

            svg {
                width: 20px;
                height: 20px;
            }
        }

        .footer-cnpj {
            font-size: 0.8125rem;
        }
    }
`;
