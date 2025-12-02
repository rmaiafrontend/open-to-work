import React from "react";
import { Button } from "@/components/ui/button";
import { Code, Palette, Smartphone, Video, Globe, Megaphone } from "lucide-react";

const categories = [
  { id: "all", name: "Todos", icon: null },
  { id: "desenvolvimento", name: "Desenvolvimento", icon: Code },
  { id: "design", name: "Design", icon: Palette },
  { id: "web-design", name: "Web Design", icon: Globe },
  { id: "edicao-video", name: "Edição de Vídeo", icon: Video },
  { id: "social-media", name: "Social Media", icon: Megaphone },
  { id: "app-mobile", name: "App Mobile", icon: Smartphone },
];

export default function CategoryFilter({ selected, onSelect }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category) => {
        const Icon = category.icon;
        const isSelected = selected === category.id;
        
        return (
          <Button
            key={category.id}
            variant={isSelected ? "default" : "outline"}
            onClick={() => onSelect(category.id)}
            className={`flex-shrink-0 gap-2 ${
              isSelected
                ? "bg-[#4F46E5] hover:bg-[#4338CA] border-0 text-white"
                : "bg-[#141414] border-[#262626] hover:bg-[#1A1A1A] hover:border-[#4F46E5]/50 text-[#EAEAEA] hover:text-white"
            }`}
          >
            {Icon && <Icon className="w-4 h-4" />}
            {category.name}
          </Button>
        );
      })}
    </div>
  );
}