import Image from "next/image";
import EmblaCarousel from "../../components/Carousel";
import Eventos from "../../components/Events";
import NeedYouSection from "../../components/NeedYouSection";
import FAQAccordion from "../../components/FAQAccordion";
import about1 from "../../imgs/about1.jpeg";
import about2 from "../../imgs/about2.jpeg";
import faqImg from "../../imgs/faq.png";
import dinheiroImg from "../../imgs/dinheiro.png";
import {
    AboutContainer,
    FAQSection,
    CardsSection,
    ContactSection,
} from "./styled";
import Forms from "../../components/Form";

export default function Homepage() {
    return (
        <>
            <EmblaCarousel />
            <section>
                <Eventos />
            </section>
            <AboutContainer id="about-us">
                <div className="about-content">
                    <div className="about-left">
                        <h2 className="about-title">
                            Diversão, Amizade e Filantropia
                        </h2>
                        <p className="about-description">
                            Junte-se a uma rede de homens com ideias semelhantes
                            e divirta-se enquanto apoia o Shriners Children's e
                            faz amigos para toda a vida.
                        </p>

                        <div className="stats-container">
                            <div className="stat-card">
                                <div className="graph graph-1">
                                    <h3 className="stat-number">
                                        1<p className="stat-suffix">M+</p>
                                    </h3>
                                </div>
                                <div className="stat-info">
                                    <h3 className="stat-label">
                                        Crianças Atendidas
                                    </h3>
                                    <p className="stat-text">
                                        Mais de 1.500.000 (um milhão e
                                        quinhentas mil) crianças atendidas
                                    </p>
                                </div>
                            </div>

                            <div className="stat-card">
                                <div className="graph graph-2">
                                    <h3 className="stat-number">
                                        750
                                        <p className="stat-suffix">+</p>
                                    </h3>
                                </div>
                                <div className="stat-info">
                                    <h3 className="stat-label">
                                        Membros Ativos
                                    </h3>
                                    <p className="stat-text">
                                        Já somos mais de 750 Nobres Irmãos que
                                        trabalham, se divertem e fazem amizade
                                        no Amal Shriners Brasil
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="about-right">
                        <div className="about-image-small">
                            <Image
                                src={about2}
                                alt="Imagem ilustrativa dos integrantes da AmalShriners"
                            />
                        </div>

                        <div className="about-image-large">
                            <Image
                                src={about1}
                                alt="Imagem ilustrativa de uma criança em frente a um Hospital"
                            />
                        </div>
                    </div>
                </div>
            </AboutContainer>

            <NeedYouSection id="need-you" />

            <FAQSection id="faq">
                <div className="faq-content">
                    <div className="faq-left">
                        <Image
                            src={faqImg}
                            alt="Fez Shriner com símbolo maçônico bordado"
                        />
                    </div>

                    <div className="faq-right">
                        <div className="faq-header">
                            <h2 className="faq-title">Tire suas Dúvidas</h2>
                            <p className="faq-subtitle">
                                Aqui respondemos as perguntas mais frequentes
                            </p>
                        </div>

                        <FAQAccordion />
                    </div>
                </div>
            </FAQSection>

            <CardsSection id="cards">
                <div className="cards-container">
                    <div className="info-card">
                        <div className="info-card-item">
                            <svg
                                className="info-card-icon"
                                width="64"
                                height="64"
                                viewBox="0 0 48 48"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <circle cx="24" cy="14" r="8" fill="#FF7A18" />
                                <path
                                    d="M8 42C8 33.1634 15.1634 26 24 26C32.8366 26 40 33.1634 40 42"
                                    fill="#FF7A18"
                                />
                            </svg>
                            <h3 className="info-card-title">Amizade</h3>
                            <p className="info-card-text">
                                Os membros do Shriners International
                                compartilham valores e qualidades comuns, mas a
                                fraternidade também aprecia suas diferenças em
                                personalidades, origens e interesses
                            </p>
                        </div>
                        <div className="info-card-item">
                            <svg
                                className="info-card-icon"
                                width="64"
                                height="64"
                                viewBox="0 0 48 48"
                                fill="#FF7A18"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z"
                                    stroke="#FF7A18"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M16 28C16 28 19 33 24 33C29 33 32 28 32 28"
                                    stroke="#ffffff"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <circle
                                    cx="17"
                                    cy="19"
                                    r="1.5"
                                    fill="#ffffff"
                                />
                                <circle
                                    cx="31"
                                    cy="19"
                                    r="1.5"
                                    fill="#ffffff"
                                />
                            </svg>
                            <h3 className="info-card-title">Diversão</h3>
                            <p className="info-card-text">
                                As possibilidades de se divertir como um Shriner
                                são infinitas, e costuma-se dizer que nossos
                                membros são os "primeiros a se divertir".
                            </p>
                        </div>
                        <div className="info-card-item">
                            <Image
                                src={dinheiroImg}
                                alt="Ícone de Filantropia"
                                className="info-card-icon"
                                width={64}
                                height={64}
                            />
                            <h3 className="info-card-title">Filantropia</h3>
                            <p className="info-card-text">
                                A fraternidade estabeleceu o Shriners Children's
                                como sua filantropia oficial em 1922 e continua
                                a apoiá-lo até hoje.
                            </p>
                        </div>
                    </div>
                </div>
            </CardsSection>

            <ContactSection>
                <h2 className="contact-title">Entre em Contato</h2>
                <Forms type="contact" />
            </ContactSection>
        </>
    );
}
