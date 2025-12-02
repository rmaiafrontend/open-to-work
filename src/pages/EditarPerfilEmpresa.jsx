import React, { useEffect, useState } from "react";
import { apiClient } from "@/api/client";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Save, Loader2, ArrowLeft, Building2, MapPin, Globe, Linkedin, Mail } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { useAuth } from "@/contexts/AuthContext";

export default function EditarPerfilEmpresa() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { user, loading: authLoading, isAuthenticated, updateUser } = useAuth();

  useEffect(() => {
    if (!authLoading && (!isAuthenticated || user?.userType !== 'comerciante')) {
      navigate(createPageUrl("Home"));
    }
  }, [authLoading, isAuthenticated, user, navigate]);

  const [formData, setFormData] = useState({
    companyName: "",
    cnpj: "",
    description: "",
    sector: "",
    location: "",
    website: "",
    email: "",
    phone: "",
    linkedin: "",
    logo: "",
    banner: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        companyName: user.companyName || user.name || "",
        cnpj: user.cnpj || "",
        description: user.description || "",
        sector: user.sector || "",
        location: user.location || "",
        website: user.website || "",
        email: user.email || "",
        phone: user.phone || "",
        linkedin: user.linkedin || "",
        logo: user.logo || user.avatar || "",
        banner: user.banner || "",
      });
    }
  }, [user]);

  const mutation = useMutation({
    mutationFn: async (data) => {
      if (!user?.id) {
        throw new Error('Usuário não autenticado. Por favor, faça login novamente.');
      }

      const response = await apiClient.updateUserProfile({
        companyName: data.companyName,
        cnpj: data.cnpj,
        description: data.description,
        sector: data.sector,
        location: data.location,
        website: data.website,
        phone: data.phone,
        linkedin: data.linkedin,
        logo: data.logo,
        banner: data.banner,
      });

      // Update localStorage with new user data
      if (response.user) {
        localStorage.setItem('user', JSON.stringify(response.user));
      }

      return response;
    },
    onSuccess: (response) => {
      // Update AuthContext with new user data
      if (response.user) {
        localStorage.setItem('user', JSON.stringify(response.user));
        updateUser(response.user);
      }
      queryClient.invalidateQueries(["user"]);
      toast({ 
        title: "Sucesso", 
        description: "Perfil da empresa atualizado com sucesso!" 
      });
    },
    onError: (error) => {
      console.error('Mutation error:', error);
      toast({
        title: "Erro",
        description: error.message || "Falha ao salvar perfil.",
        variant: "destructive"
      });
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  if (authLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#0D0D0D]">
        <Loader2 className="animate-spin text-[#4F46E5]" />
      </div>
    );
  }

  if (!isAuthenticated || user?.userType !== 'comerciante') return null;

  return (
    <div className="min-h-screen bg-[#0D0D0D] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => navigate(-1)} className="text-[#A1A1A1] hover:text-white">
            <ArrowLeft className="w-4 h-4 mr-2" /> Voltar
          </Button>
          <h1 className="text-3xl font-bold text-[#EAEAEA]">Editar Perfil da Empresa</h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-8">
            {/* Basic Info */}
            <Card className="bg-[#141414] border-[#262626]">
              <CardHeader>
                <CardTitle className="text-[#EAEAEA] flex items-center gap-2">
                  <Building2 className="w-5 h-5" />
                  Informações Básicas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-[#A1A1A1]">Nome da Empresa *</Label>
                  <Input
                    value={formData.companyName}
                    onChange={e => setFormData({ ...formData, companyName: e.target.value })}
                    className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                    placeholder="Ex: TechStart Solutions"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[#A1A1A1]">CNPJ</Label>
                    <Input
                      value={formData.cnpj}
                      onChange={e => setFormData({ ...formData, cnpj: e.target.value })}
                      className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                      placeholder="00.000.000/0000-00"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[#A1A1A1]">Setor de Atuação</Label>
                    <Input
                      value={formData.sector}
                      onChange={e => setFormData({ ...formData, sector: e.target.value })}
                      className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                      placeholder="Ex: Tecnologia, Marketing, Design"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-[#A1A1A1]">Descrição da Empresa</Label>
                  <Textarea
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA] min-h-32"
                    placeholder="Descreva sua empresa, sua missão, valores e o que você oferece..."
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-[#A1A1A1] flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Localização
                  </Label>
                  <Input
                    value={formData.location}
                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                    className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                    placeholder="Ex: São Paulo, SP"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card className="bg-[#141414] border-[#262626]">
              <CardHeader>
                <CardTitle className="text-[#EAEAEA] flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Informações de Contato
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[#A1A1A1]">Email</Label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                      placeholder="contato@empresa.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[#A1A1A1]">Telefone</Label>
                    <Input
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                      placeholder="(00) 00000-0000"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[#A1A1A1] flex items-center gap-2">
                      <Globe className="w-4 h-4" />
                      Website
                    </Label>
                    <Input
                      type="url"
                      value={formData.website}
                      onChange={e => setFormData({ ...formData, website: e.target.value })}
                      className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                      placeholder="https://www.empresa.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[#A1A1A1] flex items-center gap-2">
                      <Linkedin className="w-4 h-4" />
                      LinkedIn
                    </Label>
                    <Input
                      type="url"
                      value={formData.linkedin}
                      onChange={e => setFormData({ ...formData, linkedin: e.target.value })}
                      className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                      placeholder="https://linkedin.com/company/empresa"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Visual Identity */}
            <Card className="bg-[#141414] border-[#262626]">
              <CardHeader>
                <CardTitle className="text-[#EAEAEA]">Identidade Visual</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-[#A1A1A1]">URL do Logo</Label>
                  <Input
                    type="url"
                    value={formData.logo}
                    onChange={e => setFormData({ ...formData, logo: e.target.value })}
                    className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                    placeholder="https://exemplo.com/logo.png"
                  />
                  {formData.logo && (
                    <div className="mt-2">
                      <img 
                        src={formData.logo} 
                        alt="Logo preview" 
                        className="w-24 h-24 object-cover rounded-lg border border-[#262626]"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-[#A1A1A1]">URL do Banner</Label>
                  <Input
                    type="url"
                    value={formData.banner}
                    onChange={e => setFormData({ ...formData, banner: e.target.value })}
                    className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                    placeholder="https://exemplo.com/banner.png"
                  />
                  {formData.banner && (
                    <div className="mt-2">
                      <img 
                        src={formData.banner} 
                        alt="Banner preview" 
                        className="w-full h-32 object-cover rounded-lg border border-[#262626]"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex justify-end gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
                className="bg-[#141414] border-[#262626] text-[#EAEAEA] hover:bg-[#1A1A1A]"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                disabled={mutation.isPending}
                className="bg-[#4F46E5] hover:bg-[#4338CA] gap-2"
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Salvando...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Salvar Perfil
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

