import Image from "next/image";
import EmblaCarousel from "../../components/Carousel";
import Eventos from "../../components/Events";
import RedirectButton from "../../components/RedirectButton";
import FAQAccordion from "../../components/FAQAccordion";
import about1 from "../../imgs/about1.jpeg";
import about2 from "../../imgs/about2.jpeg";
import faqImg from "../../imgs/faq.png";
import { AboutContainer, NeedYouSection, FAQSection } from "./styled";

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

            <NeedYouSection id="need-you">
                <div className="need-you-card">
                    <div className="need-you-overlay" />
                    <div className="need-you-content">
                        <div className="need-you-text">
                            <p className="need-you-kicker">
                                Precisamos de Você!
                            </p>
                            <p className="need-you-title">
                                Dê o próximo passo na sua jornada maçônica e
                                junte-se aos Shriners hoje mesmo
                            </p>
                        </div>
                        <RedirectButton
                            name="Seja um Shriner"
                            url="https://www.seramal.com.br"
                            className="need-you-button"
                        />
                    </div>
                </div>
            </NeedYouSection>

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
        </>
    );
}
