import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
    Card,
    Button,
    CardBody,
    CardHeader,
    Typography,
} from "@material-tailwind/react";

import { useAuth } from "features/auth/useAuth";
import { keepSession, loginWithGoogle } from "features/auth/authService";

export default function Auth() {
    const navigate = useNavigate();
    const isSignup = useLocation().state?.mode === "signup";
    const { user, loading } = useAuth();

    // Logado: vai para o painel. Deslogado: garante sessão persistente.
    useEffect(() => {
        if (loading) return;
        if (user) navigate("/dashboard/painel");
        else keepSession();
    }, [user, loading, navigate]);

    const loginGoogle = async () => {
        try {
            await loginWithGoogle();
        } catch (error) {
            console.error("Erro ao logar:", error);
        }
    };

    return (
        <section className="px-4 sm:px-8">
            <div className="container mx-auto min-h-screen py-4 grid place-items-center">
                <Card
                    shadow={false}
                    className="md:px-24 md:py-14 py-8 card-glow"
                >
                    <CardHeader shadow={false} floated={false} className="text-center bg-transparent">
                        <Typography
                            variant="h1"
                            className="mb-4 !text-3xl lg:text-4xl !text-ink"
                        >
                            {isSignup ? "Criar sua conta" : "Acessar a conta"}
                        </Typography>

                        <Typography className="!text-ink-muted text-[18px] font-normal md:max-w-sm">
                            Aplicativo de controle financeiro em desenvolvimento, salve suas despesas e investimentos.
                        </Typography>
                    </CardHeader>

                    <CardBody>
                        <form className="flex flex-col gap-4 md:mt-12">
                            <Button
                                variant="outlined"
                                size="lg"
                                className="flex h-12 btn-glass hover:opacity-100 focus:ring-0 items-center justify-center gap-2"
                                fullWidth
                                onClick={loginGoogle}
                            >
                                <img
                                    src="https://www.material-tailwind.com/logos/logo-google.png"
                                    alt="Logo do Google"
                                    className="h-6 w-6"
                                />
                                {isSignup ? "Cadastrar com Google" : "Entrar com Google"}
                            </Button>
                        </form>
                    </CardBody>
                </Card>
            </div>
        </section>
    );
}
