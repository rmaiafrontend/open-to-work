import React, { useEffect, useState } from "react";
import { apiClient } from "@/api/client";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, Save, ArrowLeft, Trash2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { useAuth } from "@/contexts/AuthContext";

export default function GerenciarProjeto() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const demandId = searchParams.get("id");
  const { toast } = useToast();
  const { user, loading: authLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate(createPageUrl("Login"));
    }
  }, [authLoading, isAuthenticated, navigate]);

  const { data: demand, isLoading: isDemandLoading } = useQuery({
    queryKey: ["demand", demandId],
    queryFn: async () => {
      if (!demandId) return null;
      return await apiClient.getDemand(demandId);
    },
    enabled: !!demandId
  });

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    budget: "",
    deadline: "",
    skills: [],
    status: "open"
  });

  useEffect(() => {
    if (demand) {
      setFormData({
        title: demand.title || "",
        description: demand.description || "",
        category: demand.category || "",
        budget: demand.budget || "",
        deadline: demand.deadline || "",
        skills: demand.skills || [],
        status: demand.status || "open"
      });
    }
  }, [demand]);

  const mutation = useMutation({
    mutationFn: async (data) => {
      if (!user?.id) {
        throw new Error('Usuário não autenticado. Por favor, faça login novamente.');
      }

      const payload = { 
        ...data, 
        userId: user.id 
      };

      if (demandId) {
        return await apiClient.updateDemand(demandId, payload);
      } else {
        return await apiClient.createDemand(payload);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["myDemands"]);
      queryClient.invalidateQueries(["demands"]);
      queryClient.invalidateQueries(["demand", demandId]);
      toast({ title: "Sucesso", description: "Projeto salvo com sucesso!" });
      navigate(createPageUrl("MeusProjetos"));
    },
    onError: (error) => {
      toast({ 
        title: "Erro", 
        description: error.message || "Falha ao salvar projeto.", 
        variant: "destructive" 
      });
    }
  });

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

  if (authLoading || isDemandLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#0D0D0D]">
        <Loader2 className="animate-spin text-[#4F46E5]" />
      </div>
    );
  }

  if (!isAuthenticated || !user) return null;

  return (
    <div className="min-h-screen bg-[#0D0D0D] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => navigate(createPageUrl("MeusProjetos"))} className="text-[#A1A1A1] hover:bg-transparent hover:text-[#A1A1A1]">
            <ArrowLeft className="w-4 h-4 mr-2" /> Voltar
          </Button>
          <h1 className="text-3xl font-bold text-[#EAEAEA]">{demandId ? "Editar Projeto" : "Novo Projeto"}</h1>
        </div>

        <Card className="bg-[#141414] border-[#262626]">
          <CardContent className="p-6 space-y-6">
            <div className="space-y-2">
              <Label className="text-[#A1A1A1]">Título do Projeto</Label>
              <Input 
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                placeholder="Ex: Desenvolvimento de Website"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[#A1A1A1]">Categoria</Label>
                <Select 
                  value={formData.category}
                  onValueChange={val => setFormData({...formData, category: val})}
                >
                  <SelectTrigger className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]">
                    <SelectValue placeholder="Selecione..." />
                  </SelectTrigger>
                  <SelectContent className="bg-[#141414] border-[#262626]">
                    <SelectItem value="Desenvolvimento Web" className="text-[#EAEAEA]">Desenvolvimento Web</SelectItem>
                    <SelectItem value="Desenvolvimento Mobile" className="text-[#EAEAEA]">Desenvolvimento Mobile</SelectItem>
                    <SelectItem value="Design" className="text-[#EAEAEA]">Design</SelectItem>
                    <SelectItem value="Edição de Vídeo" className="text-[#EAEAEA]">Edição de Vídeo</SelectItem>
                    <SelectItem value="Social Media" className="text-[#EAEAEA]">Social Media</SelectItem>
                    <SelectItem value="Marketing" className="text-[#EAEAEA]">Marketing</SelectItem>
                    <SelectItem value="Outros" className="text-[#EAEAEA]">Outros</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-[#A1A1A1]">Orçamento Estimado</Label>
                <Input 
                  value={formData.budget}
                  onChange={e => setFormData({...formData, budget: e.target.value})}
                  className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                  placeholder="Ex: R$ 1000 - R$ 2000"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[#A1A1A1]">Descrição Detalhada</Label>
              <Textarea 
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA] min-h-[150px]"
                placeholder="Descreva o que você precisa..."
              />
            </div>

            <div className="space-y-2">
              <Label className="text-[#A1A1A1]">Prazo</Label>
              <Input 
                value={formData.deadline}
                onChange={e => setFormData({...formData, deadline: e.target.value})}
                className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                placeholder="Ex: 2 semanas"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-[#A1A1A1]">Habilidades Desejadas</Label>
              <Input 
                onKeyDown={handleSkillAdd}
                className="bg-[#0D0D0D] border-[#262626] text-[#EAEAEA]"
                placeholder="Digite uma habilidade e pressione Enter"
              />
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.skills.map((skill, index) => (
                  <div key={index} className="bg-[#4F46E5]/20 text-[#4F46E5] px-3 py-1 rounded-full flex items-center gap-2">
                    <span>{skill}</span>
                    <button onClick={() => removeSkill(skill)} className="hover:text-white"><Trash2 className="w-3 h-3" /></button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-6">
              <Button 
                onClick={() => mutation.mutate(formData)} 
                disabled={mutation.isPending}
                className="bg-[#4F46E5] hover:bg-[#4338CA] text-white w-full sm:w-auto"
              >
                {mutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                {demandId ? "Salvar Alterações" : "Publicar Projeto"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}