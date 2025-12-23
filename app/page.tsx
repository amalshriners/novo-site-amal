import Header from "./src/components/Header";
import Footer from "./src/components/Footer";
import Homepage from "./src/pages/home";

export default function Home() {
    return (
        <>
            <Header />
            <main>
                <Homepage />
            </main>
            <Footer />
        </>
    );
}
