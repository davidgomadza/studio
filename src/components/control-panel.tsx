'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Zap, CircleDot, Dna, Hourglass } from 'lucide-react';
import type { SystemStatus } from './celestial-sentinel';

type ControlPanelProps = {
  rotationSpeed: number;
  setRotationSpeed: (value: number) => void;
  orbitalDistance: number;
  setOrbitalDistance: (value: number) => void;
  onDetect: () => void;
  isDetecting: boolean;
  status: SystemStatus;
  detectionMessage: string;
};

const statusConfig = {
    idle: { icon: <Hourglass className="text-blue-400" />, text: 'System Idle', color: 'text-blue-400' },
    detecting: { icon: <Dna className="text-yellow-400 animate-spin" />, text: 'Scanning...', color: 'text-yellow-400' },
    engaging: { icon: <CircleDot className="text-orange-400 animate-ping" />, text: 'Threat Engaged', color: 'text-orange-400' },
    disposing: { icon: <Zap className="text-red-500" />, text: 'Disposing Threat', color: 'text-red-500' },
};

export function ControlPanel({
  rotationSpeed,
  setRotationSpeed,
  orbitalDistance,
  setOrbitalDistance,
  onDetect,
  isDetecting,
  status,
  detectionMessage,
}: ControlPanelProps) {
  const { icon, text, color } = statusConfig[status];

  return (
    <Card className="fixed bottom-4 right-4 w-80 shadow-2xl shadow-primary/20 bg-card/80 backdrop-blur-sm border-primary/30">
      <CardHeader>
        <CardTitle className="font-headline text-xl flex items-center gap-2">
          System Control
        </CardTitle>
        <CardDescription>Adjust celestial defense parameters.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label htmlFor="rotation-speed">Clock Rotation Speed ({rotationSpeed}s)</Label>
          <Slider
            id="rotation-speed"
            min={10}
            max={300}
            step={10}
            value={[rotationSpeed]}
            onValueChange={([val]) => setRotationSpeed(val)}
          />
        </div>
        <div className="space-y-3">
          <Label htmlFor="orbital-distance">Orbital Distance ({orbitalDistance}vmin)</Label>
          <Slider
            id="orbital-distance"
            min={15}
            max={40}
            step={1}
            value={[orbitalDistance]}
            onValueChange={([val]) => setOrbitalDistance(val)}
          />
        </div>

        <div className="p-3 rounded-md bg-background/50 border border-border">
          <div className="flex items-center gap-3 mb-2">
            <span className="relative flex h-3 w-3">
              {icon}
            </span>
            <p className={`font-semibold ${color}`}>{text}</p>
          </div>
          <p className="text-xs text-muted-foreground h-8">{detectionMessage}</p>
        </div>

        <Button onClick={onDetect} disabled={isDetecting} className="w-full font-bold">
          <Zap className="mr-2 h-4 w-4" />
          {isDetecting ? 'Scanning...' : 'Detect Threats'}
        </Button>
      </CardContent>
    </Card>
  );
}
