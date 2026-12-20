import { useNavigate } from "react-router-dom";
import { Button } from "@material-tailwind/react";

export default function LoginButton() {
    const navigate = useNavigate();

    const loginWithGoogle = () => {
        navigate('/auth');
    }

    return (
        <section>
            <Button
                className="w-20 h-10 md:w-44 md:h-full font-sans font-semibold btn-glow"
                onClick={() => loginWithGoogle()}
            >
                Entrar
            </Button>
        </section>
    )
}
