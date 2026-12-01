import { spawn, type ChildProcess } from 'child_process';
import path from 'path';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { seedDemoData, type DemoSeedSummary } from './seedDemoData';

function printStartupBanner(summary: DemoSeedSummary, clientUrl: string, port: string): void {
  const lines = [
    '',
    '============================================================',
    'Chomp Demo Environment Ready',
    '============================================================',
    `Total seeded records: ${summary.totalRecords}`,
    `  Users: ${summary.users}`,
    `  Clubs: ${summary.approvedClubs} approved, ${summary.pendingClubs} pending`,
    `  Memberships: ${summary.memberships}`,
    `  Conversations: ${summary.channels} channels, ${summary.groupChats} group chats, ${summary.directMessages} direct messages`,
    `  Participants: ${summary.participants}`,
    `  Messages: ${summary.messages}`,
    '',
    'Teammate logins (password: Gators2026):',
    '  michael.capelli@ufl.edu  [admin / officer]',
    '  andres.godoy@ufl.edu     [officer]',
    '  alejandrojimenez@ufl.edu [officer]',
    '  spierrelouis@ufl.edu     [officer]',
    '',
    `App URL:     ${clientUrl}`,
    `Backend API: http://localhost:${port}`,
    '============================================================',
    '',
  ];
  console.log(lines.join('\n'));
}

async function startDemo(): Promise<void> {
  const backendDir = path.resolve(__dirname, '../..');
  const frontendDir = path.resolve(backendDir, '../frontend');

  console.log('Starting in-memory MongoDB replica set...');
  const replSet = await MongoMemoryReplSet.create({ replSet: { count: 1 } });

  let shuttingDown = false;
  const children: Array<{ name: string; proc: ChildProcess }> = [];

  async function shutdown(exitCode: number): Promise<void> {
    if (shuttingDown) return;
    shuttingDown = true;

    for (const { proc } of children) {
      if (proc.exitCode === null && proc.signalCode === null && !proc.killed) {
        proc.kill();
      }
    }

    try {
      await replSet.stop();
    } catch (error) {
      console.error('Failed to stop MongoMemoryReplSet:', error);
    }

    process.exit(exitCode);
  }

  process.on('SIGINT', () => {
    void shutdown(0);
  });
  process.on('SIGTERM', () => {
    void shutdown(0);
  });

  const mongoUri = replSet.getUri();
  const port = process.env.PORT || '5000';
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  const sessionSecret = process.env.SESSION_SECRET || 'chomp-demo-session-secret';

  const env: NodeJS.ProcessEnv = {
    ...process.env,
    MONGO_URI: mongoUri,
    PORT: port,
    CLIENT_URL: clientUrl,
    SESSION_SECRET: sessionSecret,
  };

  let summary: DemoSeedSummary;
  try {
    console.log('Seeding UF demo dataset...');
    summary = await seedDemoData(mongoUri);
  } catch (error) {
    await replSet.stop();
    throw error;
  }

  printStartupBanner(summary, clientUrl, port);

  const useShell = process.platform === 'win32';
  const backendProc = spawn('npx', ['tsx', 'src/server.ts'], {
    cwd: backendDir,
    env,
    stdio: 'inherit',
    shell: useShell,
  });
  const frontendProc = spawn('npm', ['run', 'dev'], {
    cwd: frontendDir,
    env: process.env,
    stdio: 'inherit',
    shell: useShell,
  });

  children.push(
    { name: 'backend', proc: backendProc },
    { name: 'frontend', proc: frontendProc }
  );

  for (const { name, proc } of children) {
    proc.on('exit', (code, signal) => {
      if (!shuttingDown) {
        console.error(`${name} exited unexpectedly (code=${code ?? 'null'}, signal=${signal ?? 'null'})`);
        void shutdown(code && code !== 0 ? code : 1);
      }
    });
    proc.on('error', (error) => {
      if (!shuttingDown) {
        console.error(`Failed to start ${name}:`, error);
        void shutdown(1);
      }
    });
  }
}

startDemo().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
