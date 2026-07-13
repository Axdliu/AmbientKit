import React, { useState } from 'react';
import {
  FlatList,
  PanResponder,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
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
  RainField,
  BreathingOrb,
  OrbitLoader,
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
  | 'floating-dust'
  | 'rain-field'
  | 'breathing-orb'
  | 'orbit-loader';

const DEMOS: { id: DemoId; title: string; category: string }[] = [
  { id: 'aurora', title: 'Aurora Background', category: 'Backgrounds' },
  { id: 'magic', title: 'Magic Background', category: 'Backgrounds' },
  { id: 'weather', title: 'Weather Transition', category: 'Backgrounds' },
  { id: 'particles', title: 'Particle Field', category: 'Particles' },
  { id: 'fireflies', title: 'Fireflies', category: 'Particles' },
  { id: 'floating-dust', title: 'Floating Dust', category: 'Particles' },
  { id: 'rain-field', title: 'Rain Field', category: 'Particles' },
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
  { id: 'breathing-orb', title: 'Breathing Orb', category: 'Decorative' },
  { id: 'energy-progress', title: 'Energy Progress', category: 'Data' },
  { id: 'constellation', title: 'Constellation View', category: 'Data' },
  { id: 'loader', title: 'Premium Loader', category: 'Loaders' },
  { id: 'orbit-loader', title: 'Orbit Loader', category: 'Loaders' },
];

type WeatherCondition = 'sunny' | 'cloudy' | 'rainy' | 'stormy' | 'snowy';

interface ParameterSpec {
  label: string;
  min: number;
  max: number;
  step: number;
  initial: number;
}

const COMPONENT_PARAMETERS: Partial<Record<DemoId, ParameterSpec>> = {
  aurora: { label: 'Bands', min: 1, max: 8, step: 1, initial: 4 },
  magic: { label: 'Vignette', min: 0, max: 1, step: 0.05, initial: 0.5 },
  particles: { label: 'Particles', min: 10, max: 140, step: 5, initial: 60 },
  fireflies: { label: 'Fireflies', min: 4, max: 60, step: 2, initial: 20 },
  'floating-dust': { label: 'Dust motes', min: 10, max: 100, step: 5, initial: 40 },
  'rain-field': { label: 'Rain drops', min: 15, max: 140, step: 5, initial: 70 },
  ripple: { label: 'Ripple radius', min: 40, max: 200, step: 10, initial: 120 },
  confetti: { label: 'Confetti pieces', min: 10, max: 120, step: 5, initial: 50 },
  'sparkle-trail': { label: 'Horizontal origin', min: 0.15, max: 0.85, step: 0.05, initial: 0.5 },
  'light-ray': { label: 'Ray angle', min: -70, max: 20, step: 5, initial: -30 },
  meteor: { label: 'Meteors', min: 1, max: 10, step: 1, initial: 3 },
  'glass-card': { label: 'Corner radius', min: 4, max: 36, step: 2, initial: 20 },
  'animated-border': { label: 'Border width', min: 1, max: 8, step: 1, initial: 2 },
  'floating-orb': { label: 'Orb scale', min: 0.06, max: 0.28, step: 0.01, initial: 0.15 },
  'magic-circle': { label: 'Rune count', min: 4, max: 24, step: 1, initial: 12 },
  'breathing-orb': { label: 'Orb size', min: 80, max: 190, step: 5, initial: 150 },
  'energy-progress': { label: 'Progress', min: 0, max: 1, step: 0.05, initial: 0.65 },
  constellation: { label: 'Stars', min: 6, max: 50, step: 2, initial: 20 },
  loader: { label: 'Loader size', min: 28, max: 90, step: 2, initial: 64 },
  'orbit-loader': { label: 'Orbiting dots', min: 2, max: 10, step: 1, initial: 4 },
};

function AdjustableBar({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: ParameterSpec & { value: number; onChange: (value: number) => void }) {
  const width = React.useRef(1);
  const update = React.useCallback(
    (x: number) => {
      const ratio = Math.max(0, Math.min(1, x / width.current));
      const stepped = Math.round((min + ratio * (max - min)) / step) * step;
      onChange(Number(Math.max(min, Math.min(max, stepped)).toFixed(3)));
    },
    [max, min, onChange, step]
  );
  const responder = React.useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: (event) => update(event.nativeEvent.locationX),
        onPanResponderMove: (event) => update(event.nativeEvent.locationX),
      }),
    [update]
  );
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <View style={styles.parameterControl}>
      <View style={styles.parameterHeader}>
        <Text style={styles.parameterLabel}>{label}</Text>
        <Text style={styles.parameterValue}>
          {Number.isInteger(step) ? value : value.toFixed(2)}
        </Text>
      </View>
      <View
        style={styles.parameterTrack}
        onLayout={(event) => {
          width.current = event.nativeEvent.layout.width;
        }}
        {...responder.panHandlers}
      >
        <View style={[styles.parameterFill, { width: `${percentage}%` }]} />
        <View style={[styles.parameterThumb, { left: `${percentage}%` }]} />
      </View>
    </View>
  );
}

function DeviceFrame({
  kind,
  width,
  children,
}: {
  kind: 'iPhone' | 'iPad';
  width: number;
  children: React.ReactNode;
}) {
  const isPhone = kind === 'iPhone';
  const height = width * (isPhone ? 19.5 / 9 : 4 / 3);

  return (
    <View style={styles.deviceColumn}>
      <View
        style={[
          styles.deviceFrame,
          isPhone ? styles.phoneFrame : styles.tabletFrame,
          { width, height },
        ]}
      >
        <View style={[styles.deviceScreen, isPhone ? styles.phoneScreen : styles.tabletScreen]}>
          {children}
          {isPhone ? <View style={styles.dynamicIsland} /> : <View style={styles.tabletCamera} />}
          {isPhone && <View style={styles.homeIndicator} />}
        </View>
      </View>
      <Text style={styles.deviceLabel}>{kind}</Text>
      <Text style={styles.deviceDimensions}>{isPhone ? '9 : 19.5' : '3 : 4'}</Text>
    </View>
  );
}

function DeviceShowcase({
  id,
  weather,
  setWeather,
  renderPreview,
  controls,
}: {
  id: DemoId;
  weather: WeatherCondition;
  setWeather: React.Dispatch<React.SetStateAction<typeof weather>>;
  renderPreview: () => React.ReactNode;
  controls: React.ReactNode;
}) {
  const { width, height } = useWindowDimensions();
  const availableWidth = Math.max(300, width - 312);
  const maxPreviewHeight = Math.max(300, height - 330);
  const phoneWidth = Math.min(260, availableWidth * 0.34, (maxPreviewHeight * 9) / 19.5);
  const tabletWidth = Math.min(420, availableWidth * 0.58, (maxPreviewHeight * 3) / 4);

  return (
    <View style={styles.showcase}>
      <View style={styles.showcaseHeader}>
        <Text style={styles.showcaseKicker}>Responsive component preview</Text>
        <Text style={styles.showcaseTitle}>{DEMOS.find((demo) => demo.id === id)?.title}</Text>
        <Text style={styles.showcaseSubtitle}>Live on phone and tablet aspect ratios</Text>
      </View>
      <View style={styles.parameterPanel}>{controls}</View>
      {id === 'weather' && (
        <View style={styles.previewWeatherControls}>
          {(['sunny', 'cloudy', 'rainy', 'stormy', 'snowy'] as const).map((condition) => (
            <Pressable
              key={condition}
              style={[styles.weatherPill, weather === condition && styles.weatherPillActive]}
              onPress={() => setWeather(condition)}
            >
              <Text style={styles.weatherPillText}>{condition}</Text>
            </Pressable>
          ))}
        </View>
      )}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.deviceRow}
      >
        <DeviceFrame kind="iPhone" width={phoneWidth}>
          {renderPreview()}
        </DeviceFrame>
        <DeviceFrame kind="iPad" width={tabletWidth}>
          {renderPreview()}
        </DeviceFrame>
      </ScrollView>
    </View>
  );
}

function DemoScreen({ id }: { id: DemoId }) {
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [weather, setWeather] = useState<WeatherCondition>('sunny');
  const [progress, setProgress] = useState(0.65);
  const [intensity, setIntensity] = useState(0.8);
  const [speed, setSpeed] = useState(1);
  const [paused, setPaused] = useState(false);
  const parameter = COMPONENT_PARAMETERS[id];
  const [parameterValue, setParameterValue] = useState(parameter?.initial ?? 0);

  React.useEffect(() => {
    const next = COMPONENT_PARAMETERS[id];
    setParameterValue(next?.initial ?? 0);
    setProgress(id === 'energy-progress' ? (next?.initial ?? 0.65) : 0.65);
    setPaused(false);
  }, [id]);

  const ambientProps = { intensity, speed, paused };

  const renderDemo = () => {
    switch (id) {
      case 'aurora':
        return (
          <AuroraBackground {...ambientProps} bands={parameterValue}>
            <DemoOverlay title="Aurora" subtitle="Meditation · Sleep · Cosmic" />
          </AuroraBackground>
        );
      case 'magic':
        return (
          <MagicBackground {...ambientProps} vignette={parameterValue}>
            <DemoOverlay title="Magic" subtitle="AI · Storytelling · Fantasy" />
          </MagicBackground>
        );
      case 'weather':
        return (
          <WeatherTransition {...ambientProps} condition={weather}>
            <DemoOverlay title="Weather" subtitle={weather} />
          </WeatherTransition>
        );
      case 'particles':
        return (
          <MagicBackground intensity={0.5} speed={speed} paused={paused}>
            <ParticleField {...ambientProps} count={parameterValue} />
            <DemoOverlay title="Particle Field" subtitle="Atmospheric depth overlay" />
          </MagicBackground>
        );
      case 'fireflies':
        return (
          <AuroraBackground colors={palettes.forest} intensity={0.6} speed={speed} paused={paused}>
            <Fireflies {...ambientProps} count={parameterValue} />
            <DemoOverlay title="Fireflies" subtitle="Evening · Nature · Wellness" />
          </AuroraBackground>
        );
      case 'ripple':
        return (
          <AuroraBackground colors={palettes.ocean} {...ambientProps}>
            <WaterRipple {...ambientProps} maxRadius={parameterValue} />
            <DemoOverlay title="Water Ripple" subtitle="Tap anywhere to ripple" />
          </AuroraBackground>
        );
      case 'glow-button':
        return (
          <MagicBackground {...ambientProps}>
            <View style={styles.centered}>
              <GlowButton intensity={intensity} label="Begin Session" onPress={() => {}} />
            </View>
          </MagicBackground>
        );
      case 'glass-card':
        return (
          <AuroraBackground {...ambientProps}>
            <View style={styles.centered}>
              <GlassCard
                intensity={intensity}
                borderRadius={parameterValue}
                style={{ width: '82%' }}
              >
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
          <MagicBackground {...ambientProps}>
            <FloatingOrb {...ambientProps} size={parameterValue} />
          </MagicBackground>
        );
      case 'animated-border':
        return (
          <MagicBackground {...ambientProps}>
            <View style={styles.centered}>
              <AnimatedBorder
                {...ambientProps}
                borderWidth={parameterValue}
                style={{ width: '82%' }}
              >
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
          <MagicBackground {...ambientProps}>
            <MagicCircle {...ambientProps} runes={parameterValue} />
          </MagicBackground>
        );
      case 'energy-progress':
        return (
          <MagicBackground {...ambientProps}>
            <View style={styles.centered}>
              <GlassCard
                style={styles.progressCard}
                padding={14}
                contentStyle={styles.progressCardContent}
              >
                <View style={styles.progressHeader}>
                  <Text style={styles.progressTitle}>Energy</Text>
                  <Text style={styles.progressValue}>{Math.round(progress * 100)}%</Text>
                </View>
                <EnergyProgress
                  {...ambientProps}
                  progress={progress}
                  height={7}
                  style={styles.progressBar}
                />
                <View style={styles.progressControls}>
                  <GlowButton
                    label="−"
                    style={styles.progressButton}
                    buttonStyle={styles.progressButtonSurface}
                    onPress={() => setProgress((p) => Math.max(0, p - 0.1))}
                  />
                  <GlowButton
                    label="+"
                    style={styles.progressButton}
                    buttonStyle={styles.progressButtonSurface}
                    onPress={() => setProgress((p) => Math.min(1, p + 0.1))}
                  />
                </View>
              </GlassCard>
            </View>
          </MagicBackground>
        );
      case 'constellation':
        return (
          <MagicBackground colors={palettes.midnight} {...ambientProps}>
            <ConstellationView {...ambientProps} starCount={parameterValue} />
            <DemoOverlay title="Constellation View" subtitle="Astronomy · Navigation" />
          </MagicBackground>
        );
      case 'loader':
        return (
          <MagicBackground {...ambientProps}>
            <View style={styles.centered}>
              <PremiumLoader {...ambientProps} size={parameterValue} />
              <Text style={[styles.cardTitle, { marginTop: 24 }]}>Premium Loader</Text>
            </View>
          </MagicBackground>
        );
      case 'confetti':
        return (
          <MagicBackground {...ambientProps}>
            <Confetti {...ambientProps} trigger={confettiTrigger} count={parameterValue} />
            <View style={styles.centered}>
              <GlowButton label="Celebrate!" onPress={() => setConfettiTrigger((t) => t + 1)} />
            </View>
          </MagicBackground>
        );
      case 'sparkle-trail':
        return (
          <MagicBackground {...ambientProps}>
            <SparkleTrail {...ambientProps} originX={parameterValue} />
            <DemoOverlay title="Sparkle Trail" subtitle="Orbiting sparkles" />
          </MagicBackground>
        );
      case 'light-ray':
        return (
          <AuroraBackground colors={palettes.forest} intensity={0.5} speed={speed} paused={paused}>
            <LightRay {...ambientProps} angle={parameterValue} />
            <DemoOverlay title="Light Ray" subtitle="Volumetric god rays" />
          </AuroraBackground>
        );
      case 'meteor':
        return (
          <MagicBackground colors={palettes.midnight} {...ambientProps}>
            <Meteor {...ambientProps} count={parameterValue} />
            <DemoOverlay title="Meteor" subtitle="Shooting stars" />
          </MagicBackground>
        );
      case 'floating-dust':
        return (
          <AuroraBackground colors={palettes.sunset} intensity={0.4} speed={speed} paused={paused}>
            <LightRay color="rgba(255,200,100,0.1)" angle={-45} />
            <FloatingDust {...ambientProps} count={parameterValue} />
            <DemoOverlay title="Floating Dust" subtitle="Subtle atmospheric motes" />
          </AuroraBackground>
        );
      case 'rain-field':
        return (
          <WeatherTransition {...ambientProps} condition="rainy">
            <RainField {...ambientProps} count={parameterValue} />
            <DemoOverlay title="Rain Field" subtitle="Weather · Focus · Atmosphere" />
          </WeatherTransition>
        );
      case 'breathing-orb':
        return (
          <MagicBackground
            colors={palettes.wellness}
            intensity={0.35}
            speed={speed}
            paused={paused}
          >
            <View style={styles.centered}>
              <BreathingOrb {...ambientProps} size={parameterValue} cycleDuration={6} />
            </View>
          </MagicBackground>
        );
      case 'orbit-loader':
        return (
          <MagicBackground {...ambientProps}>
            <View style={styles.centered}>
              <OrbitLoader {...ambientProps} size={72} count={parameterValue} />
              <Text style={[styles.cardTitle, { marginTop: 20 }]}>Orbit Loader</Text>
            </View>
          </MagicBackground>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.demoContainer}>
      <DeviceShowcase
        id={id}
        weather={weather}
        setWeather={setWeather}
        renderPreview={renderDemo}
        controls={
          <>
            <AdjustableBar
              label="Intensity"
              min={0}
              max={1}
              step={0.05}
              initial={0.8}
              value={intensity}
              onChange={setIntensity}
            />
            <AdjustableBar
              label="Speed"
              min={0.25}
              max={2}
              step={0.05}
              initial={1}
              value={speed}
              onChange={setSpeed}
            />
            {parameter && (
              <AdjustableBar
                {...parameter}
                value={id === 'energy-progress' ? progress : parameterValue}
                onChange={(value) => {
                  setParameterValue(value);
                  if (id === 'energy-progress') setProgress(value);
                }}
              />
            )}
            <Pressable
              accessibilityRole="button"
              style={[styles.pauseButton, paused && styles.pauseButtonActive]}
              onPress={() => setPaused((value) => !value)}
            >
              <Text style={[styles.pauseButtonText, paused && styles.pauseButtonTextActive]}>
                {paused ? 'Resume' : 'Pause'}
              </Text>
            </Pressable>
          </>
        }
      />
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
  const [activeDemo, setActiveDemo] = useState<DemoId>('aurora');

  const categories = [...new Set(DEMOS.map((d) => d.category))];

  return (
    <GestureHandlerRootView style={styles.root}>
      <StatusBar style="light" />
      <View style={styles.workspace}>
        <SafeAreaView style={styles.sidebar}>
          <View style={styles.header}>
            <Text style={styles.logo}>AmbientKit</Text>
            <Text style={styles.tagline}>Component playground</Text>
          </View>
          <FlatList
            data={categories}
            keyExtractor={(item) => item}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            renderItem={({ item: category }) => (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>{category}</Text>
                {DEMOS.filter((d) => d.category === category).map((demo) => {
                  const selected = activeDemo === demo.id;
                  return (
                    <Pressable
                      key={demo.id}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      style={[styles.demoItem, selected && styles.demoItemSelected]}
                      onPress={() => setActiveDemo(demo.id)}
                    >
                      <View
                        style={[styles.selectionDot, selected && styles.selectionDotSelected]}
                      />
                      <Text
                        numberOfLines={1}
                        style={[styles.demoItemTitle, selected && styles.demoItemTitleSelected]}
                      >
                        {demo.title}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            )}
          />
        </SafeAreaView>
        <View style={styles.previewPanel}>
          <DemoScreen id={activeDemo} />
        </View>
      </View>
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
  workspace: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: 264,
    backgroundColor: '#101016',
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: 'rgba(255,255,255,0.12)',
  },
  previewPanel: {
    flex: 1,
    minWidth: 0,
    backgroundColor: '#08080d',
  },
  header: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 16,
  },
  logo: {
    fontSize: 25,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
    marginTop: 4,
  },
  list: {
    paddingHorizontal: 12,
    paddingBottom: 32,
  },
  section: {
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.4)',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 6,
    marginLeft: 8,
  },
  demoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 3,
    borderWidth: 1,
    borderColor: 'transparent',
    gap: 10,
  },
  demoItemSelected: {
    backgroundColor: 'rgba(123,47,247,0.18)',
    borderColor: 'rgba(157,123,255,0.4)',
  },
  demoItemTitle: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.62)',
  },
  demoItemTitleSelected: {
    color: '#ffffff',
    fontWeight: '600',
  },
  selectionDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  selectionDotSelected: {
    backgroundColor: '#a78bfa',
    shadowColor: '#a78bfa',
    shadowOpacity: 0.9,
    shadowRadius: 5,
  },
  demoContainer: {
    flex: 1,
  },
  showcase: {
    flex: 1,
    backgroundColor: '#08080d',
    paddingTop: 12,
  },
  showcaseHeader: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 12,
  },
  showcaseKicker: {
    color: '#9d7bff',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  showcaseTitle: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginTop: 5,
    textAlign: 'center',
  },
  showcaseSubtitle: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 13,
    marginTop: 4,
  },
  parameterPanel: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 14,
    paddingHorizontal: 24,
    paddingBottom: 10,
  },
  parameterControl: {
    width: 150,
  },
  parameterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 7,
  },
  parameterLabel: {
    color: 'rgba(255,255,255,0.62)',
    fontSize: 11,
    fontWeight: '600',
  },
  parameterValue: {
    color: '#a78bfa',
    fontSize: 11,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  parameterTrack: {
    height: 18,
    borderRadius: 9,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
  },
  parameterFill: {
    position: 'absolute',
    left: 0,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#8b5cf6',
  },
  parameterThumb: {
    position: 'absolute',
    width: 14,
    height: 14,
    marginLeft: -7,
    borderRadius: 7,
    backgroundColor: '#ffffff',
    borderWidth: 3,
    borderColor: '#8b5cf6',
  },
  pauseButton: {
    height: 32,
    minWidth: 76,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  pauseButtonActive: {
    backgroundColor: 'rgba(139,92,246,0.25)',
    borderColor: 'rgba(167,139,250,0.65)',
  },
  pauseButtonText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    fontWeight: '700',
  },
  pauseButtonTextActive: {
    color: '#ffffff',
  },
  deviceRow: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 24,
  },
  deviceColumn: {
    alignItems: 'center',
  },
  deviceFrame: {
    backgroundColor: '#17171c',
    borderColor: '#35353d',
    borderWidth: 2,
    padding: 7,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.55,
    shadowRadius: 24,
    elevation: 16,
  },
  phoneFrame: {
    borderRadius: 38,
  },
  tabletFrame: {
    borderRadius: 24,
  },
  deviceScreen: {
    flex: 1,
    backgroundColor: '#0a0a0f',
    overflow: 'hidden',
  },
  phoneScreen: {
    borderRadius: 30,
  },
  tabletScreen: {
    borderRadius: 16,
  },
  dynamicIsland: {
    position: 'absolute',
    top: 8,
    alignSelf: 'center',
    width: '30%',
    height: 14,
    borderRadius: 10,
    backgroundColor: '#050507',
  },
  tabletCamera: {
    position: 'absolute',
    top: 7,
    alignSelf: 'center',
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#111118',
    borderWidth: 1,
    borderColor: '#30303a',
  },
  homeIndicator: {
    position: 'absolute',
    bottom: 6,
    alignSelf: 'center',
    width: '35%',
    height: 4,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.75)',
  },
  deviceContent: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: '8%',
    paddingBottom: '12%',
  },
  deviceEyebrow: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  deviceTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 3,
  },
  deviceCaption: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 11,
    marginTop: 3,
    textTransform: 'capitalize',
  },
  deviceLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 10,
  },
  deviceDimensions: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 10,
    marginTop: 2,
  },
  previewWeatherControls: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 20,
    paddingBottom: 6,
    zIndex: 2,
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
  progressCard: {
    width: '84%',
    maxWidth: 320,
  },
  progressCardContent: {
    width: '100%',
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressTitle: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
  progressValue: {
    color: '#a78bfa',
    fontSize: 12,
    fontWeight: '700',
  },
  progressBar: {
    marginTop: 12,
  },
  progressControls: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  progressButton: {
    flex: 1,
  },
  progressButtonSurface: {
    width: '100%',
    minWidth: 0,
    paddingHorizontal: 8,
    paddingVertical: 7,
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
