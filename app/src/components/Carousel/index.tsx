"use client";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useCallback } from "react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import childrenImg from "../../imgs/children.jpg";
import beoneImg from "../../imgs/beone.jpeg";
import { CarouselContainer } from "./styled";

export default function EmblaCarousel() {
    const autoplay = Autoplay({ delay: 6000, stopOnMouseEnter: true });
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [autoplay]);

    const scrollPrev = useCallback(() => {
        if (!emblaApi) return;
        emblaApi.scrollPrev();
    }, [emblaApi]);

    const scrollNext = useCallback(() => {
        if (!emblaApi) return;
        emblaApi.scrollNext();
    }, [emblaApi]);

    useEffect(() => {
        if (emblaApi) {
            console.log(emblaApi.slideNodes());
        }
    }, [emblaApi]);

    return (
        <CarouselContainer>
            <div className="embla">
                <button className="embla__prev" onClick={scrollPrev}>
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M15 18l-6-6 6-6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
                <div className="embla__viewport" ref={emblaRef}>
                    <div className="embla__container">
                        <div className="embla__slide">
                            <Image
                                src={childrenImg}
                                alt="Imagem de crianças brincando com um texto por cima"
                                className="img"
                            />
                            <div className="slide-mask">
                                <div className="slide-caption">
                                    <h2>Nossas crianças agradecem</h2>
                                    <p>
                                        Faça sua doação a causa shriner hoje
                                        mesmo.
                                    </p>
                                    <button className="slide-cta">
                                        Doe agora
                                        <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M9 18l6-6-6-6"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="embla__slide">
                            <Image
                                src={beoneImg}
                                alt="Imagem de um grupo de pessoas com texto por cima"
                                className="img"
                            />
                            <div className="slide-mask">
                                <div className="slide-caption">
                                    <h2>Juntos fazemos a diferença!</h2>
                                    <p>
                                        Dê o próximo passo na sua jornada
                                        maçonica
                                    </p>
                                    <button className="slide-cta">
                                        Saiba mais
                                        <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M9 18l6-6-6-6"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <button className="embla__next" onClick={scrollNext}>
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M9 18l6-6-6-6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            </div>
        </CarouselContainer>
    );
}
