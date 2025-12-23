import styled from "styled-components";

export const HeaderContainer = styled.div`
    position: fixed;
    z-index: 100000;
    width: 100%;
    & > header {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 20px;
        background: #ffffff;
        height: 5rem;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
    }

    & > header img {
        height: 65px;
        width: auto;
        display: block;
    }

    & > header nav > ul {
        display: flex;
        align-items: center;
        height: 5rem;
        gap: 10px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    & > header li {
        display: flex;
        justify-content: center;
        align-items: center;
        list-style: none;
        padding: 0 5px;
        height: 5rem;
        max-height: 5rem;
        cursor: pointer;
        color: #374151;
    }

    & > header a,
    & > header .nav-button,
    & > header .logo-button,
    & > header .user-button {
        text-align: center;
        font-size: 14px;
        font-weight: 500;
        color: #374151;
        cursor: pointer;
        text-decoration: none;
        background: none;
        border: none;
    }

    & > header li:hover {
        background-color: rgba(0, 0, 0, 0.04);
        color: #111827;
    }

    .menu {
        position: relative;
        display: inline-block;
    }

    .amal-button {
        border: 0;
        height: 5rem;
        cursor: pointer;
        font-size: 14px;
        color: #374151;
        display: flex;
        align-items: center;
        gap: 6px;
    }

    .amal-button:hover {
        color: #111827;
    }

    .divan-button {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .divan-button:hover {
        color: #374151;
    }

    .menu > ul[role="menu"],
    .menu > ul {
        position: absolute;
        top: 5rem;
        left: 0;
        background: #fff;
        border: 1px solid #e5e7eb;
        margin: 0;
        z-index: 40;
        min-width: 185px;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.06);
    }

    .select-item {
        margin-bottom: 6px;
    }

    .menu-item > button:hover,
    .menu > ul > li > button:hover {
        background: #f3f4f6;
    }

    .menu-item {
        background: transparent;
        border: 0;
        width: 100%;
        cursor: pointer;
        color: #374151;
        padding: 0;
    }

    .menu-item button {
        height: 5rem;
        width: 100%;
        cursor: pointer;
        text-align: left;
        padding: 6px 8px;
    }

    .submenu {
        position: absolute;
        left: 100%;
        top: 5rem;
        margin-left: 0px;
        background-color: #fff;
        border: 1px solid #e5e7eb;
        z-index: 50;
        min-width: 200px;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.06);
    }

    .submenu-item {
        padding: 6px 8px;
        background: transparent;
        height: 5rem;
        max-height: 5rem;
        border: 0;
        width: 100vw;
        text-align: left;
        cursor: pointer;
        color: #374151;
    }

    .submenu-item:hover {
        background: #f3f4f6;
    }

    & > header .img {
        width: 60px;
        max-height: 60px;
    }

    .user-img {
        padding: 5px;
        height: 40px;
        max-width: 40px;
    }

    .img-no-hover:hover {
        background-color: transparent;
        color: #374151;
    }

    .arrow {
        max-width: 12px;
        height: 12px;
        transition: transform 0.2s ease;
    }

    .amal-button .arrow {
        transform: rotate(0deg);
    }

    .menu:hover .amal-button .arrow {
        transform: rotate(180deg);
    }

    .divan-button .arrow {
        transform: rotate(0deg);
    }

    .menu-item:hover .divan-button .arrow {
        transform: rotate(180deg);
    }

    @media (max-width: 1100px) {
        .mobile-header {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 12px 20px;
            background: #ffffff;
            height: 5rem;
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        }
        .mobile-spacer {
            flex: 1;
        }

        .mobile-logo {
            width: 60px;
            max-height: 60px;
        }

        .logo-button {
            background: none;
            border: none;
            padding: 0;
        }

        .menu-toggle {
            background: none;
            border: none;
            font-size: 24px;
            color: #374151;
            cursor: pointer;
            padding: 8px;
            border-radius: 4px;
            transition: background-color 0.2s ease;
        }

        .menu-toggle:hover {
            background-color: rgba(0, 0, 0, 0.04);
            color: #111827;
        }
    }
`;
