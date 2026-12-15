export type ProjectStatus = 'Completed' | 'In Progress' | 'Experiment';

export type ProjectFilter = 'All' | ProjectStatus;

export interface ArchitectureNode {
  id: string;
  label: string;
  role: string;
  layer: 'Input' | 'Core' | 'Render' | 'Output';
}

export interface ProjectCaseStudy {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  year: string;
  domain: string;
  summary: string;
  problemStatement: string;
  personalContribution: string;
  techStack: string[];
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  engineeringDecisions: {
    decision: string;
    rationale: string;
  }[];
  challenges: string[];
  verifiedResults: string[];
  repoUrl: string;
  demoPath: string;
  schematicVariant: 'reactor' | 'telemetry' | 'scheduler' | 'shader';
}

export interface ArsenalGroup {
  category: string;
  focus: string;
  tools: {
    name: string;
    application: string;
  }[];
}

export interface JourneyMilestone {
  period: string;
  title: string;
  context: string;
  focus: string;
  deliverables: string[];
}

export interface ExperimentItem {
  id: string;
  title: string;
  status: 'Experiment' | 'In Progress';
  hypothesis: string;
  notes: string;
  stack: string[];
  caseStudySlug?: string;
}

export const ENGINEER_PROFILE = {
  brand: 'Stark Industrial',
  roleTitle: 'Systems & Real-Time Graphics Engineer',
  location: 'Dhaka · Remote Worldwide',
  availability: 'Open to full-time engineering roles and technical collaborations',
  headline: 'Precision web systems and interactive 3D engineering.',
  subheadline:
    'Building deterministic frontend architectures, hardware-aware WebGL assemblies, and accessible product interfaces designed for technical scrutiny.',
  aboutSummary:
    'I engineer full-stack web applications and real-time browser graphics with a focus on predictable performance, strict TypeScript domain modeling, and accessible design systems. Every interface balances mechanical precision with clean information hierarchy so reviewers can inspect architecture, trade-offs, and live behavior without friction.',
  email: 'contact@stark-industrial.example',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://linkedin.com',
  resumePath: '/resume',
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'mark-ix-mechanical-reactor',
    code: 'PRJ-01',
    title: 'Mark IX Procedural Arc Reactor',
    subtitle: 'Hardware-aware WebGL assembly with zero external 3D asset dependencies',
    status: 'Completed',
    year: '2026',
    domain: '3D Graphics & Spatial Engineering',
    summary:
      'An original multi-ring mechanical reactor rendered procedurally in Three.js with studio IBL reflections, counter-rotating turbine rings, and an accessible static SVG fallback.',
    problemStatement:
      'Browser-based 3D portfolio centerpieces frequently fail on headless or low-GPU devices, rely on multi-megabyte external GLB files that hurt LCP, or obscure readable typography behind unthrottled render loops.',
    personalContribution:
      'Designed the entire procedural mechanical hierarchy, brushed-titanium CanvasTexture generator, software-WebGL detection & frame-pacing loop, scroll-responsive camera rig, and reduced-motion SVG schematic fallback.',
    techStack: ['Next.js', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS'],
    architectureSummary:
      'Isolated inside a dedicated client-only canvas mount ref with pure kinematic calculations decoupled into a testable module. Uses RoomEnvironment PMREM IBL for realistic brushed titanium and brass reflections, InstancedMesh for repeating stator bolts and copper coil windings, and an adaptive render loop that switches to GPU-fence polling on SwiftShader/llvmpipe.',
    architectureNodes: [
      { id: 'n1', label: 'Kinematic State', role: 'Exploded separation & parallax math', layer: 'Input' },
      { id: 'n2', label: 'Procedural Builder', role: 'Torii, instanced coils, milled housing', layer: 'Core' },
      { id: 'n3', label: 'Adaptive WebGL Loop', role: 'ACES Filmic + software-GL fence pacing', layer: 'Render' },
      { id: 'n4', label: 'Static SVG Fallback', role: 'Reduced-motion & no-WebGL schematic', layer: 'Output' },
    ],
    engineeringDecisions: [
      {
        decision: 'Procedural BufferGeometry and InstancedMesh over external GLTF models',
        rationale:
          'Eliminates network asset waterfalls and third-party CDN failures while keeping repeating stator fasteners and radial coil segments in batched draw calls.',
      },
      {
        decision: 'Explicit software-WebGL renderer detection with afterDraw fence pacing',
        rationale:
          'Prevents main-thread starvation on VDI environments and headless Chromium SwiftShader while preserving identical scene geometry and lighting.',
      },
      {
        decision: 'Canvas ref isolation outside React HUD state',
        rationale:
          'Stores UI inspection mode and exploded slider values in mutable refs so React state updates never reconstruct the WebGLRenderer or reset camera damping.',
      },
    ],
    challenges: [
      'Maintaining crisp specular highlights across dark graphite and brushed titanium rings without blowing out the central cyan core.',
      'Coordinating scroll-driven camera elevation with manual pointer parallax so neither overrides user reduced-motion preferences.',
    ],
    verifiedResults: [
      'Zero external binary mesh or HDR fetches; 100% procedural PBR maps generated in memory.',
      'Pure kinematic and state-clamping functions verified via automated node:test unit tests.',
      'Instant fallback to a full-detail vector blueprint when prefers-reduced-motion or Static Mode is active.',
    ],
    repoUrl: 'https://github.com',
    demoPath: '/#reactor-showcase',
    schematicVariant: 'reactor',
  },
  {
    slug: 'aegis-telemetry-workbench',
    code: 'PRJ-02',
    title: 'Aegis CAD & Telemetry Workbench',
    subtitle: 'Deterministic state kernel for inspecting multi-layer hardware assemblies',
    status: 'Completed',
    year: '2026',
    domain: 'Frontend Systems Architecture',
    summary:
      'A structured component-inspection interface pairing hierarchical assembly trees with strict keyboard navigation, tabular specifications, and zero-layout-shift panels.',
    problemStatement:
      'Engineering review tools often couple spatial state tightly to UI components, causing sluggish re-renders, inaccessible canvas-only controls, and unreadable specification tables.',
    personalContribution:
      'Architected the pure state reducer, tabular metric formatting utilities, accessible keyboard focus management, and responsive split-pane specification layout.',
    techStack: ['React 19', 'TypeScript', 'Next.js App Router', 'Motion', 'IBM Plex Mono'],
    architectureSummary:
      'Separates assembly node selection, layer visibility, and tolerance inspection into immutable TypeScript state transitions. UI panes consume memoized selectors while preserving semantic HTML landmark structure and visible focus rings.',
    architectureNodes: [
      { id: 'n1', label: 'Assembly Manifest', role: 'Typed sub-component tolerances', layer: 'Input' },
      { id: 'n2', label: 'Selection Reducer', role: 'Deterministic state & filter queries', layer: 'Core' },
      { id: 'n3', label: 'Tabular Spec Grid', role: 'Tabular-num metric alignment', layer: 'Render' },
      { id: 'n4', label: 'Audit Snapshot', role: 'Shareable URL query state', layer: 'Output' },
    ],
    engineeringDecisions: [
      {
        decision: 'Strict tabular-nums typography for all tolerances and dimensions',
        rationale:
          'Ensures numeric columns align vertically during live state transitions without horizontal jitter.',
      },
      {
        decision: 'Native semantic buttons and disclosure patterns instead of custom div trees',
        rationale:
          'Guarantees screen-reader parity and full keyboard traversal without brittle ARIA workarounds.',
      },
    ],
    challenges: [
      'Keeping mobile inspection layouts scannable without exceeding sticky header height budgets.',
      'Synchronizing keyboard shortcuts with form input focus states safely.',
    ],
    verifiedResults: [
      'Zero-CLS responsive grid verified across 1440px desktop and 390px mobile viewports.',
      'Filter and lookup logic covered by deterministic unit assertions.',
    ],
    repoUrl: 'https://github.com',
    demoPath: '/projects/aegis-telemetry-workbench',
    schematicVariant: 'telemetry',
  },
  {
    slug: 'kinetic-scroll-choreographer',
    code: 'PRJ-03',
    title: 'Kinetic Scroll & Motion Choreographer',
    subtitle: 'Compositor-safe animation pipeline respecting system reduced-motion flags',
    status: 'In Progress',
    year: '2026',
    domain: 'Motion & Interaction Engineering',
    summary:
      'A lightweight orchestration layer coordinating GSAP scroll triggers and Motion micro-interactions exclusively on compositor properties with instant fallback.',
    problemStatement:
      'Scroll-linked websites frequently animate layout geometry (height, margin, top), trigger jank on mid-tier hardware, or trap essential text behind opacity-zero scroll gates.',
    personalContribution:
      'Built the compositor-only animation primitives, reduced-motion listener hook, and exponential damping interpolator used across section transitions.',
    techStack: ['GSAP', 'Motion', 'TypeScript', 'CSS Transforms'],
    architectureSummary:
      'Encapsulates scroll-progress normalization inside a pure math helper and restricts runtime animations to GPU-composited transform and opacity values. Critical copy remains immediately readable in the DOM on initial paint.',
    architectureNodes: [
      { id: 'n1', label: 'Scroll Progress', role: 'Clamped normalized viewport ratio', layer: 'Input' },
      { id: 'n2', label: 'Damping Kernel', role: 'Exponential frame-rate smoothing', layer: 'Core' },
      { id: 'n3', label: 'Motion Guard', role: 'prefers-reduced-motion short-circuit', layer: 'Render' },
      { id: 'n4', label: 'Compositor Layer', role: 'Transform & opacity output', layer: 'Output' },
    ],
    engineeringDecisions: [
      {
        decision: 'Exponential damping (1 - exp(-k * dt)) instead of fixed per-frame lerps',
        rationale:
          'Produces identical physical settling times across 60Hz, 120Hz, and paced software-rendered environments.',
      },
      {
        decision: 'Zero opacity-zero blocking on above-the-fold hero content',
        rationale:
          'Protects Largest Contentful Paint (LCP) and ensures immediate scannability for recruiters.',
      },
    ],
    challenges: [
      'Coordinating GSAP ScrollTrigger cleanup during Next.js App Router client-side route transitions.',
    ],
    verifiedResults: [
      'No layout-thrashing CSS properties animated on scroll.',
      'Immediate static state snap verified when reduced motion is enabled.',
    ],
    repoUrl: 'https://github.com',
    demoPath: '/projects/kinetic-scroll-choreographer',
    schematicVariant: 'scheduler',
  },
  {
    slug: 'anisotropic-pbr-shader-study',
    code: 'EXP-04',
    title: 'Anisotropic Brushed Metal Shader Study',
    subtitle: 'Procedural CanvasTexture micro-grooves paired with physical clearcoat',
    status: 'Experiment',
    year: '2026',
    domain: 'Shaders & Surface Realism',
    summary:
      'An ongoing material science experiment synthesizing radial brushed-titanium normal and roughness maps directly on HTML5 2D canvases for Three.js physical materials.',
    problemStatement:
      'Standard metallic shaders look plasticky or uniform without directional surface micro-grooves, while 4K photographic normal maps bloat initial page payloads.',
    personalContribution:
      'Implemented radial lathe-groove texture synthesis, tangent generation checks, and dual-temperature studio lighting calibration.',
    techStack: ['Three.js', 'WebGL2', 'HTML5 Canvas', 'MeshPhysicalMaterial'],
    architectureSummary:
      'Generates repeatable radial and linear brushed grayscale maps at initialization, configures linear color space for roughness/bump data maps, and binds anisotropic highlights under a procedural RoomEnvironment.',
    architectureNodes: [
      { id: 'n1', label: '2D Canvas Synth', role: 'Radial lathe grain generation', layer: 'Input' },
      { id: 'n2', label: 'Linear Data Map', role: 'Roughness & bump channel binding', layer: 'Core' },
      { id: 'n3', label: 'Physical Shader', role: 'Anisotropy & clearcoat reflection', layer: 'Render' },
      { id: 'n4', label: 'Studio Calibration', role: 'Warm key / cool hemisphere balance', layer: 'Output' },
    ],
    engineeringDecisions: [
      {
        decision: '512px procedural CanvasTextures with max anisotropy filtering',
        rationale:
          'Keeps memory footprint minimal while maintaining razor-sharp grazing-angle highlights.',
      },
    ],
    challenges: [
      'Balancing bumpScale and roughness contrast so dark graphite housings remain legible against a dark viewport.',
    ],
    verifiedResults: [
      'Integrated directly into the Mark IX reactor outer titanium bezel and inner gold coil rings.',
    ],
    repoUrl: 'https://github.com',
    demoPath: '/projects/anisotropic-pbr-shader-study',
    schematicVariant: 'shader',
  },
];

export const ARSENAL_GROUPS: ArsenalGroup[] = [
  {
    category: 'Core Frontend & App Architecture',
    focus: 'Type-safe component systems, server-first rendering, and deterministic UI state.',
    tools: [
      { name: 'Next.js App Router', application: 'Server Components, metadata, and static/dynamic routing' },
      { name: 'TypeScript (Strict)', application: 'Domain modeling, discriminated unions, and pure state modules' },
      { name: 'React 19', application: 'Modular client leaf boundaries and ref-isolated renderers' },
      { name: 'Tailwind CSS v4', application: 'Tokenized industrial color system and responsive layout grids' },
    ],
  },
  {
    category: 'Real-Time 3D & Motion Engineering',
    focus: 'Procedural geometry, physically based materials, and compositor-safe choreography.',
    tools: [
      { name: 'Three.js / WebGL2', application: 'Procedural mechanical assemblies, IBL, and instanced rendering' },
      { name: 'GSAP & ScrollTrigger', application: 'Scroll-coupled camera trajectories with reduced-motion guards' },
      { name: 'Motion', application: 'Accessible UI state transitions and tactile micro-interactions' },
      { name: 'GLSL & Canvas Textures', application: 'Procedural brushed-metal maps and core energy shaders' },
    ],
  },
  {
    category: 'Quality, Accessibility & Verification',
    focus: 'Automated verification, WCAG AA compliance, and software-WebGL resilience.',
    tools: [
      { name: 'Node Test Runner', application: 'Sub-second unit tests for pure math, filtering, and validation' },
      { name: 'Semantic HTML & ARIA', application: 'Keyboard navigation, skip links, and screen-reader parity' },
      { name: 'Performance Budgeting', application: 'Zero-GC render loops, lazy WebGL loading, and static fallbacks' },
      { name: 'Server API Validation', application: 'Typed request parsing and explicit inline form feedback' },
    ],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    period: 'Phase 01 · Foundations',
    title: 'Systems & Type-Safe Web Engineering',
    context: 'Structured application architecture',
    focus: 'Building maintainable interfaces with strict TypeScript contracts, accessible markup, and predictable state separation.',
    deliverables: [
      'Pure domain modules decoupled from DOM presentation',
      'Server-side validation routes and zero-layout-shift grids',
    ],
  },
  {
    period: 'Phase 02 · Interactive Graphics',
    title: 'Procedural 3D & Surface Engineering',
    context: 'Real-time browser WebGL',
    focus: 'Designing multi-part mechanical assemblies in Three.js using procedural geometry, IBL studio lighting, and custom CanvasTextures.',
    deliverables: [
      'Composite multi-ring mechanical assemblies without external binary blobs',
      'Software-WebGL detection and graceful static SVG fallbacks',
    ],
  },
  {
    period: 'Phase 03 · Product Craft',
    title: 'Recruiter-Ready Technical Storytelling',
    context: 'Portfolio & case-study architecture',
    focus: 'Pairing distinctive industrial visual direction with transparent engineering documentation, challenges, and verifiable demos.',
    deliverables: [
      'Dedicated project case studies detailing trade-offs and constraints',
      'Accessible printable engineering resume dossier',
    ],
  },
];

export const RESEARCH_EXPERIMENTS: ExperimentItem[] = [
  {
    id: 'exp-01',
    title: 'Radial Lathe Brushed-Titanium Synthesis',
    status: 'Experiment',
    hypothesis: 'Procedural 512px grayscale canvas maps with high anisotropy can match baked normal maps for cylindrical titanium housings.',
    notes: 'Used in the Mark IX Arc Reactor bezel with linear roughness clamping to avoid specular noise.',
    stack: ['HTML5 Canvas', 'Three.js', 'PBR'],
    caseStudySlug: 'anisotropic-pbr-shader-study',
  },
  {
    id: 'exp-02',
    title: 'GPU-Fence Pacing for Software WebGL',
    status: 'Experiment',
    hypothesis: 'Polling WebGL2 sync fences before scheduling the next frame prevents CPU-rendered tabs from freezing UI interactions.',
    notes: 'Active in the portfolio 3D canvas whenever SwiftShader or llvmpipe is detected.',
    stack: ['WebGL2 Sync', 'TypeScript'],
    caseStudySlug: 'mark-ix-mechanical-reactor',
  },
  {
    id: 'exp-03',
    title: 'Zero-Allocation Scroll Camera Damping',
    status: 'In Progress',
    hypothesis: 'Pre-allocated scratch vectors combined with exponential decay eliminate GC frame spikes during rapid page scrolling.',
    notes: 'Evaluating spring stiffness curves across 60Hz and 120Hz displays.',
    stack: ['GSAP', 'Three.js Math'],
    caseStudySlug: 'kinetic-scroll-choreographer',
  },
];

export function filterProjectsByStatus(
  projects: ProjectCaseStudy[],
  filter: ProjectFilter
): ProjectCaseStudy[] {
  if (filter === 'All') {
    return projects;
  }
  return projects.filter((project) => project.status === filter);
}

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getProjectCounts(projects: ProjectCaseStudy[]): Record<ProjectFilter, number> {
  return {
    All: projects.length,
    Completed: projects.filter((p) => p.status === 'Completed').length,
    'In Progress': projects.filter((p) => p.status === 'In Progress').length,
    Experiment: projects.filter((p) => p.status === 'Experiment').length,
  };
}
