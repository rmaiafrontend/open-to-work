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
import { Save, Loader2, Plus, Trash2, ArrowLeft } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { useAuth } from "@/contexts/AuthContext";

export default function EditarPerfilAluno() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { user, loading: authLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate(createPageUrl("Login"));
    }
  }, [authLoading, isAuthenticated, navigate]);

  const { data: studentProfile, isLoading } = useQuery({
    queryKey: ["studentProfile", user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      const professionals = await apiClient.getProfessionals();
      return professionals.find(p => p.userId === user.id) || null;
    },
    enabled: !!user?.id,
  });

  const [formData, setFormData] = useState({
    displayName: "",
    course: "",
    semester: "",
    university: "",
    about: "",
    location: "",
    avatar: "",
    banner: "",
    skills: [],
    services: [],
    portfolio: []
  });

  useEffect(() => {
    if (studentProfile) {
      setFormData({
        displayName: studentProfile.name || studentProfile.displayName || "",
        course: studentProfile.course || "",
        semester: studentProfile.semester || "",
        university: studentProfile.university || "",
        about: studentProfile.about || "",
        location: studentProfile.location || "",
        avatar: studentProfile.avatar || "",
        banner: studentProfile.banner || "",
        skills: studentProfile.skills || [],
        services: studentProfile.services || [],
        portfolio: studentProfile.portfolio || []
      });
    } else if (user) {
      setFormData(prev => ({ ...prev, displayName: user.name || "" }));
    }
  }, [studentProfile, user]);

  const mutation = useMutation({
    mutationFn: async (data) => {
      if (!user?.id) {
        throw new Error('Usuário não autenticado. Por favor, faça login novamente.');
      }

      const payload = {
        name: data.displayName,
        course: data.course,
        semester: data.semester,
        university: data.university,
        about: data.about,
        location: data.location,
        avatar: data.avatar,
        banner: data.banner,
        skills: data.skills,
        services: data.services,
        portfolio: data.portfolio,
        userId: user.id,
        rating: studentProfile?.rating || 0,
        reviews: studentProfile?.reviews || 0,
        responseTime: studentProfile?.responseTime || null,
        deliveryRate: studentProfile?.deliveryRate || null,
        satisfiedClients: studentProfile?.satisfiedClients || null,
        completedProjects: studentProfile?.completedProjects || 0,
        social: studentProfile?.social || null
      };

      try {
        if (studentProfile?.id) {
          return await apiClient.updateProfessional(studentProfile.id, payload);
        } else {
          return await apiClient.createProfessional(payload);
        }
      } catch (error) {
        console.error('Error saving profile:', error);
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["studentProfile"]);
      queryClient.invalidateQueries(["professionals"]);
      toast({ title: "Sucesso", description: "Perfil salvo com sucesso!" });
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

  const handleServiceChange = (index, field, value) => {
    const newServices = [...formData.services];
    newServices[index] = { ...newServices[index], [field]: value };
    setFormData({ ...formData, services: newServices });
  };

  const addService = () => {
    setFormData({
      ...formData,
      services: [...formData.services, { title: "", description: "", price: "", duration: "" }]
    });
  };

  const removeService = (index) => {
    const newServices = formData.services.filter((_, i) => i !== index);
    setFormData({ ...formData, services: newServices });
  };

  const handleSkillAdd = (e) => {
    if (e.key === 'Enter' && e.target.value) {
      e.preventDefault();
      if (!formData.skills.includes(e.target.value)) {
        setFormData({ ...formData, skills: [...formData.skills, e.target.value] });
      }
      e.target.value = '';
    }
  };

  const removeSkill = (skillToRemove) => {
    setFormData({ ...formData, skills: formData.skills.filter(s => s !== skillToRemove) });
  };

  if (authLoading || isLoading) return <div className="flex justify-center items-center min-h-screen bg-[#0D0D0D]"><Loader2 className="animate-spin text-[#4F46E5]" /></div>;
  
  if (!isAuthenticated || !user) return null;

  return (
    <div className="min-h-screen bg-[#0D0D0D] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => navigate(-1)} className="text-[#A1A1A1] hover:text-white">
            <ArrowLeft className="w-4 h-4 mr-2" /> Voltar
          </Button>
          <h1 className="text-3xl font-bold text-[#EAEAEA]">Editar Perfil</h1>
        </div>

        <div className="grid gap-8">
          {/* Basic Info */}
          <Card className="bg-[#141414] border-[#262626]">
            <CardHeader>
              <CardTitle className="text-[#EAEAEA]">Informações Básicas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[#A1A1A1]">Nome de Exibição</Label>
                  <Input
                    value={formData.displayName}
                    onChange={e => setFormData({ ...formData, displayName: e.target.value })}
                    className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[#A1A1A1]">Localização</Label>
                  <Input
                    value={formData.location}
                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                    className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                    placeholder="Ex: São Paulo, SP"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-[#A1A1A1]">Curso</Label>
                  <Input
                    value={formData.course}
                    onChange={e => setFormData({ ...formData, course: e.target.value })}
                    className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[#A1A1A1]">Semestre</Label>
                  <Input
                    value={formData.semester}
                    onChange={e => setFormData({ ...formData, semester: e.target.value })}
                    className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[#A1A1A1]">Faculdade</Label>
                  <Input
                    value={formData.university}
                    onChange={e => setFormData({ ...formData, university: e.target.value })}
                    className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-[#A1A1A1]">Sobre mim</Label>
                <Textarea
                  value={formData.about}
                  onChange={e => setFormData({ ...formData, about: e.target.value })}
                  className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA] min-h-[100px]"
                />
              </div>
            </CardContent>
          </Card>

          {/* Media */}
          <Card className="bg-[#141414] border-[#262626]">
            <CardHeader>
              <CardTitle className="text-[#EAEAEA]">Mídia</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[#A1A1A1]">URL do Avatar</Label>
                <Input
                  value={formData.avatar}
                  onChange={e => setFormData({ ...formData, avatar: e.target.value })}
                  className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                  placeholder="https://..."
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[#A1A1A1]">URL do Banner</Label>
                <Input
                  value={formData.banner}
                  onChange={e => setFormData({ ...formData, banner: e.target.value })}
                  className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                  placeholder="https://..."
                />
              </div>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card className="bg-[#141414] border-[#262626]">
            <CardHeader>
              <CardTitle className="text-[#EAEAEA]">Habilidades</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                onKeyDown={handleSkillAdd}
                className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                placeholder="Digite uma habilidade e pressione Enter"
              />
              <div className="flex flex-wrap gap-2">
                {formData.skills.map((skill, index) => (
                  <div key={index} className="bg-[#4F46E5]/20 text-[#4F46E5] px-3 py-1 rounded-full flex items-center gap-2">
                    <span>{skill}</span>
                    <button onClick={() => removeSkill(skill)} className="hover:text-white"><Trash2 className="w-3 h-3" /></button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Services */}
          <Card className="bg-[#141414] border-[#262626]">
            <CardHeader className="flex flex-row justify-between items-center">
              <CardTitle className="text-[#EAEAEA]">Serviços Oferecidos</CardTitle>
              <Button onClick={addService} variant="outline" size="sm" className="border-[#4F46E5] text-[#4F46E5] hover:bg-[#4F46E5] hover:text-white">
                <Plus className="w-4 h-4 mr-2" /> Adicionar
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              {formData.services.map((service, index) => (
                <div key={index} className="bg-[#0D0D0D] p-4 rounded-lg border border-[#262626] space-y-4 relative">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 text-red-500 hover:bg-red-500/10 hover:text-red-600"
                    onClick={() => removeService(index)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-8">
                    <div className="space-y-2">
                      <Label className="text-[#A1A1A1]">Título</Label>
                      <Input
                        value={service.title}
                        onChange={(e) => handleServiceChange(index, 'title', e.target.value)}
                        className="bg-[#141414] border-[#262626] text-[#EAEAEA]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[#A1A1A1]">Preço Estimado</Label>
                      <Input
                        value={service.price}
                        onChange={(e) => handleServiceChange(index, 'price', e.target.value)}
                        className="bg-[#141414] border-[#262626] text-[#EAEAEA]"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[#A1A1A1]">Descrição</Label>
                    <Input
                      value={service.description}
                      onChange={(e) => handleServiceChange(index, 'description', e.target.value)}
                      className="bg-[#141414] border-[#262626] text-[#EAEAEA]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[#A1A1A1]">Duração Estimada</Label>
                    <Input
                      value={service.duration}
                      onChange={(e) => handleServiceChange(index, 'duration', e.target.value)}
                      className="bg-[#141414] border-[#262626] text-[#EAEAEA]"
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button
              onClick={() => mutation.mutate(formData)}
              disabled={mutation.isPending}
              className="bg-[#4F46E5] hover:bg-[#4338CA] text-white px-8 py-6 text-lg"
            >
              {mutation.isPending ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Save className="w-6 h-6 mr-2" /> Salvar Perfil</>}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}