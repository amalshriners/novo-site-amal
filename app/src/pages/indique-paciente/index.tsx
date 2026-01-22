import Forms from "../../components/Form";
import { PageTitle } from "./styled";

export default function IndiquePacientePage() {
    return (
        <>
            <PageTitle>Indique uma Criança</PageTitle>
            <Forms type="indication" />
        </>
    );
}
