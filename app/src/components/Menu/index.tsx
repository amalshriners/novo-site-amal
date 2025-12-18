"use client";
import { useState } from "react";
import Image from "next/image";
import downArrow from "../../imgs/down-arrow.png";
import { MenuContainer } from "./styled";

interface MobileMenuProps {
    isOpen?: boolean;
    onClose?: () => void;
}

export default function MobileMenu({
    isOpen = false,
    onClose,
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
                        <a href="" onClick={handleMenuItemClick}>
                            HOME
                        </a>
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
                                        onClick={handleMenuItemClick}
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
                                                    onClick={
                                                        handleMenuItemClick
                                                    }
                                                >
                                                    Diretoria atual
                                                </button>
                                            </li>
                                            <li className="mobile-sub-submenu-item">
                                                <button
                                                    className="mobile-sub-submenu-button"
                                                    onClick={
                                                        handleMenuItemClick
                                                    }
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
                                        onClick={handleMenuItemClick}
                                    >
                                        Eventos
                                    </button>
                                </li>

                                <li className="mobile-submenu-item">
                                    <button
                                        className="mobile-submenu-button"
                                        onClick={handleMenuItemClick}
                                    >
                                        Shakar brasil
                                    </button>
                                </li>

                                <li className="mobile-submenu-item">
                                    <button
                                        className="mobile-submenu-button"
                                        onClick={handleMenuItemClick}
                                    >
                                        Seja um Shriner
                                    </button>
                                </li>
                            </ul>
                        )}
                    </li>

                    <li className="mobile-menu-item">
                        <a href="" onClick={handleMenuItemClick}>
                            CAMPANHAS
                        </a>
                    </li>

                    <li className="mobile-menu-item">
                        <a href="" onClick={handleMenuItemClick}>
                            INDIQUE UMA CRIANÇA
                        </a>
                    </li>

                    <li className="mobile-menu-item">
                        <a href="" onClick={handleMenuItemClick}>
                            NOTÍCIAS
                        </a>
                    </li>

                    <li className="mobile-menu-item">
                        <a href="" onClick={handleMenuItemClick}>
                            CONTATO
                        </a>
                    </li>

                    <li className="mobile-menu-item">
                        <a href="" onClick={handleMenuItemClick}>
                            AREA RESTRITA (MVU)
                        </a>
                    </li>
                </ul>
            </nav>
        </MenuContainer>
    );
}
