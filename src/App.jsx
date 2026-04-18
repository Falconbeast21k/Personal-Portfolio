import React from 'react';
import { Layout } from './components/Layout';
import { HeroSection } from './sections/HeroSection';
import { PersonnelDossier } from './sections/PersonnelDossier';
import { SystemSpecs } from './sections/SystemSpecs';
import { MissionLog } from './sections/MissionLog';
import { SystemTimeline } from './sections/SystemTimeline';
import { CommunicationConsole } from './sections/CommunicationConsole';

function App() {
  return (
    <Layout>
      <HeroSection />
      <PersonnelDossier />
      <SystemSpecs />
      <MissionLog />
      <SystemTimeline />
      <CommunicationConsole />
    </Layout>
  );
}

export default App;
