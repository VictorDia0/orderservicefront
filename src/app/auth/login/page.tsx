"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Eye,
    EyeOff,
    Mail,
    Lock,
    ArrowRight,
    Shield,
    ArrowLeft,
    Smartphone,
    Zap,
    Users,
    CheckCircle,
    AlertCircle,
} from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const [isForgotPassword, setIsForgotPassword] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        setError(null);
    };

    const validateForm = () => {
        if (!formData.email.trim()) {
            setError("Por favor, informe seu e-mail.");
            return false;
        }
        if (!formData.password.trim()) {
            setError("Por favor, informe sua senha.");
            return false;
        }
        if (!/\S+@\S+\.\S+/.test(formData.email)) {
            setError("Por favor, informe um e-mail válido.");
            return false;
        }
        return true;
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setLoading(true);
        setError(null);

        try {
    
            await new Promise(resolve => setTimeout(resolve, 1500));
            const mockError = false;
            if (mockError) {
                throw new Error("Credenciais inválidas");
            }

            alert("Login realizado com sucesso!");
        } catch {
            setError("E-mail ou senha incorretos. Por favor, tente novamente.");
        } finally {
            setLoading(false);
        }
    };

    const handleForgotPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const emailInput = (e.target as HTMLFormElement).querySelector<HTMLInputElement>('input[name="email"]');
        const email = emailInput?.value || "";

        if (!email || !/\S+@\S+\.\S+/.test(email)) {
            setError("Por favor, informe um e-mail válido.");
            setLoading(false);
            return;
        }

        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            alert(`Instruções de recuperação enviadas para: ${email}`);
            setIsForgotPassword(false);
        } catch {
            setError("Erro ao enviar instruções. Tente novamente.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-br from-sky-50 via-white to-blue-50">
            <header className="bg-white/90 backdrop-blur-sm border-b border-gray-100">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center space-x-3 group">
                        <span className="text-2xl font-bold bg-linear-to-r from-sky-600 to-blue-800 bg-clip-text text-transparent">
                            MapOS
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-4">
                        <span className="text-sm text-black">
                            Novo por aqui?
                        </span>
                        <Button
                            variant="outline"
                            className="border-sky-500 text-sky-600 hover:text-white  hover:bg-linear-to-r from-sky-600 to-blue-800 transition-colors"
                            asChild
                        >
                            <Link href="/auth/register">
                                Criar Conta
                            </Link>
                        </Button>
                    </div>
                </div>
            </header>

            <main className="container mx-auto max-w-7xl px-4 py-8 md:py-16">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="hidden lg:block">
                        <div className="max-w-lg mx-auto">
                            <div className="mb-12">
                                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                                    <span className="block text-gray-900">Gestão de Serviços</span>
                                    <span className="block bg-linear-to-r from-sky-600 to-blue-700 bg-clip-text text-transparent">
                                        Simplificada
                                    </span>
                                </h1>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Acesse sua conta e gerencie ordens de serviço, acompanhe projetos e otimize sua produtividade com nossa plataforma completa.
                                </p>
                            </div>

                            <div className="space-y-6">
                                {[
                                    {
                                        icon: <Zap className="h-6 w-6" />,
                                        title: "Acesso Imediato",
                                        description: "Dashboard completo disponível após login"
                                    },
                                    {
                                        icon: <Shield className="h-6 w-6" />,
                                        title: "Segurança Garantida",
                                        description: "Autenticação segura com criptografia SSL"
                                    },
                                    {
                                        icon: <Users className="h-6 w-6" />,
                                        title: "Gestão Colaborativa",
                                        description: "Trabalhe em equipe de forma integrada"
                                    },
                                    {
                                        icon: <Smartphone className="h-6 w-6" />,
                                        title: "Multiplataforma",
                                        description: "Acesse de qualquer dispositivo"
                                    }
                                ].map((benefit, index) => (
                                    <div key={index} className="flex items-center space-x-4 p-4 rounded-xl bg-white/50 border border-gray-100 hover:border-sky-200 hover:shadow-sm transition-all duration-300">
                                        <div className="shrink-0 p-3 rounded-lg bg-linear-to-br from-sky-100 to-blue-100 text-sky-600">
                                            {benefit.icon}
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900">{benefit.title}</h3>
                                            <p className="text-sm text-gray-600">{benefit.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-center">
                        <Card className="w-full max-w-md border-0 shadow-2xl bg-linear-to-r from-sky-600 to-blue-800">
                            <CardHeader className="space-y-1 pb-6">
                                <div className="flex items-center space-x-3 mb-4">
                                    <div className="p-3 rounded-xl bg-transparent">
                                        <Shield className="h-8 w-8 text-white" />
                                    </div>
                                    <div>
                                        <CardTitle className="text-2xl font-bold text-white">
                                            {isForgotPassword ? "Recuperar Acesso" : "Entre na sua conta"}
                                        </CardTitle>
                                        <CardDescription className="text-white">
                                            {isForgotPassword
                                                ? "Digite seu e-mail para redefinir a senha"
                                                : "Use suas credenciais para acessar o sistema"
                                            }
                                        </CardDescription>
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent>
                                {error && (
                                    <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200">
                                        <div className="flex items-start space-x-3">
                                            <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                                            <p className="text-sm text-red-700">{error}</p>
                                        </div>
                                    </div>
                                )}

                                {!isForgotPassword ? (
                                    <form onSubmit={handleLogin} className="space-y-6">
                                        <div className="space-y-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="email" className="text-sm font-medium text-white">
                                                    E-mail
                                                </Label>
                                                <div className="relative">
                                                    <Mail className="absolute left-3 top-3 h-5 w-5 text-sky-700" />
                                                    <Input
                                                        id="email"
                                                        name="email"
                                                        type="email"
                                                        placeholder="seu@email.com"
                                                        className="pl-10 h-12 bg-white"
                                                        value={formData.email}
                                                        onChange={handleInputChange}
                                                        disabled={loading}
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <div className="flex items-center justify-between">
                                                    <Label htmlFor="password" className="text-sm font-medium text-white">
                                                        Senha
                                                    </Label>
                                                    <Button
                                                        type="button"
                                                        variant="link"
                                                        className="text-xs text-white hover:text-slate-300 p-0 h-auto font-medium"
                                                        onClick={() => setIsForgotPassword(true)}
                                                        disabled={loading}
                                                    >
                                                        Esqueceu a senha?
                                                    </Button>
                                                </div>
                                                <div className="relative">
                                                    <Lock className="absolute left-3 top-3 h-5 w-5 text-sky-700" />
                                                    <Input
                                                        id="password"
                                                        name="password"
                                                        type={showPassword ? "text" : "password"}
                                                        placeholder="Digite sua senha"
                                                        className="pl-10 pr-10 h-12 bg-white"
                                                        value={formData.password}
                                                        onChange={handleInputChange}
                                                        disabled={loading}
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => setShowPassword(!showPassword)}
                                                        className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 disabled:opacity-50"
                                                        disabled={loading}
                                                    >
                                                        {showPassword ? (
                                                            <EyeOff className="h-5 w-5" />
                                                        ) : (
                                                            <Eye className="h-5 w-5" />
                                                        )}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-2">
                                                <Checkbox
                                                    id="remember"
                                                    checked={rememberMe}
                                                    onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                                                    disabled={loading}
                                                    className="border-gray-300 data-[state=checked]:bg-white data-[state=checked]:text-sky-600 data-[state=checked]:border-sky-600"
                                                />
                                                <Label htmlFor="remember" className="text-sm text-white select-none">
                                                    Manter conectado
                                                </Label>
                                            </div>
                                        </div>

                                        <Button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full h-12 bg-linear-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {loading ? (
                                                <>
                                                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                                                    Autenticando...
                                                </>
                                            ) : (
                                                <>
                                                    Acessar Sistema
                                                    <ArrowRight className="ml-2 h-4 w-4" />
                                                </>
                                            )}
                                        </Button>
                                    </form>
                                ) : (

                                    <form onSubmit={handleForgotPassword} className="space-y-6">
                                        <div className="space-y-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="recovery-email" className="text-sm font-medium text-white">
                                                    E-mail cadastrado
                                                </Label>
                                                <div className="relative">
                                                    <Mail className="absolute left-3 top-3 h-5 w-5 text-sky-700" />
                                                    <Input
                                                        id="recovery-email"
                                                        name="email"
                                                        type="email"
                                                        placeholder="seu@email.com"
                                                        className="pl-10 h-12 bg-white"
                                                        disabled={loading}
                                                    />
                                                </div>
                                                <p className="text-xs text-white mt-2">
                                                    Enviaremos um link para redefinir sua senha. O link expira em 24 horas.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex space-x-3">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={() => setIsForgotPassword(false)}
                                                className="flex-1 h-12 border-gray-300 hover:border-gray-400"
                                                disabled={loading}
                                            >
                                                <ArrowLeft className="mr-2 h-4 w-4" />
                                                Voltar
                                            </Button>
                                            <Button
                                                type="submit"
                                                disabled={loading}
                                                className="flex-1 h-12 bg-linear-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 text-white font-semibold"
                                            >
                                                {loading ? (
                                                    <>
                                                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                                                        Enviando...
                                                    </>
                                                ) : (
                                                    "Enviar Instruções"
                                                )}
                                            </Button>
                                        </div>

                                        <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                                            <div className="flex items-start space-x-3">
                                                <AlertCircle className="h-5 w-5 text-blue-500 mt-0.5 shrink-0" />
                                                <p className="text-sm text-blue-700">
                                                    Verifique sua caixa de spam caso não receba o e-mail em alguns minutos.
                                                </p>
                                            </div>
                                        </div>
                                    </form>
                                )}

                                <div className="mt-4 pt-6">
                                    <div className="text-center">
                                        <p className="text-sm text-white mb-3">
                                            Ainda não tem uma conta?
                                        </p>
                                        <Button
                                            variant="outline"
                                            className="w-full h-11 border-sky-500 text-sky-600 hover:bg-sky-50 hover:text-sky-700 hover:border-sky-600 transition-colors"
                                            asChild
                                        >
                                            <Link href="/auth/register">
                                                <CheckCircle className="mr-2 h-4 w-4" />
                                                Criar Conta Gratuita
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>

            <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-100 mt-8">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <div className="text-sm text-gray-600">
                            © {new Date().getFullYear()} MapOS. Todos os direitos reservados.
                        </div>
                        <div className="flex items-center space-x-6">
                            <Link href="/terms" className="text-xs text-gray-500 hover:text-sky-600 hover:underline transition-colors">
                                Termos
                            </Link>
                            <Link href="/privacy" className="text-xs text-gray-500 hover:text-sky-600 hover:underline transition-colors">
                                Privacidade
                            </Link>
                            <Link href="/security" className="text-xs text-gray-500 hover:text-sky-600 hover:underline transition-colors">
                                Segurança
                            </Link>
                            <Link href="/support" className="text-xs text-gray-500 hover:text-sky-600 hover:underline transition-colors">
                                Suporte
                            </Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}