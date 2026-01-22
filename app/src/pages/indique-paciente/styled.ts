"use client";
import styled from "styled-components";

export const PageTitle = styled.h1`
    text-align: center;
    font-size: 2.5rem;
    color: #1a1a1a;
    margin-bottom: 2rem;
    margin-top: 2rem;
    font-weight: 700;
    padding: 0 1rem;

    @media (max-width: 1024px) {
        font-size: 2.2rem;
        margin-bottom: 1.5rem;
    }

    @media (max-width: 768px) {
        font-size: 1.8rem;
        margin-bottom: 1.2rem;
        margin-top: 1.5rem;
    }

    @media (max-width: 480px) {
        font-size: 1.5rem;
        margin-bottom: 1rem;
    }
`;
