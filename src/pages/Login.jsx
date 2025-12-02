import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Mail, Lock, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const from = location.state?.from?.pathname || createPageUrl("Home");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await login(formData.email, formData.password);

            toast({
                title: "Sucesso",
                description: "Login realizado com sucesso!",
            });

            navigate(from, { replace: true });
        } catch (error) {
            toast({
                title: "Erro",
                description: error.message || "Email ou senha inválidos.",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen px-4 py-12 flex items-center justify-center">
            <div className="max-w-md w-full">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-2xl flex items-center justify-center">
                            <span className="text-white font-bold text-xl">OW</span>
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-[#EAEAEA] mb-2">Bem-vindo de volta</h1>
                    <p className="text-[#A1A1A1]">Entre na sua conta para continuar</p>
                </div>

                {/* Login Form */}
                <Card className="bg-[#141414] border-[#262626]">
                    <CardHeader>
                        <CardTitle className="text-2xl text-[#EAEAEA]">Login</CardTitle>
                        <CardDescription className="text-[#A1A1A1]">
                            Digite suas credenciais para acessar sua conta
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <Label htmlFor="email" className="text-[#EAEAEA]">
                                    Email
                                </Label>
                                <div className="relative mt-2">
                                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#A1A1A1]" />
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="seu@email.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="pl-11 bg-[#1A1A1A] border-[#262626] text-[#EAEAEA] placeholder:text-[#A1A1A1] focus:border-[#4F46E5]"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="password" className="text-[#EAEAEA]">
                                    Senha
                                </Label>
                                <div className="relative mt-2">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#A1A1A1]" />
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className="pl-11 bg-[#1A1A1A] border-[#262626] text-[#EAEAEA] placeholder:text-[#A1A1A1] focus:border-[#4F46E5]"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between text-sm">
                                <label className="flex items-center gap-2 text-[#A1A1A1] cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="rounded border-[#262626] bg-[#1A1A1A] text-[#4F46E5] focus:ring-[#4F46E5]"
                                    />
                                    <span>Lembrar-me</span>
                                </label>
                                <a href="#" className="text-[#4F46E5] hover:underline">
                                    Esqueceu a senha?
                                </a>
                            </div>

                            <Button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-[#4F46E5] hover:bg-[#4338CA] gap-2 h-11"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Entrando...
                                    </>
                                ) : (
                                    <>
                                        Entrar
                                        <ArrowRight className="w-4 h-4" />
                                    </>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Register link */}
                <p className="text-center mt-6 text-[#A1A1A1]">
                    Não tem uma conta?{" "}
                    <Link to={createPageUrl("Cadastro")} className="text-[#4F46E5] hover:underline font-medium">
                        Cadastre-se
                    </Link>
                </p>
            </div>
        </div>
    );
}
