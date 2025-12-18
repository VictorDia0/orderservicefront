"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
    Card,
    CardContent,
} from "@/components/ui/card";
import {
    Eye,
    EyeOff,
    User,
    Mail,
    Phone,
    Lock,
    CheckCircle,
    ArrowLeft,
    BadgeCheck,
} from "lucide-react";
import Link from "next/link";
import Footer from "@/components/footer";

export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        surname: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        plan: "free",
        terms: false,
    });

    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSelectChange = (name: string, value: string) => {
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleNextStep = () => {
        if (step === 1) {
            if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
                alert("Por favor, preencha todos os campos obrigatórios.");
                return;
            }
            if (formData.password !== formData.confirmPassword) {
                alert("As senhas não coincidem.");
                return;
            }
        }
        if (step === 2) {
            if (!formData.terms) {
                alert("Você deve aceitar os termos e condições.");
                return;
            }
        }
        setStep(step + 1);
    };

    const handlePrevStep = () => {
        setStep(step - 1);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            alert("Cadastro realizado com sucesso!");
        } catch {
            alert("Erro ao realizar cadastro.");
        } finally {
            setLoading(false);
        }
    };

    const plans = [
        {
            value: "free",
            label: "Plano Free",
            description: "Ideal para testar a plataforma",
            price: "R$ 0/mês",
            features: ["1 usuário", "10 ordens/mês", "Suporte básico"],
            recommended: false,
        },
        {
            value: "basic",
            label: "Plano Basic",
            description: "Para profissionais autônomos",
            price: "R$ 9,99/mês",
            features: ["3 usuários", "100 ordens/mês", "Suporte por email"],
            recommended: false,
        },
        {
            value: "medium",
            label: "Plano Medium",
            description: "Para pequenas empresas",
            price: "R$ 29,99/mês",
            features: ["10 usuários", "1000 ordens/mês", "Suporte prioritário"],
            recommended: true,
        },
        {
            value: "pro",
            label: "Plano Pro",
            description: "Para grandes empresas",
            price: "R$ 59,99/mês",
            features: ["Usuários ilimitados", "Ordens ilimitadas", "Suporte 24/7"],
            recommended: false,
        },
    ];

    return (
        <div className="min-h-screen bg-linear-to-b from-sky-50 via-white to-gray-50">
            <header className="bg-white border-b">
                <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <Link href="/" className="flex items-center space-x-3">
                            <span className="text-2xl font-bold bg-linear-to-r from-sky-600 to-blue-800 bg-clip-text text-transparent">
                                MapOS
                            </span>
                        </Link>
                    </div>
                    <div className="hidden md:flex items-center space-x-4">
                        <span className="text-sm text-gray-600">
                            Já tem uma conta?
                        </span>
                        <Button
                            variant="outline"
                            className="border-sky-600 text-sky-600 hover:bg-sky-50"
                            asChild
                        >
                            <Link href="/auth/login">
                                Fazer Login
                            </Link>
                        </Button>
                    </div>
                </div>
            </header>

            <main className="container mx-auto max-w-6xl px-4 py-12">
                <div className="grid lg:grid-cols-1 gap-12 items-start">
                    <div>
                        <div className="mb-8">
                            <div className="flex items-center mb-4">
                                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-sky-100 text-sky-600 mr-3">
                                    <BadgeCheck className="h-6 w-6" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900">
                                        Crie sua conta
                                    </h1>
                                    <p className="text-gray-600 mt-2">
                                        Comece gratuitamente e gerencie suas ordens de serviço com eficiência
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center justify-between mb-8 max-w-md">
                                {[1, 2, 3].map((stepNumber) => (
                                    <div key={stepNumber} className="flex items-center">
                                        <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${step === stepNumber
                                                ? "bg-sky-600 border-sky-600 text-white"
                                                : step > stepNumber
                                                    ? "bg-sky-500 border-sky-500 text-white"
                                                    : "border-gray-300 text-gray-400"
                                            }`}>
                                            {step > stepNumber ? (
                                                <CheckCircle className="h-5 w-5" />
                                            ) : (
                                                <span className="font-semibold">{stepNumber}</span>
                                            )}
                                        </div>
                                        {stepNumber < 3 && (
                                            <div className={`w-52 h-1 ${step > stepNumber ? "bg-sky-500" : "bg-gray-200"
                                                }`} />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {step === 1 && (
                                <div className="space-y-6 animate-in fade-in duration-300">
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="name" className="text-gray-700">
                                                Nome *
                                            </Label>
                                            <div className="relative">
                                                <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                                <Input
                                                    id="name"
                                                    name="name"
                                                    placeholder="Seu nome"
                                                    className="pl-10"
                                                    value={formData.name}
                                                    onChange={handleInputChange}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="surname" className="text-gray-700">
                                                Sobrenome
                                            </Label>
                                            <div className="relative">
                                                <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                                <Input
                                                    id="surname"
                                                    name="surname"
                                                    placeholder="Seu sobrenome"
                                                    className="pl-10"
                                                    value={formData.surname}
                                                    onChange={handleInputChange}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="email" className="text-gray-700">
                                            E-mail *
                                        </Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                            <Input
                                                id="email"
                                                name="email"
                                                type="email"
                                                placeholder="seu@email.com"
                                                className="pl-10"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="phone" className="text-gray-700">
                                            Telefone
                                        </Label>
                                        <div className="relative">
                                            <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                            <Input
                                                id="phone"
                                                name="phone"
                                                placeholder="(11) 99999-9999"
                                                className="pl-10"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="password" className="text-gray-700">
                                                Senha *
                                            </Label>
                                            <div className="relative">
                                                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                                <Input
                                                    id="password"
                                                    name="password"
                                                    type={showPassword ? "text" : "password"}
                                                    placeholder="Crie uma senha"
                                                    className="pl-10 pr-10"
                                                    value={formData.password}
                                                    onChange={handleInputChange}
                                                    required
                                                    minLength={6}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                                                >
                                                    {showPassword ? (
                                                        <EyeOff className="h-5 w-5" />
                                                    ) : (
                                                        <Eye className="h-5 w-5" />
                                                    )}
                                                </button>
                                            </div>
                                            <p className="text-xs text-gray-500">
                                                Mínimo 6 caracteres
                                            </p>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="confirmPassword" className="text-gray-700">
                                                Confirmar Senha *
                                            </Label>
                                            <div className="relative">
                                                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                                <Input
                                                    id="confirmPassword"
                                                    name="confirmPassword"
                                                    type={showConfirmPassword ? "text" : "password"}
                                                    placeholder="Confirme sua senha"
                                                    className="pl-10 pr-10"
                                                    value={formData.confirmPassword}
                                                    onChange={handleInputChange}
                                                    required
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                                                >
                                                    {showConfirmPassword ? (
                                                        <EyeOff className="h-5 w-5" />
                                                    ) : (
                                                        <Eye className="h-5 w-5" />
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Passo 2: Escolha do Plano */}
                            {step === 2 && (
                                <div className="animate-in fade-in duration-300">
                                    <div className="mb-6">
                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                            Escolha seu plano
                                        </h3>
                                        <p className="text-gray-600">
                                            Selecione o plano que melhor se adapta às suas necessidades
                                        </p>
                                    </div>

                                    <div className="space-y-4">
                                        {plans.map((plan) => (
                                            <div
                                                key={plan.value}
                                                className={`relative border-2 rounded-xl p-4 cursor-pointer transition-all hover:shadow-md ${formData.plan === plan.value
                                                        ? "border-sky-500 bg-sky-50"
                                                        : "border-gray-200 hover:border-gray-300"
                                                    }`}
                                                onClick={() => handleSelectChange("plan", plan.value)}
                                            >
                                                {plan.recommended && (
                                                    <div className="absolute -top-2 left-4">
                                                        <span className="px-3 py-1 bg-linear-to-r from-sky-600 to-blue-600 text-white text-xs font-bold rounded-full">
                                                            RECOMENDADO
                                                        </span>
                                                    </div>
                                                )}

                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <div className="flex items-center mb-2">
                                                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center mr-3 ${formData.plan === plan.value
                                                                    ? "border-sky-500 bg-sky-500"
                                                                    : "border-gray-300"
                                                                }`}>
                                                                {formData.plan === plan.value && (
                                                                    <div className="w-2 h-2 rounded-full bg-white" />
                                                                )}
                                                            </div>
                                                            <h4 className="font-semibold text-gray-900">
                                                                {plan.label}
                                                            </h4>
                                                        </div>
                                                        <p className="text-sm text-gray-600 mb-3 ml-7">
                                                            {plan.description}
                                                        </p>
                                                        <div className="ml-7">
                                                            <div className="text-lg font-bold text-gray-900 mb-2">
                                                                {plan.price}
                                                            </div>
                                                            <ul className="space-y-1">
                                                                {plan.features.map((feature, idx) => (
                                                                    <li key={idx} className="flex items-center text-sm text-gray-600">
                                                                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                                                                        {feature}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Termos e Condições */}
                                    <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                                        <div className="flex items-start space-x-3">
                                            <Checkbox
                                                id="terms"
                                                checked={formData.terms}
                                                onCheckedChange={(checked) =>
                                                    setFormData((prev) => ({
                                                        ...prev,
                                                        terms: checked as boolean,
                                                    }))
                                                }
                                                className="mt-1 border border-slate-500"
                                            />
                                            <div>
                                                <Label htmlFor="terms" className="text-gray-700 font-medium">
                                                    Concordo com os Termos e Condições e Política de Privacidade
                                                </Label>
                                                <p className="text-sm text-gray-600 mt-1">
                                                    Ao criar sua conta, você concorda com nossos Termos de Uso e Política de Privacidade.
                                                </p>
                                                <div className="flex space-x-4 mt-3">
                                                    <Link
                                                        href="/terms"
                                                        className="text-sm text-sky-600 hover:text-sky-700 hover:underline"
                                                    >
                                                        Ler Termos
                                                    </Link>
                                                    <Link
                                                        href="/privacy"
                                                        className="text-sm text-sky-600 hover:text-sky-700 hover:underline"
                                                    >
                                                        Política de Privacidade
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Passo 3: Resumo */}
                            {step === 3 && (
                                <div className="animate-in fade-in duration-300">
                                    <div className="mb-6">
                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                            Confirme seus dados
                                        </h3>
                                        <p className="text-gray-600">
                                            Revise as informações antes de criar sua conta
                                        </p>
                                    </div>

                                    <Card className="border-gray-200">
                                        <CardContent className="pt-6">
                                            <div className="space-y-6">
                                                <div className="grid md:grid-cols-2 gap-6">
                                                    <div>
                                                        <h4 className="text-sm font-semibold text-gray-500 mb-2">
                                                            Informações Pessoais
                                                        </h4>
                                                        <div className="space-y-3">
                                                            <div>
                                                                <p className="text-sm text-gray-500">Nome</p>
                                                                <p className="font-medium">{formData.name} {formData.surname}</p>
                                                            </div>
                                                            <div>
                                                                <p className="text-sm text-gray-500">E-mail</p>
                                                                <p className="font-medium">{formData.email}</p>
                                                            </div>
                                                            {formData.phone && (
                                                                <div>
                                                                    <p className="text-sm text-gray-500">Telefone</p>
                                                                    <p className="font-medium">{formData.phone}</p>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <div className="bg-sky-50 rounded-lg p-4">
                                                            <div className="flex items-center justify-between mb-2">
                                                                <span className="font-semibold text-sky-700">
                                                                    {plans.find(p => p.value === formData.plan)?.label}
                                                                </span>
                                                                <span className="font-bold text-gray-900">
                                                                    {plans.find(p => p.value === formData.plan)?.price}
                                                                </span>
                                                            </div>
                                                            <p className="text-sm text-gray-600 mb-3">
                                                                {plans.find(p => p.value === formData.plan)?.description}
                                                            </p>
                                                            <ul className="space-y-1">
                                                                {plans.find(p => p.value === formData.plan)?.features.map((feature, idx) => (
                                                                    <li key={idx} className="flex items-center text-sm text-gray-600">
                                                                        <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                                                                        {feature}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>

                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            )}

                            <div className="pt-8 border-t">
                                <div className="flex justify-between">
                                    {step > 1 ? (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={handlePrevStep}
                                            className="flex items-center"
                                        >
                                            <ArrowLeft className="mr-2 h-4 w-4" />
                                            Voltar
                                        </Button>
                                    ) : (
                                        <div />
                                    )}

                                    {step < 3 ? (
                                        <Button
                                            type="button"
                                            onClick={handleNextStep}
                                            className="bg-linear-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 text-white"
                                        >
                                            Continuar
                                            <ArrowLeft className="ml-2 h-4 w-4 rotate-180" />
                                        </Button>
                                    ) : (
                                        <Button
                                            type="submit"
                                            disabled={loading}
                                            className="bg-linear-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8"
                                        >
                                            {loading ? (
                                                <>
                                                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                                                    Criando conta...
                                                </>
                                            ) : (
                                                "Criar Minha Conta"
                                            )}
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}