import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { MapPin, Navigation, Compass, ShieldCheck } from 'lucide-react';
import { COLORS } from '../constants';

export const MapSimulator: React.FC = () => {
  const { 
    theme, 
    mapCenter, 
    nearbyDrivers, 
    activeRequest, 
    assignedDriver,
    userCoords
  } = useApp();

  const [rotationAngle, setRotationAngle] = useState(0);

  // Slowly rotate the compass card for realism
  useEffect(() => {
    const t = setInterval(() => {
      setRotationAngle(prev => (prev + 0.5) % 360);
    }, 100);
    return () => clearInterval(t);
  }, []);

  // Determine positions relative to a simulated 300x300 grid center
  const centerGridX = 150;
  const centerGridY = 150;

  // Let's map driver offsets mathematically to SVG coordinates
  const getDriverCoordinates = (driverId: string, lat: number, lng: number) => {
    // scale coordinates offset
    const scaleFactorLat = 18000;
    const scaleFactorLng = 16000;

    const latOffset = lat - mapCenter.latitude;
    const lngOffset = lng - mapCenter.longitude;

    // Calculate grid X/Y positions
    const x = centerGridX + (lngOffset * scaleFactorLng);
    const y = centerGridY - (latOffset * scaleFactorLat); // inverse Y in screen spaces

    return { x: Math.max(15, Math.min(285, x)), y: Math.max(15, Math.min(285, y)) };
  };

  const getVehicleColor = (type: string) => {
    if (type === 'aboboyaa') return COLORS.primary.light;
    if (type === 'truck') return '#F59E0B'; // Amber
    return '#3B82F6'; // Info blue
  };

  // Map background colors based on dark/light
  const isDark = theme === 'dark';
  const bgColor = isDark ? '#121F17' : '#DEE2D6';
  const gridLineColor = isDark ? 'rgba(45, 51, 47, 0.4)' : '#CFD4C5';
  const roadColor = isDark ? '#1A2A20' : '#F9FAF7';
  
  return (
    <div className={`relative w-full h-full min-h-[290px] rounded-2xl overflow-hidden shadow-inner border transition-all duration-300 ${isDark ? 'border-[#2D332F] bg-[#14221A]' : 'border-[#E8ECE0] bg-[#F9FAF7]'}`}>
      
      {/* Dynamic Vector/SVG Map Background Grid */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke={gridLineColor} strokeWidth="1" />
          </pattern>
        </defs>

        {/* Base Grid */}
        <rect width="100%" height="100%" fill={bgColor} />
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Simulated Streets (Accra-style intersections) */}
        <g stroke={roadColor} strokeWidth="16" strokeLinecap="round" opacity="0.9">
          {/* Main Highway */}
          <line x1="0" y1="80" x2="300" y2="280" />
          {/* Ring Road */}
          <line x1="40" y1="0" x2="260" y2="300" />
          {/* Oxford Street alignment */}
          <line x1="0" y1="200" x2="300" y2="70" />
          {/* Small lane */}
          <line x1="150" y1="0" x2="150" y2="300" />
        </g>

        {/* Dotted Inner road centers */}
        <g stroke={isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'} strokeWidth="1" strokeDasharray="3,3">
          <line x1="0" y1="80" x2="300" y2="280" />
          <line x1="40" y1="0" x2="260" y2="300" />
          <line x1="0" y1="200" x2="300" y2="70" />
          <line x1="150" y1="0" x2="150" y2="300" />
        </g>

        {/* Eco-Hub recycling center representation */}
        <g transform="translate(45, 60)" className="cursor-pointer">
          <circle cx="0" cy="0" r="14" fill="#006B3F" opacity="0.2" className="animate-ping" style={{ animationDuration: '3s' }} />
          <circle cx="0" cy="0" r="9" fill="#006B3F" stroke="#FFFFFF" strokeWidth="2" />
          <text x="14" y="4" fontSize="9" fontWeight="bold" fill={isDark ? '#E5E7EB' : '#006B3F'} className="font-sans font-mono tracking-tight">EcoHub-Osu</text>
        </g>

        {/* Route guidelines if matching is active */}
        {assignedDriver && activeRequest && (
          <g>
            {/* Draw active dotted route from assigned driver to user */}
            <path
              id="route-path-guideline"
              d={`M ${getDriverCoordinates(assignedDriver.id, assignedDriver.latitude, assignedDriver.longitude).x} 
                  ${getDriverCoordinates(assignedDriver.id, assignedDriver.latitude, assignedDriver.longitude).y} 
                  L ${centerGridX} ${centerGridY}`}
              fill="none"
              stroke="#006B3F"
              strokeWidth="3"
              strokeDasharray="6,4"
              className="stroke-[#006B3F]"
            />
            {/* Pulsing route line glows in dark mode */}
            {isDark && (
              <path
                id="route-glow-guideline"
                d={`M ${getDriverCoordinates(assignedDriver.id, assignedDriver.latitude, assignedDriver.longitude).x} 
                    ${getDriverCoordinates(assignedDriver.id, assignedDriver.latitude, assignedDriver.longitude).y} 
                    L ${centerGridX} ${centerGridY}`}
                fill="none"
                stroke="#006B3F"
                strokeWidth="6"
                opacity="0.25"
              />
            )}
          </g>
        )}

        {/* User / Pickup Location Anchor Center point */}
        <g transform={`translate(${centerGridX}, ${centerGridY})`}>
          {/* Pulse ring indicating GPS search or active pickup */}
          <circle 
            cx="0" 
            cy="0" 
            r="16" 
            fill="#006B3F" 
            opacity="0.3" 
            className="animate-ping" 
            style={{ animationDuration: '2s' }} 
          />
          <circle cx="0" cy="0" r="7" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>

        {/* Draw nearby drivers pins representation */}
        {!assignedDriver && nearbyDrivers.map(dr => {
          const { x, y } = getDriverCoordinates(dr.id, dr.latitude, dr.longitude);
          const color = getVehicleColor(dr.vehicleType);
          return (
            <g key={dr.id} transform={`translate(${x}, ${y})`} className="transition-all duration-300">
              <circle cx="0" cy="0" r="12" fill={color} opacity="0.15" />
              <rect x="-8" y="-8" width="16" height="16" rx="4" fill={color} stroke="#FFFFFF" strokeWidth="1" className="shadow-lg" />
              {/* Short vehicle symbol inside */}
              <text x="-5" y="4" fontSize="8" fontWeight="black" fill="#FFFFFF" className="font-mono">
                {dr.vehicleType === 'aboboyaa' ? '🚲' : '🚛'}
              </text>
            </g>
          );
        })}

        {/* Draw ONLY assigned driver representation (detailed and moving style) */}
        {assignedDriver && (
          (() => {
            const { x, y } = getDriverCoordinates(assignedDriver.id, assignedDriver.latitude, assignedDriver.longitude);
            return (
              <g transform={`translate(${x}, ${y})`} className="transition-all duration-100 ease-out">
                {/* Large glow */}
                <circle cx="0" cy="0" r="20" fill="#006B3F" opacity="0.2" className="animate-pulse" />
                <path d="M-12 -12 H12 V12 H-12 Z" fill="none" />
                
                {/* Eco vehicle body drawing */}
                <g transform="scale(0.85)">
                  {/* Base frame */}
                  <rect x="-14" y="-10" width="28" height="20" rx="4" fill={getVehicleColor(assignedDriver.vehicleType)} stroke="#FFFFFF" strokeWidth="2" />
                  {/* Wheel designs */}
                  <rect x="-11" y="-12" width="6" height="3" fill="#000" rx="1" />
                  <rect x="5" y="-12" width="6" height="3" fill="#000" rx="1" />
                  <rect x="-11" y="9" width="6" height="3" fill="#000" rx="1" />
                  <rect x="5" y="9" width="6" height="3" fill="#000" rx="1" />
                  {/* Label tag */}
                  <rect x="-10" y="-4" width="20" height="8" rx="2" fill="#FFFFFF" opacity="0.9" />
                  <text x="-9" y="3" fontSize="6.5" fontWeight="bold" fill="#000000" className="font-mono">
                    {assignedDriver.vehicleType === 'aboboyaa' ? '🚲BORLA' : 'Kia-🚚'}
                  </text>
                </g>
              </g>
            );
          })()
        )}
      </svg>

      {/* Map Labels Overlays (Gives highly realistic Ghana experience) */}
      <div className="absolute top-3 left-3 flex flex-col items-start gap-1">
        <div className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-tight shadow-sm flex items-center gap-1.5 transition-colors ${isDark ? 'bg-gray-800 text-gray-200 border border-gray-700' : 'bg-white text-[#006B3F] border border-[#E8ECE0]'}`}>
          <div className="w-1.5 h-1.5 rounded-full bg-[#006B3F] animate-pulse" />
          {mapCenter.name.split(',')[0]}
        </div>
      </div>

      <div className="absolute bottom-3 right-3 flex items-center gap-2">
        {/* Safe security tag */}
        <div className="px-2 py-1 rounded bg-black/60 text-white text-[9px] font-mono flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-emerald-400" />
          <span>Secured Live-GPS</span>
        </div>

        {/* Visual Simulated Mock UI Controls */}
        <button 
          id="map-recalibrate-gps"
          onClick={() => alert(`Map Centering: Recalibrating GPS tracking around ${mapCenter.name}`)}
          className={`p-1.5 rounded-full shadow-md backdrop-blur-sm transition-colors active:scale-95 cursor-pointer ${isDark ? 'bg-gray-800 text-[#006B3F] border border-gray-700 hover:bg-gray-700' : 'bg-white text-[#006B3F] border border-[#E8ECE0] hover:bg-[#F4F6F0]'}`}
        >
          <Compass className="w-4 h-4" style={{ transform: `rotate(${rotationAngle}deg)` }} />
        </button>
      </div>

      {/* Floating Directions Guide when matched */}
      {assignedDriver && (
        <div className="absolute top-3 right-3 animate-fade-in">
          <div className="bg-[#006B3F] text-white px-2 py-1 rounded shadow text-[9px] font-bold flex items-center gap-1">
            <Navigation className="w-3 h-3 animate-bounce" />
            <span>Driver Navigating</span>
          </div>
        </div>
      )}
    </div>
  );
};
