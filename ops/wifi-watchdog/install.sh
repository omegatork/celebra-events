#!/bin/bash
# Installs the WiFi watchdog on a cluster node. Run as root from this folder:
#   sudo bash install.sh
# Idempotent: safe to run again after editing the script.
set -euo pipefail
cd "$(dirname "$0")"
[ "$(id -u)" = 0 ] || { echo "Run with sudo: sudo bash install.sh"; exit 1; }

command -v ping >/dev/null || apt-get install -y -q iputils-ping >/dev/null || echo "(ping not installed; the watchdog will use its TCP check)"
install -m 0755 wifi-watchdog /usr/local/sbin/wifi-watchdog

cat > /etc/systemd/system/wifi-watchdog.service <<'EOF'
[Unit]
Description=WiFi watchdog: reconnect, restart, reload driver or reboot when the gateway is unreachable
After=network.target

[Service]
Type=oneshot
ExecStart=/usr/local/sbin/wifi-watchdog
EOF

cat > /etc/systemd/system/wifi-watchdog.timer <<'EOF'
[Unit]
Description=Run the WiFi watchdog every minute

[Timer]
OnBootSec=5min
OnUnitActiveSec=60s
AccuracySec=5s

[Install]
WantedBy=timers.target
EOF

# Realtek rtw88 cards (mllse02) drop off WiFi with power saving on: turn it off.
IF="$(ip -o link | awk -F': ' '$2 ~ /^wl/ {print $2; exit}')"
DRIVER="$(basename "$(readlink -f "/sys/class/net/$IF/device/driver" 2>/dev/null)" 2>/dev/null || true)"
if [[ "$DRIVER" == rtw88* ]]; then
  cat > /etc/modprobe.d/rtw88-stability.conf <<'EOF'
# Installed by wifi-watchdog/install.sh: power saving makes RTL8821CE drop off WiFi.
options rtw88_core disable_lps_deep=y
options rtw88_pci disable_aspm=y
EOF
  echo "Realtek card ($DRIVER): power saving will be off from the next reboot."
fi

systemctl daemon-reload
systemctl enable --now wifi-watchdog.timer
echo
echo "Installed on $(hostname). Timer:"
systemctl list-timers wifi-watchdog.timer --no-pager | head -2
echo "Logs: journalctl -t wifi-watchdog"
