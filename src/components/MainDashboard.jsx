// src/components/MainDashboard.jsx
import React from 'react';
import GlassCard from './GlassCard';
import logoPL from '../assets/leagues/premierOne.png';
import estadioIMG from '../assets/mainIcons/estadio.png';
import posicionesIMG from '../assets/mainIcons/positions.png';
import managersIMG from '../assets/mainIcons/manager.png';
import teamsIMG from '../assets/mainIcons/teams.png';
import recordsIMG from '../assets/mainIcons/record.png';
import '../componentStyles/MainDashboard.css';

function MainDashboard() {
  return (
    <div className="dashboard-container">
      <header className="glass-card title-card">
        <img src={logoPL} alt="PL Logo" className="pl-logo" />
        <h1>PREMIER LEAGUE 24/25 SEASON</h1>
      </header>

      <main className="grid-container">
        <GlassCard title="Positions" className="item-a" image={posicionesIMG} />
        <GlassCard title="Teams" className="item-b" image={teamsIMG} />
        <GlassCard title="Records" className="item-c" image={recordsIMG} />
        <GlassCard title="Stadiums" className="item-d" image={estadioIMG} />
        <GlassCard title="Managers" className="item-e" image={managersIMG} />
      </main>
    </div>
  );
}

export default MainDashboard;