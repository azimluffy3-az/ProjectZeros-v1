
'use client';

import { Button } from '@/components/ui/button';

export function HeroSection() {
  const handleScrollToPlaybook = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const playbookSection = document.getElementById('playbook');
    if (playbookSection) {
      playbookSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <section className="relative w-full py-20 md:py-32 lg:py-40 bg-gradient-to-br from-primary/20 via-background to-background">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          Welcome to Zeros Journey
        </h1>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-6">
          A launchpad for ambitious tech talent. We provide the structure, you bring the drive.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" onClick={handleScrollToPlaybook}>
            Begin Your Journey
          </Button>
        </div>
      </div>
    </section>
  );
}
