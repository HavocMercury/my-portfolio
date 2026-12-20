export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  tagline: string;
  description: string;
  architectureNote: string;
  technologies: string[];
  accent: 'violet' | 'magenta' | 'cyan' | 'green' | 'blue';
  image: string;
  githubUrl: string;
  demoUrl?: string;
  metrics: { label: string; value: string }[];
  layoutVariant: 'skew-left' | 'skew-right' | 'window-stack' | 'wide-banner';
}

export interface SkillNode {
  name: string;
  category: 'LANGUAGES' | 'FRAMEWORKS' | 'SYSTEMS_&_TOOLS';
  tier: 'CORE' | 'ACTIVE' | 'EXPLORING';
  context: string;
  commandHint: string;
}

export interface ArchivePacket {
  id: string;
  packetCode: string;
  timestamp: string;
  type: 'HACKATHON' | 'WORKSHOP' | 'CERTIFICATION' | 'ACHIEVEMENT';
  title: string;
  org: string;
  summary: string;
  tags: string[];
  accent: 'green' | 'magenta' | 'cyan' | 'violet';
}

export const IDENTITY = {
  handle: '0xARYA',
  fullName: 'ARYA R.',
  role: 'COMPUTER SCIENCE STUDENT // SYSTEMS & FULL-STACK DEVELOPER',
  location: 'NODE_04 // SAN_FRANCISCO_NET',
  status: 'SYS.ONLINE // BUILDING_UNCONVENTIONAL_SOFTWARE',
  bootLines: [
    'starting please wait ......',
    '1920.1.33.0 SD: 0:0:0:0 [sda]',
    'Started LSB: Set Preliminary Keymap',
    'Starting Remount Root & Kernel FS...',
    'Injecting HUD_OVERLAY :: DEDSEC_PROTOCOL_V2',
    'Mounting /dev/portfolio --mode=underground',
  ],
  heroIntro:
    'Computer Science undergraduate engineering low-latency systems, security-minded web apps, and experimental digital interfaces.',
};

export const DOSSIER = {
  subjectId: 'SUBJ_#404_ARYA',
  clearance: 'ROOT // CS_UNDERGRAD',
  windowPath: 'C:\\SYSTEM\\OVERRIDE\\DOSSIER.exe',
  background:
    'B.S. Computer Science student obsessed with how software behaves under the hood — from memory-safe systems programming and network protocols to raw, high-contrast web interfaces.',
  csInterests:
    'Distributed systems, applied cryptography, compiler tooling, real-time graphics/shaders, and adversarial security.',
  technicalFocus:
    'Writing clean TypeScript, Rust, and Python; designing resilient APIs; profiling WebGL/Canvas pipelines; and shipping tools that feel fast and tactile.',
  learningJourney:
    'Currently diving deep into eBPF packet inspection, WebGPU compute shaders, and zero-knowledge proof primitives while contributing to open-source CLI tooling.',
  telemetry: [
    { key: 'DEGREE', val: 'B.S. COMPUTER SCIENCE (CLASS OF 2027)' },
    { key: 'PRIMARY_STACK', val: 'TS / RUST / PYTHON / C++' },
    { key: 'OPERATING_MODE', val: 'LINUX_KERNEL + NEOVIM + CLI' },
    { key: 'SIGNAL_STATUS', val: 'OPEN TO INTERNSHIPS & COLLAB' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'netwatch-osint',
    code: 'PRJ_01 // DEDSEC_RECON',
    title: 'NETWATCH // PACKET_VISION',
    tagline: 'Real-time network topology & anomaly visualizer in WebGL + Rust',
    description:
      'An underground network telemetry dashboard that ingests live PCAP streams via WebSockets and renders autonomous node graphs, port-scan heatmaps, and protocol anomalies at 60fps.',
    architectureNote:
      'Rust async collector (Tokio) -> binary WebSocket frame encoder -> custom WebGL2 instanced particle renderer.',
    technologies: ['Rust', 'TypeScript', 'WebGL2', 'Tokio', 'WebSockets'],
    accent: 'violet',
    image: '/assets/project-netwatch.png',
    githubUrl: 'https://github.com/0xarya/netwatch-packet-vision',
    demoUrl: 'https://netwatch-demo.0xarya.dev',
    metrics: [
      { label: 'THROUGHPUT', value: '120K PKT/S' },
      { label: 'FRAME_TIME', value: '< 8.2 MS' },
    ],
    layoutVariant: 'skew-left',
  },
  {
    id: 'cipher-shell',
    code: 'PRJ_02 // ZERO_TRUST_CLI',
    title: 'CIPHER_SHELL // E2EE_TUNNEL',
    tagline: 'Peer-to-peer encrypted terminal multiplexer with ephemeral keys',
    description:
      'A zero-knowledge collaborative terminal sharing tool using X25519 key exchange and ChaCha20-Poly1305 encryption. No central server ever sees plaintext keystrokes or stdout.',
    architectureNote:
      'PTY wrapper in Go + WebRTC DataChannels for NAT traversal + strict forward-secrecy session rotation.',
    technologies: ['Go', 'WebRTC', 'X25519', 'React', 'xterm.js'],
    accent: 'magenta',
    image: '/assets/project-cipher.png',
    githubUrl: 'https://github.com/0xarya/cipher-shell',
    demoUrl: 'https://ciphershell.0xarya.dev',
    metrics: [
      { label: 'CIPHER', value: 'CHACHA20' },
      { label: 'LATENCY', value: '14 MS P95' },
    ],
    layoutVariant: 'window-stack',
  },
  {
    id: 'halftone-engine',
    code: 'PRJ_03 // PIXEL_SORT_LAB',
    title: 'GLITCH_FORGE // HALFTONE_DSP',
    tagline: 'Browser-native pixel-sorting, dithering & CRT shader studio',
    description:
      'Experimental image and video corruption engine running custom GLSL fragment shaders and WebAssembly Atkinson/Floyd-Steinberg dithering kernels directly in the browser.',
    architectureNote:
      'WASM SIMD pixel-sort worker + multi-pass GLSL chromatic aberration & scanline compositor.',
    technologies: ['C++', 'WebAssembly', 'GLSL', 'TypeScript', 'Canvas2D'],
    accent: 'cyan',
    image: '/assets/dossier-hacker.png',
    githubUrl: 'https://github.com/0xarya/glitch-forge-dsp',
    demoUrl: 'https://glitchforge.0xarya.dev',
    metrics: [
      { label: 'KERNEL', value: 'WASM SIMD' },
      { label: 'SHADERS', value: '18 PASSES' },
    ],
    layoutVariant: 'skew-right',
  },
  {
    id: 'phantom-auth',
    code: 'PRJ_04 // KERNEL_AUDIT',
    title: 'PHANTOM_TRACE // SYSCALL_AUDITOR',
    tagline: 'Lightweight Linux container syscall profiler & policy generator',
    description:
      'Captures runtime syscalls of sandboxed containers and automatically synthesizes minimal seccomp-bpf allowlists to shrink attack surface without breaking production workloads.',
    architectureNote:
      'eBPF ring-buffer tracepoint collector in C + Python policy synthesizer + SARIF security report export.',
    technologies: ['C', 'eBPF', 'Python', 'Docker', 'Linux'],
    accent: 'green',
    image: '/assets/project-netwatch.png',
    githubUrl: 'https://github.com/0xarya/phantom-trace',
    metrics: [
      { label: 'OVERHEAD', value: '< 1.8% CPU' },
      { label: 'REDUCTION', value: '-74% SYSCALLS' },
    ],
    layoutVariant: 'wide-banner',
  },
];

export const SKILLS: SkillNode[] = [
  {
    name: 'TypeScript',
    category: 'LANGUAGES',
    tier: 'CORE',
    context: 'Strict type-level architectures, React/Vite apps, Node/Bun tooling',
    commandHint: 'tsc --strict --noEmit',
  },
  {
    name: 'Rust',
    category: 'LANGUAGES',
    tier: 'CORE',
    context: 'Async network daemons, CLI utilities, WASM compute kernels',
    commandHint: 'cargo build --release',
  },
  {
    name: 'Python',
    category: 'LANGUAGES',
    tier: 'CORE',
    context: 'Security automation, ML pipelines, FastAPI backends',
    commandHint: 'uv run pytest -q',
  },
  {
    name: 'C / C++',
    category: 'LANGUAGES',
    tier: 'ACTIVE',
    context: 'Systems programming, eBPF probes, WebAssembly DSP',
    commandHint: 'clang -O3 -target bpf',
  },
  {
    name: 'Go',
    category: 'LANGUAGES',
    tier: 'ACTIVE',
    context: 'Concurrent proxies, WebRTC signaling, single-binary CLIs',
    commandHint: 'go test -race ./...',
  },
  {
    name: 'GLSL / WGSL',
    category: 'LANGUAGES',
    tier: 'EXPLORING',
    context: 'CRT scanline shaders, chromatic aberration, WebGPU compute',
    commandHint: 'glslangValidator -V',
  },
  {
    name: 'React 18 / Next.js',
    category: 'FRAMEWORKS',
    tier: 'CORE',
    context: 'Interactive UIs, custom hooks, accessible component systems',
    commandHint: 'vite build --mode prod',
  },
  {
    name: 'Tokio / Axum',
    category: 'FRAMEWORKS',
    tier: 'ACTIVE',
    context: 'High-concurrency WebSocket & REST microservices in Rust',
    commandHint: 'cargo run --bin server',
  },
  {
    name: 'FastAPI',
    category: 'FRAMEWORKS',
    tier: 'ACTIVE',
    context: 'Typed async APIs, OpenAPI schemas, worker queues',
    commandHint: 'uvicorn app:main --reload',
  },
  {
    name: 'WebGL2 / Three.js',
    category: 'FRAMEWORKS',
    tier: 'ACTIVE',
    context: 'Hardware-accelerated data visualization & shader pipelines',
    commandHint: 'gl.drawArraysInstanced()',
  },
  {
    name: 'Linux / eBPF',
    category: 'SYSTEMS_&_TOOLS',
    tier: 'CORE',
    context: 'Kernel tracing, namespaces, seccomp-bpf, systemd',
    commandHint: 'bpftool prog list',
  },
  {
    name: 'Docker & K8s',
    category: 'SYSTEMS_&_TOOLS',
    tier: 'ACTIVE',
    context: 'Multi-stage builds, rootless containers, local clusters',
    commandHint: 'docker compose up -d',
  },
  {
    name: 'Git / GitHub Actions',
    category: 'SYSTEMS_&_TOOLS',
    tier: 'CORE',
    context: 'CI/CD pipelines, automated security scanning, release ops',
    commandHint: 'git rebase -i HEAD~3',
  },
  {
    name: 'Wireshark / Burp',
    category: 'SYSTEMS_&_TOOLS',
    tier: 'ACTIVE',
    context: 'Packet forensics, TLS inspection, CTF reverse engineering',
    commandHint: 'tshark -i eth0 -Y http2',
  },
];

export const ARCHIVE_PACKETS: ArchivePacket[] = [
  {
    id: 'pkt-01',
    packetCode: 'PKT_01 // 0xFF',
    timestamp: '2026.10',
    type: 'HACKATHON',
    title: '1ST PLACE // CYBERPUNK_NETSEC HACKATHON',
    org: 'ETHGlobal / Bay Area Security Collective',
    summary:
      'Built an autonomous eBPF intrusion-detection daemon + WebGL packet visualizer in 36 hours. Awarded Best Systems & Security Hack out of 140 teams.',
    tags: ['eBPF', 'Rust', 'WebGL2', '1st Place'],
    accent: 'green',
  },
  {
    id: 'pkt-02',
    packetCode: 'PKT_02 // 0xA8',
    timestamp: '2026.07',
    type: 'ACHIEVEMENT',
    title: 'TOP 1% // PICOCTF & DEFCON QUALS',
    org: 'University CTF Team (TEAM_OVERRIDE)',
    summary:
      'Lead binary exploitation & web cryptography solver. Authored 6 custom exploit scripts for heap/ROP challenges and automated flag-submission tooling.',
    tags: ['Binary Exp', 'Crypto', 'Reverse Eng'],
    accent: 'magenta',
  },
  {
    id: 'pkt-03',
    packetCode: 'PKT_03 // 0xE5',
    timestamp: '2026.04',
    type: 'WORKSHOP',
    title: 'SPEAKER // "SHADERS, GLITCH ART & GPU PIPELINES"',
    org: 'ACM Student Chapter // Systems & Graphics Lab',
    summary:
      'Delivered a hands-on 90-minute technical workshop teaching 80+ CS students how to write GLSL chromatic aberration, halftone dithering, and CRT scanline shaders.',
    tags: ['GLSL', 'WebGL', 'Workshop Lead'],
    accent: 'cyan',
  },
  {
    id: 'pkt-04',
    packetCode: 'PKT_04 // 0x65',
    timestamp: '2025.11',
    type: 'CERTIFICATION',
    title: 'CERTIFIED // OSCP-TRACK & LINUX FOUNDATION KCNA',
    org: 'Cloud Native Computing Foundation / OffSec',
    summary:
      'Validated cloud-native Kubernetes security fundamentals alongside hands-on penetration testing methodology, privilege escalation, and network pivoting.',
    tags: ['Kubernetes', 'Security', 'Linux'],
    accent: 'violet',
  },
  {
    id: 'pkt-05',
    packetCode: 'PKT_05 // 0xB5',
    timestamp: '2025.08',
    type: 'HACKATHON',
    title: 'FINALIST // AI + SYSTEMS INFRASTRUCTURE TRACK',
    org: 'CalHacks 12.0',
    summary:
      'Engineered a local-first semantic code-search CLI in Rust with memory-mapped vector indices, cutting query latency below 12ms on 100k-line repos.',
    tags: ['Rust', 'SIMD', 'CLI'],
    accent: 'green',
  },
];

export const CONTACT_CHANNELS = [
  {
    id: 'email',
    label: 'EMAIL_UPLINK',
    value: 'arya@0xarya.dev',
    href: 'mailto:arya@0xarya.dev',
    command: 'mail -s "SIGNAL" arya@0xarya.dev',
  },
  {
    id: 'github',
    label: 'GITHUB_NODE',
    value: 'github.com/0xarya',
    href: 'https://github.com/0xarya',
    command: 'git clone https://github.com/0xarya',
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN_ID',
    value: 'linkedin.com/in/0xarya',
    href: 'https://linkedin.com/in/0xarya',
    command: 'curl -L linkedin.com/in/0xarya',
  },
  {
    id: 'x',
    label: 'X // SIGNAL',
    value: '@0xarya_dev',
    href: 'https://x.com/0xarya_dev',
    command: 'ssh signal@x.com/0xarya_dev',
  },
];
