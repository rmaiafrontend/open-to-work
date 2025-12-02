import React, { useState } from "react";
import { Search, TrendingUp, ArrowUpRight, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ProfessionalCard from "../components/ProfessionalCard";
import CategoryFilter from "../components/CategoryFilter";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/api/client";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: professionals = [], isLoading } = useQuery({
    queryKey: ["professionals"],
    queryFn: () => apiClient.getProfessionals(),
  });

  const filteredProfessionals = professionals.filter((prof) => {
    const services = prof.services || [];
    const serviceTexts = services.map(s => typeof s === 'string' ? s : s.title || '');
    
    const matchesSearch = prof.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      serviceTexts.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === "all" || 
      serviceTexts.some(s => s.toLowerCase().includes(selectedCategory.toLowerCase()));
    
    return matchesSearch && matchesCategory;
  });

  const sortedProfessionals = [...filteredProfessionals].sort((a, b) => {
    if (sortBy === "alfabetico") return (a.name || "").localeCompare(b.name || "");
    if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
    return (b.reviews || 0) - (a.reviews || 0); // popular
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#4F46E5]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#141414] to-[#0D0D0D] border-b border-[#262626]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920')] opacity-5 bg-cover bg-center" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-[#4F46E5]/10 border border-[#4F46E5]/20 rounded-full px-4 py-2 mb-6">
              <TrendingUp className="w-4 h-4 text-[#4F46E5]" />
              <span className="text-sm text-[#4F46E5] font-medium">Mais de {professionals.length}+ talentos disponíveis</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-[#EAEAEA] to-[#A1A1A1] bg-clip-text text-transparent">
              Conectando talentos e<br />oportunidades
            </h1>
            
            <p className="text-lg sm:text-xl text-[#A1A1A1] max-w-2xl mx-auto mb-10">
              Encontre os melhores estudantes de tecnologia para transformar suas ideias em realidade
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#A1A1A1]" />
                <Input
                  type="text"
                  placeholder="Buscar por profissional ou serviço..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 h-14 bg-[#141414] border-[#262626] text-[#EAEAEA] placeholder:text-[#A1A1A1] focus:border-[#4F46E5] focus:ring-[#4F46E5] rounded-2xl text-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="sticky top-16 z-40 backdrop-blur-xl bg-[#0D0D0D]/95 border-b border-[#262626] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="flex-1 w-full lg:w-auto">
              <h2 className="text-sm font-medium text-[#A1A1A1] mb-3">Serviços</h2>
              <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />
            </div>

            <div className="w-full lg:w-auto">
              <h2 className="text-sm font-medium text-[#A1A1A1] mb-3">Ordenar por</h2>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full lg:w-[200px] bg-[#141414] border-[#262626] text-[#EAEAEA]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#141414] border-[#262626]">
                  <SelectItem value="popular" className="text-[#EAEAEA]">Mais populares</SelectItem>
                  <SelectItem value="rating" className="text-[#EAEAEA]">Melhor avaliados</SelectItem>
                  <SelectItem value="alfabetico" className="text-[#EAEAEA]">Ordem alfabética</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Professionals Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-[#EAEAEA] mb-2">
              {selectedCategory === "all" ? "Todos os profissionais" : `Profissionais de ${selectedCategory}`}
            </h2>
            <p className="text-[#A1A1A1]">{sortedProfessionals.length} profissionais encontrados</p>
          </div>
        </div>

        {sortedProfessionals.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProfessionals.map((professional) => (
              <ProfessionalCard key={professional.id} professional={professional} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-[#141414] rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-[#A1A1A1]" />
            </div>
            <h3 className="text-xl font-semibold text-[#EAEAEA] mb-2">Nenhum profissional encontrado</h3>
            <p className="text-[#A1A1A1]">Tente ajustar seus filtros ou busca</p>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] border-y border-[#262626] mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Pronto para começar seu projeto?
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Publique sua demanda gratuitamente e receba propostas de estudantes talentosos
          </p>
          <Button className="bg-white text-[#4F46E5] hover:bg-gray-100 gap-2 text-lg h-12 px-8">
            Cadastrar projeto
            <ArrowUpRight className="w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}