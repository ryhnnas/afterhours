import { spawn } from 'node:child_process';

const FIGCRAFT_CLI = 'C:\\Program Files\\ArtCraft\\FigCraft\\figcraft-cli.exe';
const PORT = process.argv[2] || '7979';

const child = spawn(FIGCRAFT_CLI, ['mcp', '--attach', PORT], {
  stdio: ['pipe', 'pipe', 'pipe'],
});

let buffer = '';
let reqId = 1;
const pending = new Map();

child.stdout.on('data', (chunk) => {
  buffer += chunk.toString('utf8');
  const lines = buffer.split(/\r?\n/);
  buffer = lines.pop() ?? '';
  for (const line of lines) {
    if (!line.trim()) continue;
    try {
      const msg = JSON.parse(line);
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    } catch {
      // ignore non-JSON lines
    }
  }
});

child.stderr.on('data', (chunk) => {
  process.stderr.write(chunk);
});

function sendRpc(method, params = {}) {
  const id = reqId++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    child.stdin.write(
      JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n'
    );
  });
}

function sendNotification(method, params = {}) {
  child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method, params }) + '\n');
}

async function main() {
  // 1. Initialize MCP session
  const initRes = await sendRpc('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'afterhours-designer', version: '1.0.0' },
  });
  sendNotification('notifications/initialized', {});
  console.log('Connected to FigCraft MCP:', initRes?.serverInfo?.name || 'ok');

  // 2. Discover available MCP tools
  const toolsRes = await sendRpc('tools/list', {});
  const tools = toolsRes?.tools || [];
  console.log(
    'Available MCP tools:',
    tools.map((t) => t.name).join(', ')
  );

  const runTool = tools.find((t) => t.name === 'run_command');
  const batchTool = tools.find((t) => t.name === 'batch');

  if (!runTool) {
    throw new Error('run_command tool not exposed by FigCraft MCP server.');
  }
  console.log('run_command schema:', JSON.stringify(runTool.inputSchema));
  if (batchTool) {
    console.log('batch schema:', JSON.stringify(batchTool.inputSchema));
  }

  // Create root frame first and get its ID
  const res1 = await sendRpc('tools/call', {
    name: 'run_command',
    arguments: {
      command: 'frame.create',
      params: {
        name: 'Afterhours — Landing Page (Design 1 Clean)',
        x: 1700,
        y: 100,
        width: 1440,
        height: 2200,
        props: {
          fill: '#F7FAFF',
          clip: true,
        },
      },
    },
  });
  console.log('Create root frame result:', JSON.stringify(res1));

  // Parse numeric frame ID from result text
  const textOut = res1?.content?.[0]?.text || '{}';
  let rootId;
  try {
    rootId = JSON.parse(textOut).id;
  } catch {
    const idMatch = textOut.match(/"id"\s*:\s*(\d+)/);
    rootId = idMatch ? Number(idMatch[1]) : undefined;
  }
  console.log('Root Frame ID:', rootId);

  const pageCommands = [
    // Diagonal Soft Blue Light Ribbon
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: 'Diagonal Light Ribbon',
        x: 540,
        y: -120,
        width: 460,
        height: 980,
        props: {
          rotation: 26,
          fills: [{
            type: 'linearGradient',
            stops: ['#DBEAFE', '#EFF6FF'],
          }],
          opacity: 0.72,
          cornerRadius: 48,
        },
      },
    },
    // Navbar Brand Mark
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: 'Logo Mark',
        x: 96,
        y: 36,
        width: 36,
        height: 36,
        props: {
          fill: '#2563EB',
          cornerRadius: 10,
        },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Afterhours',
        x: 144,
        y: 41,
        props: {
          fontSize: 20,
          fontFamily: 'Inter',
          fontStyle: 'Bold',
          fill: '#0F172A',
        },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Layanan     Portofolio     Proses     Blog     FAQ',
        x: 470,
        y: 45,
        props: {
          fontSize: 14,
          fontFamily: 'Inter',
          fill: '#475569',
        },
      },
    },
    // Navbar CTA Pill
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: 'CTA Nav Button',
        x: 1190,
        y: 32,
        width: 154,
        height: 44,
        props: {
          fill: '#2563EB',
          cornerRadius: 999,
        },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Mulai Proyek ->',
        x: 1216,
        y: 45,
        props: {
          fontSize: 14,
          fontFamily: 'Inter',
          fontStyle: 'SemiBold',
          fill: '#FFFFFF',
        },
      },
    },

    // HERO LEFT COPY
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'DIBANGUN UNTUK PERTUMBUHAN DIGITAL',
        x: 96,
        y: 168,
        props: {
          fontSize: 12,
          fontFamily: 'Inter',
          fontStyle: 'Bold',
          fill: '#2563EB',
        },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Website &\naplikasi untuk',
        x: 96,
        y: 200,
        width: 480,
        props: {
          fontSize: 56,
          fontFamily: 'Inter',
          fontStyle: 'Bold',
          lineHeight: 62,
          fill: '#0F172A',
        },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'progres nyata',
        x: 96,
        y: 324,
        width: 480,
        props: {
          fontSize: 56,
          fontFamily: 'Inter',
          fontStyle: 'Bold',
          lineHeight: 62,
          fill: '#2563EB',
        },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Afterhours membantu bisnis merancang dan membangun website, aplikasi web, serta sistem operasional modern.',
        x: 96,
        y: 408,
        width: 440,
        props: {
          fontSize: 16,
          fontFamily: 'Inter',
          lineHeight: 26,
          fill: '#475569',
        },
      },
    },
    // Hero Buttons
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: 'Hero Primary Button',
        x: 96,
        y: 492,
        width: 170,
        height: 48,
        props: {
          fill: '#2563EB',
          cornerRadius: 999,
        },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Mulai Proyek ->',
        x: 126,
        y: 507,
        props: {
          fontSize: 14,
          fontFamily: 'Inter',
          fontStyle: 'SemiBold',
          fill: '#FFFFFF',
        },
      },
    },
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: 'Hero Secondary Button',
        x: 282,
        y: 492,
        width: 164,
        height: 48,
        props: {
          fill: '#FFFFFF',
          stroke: '#CBD5E1',
          strokeWeight: 1,
          cornerRadius: 999,
        },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Lihat Portofolio',
        x: 312,
        y: 507,
        props: {
          fontSize: 14,
          fontFamily: 'Inter',
          fontStyle: 'SemiBold',
          fill: '#334155',
        },
      },
    },

    // HERO CENTER — 3D LAYERED GLASS / CERAMIC SLABS
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: '3D Glass Slab 1 (Back)',
        x: 610,
        y: 230,
        width: 220,
        height: 290,
        props: {
          rotation: -22,
          fill: '#DBEAFE',
          stroke: '#FFFFFF',
          strokeWeight: 2,
          opacity: 0.72,
          cornerRadius: 28,
        },
      },
    },
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: '3D Glass Slab 2 (Cobalt Core)',
        x: 675,
        y: 255,
        width: 225,
        height: 295,
        props: {
          rotation: -20,
          fills: [{
            type: 'linearGradient',
            stops: ['#60A5FA', '#2563EB'],
          }],
          stroke: '#BFDBFE',
          strokeWeight: 2,
          opacity: 0.88,
          cornerRadius: 28,
        },
      },
    },
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: '3D Ceramic Slab 3 (Glossy White)',
        x: 735,
        y: 175,
        width: 225,
        height: 290,
        props: {
          rotation: -18,
          fills: [{
            type: 'linearGradient',
            stops: ['#FFFFFF', '#E0EEFF'],
          }],
          stroke: '#FFFFFF',
          strokeWeight: 2,
          opacity: 0.96,
          cornerRadius: 28,
        },
      },
    },
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: '3D Glass Slab 4 (Azure)',
        x: 805,
        y: 235,
        width: 215,
        height: 285,
        props: {
          rotation: -14,
          fills: [{
            type: 'linearGradient',
            stops: ['#38BDF8', '#2563EB'],
          }],
          stroke: '#E0F2FE',
          strokeWeight: 2,
          opacity: 0.65,
          cornerRadius: 26,
        },
      },
    },
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: '3D Glass Slab 5 (Front Frosted)',
        x: 870,
        y: 195,
        width: 220,
        height: 300,
        props: {
          rotation: -10,
          fill: '#EFF6FF',
          stroke: '#FFFFFF',
          strokeWeight: 2,
          opacity: 0.52,
          cornerRadius: 28,
        },
      },
    },

    // HERO RIGHT STATS RAIL
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: '20+',
        x: 1190,
        y: 175,
        props: { fontSize: 34, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#0F172A' },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Proyek & Modul Dirilis',
        x: 1190,
        y: 218,
        props: { fontSize: 12, fontFamily: 'Inter', fill: '#64748B' },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: '99.9%',
        x: 1190,
        y: 270,
        props: { fontSize: 34, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#0F172A' },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Target Uptime Sistem',
        x: 1190,
        y: 313,
        props: { fontSize: 12, fontFamily: 'Inter', fill: '#64748B' },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: '2x',
        x: 1190,
        y: 365,
        props: { fontSize: 34, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#0F172A' },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Lebih Cepat Go-Live',
        x: 1190,
        y: 408,
        props: { fontSize: 12, fontFamily: 'Inter', fill: '#64748B' },
      },
    },

    // SECTION 01 & 02: PENDEKATAN & LAYANAN
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: '01 Pendekatan Blue Glass Panel',
        x: -20,
        y: 680,
        width: 470,
        height: 330,
        props: {
          fills: [{
            type: 'linearGradient',
            stops: ['#93C5FD', '#DBEAFE'],
          }],
          stroke: '#FFFFFF',
          strokeWeight: 2,
          cornerRadius: [0, 40, 28, 0],
        },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: '/ 01  PENDEKATAN KAMI',
        x: 96,
        y: 724,
        props: { fontSize: 11, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#1E3A8A' },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Cara lebih cerdas\nbangun produk digital',
        x: 96,
        y: 758,
        width: 320,
        props: {
          fontSize: 30,
          fontFamily: 'Inter',
          fontStyle: 'Bold',
          lineHeight: 38,
          fill: '#0F172A',
        },
      },
    },
    // Service Cards 1, 2, 3
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: 'Service Card — Web & App',
        x: 490,
        y: 710,
        width: 270,
        height: 270,
        props: { fill: '#FFFFFF', stroke: '#E2E8F0', strokeWeight: 1, cornerRadius: 24 },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Website & Aplikasi Web',
        x: 516,
        y: 785,
        props: { fontSize: 18, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#0F172A' },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Company profile, booking engine, hingga dashboard kustom.',
        x: 516,
        y: 820,
        width: 220,
        props: { fontSize: 13, fontFamily: 'Inter', lineHeight: 20, fill: '#64748B' },
      },
    },
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: 'Service Card — UI/UX',
        x: 782,
        y: 710,
        width: 270,
        height: 270,
        props: { fill: '#FFFFFF', stroke: '#E2E8F0', strokeWeight: 1, cornerRadius: 24 },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Desain UI/UX & Prototipe',
        x: 808,
        y: 785,
        props: { fontSize: 18, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#0F172A' },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Antarmuka intuitif, design system, dan prototipe interaktif.',
        x: 808,
        y: 820,
        width: 220,
        props: { fontSize: 13, fontFamily: 'Inter', lineHeight: 20, fill: '#64748B' },
      },
    },
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: 'Service Card — AI & Mobile',
        x: 1074,
        y: 710,
        width: 270,
        height: 270,
        props: { fill: '#FFFFFF', stroke: '#E2E8F0', strokeWeight: 1, cornerRadius: 24 },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Mobile App & Otomasi AI',
        x: 1100,
        y: 785,
        props: { fontSize: 18, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#0F172A' },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'PWA, scan QR real-time, serta otomasi workflow bisnis.',
        x: 1100,
        y: 820,
        width: 220,
        props: { fontSize: 13, fontFamily: 'Inter', lineHeight: 20, fill: '#64748B' },
      },
    },

    // SECTION 03: PORTOFOLIO KLIEN (GLAMPING & M-CREW)
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: '/ 03  PORTOFOLIO KLIEN',
        x: 96,
        y: 1120,
        props: { fontSize: 12, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#2563EB' },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Proyek nyata bersama klien',
        x: 96,
        y: 1152,
        props: { fontSize: 38, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#0F172A' },
      },
    },
    // Glamping Showcase Card
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: 'Case Study — Mannangapa Glamping',
        x: 96,
        y: 1230,
        width: 600,
        height: 380,
        props: { fill: '#FFFFFF', stroke: '#DBEAFE', strokeWeight: 2, cornerRadius: 28 },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'MANNANGAPA RIVERSIDE CAMP & VILLAS',
        x: 132,
        y: 1266,
        props: { fontSize: 11, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#2563EB' },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Website & Booking Engine Glamping',
        x: 132,
        y: 1296,
        props: { fontSize: 24, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#0F172A' },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Reservasi online 4 langkah: pencarian unit, paket Camping Ceria / Keluarga / Mandiri / Event, pembayaran & konfirmasi instan.',
        x: 132,
        y: 1340,
        width: 520,
        props: { fontSize: 14, fontFamily: 'Inter', lineHeight: 22, fill: '#475569' },
      },
    },
    // M-Crew Showcase Card
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: 'Case Study — M-Crew Platform',
        x: 744,
        y: 1230,
        width: 600,
        height: 380,
        props: { fill: '#FFFFFF', stroke: '#DBEAFE', strokeWeight: 2, cornerRadius: 28 },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'M-CREW ORGANIZATION PLATFORM',
        x: 780,
        y: 1266,
        props: { fontSize: 11, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#2563EB' },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Dashboard & Management System',
        x: 780,
        y: 1296,
        props: { fontSize: 24, fontFamily: 'Inter', fontStyle: 'Bold', fill: '#0F172A' },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: '15+ modul terintegrasi: analitik KPI, absensi QR event, keuangan kas, LMS, validasi jobdesc, backup Excel & multi-RBAC.',
        x: 780,
        y: 1340,
        width: 520,
        props: { fontSize: 14, fontFamily: 'Inter', lineHeight: 22, fill: '#475569' },
      },
    },

    // FOOTER CTA BANNER
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: 'CTA Footer Banner',
        x: 0,
        y: 1740,
        width: 1440,
        height: 460,
        props: {
          fills: [{
            type: 'linearGradient',
            stops: ['#EFF6FF', '#DBEAFE'],
          }],
        },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Wujudkan ide Anda jadi\nproduk nyata',
        x: 96,
        y: 1840,
        width: 560,
        props: {
          fontSize: 44,
          fontFamily: 'Inter',
          fontStyle: 'Bold',
          lineHeight: 52,
          fill: '#0F172A',
        },
      },
    },
    {
      command: 'node.create',
      params: {
        type: 'rectangle',
        parent: rootId,
        name: 'Footer CTA Button',
        x: 96,
        y: 1980,
        width: 210,
        height: 50,
        props: { fill: '#2563EB', cornerRadius: 999 },
      },
    },
    {
      command: 'text.create',
      params: {
        parent: rootId,
        text: 'Diskusi via WhatsApp ->',
        x: 120,
        y: 1996,
        props: { fontSize: 14, fontFamily: 'Inter', fontStyle: 'SemiBold', fill: '#FFFFFF' },
      },
    },
  ];

  let okCount = 0;
  for (const cmd of pageCommands) {
    const r = await sendRpc('tools/call', {
      name: 'run_command',
      arguments: { command: cmd.command, params: cmd.params },
    });
    if (r?.isError) {
      console.error('Layer error on', cmd.command, r?.content?.[0]?.text);
    } else {
      okCount++;
    }
  }
  console.log(`Successfully drew ${okCount}/${pageCommands.length} layers live into FigCraft!`);

  child.kill();
  process.exit(0);
}

main().catch((err) => {
  console.error('Error:', err.message || err);
  child.kill();
  process.exit(1);
});
