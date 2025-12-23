"use client";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import amalLogo from "../../imgs/amal-logo.png";
import userLogo from "../../imgs/user.png";
import downArrow from "../../imgs/down-arrow.png";
import rightArrow from "../../imgs/right-arrow.png";
import MobileMenu from "../Menu";
import { HeaderContainer } from "./styled";

export default function Header() {
    const router = useRouter();
    const pathname = usePathname();
    const [mainSelection, setMainSelection] = useState("");
    const [divanSelection, setDivanSelection] = useState("");
    const [showMenuHover, setShowMenuHover] = useState(false);
    const [showMenuClicked, setShowMenuClicked] = useState(false);
    const [showDivanHover, setShowDivanHover] = useState(false);
    const [showDivanClicked, setShowDivanClicked] = useState(false);
    const [width, setWidth] = useState(1200);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const showMenu = showMenuHover || showMenuClicked;
    const showDivan = showDivanHover || showDivanClicked;

    useEffect(() => {
        const windowSize = () => setWidth(window.innerWidth);
        window.addEventListener("resize", windowSize);
        windowSize();
        return () => {
            window.removeEventListener("resize", windowSize);
        };
    }, []);

    const scrollToId = (id: string) => {
        const el = document.getElementById(id);
        if (!el) return;
        const headerOffset = 80;
        const y =
            el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
    };

    const scrollToTop = () => {
        requestAnimationFrame(() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    };

    const handleGoHome = () => {
        if (pathname === "/") {
            scrollToTop();
        } else {
            router.push("/");
        }
    };

    const handleGoAbout = () => {
        if (pathname === "/") {
            scrollToId("about-us");
        } else {
            router.push("/#about-us");
        }
    };

    const handleGoDiretoriaAtual = () => {
        router.push("/diretoria-atual");
        setShowMenuHover(false);
        setShowMenuClicked(false);
        setShowDivanHover(false);
        setShowDivanClicked(false);
    };

    const handleGoGaleriaPotentados = () => {
        router.push("/galeria-potentados");
        setShowMenuHover(false);
        setShowMenuClicked(false);
        setShowDivanHover(false);
        setShowDivanClicked(false);
    };

    const handleGoEventos = () => {
        router.push("/eventos");
        setShowMenuHover(false);
        setShowMenuClicked(false);
        setShowDivanHover(false);
        setShowDivanClicked(false);
    };

    const handleGoShakarBrasil = () => {
        router.push("/shakar-brasil");
        setShowMenuHover(false);
        setShowMenuClicked(false);
        setShowDivanHover(false);
        setShowDivanClicked(false);
    };

    const handleGoNeedYou = () => {
        window.open(
            "https://www.seramal.com.br",
            "_blank",
            "noopener,noreferrer"
        );
        setShowMenuHover(false);
        setShowMenuClicked(false);
        setShowDivanHover(false);
        setShowDivanClicked(false);
    };

    return (
        <>
            <HeaderContainer>
                {width > 1100 ? (
                    <header>
                        <button
                            type="button"
                            className="logo-button"
                            onClick={handleGoHome}
                        >
                            <Image
                                src={amalLogo}
                                alt="Amalshriners Logo"
                                className="img"
                            />
                        </button>
                        <nav>
                            <ul>
                                <li className="nav-item">
                                    <button
                                        type="button"
                                        onClick={handleGoHome}
                                        className="nav-button"
                                    >
                                        HOME
                                    </button>
                                </li>

                                <li className="nav-item">
                                    <div
                                        className="menu"
                                        onMouseEnter={() =>
                                            setShowMenuHover(true)
                                        }
                                        onMouseLeave={() => {
                                            setShowMenuHover(false);
                                            setShowDivanHover(false);
                                        }}
                                    >
                                        <button
                                            type="button"
                                            aria-haspopup="true"
                                            aria-expanded={showMenu}
                                            className="amal-button"
                                        >
                                            AMAL SHRINERS BRASIL{" "}
                                            <Image
                                                src={downArrow}
                                                alt="Amalshriners Logo"
                                                className="arrow"
                                            />
                                        </button>

                                        {showMenu && (
                                            <ul role="menu">
                                                <li
                                                    role="none"
                                                    className="menu-item"
                                                >
                                                    <button
                                                        role="menu-item"
                                                        type="button"
                                                        onClick={() => {
                                                            setMainSelection(
                                                                "quem-somos"
                                                            );
                                                            handleGoAbout();
                                                            setShowMenuHover(
                                                                false
                                                            );
                                                            setShowMenuClicked(
                                                                false
                                                            );
                                                        }}
                                                    >
                                                        Quem somos
                                                    </button>
                                                </li>

                                                <li
                                                    role="none"
                                                    className="menu-item"
                                                >
                                                    <button
                                                        role="menuitem"
                                                        type="button"
                                                        aria-expanded={
                                                            showDivan
                                                        }
                                                        onMouseEnter={() =>
                                                            setShowDivanHover(
                                                                true
                                                            )
                                                        }
                                                        onMouseLeave={() =>
                                                            setShowDivanHover(
                                                                false
                                                            )
                                                        }
                                                        onClick={() => {
                                                            setMainSelection(
                                                                "diretoria-divan"
                                                            );
                                                            const next =
                                                                !showDivanClicked;
                                                            setShowDivanClicked(
                                                                next
                                                            );
                                                            if (!next) {
                                                                setShowDivanHover(
                                                                    false
                                                                );
                                                            }
                                                        }}
                                                        className="divan-button"
                                                    >
                                                        Diretoria - Divan
                                                        <Image
                                                            src={rightArrow}
                                                            alt="Amalshriners Logo"
                                                            className="arrow"
                                                        />
                                                    </button>

                                                    {showDivan && (
                                                        <div
                                                            role="menu"
                                                            aria-label="Diretoria - divan submenu"
                                                            className="submenu"
                                                            onMouseEnter={() =>
                                                                setShowDivanHover(
                                                                    true
                                                                )
                                                            }
                                                            onMouseLeave={() =>
                                                                setShowDivanHover(
                                                                    false
                                                                )
                                                            }
                                                        >
                                                            <button
                                                                type="button"
                                                                onClick={
                                                                    handleGoDiretoriaAtual
                                                                }
                                                                className="submenu-item"
                                                            >
                                                                Diretoria atual
                                                            </button>
                                                            <button
                                                                type="button"
                                                                onClick={
                                                                    handleGoGaleriaPotentados
                                                                }
                                                                className="submenu-item"
                                                            >
                                                                Galeria dos
                                                                potentados
                                                            </button>
                                                        </div>
                                                    )}
                                                </li>

                                                <li
                                                    role="none"
                                                    className="menu-item"
                                                >
                                                    <button
                                                        role="menuitem"
                                                        type="button"
                                                        onClick={
                                                            handleGoEventos
                                                        }
                                                    >
                                                        Eventos
                                                    </button>
                                                </li>

                                                <li
                                                    role="none"
                                                    className="menu-item"
                                                >
                                                    <button
                                                        role="menuitem"
                                                        type="button"
                                                        onClick={
                                                            handleGoShakarBrasil
                                                        }
                                                    >
                                                        Shakar Brasil
                                                    </button>
                                                </li>

                                                <li
                                                    role="none"
                                                    className="menu-item"
                                                >
                                                    <button
                                                        role="menuitem"
                                                        type="button"
                                                        onClick={
                                                            handleGoNeedYou
                                                        }
                                                    >
                                                        Seja um Shriner
                                                    </button>
                                                </li>
                                            </ul>
                                        )}
                                    </div>
                                </li>

                                <li>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            router.push("/campanhas")
                                        }
                                        className="nav-button"
                                    >
                                        CAMPANHAS
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            router.push("/indique-uma-crianca")
                                        }
                                        className="nav-button"
                                    >
                                        INDIQUE UMA CRIANÇA
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        onClick={() => router.push("/noticias")}
                                        className="nav-button"
                                    >
                                        NOTÍCIAS
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        onClick={() => router.push("/contato")}
                                        className="nav-button"
                                    >
                                        CONTATO
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            router.push("/area-restrita")
                                        }
                                        className="nav-button"
                                    >
                                        AREA RESTRITA (MVU)
                                    </button>
                                </li>
                                <li className="img-no-hover">
                                    <button
                                        type="button"
                                        onClick={() => router.push("/login")}
                                        className="user-button"
                                    >
                                        <Image
                                            src={userLogo}
                                            alt="Icone de login"
                                            className="user-img"
                                        />
                                    </button>
                                </li>
                            </ul>
                        </nav>
                    </header>
                ) : (
                    <header className="mobile-header">
                        <button
                            className="menu-toggle"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            ☰
                        </button>
                        <div className="mobile-spacer"></div>
                        <button
                            type="button"
                            className="logo-button"
                            onClick={handleGoHome}
                        >
                            <Image
                                src={amalLogo}
                                alt="Amalshriners Logo"
                                className="mobile-logo"
                            />
                        </button>
                    </header>
                )}
            </HeaderContainer>

            <MobileMenu
                isOpen={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
                onGoHome={handleGoHome}
                onGoAbout={handleGoAbout}
                onGoDiretoriaAtual={handleGoDiretoriaAtual}
                onGoGaleriaPotentados={handleGoGaleriaPotentados}
                onGoEventos={handleGoEventos}
                onGoShakarBrasil={handleGoShakarBrasil}
                onGoNeedYou={handleGoNeedYou}
                onGoCampanhas={() => router.push("/campanhas")}
                onGoIndique={() => router.push("/indique-uma-crianca")}
                onGoNoticias={() => router.push("/noticias")}
                onGoContato={() => router.push("/contato")}
                onGoAreaRestrita={() => router.push("/area-restrita")}
            />
        </>
    );
}
