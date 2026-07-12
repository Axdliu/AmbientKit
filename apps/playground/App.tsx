import React, { useState } from 'react';
import { FlatList, Platform, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  AuroraBackground,
  MagicBackground,
  ParticleField,
  Fireflies,
  WaterRipple,
  GlowButton,
  GlassCard,
  FloatingOrb,
  AnimatedBorder,
  MagicCircle,
  EnergyProgress,
  ConstellationView,
  WeatherTransition,
  PremiumLoader,
  Confetti,
  SparkleTrail,
  LightRay,
  Meteor,
  FloatingDust,
  configureAmbientKit,
  palettes,
} from 'ambient-kit';

configureAmbientKit({ defaultIntensity: 0.8 });

type DemoId =
  | 'aurora'
  | 'magic'
  | 'particles'
  | 'fireflies'
  | 'ripple'
  | 'glow-button'
  | 'glass-card'
  | 'floating-orb'
  | 'animated-border'
  | 'magic-circle'
  | 'energy-progress'
  | 'constellation'
  | 'weather'
  | 'loader'
  | 'confetti'
  | 'sparkle-trail'
  | 'light-ray'
  | 'meteor'
  | 'floating-dust';

const DEMOS: { id: DemoId; title: string; category: string }[] = [
  { id: 'aurora', title: 'Aurora Background', category: 'Backgrounds' },
  { id: 'magic', title: 'Magic Background', category: 'Backgrounds' },
  { id: 'weather', title: 'Weather Transition', category: 'Backgrounds' },
  { id: 'particles', title: 'Particle Field', category: 'Particles' },
  { id: 'fireflies', title: 'Fireflies', category: 'Particles' },
  { id: 'floating-dust', title: 'Floating Dust', category: 'Particles' },
  { id: 'ripple', title: 'Water Ripple', category: 'Effects' },
  { id: 'confetti', title: 'Confetti', category: 'Effects' },
  { id: 'sparkle-trail', title: 'Sparkle Trail', category: 'Effects' },
  { id: 'light-ray', title: 'Light Ray', category: 'Effects' },
  { id: 'meteor', title: 'Meteor', category: 'Effects' },
  { id: 'glow-button', title: 'Glow Button', category: 'UI' },
  { id: 'glass-card', title: 'Glass Card', category: 'UI' },
  { id: 'animated-border', title: 'Animated Border', category: 'UI' },
  { id: 'floating-orb', title: 'Floating Orb', category: 'Decorative' },
  { id: 'magic-circle', title: 'Magic Circle', category: 'Decorative' },
  { id: 'energy-progress', title: 'Energy Progress', category: 'Data' },
  { id: 'constellation', title: 'Constellation View', category: 'Data' },
  { id: 'loader', title: 'Premium Loader', category: 'Loaders' },
];

function DemoScreen({ id, onBack }: { id: DemoId; onBack: () => void }) {
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [weather, setWeather] = useState<'sunny' | 'cloudy' | 'rainy' | 'stormy' | 'snowy'>(
    'sunny'
  );
  const [progress, setProgress] = useState(0.65);

  const renderDemo = () => {
    switch (id) {
      case 'aurora':
        return (
          <AuroraBackground>
            <DemoOverlay title="Aurora Background" subtitle="Meditation · Sleep · Cosmic" />
          </AuroraBackground>
        );
      case 'magic':
        return (
          <MagicBackground>
            <DemoOverlay title="Magic Background" subtitle="AI · Storytelling · Fantasy" />
          </MagicBackground>
        );
      case 'particles':
        return (
          <MagicBackground intensity={0.5}>
            <ParticleField count={80} />
            <DemoOverlay title="Particle Field" subtitle="Atmospheric depth overlay" />
          </MagicBackground>
        );
      case 'fireflies':
        return (
          <AuroraBackground colors={palettes.forest} intensity={0.6}>
            <Fireflies count={25} />
            <DemoOverlay title="Fireflies" subtitle="Evening · Nature · Wellness" />
          </AuroraBackground>
        );
      case 'ripple':
        return (
          <AuroraBackground colors={palettes.ocean}>
            <WaterRipple />
            <DemoOverlay title="Water Ripple" subtitle="Tap anywhere to ripple" />
          </AuroraBackground>
        );
      case 'glow-button':
        return (
          <MagicBackground>
            <View style={styles.centered}>
              <GlowButton label="Begin Session" onPress={() => {}} />
            </View>
          </MagicBackground>
        );
      case 'glass-card':
        return (
          <AuroraBackground>
            <View style={styles.centered}>
              <GlassCard style={{ width: 280 }}>
                <Text style={styles.cardTitle}>Glass Card</Text>
                <Text style={styles.cardBody}>
                  Frosted surfaces for premium, layered interfaces.
                </Text>
              </GlassCard>
            </View>
          </AuroraBackground>
        );
      case 'floating-orb':
        return (
          <MagicBackground>
            <FloatingOrb />
            <DemoOverlay title="Floating Orb" subtitle="Gentle luminous drift" />
          </MagicBackground>
        );
      case 'animated-border':
        return (
          <MagicBackground>
            <View style={styles.centered}>
              <AnimatedBorder style={{ width: 280 }}>
                <GlassCard>
                  <Text style={styles.cardTitle}>Animated Border</Text>
                  <Text style={styles.cardBody}>Gradient border shimmer</Text>
                </GlassCard>
              </AnimatedBorder>
            </View>
          </MagicBackground>
        );
      case 'magic-circle':
        return (
          <MagicBackground>
            <MagicCircle />
            <DemoOverlay title="Magic Circle" subtitle="Mystical ritual UI" />
          </MagicBackground>
        );
      case 'energy-progress':
        return (
          <MagicBackground>
            <View style={styles.centered}>
              <GlassCard style={{ width: 300 }}>
                <Text style={styles.cardTitle}>Energy Progress</Text>
                <EnergyProgress progress={progress} style={{ marginTop: 16 }} />
                <View style={styles.row}>
                  <GlowButton label="−" onPress={() => setProgress((p) => Math.max(0, p - 0.1))} />
                  <GlowButton label="+" onPress={() => setProgress((p) => Math.min(1, p + 0.1))} />
                </View>
              </GlassCard>
            </View>
          </MagicBackground>
        );
      case 'constellation':
        return (
          <MagicBackground colors={palettes.midnight}>
            <ConstellationView starCount={25} />
            <DemoOverlay title="Constellation View" subtitle="Astronomy · Navigation" />
          </MagicBackground>
        );
      case 'weather':
        return (
          <WeatherTransition condition={weather}>
            <View style={styles.weatherControls}>
              {(['sunny', 'cloudy', 'rainy', 'stormy', 'snowy'] as const).map((w) => (
                <Pressable
                  key={w}
                  style={[styles.weatherPill, weather === w && styles.weatherPillActive]}
                  onPress={() => setWeather(w)}
                >
                  <Text style={styles.weatherPillText}>{w}</Text>
                </Pressable>
              ))}
            </View>
            <DemoOverlay title="Weather Transition" subtitle="Smooth mood transitions" />
          </WeatherTransition>
        );
      case 'loader':
        return (
          <MagicBackground>
            <View style={styles.centered}>
              <PremiumLoader size={64} />
              <Text style={[styles.cardTitle, { marginTop: 24 }]}>Premium Loader</Text>
            </View>
          </MagicBackground>
        );
      case 'confetti':
        return (
          <MagicBackground>
            <Confetti trigger={confettiTrigger} />
            <View style={styles.centered}>
              <GlowButton label="Celebrate!" onPress={() => setConfettiTrigger((t) => t + 1)} />
            </View>
          </MagicBackground>
        );
      case 'sparkle-trail':
        return (
          <MagicBackground>
            <SparkleTrail />
            <DemoOverlay title="Sparkle Trail" subtitle="Orbiting sparkles" />
          </MagicBackground>
        );
      case 'light-ray':
        return (
          <AuroraBackground colors={palettes.forest} intensity={0.5}>
            <LightRay />
            <DemoOverlay title="Light Ray" subtitle="Volumetric god rays" />
          </AuroraBackground>
        );
      case 'meteor':
        return (
          <MagicBackground colors={palettes.midnight}>
            <Meteor count={4} />
            <DemoOverlay title="Meteor" subtitle="Shooting stars" />
          </MagicBackground>
        );
      case 'floating-dust':
        return (
          <AuroraBackground colors={palettes.sunset} intensity={0.4}>
            <LightRay color="rgba(255,200,100,0.1)" angle={-45} />
            <FloatingDust count={50} />
            <DemoOverlay title="Floating Dust" subtitle="Subtle atmospheric motes" />
          </AuroraBackground>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.demoContainer}>
      {renderDemo()}
      <Pressable style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>← Gallery</Text>
      </Pressable>
    </View>
  );
}

function DemoOverlay({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={styles.overlay}>
      <Text style={styles.overlayTitle}>{title}</Text>
      <Text style={styles.overlaySubtitle}>{subtitle}</Text>
    </View>
  );
}

export default function App() {
  const [activeDemo, setActiveDemo] = useState<DemoId | null>(null);

  if (activeDemo) {
    return (
      <GestureHandlerRootView style={styles.root}>
        <StatusBar style="light" />
        <DemoScreen id={activeDemo} onBack={() => setActiveDemo(null)} />
      </GestureHandlerRootView>
    );
  }

  const categories = [...new Set(DEMOS.map((d) => d.category))];

  return (
    <GestureHandlerRootView style={styles.root}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.gallery}>
        <View style={styles.header}>
          <Text style={styles.logo}>AmbientKit</Text>
          <Text style={styles.tagline}>Immersive experiences for React Native</Text>
        </View>
        <FlatList
          data={categories}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.list}
          renderItem={({ item: category }) => (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{category}</Text>
              {DEMOS.filter((d) => d.category === category).map((demo) => (
                <Pressable
                  key={demo.id}
                  style={styles.demoItem}
                  onPress={() => setActiveDemo(demo.id)}
                >
                  <Text style={styles.demoItemTitle}>{demo.title}</Text>
                  <Text style={styles.demoItemArrow}>→</Text>
                </Pressable>
              ))}
            </View>
          )}
        />
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: Platform.select({
    web: {
      flex: 1,
      minHeight: '100%',
      backgroundColor: '#0a0a0f',
    },
    default: {
      flex: 1,
      backgroundColor: '#0a0a0f',
    },
  })!,
  gallery: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingBottom: 8,
  },
  logo: {
    fontSize: 32,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.5)',
    marginTop: 4,
  },
  list: {
    padding: 16,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.4)',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
    marginLeft: 4,
  },
  demoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  demoItemTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ffffff',
  },
  demoItemArrow: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.3)',
  },
  demoContainer: {
    flex: 1,
  },
  backButton: {
    position: 'absolute',
    top: 56,
    left: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    zIndex: 10,
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  overlay: {
    position: 'absolute',
    bottom: 48,
    left: 24,
    right: 24,
  },
  overlayTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
  },
  overlaySubtitle: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 4,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
  },
  cardBody: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 8,
    lineHeight: 20,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
    justifyContent: 'center',
  },
  weatherControls: {
    position: 'absolute',
    top: 100,
    left: 16,
    right: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    zIndex: 10,
  },
  weatherPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  weatherPillActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderColor: 'rgba(255,255,255,0.5)',
  },
  weatherPillText: {
    color: '#ffffff',
    fontSize: 13,
    textTransform: 'capitalize',
  },
});
