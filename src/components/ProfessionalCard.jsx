import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Star, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function ProfessionalCard({ professional }) {
  return (
    <Card className="bg-[#141414] border-[#262626] overflow-visible card-hover group h-full flex flex-col relative">
      {/* Banner Container */}
      <div className="relative h-40">
        {/* Banner Image - with overflow hidden for zoom effect */}
        <div className="absolute inset-0 overflow-hidden rounded-t-xl bg-gradient-to-br from-[#4F46E5]/20 to-[#7C3AED]/20">
          {professional.banner ?
          <img
            src={professional.banner}
            alt={professional.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" /> :


          <div className="w-full h-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] opacity-20" />
          }
        </div>
        
        {/* Avatar - outside overflow-hidden container */}
        <div className="absolute -bottom-10 left-6 z-50">
          <div className="w-20 h-20 rounded-2xl border-4 border-[#141414] overflow-hidden bg-[#262626] shadow-xl">
            {professional.avatar ?
            <img
              src={professional.avatar}
              alt={professional.name}
              className="w-full h-full object-cover" /> :


            <div className="w-full h-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white text-2xl font-bold">
                {professional.name.charAt(0)}
              </div>
            }
          </div>
        </div>
      </div>

      <CardContent className="pt-14 px-6 pb-6 flex-1 flex flex-col relative z-10">
        {/* Name and Rating */}
        <div className="flex items-start justify-between mb-1">
          <h3 className="text-lg font-semibold text-[#EAEAEA] group-hover:text-[#4F46E5] transition-colors pr-2">
            {professional.name}
          </h3>
          <div className="flex items-center gap-1 bg-[#1A1A1A] px-2 py-1 rounded-lg flex-shrink-0 h-fit">
            <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
            <span className="text-slate-100 text-sm font-medium">{professional.rating}</span>
            <span className="text-xs text-[#A1A1A1]">({professional.reviews})</span>
          </div>
        </div>
        <p className="text-sm text-[#A1A1A1] mb-3 w-full block">
          {[professional.course, professional.semester, professional.university].filter(Boolean).join(" • ")}
        </p>

        {/* Services */}
        <div className="flex flex-wrap gap-2 mb-4">
          {professional.services && professional.services.slice(0, 3).map((service, index) => {
            const serviceText = typeof service === 'string' ? service : service.title || service;
            return (
              <Badge
                key={index}
                variant="secondary"
                className="bg-[#1A1A1A] hover:bg-[#4F46E5]/20 text-[#EAEAEA] border-0">
                {serviceText}
              </Badge>
            );
          })}
          {professional.services && professional.services.length > 3 &&
            <Badge variant="secondary" className="bg-[#1A1A1A] text-[#A1A1A1] border-0">
              +{professional.services.length - 3}
            </Badge>
          }
        </div>

        {/* Description */}
        <div className="h-[4.5rem] mb-4 overflow-hidden">
          <p className="text-sm text-[#A1A1A1] line-clamp-3">
             {professional.about || professional.description || "Sem descrição disponível."}
          </p>
        </div>

        <div className="mt-auto">
          {/* Location */}
          {professional.location &&
          <div className="flex items-center gap-1 text-xs text-[#A1A1A1] mb-4">
              <MapPin className="w-3 h-3" />
              {professional.location}
            </div>
          }

          {/* Action Button */}
          <Link to={createPageUrl(`PerfilAluno?id=${professional.id}`)}>
            <Button className="w-full bg-[#4F46E5] hover:bg-[#4338CA] group-hover:glow-effect transition-all">
              Ver perfil
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>);

}