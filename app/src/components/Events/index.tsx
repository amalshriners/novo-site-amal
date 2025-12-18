import { getEvents } from "../../services/api";
import { EventsContainer } from "./styled";

export default async function Events() {
    let events = [] as Awaited<ReturnType<typeof getEvents>>;

    try {
        events = await getEvents();
    } catch (error) {
        console.error("Failed to load events", error);
    }

    const activeEvents = events.filter((event) => event.active);

    function formatEventDate(dateString: string) {
        const date = new Date(dateString);
        const day = date.getDate();
        const month = date.toLocaleDateString("pt-BR", { month: "short" });
        const year = date.getFullYear();
        const dayName = date.toLocaleDateString("pt-BR", { weekday: "long" });
        const time = date.toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
        });

        return {
            day,
            month: month.charAt(0).toUpperCase() + month.slice(1),
            year,
            dayName: dayName.charAt(0).toUpperCase() + dayName.slice(1),
            time,
        };
    }

    return (
        <EventsContainer>
            <section className="events-section">
                <h2 className="events-title">Próximos eventos</h2>
                {activeEvents.length === 0 ? (
                    <div className="events-empty">
                        <h2>Sem novos eventos no momento</h2>
                        <p>Volte em breve para ver novos eventos</p>
                    </div>
                ) : (
                    <div className="events-grid">
                        {activeEvents.map((event) => {
                            const dateInfo = formatEventDate(event.eventDate);

                            return (
                                <article
                                    key={event.uuid}
                                    className="event-card"
                                >
                                    <div className="event-content">
                                        <div className="event-top">
                                            <div className="event-date-container">
                                                <div className="event-date">
                                                    <span className="event-day">
                                                        {dateInfo.day}
                                                    </span>
                                                    <span className="event-month-year">
                                                        {dateInfo.month}{" "}
                                                        {dateInfo.year}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="event-info-section">
                                                <h3 className="event-title">
                                                    {event.title}
                                                </h3>

                                                <div className="event-info">
                                                    <p className="event-time">
                                                        <svg
                                                            width="16"
                                                            height="16"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <circle
                                                                cx="12"
                                                                cy="12"
                                                                r="10"
                                                                stroke="currentColor"
                                                                strokeWidth="2"
                                                            />
                                                            <polyline
                                                                points="12,6 12,12 16,14"
                                                                stroke="currentColor"
                                                                strokeWidth="2"
                                                            />
                                                        </svg>
                                                        <span>
                                                            {dateInfo.dayName}{" "}
                                                            {dateInfo.time}
                                                        </span>
                                                    </p>
                                                    <p className="event-location">
                                                        <svg
                                                            width="16"
                                                            height="16"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <path
                                                                d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                                                                stroke="currentColor"
                                                                strokeWidth="2"
                                                            />
                                                            <circle
                                                                cx="12"
                                                                cy="10"
                                                                r="3"
                                                                stroke="currentColor"
                                                                strokeWidth="2"
                                                            />
                                                        </svg>
                                                        <span>
                                                            {event.location}
                                                        </span>
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <button className="event-button">
                                            Inscreva-se
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>
        </EventsContainer>
    );
}
