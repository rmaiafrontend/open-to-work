import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Mail, Lock, User, GraduationCap, Building, ShoppingBag, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";

export default function Cadastro() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { register } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedType, setSelectedType] = useState("aluno");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    course: "",
    university: "",
    companyName: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Erro",
        description: "As senhas não coincidem.",
        variant: "destructive",
      });
      return;
    }

    if (formData.password.length < 6) {
      toast({
        title: "Erro",
        description: "A senha deve ter pelo menos 6 caracteres.",
        variant: "destructive",
      });
      return;
    }

    const userData = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      userType: selectedType,
    };

    if (selectedType === "aluno") {
      userData.course = formData.course;
      userData.university = formData.university;
    } else if (selectedType === "comerciante") {
      userData.companyName = formData.companyName;
    }

    setIsLoading(true);
    try {
      await register(userData);
      toast({
        title: "Sucesso",
        description: "Conta criada com sucesso!",
      });
      navigate(createPageUrl("Home"));
    } catch (error) {
      toast({
        title: "Erro",
        description: error.message || "Não foi possível criar a conta.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const accountTypes = [
    {
      id: "aluno",
      title: "Sou Aluno",
      description: "Encontre projetos e construa seu portfólio",
      icon: GraduationCap,
    },
    {
      id: "faculdade",
      title: "Sou Faculdade",
      description: "Conecte seus alunos com oportunidades",
      icon: Building,
    },
    {
      id: "comerciante",
      title: "Sou Empresa",
      description: "Encontre talentos para seus projetos",
      icon: ShoppingBag,
    },
  ];

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">OW</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-[#EAEAEA] mb-2">Comece sua jornada</h1>
          <p className="text-[#A1A1A1]">Escolha o tipo de conta e cadastre-se</p>
        </div>

        {/* Account Type Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {accountTypes.map((type) => {
            const Icon = type.icon;
            const isSelected = selectedType === type.id;

            return (
              <Card
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`cursor-pointer transition-all ${isSelected
                  ? "bg-[#4F46E5]/20 border-[#4F46E5] ring-2 ring-[#4F46E5]"
                  : "bg-[#141414] border-[#262626] hover:border-[#4F46E5]/50"
                  }`}
              >
                <CardContent className="pt-6 text-center">
                  <div className={`w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center ${isSelected ? "bg-[#4F46E5]" : "bg-[#1A1A1A]"
                    }`}>
                    <Icon className={`w-6 h-6 ${isSelected ? "text-white" : "text-[#4F46E5]"}`} />
                  </div>
                  <h3 className="font-semibold text-[#EAEAEA] mb-2">{type.title}</h3>
                  <p className="text-sm text-[#A1A1A1]">{type.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Registration Form */}
        <Card className="bg-[#141414] border-[#262626]">
          <CardHeader>
            <CardTitle className="text-2xl text-[#EAEAEA]">Criar conta</CardTitle>
            <CardDescription className="text-[#A1A1A1]">
              Preencha seus dados para se cadastrar como {selectedType}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-[#EAEAEA]">
                  {selectedType === "comerciante" ? "Nome da Empresa" : "Nome Completo"}
                </Label>
                <div className="relative mt-2">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#A1A1A1]" />
                  <Input
                    id="name"
                    type="text"
                    placeholder={selectedType === "comerciante" ? "Nome da sua empresa" : "Seu nome completo"}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="pl-11 bg-[#1A1A1A] border-[#262626] text-[#EAEAEA] placeholder:text-[#A1A1A1] focus:border-[#4F46E5]"
                  />
                </div>
              </div>

              {selectedType === "aluno" && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="course" className="text-[#EAEAEA]">Curso</Label>
                      <Input
                        id="course"
                        type="text"
                        placeholder="Ex: Ciência da Computação"
                        value={formData.course}
                        onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                        className="mt-2 bg-[#1A1A1A] border-[#262626] text-[#EAEAEA] placeholder:text-[#A1A1A1] focus:border-[#4F46E5]"
                      />
                    </div>
                    <div>
                      <Label htmlFor="university" className="text-[#EAEAEA]">Instituição</Label>
                      <Input
                        id="university"
                        type="text"
                        placeholder="Ex: UNIFACISA"
                        value={formData.university}
                        onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                        className="mt-2 bg-[#1A1A1A] border-[#262626] text-[#EAEAEA] placeholder:text-[#A1A1A1] focus:border-[#4F46E5]"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <Label htmlFor="email" className="text-[#EAEAEA]">Email</Label>
                <div className="relative mt-2">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#A1A1A1]" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-11 bg-[#1A1A1A] border-[#262626] text-[#EAEAEA] placeholder:text-[#A1A1A1] focus:border-[#4F46E5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="password" className="text-[#EAEAEA]">Senha</Label>
                  <div className="relative mt-2">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#A1A1A1]" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="pl-11 bg-[#1A1A1A] border-[#262626] text-[#EAEAEA] placeholder:text-[#A1A1A1] focus:border-[#4F46E5]"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="confirmPassword" className="text-[#EAEAEA]">Confirmar Senha</Label>
                  <div className="relative mt-2">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#A1A1A1]" />
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      className="pl-11 bg-[#1A1A1A] border-[#262626] text-[#EAEAEA] placeholder:text-[#A1A1A1] focus:border-[#4F46E5]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 text-sm text-[#A1A1A1]">
                <input type="checkbox" className="mt-1 rounded border-[#262626] bg-[#1A1A1A]" required />
                <span>
                  Eu concordo com os{" "}
                  <a href="#" className="text-[#4F46E5] hover:underline">Termos de Uso</a>
                  {" "}e{" "}
                  <a href="#" className="text-[#4F46E5] hover:underline">Política de Privacidade</a>
                </span>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#4F46E5] hover:bg-[#4338CA] gap-2 h-11"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Criando conta...
                  </>
                ) : (
                  <>
                    Criar conta
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Login link */}
        <p className="text-center mt-6 text-[#A1A1A1]">
          Já tem uma conta?{" "}
          <Link to={createPageUrl("Login")} className="text-[#4F46E5] hover:underline font-medium">
            Faça login
          </Link>
        </p>
      </div>
    </div>
  );
}