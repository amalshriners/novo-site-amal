"use client";

import { useState } from "react";
import { FAQContainer } from "./styled";

interface FAQItemData {
    question: string;
    answer: string;
}

export default function FAQAccordion() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqData: FAQItemData[] = [
        {
            question: "O Que É Shriner?",
            answer: "Shriners International é uma fraternidade baseada na diversão, companheirismo e nos princípios maçônicos de amor fraterno, alívio e verdade.",
        },
        {
            question: "Como Me Tornar Shriner ?",
            answer: "Para se tornar um Shriner você devê ser Mestre Maçom e membro em boas condições de uma Loja Maçônica reconhecida bastando preencher o formulário de inscrição e pagar a taxa de admissão.",
        },
        {
            question: "Como Indicar Paciente?",
            answer: "Para indicar um paciente preencha o formulário dispoível no site e aguarde um contato da nossa junta médica para avaliação do caso.",
        },
    ];

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <FAQContainer>
            {faqData.map((item, index) => (
                <div
                    key={index}
                    className={`faq-item ${
                        openIndex === index ? "active" : ""
                    }`}
                >
                    <button
                        className="faq-question"
                        onClick={() => toggleFAQ(index)}
                    >
                        <span>{item.question}</span>
                        <span className="faq-icon">
                            {openIndex === index ? "−" : "+"}
                        </span>
                    </button>
                    <div
                        className={`faq-answer-wrapper ${
                            openIndex === index ? "open" : ""
                        }`}
                    >
                        <div className="faq-answer">
                            <p>{item.answer}</p>
                        </div>
                    </div>
                </div>
            ))}
        </FAQContainer>
    );
}
