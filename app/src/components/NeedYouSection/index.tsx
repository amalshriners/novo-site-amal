import RedirectButton from "../RedirectButton";
import { Container } from "./styled";

interface NeedYouSectionProps {
    id?: string;
}

export default function NeedYouSection({ id }: NeedYouSectionProps) {
    return (
        <Container id={id}> 
            <div className="need-you-card">
                <div className="need-you-overlay" />
                <div className="need-you-content">
                    <div className="need-you-text">
                        <p className="need-you-kicker">Precisamos de Você!</p>
                        <p className="need-you-title">
                            Dê o próximo passo na sua jornada maçônica e
                            junte-se aos Shriners hoje mesmo
                        </p>
                    </div>
                    <RedirectButton
                        name="Seja um Shriner"
                        url="https://www.seramal.com.br"
                        className="need-you-button"
                    />
                </div>
            </div>
        </Container>
    );
}
