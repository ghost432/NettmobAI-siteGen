#!/usr/bin/env bash
# ============================================================
# deploy.sh — Quantum IA production deploy script
# Usage: bash scripts/deploy.sh
# ============================================================
set -e

SERVER="root@82.165.175.173"
REMOTE_DIR="/var/www/vhosts/quantum-ia"
SSHPASS="sshpass -p 'Zp4MRvVs'"

echo "=== [1/5] Syncing project to server ==="
rsync -avz --delete \
  --exclude='.git' \
  --exclude='node_modules' \
  --exclude='.next' \
  --exclude='apps/web/.next' \
  --exclude='.env' \
  --exclude='.env.local' \
  --exclude='*.log' \
  -e "sshpass -p 'Zp4MRvVs' ssh -o StrictHostKeyChecking=no" \
  "/home/thierry-ninja/Downloads/Quantum IA/" \
  "${SERVER}:${REMOTE_DIR}/"

echo "=== [2/5] Copying production env ==="
sshpass -p 'Zp4MRvVs' scp -o StrictHostKeyChecking=no \
  "/home/thierry-ninja/Downloads/Quantum IA/.env.production" \
  "${SERVER}:${REMOTE_DIR}/.env.production"

echo "=== [3/5] Building Docker image on server ==="
sshpass -p 'Zp4MRvVs' ssh -o StrictHostKeyChecking=no "${SERVER}" bash << 'EOF'
  set -e
  cd /var/www/vhosts/quantum-ia

  # Build the Docker image
  docker compose -f docker-compose.prod.yml build --no-cache web
  echo "Build complete."
EOF

echo "=== [4/5] Starting containers ==="
sshpass -p 'Zp4MRvVs' ssh -o StrictHostKeyChecking=no "${SERVER}" bash << 'EOF'
  set -e
  cd /var/www/vhosts/quantum-ia

  # Stop old process on port 3001 if any (non-docker)
  PID=$(ss -tlnp | grep ':3001 ' | grep -oP 'pid=\K[0-9]+' | head -1) || true
  if [ -n "$PID" ]; then
    echo "Stopping old process on port 3001 (PID $PID)..."
    kill "$PID" 2>/dev/null || true
    sleep 2
  fi

  # Stop old containers if running
  docker compose -f docker-compose.prod.yml down 2>/dev/null || true

  # Start new containers
  docker compose -f docker-compose.prod.yml up -d

  echo "Containers started."
EOF

echo "=== [5/5] Verifying deployment ==="
sleep 10
sshpass -p 'Zp4MRvVs' ssh -o StrictHostKeyChecking=no "${SERVER}" \
  "curl -s -o /dev/null -w 'HTTP Status: %{http_code}\n' http://localhost:3001/"

echo ""
echo "✓ Deployment complete! https://quantuminsightagency.com"
