import React, { useEffect } from "react";
import { apiClient } from "@/api/client";
import { useNavigate, Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, Plus, Edit, Trash2, ArrowRight, Briefcase } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";
import { useAuth } from "@/contexts/AuthContext";

export default function MeusProjetos() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { user, loading: authLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate(createPageUrl("Login"));
    }
  }, [authLoading, isAuthenticated, navigate]);

  const { data: demands = [], isLoading } = useQuery({
    queryKey: ["myDemands", user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      const allDemands = await apiClient.getDemands();
      return allDemands.filter(d => d.userId === user.id) || [];
    },
    enabled: !!user?.id,
    refetchOnWindowFocus: true,
    refetchOnMount: true
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => apiClient.deleteDemand(id),
    onSuccess: () => {
      queryClient.invalidateQueries(["myDemands"]);
      queryClient.invalidateQueries(["demands"]);
      toast({ title: "Sucesso", description: "Projeto excluído com sucesso!" });
    },
    onError: (error) => {
      toast({ 
        title: "Erro", 
        description: error.message || "Não foi possível excluir o projeto.", 
        variant: "destructive" 
      });
    }
  });

  if (authLoading || isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#0D0D0D]">
        <Loader2 className="animate-spin text-[#4F46E5]" />
      </div>
    );
  }

  if (!isAuthenticated || !user) return null;

  return (
    <div className="min-h-screen bg-[#0D0D0D] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#EAEAEA]">Meus Projetos</h1>
            <p className="text-[#A1A1A1] mt-1">Gerencie suas demandas publicadas</p>
          </div>
          <Link to={createPageUrl("GerenciarProjeto")}>
            <Button className="bg-[#4F46E5] hover:bg-[#4338CA] gap-2">
              <Plus className="w-4 h-4" />
              Novo Projeto
            </Button>
          </Link>
        </div>

        {demands && demands.length > 0 ? (
          <div className="grid gap-4">
            {demands.map((demand) => (
              <Card key={demand.id} className="bg-[#141414] border-[#262626] hover:border-[#4F46E5]/50 transition-colors">
                <CardContent className="p-6 flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-semibold text-[#EAEAEA]">{demand.title}</h3>
                      <Badge variant="default" className="bg-green-500/20 text-green-500">
                        Aberto
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-[#A1A1A1]">
                      <span>{demand.category}</span>
                      <span>•</span>
                      <span>{demand.proposals || 0} propostas</span>
                      <span>•</span>
                      <span>Criado em {new Date(demand.postedDate).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Link to={createPageUrl(`VerPropostas`) + `?id=${demand.id}`} className="flex-1 sm:flex-none">
                      <Button variant="default" className="w-full bg-[#4F46E5] hover:bg-[#4338CA] text-white gap-2">
                        <ArrowRight className="w-4 h-4" />
                        Propostas
                      </Button>
                    </Link>
                    <Link to={createPageUrl(`GerenciarProjeto`) + `?id=${demand.id}`} className="flex-1 sm:flex-none">
                      <Button variant="outline" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border h-10 px-4 py-2 w-full bg-[#1A1A1A] border-[#262626] text-[#EAEAEA] hover:bg-[#1A1A1A] hover:text-[#EAEAEA] gap-2">
                        <Edit className="w-4 h-4" />
                        Editar
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      className="bg-transparent border-[#262626] text-red-500 hover:bg-red-500/10 hover:text-red-600 hover:border-red-500/50"
                      onClick={() => {
                        if (window.confirm("Tem certeza que deseja excluir este projeto?")) {
                          deleteMutation.mutate(demand.id);
                        }
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) :

        <div className="text-center py-20 bg-[#141414] rounded-xl border border-[#262626] border-dashed">
            <div className="w-16 h-16 bg-[#262626] rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-8 h-8 text-[#A1A1A1]" />
            </div>
            <h3 className="text-xl font-semibold text-[#EAEAEA] mb-2">Nenhum projeto encontrado</h3>
            <p className="text-[#A1A1A1] mb-6">Você ainda não publicou nenhuma demanda.</p>
            <Link to={createPageUrl("GerenciarProjeto")}>
              <Button className="bg-[#4F46E5] hover:bg-[#4338CA]">
                Criar primeiro projeto
              </Button>
            </Link>
          </div>
        }
      </div>
    </div>);

}