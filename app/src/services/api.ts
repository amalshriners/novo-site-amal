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
