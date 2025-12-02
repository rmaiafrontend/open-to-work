import React, { useEffect, useState } from "react";
import { apiClient } from "@/api/client";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, ArrowLeft, ArrowRight, DollarSign, Calendar, User, CheckCircle2, XCircle, MessageSquare, AlertCircle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";

export default function VerPropostas() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const demandId = searchParams.get("id");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch Demand Info
  const { data: demand, isLoading: isDemandLoading } = useQuery({
    queryKey: ["demand", demandId],
    queryFn: async () => {
      if (!demandId) return null;
      // Check if it's a mock demand
      if (demandId.startsWith('mock-')) {
        const mockDemands = [
          { id: "mock-1", title: "E-commerce de Produtos Naturais", budget: "R$ 3.000 - R$ 5.000" },
          { id: "mock-2", title: "Identidade Visual para Startup", budget: "R$ 1.500 - R$ 2.500" },
          { id: "mock-3", title: "App de Gestão Financeira", budget: "R$ 8.000 - R$ 12.000" }
        ];
        return mockDemands.find(d => d.id === demandId) || { title: "Projeto Exemplo", budget: "A combinar" };
      }
      return await apiClient.getDemand(demandId);
    },
    enabled: !!demandId
  });

  // Fetch Proposals
  const { data: proposals, isLoading: isProposalsLoading } = useQuery({
    queryKey: ["proposals", demandId],
    queryFn: async () => {
      if (!demandId) return [];
      
      // Mock proposals for mock demands or if no real proposals found
      const mockProposals = [
        {
          id: "prop-1",
          studentName: "Ana Silva",
          studentAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
          value: "R$ 1.200",
          deadline: "15 dias",
          description: "Tenho experiência com projetos similares. Posso entregar um trabalho de alta qualidade dentro do prazo.",
          status: "pending",
          createdAt: new Date().toISOString()
        },
        {
          id: "prop-2",
          studentName: "João Pedro",
          studentAvatar: null,
          value: "R$ 1.000",
          deadline: "10 dias",
          description: "Desenvolvedor Full Stack com 3 anos de experiência. Gostaria de saber mais detalhes sobre o backend.",
          status: "rejected",
          createdAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
          id: "prop-3",
          studentName: "Mariana Costa",
          studentAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
          value: "R$ 1.500",
          deadline: "20 dias",
          description: "Minha proposta inclui design e desenvolvimento. Tenho portfólio na área de e-commerce.",
          status: "accepted",
          createdAt: new Date(Date.now() - 172800000).toISOString()
        }
      ];

      if (demandId.startsWith('mock-')) {
        return mockProposals;
      }

      const proposals = await apiClient.getProposalsByDemand(demandId);
      
      // Enrich proposals with user info
      if (proposals && proposals.length > 0) {
        const professionals = await apiClient.getProfessionals();
        return proposals.map(proposal => {
          const professional = professionals.find(p => p.userId === proposal.userId);
          return {
            ...proposal,
            studentName: professional?.name || 'Usuário',
            studentAvatar: professional?.avatar || null,
            studentId: professional?.id || proposal.userId
          };
        });
      }
      
      return []; 
    },
    enabled: !!demandId
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }) => {
        if (id.startsWith('prop-')) { // Mock update
            return Promise.resolve();
        }
        return await apiClient.updateProposal(id, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["proposals", demandId]);
      toast({ title: "Sucesso", description: "Status da proposta atualizado!" });
    },
    onError: () => {
        toast({ title: "Erro", description: "Não foi possível atualizar a proposta.", variant: "destructive" });
    }
  });

  if (isDemandLoading || isProposalsLoading) {
    return <div className="flex justify-center items-center min-h-screen bg-[#0D0D0D]"><Loader2 className="animate-spin text-[#4F46E5]" /></div>;
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <Button 
            variant="ghost" 
            onClick={() => navigate(createPageUrl("MeusProjetos"))} 
            className="mb-6 text-[#A1A1A1] hover:bg-transparent hover:text-[#EAEAEA] p-0 h-auto"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Voltar para Meus Projetos
        </Button>

        <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#EAEAEA] mb-2">Propostas Recebidas</h1>
            <div className="flex items-center gap-2 text-[#A1A1A1]">
                <span className="font-medium text-white">{demand?.title}</span>
                <span>•</span>
                <span>Orçamento: {demand?.budget}</span>
            </div>
        </div>

        <div className="space-y-4">
            {proposals && proposals.length > 0 ? (
                proposals.map((proposal) => (
                    <Card key={proposal.id} className="bg-[#141414] border-[#262626]">
                        <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row gap-6">
                                {/* Avatar & Basic Info */}
                                <div className="flex items-start gap-4 min-w-[200px]">
                                    <div className="w-12 h-12 rounded-full bg-[#262626] overflow-hidden flex-shrink-0 flex items-center justify-center">
                                        {proposal.studentAvatar ? (
                                            <img src={proposal.studentAvatar} alt={proposal.studentName} className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="text-[#A1A1A1] font-bold text-lg">{proposal.studentName?.charAt(0)}</span>
                                        )}
                                    </div>
                                    <div>
                                        <h3 className="text-[#EAEAEA] font-semibold text-lg">{proposal.studentName || 'Usuário'}</h3>
                                        <div className="text-sm text-[#A1A1A1] flex flex-col mt-1">
                                            <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" /> {proposal.value}</span>
                                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {proposal.deadline}</span>
                                        </div>
                                        {proposal.userId && (
                                          <Link to={createPageUrl("PerfilAluno") + `?id=${proposal.userId}`} className="text-xs text-[#4F46E5] hover:text-[#4338CA] mt-2 inline-flex items-center gap-1">
                                            Ver perfil <ArrowRight className="w-3 h-3" />
                                          </Link>
                                        )}
                                    </div>
                                </div>

                                {/* Description & Status */}
                                <div className="flex-1 border-l border-[#262626] pl-0 md:pl-6 md:border-l-2 border-t md:border-t-0 pt-4 md:pt-0 mt-4 md:mt-0">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-2 mb-2">
                                            <MessageSquare className="w-4 h-4 text-[#4F46E5]" />
                                            <span className="text-[#EAEAEA] font-medium">Mensagem</span>
                                        </div>
                                        <Badge variant="outline" className={`
                                            ${proposal.status === 'accepted' ? 'bg-green-500/10 text-green-500 border-green-500/20' : ''}
                                            ${proposal.status === 'rejected' ? 'bg-red-500/10 text-red-500 border-red-500/20' : ''}
                                            ${proposal.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' : ''}
                                        `}>
                                            {proposal.status === 'accepted' ? 'Aceita' : proposal.status === 'rejected' ? 'Recusada' : 'Pendente'}
                                        </Badge>
                                    </div>
                                    <p className="text-[#A1A1A1] text-sm leading-relaxed mb-6">
                                        {proposal.description}
                                    </p>
                                    
                                    <div className="flex gap-3 justify-end">
                                        {proposal.status === 'pending' && (
                                            <>
                                                <Button 
                                                    variant="outline" 
                                                    size="sm"
                                                    className="bg-transparent border-red-500/20 text-red-500 hover:bg-red-500/10 hover:text-red-400"
                                                    onClick={() => updateStatusMutation.mutate({ id: proposal.id, status: 'rejected' })}
                                                >
                                                    <XCircle className="w-4 h-4 mr-2" />
                                                    Recusar
                                                </Button>
                                                <Button 
                                                    size="sm"
                                                    className="bg-green-600 hover:bg-green-700 text-white"
                                                    onClick={() => updateStatusMutation.mutate({ id: proposal.id, status: 'accepted' })}
                                                >
                                                    <CheckCircle2 className="w-4 h-4 mr-2" />
                                                    Aceitar Proposta
                                                </Button>
                                            </>
                                        )}
                                        {proposal.status === 'accepted' && (
                                            <Button variant="outline" className="bg-transparent cursor-default border-green-500/20 text-green-500 hover:bg-green-500/10 hover:text-green-500">
                                                <CheckCircle2 className="w-4 h-4 mr-2" /> Proposta Aceita
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))
            ) : (
                <div className="text-center py-20 bg-[#141414] rounded-xl border border-[#262626] border-dashed">
                    <div className="w-16 h-16 bg-[#262626] rounded-full flex items-center justify-center mx-auto mb-4">
                        <AlertCircle className="w-8 h-8 text-[#A1A1A1]" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#EAEAEA] mb-2">Nenhuma proposta ainda</h3>
                    <p className="text-[#A1A1A1]">Este projeto ainda não recebeu propostas.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}