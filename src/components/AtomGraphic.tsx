import React from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient as SvgLinearGradient,
  RadialGradient,
  Stop,
} from 'react-native-svg';

export function AtomLogo({ size = 22 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <G origin="16, 16">
        <Ellipse
          cx="16"
          cy="16"
          rx="12.5"
          ry="4.8"
          stroke="#F5C542"
          strokeWidth="1.7"
          fill="none"
          transform="rotate(30 16 16)"
        />
        <Ellipse
          cx="16"
          cy="16"
          rx="12.5"
          ry="4.8"
          stroke="#F5C542"
          strokeWidth="1.7"
          fill="none"
          transform="rotate(-30 16 16)"
        />
        <Ellipse
          cx="16"
          cy="16"
          rx="12.5"
          ry="4.8"
          stroke="#F5C542"
          strokeWidth="1.7"
          fill="none"
          transform="rotate(90 16 16)"
        />
        <Circle cx="16" cy="16" r="2.7" fill="#FACC15" />
      </G>
    </Svg>
  );
}

export function AtomGraphic({ size = 140 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 180 180">
      <Defs>
        <RadialGradient id="ambientGlow" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.45" />
          <Stop offset="55%" stopColor="#F59E0B" stopOpacity="0.14" />
          <Stop offset="100%" stopColor="#160B35" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="goldSphere" cx="35%" cy="35%" r="65%">
          <Stop offset="0%" stopColor="#FEF08A" />
          <Stop offset="55%" stopColor="#F59E0B" />
          <Stop offset="100%" stopColor="#B45309" />
        </RadialGradient>
        <RadialGradient id="purpleSphere" cx="35%" cy="35%" r="65%">
          <Stop offset="0%" stopColor="#DDD6FE" />
          <Stop offset="55%" stopColor="#7C3AED" />
          <Stop offset="100%" stopColor="#3B0764" />
        </RadialGradient>
        <SvgLinearGradient id="orbitGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#FDE047" stopOpacity="0.85" />
          <Stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.45" />
          <Stop offset="100%" stopColor="#F59E0B" stopOpacity="0.8" />
        </SvgLinearGradient>
      </Defs>

      {/* Soft cosmic aura */}
      <Circle cx="90" cy="90" r="85" fill="url(#ambientGlow)" />

      {/* Outer orbital rings */}
      <Ellipse
        cx="90"
        cy="90"
        rx="70"
        ry="27"
        stroke="url(#orbitGold)"
        strokeWidth="1.6"
        fill="none"
        transform="rotate(-28 90 90)"
      />
      <Ellipse
        cx="90"
        cy="90"
        rx="70"
        ry="27"
        stroke="url(#orbitGold)"
        strokeWidth="1.6"
        fill="none"
        transform="rotate(32 90 90)"
      />
      <Ellipse
        cx="90"
        cy="90"
        rx="66"
        ry="24"
        stroke="#A78BFA"
        strokeOpacity="0.55"
        strokeWidth="1.3"
        fill="none"
        transform="rotate(88 90 90)"
      />

      {/* Clustered 3D-style nucleus */}
      <Circle cx="82" cy="83" r="10.5" fill="url(#purpleSphere)" />
      <Circle cx="97" cy="84" r="10" fill="url(#goldSphere)" />
      <Circle cx="85" cy="97" r="10" fill="url(#goldSphere)" />
      <Circle cx="96" cy="96" r="10.5" fill="url(#purpleSphere)" />
      <Circle cx="90" cy="89" r="9.5" fill="url(#goldSphere)" />

      {/* Glowing electrons on orbits */}
      <Circle cx="36" cy="60" r="4.5" fill="#FDE047" />
      <Circle cx="36" cy="60" r="9" fill="#FDE047" fillOpacity="0.22" />

      <Circle cx="144" cy="122" r="4.5" fill="#FACC15" />
      <Circle cx="144" cy="122" r="9" fill="#FACC15" fillOpacity="0.22" />

      <Circle cx="86" cy="154" r="4" fill="#FDE047" />
      <Circle cx="86" cy="154" r="8" fill="#FDE047" fillOpacity="0.2" />
    </Svg>
  );
}
