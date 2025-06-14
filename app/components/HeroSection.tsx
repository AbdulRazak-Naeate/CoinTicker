'use client';

import { Badge, RocketIcon, Sparkles, User2 } from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';

interface DashboardHeroProps {
  username: string;
  plan: 'free' | 'pro' | 'enterprise';
}

export default function HeroSection({ username, plan }: DashboardHeroProps) {
  return (
    <section className="w-full rounded-2xl bg-gradient-to-br from-muted/40 to-background border shadow-sm p-6 mb-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Welcome back, <span className="text-primary">{username}</span> 👋
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Here&apos;s what&apos;s happening with your API account today.
          </p>
          <div className="mt-4 flex items-center gap-2">
            <Badge  className="text-sm px-3 py-1">
              <User2 className="w-4 h-4 mr-1" /> {plan.toUpperCase()} Plan
            </Badge>
            {plan === 'free' && (
              <Button size="sm" className="ml-2" variant="secondary">
                <RocketIcon className="w-4 h-4 mr-1" />
                Upgrade Plan
              </Button>
            )}
          </div>
        </div>

        <div className="flex flex-col items-start md:items-end gap-2">
          <p className="text-sm text-muted-foreground">Need a new API key?</p>
          <Button size="sm" className="bg-secondary text-white">
            <div className="flex items-center gap-1">
              <Sparkles className="w-4 h-4" />
              <Link href="/apikey">Generate API Key</Link>
            </div>
          </Button>
        </div>
      </div>
    </section>
  );
}
