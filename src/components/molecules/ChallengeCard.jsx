import React from "react";
import {Clock, ArrowRight} from "lucide-react";
import Badge from "../atoms/Badge";
import Button from "../atoms/Button";

const ChallengeCard = ({title, description, onBegin}) => {
  return (
    <section className="bg-brand-card border border-black/5 rounded-fame-xl p-6 sm:p-8 relative overflow-hidden group">
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="max-w-md">
          <Badge icon={Clock} className="mb-4">
            Recommended Practice
          </Badge>
          <h2 className="text-2xl font-bold mb-3">{title}</h2>
          <p className="text-brand-muted font-medium text-sm leading-relaxed">
            {description}
          </p>
        </div>
        <Button onClick={onBegin} iconRight={ArrowRight}>
          Begin Module
        </Button>
      </div>
    </section>
  );
};

export default ChallengeCard;
