import { Sparkles, Monitor, ShieldCheck, ChevronRight, Zap, Target } from "lucide-react";
import Button from "../components/ui/Button";
import Card, { CardContent } from "../components/ui/Card";
import DashboardHeader from "../components/dashboard/DashboardHeader";

export default function MockInterviewPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-16">
      <DashboardHeader 
        title="Adaptive AI Simulation"
        subtitle="Practice high-fidelity technical and behavioral interviews with our neural evaluation engine."
        badge="Coming Soon"
        icon={Monitor}
      />

      <div className="animate-in fade-in duration-1000">
        <Card className="border-none shadow-premium bg-white overflow-hidden p-0">
          <div className="bg-text p-12 sm:p-20 text-center relative overflow-hidden group">
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand blur-[120px] rounded-full group-hover:scale-110 transition-transform duration-[3000ms]" />
              </div>
              
              <div className="relative z-10 space-y-10">
                  <div className="w-20 h-20 bg-brand/20 text-brand rounded-[2rem] flex items-center justify-center mx-auto border border-brand/30 shadow-2xl shadow-brand/20">
                      <Sparkles className="w-10 h-10" />
                  </div>
                  
                  <div className="space-y-4 max-w-2xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-heading tracking-tight leading-tight">
                        The Future of <span className="text-brand-light">Neural Practice</span> is Arriving
                    </h2>
                    <p className="text-white/60 text-base sm:text-lg leading-relaxed font-medium">
                        We're calibrating the adaptive questioning engine to provide industrial-grade simulations across 50+ technical domains.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button size="lg" className="h-14 px-10 shadow-xl shadow-brand/20" variant="primary">Join Waitlist</Button>
                      <Button variant="ghost" className="h-14 px-10 text-white/80 hover:text-white hover:bg-white/10" size="lg">Review Roadmap</Button>
                  </div>
              </div>
          </div>

          <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
              {[
                  { icon: Target, title: "Contextual Depth", desc: "AI adapts questions based on your unique career DNA and verified skills." },
                  { icon: Zap, title: "Real-time Feedback", desc: "Instant diagnostic of communication clarity, tone, and technical accuracy." },
                  { icon: ShieldCheck, title: "Integrity Score", desc: "Mock reports validated via proctoring signals for high-fidelity practice." }
              ].map((feat, i) => (
                  <div key={i} className="p-10 space-y-4 group hover:bg-surface-muted/30 transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-surface-muted border border-border flex items-center justify-center text-text-dim group-hover:bg-brand/10 group-hover:text-brand transition-all">
                          <feat.icon className="w-5 h-5" />
                      </div>
                      <h4 className="text-sm font-bold text-text font-heading">{feat.title}</h4>
                      <p className="text-xs text-text-muted leading-relaxed font-medium">{feat.desc}</p>
                  </div>
              ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
