"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import amalLogo from "../../imgs/amal-logo.png";
import userLogo from "../../imgs/user.png";
import downArrow from "../../imgs/down-arrow.png";
import rightArrow from "../../imgs/right-arrow.png";
import MobileMenu from "../Menu";
import { HeaderContainer } from "./styled";

export default function Header() {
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

    return (
        <>
            <HeaderContainer>
                {width > 1100 ? (
                    <header>
                        <a href="#" onClick={(e) => e.preventDefault()}>
                            <Image
                                src={amalLogo}
                                alt="Amalshriners Logo"
                                className="img"
                            />
                        </a>
                        <nav>
                            <ul>
                                <li className="nav-item">
                                    <a
                                        href="#"
                                        onClick={(e) => e.preventDefault()}
                                    >
                                        HOME
                                    </a>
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
                                                                onClick={() => {
                                                                    setDivanSelection(
                                                                        "diretoria-atual"
                                                                    );
                                                                    setShowMenuHover(
                                                                        false
                                                                    );
                                                                    setShowMenuClicked(
                                                                        false
                                                                    );
                                                                    setShowDivanHover(
                                                                        false
                                                                    );
                                                                    setShowDivanClicked(
                                                                        false
                                                                    );
                                                                }}
                                                                className="submenu-item"
                                                            >
                                                                Diretoria atual
                                                            </button>
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    setDivanSelection(
                                                                        "galeria-dos-potentados"
                                                                    );
                                                                    setShowMenuHover(
                                                                        false
                                                                    );
                                                                    setShowMenuClicked(
                                                                        false
                                                                    );
                                                                    setShowDivanHover(
                                                                        false
                                                                    );
                                                                    setShowDivanClicked(
                                                                        false
                                                                    );
                                                                }}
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
                                                        onClick={() => {
                                                            setMainSelection(
                                                                "eventos"
                                                            );
                                                            setShowMenuHover(
                                                                false
                                                            );
                                                            setShowMenuClicked(
                                                                false
                                                            );
                                                        }}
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
                                                        onClick={() => {
                                                            setMainSelection(
                                                                "shakar-brasil"
                                                            );
                                                            setShowMenuHover(
                                                                false
                                                            );
                                                            setShowMenuClicked(
                                                                false
                                                            );
                                                        }}
                                                    >
                                                        Shakar brasil
                                                    </button>
                                                </li>

                                                <li
                                                    role="none"
                                                    className="menu-item"
                                                >
                                                    <button
                                                        role="menuitem"
                                                        type="button"
                                                        onClick={() => {
                                                            setMainSelection(
                                                                "seja-um-shriner"
                                                            );
                                                            setShowMenuHover(
                                                                false
                                                            );
                                                            setShowMenuClicked(
                                                                false
                                                            );
                                                        }}
                                                    >
                                                        Seja um Shriner
                                                    </button>
                                                </li>
                                            </ul>
                                        )}
                                    </div>
                                </li>

                                <li>
                                    <a
                                        href="#"
                                        onClick={(e) => e.preventDefault()}
                                    >
                                        CAMPANHAS
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        onClick={(e) => e.preventDefault()}
                                    >
                                        INDIQUE UMA CRIANÇA
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        onClick={(e) => e.preventDefault()}
                                    >
                                        NOTÍCIAS
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        onClick={(e) => e.preventDefault()}
                                    >
                                        CONTATO
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        onClick={(e) => e.preventDefault()}
                                    >
                                        AREA RESTRITA (MVU)
                                    </a>
                                </li>
                                <li className="img-no-hover">
                                    <a
                                        href="#"
                                        onClick={(e) => e.preventDefault()}
                                    >
                                        <Image
                                            src={userLogo}
                                            alt="Icone de login"
                                            className="user-img"
                                        />
                                    </a>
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
                        <Image
                            src={amalLogo}
                            alt="Amalshriners Logo"
                            className="mobile-logo"
                        />
                    </header>
                )}
            </HeaderContainer>

            <MobileMenu
                isOpen={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
            />
        </>
    );
}
