import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft, Calendar, DollarSign, User, MapPin, Briefcase, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/api/client";
import { useToast } from "@/components/ui/use-toast";
import { useAuth } from "@/contexts/AuthContext";

export default function DetalheDemanda() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const demandId = searchParams.get("id");
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { user, isAuthenticated } = useAuth();
  const [proposalOpen, setProposalOpen] = useState(false);
  const [proposalData, setProposalData] = useState({
    value: "",
    deadline: "",
    description: "",
  });

  const { data: demand, isLoading } = useQuery({
    queryKey: ["demand", demandId],
    queryFn: () => apiClient.getDemand(demandId),
    enabled: !!demandId,
  });

  const { data: existingProposals = [] } = useQuery({
    queryKey: ["proposals", demandId],
    queryFn: () => apiClient.getProposalsByDemand(demandId),
    enabled: !!demandId && !!user?.id,
  });

  const hasExistingProposal = existingProposals.some(p => p.userId === user?.id);

  const createProposalMutation = useMutation({
    mutationFn: (proposal) => apiClient.createProposal(proposal),
    onSuccess: () => {
      toast({
        title: "Sucesso",
        description: "Proposta enviada com sucesso!",
      });
      setProposalOpen(false);
      setProposalData({ value: "", deadline: "", description: "" });
      queryClient.invalidateQueries(["demand", demandId]);
      queryClient.invalidateQueries(["proposals", demandId]);
      queryClient.invalidateQueries(["myProposals"]);
    },
    onError: (error) => {
      toast({
        title: "Erro",
        description: error.message || "Não foi possível enviar a proposta.",
        variant: "destructive",
      });
    },
  });

  const handleSubmitProposal = () => {
    if (!isAuthenticated || !user) {
      toast({
        title: "Atenção",
        description: "Você precisa estar logado para enviar uma proposta.",
        variant: "destructive",
      });
      navigate(createPageUrl("Login"), { state: { from: { pathname: `/DetalheDemanda?id=${demandId}` } } });
      return;
    }

    if (hasExistingProposal) {
      toast({
        title: "Atenção",
        description: "Você já enviou uma proposta para este projeto.",
        variant: "destructive",
      });
      return;
    }

    if (!proposalData.value || !proposalData.deadline || !proposalData.description) {
      toast({
        title: "Atenção",
        description: "Preencha todos os campos da proposta.",
        variant: "destructive",
      });
      return;
    }

    if (proposalData.description.length < 20) {
      toast({
        title: "Atenção",
        description: "A descrição deve ter pelo menos 20 caracteres.",
        variant: "destructive",
      });
      return;
    }

    createProposalMutation.mutate({
      demandId: demandId,
      userId: user.id,
      value: proposalData.value,
      deadline: proposalData.deadline,
      description: proposalData.description,
      status: "pending",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#4F46E5]" />
      </div>
    );
  }

  if (!demand) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#EAEAEA] mb-2">Demanda não encontrada</h2>
          <Button onClick={() => navigate(createPageUrl("Demandas"))} className="mt-4">
            Voltar para projetos
          </Button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return "Data não informada";
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return "Há 1 dia";
    if (diffDays < 7) return `Há ${diffDays} dias`;
    if (diffDays < 30) return `Há ${Math.floor(diffDays / 7)} semanas`;
    return `Há ${Math.floor(diffDays / 30)} meses`;
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-[#141414] border-b border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Button
            variant="ghost"
            onClick={() => navigate(createPageUrl("Demandas"))}
            className="mb-4 hover:bg-[#1A1A1A] text-[#EAEAEA] hover:text-white gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para projetos
          </Button>

          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            <div className="flex-1">
              <Badge
                variant="secondary"
                className="bg-[#4F46E5]/20 text-[#4F46E5] border-0 mb-3"
              >
                <Briefcase className="w-3 h-3 mr-1" />
                {demand.category || "Sem categoria"}
              </Badge>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#EAEAEA] mb-3">
                {demand.title}
              </h1>
              <div className="flex flex-wrap gap-4 text-sm text-[#A1A1A1]">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Postado {formatDate(demand.postedDate || demand.createdAt)}
                </div>
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  {demand.proposals || 0} propostas
                </div>
              </div>
            </div>

            <Dialog open={proposalOpen} onOpenChange={setProposalOpen}>
              <DialogTrigger asChild>
                <Button 
                  className="bg-[#4F46E5] hover:bg-[#4338CA] gap-2 h-12 px-8 w-full lg:w-auto glow-effect"
                  disabled={hasExistingProposal}
                >
                  <Send className="w-5 h-5" />
                  {hasExistingProposal ? "Proposta já enviada" : "Enviar proposta"}
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-[#141414] border-[#262626] text-[#EAEAEA] sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle className="text-2xl">Enviar Proposta</DialogTitle>
                  <DialogDescription className="text-[#A1A1A1]">
                    Preencha os detalhes da sua proposta para este projeto
                  </DialogDescription>
                </DialogHeader>
                {hasExistingProposal ? (
                  <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                    <p className="text-yellow-500 text-sm">
                      Você já enviou uma proposta para este projeto. Aguarde a resposta do cliente.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4 mt-4">
                    <div>
                      <Label htmlFor="value" className="text-[#EAEAEA]">Valor da proposta *</Label>
                      <Input
                        id="value"
                        type="text"
                        placeholder="Ex: R$ 1.200 ou R$ 1.200 - R$ 1.500"
                        value={proposalData.value}
                        onChange={(e) => setProposalData({ ...proposalData, value: e.target.value })}
                        className="bg-[#1A1A1A] border-[#262626] text-[#EAEAEA] mt-2"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="deadline" className="text-[#EAEAEA]">Prazo de entrega *</Label>
                      <Input
                        id="deadline"
                        type="text"
                        placeholder="Ex: 10 dias ou 2 semanas"
                        value={proposalData.deadline}
                        onChange={(e) => setProposalData({ ...proposalData, deadline: e.target.value })}
                        className="bg-[#1A1A1A] border-[#262626] text-[#EAEAEA] mt-2"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="description" className="text-[#EAEAEA]">
                        Descrição da proposta * 
                        <span className="text-xs text-[#A1A1A1] ml-2">
                          (mínimo 20 caracteres)
                        </span>
                      </Label>
                      <Textarea
                        id="description"
                        placeholder="Descreva como você planeja executar este projeto, suas experiências relevantes e por que você é a melhor escolha..."
                        value={proposalData.description}
                        onChange={(e) => setProposalData({ ...proposalData, description: e.target.value })}
                        className="bg-[#1A1A1A] border-[#262626] text-[#EAEAEA] mt-2 min-h-32"
                        required
                      />
                      <p className="text-xs text-[#A1A1A1] mt-1">
                        {proposalData.description.length}/20 caracteres
                      </p>
                    </div>
                    <Button
                      onClick={handleSubmitProposal}
                      disabled={createProposalMutation.isPending || !proposalData.value || !proposalData.deadline || proposalData.description.length < 20}
                      className="w-full bg-[#4F46E5] hover:bg-[#4338CA] gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {createProposalMutation.isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Enviar proposta
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <Card className="bg-[#141414] border-[#262626]">
              <CardHeader>
                <CardTitle className="text-2xl text-[#EAEAEA]">Descrição do Projeto</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-invert max-w-none">
                  <p className="text-[#A1A1A1] whitespace-pre-line leading-relaxed">
                    {demand.description}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Skills Required */}
            {demand.skills && demand.skills.length > 0 && (
              <Card className="bg-[#141414] border-[#262626]">
                <CardHeader>
                  <CardTitle className="text-2xl text-[#EAEAEA]">Habilidades necessárias</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {demand.skills.map((skill, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="bg-[#4F46E5]/20 text-[#4F46E5] border-0 text-base py-2 px-4"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Project Details */}
            <Card className="bg-[#141414] border-[#262626]">
              <CardHeader>
                <CardTitle className="text-xl text-[#EAEAEA]">Detalhes do Projeto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-[#A1A1A1] mb-1">Orçamento</p>
                  <div className="flex items-center gap-2 text-xl font-bold text-[#00BFA6]">
                    <DollarSign className="w-5 h-5" />
                    {demand.budget || "A combinar"}
                  </div>
                </div>
                <Separator className="bg-[#262626]" />
                <div>
                  <p className="text-sm text-[#A1A1A1] mb-1">Prazo</p>
                  <div className="flex items-center gap-2 text-lg font-semibold text-[#EAEAEA]">
                    <Calendar className="w-5 h-5 text-[#4F46E5]" />
                    {demand.deadline || "A combinar"}
                  </div>
                </div>
                <Separator className="bg-[#262626]" />
                <div>
                  <p className="text-sm text-[#A1A1A1] mb-1">Propostas recebidas</p>
                  <p className="text-lg font-semibold text-[#EAEAEA]">{demand.proposals || 0} propostas</p>
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <Card className="bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] border-0">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold text-white mb-2">Interessado?</h3>
                <p className="text-white/80 mb-4 text-sm">
                  {hasExistingProposal 
                    ? "Você já enviou uma proposta para este projeto." 
                    : "Envie sua proposta e mostre como você pode ajudar neste projeto"}
                </p>
                <Button
                  onClick={() => {
                    if (!isAuthenticated) {
                      navigate(createPageUrl("Login"), { state: { from: { pathname: `/DetalheDemanda?id=${demandId}` } } });
                    } else {
                      setProposalOpen(true);
                    }
                  }}
                  disabled={hasExistingProposal}
                  className="w-full bg-white text-[#4F46E5] hover:bg-gray-100 gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                  {hasExistingProposal ? "Proposta já enviada" : "Enviar proposta"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
