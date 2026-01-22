"use client";

import { useState, ChangeEvent, FormEvent, useEffect } from "react";
import { postPatientIndication, postContactForm } from "../../services/api";
import * as S from "./styled";

interface FormProps {
    type: "indication" | "contact";
}

export default function Forms({ type }: FormProps) {
    // Estados para formulário de indicação
    const [childName, setChildName] = useState("");
    const [birthDate, setBirthDate] = useState("");
    const [healthInsurance, setHealthInsurance] = useState<"1" | "2">("2");
    const [motherName, setMotherName] = useState("");
    const [taxNumber, setTaxNumber] = useState("");
    const [mobilePhone, setMobilePhone] = useState("");
    const [email, setEmail] = useState("");
    const [familyIncome, setFamilyIncome] = useState<1 | 2 | 3 | 4 | 5>(1);
    const [diagnosis, setDiagnosis] = useState("");
    const [hasGodFather, setHasGodFather] = useState<"1" | "2">("2");
    const [godFatherName, setGodFatherName] = useState("");
    const [hasMedicalCertificate, setHasMedicalCertificate] = useState<1 | 2>(
        2
    );
    const [medicalCertificate, setMedicalCertificate] = useState<File | null>(
        null
    );
    const [hasMedicalSupport, setHasMedicalSupport] = useState<1 | 2>(2);
    const [localMedicalSupport, setLocalMedicalSupport] = useState("");
    const [childHistory, setChildHistory] = useState("");
    const [terms, setTerms] = useState(false);
    const [contact, setContact] = useState(false);

    // Estados para formulário de contato
    const [contactName, setContactName] = useState("");
    const [contactEmail, setContactEmail] = useState("");
    const [contactPhone, setContactPhone] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");

    // Estados de UI
    const [loading, setLoading] = useState(false);
    const [showCalendar, setShowCalendar] = useState(false);
    const [calendarMonth, setCalendarMonth] = useState(new Date());
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [formIsValid, setFormIsValid] = useState(false);

    // Funções de máscara
    const maskCPF = (value: string): string => {
        return value
            .replace(/\D/g, "")
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d{1,2})/, "$1-$2")
            .replace(/(-\d{2})\d+?$/, "$1");
    };

    const maskPhone = (value: string): string => {
        return value
            .replace(/\D/g, "")
            .replace(/(\d{2})(\d)/, "($1) $2")
            .replace(/(\d{5})(\d)/, "$1-$2")
            .replace(/(-\d{4})\d+?$/, "$1");
    };

    const maskDate = (value: string): string => {
        return value
            .replace(/\D/g, "")
            .replace(/(\d{2})(\d)/, "$1/$2")
            .replace(/(\d{2})(\d)/, "$1/$2")
            .replace(/(\d{4})\d+?$/, "$1");
    };

    // Funções de validação
    const validateCPF = (cpf: string): boolean => {
        const cleanCPF = cpf.replace(/\D/g, "");
        if (cleanCPF.length !== 11) return false;

        if (/^(\d)\1{10}$/.test(cleanCPF)) return false;

        let sum = 0;
        for (let i = 0; i < 9; i++) {
            sum += parseInt(cleanCPF.charAt(i)) * (10 - i);
        }
        let digit = 11 - (sum % 11);
        if (digit >= 10) digit = 0;
        if (digit !== parseInt(cleanCPF.charAt(9))) return false;

        sum = 0;
        for (let i = 0; i < 10; i++) {
            sum += parseInt(cleanCPF.charAt(i)) * (11 - i);
        }
        digit = 11 - (sum % 11);
        if (digit >= 10) digit = 0;
        if (digit !== parseInt(cleanCPF.charAt(10))) return false;

        return true;
    };

    const validateEmail = (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePhone = (phone: string): boolean => {
        const cleanPhone = phone.replace(/\D/g, "");
        return cleanPhone.length === 10 || cleanPhone.length === 11;
    };

    const validateDate = (date: string): boolean => {
        const cleanDate = date.replace(/\D/g, "");
        if (cleanDate.length !== 8) return false;

        const day = parseInt(cleanDate.substring(0, 2));
        const month = parseInt(cleanDate.substring(2, 4));
        const year = parseInt(cleanDate.substring(4, 8));

        if (month < 1 || month > 12) return false;
        if (day < 1 || day > 31) return false;
        if (year < 1900 || year > new Date().getFullYear()) return false;

        return true;
    };

    const validateIndicationForm = (): boolean => {
        // Validar campos obrigatórios básicos
        if (!childName.trim()) return false;
        if (!birthDate) return false;
        if (!validateDate(birthDate)) return false;
        if (!motherName.trim()) return false;
        if (!taxNumber || !validateCPF(taxNumber)) return false;
        if (!mobilePhone || !validatePhone(mobilePhone)) return false;
        if (!email || !validateEmail(email)) return false;
        if (!diagnosis.trim()) return false;
        if (!terms) return false;

        // Validar campos de múltipla escolha
        if (!healthInsurance) return false;
        if (!hasGodFather) return false;
        if (!hasMedicalCertificate) return false;
        if (!hasMedicalSupport) return false;

        // Validar medicalCertificate se hasMedicalCertificate === 1
        if (hasMedicalCertificate === 1 && !medicalCertificate) return false;

        return true;
    };

    const validateContactForm = (): boolean => {
        if (!contactName.trim()) return false;
        if (!contactEmail || !validateEmail(contactEmail)) return false;
        if (!contactPhone || !validatePhone(contactPhone)) return false;
        if (!subject.trim()) return false;
        if (!message.trim()) return false;

        return true;
    };

    // Validar formulário sempre que algum campo relevante mudar
    useEffect(() => {
        if (type === "indication") {
            setFormIsValid(validateIndicationForm());
        } else {
            setFormIsValid(validateContactForm());
        }
    }, [
        childName,
        birthDate,
        healthInsurance,
        motherName,
        taxNumber,
        mobilePhone,
        email,
        familyIncome,
        diagnosis,
        hasGodFather,
        hasMedicalCertificate,
        medicalCertificate,
        hasMedicalSupport,
        terms,
        contactName,
        contactEmail,
        contactPhone,
        subject,
        message,
        type,
    ]);

    // Handlers de mudança com máscara
    const handleTaxNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
        const masked = maskCPF(e.target.value);
        setTaxNumber(masked);
        if (masked.replace(/\D/g, "").length === 11) {
            if (!validateCPF(masked)) {
                setErrors({ ...errors, taxNumber: "CPF inválido" });
            } else {
                const newErrors = { ...errors };
                delete newErrors.taxNumber;
                setErrors(newErrors);
            }
        }
    };

    const handlePhoneChange = (
        e: ChangeEvent<HTMLInputElement>,
        isContact = false
    ) => {
        const masked = maskPhone(e.target.value);
        if (isContact) {
            setContactPhone(masked);
        } else {
            setMobilePhone(masked);
        }
    };

    const handleDateChange = (e: ChangeEvent<HTMLInputElement>) => {
        const masked = maskDate(e.target.value);
        setBirthDate(masked);
        if (masked.replace(/\D/g, "").length === 8) {
            if (!validateDate(masked)) {
                setErrors({ ...errors, birthDate: "Data inválida" });
            } else {
                const newErrors = { ...errors };
                delete newErrors.birthDate;
                setErrors(newErrors);
            }
        }
    };

    const handleEmailChange = (
        e: ChangeEvent<HTMLInputElement>,
        isContact = false
    ) => {
        const value = e.target.value;
        if (isContact) {
            setContactEmail(value);
        } else {
            setEmail(value);
        }
        if (value && !validateEmail(value)) {
            setErrors({ ...errors, email: "Email inválido" });
        } else {
            const newErrors = { ...errors };
            delete newErrors.email;
            setErrors(newErrors);
        }
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setMedicalCertificate(e.target.files[0]);
        }
    };

    const convertDateToISO = (date: string): string => {
        const cleanDate = date.replace(/\D/g, "");
        const day = cleanDate.substring(0, 2);
        const month = cleanDate.substring(2, 4);
        const year = cleanDate.substring(4, 8);
        return new Date(`${year}-${month}-${day}T03:00:00.000Z`).toISOString();
    };

    // Funções do calendário
    const getDaysInMonth = (date: Date): number => {
        return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (date: Date): number => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    };

    const handleSelectDate = (day: number) => {
        const date = new Date(
            calendarMonth.getFullYear(),
            calendarMonth.getMonth(),
            day
        );
        const formatted = `${String(date.getDate()).padStart(2, "0")}/${String(
            date.getMonth() + 1
        ).padStart(2, "0")}/${date.getFullYear()}`;
        setBirthDate(formatted);
        setShowCalendar(false);
    };

    const handlePrevMonth = () => {
        setCalendarMonth(
            new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1)
        );
    };

    const handleNextMonth = () => {
        setCalendarMonth(
            new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1)
        );
    };

    const renderCalendarDays = () => {
        const daysInMonth = getDaysInMonth(calendarMonth);
        const firstDay = getFirstDayOfMonth(calendarMonth);
        const days = [];

        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} />);
        }

        for (let i = 1; i <= daysInMonth; i++) {
            days.push(
                <button
                    key={i}
                    className="calendar-day"
                    type="button"
                    onClick={() => handleSelectDate(i)}
                >
                    {i}
                </button>
            );
        }

        return days;
    };

    // Submit do formulário de indicação
    const handleIndicationSubmit = async (e: FormEvent) => {
        e.preventDefault();

        // Validações finais
        const newErrors: Record<string, string> = {};
        if (!validateCPF(taxNumber)) newErrors.taxNumber = "CPF inválido";
        if (!validateEmail(email)) newErrors.email = "Email inválido";
        if (!validatePhone(mobilePhone))
            newErrors.mobilePhone = "Telefone inválido";
        if (!validateDate(birthDate)) newErrors.birthDate = "Data inválida";
        if (!terms) newErrors.terms = "Você deve aceitar os termos";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setLoading(true);
        try {
            await postPatientIndication({
                childName,
                healthInsurance,
                birthDate: convertDateToISO(birthDate),
                childHistory,
                contact,
                diagnosis,
                email,
                familyIncome,
                godFatherName,
                hasGodFather,
                hasMedicalCertificate,
                hasMedicalSupport,
                localMedicalSupport:
                    hasMedicalSupport === 1 ? localMedicalSupport : undefined,
                medicalCertificate,
                mobilePhone,
                motherName,
                pacientStatus: 1,
                taxNumber,
                terms,
            });
            alert("Indicação enviada com sucesso!");
            // Reset form
            setChildName("");
            setBirthDate("");
            setMotherName("");
            setTaxNumber("");
            setMobilePhone("");
            setEmail("");
            setDiagnosis("");
            setChildHistory("");
            setGodFatherName("");
            setLocalMedicalSupport("");
            setMedicalCertificate(null);
            setTerms(false);
            setContact(false);
        } catch (error) {
            alert("Erro ao enviar indicação. Tente novamente.");
        } finally {
            setLoading(false);
        }
    };

    // Submit do formulário de contato
    const handleContactSubmit = async (e: FormEvent) => {
        e.preventDefault();

        const newErrors: Record<string, string> = {};
        if (!validateEmail(contactEmail)) newErrors.email = "Email inválido";
        if (!validatePhone(contactPhone)) newErrors.phone = "Telefone inválido";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setLoading(true);
        try {
            await postContactForm({
                name: contactName,
                email: contactEmail,
                phone: contactPhone,
                subject,
                message,
            });
            alert("Mensagem enviada com sucesso!");
            // Reset form
            setContactName("");
            setContactEmail("");
            setContactPhone("");
            setSubject("");
            setMessage("");
        } catch (error) {
            alert("Erro ao enviar mensagem. Tente novamente.");
        } finally {
            setLoading(false);
        }
    };

    if (type === "indication") {
        return (
            <S.FormContainer onSubmit={handleIndicationSubmit}>
                <div>
                    <label htmlFor="childName">Nome da criança *</label>
                    <input
                        id="childName"
                        type="text"
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                        placeholder="Insira o nome da criança"
                        required
                    />
                </div>

                <div className="form-row">
                    <div>
                        <label htmlFor="birthDate">Data de nascimento *</label>
                        <div className="date-wrapper">
                            <input
                                id="birthDate"
                                type="text"
                                value={birthDate}
                                onChange={handleDateChange}
                                placeholder="DD/MM/AAAA"
                                maxLength={10}
                                required
                                readOnly
                            />
                            <button
                                className="calendar-button"
                                type="button"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setShowCalendar(!showCalendar);
                                }}
                            >
                                📅
                            </button>
                            {showCalendar && (
                                <div className="calendar-popup">
                                    <div className="calendar-header">
                                        <button
                                            className="calendar-nav"
                                            type="button"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                handlePrevMonth();
                                            }}
                                        >
                                            ←
                                        </button>
                                        <span>
                                            {calendarMonth.toLocaleDateString(
                                                "pt-BR",
                                                {
                                                    month: "long",
                                                    year: "numeric",
                                                }
                                            )}
                                        </span>
                                        <button
                                            className="calendar-nav"
                                            type="button"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                handleNextMonth();
                                            }}
                                        >
                                            →
                                        </button>
                                    </div>
                                    <div className="calendar-weekdays">
                                        <div className="calendar-weekday">
                                            Dom
                                        </div>
                                        <div className="calendar-weekday">
                                            Seg
                                        </div>
                                        <div className="calendar-weekday">
                                            Ter
                                        </div>
                                        <div className="calendar-weekday">
                                            Qua
                                        </div>
                                        <div className="calendar-weekday">
                                            Qui
                                        </div>
                                        <div className="calendar-weekday">
                                            Sex
                                        </div>
                                        <div className="calendar-weekday">
                                            Sab
                                        </div>
                                    </div>
                                    <div className="calendar-grid">
                                        {renderCalendarDays()}
                                    </div>
                                </div>
                            )}
                        </div>
                        {errors.birthDate && (
                            <span className="error-text">
                                {errors.birthDate}
                            </span>
                        )}
                    </div>

                    <div>
                        <label>Possui plano de saúde? *</label>
                        <div className="health-insurance">
                            <label>
                                <input
                                    type="radio"
                                    name="healthInsurance"
                                    value="1"
                                    checked={healthInsurance === "1"}
                                    onChange={() => setHealthInsurance("1")}
                                />
                                Sim
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    name="healthInsurance"
                                    value="2"
                                    checked={healthInsurance === "2"}
                                    onChange={() => setHealthInsurance("2")}
                                />
                                Não
                            </label>
                        </div>
                    </div>
                </div>

                <div>
                    <label htmlFor="motherName">Nome da mãe *</label>
                    <input
                        id="motherName"
                        type="text"
                        value={motherName}
                        onChange={(e) => setMotherName(e.target.value)}
                        placeholder="Insira o nome da mãe"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="taxNumber">CPF da mãe *</label>
                    <input
                        id="taxNumber"
                        type="text"
                        value={taxNumber}
                        onChange={handleTaxNumberChange}
                        placeholder="000.000.000-00"
                        maxLength={14}
                        required
                    />
                    {errors.taxNumber && (
                        <span className="error-text">{errors.taxNumber}</span>
                    )}
                </div>

                <div>
                    <label htmlFor="mobilePhone">Celular *</label>
                    <input
                        id="mobilePhone"
                        type="text"
                        value={mobilePhone}
                        onChange={(e) => handlePhoneChange(e)}
                        placeholder="(00) 00000-0000"
                        maxLength={15}
                        required
                    />
                    {errors.mobilePhone && (
                        <span className="error-text">{errors.mobilePhone}</span>
                    )}
                </div>

                <div>
                    <label htmlFor="email">Email *</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => handleEmailChange(e)}
                        placeholder="email@email.com"
                        required
                    />
                    {errors.email && (
                        <span className="error-text">{errors.email}</span>
                    )}
                </div>

                <div>
                    <label htmlFor="familyIncome">Renda familiar *</label>
                    <select
                        id="familyIncome"
                        value={familyIncome}
                        onChange={(e) =>
                            setFamilyIncome(
                                Number(e.target.value) as 1 | 2 | 3 | 4 | 5
                            )
                        }
                        required
                    >
                        <option value={1}>Até 1 salário mínimo</option>
                        <option value={2}>Entre 1 a 2 salários mínimos</option>
                        <option value={3}>De 2 a 6 salários mínimos</option>
                        <option value={4}>De 6 a 10 salários mínimos</option>
                        <option value={5}>Acima de 10 salários mínimos</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="diagnosis">Diagnóstico da criança *</label>
                    <input
                        id="diagnosis"
                        type="text"
                        value={diagnosis}
                        onChange={(e) => setDiagnosis(e.target.value)}
                        placeholder="Descreva o diagnóstico"
                        required
                    />
                </div>

                <fieldset>
                    <legend>Possui padrinho Shriner? *</legend>
                    <div>
                        <label>
                            <input
                                type="radio"
                                name="hasGodFather"
                                value="1"
                                checked={hasGodFather === "1"}
                                onChange={() => setHasGodFather("1")}
                            />
                            Sim
                        </label>
                        <label>
                            <input
                                type="radio"
                                name="hasGodFather"
                                value="2"
                                checked={hasGodFather === "2"}
                                onChange={() => setHasGodFather("2")}
                            />
                            Não
                        </label>
                    </div>
                </fieldset>

                {hasGodFather === "1" && (
                    <div>
                        <label htmlFor="godFatherName">
                            Nome do padrinho *
                        </label>
                        <input
                            id="godFatherName"
                            type="text"
                            value={godFatherName}
                            onChange={(e) => setGodFatherName(e.target.value)}
                            placeholder="Insira o nome do padrinho"
                            required
                        />
                    </div>
                )}

                <fieldset>
                    <legend>
                        Possui relatório médico com diagnóstico e prognóstico? *
                    </legend>
                    <div>
                        <label>
                            <input
                                type="radio"
                                name="hasMedicalCertificate"
                                value="1"
                                checked={hasMedicalCertificate === 1}
                                onChange={() => setHasMedicalCertificate(1)}
                            />
                            Sim
                        </label>
                        <label>
                            <input
                                type="radio"
                                name="hasMedicalCertificate"
                                value="2"
                                checked={hasMedicalCertificate === 2}
                                onChange={() => setHasMedicalCertificate(2)}
                            />
                            Não
                        </label>
                    </div>
                </fieldset>

                {hasMedicalCertificate === 1 && (
                    <div>
                        <label htmlFor="medicalCertificate">
                            Upload do relatório médico *
                        </label>
                        <div>
                            <input
                                id="medicalCertificate"
                                type="file"
                                onChange={handleFileChange}
                                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                            />
                            <label
                                htmlFor="medicalCertificate"
                                className="file-label"
                            >
                                {medicalCertificate
                                    ? "Alterar arquivo"
                                    : "Escolher arquivo"}
                            </label>
                        </div>
                    </div>
                )}

                <fieldset>
                    <legend>
                        A criança está sendo acompanhada por médico, hospital ou
                        instituição no Brasil? *
                    </legend>
                    <div>
                        <label>
                            <input
                                type="radio"
                                name="hasMedicalSupport"
                                value="1"
                                checked={hasMedicalSupport === 1}
                                onChange={() => setHasMedicalSupport(1)}
                            />
                            Sim
                        </label>
                        <label>
                            <input
                                type="radio"
                                name="hasMedicalSupport"
                                value="2"
                                checked={hasMedicalSupport === 2}
                                onChange={() => setHasMedicalSupport(2)}
                            />
                            Não
                        </label>
                    </div>
                </fieldset>

                {hasMedicalSupport === 1 && (
                    <div>
                        <label htmlFor="localMedicalSupport">
                            Nome da instituição, médico ou hospital *
                        </label>
                        <input
                            id="localMedicalSupport"
                            type="text"
                            value={localMedicalSupport}
                            onChange={(e) =>
                                setLocalMedicalSupport(e.target.value)
                            }
                            placeholder="Insira o nome da instituição"
                            required
                        />
                    </div>
                )}

                <div>
                    <label htmlFor="childHistory">
                        Breve histórico do caso *
                    </label>
                    <textarea
                        id="childHistory"
                        value={childHistory}
                        onChange={(e) => setChildHistory(e.target.value)}
                        rows={5}
                        placeholder="Descreva o histórico do caso..."
                        required
                    />
                </div>

                <div className="checkbox-group">
                    <label>
                        <input
                            className="toggle-switch"
                            id="terms"
                            type="checkbox"
                            checked={terms}
                            onChange={(e) => setTerms(e.target.checked)}
                        />
                        <span className="toggle-slider" />
                        <span>
                            Declaro que li e concordo com os termos de uso e
                            política de privacidade *
                        </span>
                    </label>
                    {errors.terms && (
                        <span className="error-text">{errors.terms}</span>
                    )}
                </div>

                <div className="checkbox-group">
                    <label>
                        <input
                            className="toggle-switch"
                            id="contact"
                            type="checkbox"
                            checked={contact}
                            onChange={(e) => setContact(e.target.checked)}
                        />
                        <span className="toggle-slider" />
                        <span>
                            Concordo que o Amal Shriners entre em contato comigo
                            por email, telefone ou WhatsApp
                        </span>
                    </label>
                </div>

                <button
                    type="submit"
                    disabled={!formIsValid || loading}
                    className="btn-submit"
                >
                    {loading ? "Enviando..." : "Indicar paciente"}
                </button>
            </S.FormContainer>
        );
    }

    // Formulário de contato
    return (
        <S.FormContainer onSubmit={handleContactSubmit}>
            <div>
                <label htmlFor="contactName">Nome *</label>
                <input
                    id="contactName"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Insira seu nome"
                    required
                />
            </div>

            <div>
                <label htmlFor="contactEmail">Email *</label>
                <input
                    id="contactEmail"
                    type="email"
                    value={contactEmail}
                    onChange={(e) => handleEmailChange(e, true)}
                    placeholder="email@email.com"
                    required
                />
                {errors.email && (
                    <span className="error-text">{errors.email}</span>
                )}
            </div>

            <div>
                <label htmlFor="contactPhone">Telefone *</label>
                <input
                    id="contactPhone"
                    type="text"
                    value={contactPhone}
                    onChange={(e) => handlePhoneChange(e, true)}
                    placeholder="(00) 00000-0000"
                    maxLength={15}
                    required
                />
                {errors.phone && (
                    <span className="error-text">{errors.phone}</span>
                )}
            </div>

            <div>
                <label htmlFor="subject">Assunto *</label>
                <input
                    id="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Assunto do contato"
                    required
                />
            </div>

            <div>
                <label htmlFor="message">Mensagem *</label>
                <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    placeholder="Escreva sua mensagem..."
                    required
                />
            </div>

            <button
                type="submit"
                disabled={!formIsValid || loading}
                className="btn-submit"
            >
                {loading ? "Enviando..." : "Enviar mensagem"}
            </button>
        </S.FormContainer>
    );
}
