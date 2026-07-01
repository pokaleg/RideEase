// src/components/dashboard/TeamSection.tsx
"use client";

import { Card } from "@nextui-org/react";
import { Github } from "lucide-react";
import { teamMembers } from "@/data/team";

export function TeamSection() {
  return (
    <div className="w-full py-20">
      <div className="text-center mb-16">
        <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-2">The Crew</p>
        <h2 className="text-3xl font-bold text-white mb-3">Meet Our Team</h2>
        <p className="text-slate-400">The awesome people behind RideEase</p>
      </div>
      <div className="max-w-7xl mx-auto px-4">
        {/* Top row */}
        <div className="flex justify-center gap-8 mb-8">
          {teamMembers.slice(0, 2).map((member, index) => (
            <Card
              key={index}
              className="w-[300px] glass border border-white/5 hover:border-primary/30 hover:scale-[1.03] transition-all duration-300"
              >
              <div className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-accent mx-auto mb-4 flex items-center justify-center text-white font-bold text-lg">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-lg font-bold text-white">
                  {member.name}
                </h3>
                <p className="text-accent text-sm font-medium mb-3">{member.role}</p>
                <p className="text-slate-400 text-sm mb-4">{member.description}</p>
                <div className="flex items-center justify-center gap-2 text-slate-500 hover:text-accent transition-colors">
                  <Github className="w-4 h-4" />
                  <span className="text-sm">GitHub Profile</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
        {/* Bottom row */}
        <div className="flex justify-center gap-8">
          {teamMembers.slice(2, 5).map((member, index) => (
            <Card
              key={index}
              className="w-[300px] glass border border-white/5 hover:border-primary/30 hover:scale-[1.03] transition-all duration-300"
             >
              <div className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-accent mx-auto mb-4 flex items-center justify-center text-white font-bold text-lg">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-lg font-bold text-white">
                  {member.name}
                </h3>
                <p className="text-accent text-sm font-medium mb-3">{member.role}</p>
                <p className="text-slate-400 text-sm mb-4">{member.description}</p>
                <div className="flex items-center justify-center gap-2 text-slate-500 hover:text-accent transition-colors">
                  <Github className="w-4 h-4" />
                  <span className="text-sm">GitHub Profile</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TeamSection;
