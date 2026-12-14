import express from 'express';
import { createServer as createViteServer } from 'vite';
import { exec } from 'child_process';
import util from 'util';
import path from 'path';

const execAsync = util.promisify(exec);

async function startServer() {
  const app = express();
  app.use(express.json());

  // API endpoint for Cloudflare deployment
  app.post('/api/deploy/cloudflare', async (req, res) => {
    const { token, accountId, projectName } = req.body;
    if (!token || typeof token !== 'string' || token.trim().length === 0) {
      return res.status(400).json({ error: 'Missing or empty Cloudflare API Token' });
    }

    const safeProject = (projectName || 'vito-agent').replace(/[^a-zA-Z0-9_-]/g, '');

    try {
      console.log(`Starting Cloudflare deployment for project: ${safeProject}...`);

      // 1. Ensure fresh production build
      await execAsync('npm run build');

      const deployEnv = {
        ...process.env,
        CLOUDFLARE_API_TOKEN: token.trim(),
        ...(accountId && typeof accountId === 'string' && accountId.trim()
          ? { CLOUDFLARE_ACCOUNT_ID: accountId.trim() }
          : {}),
      };

      // 2. Ensure Cloudflare Pages project exists
      await execAsync(`npx wrangler pages project create ${safeProject} --production-branch=main`, {
        env: deployEnv,
      }).catch(() => {});

      // 3. Deploy Frontend to Cloudflare Pages from dist directory
      console.log('Deploying frontend to Cloudflare Pages...');
      const pagesResult = await execAsync(
        `npx wrangler pages deploy . --project-name=${safeProject} --branch=main`,
        { cwd: path.resolve('dist'), env: deployEnv }
      );

      // 4. Deploy Backend to Cloudflare Workers
      console.log('Deploying backend to Cloudflare Workers...');
      const workerResult = await execAsync('npx wrangler deploy', { env: deployEnv });

      console.log('Cloudflare deployment completed successfully!');
      return res.json({
        success: true,
        pagesUrl: `https://${safeProject}.pages.dev`,
        workerUrl: `https://${safeProject}.workers.dev`,
        pagesOutput: pagesResult.stdout,
        workerOutput: workerResult.stdout,
      });
    } catch (err: any) {
      console.error('Cloudflare deployment failed:', err);
      return res.status(500).json({
        success: false,
        error: err.message || 'Deployment execution failed',
        stdout: err.stdout,
        stderr: err.stderr,
      });
    }
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', server: 'VITO BYTE STUDIO Backend' });
  });

  const isProduction = process.env.NODE_ENV === 'production';
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve('dist/index.html'));
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 VITO BYTE STUDIO server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
