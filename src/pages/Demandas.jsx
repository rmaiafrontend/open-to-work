import { useState } from "react";
import { Search, Filter, Briefcase, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DemandCard from "../components/DemandCard";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/api/client";

export default function Demandas() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("recentes");

  const { data: demands = [], isLoading } = useQuery({
    queryKey: ["demands"],
    queryFn: () => apiClient.getDemands(),
  });

  const filteredDemands = demands.filter((demand) => {
    const matchesSearch = 
      demand.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      demand.description?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = 
      selectedCategory === "all" || 
      demand.category?.toLowerCase() === selectedCategory.toLowerCase();
    
    return matchesSearch && matchesCategory;
  });

  const sortedDemands = [...filteredDemands].sort((a, b) => {
    if (sortBy === "propostas") return (b.proposals || 0) - (a.proposals || 0);
    if (sortBy === "budget") {
      const budgetA = parseInt((a.budget || "").replace(/[^\d]/g, "")) || 0;
      const budgetB = parseInt((b.budget || "").replace(/[^\d]/g, "")) || 0;
      return budgetB - budgetA;
    }
    return 0; // recentes (mantém ordem original)
  });

  const categories = [
    "all",
    "Desenvolvimento Web",
    "Desenvolvimento Mobile",
    "Design",
    "Edição de Vídeo",
    "Social Media",
    "Automação",
  ];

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
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920')] opacity-5 bg-cover bg-center" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-[#00BFA6]/10 border border-[#00BFA6]/20 rounded-full px-4 py-2 mb-6">
              <Briefcase className="w-4 h-4 text-[#00BFA6]" />
              <span className="text-sm text-[#00BFA6] font-medium">{demands.length} projetos ativos</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-[#EAEAEA] to-[#A1A1A1] bg-clip-text text-transparent">
              Encontre seu próximo<br />projeto ideal
            </h1>
            
            <p className="text-lg sm:text-xl text-[#A1A1A1] max-w-2xl mx-auto mb-10">
              Explore oportunidades reais de freelance e comece a construir seu portfólio
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#A1A1A1]" />
                <Input
                  type="text"
                  placeholder="Buscar projetos..."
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
            <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full">
              <div className="flex-1">
                <h2 className="text-sm font-medium text-[#A1A1A1] mb-3">Categoria</h2>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full bg-[#141414] border-[#262626] text-[#EAEAEA]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#141414] border-[#262626]">
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat} className="text-[#EAEAEA]">
                        {cat === "all" ? "Todas as categorias" : cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1">
                <h2 className="text-sm font-medium text-[#A1A1A1] mb-3">Ordenar por</h2>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full bg-[#141414] border-[#262626] text-[#EAEAEA]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#141414] border-[#262626]">
                    <SelectItem value="recentes" className="text-[#EAEAEA]">Mais recentes</SelectItem>
                    <SelectItem value="propostas" className="text-[#EAEAEA]">Mais propostas</SelectItem>
                    <SelectItem value="budget" className="text-[#EAEAEA]">Maior orçamento</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demands Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-[#EAEAEA] mb-2">
              Projetos disponíveis
            </h2>
            <p className="text-[#A1A1A1]">{sortedDemands.length} projetos encontrados</p>
          </div>
        </div>

        {sortedDemands.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedDemands.map((demand) => (
              <DemandCard key={demand.id} demand={demand} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-[#141414] rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="w-8 h-8 text-[#A1A1A1]" />
            </div>
            <h3 className="text-xl font-semibold text-[#EAEAEA] mb-2">Nenhum projeto encontrado</h3>
            <p className="text-[#A1A1A1]">Tente ajustar seus filtros ou busca</p>
          </div>
        )}
      </section>
    </div>
  );
}