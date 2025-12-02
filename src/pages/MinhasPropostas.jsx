import React, { useEffect } from "react";
import { apiClient } from "@/api/client";
import { useNavigate, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, FileText, ArrowRight, CheckCircle2, XCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";

export default function MinhasPropostas() {
  const navigate = useNavigate();
  const { user, loading: authLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate(createPageUrl("Login"));
    }
  }, [authLoading, isAuthenticated, navigate]);

  const { data: proposals = [], isLoading, error } = useQuery({
    queryKey: ["myProposals", user?.id],
    queryFn: async () => {
      if (!user?.id) {
        console.log('No user ID available');
        return [];
      }
      console.log('Fetching proposals for user:', user.id);
      try {
        const result = await apiClient.getProposalsByUser(user.id);
        console.log('Proposals received:', result);
        return result || [];
      } catch (err) {
        console.error('Error fetching proposals:', err);
        throw err;
      }
    },
    enabled: !!user?.id,
    refetchOnWindowFocus: true,
    refetchOnMount: true
  });

  useEffect(() => {
    console.log('User:', user);
    console.log('Proposals:', proposals);
    console.log('Is Loading:', isLoading);
    console.log('Error:', error);
  }, [user, proposals, isLoading, error]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'accepted':
        return (
          <Badge className="bg-green-500/20 text-green-500 border-green-500/30">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Aceita
          </Badge>
        );
      case 'rejected':
        return (
          <Badge className="bg-red-500/20 text-red-500 border-red-500/30">
            <XCircle className="w-3 h-3 mr-1" />
            Recusada
          </Badge>
        );
      case 'pending':
      default:
        return (
          <Badge className="bg-yellow-500/20 text-yellow-500 border-yellow-500/30">
            <Clock className="w-3 h-3 mr-1" />
            Enviada
          </Badge>
        );
    }
  };


  if (authLoading || isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#0D0D0D]">
        <Loader2 className="animate-spin text-[#4F46E5]" />
      </div>
    );
  }

  if (!isAuthenticated || !user) return null;

  // Show error message if there's an error
  if (error) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-20 bg-[#141414] rounded-xl border border-red-500/50">
            <h3 className="text-xl font-semibold text-red-500 mb-2">Erro ao carregar propostas</h3>
            <p className="text-[#A1A1A1] mb-6">{error.message || 'Ocorreu um erro ao buscar suas propostas.'}</p>
            <Button onClick={() => window.location.reload()} className="bg-[#4F46E5] hover:bg-[#4338CA]">
              Tentar novamente
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#EAEAEA]">Minhas Propostas</h1>
            <p className="text-[#A1A1A1] mt-1">Acompanhe o status das suas propostas enviadas</p>
          </div>
        </div>

        {proposals && proposals.length > 0 ? (
          <div className="grid gap-4">
            {proposals.map((proposal) => (
              <Card key={proposal.id} className="bg-[#141414] border-[#262626] hover:border-[#4F46E5]/50 transition-colors">
                <CardContent className="p-6 flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-xl font-semibold text-[#EAEAEA]">
                        {proposal.demand?.title || 'Projeto não encontrado'}
                      </h3>
                      {getStatusBadge(proposal.status)}
                    </div>
                    
                    {proposal.demand && (
                      <div className="flex flex-wrap gap-4 text-sm text-[#A1A1A1]">
                        <span>{proposal.demand.category || 'Sem categoria'}</span>
                        {proposal.demand.budget && (
                          <>
                            <span>•</span>
                            <span>Orçamento: {proposal.demand.budget}</span>
                          </>
                        )}
                        {proposal.demand.company?.name && (
                          <>
                            <span>•</span>
                            <span>Empresa: {proposal.demand.company.name}</span>
                          </>
                        )}
                      </div>
                    )}

                    <div className="space-y-2 pt-2 border-t border-[#262626]">
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-[#A1A1A1]">Valor proposto:</span>
                          <span className="text-[#00BFA6] font-semibold">R$ {proposal.value}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[#A1A1A1]">Prazo:</span>
                          <span className="text-[#EAEAEA]">{proposal.deadline}</span>
                        </div>
                      </div>
                      <p className="text-sm text-[#A1A1A1] line-clamp-2">
                        {proposal.description}
                      </p>
                      <p className="text-xs text-[#A1A1A1]">
                        Enviada em {new Date(proposal.createdAt).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    {proposal.demand && (
                      <Link 
                        to={createPageUrl(`DetalheDemanda`) + `?id=${proposal.demandId}`} 
                        className="flex-1 sm:flex-none"
                      >
                        <Button variant="default" className="w-full bg-[#4F46E5] hover:bg-[#4338CA] text-white gap-2">
                          <ArrowRight className="w-4 h-4" />
                          Ver Projeto
                        </Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-[#141414] rounded-xl border border-[#262626] border-dashed">
            <div className="w-16 h-16 bg-[#262626] rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-[#A1A1A1]" />
            </div>
            <h3 className="text-xl font-semibold text-[#EAEAEA] mb-2">Nenhuma proposta encontrada</h3>
            <p className="text-[#A1A1A1] mb-6">Você ainda não enviou nenhuma proposta.</p>
            <Link to={createPageUrl("Demandas")}>
              <Button className="bg-[#4F46E5] hover:bg-[#4338CA]">
                Explorar projetos
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

