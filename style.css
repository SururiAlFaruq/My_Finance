:root {
  --bg-base: #F7F4EE;
  --surface: #FFFDF9;
  --ink-dark: #1E1A16;
  --ink-muted: #6A6157;
  --gold-main: #B6852E;
  --gold-light: #F6E2B3;
  --gold-dark: #745112;
  --terracotta: #B8523B;
  --amber: #C9822B;
  --teal: #1E7A6E;
  --royal-blue: #34628E;
  --rose-coral: #B84A62;
  --card-grad-1: #1E1916;
  --card-grad-2: #34261E;
  --card-grad-3: #4E3524;
  --card-grad-4: #243E3C;
  --line-soft: rgba(30, 26, 22, 0.09);
  --ease-ios: cubic-bezier(0.22, 1, 0.36, 1);
}

body[data-theme="emerald"] {
  --bg-base: #F1F6F4;
  --terracotta: #1B7562;
  --amber: #2A7890;
  --teal: #187C5C;
  --rose-coral: #238694;
  --card-grad-1: #132421;
  --card-grad-2: #1B3A35;
  --card-grad-3: #224F4D;
  --card-grad-4: #36472B;
}

body[data-theme="berry"] {
  --bg-base: #F6F1F7;
  --terracotta: #964163;
  --amber: #B86B3E;
  --teal: #2B756B;
  --rose-coral: #A84672;
  --card-grad-1: #201526;
  --card-grad-2: #362242;
  --card-grad-3: #522E4B;
  --card-grad-4: #2A4161;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  -webkit-tap-highlight-color: transparent;
}

html,
body {
  min-height: 100dvh;
  background-color: var(--bg-base);
  color: var(--ink-dark);
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-variant-numeric: tabular-nums;
  line-height: 1.45;
  transition: background-color 0.3s var(--ease-ios);
}

.hidden {
  display: none !important;
}

/* --- PIN & BIOMETRIK --- */
.pin-overlay {
  position: fixed;
  inset: 0;
  padding: calc(20px + env(safe-area-inset-top)) 20px calc(24px + env(safe-area-inset-bottom));
  background: linear-gradient(165deg, #FAF7F2 0%, var(--bg-base) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.pin-box {
  width: 100%;
  max-width: 356px;
  text-align: center;
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-radius: 26px;
  padding: 26px 20px 22px;
  box-shadow: 0 18px 42px rgba(30, 26, 22, 0.08);
}

.brand-emblem {
  font-size: 24px;
  color: var(--gold-main);
  margin-bottom: 4px;
}

.brand-title {
  font-family: 'Cinzel', serif;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 3px;
  color: var(--ink-dark);
}

.pin-subtitle {
  font-size: 12px;
  color: var(--ink-muted);
  margin-top: 6px;
}

.bio-choice-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 14px;
}

.bio-choice-row:has(.bio-trigger:not(.hidden):only-child) {
  grid-template-columns: 1fr;
}

.bio-trigger {
  width: 100%;
  padding: 10px 10px;
  border-radius: 12px;
  border: 1px solid rgba(182, 133, 46, 0.36);
  background: #FAF5EB;
  color: var(--ink-dark);
  font-weight: 700;
  font-size: 11.5px;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.2s ease;
}

.bio-trigger:active {
  transform: scale(0.97);
  background: #F2E7D0;
}

.pin-dots {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin: 20px 0;
}

.pin-dots span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1.5px solid var(--gold-main);
  background: transparent;
  transition: all 0.2s var(--ease-ios);
}

.pin-dots span.filled {
  background: var(--gold-main);
  transform: scale(1.15);
}

.pin-dots.shake {
  animation: shake 0.35s ease;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-8px); }
  75% { transform: translateX(8px); }
}

.keypad {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.keypad button {
  height: 52px;
  border-radius: 14px;
  border: 1px solid var(--line-soft);
  background: #FCFBF8;
  color: var(--ink-dark);
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
}

.keypad button:active {
  background: #EFE7D8;
  transform: scale(0.96);
}

.keypad .key-fn {
  color: var(--terracotta);
  font-size: 14px;
  font-weight: 700;
}

.pin-hint {
  margin-top: 14px;
  font-size: 11px;
  color: var(--ink-muted);
}

/* --- LAYOUT UTAMA --- */
.app-wrapper {
  max-width: 520px;
  margin: 0 auto;
  padding: calc(16px + env(safe-area-inset-top)) 16px calc(96px + env(safe-area-inset-bottom));
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 14px;
}

.app-eyebrow {
  display: block;
  font-size: 11px;
  letter-spacing: 0.4px;
  font-weight: 700;
  color: var(--gold-dark);
}

.app-heading {
  font-family: 'Cinzel', serif;
  font-size: 20px;
  font-weight: 700;
  color: var(--ink-dark);
  margin-top: 1px;
}

.corner-date-text {
  font-size: 11px;
  font-weight: 500;
  color: var(--ink-muted);
  margin-top: 2px;
}

.top-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.icon-btn {
  width: 36px;
  height: 36px;
  border-radius: 11px;
  border: 1px solid var(--line-soft);
  background: var(--surface);
  color: var(--ink-dark);
  font-size: 14px;
  cursor: pointer;
}

/* --- KARTU SALDO UTAMA --- */
.wealth-card {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, var(--card-grad-1) 0%, var(--card-grad-2) 55%, var(--card-grad-3) 100%);
  border: 1px solid rgba(246, 226, 179, 0.25);
  border-radius: 24px;
  padding: 20px;
  color: #FFFDF9;
  box-shadow: 0 14px 32px rgba(30, 26, 22, 0.14);
  margin-bottom: 14px;
}

.card-glow {
  position: absolute;
  top: -45px;
  right: -35px;
  width: 170px;
  height: 170px;
  background: radial-gradient(circle, rgba(246, 226, 179, 0.22) 0%, transparent 72%);
  pointer-events: none;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-label {
  font-size: 10.5px;
  letter-spacing: 2px;
  color: var(--gold-light);
  font-weight: 700;
}

.privacy-btn {
  background: rgba(255, 253, 249, 0.12);
  border: 1px solid rgba(246, 226, 179, 0.28);
  border-radius: 8px;
  padding: 4px 8px;
  color: var(--gold-light);
  cursor: pointer;
  font-size: 12px;
}

.balance-amount {
  font-size: 29px;
  font-weight: 700;
  letter-spacing: -0.4px;
  margin: 8px 0 14px;
  color: #FFFFFF;
}

.wallet-pills {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 14px;
}

.wallet-pill {
  background: rgba(255, 253, 249, 0.08);
  border: 1px solid rgba(255, 253, 249, 0.12);
  border-radius: 13px;
  padding: 8px 10px;
}

.wallet-pill span {
  display: block;
  font-size: 10px;
  color: rgba(255, 253, 249, 0.72);
}

.wallet-pill strong {
  font-size: 12px;
  font-weight: 600;
  color: #FFFDF9;
}

.cashflow-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 253, 249, 0.14);
}

.cf-item {
  display: flex;
  align-items: center;
  gap: 9px;
}

.cf-dot {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 700;
}

.cf-item.income .cf-dot {
  background: rgba(30, 122, 110, 0.35);
  color: #88E6D6;
}

.cf-item.expense .cf-dot {
  background: rgba(184, 82, 59, 0.35);
  color: #F7A896;
}

.cf-item small {
  font-size: 10.5px;
  color: rgba(255, 253, 249, 0.72);
}

.cf-item p {
  font-size: 13px;
  font-weight: 700;
  color: #FFFDF9;
}

.cf-divider {
  width: 1px;
  height: 26px;
  background: rgba(255, 253, 249, 0.14);
}

/* --- NAVIGASI TAB --- */
.nav-tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  background: #ECE6DC;
  border: 1px solid var(--line-soft);
  border-radius: 14px;
  padding: 4px;
  margin-bottom: 14px;
  gap: 2px;
}

.nav-btn {
  background: transparent;
  border: none;
  color: var(--ink-muted);
  padding: 8px 4px;
  border-radius: 11px;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s var(--ease-ios);
}

.nav-btn.active {
  background: var(--surface);
  color: var(--ink-dark);
  font-weight: 700;
  box-shadow: 0 3px 10px rgba(30, 26, 22, 0.08);
}

.tab-content {
  display: none;
}

.tab-content.active {
  display: block;
}

/* --- ALERT & PROGRESS --- */
.budget-alert-banner {
  margin-bottom: 12px;
  padding: 10px 13px;
  border-radius: 14px;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid var(--line-soft);
}

.budget-alert-banner.warn {
  background: #FDF4E3;
  color: #7A4B0E;
  border-left: 3.5px solid var(--amber);
}

.budget-alert-banner.danger {
  background: #FDEAE7;
  color: #84251B;
  border-left: 3.5px solid var(--terracotta);
}

.daily-pace-note {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px dashed var(--line-soft);
  font-size: 11.5px;
  font-weight: 500;
  color: var(--ink-muted);
}

.glass-panel {
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-radius: 20px;
  padding: 15px;
  box-shadow: 0 6px 20px rgba(30, 26, 22, 0.04);
  margin-bottom: 12px;
}

.panel-header,
.panel-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}

.panel-footer {
  margin-top: 8px;
  color: var(--ink-muted);
  font-size: 11.5px;
}

.gold-text {
  color: var(--gold-dark);
  font-weight: 700;
}

.text-emerald {
  color: var(--teal);
}

.text-danger {
  color: var(--terracotta);
}

.progress-track {
  width: 100%;
  height: 7px;
  background: rgba(30, 26, 22, 0.08);
  border-radius: 99px;
  overflow: hidden;
  margin-top: 10px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--teal), var(--gold-main));
  border-radius: 99px;
  transition: width 0.35s var(--ease-ios);
}

.progress-fill.warning {
  background: var(--amber);
}

.progress-fill.danger {
  background: var(--terracotta);
}

/* --- FILTER & TRANSAKSI --- */
.filter-bar {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 8px;
}

.filter-bar-sub,
.search-wrap {
  margin-bottom: 8px;
}

.input-glass {
  width: 100%;
  background: #FCFBF8;
  border: 1px solid var(--line-soft);
  border-radius: 12px;
  padding: 10px 12px;
  color: var(--ink-dark);
  font-family: inherit;
  font-size: 13px;
  outline: none;
}

.input-glass:focus {
  border-color: var(--gold-main);
}

.trx-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 6px 0 8px;
  padding: 0 2px;
}

.trx-hint-text {
  font-size: 11px;
  color: var(--ink-muted);
}

.transaction-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.transaction-list.ios-notif-stack.collapsed {
  padding-bottom: 22px;
}

.transaction-list.ios-notif-stack.collapsed .swipe-item {
  position: relative;
  margin-top: -54px;
  transition: transform 0.3s var(--ease-ios), margin-top 0.3s var(--ease-ios), opacity 0.25s ease;
}

.transaction-list.ios-notif-stack.collapsed .swipe-item:first-child {
  margin-top: 0;
  z-index: 30;
}

.transaction-list.ios-notif-stack.collapsed .swipe-item:nth-child(2) {
  transform: scale(0.955) translateY(2px);
  opacity: 0.92;
  z-index: 29;
}

.transaction-list.ios-notif-stack.collapsed .swipe-item:nth-child(3) {
  transform: scale(0.91) translateY(4px);
  opacity: 0.8;
  z-index: 28;
}

.transaction-list.ios-notif-stack.collapsed .swipe-item:nth-child(n+4) {
  display: none;
}

.swipe-item {
  position: relative;
  overflow: hidden;
  border-radius: 16px;
}

.swipe-actions-tray {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: stretch;
  gap: 6px;
  padding: 3px;
  z-index: 1;
}

.swipe-action-btn {
  border: none;
  border-radius: 12px;
  padding: 0 13px;
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 700;
  color: #FFFDF9;
  cursor: pointer;
}

.swipe-action-btn.edit {
  background: var(--amber);
}

.swipe-action-btn.delete {
  background: var(--terracotta);
}

.trx-card {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-left: 3.5px solid var(--gold-main);
  border-radius: 16px;
  padding: 11px 13px;
  touch-action: pan-y;
  user-select: none;
  transition: transform 0.3s var(--ease-ios);
}

.trx-card.income-card {
  border-left-color: var(--teal);
}

.trx-card.expense-card {
  border-left-color: var(--terracotta);
}

.trx-card.dragging {
  transition: none;
}

.trx-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.trx-badge {
  width: 36px;
  height: 36px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  font-size: 14px;
  font-weight: 700;
  flex-shrink: 0;
  background: #F4EFE8;
}

.trx-info {
  min-width: 0;
}

.trx-info h4 {
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.trx-meta {
  font-size: 11px;
  color: var(--ink-muted);
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.trx-right {
  text-align: right;
  flex-shrink: 0;
  margin-left: 8px;
}

.trx-amount {
  font-size: 13px;
  font-weight: 700;
}

.trx-swipe-cue {
  display: block;
  font-size: 10px;
  color: var(--ink-muted);
  margin-top: 2px;
}

/* --- LAPORAN & PDF WA --- */
.btn-mini-gold {
  padding: 7px 11px;
  border-radius: 10px;
  border: 1px solid rgba(182, 133, 46, 0.35);
  background: #F9F2E4;
  color: var(--gold-dark);
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}

.swell-box {
  margin-top: 10px;
  padding: 10px 12px;
  border-radius: 13px;
  background: #FAF5EC;
  border: 1px solid rgba(182, 133, 46, 0.22);
  font-size: 12px;
  color: var(--ink-dark);
}

.report-summary-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 12px;
}

.report-stat {
  background: #FCFBF8;
  border: 1px solid var(--line-soft);
  border-radius: 14px;
  padding: 11px;
}

.report-stat small {
  display: block;
  font-size: 11px;
  color: var(--ink-muted);
  margin-bottom: 3px;
}

.breakdown-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.stack-toggle-btn {
  padding: 5px 11px;
  border-radius: 99px;
  border: 1px solid var(--line-soft);
  background: #FAF6F0;
  color: var(--ink-dark);
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.ios-notif-stack {
  position: relative;
}

.ios-notif-stack.collapsed {
  padding-bottom: 24px;
}

.ios-notif-stack.collapsed .ios-notif-card {
  position: relative;
  margin-top: -56px;
  transition: transform 0.3s var(--ease-ios), margin-top 0.3s var(--ease-ios), opacity 0.25s ease;
}

.ios-notif-stack.collapsed .ios-notif-card:first-child {
  margin-top: 0;
  z-index: 30;
}

.ios-notif-stack.collapsed .ios-notif-card:nth-child(2) {
  transform: scale(0.955) translateY(2px);
  opacity: 0.92;
  z-index: 29;
}

.ios-notif-stack.collapsed .ios-notif-card:nth-child(3) {
  transform: scale(0.91) translateY(4px);
  opacity: 0.8;
  z-index: 28;
}

.ios-notif-stack.collapsed .ios-notif-card:nth-child(n+4) {
  display: none;
}

.ios-notif-stack.expanded {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ios-notif-card {
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-left: 3.5px solid var(--notif-color, var(--terracotta));
  box-shadow: 0 6px 16px rgba(30, 26, 22, 0.06);
  border-radius: 16px;
  padding: 11px 13px;
  cursor: pointer;
  touch-action: pan-y;
}

.ios-notif-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.ios-app-badge {
  position: relative;
  width: 36px;
  height: 36px;
  border-radius: 11px;
  background: var(--notif-color, var(--terracotta));
  color: #FFFDF9;
  font-size: 14px;
  font-weight: 700;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.ios-sub-pill {
  position: absolute;
  right: -4px;
  bottom: -4px;
  min-width: 17px;
  height: 17px;
  padding: 0 4px;
  border-radius: 99px;
  background: var(--surface);
  color: var(--ink-dark);
  border: 1px solid var(--line-soft);
  font-size: 9.5px;
  font-weight: 800;
  display: grid;
  place-items: center;
}

.ios-notif-body {
  flex: 1;
  min-width: 0;
}

.ios-notif-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
}

.ios-notif-title {
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ios-notif-time {
  font-size: 11px;
  font-weight: 700;
  color: var(--notif-color, var(--ink-muted));
}

.ios-notif-desc {
  font-size: 11.5px;
  color: var(--ink-muted);
  margin-top: 2px;
  display: flex;
  justify-content: space-between;
  gap: 8px;
}

.ios-notif-nominal {
  font-weight: 700;
  color: var(--ink-dark);
}

.ios-notif-progress {
  margin-top: 7px;
  height: 4px;
  width: 100%;
  border-radius: 99px;
  background: rgba(30, 26, 22, 0.08);
  overflow: hidden;
}

.ios-notif-progress > span {
  display: block;
  height: 100%;
  border-radius: 99px;
  background: var(--notif-color, var(--gold-main));
}

.ios-stack-caption {
  margin-top: 8px;
  text-align: center;
  font-size: 11px;
  color: var(--ink-muted);
}

/* --- ASISTEN KEUANGAN AI --- */
.mode-pill {
  padding: 4px 10px;
  border-radius: 99px;
  font-size: 10.5px;
  font-weight: 700;
  background: #F4EFE6;
  color: var(--gold-dark);
  border: 1px solid var(--line-soft);
}

.quick-prompts {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.prompt-chip {
  padding: 6px 10px;
  border-radius: 99px;
  border: 1px solid var(--line-soft);
  background: #FAF7F2;
  color: var(--ink-dark);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.prompt-chip:active {
  background: #EFE7D8;
}

.chat-feed {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 310px;
  overflow-y: auto;
  padding: 4px 0;
}

.chat-bubble {
  padding: 10px 12px;
  border-radius: 14px;
  font-size: 12.5px;
  white-space: pre-line;
  line-height: 1.48;
}

.chat-bubble.assistant {
  background: #F7F3EB;
  border: 1px solid var(--line-soft);
  color: var(--ink-dark);
}

.chat-bubble.user {
  align-self: flex-end;
  max-width: 85%;
  background: var(--card-grad-1);
  color: #FFFDF9;
}

.chat-input-row {
  display: flex;
  gap: 8px;
  align-items: center;
}

.btn-send {
  margin-top: 0;
  padding: 10px 14px;
  flex-shrink: 0;
}

/* --- PENGATURAN --- */
.theme-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.theme-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 10px 8px;
  border-radius: 13px;
  border: 1px solid var(--line-soft);
  background: #FCFBF8;
  color: var(--ink-dark);
  font-family: inherit;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.theme-chip.active {
  border-color: var(--gold-main);
  background: #FAF3E3;
}

.theme-swatches {
  display: flex;
  gap: 4px;
}

.theme-swatches i {
  display: block;
  width: 11px;
  height: 11px;
  border-radius: 50%;
}

.section-subtitle {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ink-dark);
}

.bio-desc {
  font-size: 11.5px;
  color: var(--ink-muted);
}

.bio-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.btn-outline-gold {
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid rgba(182, 133, 46, 0.36);
  background: #FAF5EB;
  color: var(--ink-dark);
  font-weight: 700;
  font-size: 12px;
  cursor: pointer;
}

.btn-outline-gold.is-active-method {
  border-color: var(--teal);
  background: #EAF6F3;
  color: var(--teal);
}

.btn-ghost-muted {
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid var(--line-soft);
  background: #FCFBF8;
  color: var(--ink-muted);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.form-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.form-label {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ink-muted);
  margin-bottom: -5px;
}

.form-row-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.btn-gold {
  margin-top: 4px;
  padding: 12px;
  border: none;
  border-radius: 13px;
  background: linear-gradient(135deg, var(--card-grad-1), var(--card-grad-3));
  color: var(--gold-light);
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
}

/* --- FAB & MODAL --- */
.fab-gold {
  position: fixed;
  bottom: calc(20px + env(safe-area-inset-bottom));
  right: calc(50% - 240px);
  width: 54px;
  height: 54px;
  border-radius: 50%;
  border: 1px solid rgba(246, 226, 179, 0.45);
  background: linear-gradient(135deg, var(--card-grad-1), var(--card-grad-3));
  color: var(--gold-light);
  font-size: 26px;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(30, 26, 22, 0.22);
  z-index: 50;
}

@media (max-width: 520px) {
  .fab-gold {
    right: 18px;
  }
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(24, 20, 17, 0.48);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 200;
}

.modal-card {
  width: 100%;
  max-width: 520px;
  background: var(--surface);
  border-top: 2px solid var(--gold-main);
  border-radius: 24px 24px 0 0;
  padding: 20px 18px calc(26px + env(safe-area-inset-bottom));
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.close-btn {
  background: #F2ECE2;
  border: 1px solid var(--line-soft);
  width: 30px;
  height: 30px;
  border-radius: 9px;
  color: var(--ink-muted);
  font-size: 14px;
  cursor: pointer;
}

.type-switch {
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: #ECE6DC;
  padding: 4px;
  border-radius: 12px;
}

.type-btn {
  padding: 8px;
  border: none;
  border-radius: 9px;
  background: transparent;
  color: var(--ink-muted);
  font-weight: 600;
  cursor: pointer;
}

.type-btn.active[data-type="pengeluaran"] {
  background: var(--surface);
  color: var(--terracotta);
  font-weight: 700;
}

.type-btn.active[data-type="pemasukan"] {
  background: var(--surface);
  color: var(--teal);
  font-weight: 700;
}

.input-nominal {
  font-size: 19px;
  font-weight: 700;
}

.empty-state {
  text-align: center;
  padding: 28px 14px;
  color: var(--ink-muted);
  font-size: 12.5px;
}

.toast {
  position: fixed;
  top: calc(14px + env(safe-area-inset-top));
  left: 50%;
  transform: translateX(-50%);
  background: var(--card-grad-1);
  border: 1px solid rgba(246, 226, 179, 0.35);
  color: var(--gold-light);
  font-weight: 600;
  padding: 9px 16px;
  border-radius: 99px;
  font-size: 12px;
  z-index: 1000;
  box-shadow: 0 10px 24px rgba(30, 26, 22, 0.2);
}
