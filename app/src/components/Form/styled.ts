import styled from "styled-components";

export const FormContainer = styled.form`
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    max-width: 800px;
    margin: 0 auto;
    padding: 2rem;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

    label {
        font-size: 0.95rem;
        font-weight: 600;
        color: #333;
        margin-bottom: 0.25rem;
        display: block;
        cursor: pointer;
    }

    legend {
        font-size: 0.95rem;
        font-weight: 600;
        color: #333;
        margin-bottom: 0.5rem;
        padding: 0;
    }

    input[type="text"],
    input[type="email"],
    select,
    textarea {
        padding: 0.75rem;
        font-size: 1rem;
        border: 1px solid #ddd;
        border-radius: 4px;
        transition: border-color 0.3s ease;
        color: #000;
        font-family: inherit;
        width: 100%;
        box-sizing: border-box;

        &:focus {
            outline: none;
            border-color: #ff6b35;
        }

        &::placeholder {
            color: #999;
        }
    }

    input[type="file"] {
        padding: 0.75rem;
        font-size: 1rem;
        border: 1px solid #ddd;
        border-radius: 4px;
        transition: border-color 0.3s ease;
        color: #000;
        font-family: inherit;
        width: auto;
        box-sizing: border-box;

        &:focus {
            outline: none;
            border-color: #ff6b35;
        }

        &::placeholder {
            color: #999;
        }
    }

    select {
        cursor: pointer;
        background: white;
    }

    fieldset {
        border: none;
        padding: 0;
        margin: 0;

        > div {
            display: flex;
            gap: 1.5rem;
            margin-top: 0.5rem;
        }

        label {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            margin-bottom: 0;
            white-space: nowrap;

            input[type="radio"] {
                margin: 0;
                width: 18px;
                height: 18px;
                cursor: pointer;
                accent-color: #ff6b35;
                flex-shrink: 0;
            }
        }
    }

    textarea {
        resize: vertical;
        min-height: 100px;
    }

    /* Grid para Data de Nascimento e Plano de Saúde */
    > .form-row {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 1.5rem;
    }

    /* Wrapper para Data com Calendário */
    .date-wrapper {
        position: relative;
        display: flex;
        gap: 0.5rem;
    }

    /* Botão do Calendário */
    .calendar-button {
        padding: 0.75rem 1rem;
        background: transparent;
        border: 1px solid #ddd;
        border-radius: 4px;
        cursor: pointer;
        font-size: 1.2rem;
        transition: all 0.3s ease;

        &:hover {
            background: #f5f5f5;
            border-color: #999;
        }
    }

    .health-insurance {
        display: flex;
        gap: 1.5rem;
        align-items: center;
        flex-wrap: wrap;
        margin-top: 1rem;

        label {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            margin-bottom: 0;
            font-size: 0.95rem;
            color: #555;
            cursor: pointer;
            white-space: nowrap;

            input[type="radio"] {
                margin: 0;
                width: 18px;
                height: 18px;
                cursor: pointer;
                accent-color: #ff6b35;
                flex-shrink: 0;
            }
        }
    }

    .calendar-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1rem;
        color: #333;
    }

    .calendar-weekdays {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 0.5rem;
        margin-bottom: 0.75rem;
    }

    .calendar-weekday {
        text-align: center;
        font-weight: 600;
        color: #999;
        font-size: 0.85rem;
        padding: 0.5rem 0;
    }

    .calendar-grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 0.5rem;
    }

    .calendar-day {
        padding: 0.75rem;
        border: 1px solid #ddd;
        background: white;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.95rem;
        font-weight: 500;
        color: #333;
        transition: all 0.3s ease;

        &:hover {
            background: #ff6b35;
            color: white;
            border-color: #ff6b35;
        }

        &:active {
            transform: scale(0.95);
        }
    }

    .checkbox-group {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;

        label {
            display: flex;
            align-items: center;
            gap: 1rem;
            font-size: 0.95rem;
            color: #555;
            cursor: pointer;
            position: relative;
            padding-left: 60px;
            margin-bottom: 0;

            span {
                line-height: 1.5;
            }

            @media (max-width: 768px) {
                font-size: 0.9rem;
            }
        }
    }

    .toggle-switch {
        position: absolute;
        opacity: 0;
        width: 0;
        height: 0;

        &:checked + .toggle-slider::before {
            background-color: #ff6b35;
        }

        &:checked + .toggle-slider::after {
            transform: translateX(24px);
        }
    }

    .toggle-slider {
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 52px;
        height: 28px;
        background-color: #ccc;
        border-radius: 34px;
        transition: 0.4s;
        cursor: pointer;

        &::before {
            content: "";
            position: absolute;
            width: 52px;
            height: 28px;
            border-radius: 34px;
            background-color: #ccc;
            transition: 0.4s;
        }

        &::after {
            content: "";
            position: absolute;
            width: 20px;
            height: 20px;
            left: 4px;
            top: 4px;
            background-color: white;
            border-radius: 50%;
            transition: 0.4s;
        }
    }

    .file-label {
        padding: 0.875rem 2rem;
        background: #ff6b35;
        color: white;
        border-radius: 4px;
        cursor: pointer;
        font-weight: 600;
        transition: background 0.3s ease;
        display: inline-block;
        width: auto;
        text-align: center;
        margin: 0;

        &:hover {
            background: #e55a2b;
        }
    }

    .file-upload {
        display: flex;
        flex-direction: column;
        gap: 0;
        border: 1px solid #ddd;
        border-radius: 4px;
        overflow: hidden;
        width: fit-content;

        input[type="file"] {
            border: none;
            border-bottom: 1px solid #ddd;
            border-radius: 0;
            padding: 0.75rem;
            margin: 0;
            width: auto;

            &:focus {
                outline: none;
                border-color: #ff6b35;
            }
        }

        .file-label {
            border-radius: 0;
            border-top: 1px solid #ddd;
            margin-top: 0;

            &:hover {
                background: #e55a2b;
            }
        }
    }

    .btn-submit {
        padding: 1rem 2rem;
        font-size: 1.1rem;
        font-weight: 600;
        color: white;
        background: #ff6b35;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.3s ease;
        margin-top: 1rem;
        position: relative;

        &:hover:not(:disabled) {
            background: #e55a2b;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
        }

        &:active:not(:disabled) {
            transform: translateY(0);
        }

        &:disabled {
            cursor: not-allowed;
            position: relative;

            &::after {
                content: "";
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 4px;
                pointer-events: none;
            }
        }
    }

    .error-text {
        font-size: 0.85rem;
        color: #d32f2f;
        margin-top: 0.25rem;
    }

    .calendar-popup {
        position: absolute;
        top: calc(100% + 0.5rem);
        left: 0;
        background: white;
        padding: 1.5rem;
        border-radius: 8px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
        z-index: 10;
        min-width: 320px;
    }

    .calendar-nav {
        background: #ff6b35;
        color: white;
        border: none;
        border-radius: 4px;
        padding: 0.5rem 0.75rem;
        cursor: pointer;
        font-size: 1rem;
        font-weight: bold;
        transition: background 0.3s ease;

        &:hover {
            background: #e55a2b;
        }
    }

    @media (max-width: 768px) {
        padding: 1.5rem;
        gap: 1.25rem;
    }
`;
