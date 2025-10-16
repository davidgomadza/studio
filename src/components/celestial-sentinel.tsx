'use client';

import { useState, useEffect, useTransition } from 'react';
import { runDetection } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { PlanetaryClock } from './planetary-clock';
import { DeflectorPlate } from './deflector-plate';
import { DefensiveFormation } from './defensive-formation';
import { ControlPanel } from './control-panel';

export type SystemStatus = 'idle' | 'detecting' | 'engaging' | 'disposing';

export default function CelestialSentinel() {
  const [status, setStatus] = useState<SystemStatus>('idle');
  const [detectionMessage, setDetectionMessage] = useState('Awaiting orders.');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  // Adjustable parameters
  const [rotationSpeed, setRotationSpeed] = useState(180);
  const [orbitalDistance, setOrbitalDistance] = useState(25);
  const [disposalAngle] = useState(333);

  const handleDetection = () => {
    if (status !== 'idle') return;

    setStatus('detecting');
    setDetectionMessage('Initiating scan for transenders and mits ajes...');

    startTransition(async () => {
      const result = await runDetection();
      
      if (result.includes('No transenders detected')) {
        setDetectionMessage(result);
        toast({
          title: 'Scan Complete',
          description: result,
        });
        setStatus('idle');
      } else {
        setDetectionMessage(`Threat Identified: ${result}. Engaging disposal protocol.`);
        toast({
          title: 'Threat Detected!',
          description: 'Engaging defensive formation.',
          variant: 'destructive',
        });
        setStatus('engaging');
      }
    });
  };

  useEffect(() => {
    if (status === 'engaging') {
      // Time for formation animation
      const engageTimer = setTimeout(() => {
        setStatus('disposing');
        setDetectionMessage('Formation complete. Ejecting threat to planetbin.');
      }, 2000);
      return () => clearTimeout(engageTimer);
    }
    if (status === 'disposing') {
        // Time for disposal animation
      const disposeTimer = setTimeout(() => {
        setStatus('idle');
        setDetectionMessage('Threat neutralized. System returning to idle.');
        toast({
            title: 'Success',
            description: 'Threat has been disposed of.',
          });
      }, 4000);
      return () => clearTimeout(disposeTimer);
    }
  }, [status, toast]);


  return (
    <div className="w-full h-full perspective-1000 flex items-center justify-center">
      <h1 className="absolute top-8 font-headline text-4xl md:text-6xl text-center tracking-widest uppercase text-primary-foreground/80 animate-pulse">
        Celestial Sentinel
      </h1>
      
      <DeflectorPlate rotationSpeed={rotationSpeed / 2}/>
      <PlanetaryClock rotationSpeed={rotationSpeed} orbitalDistance={orbitalDistance} />
      <DefensiveFormation status={status} disposalAngle={disposalAngle}/>

      <ControlPanel
        rotationSpeed={rotationSpeed}
        setRotationSpeed={setRotationSpeed}
        orbitalDistance={orbitalDistance}
        setOrbitalDistance={setOrbitalDistance}
        onDetect={handleDetection}
        isDetecting={isPending || status === 'detecting'}
        status={status}
        detectionMessage={detectionMessage}
      />
    </div>
  );
}
