import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Calendar, DollarSign, Briefcase } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function DemandCard({ demand }) {
  return (
    <Card className="bg-[#141414] border-[#262626] card-hover group">
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <Badge
            variant="secondary"
            className="bg-[#4F46E5]/20 text-[#4F46E5] border-0"
          >
            <Briefcase className="w-3 h-3 mr-1" />
            {demand.category}
          </Badge>
          {demand.budget && (
            <div className="flex items-center gap-1 text-sm font-semibold text-[#00BFA6]">
              <DollarSign className="w-4 h-4" />
              {demand.budget}
            </div>
          )}
        </div>
        <CardTitle className="text-xl text-[#EAEAEA] group-hover:text-[#4F46E5] transition-colors">
          {demand.title}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-[#A1A1A1] mb-4 line-clamp-3">
          {demand.description}
        </p>

        <div className="flex items-center gap-4 text-xs text-[#A1A1A1] mb-4">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {demand.deadline}
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 bg-[#00BFA6] rounded-full"></span>
            {demand.proposals || 0} propostas
          </div>
        </div>

        {demand.skills && (
          <div className="flex flex-wrap gap-2 mb-4">
            {demand.skills.slice(0, 3).map((skill, index) => (
              <Badge
                key={index}
                variant="outline"
                className="border-[#262626] text-[#A1A1A1] text-xs"
              >
                {skill}
              </Badge>
            ))}
          </div>
        )}

        <Link to={createPageUrl(`DetalheDemanda?id=${demand.id}`)}>
          <Button className="w-full bg-[#4F46E5] hover:bg-[#4338CA] group-hover:glow-effect transition-all">
            Ver detalhes
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}