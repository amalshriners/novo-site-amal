import styled from "styled-components";

export const CarouselContainer = styled.div`
    .embla {
        overflow: hidden;
    }

    .embla__container {
        display: flex;
    }

    .embla__slide {
        flex: 0 0 100%;
        min-width: 0;
        height: 85vh;
        position: relative;
    }

    .img {
        max-width: 100%;
        height: 85vh;
        margin: 0 auto;
    }

    .slide-mask {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.55);
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
    }

    .slide-caption {
        text-align: center;
        width: calc(100% - 40px);
        display: flex;
        flex-direction: column;
        gap: 12px;
        align-items: center;
        pointer-events: auto;
    }

    .slide-caption h2,
    .slide-caption p {
        color: #fff;
        padding: 10px 16px;
        border-radius: 6px;
        margin: 0;
    }

    .slide-caption h2 {
        font-size: 4rem;
        max-width: 70%;
        line-height: 1.1;
    }

    .slide-caption p {
        font-size: 1rem;
    }

    .slide-cta {
        margin-top: 6px;
        background: #ff7a18;
        color: #fff;
        border: none;
        padding: 10px 18px;
        border-radius: 6px;
        cursor: pointer;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .embla__prev,
    .embla__next {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        width: 44px;
        height: 44px;
        display: flex;
        color: black;
        align-items: center;
        justify-content: center;
        background: #ff7a18;
        color: white;
        border: 1px solid rgba(0, 0, 0, 0.06);
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
        border-radius: 6px;
        cursor: pointer;
        z-index: 60;
        opacity: 0;
        pointer-events: none;
        transition: opacity 160ms ease, transform 160ms ease;
    }

    .embla__prev {
        left: 12px;
    }

    .embla__next {
        right: 12px;
    }

    .embla:hover .embla__prev,
    .embla:hover .embla__next {
        opacity: 1;
        pointer-events: auto;
    }

    .embla__slide > .img,
    .embla__slide > img {
        width: 100%;
        height: 85vh;
        object-fit: cover;
    }

    .embla__prev:hover,
    .embla__next:hover,
    .slide-cta:hover { 
        background-color: #e65100;
    }

    @media (max-width: 768px) {
        .slide-caption h2 {
            font-size: 2.5rem;
            max-width: 90%;
        }
    }

    @media (max-width: 480px) {
        .slide-caption h2 {
            font-size: 2rem;
            max-width: 95%;
        }
    }
`;
