import Header from "../src/components/Header";
import Footer from "../src/components/Footer";
import IndiquePacientePage from "../src/pages/indique-paciente";

export default function IndiquePaciente() {
    return (
        <>
            <Header />
            <main>
                <IndiquePacientePage />
            </main>
            <Footer />
        </>
    );
}
