"use client";
import { useState } from "react";
import Image from "next/image";
import downArrow from "../../imgs/down-arrow.png";
import { MenuContainer } from "./styled";

interface MobileMenuProps {
    isOpen?: boolean;
    onClose?: () => void;
    onGoHome: () => void;
    onGoAbout: () => void;
    onGoDiretoriaAtual: () => void;
    onGoGaleriaPotentados: () => void;
    onGoEventos: () => void;
    onGoShakarBrasil: () => void;
    onGoNeedYou: () => void;
    onGoCampanhas: () => void;
    onGoIndique: () => void;
    onGoNoticias: () => void;
    onGoContato: () => void;
    onGoAreaRestrita: () => void;
}

export default function MobileMenu({
    isOpen = false,
    onClose,
    onGoHome,
    onGoAbout,
    onGoDiretoriaAtual,
    onGoGaleriaPotentados,
    onGoEventos,
    onGoShakarBrasil,
    onGoNeedYou,
    onGoCampanhas,
    onGoIndique,
    onGoNoticias,
    onGoContato,
    onGoAreaRestrita,
}: MobileMenuProps) {
    const [showAmalMenu, setShowAmalMenu] = useState(false);
    const [showDivan, setShowDivan] = useState(false);

    const handleOverlayClick = () => {
        if (onClose) {
            onClose();
        }
    };

    const handleMenuItemClick = () => {
        setShowAmalMenu(false);
        setShowDivan(false);
        if (onClose) {
            onClose();
        }
    };

    return (
        <MenuContainer>
            {isOpen && (
                <div className="mobile-overlay" onClick={handleOverlayClick} />
            )}

            <nav className={`mobile-menu-nav ${isOpen ? "open" : "closed"}`}>
                <ul className="mobile-menu-list">
                    <li className="mobile-menu-item">
                        <button
                            type="button"
                            onClick={() => {
                                onGoHome();
                                handleMenuItemClick();
                            }}
                        >
                            HOME
                        </button>
                    </li>

                    <li className="mobile-menu-item">
                        <button
                            className="mobile-menu-button"
                            onClick={() => setShowAmalMenu(!showAmalMenu)}
                            aria-expanded={showAmalMenu}
                        >
                            AMAL SHRINERS BRASIL
                            <Image
                                src={downArrow}
                                alt="Expandir menu"
                                className={`mobile-arrow-icon ${
                                    showAmalMenu ? "open" : ""
                                }`}
                                width={16}
                                height={16}
                            />
                        </button>

                        {showAmalMenu && (
                            <ul className="mobile-submenu">
                                <li className="mobile-submenu-item">
                                    <button
                                        className="mobile-submenu-button"
                                        onClick={() => {
                                            onGoAbout();
                                            handleMenuItemClick();
                                        }}
                                    >
                                        Quem somos
                                    </button>
                                </li>

                                <li className="mobile-submenu-item">
                                    <button
                                        className="mobile-submenu-button"
                                        onClick={() => setShowDivan(!showDivan)}
                                        aria-expanded={showDivan}
                                    >
                                        Diretoria - Divan
                                        <Image
                                            src={downArrow}
                                            alt="Expandir submenu"
                                            className={`mobile-arrow-icon ${
                                                showDivan ? "open" : ""
                                            }`}
                                            width={16}
                                            height={16}
                                        />
                                    </button>

                                    {showDivan && (
                                        <ul className="mobile-sub-submenu">
                                            <li className="mobile-sub-submenu-item">
                                                <button
                                                    className="mobile-sub-submenu-button"
                                                    onClick={() => {
                                                        onGoDiretoriaAtual();
                                                        handleMenuItemClick();
                                                    }}
                                                >
                                                    Diretoria atual
                                                </button>
                                            </li>
                                            <li className="mobile-sub-submenu-item">
                                                <button
                                                    className="mobile-sub-submenu-button"
                                                    onClick={() => {
                                                        onGoGaleriaPotentados();
                                                        handleMenuItemClick();
                                                    }}
                                                >
                                                    Galeria dos potentados
                                                </button>
                                            </li>
                                        </ul>
                                    )}
                                </li>

                                <li className="mobile-submenu-item">
                                    <button
                                        className="mobile-submenu-button"
                                        onClick={() => {
                                            onGoEventos();
                                            handleMenuItemClick();
                                        }}
                                    >
                                        Eventos
                                    </button>
                                </li>

                                <li className="mobile-submenu-item">
                                    <button
                                        className="mobile-submenu-button"
                                        onClick={() => {
                                            onGoShakarBrasil();
                                            handleMenuItemClick();
                                        }}
                                    >
                                        Shakar brasil
                                    </button>
                                </li>

                                <li className="mobile-submenu-item">
                                    <button
                                        className="mobile-submenu-button"
                                        onClick={() => {
                                            onGoNeedYou();
                                            handleMenuItemClick();
                                        }}
                                    >
                                        Seja um Shriner
                                    </button>
                                </li>
                            </ul>
                        )}
                    </li>

                    <li className="mobile-menu-item">
                        <button
                            type="button"
                            onClick={() => {
                                onGoCampanhas();
                                handleMenuItemClick();
                            }}
                        >
                            CAMPANHAS
                        </button>
                    </li>

                    <li className="mobile-menu-item">
                        <button
                            type="button"
                            onClick={() => {
                                onGoIndique();
                                handleMenuItemClick();
                            }}
                        >
                            INDIQUE UMA CRIANÇA
                        </button>
                    </li>

                    <li className="mobile-menu-item">
                        <button
                            type="button"
                            onClick={() => {
                                onGoNoticias();
                                handleMenuItemClick();
                            }}
                        >
                            NOTÍCIAS
                        </button>
                    </li>

                    <li className="mobile-menu-item">
                        <button
                            type="button"
                            onClick={() => {
                                onGoContato();
                                handleMenuItemClick();
                            }}
                        >
                            CONTATO
                        </button>
                    </li>

                    <li className="mobile-menu-item">
                        <button
                            type="button"
                            onClick={() => {
                                onGoAreaRestrita();
                                handleMenuItemClick();
                            }}
                        >
                            AREA RESTRITA (MVU)
                        </button>
                    </li>
                </ul>
            </nav>
        </MenuContainer>
    );
}
