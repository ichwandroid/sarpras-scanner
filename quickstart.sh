#!/bin/bash

# Quick Start - QR-Code Scanner Production

echo "🚀 QR-Code Scanner - Production Control"
echo "========================================"
echo ""
echo "Available commands:"
echo ""
echo "📦 Development:"
echo "  npm run dev              - Start development server"
echo "  npm run watch:css        - Watch CSS changes"
echo ""
echo "🚀 Production:"
echo "  npm run deploy:pm2       - Deploy with PM2 (recommended)"
echo "  npm run deploy           - Simple production build"
echo ""
echo "📊 Monitoring:"
echo "  npm run status           - Check server status"
echo "  npm run logs             - View production logs"
echo ""
echo "🔧 Control:"
echo "  npm run restart          - Restart production server"
echo "  npm run stop             - Stop production server"
echo ""
echo "========================================"
echo "Current Status:"
pm2 status
