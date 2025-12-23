import styled from "styled-components";

export const MenuContainer = styled.div`
    .mobile-overlay {
        position: fixed;
        top: 5rem;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        z-index: 999;
        opacity: 1;
        pointer-events: auto;
        transition: opacity 0.3s ease;
    }

    .mobile-menu-nav {
        position: fixed;
        top: 5rem;
        left: 0;
        width: 280px;
        height: 100vh;
        background: #fff;
        box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        overflow-y: auto;
        transition: transform 0.3s ease;
    }

    .mobile-menu-nav.open {
        transform: translateX(0);
    }

    .mobile-menu-nav.closed {
        transform: translateX(-100%);
    }

    .mobile-menu-list {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    .mobile-menu-item {
        border-bottom: 1px solid #f0f0f0;
    }

    .mobile-menu-item > button {
        display: block;
        width: 100%;
        padding: 16px 20px;
        color: #374151;
        text-decoration: none;
        font-weight: 500;
        font-size: 14px;
        transition: background-color 0.2s ease;
        height: auto;
        cursor: pointer;
        background: none;
        border: none;
        text-align: left;
    }

    .mobile-menu-item > button:hover {
        background-color: #f8f8f8;
        color: #111827;
    }

    .mobile-menu-button {
        width: 100%;
        padding: 16px 20px;
        background: none;
        border: none;
        text-align: left;
        color: #374151;
        font-weight: 500;
        font-size: 14px;
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;
        transition: background-color 0.2s ease;
        height: auto;
    }

    .mobile-menu-button:hover {
        background-color: #f8f8f8;
        color: #111827;
    }

    .mobile-arrow-icon {
        width: 12px;
        height: 12px;
        transition: transform 0.2s ease;
    }

    .mobile-arrow-icon.open {
        transform: rotate(180deg);
    }

    .mobile-submenu {
        list-style: none;
        padding: 0;
        margin: 0;
        background-color: #f8f8f8;
        border-top: 1px solid #e5e5e5;
    }

    .mobile-submenu-item {
        border-bottom: 1px solid #e5e5e5;
    }

    .mobile-submenu-button {
        width: 100%;
        padding: 12px 40px;
        background: none;
        border: none;
        text-align: left;
        color: #374151;
        font-size: 14px;
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;
        transition: background-color 0.2s ease;
        height: auto;
    }

    .mobile-submenu-button:hover {
        background-color: #ebebeb;
        color: #111827;
    }

    .mobile-sub-submenu {
        list-style: none;
        padding: 0;
        margin: 0;
        background-color: #ebebeb;
    }

    .mobile-sub-submenu-item {
        border-bottom: 1px solid #ddd;
    }

    .mobile-sub-submenu-button {
        width: 100%;
        padding: 10px 60px;
        background: none;
        border: none;
        text-align: left;
        color: #374151;
        font-size: 14px;
        cursor: pointer;
        transition: background-color 0.2s ease;
        height: auto;
    }

    .mobile-sub-submenu-button:hover {
        background-color: #ddd;
        color: #111827;
    }

    @media (max-width: 480px) {
        .mobile-menu-nav {
            width: 80%;
        }
    }
`;
