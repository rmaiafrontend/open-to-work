import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft, MapPin, Star, Mail, Github, Linkedin, Globe, Briefcase, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/api/client";

export default function PerfilAluno() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const professionalId = searchParams.get("id");

  const { data: student, isLoading } = useQuery({
    queryKey: ["professional", professionalId],
    queryFn: () => apiClient.getProfessional(professionalId),
    enabled: !!professionalId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#4F46E5]" />
      </div>
    );
  }

  if (!student) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#EAEAEA] mb-2">Profissional não encontrado</h2>
          <Button onClick={() => navigate(createPageUrl("Home"))} className="mt-4">
            Voltar para home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Banner */}
      <div className="relative h-64 sm:h-80 overflow-hidden bg-gradient-to-br from-[#4F46E5]/20 to-[#7C3AED]/20">
        <img
          src={student.banner || "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=400&fit=crop"}
          alt="Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] to-transparent" />
        
        {/* Back Button */}
        <div className="absolute top-4 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button
            variant="ghost"
            onClick={() => window.history.length > 2 ? navigate(-1) : navigate(createPageUrl("Home"))}
            className="bg-[#141414]/80 backdrop-blur-sm gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="relative -mt-20 mb-8">
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-end">
            {/* Avatar */}
            <div className="w-32 h-32 rounded-3xl border-4 border-[#0D0D0D] overflow-hidden bg-[#262626] flex-shrink-0">
              <img
                src={student.avatar || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"}
                alt={student.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="flex-1">
              <h1 className="text-3xl sm:text-4xl font-bold text-[#EAEAEA] mb-2">
                {student.name}
              </h1>
              <p className="text-lg text-[#A1A1A1] mb-3">
                {[student.course, student.semester, student.university].filter(Boolean).join(" • ")}
              </p>

              <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex items-center gap-2 bg-[#141414] px-3 py-2 rounded-lg">
                  <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                  <span className="font-semibold">{student.rating || "5.0"}</span>
                  <span className="text-sm text-[#A1A1A1]">({student.reviews || 0} avaliações)</span>
                </div>
                
                <div className="flex items-center gap-2 bg-[#141414] px-3 py-2 rounded-lg">
                  <MapPin className="w-5 h-5 text-[#4F46E5]" />
                  <span className="text-sm">{student.location || "Não especificado"}</span>
                </div>
                <div className="flex items-center gap-2 bg-[#141414] px-3 py-2 rounded-lg">
                  <Briefcase className="w-5 h-5 text-[#00BFA6]" />
                  <span className="text-sm">{student.completedProjects || 0} projetos concluídos</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="bg-[#141414] border-[#262626] hover:bg-[#1A1A1A] hover:border-[#4F46E5] text-[#EAEAEA] hover:text-white"
                  onClick={() => student.social?.github && window.open(student.social.github, '_blank')}
                >
                  <Github className="w-5 h-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="bg-[#141414] border-[#262626] hover:bg-[#1A1A1A] hover:border-[#4F46E5] text-[#EAEAEA] hover:text-white"
                  onClick={() => student.social?.linkedin && window.open(student.social.linkedin, '_blank')}
                >
                  <Linkedin className="w-5 h-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="bg-[#141414] border-[#262626] hover:bg-[#1A1A1A] hover:border-[#4F46E5] text-[#EAEAEA] hover:text-white"
                  onClick={() => student.social?.portfolio && window.open(student.social.portfolio, '_blank')}
                >
                  <Globe className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Contact Button */}
            <Button className="bg-[#4F46E5] hover:bg-[#4338CA] gap-2 h-12 px-8 w-full sm:w-auto">
              <Mail className="w-5 h-5" />
              Contatar profissional
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 pb-12">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <Card className="bg-[#141414] border-[#262626]">
              <CardHeader>
                <CardTitle className="text-2xl text-[#EAEAEA]">Sobre mim</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#A1A1A1] leading-relaxed">{student.about || "Nenhuma descrição disponível."}</p>
              </CardContent>
            </Card>

            {/* Services */}
            <Card className="bg-[#141414] border-[#262626]">
              <CardHeader>
                <CardTitle className="text-2xl text-[#EAEAEA]">Serviços oferecidos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {student.services && student.services.length > 0 ? (
                  student.services.map((service, index) => (
                    <div key={index}>
                      {index > 0 && <Separator className="bg-[#262626] my-4" />}
                      <div>
                        <h3 className="text-lg font-semibold text-[#EAEAEA] mb-2">
                          {typeof service === 'string' ? service : service.title}
                        </h3>
                        {typeof service === 'object' && service.description && (
                          <p className="text-[#A1A1A1] mb-3">{service.description}</p>
                        )}
                        {typeof service === 'object' && (service.price || service.duration) && (
                          <div className="flex flex-wrap gap-4 text-sm">
                            {service.price && (
                              <div className="flex items-center gap-2 text-[#00BFA6] font-semibold">
                                {service.price}
                              </div>
                            )}
                            {service.duration && (
                              <div className="text-[#A1A1A1]">
                                Prazo: {service.duration}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-[#A1A1A1]">Nenhum serviço cadastrado.</p>
                )}
              </CardContent>
            </Card>

            {/* Portfolio */}
            <Card className="bg-[#141414] border-[#262626]">
              <CardHeader>
                <CardTitle className="text-2xl text-[#EAEAEA]">Portfólio</CardTitle>
              </CardHeader>
              <CardContent>
                {student.portfolio && student.portfolio.length > 0 ? (
                  <div className="grid grid-cols-2 gap-4">
                    {student.portfolio.map((img, index) => (
                      <div
                        key={index}
                        className="relative aspect-video rounded-xl overflow-hidden group cursor-pointer"
                      >
                        <img
                          src={typeof img === 'string' ? img : img.url || img}
                          alt={`Portfolio ${index + 1}`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[#A1A1A1]">Nenhum item no portfólio.</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card className="bg-[#141414] border-[#262626]">
              <CardHeader>
                <CardTitle className="text-xl text-[#EAEAEA]">Estatísticas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-[#A1A1A1] mb-1">Tempo de resposta</p>
                  <p className="text-2xl font-bold text-[#EAEAEA]">{student.responseTime || "2 horas"}</p>
                </div>
                <Separator className="bg-[#262626]" />
                <div>
                  <p className="text-sm text-[#A1A1A1] mb-1">Taxa de entrega</p>
                  <p className="text-2xl font-bold text-[#00BFA6]">{student.deliveryRate || "98%"}</p>
                </div>
                <Separator className="bg-[#262626]" />
                <div>
                  <p className="text-sm text-[#A1A1A1] mb-1">Clientes satisfeitos</p>
                  <p className="text-2xl font-bold text-[#EAEAEA]">{student.satisfiedClients || "40+"}</p>
                </div>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card className="bg-[#141414] border-[#262626]">
              <CardHeader>
                <CardTitle className="text-xl text-[#EAEAEA]">Habilidades</CardTitle>
              </CardHeader>
              <CardContent>
                {student.skills && student.skills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {student.skills.map((skill, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="bg-[#4F46E5]/20 text-[#4F46E5] border-0 hover:bg-[#4F46E5]/30"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-[#A1A1A1]">Nenhuma habilidade cadastrada.</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
