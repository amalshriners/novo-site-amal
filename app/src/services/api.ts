const API_URL = "https://api.amalshriners.org.br/site";

export interface Events {
    active: boolean;
    uuid: string;
    title: string;
    shortText: string;
    htmltext: string;
    eventDate: string;
    location: string;
    adress: string;
    phone?: string;
    email?: string;
    image: string;
    eventValues: {
        fees: number;
        value: number;
        plan: string;
        paymentType: 1 | 2 | 3 | 4;
        installments?: number;
    }[];
}
export interface DivanMember {
    id: number;
    uuid: string;
    actual: boolean;
    order: number;
    image: string;
    name: string;
    post: string;
    contactinfo?: Record<string, unknown>[];
    social?: Record<string, unknown>[];
    htmltext?: string;
    period: string;
    idShriner: number;
    createdAt: string;
    updatedAt: string;
}
export interface NextEventValue {
    fees: string;
    plan: string;
    value: number;
    paymentType: number[];
    installments?: number;
}
export interface NextEvent {
    id: number;
    uuid: string;
    active: boolean;
    title: string;
    shortText: string;
    htmltext: string;
    eventDate: string;
    location: string;
    address: string;
    phone?: string;
    email?: string;
    eventType: number;
    image: string;
    button: string;
    clubId: number;
    eventValues: NextEventValue[];
    symplaId: string | null;
    link: string | null;
    createdAt: string;
    updatedAt: string;
}
export interface HomeCampaing {
    raised: number | null;
    active: number;
    uuid: string;
    campaing: string;
    image: string;
    shorttext: string;
    htmltext: string | null;
    goal: string;
    buttonText: string;
    typeInvoice: number;
    createdAt: string;
}
export interface ClubItem {
    uuid: string;
    name: string;
}
export interface ClubDetail {
    id: number;
    uuid: string;
    name: string;
    logo: string | null;
    backgroundSite: string | null;
    history: string | null;
    phone: string | null;
    email: string | null;
    socialMedia: string | null;
    createdAt: string;
    updatedAt: string;
}
export interface NewsItem {
    id: number;
    uuid: string;
    active: boolean;
    title: string;
    publishDate: string;
    headerImage: string;
    newsText: string;
    createdAt: string;
    updatedAt: string;
}

// Get de todos os Eventos
export async function getEvents(options?: RequestInit): Promise<Events[]> {
    const res = await fetch(`${API_URL}/events`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });

    if (!res.ok) {
        throw new Error(`Erro HTTP: ${res.status}`);
    }

    return res.json() as Promise<Events[]>;
}

// Get de todos os membros do Divan antigo
export async function getDivanOld(
    options?: RequestInit
): Promise<DivanMember[]> {
    const res = await fetch(`${API_URL}/divan/old`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });

    if (!res.ok) throw new Error(`Erro HTTP: ${res.status}`);
    return res.json() as Promise<DivanMember[]>;
}

// Get de um membro do Divan antigo
export async function getDivanMember(
    uuid: string,
    options?: RequestInit
): Promise<DivanMember[]> {
    const res = await fetch(`${API_URL}/divan/member/${uuid}`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });

    if (!res.ok) throw new Error(`Erro HTTP: ${res.status}`);
    return res.json() as Promise<DivanMember[]>;
}

// Get de todos os próximos eventos
export async function getNextEvents(
    options?: RequestInit
): Promise<NextEvent[]> {
    const res = await fetch(`${API_URL}/next-events`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });

    if (!res.ok) throw new Error(`Erro HTTP: ${res.status}`);
    return res.json() as Promise<NextEvent[]>;
}

// Get de todas as campanhas da home
export async function getHomeCampaings(
    options?: RequestInit
): Promise<HomeCampaing[]> {
    const res = await fetch(`${API_URL}/campaings/home`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });

    if (!res.ok) throw new Error(`Erro HTTP: ${res.status}`);
    return res.json() as Promise<HomeCampaing[]>;
}

// Get de todos os clubes
export async function getClubs(options?: RequestInit): Promise<ClubItem[]> {
    const res = await fetch(`${API_URL}/clubs`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });

    if (!res.ok) throw new Error(`Erro HTTP: ${res.status}`);
    return res.json() as Promise<ClubItem[]>;
}

// Get de um clube específico
export async function getClub(
    uuid: string,
    options?: RequestInit
): Promise<ClubDetail> {
    const res = await fetch(`${API_URL}/club/${uuid}`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });

    if (!res.ok) throw new Error(`Erro HTTP: ${res.status}`);
    return res.json() as Promise<ClubDetail>;
}

// Get das últimas notícias
export async function getLastNews(options?: RequestInit): Promise<NewsItem[]> {
    const res = await fetch(`${API_URL}/last-news`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });

    if (!res.ok) throw new Error(`Erro HTTP: ${res.status}`);
    return res.json() as Promise<NewsItem[]>;
}

// Interfaces para formulário de indicação de paciente
export interface PatientIndicationData {
    childName: string;
    healthInsurance: "1" | "2";
    birthDate: string;
    childHistory: string;
    contact: boolean;
    diagnosis: string;
    email: string;
    familyIncome: 1 | 2 | 3 | 4 | 5;
    godFatherName: string;
    hasGodFather: "1" | "2";
    hasMedicalCertificate: 1 | 2;
    hasMedicalSupport: 1 | 2;
    localMedicalSupport?: string;
    medicalCertificate: File | null;
    mobilePhone: string;
    motherName: string;
    pacientStatus: 1;
    taxNumber: string;
    terms: boolean;
}

// Interface para formulário de contato
export interface ContactFormData {
    email: string;
    message: string;
    name: string;
    phone: string;
    subject: string;
}

// Post de indicação de paciente
export async function postPatientIndication(
    data: PatientIndicationData
): Promise<Response> {
    const formData = new FormData();

    formData.append("childName", data.childName);
    formData.append("healthInsurance", data.healthInsurance);
    formData.append("birthDate", data.birthDate);
    formData.append("childHistory", data.childHistory);
    formData.append("contact", data.contact.toString());
    formData.append("diagnosis", data.diagnosis);
    formData.append("email", data.email);
    formData.append("familyIncome", data.familyIncome.toString());
    formData.append("godFatherName", data.godFatherName);
    formData.append("hasGodFather", data.hasGodFather);
    formData.append(
        "hasMedicalCertificate",
        data.hasMedicalCertificate.toString()
    );
    formData.append("hasMedicalSupport", data.hasMedicalSupport.toString());
    if (data.localMedicalSupport) {
        formData.append("localMedicalSupport", data.localMedicalSupport);
    }
    if (data.medicalCertificate) {
        formData.append("medicalCertificate", data.medicalCertificate);
    }
    formData.append("mobilePhone", data.mobilePhone);
    formData.append("motherName", data.motherName);
    formData.append("pacientStatus", data.pacientStatus.toString());
    formData.append("taxNumber", data.taxNumber);
    formData.append("terms", data.terms.toString());

    const res = await fetch(`${API_URL}/patient`, {
        method: "POST",
        body: formData,
    });

    if (!res.ok) {
        throw new Error(`Erro HTTP: ${res.status}`);
    }

    return res;
}

// Post de formulário de contato
export async function postContactForm(
    data: ContactFormData
): Promise<Response> {
    const formData = new FormData();

    formData.append("email", data.email);
    formData.append("message", data.message);
    formData.append("name", data.name);
    formData.append("phone", data.phone);
    formData.append("subject", data.subject);

    const res = await fetch(
        "https://metropolitanhost.com/scripts/sendmail.php",
        {
            method: "POST",
            body: formData,
        }
    );

    if (!res.ok) {
        throw new Error(`Erro HTTP: ${res.status}`);
    }

    return res;
}
