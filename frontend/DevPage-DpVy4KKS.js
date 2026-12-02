import{u as on,r,s as sn,_ as cn,$ as ln,y as U,j as n,P as j,E as dn,B as s,J as F,b as mn,F as d,a0 as pn,p as m,M as un,a1 as gn,a2 as S,a3 as D,a4 as fn}from"./index-sp-_gDvm.js";const h={project:"Black Shop — магазин виртов и аккаунтов",description:"Полный исходный код приложения (React + TypeScript + Vite + Tailwind). Структура: src/pages — экраны, src/components — UI, src/context — состояние, src/lib — данные и утилиты.",generatedAt:"2026-11-29T11:58:40.357Z",files:[{path:"README.md",content:`# Black Shop — магазин виртов и аккаунтов

Material Design 3 приложение для продажи виртуальной валюты и игровых аккаунтов
(Black Russia). React + TypeScript + Vite + Tailwind CSS + Framer Motion.

## Возможности

- Каталог виртов и аккаунтов: поиск, категории, сортировка (новые / хиты / дешевле / дороже)
- Карточки с 3D-наклоном, бликом, бейджами скидок и счётчиком продаж
- Избранное (персонально для каждого пользователя)
- Хиты продаж и «вы недавно смотрели»
- Корзина с количеством, промокодами и скидками
- Оформление заказа с контактом и комментарием, чек с кнопкой скачивания
- **Аккаунты и роли**: регистрация и вход; роли — Владелец / Администратор / Модератор / Покупатель
  - Владелец (логин \`Kotakbek\` / пароль \`Kotakbek\`): полное управление — товары, заказы,
    статистика, выдача ролей, баны, меню разработчика
  - Администратор: заказы, статистика, блокировка пользователей
  - Модератор: наблюдение за заказами, статистикой и пользователями (только чтение)
  - Покупатель: покупки и свои заказы
- Заказы: свои и все (для владельца и админа), смена статусов
- Профиль: ник, контакт, бейдж роли, статус покупателя (Новичок → Покупатель → VIP → Легенда), выход
- Панель управления: товары (только владелец), заказы, статистика, пользователи с банами и ролями
- Меню разработчика (только владелец): настройки магазина, бегущая строка, промокоды,
  экспорт данных, выгрузка исходного кода файлом, очистка кэша
- Тёмная и светлая темы, звуковые эффекты, конфетти, вибрация
- Бесшовная работа с базой данных платформы (товары, корзина, заказы, избранное)
- **v6.0.0**: ещё быстрее — кэш данных в памяти (каталог, хиты, избранное, статистика,
  заказы) с мгновенным сбросом при изменениях; ленивая загрузка страниц (корзина,
  заказы, профиль, админка, dev) — первый запуск и переключения летают; карточки
  переведены с тяжёлых JS-анимаций на лёгкие CSS-эффекты; анимации стали плавнее и
  медленнее (кнопки, блики, пульсации), добавлены мягкие появления карточек
- **v5.0.0**: ускорение — старт и статистика в один запрос, параллельные обновления,
  мемоизация каталога и карточек; новые анимации (градиент заголовка, парящая FAB,
  свечение статистики); выбор ролей через наглядный диалог с описанием прав

## Структура проекта

\`\`\`
src/
├── App.tsx              — корневой компонент, навигация между экранами
├── App.css              — Material Design 3 дизайн-система и анимации
├── context/AppContext   — глобальное состояние (тема, страница, профиль, сессия, роли)
├── components/          — UI: кнопки, карточки, шторки, конфетти, счётчики, вход
├── pages/               — экраны: каталог, корзина, заказы, профиль, админка, dev
└── lib/                 — данные (DB), авторизация, настройки, форматы, уровни, звуки
\`\`\`

## База данных

- \`products\` — товары (share_owned): каталог, остатки, продажи
- \`cart_items\` — корзина (user, приватная)
- \`orders\` — заказы (managed_user): зеркалируется в \`shop_orders\`
- \`shop_orders\` — заказы (share): доступны всем сотрудникам, хранят \`buyer_login\`
- \`shop_users\` — пользователи магазина (share_owned): логин, пароль (хэш), роль
- \`user_bans\` — блокировки (share): активные баны по логину
- \`favorites\` — избранное (user, приватная)
- \`user_profiles\` — профили покупателей

## Команды

- \`npm run dev\` — локальная разработка
- \`npm run build\` — сборка
- \`npm run lint\` — проверка кода
- \`node scripts/gen-source-bundle.mjs\` — пересобрать модуль выгрузки исходников

## Примечание

Оплата — это статусы заказов, реальных платежей приложение не принимает.
Покупка виртуальных ценностей может нарушать правила игры — ответственность
за использование лежит на покупателе.`},{path:"manifest.json",content:`{
  "navigationBar": {
    "visible": false,
    "title": "Black Shop — магазин виртов и аккаунтов",
    "backgroundColor": "#0B0A0F",
    "foregroundColor": "#E7E0EC"
  }
}`},{path:"package.json",content:`{
  "name": "asap-react-scaffold",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "sandpack:css": "node scripts/build-sandpack-css.mjs",
    "sandpack:css:watch": "node scripts/build-sandpack-css.mjs --watch",
    "build": "tsc -b && vite build",
    "typecheck:all": "tsc -p tsconfig.app.full.json --noEmit && tsc -p tsconfig.node.json --noEmit",
    "test": "vitest",
    "test:run": "vitest run",
    "test:api-contracts": "node --test tests/api-contracts.test.mjs",
    "format": "prettier --write \\"src/**/*.{ts,tsx,js,jsx,cjs,mjs,json,css,scss,md,mdx}\\" \\"service/**/*.{ts,tsx,js,jsx,cjs,mjs,json,css,scss,md,mdx}\\"",
    "format:check": "prettier --check \\"src/**/*.{ts,tsx,js,jsx,cjs,mjs,json,css,scss,md,mdx}\\" \\"service/**/*.{ts,tsx,js,jsx,cjs,mjs,json,css,scss,md,mdx}\\"",
    "lint": "eslint .",
    "lint:strict": "eslint . -c eslint.strict.config.js --max-warnings 0",
    "typecheck:strict": "tsc -p tsconfig.typecheck.strict.json --noEmit",
    "preview": "vite preview"
  },
  "dependencies": {
    "@dnd-kit/accessibility": "^3.1.1",
    "@dnd-kit/core": "^6.3.1",
    "@dnd-kit/modifiers": "^9.0.0",
    "@dnd-kit/sortable": "^10.0.0",
    "@dnd-kit/utilities": "^3.2.2",
    "@fullcalendar/core": "^6.1.19",
    "@fullcalendar/daygrid": "^6.1.19",
    "@fullcalendar/react": "^6.1.19",
    "@gsap/react": "^2.1.2",
    "@hookform/resolvers": "^5.2.2",
    "@radix-ui/react-accordion": "^1.2.12",
    "@radix-ui/react-alert-dialog": "^1.1.15",
    "@radix-ui/react-aspect-ratio": "^1.1.8",
    "@radix-ui/react-avatar": "^1.1.11",
    "@radix-ui/react-checkbox": "^1.3.3",
    "@radix-ui/react-collapsible": "^1.1.12",
    "@radix-ui/react-dialog": "^1.1.15",
    "@radix-ui/react-label": "^2.1.8",
    "@radix-ui/react-popover": "^1.1.15",
    "@radix-ui/react-progress": "^1.1.8",
    "@radix-ui/react-radio-group": "^1.3.8",
    "@radix-ui/react-select": "^2.2.6",
    "@radix-ui/react-separator": "^1.1.8",
    "@radix-ui/react-slider": "^1.3.6",
    "@radix-ui/react-slot": "^1.2.4",
    "@radix-ui/react-switch": "^1.2.6",
    "@radix-ui/react-tabs": "^1.1.13",
    "@radix-ui/react-toast": "^1.2.15",
    "@radix-ui/react-tooltip": "^1.2.8",
    "@react-three/drei": "^9.122.0",
    "@react-three/fiber": "^8.18.0",
    "@tanstack/react-query": "^5.90.12",
    "@tanstack/react-router": "^1.141.2",
    "@tanstack/react-table": "^8.21.3",
    "@use-gesture/react": "^10.3.1",
    "@visx/visx": "^3.12.0",
    "animejs": "^4.3.6",
    "antd-mobile": "^5.42.1",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "^1.1.1",
    "colyseus.js": "^0.16.22",
    "date-fns": "^4.1.0",
    "dayjs": "^1.11.19",
    "echarts": "^6.0.0",
    "echarts-for-react": "^3.0.5",
    "embla-carousel-react": "^8.6.0",
    "fabric": "^6.9.0",
    "face-api.js": "^0.22.2",
    "framer-motion": "^12.23.26",
    "gsap": "^3.14.2",
    "howler": "^2.2.4",
    "html-to-image": "^1.11.13",
    "html2canvas": "^1.4.1",
    "lenis": "^1.3.18",
    "lucide-react": "^0.561.0",
    "marked": "^17.0.1",
    "mathjs": "^15.1.0",
    "matter-js": "^0.20.0",
    "mermaid": "^11.12.2",
    "motion": "^12.35.2",
    "next-themes": "^0.4.6",
    "ogl": "^1.0.11",
    "phaser": "^3.90.0",
    "pixi.js": "^8.16.0",
    "postprocessing": "^6.38.3",
    "qrcode.react": "^4.2.0",
    "react": "^18.3.1",
    "react-day-picker": "^9.12.0",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.68.0",
    "react-icons": "^5.5.0",
    "react-markdown": "^10.1.0",
    "react-router-dom": "^7.10.1",
    "sonner": "^2.0.7",
    "swiper": "^12.0.3",
    "tailwind-merge": "^3.4.0",
    "tailwindcss-animate": "^1.0.7",
    "three": "^0.167.1",
    "tone": "^15.1.22",
    "vaul": "^1.1.2",
    "xlsx": "https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz",
    "zod": "^4.1.13",
    "zustand": "^5.0.9"
  },
  "devDependencies": {
    "@eslint/js": "^9.39.1",
    "@types/howler": "^2.2.12",
    "@types/node": "^24.10.1",
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@types/three": "^0.167.2",
    "@vitejs/plugin-react": "^5.1.1",
    "autoprefixer": "^10.4.22",
    "eslint": "^9.39.1",
    "eslint_d": "^14.3.0",
    "eslint-plugin-react-hooks": "^7.0.1",
    "eslint-plugin-react-refresh": "^0.4.24",
    "fast-glob": "^3.3.3",
    "globals": "^16.5.0",
    "postcss": "^8.5.6",
    "prettier": "^3.8.3",
    "tailwindcss": "^3.4.18",
    "ts-morph": "^27.0.2",
    "typescript": "~5.9.3",
    "typescript-eslint": "^8.46.4",
    "vite": "^7.2.4",
    "vitest": "^4.1.5"
  }
}
`},{path:"index.html",content:`<!doctype html>
<html data-framework="react" data-version="12" data-localstorage-bridge="kv-v1">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no, viewport-fit=cover" />
    <title>灵光闪应用</title>
    <base href="./">
    <link href="https://gw.alipayobjects.com/render/p/yuyan/180023180003946312/material-icons.css" rel="stylesheet"  crossorigin="anonymous">
    <script defer src="base.js"><\/script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"><\/script>
  </body>
</html>
`},{path:"vite.config.ts",content:`import { createLogger, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { blockRemoteImportsPlugin } from './plugins/vite-plugin-block-remote'
import { blockAudioApisPlugin } from './plugins/vite-plugin-block-audio-apis'
import { blockDeviceEventsPlugin } from './plugins/vite-plugin-block-device-events'
import { blockScancodeApisPlugin } from './plugins/vite-plugin-block-scancode-apis'
import { blockGoogleFontImportPlugin } from './plugins/vite-plugin-block-google-font-import'
import { collectLingguangUsagePlugin } from './plugins/vite-plugin-collect-lingguang-usage'
import { blockFileInputPlugin } from './plugins/vite-plugin-block-file-input'
import { blockFetchPlugin } from './plugins/vite-plugin-block-fetch'
import { blockParentWindowAccessPlugin } from './plugins/vite-plugin-block-parent-window-access'
import { blockLingguangEffectLoopPlugin } from './plugins/vite-plugin-block-lingguang-effect-loop'
import { blockAiInputTriggersPlugin } from './plugins/vite-plugin-block-ai-input-triggers'
import { blockFormSubmitPlugin } from './plugins/vite-plugin-block-form-submit'
import { blockReactRouterDomRoutersPlugin } from './plugins/vite-plugin-block-react-router-dom-routers'
import { rewriteSafeAreaEnvPlugin } from './plugins/vite-plugin-rewrite-safe-area-env'
import { asapBuildContractPlugin } from './plugins/vite-plugin-asap-build-contract'
import { injectManifestPlugin } from './plugins/vite-plugin-inject-manifest'
import { injectBuildTimePlugin } from './plugins/vite-plugin-inject-build-time'
import { validateManifestPlugin } from './plugins/vite-plugin-validate-manifest'
import { instrumentCatchPlugin } from './plugins/vite-plugin-instrument-catch'
import { validateAppCssPlugin } from './plugins/vite-plugin-validate-app-css'

const viteLogger = createLogger()
const originalWarn = viteLogger.warn.bind(viteLogger)

viteLogger.warn = (msg, options) => {
  if (msg.includes(\`can't be bundled without type="module" attribute\`)) {
    return
  }
  originalWarn(msg, options)
}

// https://vite.dev/config/
export default defineConfig({
  customLogger: viteLogger,
  plugins: [
    react(),
    blockRemoteImportsPlugin(),
    blockGoogleFontImportPlugin(),
    blockAudioApisPlugin(),
    blockDeviceEventsPlugin(),
    blockScancodeApisPlugin(),
    blockFileInputPlugin(),
    blockFetchPlugin(),
    blockParentWindowAccessPlugin(),
    blockLingguangEffectLoopPlugin(),
    blockAiInputTriggersPlugin(),
    blockFormSubmitPlugin(),
    blockReactRouterDomRoutersPlugin(),
    validateAppCssPlugin(),
    rewriteSafeAreaEnvPlugin(),
    instrumentCatchPlugin(),
    validateManifestPlugin(),
    injectManifestPlugin(),
    collectLingguangUsagePlugin(),
    injectBuildTimePlugin(),
    asapBuildContractPlugin(),
  ],
  build: {
    target: ['chrome80', 'safari15', 'ios15'],
    sourcemap: 'hidden', // 生成 .map 文件
  },
  base: './',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
`},{path:"tailwind.config.js",content:`/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
  	extend: {
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			},
  			'color-1': 'hsl(var(--color-1))',
  			'color-2': 'hsl(var(--color-2))',
  			'color-3': 'hsl(var(--color-3))',
  			'color-4': 'hsl(var(--color-4))',
  			'color-5': 'hsl(var(--color-5))'
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			},
  			rainbow: {
  				'0%': {
  					'background-position': '0%'
  				},
  				'100%': {
  					'background-position': '200%'
  				}
  			},
  			pulse: {
  				'0%, 100%': {
  					boxShadow: '0 0 0 0 var(--pulse-color)'
  				},
  				'50%': {
  					boxShadow: '0 0 0 8px var(--pulse-color)'
  				}
  			},
  			rippling: {
  				'0%': {
  					opacity: '1'
  				},
  				'100%': {
  					transform: 'scale(2)',
  					opacity: '0'
  				}
  			},
  			aurora: {
  				'0%': {
  					backgroundPosition: '0% 50%',
  					transform: 'rotate(-5deg) scale(0.9)'
  				},
  				'25%': {
  					backgroundPosition: '50% 100%',
  					transform: 'rotate(5deg) scale(1.1)'
  				},
  				'50%': {
  					backgroundPosition: '100% 50%',
  					transform: 'rotate(-3deg) scale(0.95)'
  				},
  				'75%': {
  					backgroundPosition: '50% 0%',
  					transform: 'rotate(3deg) scale(1.05)'
  				},
  				'100%': {
  					backgroundPosition: '0% 50%',
  					transform: 'rotate(-5deg) scale(0.9)'
  				}
  			},
  			'shiny-text': {
  				'0%, 90%, 100%': {
  					'background-position': 'calc(-100% - var(--shiny-width)) 0'
  				},
  				'30%, 60%': {
  					'background-position': 'calc(100% + var(--shiny-width)) 0'
  				}
  			},
  			shine: {
  				'0%': {
  					'background-position': '0% 0%'
  				},
  				'50%': {
  					'background-position': '100% 100%'
  				},
  				to: {
  					'background-position': '0% 0%'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			rainbow: 'rainbow var(--speed, 2s) infinite linear',
  			pulse: 'pulse var(--duration) ease-out infinite',
  			rippling: 'rippling var(--duration) ease-out',
  			aurora: 'aurora 8s ease-in-out infinite alternate',
  			'shiny-text': 'shiny-text 8s infinite',
  			shine: 'shine var(--duration) infinite linear'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}

`},{path:"src/main.tsx",content:`// 拦截 console.error 和 console.warn，用 console.log 替代
(function () {
  console.error = function (...args: unknown[]) {
    console.log('[console.error]', ...args);
  };

  console.warn = function (...args: unknown[]) {
    console.log('[console.warn]', ...args);
  };
})();

import { Component, StrictMode, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

type FlashAppErrorPayload = {
  type?: string;
  message?: string;
  stack?: string;
  componentStack?: string;
  errorType?: string;
  artifactId?: string;
  artifactVersion?: string;
  traceId?: string;
  sessionId?: string;
  timestamp?: number;
  buildTime?: string;
  [key: string]: unknown;
};

const BUILD_TIME_META_SELECTOR = 'meta[name="asap-build-time"]';

const getNonEmptyValue = (value: string | undefined, fallback: string): string => {
  return value !== undefined && value !== '' ? value : fallback;
};

const getBuildTime = (): string => {
  return document.querySelector<HTMLMetaElement>(BUILD_TIME_META_SELECTOR)?.content ?? '';
};

const reportFlashAppError = (payload: FlashAppErrorPayload): void => {
  const reportPayload: FlashAppErrorPayload = {
    type: 'flash-app-error',
    ...payload,
    message: getNonEmptyValue(payload.message, 'Unknown react error'),
    artifactId: getNonEmptyValue(payload.artifactId, window.lingguang._getArtifactId()),
    artifactVersion: getNonEmptyValue(payload.artifactVersion, window.lingguang._getArtifactVersion()),
    traceId: getNonEmptyValue(payload.traceId, window.trace_id ?? ''),
    sessionId: getNonEmptyValue(payload.sessionId, window._flashAppSessionId ?? ''),
    timestamp: payload.timestamp ?? Date.now(),
    buildTime: getNonEmptyValue(payload.buildTime, getBuildTime()),
  };

  if (window.parent !== window) {
    window.parent.postMessage(
      {
        type: 'flash-app-error',
        payload: reportPayload,
      },
      '*',
    );
  }
};

type FlashAppErrorBoundaryProps = {
  children: ReactNode;
};

type FlashAppErrorBoundaryState = {
  hasError: boolean;
};

class FlashAppErrorBoundary extends Component<FlashAppErrorBoundaryProps, FlashAppErrorBoundaryState> {
  override state: FlashAppErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): FlashAppErrorBoundaryState {
    return {
      hasError: true,
    };
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    const componentStack = info.componentStack ?? '';

    reportFlashAppError({
      message: getNonEmptyValue(error.message, 'Unknown react error'),
      ...(error.stack !== undefined ? { stack: error.stack } : {}),
      ...(componentStack !== '' ? { componentStack } : {}),
      errorType: 'react-error-boundary',
    });
  }

  override render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root not found');
}

createRoot(rootElement).render(
  <StrictMode>
    {import.meta.env.PROD ? (
      <FlashAppErrorBoundary>
        <App />
      </FlashAppErrorBoundary>
    ) : (
      <App />
    )}
  </StrictMode>,
);
`},{path:"src/App.tsx",content:`import { Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './App.css';
import { AppProvider, useApp } from './context/AppContext';
import { BottomNav } from './components/BottomNav';
import { SnackbarHost } from './components/ui';
import { AuthModal } from './components/AuthModal';
import { HomePage } from './pages/Home';

// Остальные страницы подгружаются только когда пользователь на них заходит —
// это ускоряет первый запуск и переключение вкладок.
const CartPage = lazy(() => import('./pages/CartPage').then((m) => ({ default: m.CartPage })));
const OrdersPage = lazy(() => import('./pages/OrdersPage').then((m) => ({ default: m.OrdersPage })));
const ProfilePage = lazy(() => import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const DevPage = lazy(() => import('./pages/DevPage').then((m) => ({ default: m.DevPage })));

function PageView({ page }: { page: string }) {
  switch (page) {
    case 'cart':
      return <CartPage />;
    case 'orders':
      return <OrdersPage />;
    case 'admin':
      return <AdminPage />;
    case 'dev':
      return <DevPage />;
    case 'profile':
      return <ProfilePage />;
    case 'home':
    default:
      return <HomePage />;
  }
}

function Shell() {
  const { ready, page } = useApp();

  if (!ready) {
    return (
      <div id="container" className="m3-splash">
        <div className="m3-splash-logo m3-splash-logo-pulse">
          <span className="material-icons">sports_esports</span>
        </div>
        <div className="m3-splash-bar">
          <span />
        </div>
        <div className="m3-splash-text">Black Shop загружается…</div>
      </div>
    );
  }

  return (
    <div id="container">
      <main className="m3-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            className="m3-page-wrap"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <Suspense
              fallback={
                <div className="m3-page-loading">
                  <span className="m3-page-loading-spin" />
                  <span>Загружаем…</span>
                </div>
              }
            >
              <PageView page={page} />
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      <BottomNav />
      <SnackbarHost />
      <AuthModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}`},{path:"src/App.css",content:`/* ============================================================
   BLACK SHOP — Material Design 3 design system (dark / light)
   ============================================================ */

:root {
  /* dark theme (default) — seed: lime green on warm dark neutral */
  --m3-primary: #b3d16e;
  --m3-on-primary: #1f2a00;
  --m3-primary-container: #354a00;
  --m3-on-primary-container: #cef08a;
  --m3-secondary: #c2c9ac;
  --m3-on-secondary: #2b3220;
  --m3-secondary-container: #414834;
  --m3-on-secondary-container: #dee5c7;
  --m3-tertiary: #dbc87f;
  --m3-on-tertiary: #3a2f00;
  --m3-tertiary-container: #534514;
  --m3-on-tertiary-container: #f9e49a;
  --m3-error: #ffb4ab;
  --m3-on-error: #690005;
  --m3-error-container: #93000a;
  --m3-on-error-container: #ffdad6;
  --m3-background: #12140e;
  --m3-on-background: #e4e3da;
  --m3-surface: #12140e;
  --m3-on-surface: #e4e3da;
  --m3-surface-variant: #44483c;
  --m3-on-surface-variant: #c4c8b9;
  --m3-surface-dim: #12140e;
  --m3-surface-bright: #383a32;
  --m3-outline: #8e9383;
  --m3-outline-variant: #44483c;
  --m3-surface-container-lowest: #0c0f09;
  --m3-surface-container-low: #1a1d16;
  --m3-surface-container: #1f211a;
  --m3-surface-container-high: #292c24;
  --m3-surface-container-highest: #34372e;
  --m3-shadow: rgba(0, 0, 0, 0.42);
  --m3-ring: rgba(179, 209, 110, 0.45);
  --m3-tag-amber-bg: #544c1c;
  --m3-tag-amber-fg: #ffe082;
  --m3-tag-blue-bg: #1c3d55;
  --m3-tag-blue-fg: #a8d8f0;
  --m3-tag-green-bg: #1d4a2c;
  --m3-tag-green-fg: #a5e6b8;
  --m3-tag-red-bg: #5c2326;
  --m3-tag-red-fg: #ffb4ab;
  --m3-tag-gray-bg: #2e3129;
  --m3-tag-gray-fg: #c4c8b9;
  --m3-gold: #dbc87f;
}

[data-theme='light'] {
  --m3-primary: #4f6713;
  --m3-on-primary: #ffffff;
  --m3-primary-container: #d1ef8b;
  --m3-on-primary-container: #141f00;
  --m3-secondary: #5a6149;
  --m3-on-secondary: #ffffff;
  --m3-secondary-container: #dee6c7;
  --m3-on-secondary-container: #171d0b;
  --m3-tertiary: #6d5d18;
  --m3-on-tertiary: #ffffff;
  --m3-tertiary-container: #f7e18e;
  --m3-on-tertiary-container: #221b00;
  --m3-error: #ba1a1a;
  --m3-on-error: #ffffff;
  --m3-error-container: #ffdad6;
  --m3-on-error-container: #410002;
  --m3-background: #fafbf3;
  --m3-on-background: #1a1c16;
  --m3-surface: #fafbf3;
  --m3-on-surface: #1a1c16;
  --m3-surface-variant: #e1e4d6;
  --m3-on-surface-variant: #44483c;
  --m3-surface-dim: #dadcd1;
  --m3-surface-bright: #fafbf3;
  --m3-outline: #75796b;
  --m3-outline-variant: #c5c8ba;
  --m3-surface-container-lowest: #ffffff;
  --m3-surface-container-low: #f4f5ed;
  --m3-surface-container: #eef0e7;
  --m3-surface-container-high: #e8eae1;
  --m3-surface-container-highest: #e3e4dc;
  --m3-shadow: rgba(58, 62, 44, 0.22);
  --m3-ring: rgba(79, 103, 19, 0.4);
  --m3-tag-amber-bg: #fdf0c8;
  --m3-tag-amber-fg: #7a5c00;
  --m3-tag-blue-bg: #d6ecf8;
  --m3-tag-blue-fg: #0d4a6e;
  --m3-tag-green-bg: #d6f2dd;
  --m3-tag-green-fg: #146b2f;
  --m3-tag-red-bg: #ffdeda;
  --m3-tag-red-fg: #9b0f12;
  --m3-tag-gray-bg: #e8eae1;
  --m3-tag-gray-fg: #4b4f43;
  --m3-gold: #8a7626;
}

html,
body {
  background: var(--m3-background);
  color: var(--m3-on-surface);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

* {
  -webkit-tap-highlight-color: transparent;
}

#container {
  min-height: 100vh;
  background: var(--m3-background);
  color: var(--m3-on-surface);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  padding-top: env(safe-area-inset-top, 0px);
}

.material-icons {
  font-size: 22px;
  user-select: none;
}

/* ---------- Layout ---------- */

.m3-main {
  padding: 10px 14px 0;
  max-width: 560px;
  margin: 0 auto;
}

.m3-page-wrap {
  min-height: calc(100vh - 150px);
}

.m3-page {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.m3-bottom-spacer {
  height: calc(96px + env(safe-area-inset-bottom, 0px));
}

.m3-page-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 2px 2px;
}

.m3-page-title {
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0;
  line-height: 1.2;
}

.m3-page-subtitle {
  font-size: 13px;
  color: var(--m3-on-surface-variant);
  margin-top: 2px;
}

.m3-page-header-right {
  display: flex;
  gap: 6px;
}

/* ---------- Buttons ---------- */

.m3-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  border-radius: 999px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.22s cubic-bezier(0.2, 0.7, 0.3, 1), box-shadow 0.22s ease, background-color 0.22s ease, opacity 0.2s ease;
  letter-spacing: 0.01em;
}

.m3-btn:active {
  transform: scale(0.965);
}

.m3-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.m3-btn-icon {
  font-size: 19px;
}

.m3-btn-sm {
  height: 34px;
  padding: 0 14px;
  font-size: 13px;
}

.m3-btn-md {
  height: 42px;
  padding: 0 20px;
  font-size: 14px;
}

.m3-btn-lg {
  height: 50px;
  padding: 0 26px;
  font-size: 15px;
  width: 100%;
}

.m3-btn-filled {
  background: var(--m3-primary);
  color: var(--m3-on-primary);
  box-shadow: 0 2px 6px var(--m3-shadow);
}

.m3-btn-tonal {
  background: var(--m3-secondary-container);
  color: var(--m3-on-secondary-container);
}

.m3-btn-outlined {
  background: transparent;
  color: var(--m3-primary);
  box-shadow: inset 0 0 0 1px var(--m3-outline);
}

.m3-btn-text {
  background: transparent;
  color: var(--m3-primary);
}

.m3-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: var(--m3-on-surface-variant);
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.22s cubic-bezier(0.2, 0.7, 0.3, 1);
}

.m3-icon-btn:active {
  transform: scale(0.9);
  background: var(--m3-surface-container-high);
}

.m3-icon-btn:disabled {
  opacity: 0.5;
}

.m3-text-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: none;
  background: transparent;
  color: var(--m3-primary);
  font-size: 12.5px;
  font-weight: 600;
  padding: 6px 8px;
  border-radius: 999px;
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.2s ease;
}

.m3-text-btn .material-icons {
  font-size: 17px;
}

.m3-text-btn:active {
  background: var(--m3-surface-container-high);
}

.m3-text-btn-danger {
  color: var(--m3-error);
}

.m3-text-btn:disabled {
  opacity: 0.5;
}

/* ---------- Chips ---------- */

.m3-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 16px;
  border-radius: 999px;
  border: 1px solid var(--m3-outline-variant);
  background: transparent;
  color: var(--m3-on-surface-variant);
  font-size: 13px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.m3-chip:active {
  transform: scale(0.96);
}

.m3-chip-icon {
  font-size: 17px;
}

.m3-chip-selected {
  background: var(--m3-secondary-container);
  color: var(--m3-on-secondary-container);
  border-color: transparent;
}

/* ---------- Segmented ---------- */

.m3-segmented {
  display: inline-flex;
  background: var(--m3-surface-container-high);
  border-radius: 999px;
  padding: 3px;
  gap: 2px;
  max-width: 100%;
  overflow-x: auto;
}

.m3-segmented-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: none;
  background: transparent;
  color: var(--m3-on-surface-variant);
  font-size: 12.5px;
  font-weight: 600;
  font-family: inherit;
  padding: 8px 14px;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.12s ease;
}

.m3-segmented-item:active {
  transform: scale(0.96);
}

.m3-segmented-icon {
  font-size: 16px;
}

.m3-segmented-item-active {
  background: var(--m3-surface);
  color: var(--m3-on-surface);
  box-shadow: 0 1px 3px var(--m3-shadow);
}

/* ---------- Status chip ---------- */

.m3-status {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
}

.m3-status-icon {
  font-size: 14px;
}

.m3-status-amber {
  background: var(--m3-tag-amber-bg);
  color: var(--m3-tag-amber-fg);
}

.m3-status-blue {
  background: var(--m3-tag-blue-bg);
  color: var(--m3-tag-blue-fg);
}

.m3-status-green {
  background: var(--m3-tag-green-bg);
  color: var(--m3-tag-green-fg);
}

.m3-status-red {
  background: var(--m3-tag-red-bg);
  color: var(--m3-tag-red-fg);
}

.m3-status-gray {
  background: var(--m3-tag-gray-bg);
  color: var(--m3-tag-gray-fg);
}

/* ---------- Fields ---------- */

.m3-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  min-width: 0;
}

.m3-field-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--m3-on-surface-variant);
  padding-left: 4px;
}

.m3-input {
  width: 100%;
  box-sizing: border-box;
  height: 48px;
  border-radius: 14px;
  border: 1px solid var(--m3-outline-variant);
  background: var(--m3-surface-container-low);
  color: var(--m3-on-surface);
  padding: 0 14px;
  font-size: 15px;
  font-family: inherit;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.m3-input:focus {
  border-color: var(--m3-primary);
  box-shadow: 0 0 0 2px var(--m3-ring);
}

.m3-input-area {
  height: auto;
  padding: 12px 14px;
  resize: vertical;
  min-height: 72px;
  line-height: 1.45;
}

.m3-field-hint {
  font-size: 11.5px;
  color: var(--m3-on-surface-variant);
  padding-left: 4px;
}

/* hide number spinners */
.m3-input[type='number']::-webkit-outer-spin-button,
.m3-input[type='number']::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.m3-input[type='number'] {
  -moz-appearance: textfield;
  appearance: textfield;
}

/* ---------- Qty stepper ---------- */

.m3-qty {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: var(--m3-surface-container-high);
  border-radius: 999px;
  padding: 3px;
}

.m3-qty-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: var(--m3-on-surface);
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.m3-qty-btn:active {
  background: var(--m3-surface-container-highest);
}

.m3-qty-btn:disabled {
  opacity: 0.35;
}

.m3-qty-btn .material-icons {
  font-size: 17px;
}

.m3-qty-value {
  min-width: 30px;
  text-align: center;
  font-weight: 700;
  font-size: 14.5px;
  font-variant-numeric: tabular-nums;
}

/* ---------- Modal / bottom sheet ---------- */

.m3-modal-root {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.m3-modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(2px);
}

.m3-modal-sheet {
  position: relative;
  width: 100%;
  max-width: 560px;
  max-height: 88vh;
  overflow-y: auto;
  background: var(--m3-surface-container);
  color: var(--m3-on-surface);
  border-radius: 28px 28px 0 0;
  padding: 10px 18px calc(20px + env(safe-area-inset-bottom, 0px));
  box-shadow: 0 -8px 30px var(--m3-shadow);
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}

.m3-modal-grabber {
  width: 40px;
  height: 4px;
  border-radius: 2px;
  background: var(--m3-outline-variant);
  margin: 4px auto 12px;
}

.m3-modal-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 14px;
}

/* ---------- Dialog ---------- */

.m3-dialog {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
  padding: 8px 4px 4px;
}

.m3-dialog-icon-wrap {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--m3-secondary-container);
  color: var(--m3-on-secondary-container);
  display: flex;
  align-items: center;
  justify-content: center;
}

.m3-dialog-icon-wrap .material-icons {
  font-size: 28px;
}

.m3-dialog-icon-danger {
  color: var(--m3-error);
}

.m3-dialog-title {
  font-size: 18px;
  font-weight: 700;
}

.m3-dialog-text {
  font-size: 14px;
  color: var(--m3-on-surface-variant);
  line-height: 1.5;
}

.m3-dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
  width: 100%;
  margin-top: 8px;
}

/* ---------- Snackbar ---------- */

.m3-snackbar {
  position: fixed;
  left: 50%;
  bottom: calc(84px + env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%);
  z-index: 80;
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: min(92vw, 480px);
  padding: 12px 18px;
  border-radius: 14px;
  background: var(--m3-surface-container-highest);
  color: var(--m3-on-surface);
  box-shadow: 0 6px 24px var(--m3-shadow);
  font-size: 13.5px;
  font-weight: 500;
}

.m3-snackbar-icon {
  font-size: 19px;
}

.m3-snackbar-success .m3-snackbar-icon {
  color: var(--m3-primary);
}

.m3-snackbar-error .m3-snackbar-icon {
  color: var(--m3-error);
}

/* ---------- Empty state ---------- */

.m3-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
  padding: 48px 24px;
}

.m3-empty-icon {
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: var(--m3-surface-container-high);
  color: var(--m3-on-surface-variant);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 6px;
}

.m3-empty-icon .material-icons {
  font-size: 34px;
}

.m3-empty-title {
  font-size: 17px;
  font-weight: 700;
}

.m3-empty-text {
  font-size: 13.5px;
  color: var(--m3-on-surface-variant);
  max-width: 260px;
  line-height: 1.5;
}

.m3-empty-action {
  margin-top: 10px;
}

/* ---------- Skeleton ---------- */

.m3-skeleton-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  background: var(--m3-surface-container-low);
  border-radius: 20px;
}

.m3-skeleton {
  position: relative;
  overflow: hidden;
  background: var(--m3-surface-container-high);
  border-radius: 10px;
}

.m3-skeleton::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, var(--m3-surface-container-highest), transparent);
  animation: m3-shimmer 1.4s infinite;
  transform: translateX(-100%);
}

.m3-skeleton-img {
  height: 150px;
  border-radius: 14px;
}

.m3-skeleton-line {
  height: 14px;
}

@keyframes m3-shimmer {
  100% {
    transform: translateX(100%);
  }
}

/* ---------- Hero ---------- */

.m3-hero {
  position: relative;
  overflow: hidden;
  border-radius: 26px;
  padding: 22px 20px;
  background: linear-gradient(135deg, var(--m3-surface-container-highest) 0%, var(--m3-primary-container) 140%);
  box-shadow: 0 4px 18px var(--m3-shadow);
}

[data-theme='dark'] .m3-hero {
  background: linear-gradient(135deg, #1c2412 0%, #33430f 120%);
}

.m3-hero-shine {
  position: absolute;
  top: -60%;
  left: -30%;
  width: 55%;
  height: 220%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.09), transparent);
  transform: rotate(18deg);
  animation: m3-shine 4.5s ease-in-out infinite;
  pointer-events: none;
}

@keyframes m3-shine {
  0%,
  55% {
    left: -40%;
  }
  90%,
  100% {
    left: 120%;
  }
}

.m3-hero-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.m3-hero-logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  background: var(--m3-surface-container-low);
  border-radius: 999px;
  padding: 6px 14px 6px 8px;
}

.m3-hero-logo-icon {
  font-size: 19px;
  color: var(--m3-primary);
}

.m3-hero-logo-text {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.14em;
}

.m3-hero-title {
  font-size: 24px;
  font-weight: 800;
  line-height: 1.18;
  margin: 2px 0 0;
  letter-spacing: -0.02em;
}

.m3-hero-title-accent {
  color: var(--m3-primary);
  background: linear-gradient(90deg, var(--m3-primary), #ff9d5c, #ff4fa3, var(--m3-primary));
  background-size: 260% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: m3-gradient-flow 7s linear infinite;
}

@keyframes m3-gradient-flow {
  to {
    background-position: 260% 0;
  }
}

.m3-hero-sub {
  font-size: 13.5px;
  color: var(--m3-on-surface-variant);
  line-height: 1.45;
  margin: 0;
}

.m3-hero-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
}

.m3-hero-stat {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--m3-on-surface);
  background: var(--m3-surface-container-low);
  padding: 6px 11px;
  border-radius: 999px;
}

.m3-hero-stat-icon {
  font-size: 15px;
  color: var(--m3-gold);
}

/* ---------- Search ---------- */

.m3-search-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--m3-surface-container-high);
  border-radius: 999px;
  padding: 0 14px;
  height: 50px;
  transition: box-shadow 0.2s ease;
}

.m3-search-bar:focus-within {
  box-shadow: 0 0 0 2px var(--m3-ring);
}

.m3-search-icon {
  color: var(--m3-on-surface-variant);
  font-size: 20px;
}

.m3-search-input {
  flex: 1;
  border: none;
  background: transparent;
  color: var(--m3-on-surface);
  font-size: 15px;
  font-family: inherit;
  outline: none;
  min-width: 0;
}

.m3-search-input::placeholder {
  color: var(--m3-on-surface-variant);
}

.m3-search-clear {
  border: none;
  background: transparent;
  color: var(--m3-on-surface-variant);
  cursor: pointer;
  display: flex;
  padding: 6px;
}

.m3-search-clear .material-icons {
  font-size: 19px;
}

/* ---------- Filters ---------- */

.m3-filters {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.m3-cats {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 2px;
  scrollbar-width: none;
}

.m3-cats::-webkit-scrollbar {
  display: none;
}

/* ---------- List meta ---------- */

.m3-list-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
  color: var(--m3-on-surface-variant);
  padding: 0 4px;
}

.m3-meta-muted {
  color: var(--m3-on-surface-variant);
}

.m3-refresh-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: none;
  background: transparent;
  color: var(--m3-primary);
  font-size: 12.5px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 999px;
}

.m3-refresh-icon {
  font-size: 16px;
}

.m3-spin {
  animation: m3-rotate 0.9s linear infinite;
}

@keyframes m3-rotate {
  to {
    transform: rotate(360deg);
  }
}

/* ---------- Grid & product card ---------- */

.m3-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.m3-product-card {
  display: flex;
  flex-direction: column;
  background: var(--m3-surface-container-low);
  border-radius: 22px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.25s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.16);
}

.m3-product-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 26px var(--m3-shadow);
}

.m3-product-card:active {
  transform: scale(0.98);
}

.m3-card-enter {
  opacity: 0;
  animation: m3-card-in 0.45s cubic-bezier(0.2, 0.7, 0.3, 1) forwards;
}

@keyframes m3-card-in {
  from {
    opacity: 0;
    transform: translateY(16px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.m3-product-media {
  position: relative;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: var(--m3-surface-container-high);
}

.m3-product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.m3-product-card:hover .m3-product-img {
  transform: scale(1.06);
}

.m3-product-img-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--m3-on-surface-variant);
}

.m3-product-img-placeholder .material-icons {
  font-size: 40px;
}

.m3-product-tags {
  position: absolute;
  top: 8px;
  left: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: flex-start;
}

.m3-tag {
  font-size: 10.5px;
  font-weight: 700;
  padding: 3.5px 9px;
  border-radius: 999px;
  letter-spacing: 0.02em;
}

.m3-tag-badge {
  background: var(--m3-primary);
  color: var(--m3-on-primary);
}

.m3-tag-sold {
  background: var(--m3-tag-gray-bg);
  color: var(--m3-tag-gray-fg);
}

.m3-tag-low {
  background: var(--m3-tag-amber-bg);
  color: var(--m3-tag-amber-fg);
}

.m3-tag-hidden {
  background: var(--m3-tag-gray-bg);
  color: var(--m3-tag-gray-fg);
  margin-left: 6px;
}

.m3-discount-chip {
  position: absolute;
  right: 8px;
  bottom: 8px;
  background: var(--m3-error);
  color: var(--m3-on-error);
  font-size: 11px;
  font-weight: 800;
  padding: 4px 9px;
  border-radius: 999px;
}

.m3-product-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px 12px;
  flex: 1;
}

.m3-product-cat {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 600;
  color: var(--m3-on-surface-variant);
}

.m3-product-cat-icon {
  font-size: 13px;
}

.m3-product-name {
  font-size: 14px;
  font-weight: 700;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 36px;
}

.m3-product-bottom {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 6px;
  margin-top: auto;
}

.m3-product-price-wrap {
  display: flex;
  flex-direction: column;
}

.m3-product-price {
  font-size: 15.5px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.m3-product-old {
  font-size: 11.5px;
  color: var(--m3-on-surface-variant);
  text-decoration: line-through;
}

.m3-add-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: none;
  background: var(--m3-primary);
  color: var(--m3-on-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.22s cubic-bezier(0.2, 0.7, 0.3, 1), box-shadow 0.2s ease;
  box-shadow: 0 2px 8px var(--m3-shadow);
}

.m3-add-btn:active {
  transform: scale(0.88);
}

.m3-add-btn:disabled {
  background: var(--m3-surface-container-highest);
  color: var(--m3-on-surface-variant);
  box-shadow: none;
}

.m3-add-btn .material-icons {
  font-size: 19px;
}

/* ---------- Stale note ---------- */

.m3-stale-note {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--m3-on-surface-variant);
  background: var(--m3-surface-container-low);
  border-radius: 14px;
  padding: 10px 14px;
  line-height: 1.4;
}

.m3-stale-icon {
  font-size: 17px;
  color: var(--m3-gold);
}

.m3-stale-retry {
  border: none;
  background: transparent;
  color: var(--m3-primary);
  font-weight: 700;
  font-size: 12.5px;
  font-family: inherit;
  cursor: pointer;
  margin-left: auto;
  white-space: nowrap;
}

/* ---------- Product sheet ---------- */

.m3-sheet-product {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.m3-sheet-media {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  background: var(--m3-surface-container-high);
}

.m3-sheet-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.m3-sheet-img-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--m3-on-surface-variant);
}

.m3-sheet-img-placeholder .material-icons {
  font-size: 44px;
}

.m3-sheet-tag {
  position: absolute;
  top: 10px;
  left: 10px;
  font-size: 12px;
}

.m3-sheet-cat {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--m3-on-surface-variant);
}

.m3-sheet-title {
  font-size: 21px;
  font-weight: 800;
  margin: 0;
  line-height: 1.25;
}

.m3-sheet-desc {
  font-size: 14px;
  color: var(--m3-on-surface-variant);
  line-height: 1.55;
  margin: 0;
}

.m3-sheet-price-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.m3-sheet-price {
  font-size: 24px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.m3-sheet-stock {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  font-weight: 600;
  color: var(--m3-on-surface-variant);
}

.m3-stock-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--m3-primary);
}

.m3-stock-dot-low {
  background: var(--m3-gold);
}

.m3-stock-dot-off {
  background: var(--m3-error);
}

.m3-sheet-buy {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 6px;
}

.m3-sheet-buy-btn {
  flex: 1;
}

.m3-sheet-sold-note {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--m3-on-surface-variant);
  background: var(--m3-surface-container-high);
  border-radius: 14px;
  padding: 12px 14px;
}

/* ---------- Bottom nav ---------- */

.m3-bottom-nav {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 50;
  display: flex;
  justify-content: space-around;
  align-items: flex-start;
  background: var(--m3-surface-container);
  border-top: 1px solid var(--m3-outline-variant);
  padding: 4px 6px calc(8px + env(safe-area-inset-bottom, 0px));
  max-width: 560px;
  margin: 0 auto;
}

.m3-nav-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  border: none;
  background: transparent;
  color: var(--m3-on-surface-variant);
  font-family: inherit;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  padding: 6px 14px 4px;
  min-width: 64px;
  transition: color 0.25s ease;
}

.m3-nav-item-active {
  color: var(--m3-on-surface);
}

.m3-nav-icon-wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 32px;
  border-radius: 18px;
  transition: background-color 0.25s ease;
}

.m3-nav-item-active .m3-nav-icon-wrap {
  background: var(--m3-secondary-container);
}

.m3-nav-icon {
  font-size: 23px;
  transition: transform 0.2s ease;
}

.m3-nav-item:active .m3-nav-icon {
  transform: scale(0.85);
}

.m3-nav-badge {
  position: absolute;
  top: -4px;
  right: 4px;
  min-width: 17px;
  height: 17px;
  padding: 0 4px;
  border-radius: 9px;
  background: var(--m3-error);
  color: var(--m3-on-error);
  font-size: 10.5px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}

.m3-nav-indicator {
  position: absolute;
  top: 0;
  width: 0;
  height: 3px;
  border-radius: 2px;
  background: var(--m3-primary);
  transition: width 0.25s ease;
}

.m3-nav-item-active .m3-nav-indicator {
  width: 32px;
}

/* ---------- Cart ---------- */

.m3-cart-item {
  display: flex;
  gap: 12px;
  background: var(--m3-surface-container-low);
  border-radius: 20px;
  padding: 12px;
}

.m3-cart-thumb {
  width: 74px;
  height: 74px;
  border-radius: 14px;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--m3-surface-container-high);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--m3-on-surface-variant);
}

.m3-cart-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.m3-cart-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.m3-cart-name {
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1.3;
}

.m3-cart-price {
  font-size: 14px;
  font-weight: 700;
  color: var(--m3-primary);
  font-variant-numeric: tabular-nums;
}

.m3-cart-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 4px;
}

.m3-cart-remove {
  border: none;
  background: transparent;
  color: var(--m3-error);
  cursor: pointer;
  display: flex;
  padding: 8px;
  border-radius: 50%;
}

.m3-cart-remove .material-icons {
  font-size: 20px;
}

.m3-cart-summary {
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: var(--m3-surface-container);
  border-radius: 22px;
  padding: 16px;
  margin-top: 4px;
}

.m3-cart-summary-row {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: var(--m3-on-surface-variant);
}

.m3-cart-summary-total {
  font-size: 17px;
  font-weight: 800;
  color: var(--m3-on-surface);
  padding-top: 4px;
  border-top: 1px solid var(--m3-outline-variant);
}

.m3-cart-checkout-btn {
  margin-top: 6px;
}

.m3-cart-hint {
  font-size: 11.5px;
  color: var(--m3-on-surface-variant);
  line-height: 1.5;
  margin: 0;
  text-align: center;
}

/* ---------- Checkout ---------- */

.m3-checkout {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.m3-checkout-items {
  display: flex;
  flex-direction: column;
  gap: 6px;
  background: var(--m3-surface-container-low);
  border-radius: 16px;
  padding: 12px 14px;
}

.m3-checkout-item {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  font-size: 13px;
  color: var(--m3-on-surface-variant);
}

.m3-checkout-total {
  display: flex;
  justify-content: space-between;
  font-size: 15px;
  font-weight: 800;
  border-top: 1px solid var(--m3-outline-variant);
  padding-top: 8px;
  margin-top: 2px;
}

.m3-form-row {
  display: flex;
  gap: 10px;
}

.m3-form-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--m3-on-surface-variant);
  padding-left: 4px;
}

.m3-form-image {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.m3-form-image-preview {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 16px;
  overflow: hidden;
  background: var(--m3-surface-container-high);
}

.m3-form-image-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.m3-form-image-clear {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.m3-form-image-clear .material-icons {
  font-size: 17px;
}

.m3-form-error {
  font-size: 12.5px;
  color: var(--m3-error);
}

/* ---------- Order success ---------- */

.m3-order-success {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
  padding: 56px 24px;
}

.m3-order-success-icon {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  background: var(--m3-primary);
  color: var(--m3-on-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 30px var(--m3-ring);
}

.m3-order-success-icon .material-icons {
  font-size: 44px;
}

.m3-order-success-title {
  font-size: 21px;
  font-weight: 800;
  margin: 0;
}

.m3-order-success-text {
  font-size: 14px;
  color: var(--m3-on-surface-variant);
  line-height: 1.55;
  margin: 0;
  max-width: 300px;
}

/* ---------- Orders ---------- */

.m3-order-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: var(--m3-surface-container-low);
  border-radius: 20px;
  padding: 14px;
}

.m3-order-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.m3-order-id {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 0.03em;
}

.m3-order-id-icon {
  font-size: 18px;
  color: var(--m3-primary);
}

.m3-order-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 12px;
  color: var(--m3-on-surface-variant);
}

.m3-order-items {
  display: flex;
  flex-direction: column;
  gap: 5px;
  background: var(--m3-surface-container);
  border-radius: 14px;
  padding: 10px 12px;
}

.m3-order-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}

.m3-order-item-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
}

.m3-order-item-qty {
  color: var(--m3-on-surface-variant);
  font-variant-numeric: tabular-nums;
}

.m3-order-item-price {
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.m3-order-contact,
.m3-order-note {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  color: var(--m3-on-surface-variant);
  background: var(--m3-surface-container);
  border-radius: 12px;
  padding: 8px 12px;
}

.m3-order-contact-icon {
  font-size: 16px;
}

.m3-order-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 2px;
}

.m3-order-total {
  display: flex;
  flex-direction: column;
  font-size: 12px;
  color: var(--m3-on-surface-variant);
}

.m3-order-total strong {
  font-size: 16px;
  color: var(--m3-on-surface);
  font-variant-numeric: tabular-nums;
}

.m3-order-actions {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

.m3-order-final {
  font-size: 12.5px;
  color: var(--m3-on-surface-variant);
  font-style: italic;
}

/* ---------- Profile ---------- */

.m3-profile-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: var(--m3-surface-container-low);
  border-radius: 24px;
  padding: 18px;
}

.m3-profile-top {
  display: flex;
  align-items: center;
  gap: 14px;
}

.m3-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--m3-primary-container), var(--m3-tertiary-container));
  color: var(--m3-on-primary-container);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  font-weight: 800;
  flex-shrink: 0;
}

.m3-profile-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.m3-profile-name {
  font-size: 19px;
  font-weight: 800;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.m3-profile-role {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 600;
  color: var(--m3-on-surface-variant);
}

.m3-profile-role-icon {
  font-size: 15px;
}

.m3-role-owner {
  color: var(--m3-gold);
}

.m3-profile-id {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px dashed var(--m3-outline-variant);
  border-radius: 14px;
  padding: 8px 12px;
  background: transparent;
  color: var(--m3-on-surface-variant);
  font-family: inherit;
  cursor: pointer;
  text-align: left;
}

.m3-profile-id-label {
  font-size: 11px;
  font-weight: 600;
}

.m3-profile-id-value {
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.m3-profile-id-copy {
  font-size: 16px;
  color: var(--m3-primary);
}

.m3-profile-contact {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  color: var(--m3-on-surface-variant);
}

.m3-profile-contact .material-icons {
  font-size: 16px;
  color: var(--m3-primary);
}

.m3-profile-stats {
  display: flex;
  gap: 8px;
}

.m3-profile-stat {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  background: var(--m3-surface-container);
  border-radius: 14px;
  padding: 10px 6px;
}

.m3-profile-stat-value {
  font-size: 15px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.m3-profile-stat-label {
  font-size: 11px;
  color: var(--m3-on-surface-variant);
}

/* ---------- Menu ---------- */

.m3-menu {
  display: flex;
  flex-direction: column;
  background: var(--m3-surface-container-low);
  border-radius: 22px;
  overflow: hidden;
}

.m3-menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  border: none;
  background: transparent;
  color: var(--m3-on-surface);
  font-family: inherit;
  font-size: 14.5px;
  font-weight: 600;
  padding: 14px 16px;
  cursor: pointer;
  text-align: left;
  transition: background-color 0.2s ease;
}

.m3-menu-item:active {
  background: var(--m3-surface-container-high);
}

.m3-menu-item + .m3-menu-item {
  border-top: 1px solid var(--m3-outline-variant);
}

.m3-menu-item-static {
  cursor: default;
}

.m3-menu-icon {
  font-size: 22px;
  color: var(--m3-on-surface-variant);
}

.m3-menu-icon-accent {
  color: var(--m3-primary);
}

.m3-menu-icon-dev {
  color: var(--m3-gold);
}

.m3-menu-text {
  flex: 1;
  min-width: 0;
}

.m3-menu-badge {
  font-size: 11px;
  color: var(--m3-on-surface-variant);
  font-weight: 500;
  background: var(--m3-surface-container-high);
  padding: 3px 9px;
  border-radius: 999px;
}

.m3-menu-arrow {
  font-size: 20px;
  color: var(--m3-on-surface-variant);
}

.m3-switch {
  position: relative;
  width: 48px;
  height: 28px;
  border-radius: 16px;
  border: none;
  background: var(--m3-surface-container-highest);
  cursor: pointer;
  transition: background-color 0.25s ease;
  flex-shrink: 0;
}

.m3-switch-on {
  background: var(--m3-primary);
}

.m3-switch-thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--m3-on-surface-variant);
  transition: transform 0.25s ease, background-color 0.25s ease;
}

.m3-switch-on .m3-switch-thumb {
  transform: translateX(20px);
  background: var(--m3-on-primary);
}

/* ---------- About ---------- */

.m3-about {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
  padding: 6px 2px;
}

.m3-about-logo {
  width: 64px;
  height: 64px;
  border-radius: 20px;
  background: var(--m3-primary-container);
  color: var(--m3-on-primary-container);
  display: flex;
  align-items: center;
  justify-content: center;
}

.m3-about-logo .material-icons {
  font-size: 32px;
}

.m3-about-name {
  font-size: 19px;
  font-weight: 800;
  letter-spacing: 0.06em;
}

.m3-about-text {
  font-size: 13.5px;
  color: var(--m3-on-surface-variant);
  line-height: 1.55;
  margin: 0;
}

.m3-about-note {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--m3-on-surface-variant);
  background: var(--m3-surface-container-high);
  border-radius: 14px;
  padding: 10px 14px;
  text-align: left;
  line-height: 1.45;
}

/* ---------- Admin ---------- */

.m3-admin-tabs {
  display: flex;
  justify-content: center;
}

.m3-admin-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 48px 0;
  color: var(--m3-on-surface-variant);
  font-size: 14px;
}

.m3-admin-product {
  display: flex;
  gap: 12px;
  background: var(--m3-surface-container-low);
  border-radius: 18px;
  padding: 12px;
}

.m3-admin-product-thumb {
  width: 64px;
  height: 64px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--m3-surface-container-high);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--m3-on-surface-variant);
}

.m3-admin-product-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.m3-admin-product-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.m3-admin-product-name {
  font-size: 14px;
  font-weight: 700;
  line-height: 1.3;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}

.m3-admin-product-sub {
  font-size: 12px;
  color: var(--m3-on-surface-variant);
}

.m3-admin-product-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  margin-top: 2px;
}

/* ---------- Stats ---------- */

.m3-stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.m3-stat-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  background: var(--m3-surface-container-low);
  border-radius: 20px;
  padding: 16px;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.m3-stat-card:active {
  transform: scale(0.97);
}

.m3-stat-card-accent {
  background: var(--m3-primary-container);
  color: var(--m3-on-primary-container);
  animation: m3-stat-glow 2.8s ease-in-out infinite;
}

@keyframes m3-stat-glow {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(255, 158, 92, 0);
  }
  50% {
    box-shadow: 0 0 20px 2px rgba(255, 158, 92, 0.32);
  }
}

.m3-stat-card-icon {
  font-size: 22px;
  color: var(--m3-primary);
}

.m3-stat-card-accent .m3-stat-card-icon {
  color: var(--m3-on-primary-container);
}

.m3-stat-card-value {
  font-size: 22px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.m3-stat-card-label {
  font-size: 12px;
  color: var(--m3-on-surface-variant);
}

.m3-stat-card-accent .m3-stat-card-label {
  color: var(--m3-on-primary-container);
  opacity: 0.85;
}

/* ---------- FAB ---------- */

.m3-fab {
  position: fixed;
  right: calc(20px + env(safe-area-inset-right, 0px));
  bottom: calc(96px + env(safe-area-inset-bottom, 0px));
  z-index: 40;
  width: 60px;
  height: 60px;
  border-radius: 20px;
  border: none;
  background: var(--m3-primary);
  color: var(--m3-on-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 8px 24px var(--m3-shadow);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  animation: m3-fab-float 3.4s ease-in-out infinite;
}

@keyframes m3-fab-float {
  0%,
  100% {
    transform: translateY(0);
    box-shadow: 0 8px 24px var(--m3-shadow);
  }
  50% {
    transform: translateY(-5px);
    box-shadow: 0 14px 30px var(--m3-shadow);
  }
}

.m3-fab:active {
  animation: none;
  transform: scale(0.9);
}

.m3-fab .material-icons {
  font-size: 27px;
}

/* ---------- Dev menu ---------- */

.m3-dev-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.m3-dev-section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--m3-on-surface-variant);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0 4px;
}

.m3-dev-section-title .material-icons {
  font-size: 17px;
}

.m3-dev-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: var(--m3-surface-container-low);
  border-radius: 20px;
  padding: 16px;
}

.m3-dev-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
  color: var(--m3-on-surface-variant);
}

.m3-dev-row strong {
  color: var(--m3-on-surface);
  font-size: 12.5px;
  text-align: right;
  word-break: break-word;
}

.m3-dev-row-wrap {
  flex-direction: column;
  gap: 4px;
}

.m3-dev-row-wrap strong {
  text-align: left;
}

.m3-dev-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px !important;
}

.m3-dev-stats {
  display: flex;
  gap: 8px;
}

.m3-dev-stat {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  background: var(--m3-surface-container);
  border-radius: 14px;
  padding: 12px 6px;
}

.m3-dev-stat-value {
  font-size: 16px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.m3-dev-stat-label {
  font-size: 11px;
  color: var(--m3-on-surface-variant);
}

.m3-dev-tools {
  flex-direction: row;
  flex-wrap: wrap;
}

.m3-export-hint {
  font-size: 13px;
  color: var(--m3-on-surface-variant);
  margin: 0;
}

.m3-export-area {
  min-height: 200px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  line-height: 1.5;
}

/* ---------- Splash ---------- */

.m3-splash {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  min-height: 100vh;
  background: var(--m3-background);
}

.m3-splash-logo {
  width: 76px;
  height: 76px;
  border-radius: 24px;
  background: var(--m3-primary-container);
  color: var(--m3-on-primary-container);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: m3-pop 0.7s cubic-bezier(0.2, 0.9, 0.3, 1.2);
}

.m3-splash-logo .material-icons {
  font-size: 38px;
}

@keyframes m3-pop {
  0% {
    transform: scale(0.5);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.m3-splash-bar {
  width: 140px;
  height: 5px;
  border-radius: 3px;
  background: var(--m3-surface-container-high);
  overflow: hidden;
}

.m3-splash-bar span {
  display: block;
  height: 100%;
  width: 40%;
  border-radius: 3px;
  background: var(--m3-primary);
  animation: m3-load 1.1s ease-in-out infinite;
}

@keyframes m3-load {
  0% {
    transform: translateX(-110%);
  }
  100% {
    transform: translateX(360%);
  }
}

.m3-splash-text {
  font-size: 13px;
  color: var(--m3-on-surface-variant);
  letter-spacing: 0.04em;
}

/* ---------- Lists ---------- */

.m3-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

@media (prefers-reduced-motion: reduce) {
  .m3-hero-shine,
  .m3-splash-bar span,
  .m3-skeleton::after {
    animation: none;
  }
}
/* ============================================================
   BLACK SHOP v3 — новые анимации и фишки
   ============================================================ */

/* ---------- Ripple ---------- */

.m3-ripple {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.35);
  pointer-events: none;
  transform: scale(0);
  animation: m3-ripple 0.6s ease-out forwards;
}

[data-theme='light'] .m3-ripple {
  background: rgba(0, 0, 0, 0.12);
}

@keyframes m3-ripple {
  to {
    transform: scale(1);
    opacity: 0;
  }
}

/* ---------- Hero blobs ---------- */

.m3-hero-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(46px);
  opacity: 0.5;
  pointer-events: none;
}

.m3-hero-blob-1 {
  width: 190px;
  height: 190px;
  right: -50px;
  top: -60px;
  background: radial-gradient(circle, rgba(179, 209, 110, 0.55), transparent 70%);
  animation: m3-blob-drift 9s ease-in-out infinite alternate;
}

.m3-hero-blob-2 {
  width: 150px;
  height: 150px;
  left: -40px;
  bottom: -50px;
  background: radial-gradient(circle, rgba(219, 200, 127, 0.45), transparent 70%);
  animation: m3-blob-drift 11s ease-in-out infinite alternate-reverse;
}

@keyframes m3-blob-drift {
  0% {
    transform: translate(0, 0) scale(1);
  }
  100% {
    transform: translate(26px, -18px) scale(1.18);
  }
}

/* ---------- Hero numbers ---------- */

.m3-hero-numbers {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--m3-outline-variant);
}

.m3-hero-number {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.m3-hero-number-value {
  font-size: 22px;
  font-weight: 800;
  color: var(--m3-primary);
  font-variant-numeric: tabular-nums;
}

.m3-hero-number-label {
  font-size: 11px;
  color: var(--m3-on-surface-variant);
}

.m3-hero-number-divider {
  width: 1px;
  height: 28px;
  background: var(--m3-outline-variant);
}

/* ---------- Announce bar ---------- */

.m3-announce {
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 16px;
  background: var(--m3-secondary-container);
  color: var(--m3-on-secondary-container);
  padding: 8px 12px;
  overflow: hidden;
  min-height: 40px;
}

.m3-announce-icon {
  font-size: 19px;
  flex-shrink: 0;
  color: var(--m3-tertiary);
  animation: m3-announce-pulse 2.2s ease-in-out infinite;
}

@keyframes m3-announce-pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.18);
  }
}

.m3-announce-track {
  display: flex;
  gap: 48px;
  white-space: nowrap;
  animation: m3-marquee 16s linear infinite;
  min-width: max-content;
}

.m3-announce-text {
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

@keyframes m3-marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

/* ---------- Chip count ---------- */

.m3-chip-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background: var(--m3-primary);
  color: var(--m3-on-primary);
  font-size: 10.5px;
  font-weight: 800;
  margin-left: 2px;
}

/* ---------- Row sections (хиты / недавние) ---------- */

.m3-row-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.m3-row-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 700;
  padding: 0 2px;
}

.m3-row-title-icon {
  font-size: 20px;
  color: var(--m3-primary);
}

.m3-hscroll {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding: 2px 2px 8px;
  scroll-snap-type: x proximity;
  -webkit-overflow-scrolling: touch;
}

.m3-hscroll-item {
  flex: 0 0 158px;
  scroll-snap-align: start;
}

.m3-hscroll .m3-product-card {
  height: 100%;
}

/* ---------- Product card: inner / shine / sales / fav ---------- */

.m3-product-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.18s ease-out;
}

.m3-product-shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 35%, rgba(255, 255, 255, 0.22) 48%, transparent 60%);
  transform: translateX(-130%);
  pointer-events: none;
}

.m3-product-card:hover .m3-product-shine {
  animation: m3-shine 1.2s ease forwards;
}

@keyframes m3-shine {
  to {
    transform: translateX(130%);
  }
}

.m3-sales-chip {
  position: absolute;
  bottom: 8px;
  left: 8px;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.55);
  color: #ffd6a5;
  font-size: 11px;
  font-weight: 700;
  backdrop-filter: blur(4px);
}

.m3-sales-chip .material-icons {
  font-size: 14px;
  color: #ff9d5c;
  animation: m3-fire-pulse 2.2s ease-in-out infinite;
}

@keyframes m3-fire-pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.3);
  }
}

.m3-fav-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.45);
  color: #fff;
  cursor: pointer;
  backdrop-filter: blur(4px);
  transition: background-color 0.2s ease, transform 0.22s cubic-bezier(0.2, 0.7, 0.3, 1);
}

.m3-fav-btn:active {
  transform: scale(0.85);
}

.m3-fav-btn .material-icons {
  font-size: 19px;
}

.m3-fav-btn-on {
  background: rgba(211, 47, 47, 0.9);
  color: #fff;
}

.m3-fav-btn-sheet {
  top: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
}

.m3-fav-btn-sheet .material-icons {
  font-size: 22px;
}

.m3-fav-bounce {
  display: inline-block;
  animation: m3-fav-bounce 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes m3-fav-bounce {
  0% {
    transform: scale(0.4) rotate(-18deg);
  }
  60% {
    transform: scale(1.25) rotate(6deg);
  }
  100% {
    transform: scale(1) rotate(0);
  }
}

.m3-add-btn-pop {
  animation: m3-add-pop 0.5s ease;
}

@keyframes m3-add-pop {
  0% {
    transform: scale(1);
  }
  40% {
    transform: scale(1.28) rotate(-8deg);
  }
  100% {
    transform: scale(1);
  }
}

.m3-sheet-sales {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-left: 8px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--m3-surface-container-high);
  color: var(--m3-tertiary);
  font-size: 11.5px;
  font-weight: 700;
}

.m3-sheet-sales .material-icons {
  font-size: 14px;
  color: #ff9d5c;
}

/* ---------- Confetti ---------- */

.m3-confetti {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 200;
  overflow: hidden;
}

.m3-confetti-piece {
  position: absolute;
  top: 0;
  border-radius: 2px;
  will-change: transform, opacity;
}

/* ---------- Nav badge pop ---------- */

.m3-nav-badge-pop {
  animation: m3-badge-pop 0.55s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes m3-badge-pop {
  0% {
    transform: scale(0.4);
  }
  60% {
    transform: scale(1.35);
  }
  100% {
    transform: scale(1);
  }
}

/* ---------- Promo in cart ---------- */

.m3-cart-summary-promo {
  color: var(--m3-tertiary);
  font-weight: 600;
}

.m3-promo-row {
  display: flex;
  gap: 8px;
  align-items: stretch;
}

.m3-promo-input {
  flex: 1;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.m3-promo-error {
  font-size: 12px;
  color: var(--m3-error);
  padding: 0 4px;
}

.m3-checkout-promo {
  color: var(--m3-tertiary);
  font-weight: 600;
}

.m3-copy-order-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: none;
  background: var(--m3-surface-container-high);
  color: var(--m3-on-surface);
  font-size: 13px;
  font-weight: 600;
  font-family: inherit;
  padding: 10px 16px;
  border-radius: 999px;
  cursor: pointer;
  transition: transform 0.15s ease, background-color 0.2s ease;
}

.m3-copy-order-btn:active {
  transform: scale(0.95);
}

.m3-copy-order-btn .material-icons {
  font-size: 17px;
}

/* ---------- Buyer level ---------- */

.m3-level-card {
  margin-top: 2px;
  border-radius: 20px;
  padding: 14px;
  background: linear-gradient(135deg, var(--m3-surface-container-high), var(--m3-primary-container));
  border: 1px solid var(--m3-outline-variant);
}

.m3-level-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.m3-level-icon {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--m3-surface-container-highest);
  color: var(--m3-on-surface-variant);
  flex-shrink: 0;
}

.m3-level-icon .material-icons {
  font-size: 24px;
}

.m3-level-icon.m3-level-vip {
  background: linear-gradient(135deg, #534514, #8a7626);
  color: #f9e49a;
}

.m3-level-icon.m3-level-legend {
  background: linear-gradient(135deg, #3a2f00, #b8860b);
  color: #ffd700;
}

.m3-level-icon.m3-level-regular {
  background: var(--m3-secondary-container);
  color: var(--m3-on-secondary-container);
}

.m3-level-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.m3-level-label {
  font-size: 11.5px;
  color: var(--m3-on-surface-variant);
  letter-spacing: 0.03em;
}

.m3-level-name {
  font-size: 17px;
  font-weight: 800;
}

.m3-level-progress {
  margin-top: 12px;
  height: 8px;
  border-radius: 4px;
  background: var(--m3-surface-container-highest);
  overflow: hidden;
}

.m3-level-progress-fill {
  height: 100%;
  border-radius: 4px;
  background: linear-gradient(90deg, var(--m3-primary), var(--m3-tertiary));
  transition: width 0.2s linear;
}

.m3-level-hint {
  margin-top: 8px;
  font-size: 12px;
  color: var(--m3-on-surface-variant);
}

/* ---------- Admin stats v3 ---------- */

.m3-stats-wrap {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.m3-stat-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: var(--m3-surface-container-low);
  border-radius: 20px;
  padding: 14px;
}

.m3-top-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.m3-top-empty {
  font-size: 13px;
  color: var(--m3-on-surface-variant);
  padding: 6px 2px;
}

.m3-top-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.m3-top-rank {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--m3-surface-container-highest);
  color: var(--m3-on-surface-variant);
  font-size: 11.5px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.m3-top-row:nth-child(1) .m3-top-rank {
  background: var(--m3-gold);
  color: #3a2f00;
}

.m3-top-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.m3-top-name {
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.m3-top-bar {
  height: 7px;
  border-radius: 4px;
  background: var(--m3-surface-container-highest);
  overflow: hidden;
}

.m3-top-bar-fill {
  height: 100%;
  border-radius: 4px;
  background: linear-gradient(90deg, var(--m3-primary), var(--m3-tertiary));
}

.m3-top-sales {
  font-size: 12px;
  font-weight: 700;
  color: var(--m3-on-surface-variant);
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}

.m3-status-stats {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.m3-status-stat {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.m3-status-stat-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.m3-status-stat-rev {
  font-size: 13px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.m3-status-stat-bar {
  height: 8px;
  border-radius: 4px;
  background: var(--m3-surface-container-highest);
  overflow: hidden;
}

.m3-status-stat-fill {
  height: 100%;
  border-radius: 4px;
  background: var(--m3-primary);
  transition: width 0.2s linear;
}

.m3-status-stat-fill-amber {
  background: var(--m3-tag-amber-bg);
}

.m3-status-stat-fill-blue {
  background: var(--m3-tag-blue-bg);
}

.m3-status-stat-fill-green {
  background: var(--m3-tag-green-bg);
}

.m3-status-stat-fill-red {
  background: var(--m3-tag-red-bg);
}

.m3-status-stat-fill-gray {
  background: var(--m3-tag-gray-bg);
}

.m3-status-stat-count {
  font-size: 11.5px;
  color: var(--m3-on-surface-variant);
}

/* ---------- Promo manager (dev) ---------- */

.m3-promo-form {
  display: grid;
  grid-template-columns: 1fr 110px;
  gap: 10px;
}

.m3-promo-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 4px;
}

.m3-promo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 16px;
  background: var(--m3-surface-container);
  border: 1px solid var(--m3-outline-variant);
  transition: opacity 0.2s ease;
}

.m3-promo-item-off {
  opacity: 0.5;
}

.m3-promo-item-main {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.m3-promo-item-code {
  font-size: 13.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  background: var(--m3-primary-container);
  color: var(--m3-on-primary-container);
  padding: 4px 10px;
  border-radius: 8px;
}

.m3-promo-item-percent {
  font-size: 13px;
  font-weight: 700;
  color: var(--m3-tertiary);
}

.m3-promo-item-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.m3-promo-empty {
  font-size: 12.5px;
  color: var(--m3-on-surface-variant);
  padding: 8px 2px;
}

.m3-icon-btn-sm {
  width: 34px;
  height: 34px;
}

/* ---------- Dev rows with switch ---------- */

.m3-dev-row .m3-switch {
  margin-left: auto;
}

/* ---------- Reduced motion ---------- */

@media (prefers-reduced-motion: reduce) {
  .m3-ripple,
  .m3-hero-blob-1,
  .m3-hero-blob-2,
  .m3-announce-track,
  .m3-announce-icon,
  .m3-product-shine,
  .m3-card-enter,
  .m3-fav-bounce,
  .m3-sales-chip .material-icons {
    animation: none;
  }
}

/* ---------- Splash pulse ---------- */

.m3-splash-logo-pulse {
  animation: m3-splash-pulse 2s ease-in-out infinite;
}

@keyframes m3-splash-pulse {
  0%,
  100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(179, 209, 110, 0.35);
  }
  50% {
    transform: scale(1.08);
    box-shadow: 0 0 0 14px rgba(179, 209, 110, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .m3-splash-logo-pulse {
    animation: none;
  }
}

/* ---------- Page loading (lazy pages) ---------- */

.m3-page-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 72px 0;
  color: var(--m3-on-surface-variant);
  font-size: 13px;
}

.m3-page-loading-spin {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 3px solid var(--m3-surface-container-high);
  border-top-color: var(--m3-primary);
  animation: m3-rotate 0.9s linear infinite;
}

/* ============================================================
   Auth (login / register)
   ============================================================ */

.m3-auth-card {
  background: var(--m3-surface-container);
  border-radius: 24px;
  padding: 20px 20px 16px;
  box-shadow: 0 2px 8px var(--m3-shadow);
}

.m3-auth-inline-hint {
  margin: 12px 4px 0;
  font-size: 13px;
  color: var(--m3-on-surface-variant);
}

.m3-auth {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.m3-auth-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 6px;
}

.m3-auth-logo {
  width: 64px;
  height: 64px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--m3-primary-container);
  color: var(--m3-on-primary-container);
  box-shadow: 0 4px 14px var(--m3-shadow);
}

.m3-auth-logo .material-icons {
  font-size: 32px;
}

.m3-auth-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--m3-on-surface);
}

.m3-auth-sub {
  font-size: 14px;
  color: var(--m3-on-surface-variant);
}

.m3-auth-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.m3-auth-error {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 12px;
  background: var(--m3-error-container);
  color: var(--m3-on-error-container);
  font-size: 13px;
  font-weight: 500;
}

.m3-auth-error .material-icons {
  font-size: 18px;
}

.m3-auth-hint {
  margin: 0;
  font-size: 12.5px;
  color: var(--m3-on-surface-variant);
  text-align: center;
}

/* ============================================================
   Receipt (чек после заказа)
   ============================================================ */

.m3-receipt {
  background: var(--m3-surface-container-high);
  border-radius: 20px;
  padding: 18px 16px;
  border: 1px dashed var(--m3-outline-variant);
}

.m3-receipt-head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px dashed var(--m3-outline-variant);
}

.m3-receipt-logo {
  font-size: 28px;
  color: var(--m3-primary);
}

.m3-receipt-title {
  font-weight: 700;
  font-size: 16px;
}

.m3-receipt-meta {
  font-size: 12.5px;
  color: var(--m3-on-surface-variant);
}

.m3-receipt-items {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 0;
}

.m3-receipt-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  font-size: 14px;
}

.m3-receipt-item-name {
  flex: 1;
  color: var(--m3-on-surface);
}

.m3-receipt-item-right {
  color: var(--m3-on-surface-variant);
  white-space: nowrap;
}

.m3-receipt-promo {
  color: var(--m3-tertiary);
  font-weight: 600;
}

.m3-receipt-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-top: 1px dashed var(--m3-outline-variant);
  font-weight: 700;
  font-size: 16px;
}

.m3-receipt-contact {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--m3-on-surface-variant);
  padding-bottom: 8px;
}

.m3-receipt-contact .material-icons {
  font-size: 16px;
}

.m3-receipt-foot {
  padding-top: 10px;
  border-top: 1px dashed var(--m3-outline-variant);
  font-size: 12.5px;
  color: var(--m3-on-surface-variant);
  text-align: center;
}

.m3-order-success-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 16px;
}

/* ============================================================
   Role badge (профиль и пользователи)
   ============================================================ */

.m3-role-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  width: fit-content;
}

.m3-role-badge-icon {
  font-size: 16px;
}

.m3-role-badge-sm {
  font-size: 12px;
  padding: 2px 10px;
}

.m3-role-badge-sm .m3-role-badge-icon {
  font-size: 14px;
}

.m3-role-badge-gold {
  background: var(--m3-tag-amber-bg);
  color: var(--m3-tag-amber-fg);
}

.m3-role-badge-blue {
  background: var(--m3-tag-blue-bg);
  color: var(--m3-tag-blue-fg);
}

.m3-role-badge-green {
  background: var(--m3-tag-green-bg);
  color: var(--m3-tag-green-fg);
}

.m3-role-badge-gray {
  background: var(--m3-tag-gray-bg);
  color: var(--m3-tag-gray-fg);
}

.m3-menu-item-danger {
  color: var(--m3-error);
}

/* ============================================================
   Пользователи (админ-панель)
   ============================================================ */

.m3-user-card {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: var(--m3-surface-container);
  border-radius: 18px;
  padding: 14px;
  box-shadow: 0 1px 4px var(--m3-shadow);
}

.m3-user-avatar {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--m3-secondary-container);
  color: var(--m3-on-secondary-container);
  font-weight: 700;
  font-size: 18px;
}

.m3-user-main {
  flex: 1;
  min-width: 0;
}

.m3-user-name {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-weight: 600;
  font-size: 15px;
}

.m3-user-sub {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 6px;
  font-size: 12.5px;
  color: var(--m3-on-surface-variant);
}

.m3-user-login {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.m3-user-ban-reason {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  padding: 6px 10px;
  border-radius: 10px;
  background: var(--m3-error-container);
  color: var(--m3-on-error-container);
  font-size: 12.5px;
}

.m3-user-ban-reason .material-icons {
  font-size: 15px;
}

.m3-user-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;
}

.m3-select {
  appearance: none;
  background: var(--m3-surface-container-high);
  color: var(--m3-on-surface);
  border: 1px solid var(--m3-outline-variant);
  border-radius: 12px;
  padding: 8px 12px;
  font-size: 13px;
  font-family: inherit;
  outline: none;
  cursor: pointer;
}

.m3-select:focus {
  border-color: var(--m3-primary);
  box-shadow: 0 0 0 2px var(--m3-ring);
}

.m3-tag-you {
  background: var(--m3-tag-green-bg);
  color: var(--m3-tag-green-fg);
}

.m3-tag-banned {
  background: var(--m3-tag-red-bg);
  color: var(--m3-tag-red-fg);
}

.m3-ban-hint {
  margin: 0 0 8px;
  font-size: 13.5px;
  color: var(--m3-on-surface-variant);
  line-height: 1.5;
}

/* ---------- Роли пользователей ---------- */

.m3-users-hint {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0 2px 10px;
  font-size: 12.5px;
  color: var(--m3-on-surface-variant);
}

.m3-users-hint .material-icons {
  font-size: 16px;
  color: var(--m3-primary);
}

.m3-role-pick {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
}

.m3-role-pick-icon {
  font-size: 16px;
  color: var(--m3-on-surface-variant);
  transition: transform 0.2s ease, color 0.2s ease;
}

.m3-role-pick:active .m3-role-pick-icon {
  transform: scale(1.25);
  color: var(--m3-primary);
}

.m3-role-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 14px;
}

.m3-role-option {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  text-align: left;
  padding: 12px 14px;
  border-radius: 16px;
  background: var(--m3-surface-container-low);
  border: 1.5px solid transparent;
  color: var(--m3-on-surface);
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease, transform 0.15s ease;
}

.m3-role-option-selected {
  border-color: var(--m3-primary);
  background: var(--m3-primary-container);
}

.m3-role-option:active {
  transform: scale(0.98);
}

.m3-role-option-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.m3-role-option-title {
  font-weight: 700;
  font-size: 14px;
}

.m3-role-option-desc {
  font-size: 12px;
  color: var(--m3-on-surface-variant);
}

.m3-role-option-check {
  margin-left: auto;
  color: var(--m3-primary);
  font-size: 20px;
}
`},{path:"src/index.css",content:`@tailwind base;
@tailwind components;
@tailwind utilities;

/*
 * 产品经理赵博宇（泊语）发现安卓端应用载入时会先显示白色底色，因此注释掉这里的默认白色背景。
 * html {
 *   background-color: #ffffff;
 * }
 */

:root {
  --flash-app-safe-area-inset-top: 0px;
  --flash-app-safe-area-inset-right: 0px;
  --flash-app-safe-area-inset-bottom: 0px;
  --flash-app-safe-area-inset-left: 0px;
  --flash-app-safe-top: var(--flash-app-safe-area-inset-top, 0px);
}

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 0 0% 3.9%;
    --card: 0 0% 100%;
    --card-foreground: 0 0% 3.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 0 0% 3.9%;
    --primary: 0 0% 9%;
    --primary-foreground: 0 0% 98%;
    --secondary: 0 0% 96.1%;
    --secondary-foreground: 0 0% 9%;
    --muted: 0 0% 96.1%;
    --muted-foreground: 0 0% 45.1%;
    --accent: 0 0% 96.1%;
    --accent-foreground: 0 0% 9%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 0 0% 89.8%;
    --input: 0 0% 89.8%;
    --ring: 0 0% 3.9%;
    --chart-1: 12 76% 61%;
    --chart-2: 173 58% 39%;
    --chart-3: 197 37% 24%;
    --chart-4: 43 74% 66%;
    --chart-5: 27 87% 67%;
    --radius: 0.5rem;
    --color-1: 0 100% 63%;
    --color-2: 270 100% 63%;
    --color-3: 210 100% 63%;
    --color-4: 195 100% 63%;
    --color-5: 90 100% 63%;
  }

  .dark {
    --background: 0 0% 3.9%;
    --foreground: 0 0% 98%;
    --card: 0 0% 3.9%;
    --card-foreground: 0 0% 98%;
    --popover: 0 0% 3.9%;
    --popover-foreground: 0 0% 98%;
    --primary: 0 0% 98%;
    --primary-foreground: 0 0% 9%;
    --secondary: 0 0% 14.9%;
    --secondary-foreground: 0 0% 98%;
    --muted: 0 0% 14.9%;
    --muted-foreground: 0 0% 63.9%;
    --accent: 0 0% 14.9%;
    --accent-foreground: 0 0% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 98%;
    --border: 0 0% 14.9%;
    --input: 0 0% 14.9%;
    --ring: 0 0% 83.1%;
    --chart-1: 220 70% 50%;
    --chart-2: 160 60% 45%;
    --chart-3: 30 80% 55%;
    --chart-4: 280 65% 60%;
    --chart-5: 340 75% 55%;
    --color-1: 0 100% 63%;
    --color-2: 270 100% 63%;
    --color-3: 210 100% 63%;
    --color-4: 195 100% 63%;
    --color-5: 90 100% 63%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply text-foreground;
  }
}
`},{path:"src/context/AppContext.tsx",content:`import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ensureProfile, fetchCartCount } from '../lib/data';
import type { Profile } from '../lib/data';
import { clearSession, loginUser, registerUser, restoreSessionUser } from '../lib/auth';
import type { ShopRole, ShopUser } from '../lib/auth';
import { getPanelMode, getTheme, setPanelMode as savePanelMode, setTheme as saveTheme } from '../lib/settings';
import type { PanelMode, Theme } from '../lib/settings';

export type Page = 'home' | 'cart' | 'orders' | 'admin' | 'dev' | 'profile';

export type AuthMode = 'login' | 'register';

export interface SnackbarMsg {
  id: number;
  text: string;
  tone: 'normal' | 'success' | 'error';
}

interface AppState {
  ready: boolean;
  profile: Profile | null;
  user: ShopUser | null;
  role: ShopRole | null;
  isOwner: boolean;
  isAdmin: boolean;
  isModerator: boolean;
  isStaff: boolean;
  theme: Theme;
  panelMode: PanelMode;
  cartCount: number;
  page: Page;
  snackbar: SnackbarMsg | null;
  authOpen: boolean;
  authMode: AuthMode;
  setPage: (p: Page) => void;
  toggleTheme: () => void;
  setPanelMode: (m: PanelMode) => void;
  showSnackbar: (text: string, tone?: SnackbarMsg['tone']) => void;
  refreshCartCount: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  openAuth: (mode?: AuthMode) => void;
  closeAuth: () => void;
  login: (login: string, password: string) => Promise<ShopUser>;
  register: (input: { nickname: string; login: string; password: string; contact?: string }) => Promise<ShopUser>;
  logout: () => void;
  setUser: (u: ShopUser | null) => void;
}

const AppContext = createContext<AppState | null>(null);

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp outside provider');
  return ctx;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [user, setUserState] = useState<ShopUser | null>(null);
  const [theme, setThemeState] = useState<Theme>(() => getTheme());
  const [panelMode, setPanelModeState] = useState<PanelMode>(() => getPanelMode());
  const [cartCount, setCartCount] = useState(0);
  const [page, setPage] = useState<Page>('home');
  const [snackbar, setSnackbar] = useState<SnackbarMsg | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const snackbarTimer = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    let alive = true;
    async function init() {
      try {
        const [prof, restored, cnt] = await Promise.all([
          ensureProfile(),
          restoreSessionUser(),
          fetchCartCount().catch(() => 0),
        ]);
        if (!alive) return;
        setProfile(prof);
        setUserState(restored);
        setCartCount(cnt);
      } catch (err) {
        if (alive) {
          setSnackbar({
            id: Date.now(),
            text: err instanceof Error ? err.message : 'Не удалось загрузить приложение',
            tone: 'error',
          });
        }
      } finally {
        if (alive) setReady(true);
      }
    }
    void init();
    return () => {
      alive = false;
      if (snackbarTimer.current) window.clearTimeout(snackbarTimer.current);
    };
  }, []);

  const showSnackbar = useCallback((text: string, tone: SnackbarMsg['tone'] = 'normal') => {
    setSnackbar({ id: Date.now(), text, tone });
    if (snackbarTimer.current) window.clearTimeout(snackbarTimer.current);
    snackbarTimer.current = window.setTimeout(() => setSnackbar(null), 2600);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      saveTheme(next);
      return next;
    });
  }, []);

  const setPanelMode = useCallback((m: PanelMode) => {
    setPanelModeState(m);
    savePanelMode(m);
  }, []);

  const refreshCartCount = useCallback(async () => {
    try {
      const cnt = await fetchCartCount();
      setCartCount(cnt);
    } catch {
      // ignore
    }
  }, []);

  const refreshProfile = useCallback(async () => {
    try {
      const prof = await ensureProfile();
      setProfile(prof);
    } catch {
      // ignore
    }
  }, []);

  const openAuth = useCallback((mode: AuthMode = 'login') => {
    setAuthMode(mode);
    setAuthOpen(true);
  }, []);

  const closeAuth = useCallback(() => {
    setAuthOpen(false);
  }, []);

  const login = useCallback(
    async (loginName: string, password: string) => {
      const u = await loginUser(loginName, password);
      setUserState(u);
      return u;
    },
    [],
  );

  const register = useCallback(async (input: { nickname: string; login: string; password: string; contact?: string }) => {
    const u = await registerUser(input);
    setUserState(u);
    return u;
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setUserState(null);
  }, []);

  const setUser = useCallback((u: ShopUser | null) => {
    setUserState(u);
  }, []);

  const role: ShopRole | null = user ? user.role : null;
  const isOwner = role === 'owner';
  const isAdmin = role === 'admin' || role === 'owner';
  const isModerator = role === 'moderator';
  const isStaff = role === 'owner' || role === 'admin' || role === 'moderator';

  const value = useMemo<AppState>(
    () => ({
      ready,
      profile,
      user,
      role,
      isOwner,
      isAdmin,
      isModerator,
      isStaff,
      theme,
      panelMode,
      cartCount,
      page,
      snackbar,
      authOpen,
      authMode,
      setPage,
      toggleTheme,
      setPanelMode,
      showSnackbar,
      refreshCartCount,
      refreshProfile,
      openAuth,
      closeAuth,
      login,
      register,
      logout,
      setUser,
    }),
    [ready, profile, user, role, isOwner, isAdmin, isModerator, isStaff, theme, panelMode, cartCount, page, snackbar, authOpen, authMode, toggleTheme, setPanelMode, showSnackbar, refreshCartCount, refreshProfile, openAuth, closeAuth, login, register, logout, setUser],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}`},{path:"src/lib/data.ts",content:`import { safeJsonParse, uid } from './format';

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  oldPrice: number | null;
  stock: number;
  imageUrl: string;
  badge: string;
  status: string;
  createdAt: number;
  salesCount: number;
}

export interface CartItem {
  cartId: string;
  productId: string;
  quantity: number;
  name: string;
  price: number;
  imageUrl: string;
  stock: number;
  status: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  itemsRaw: string;
  total: number;
  status: string;
  contact: string;
  customerNote: string;
  displayName: string;
  createdAt: number;
  updatedAt: number;
}

export interface Profile {
  id: string;
  nickname: string;
  avatarUrl: string;
  contact: string;
  createdAt: number;
  updatedAt: number;
}

export interface ShopStats {
  products: number;
  orders: number;
  revenue: number;
}

const LIMIT = 500;

/* ---------- TTL cache: повторные запросы отдаём мгновенно без ожидания БД ---------- */
const cacheStore = new Map<string, { value: unknown; expires: number }>();

function cachedGet<T>(key: string): T | undefined {
  const hit = cacheStore.get(key);
  if (!hit) return undefined;
  if (Date.now() > hit.expires) {
    cacheStore.delete(key);
    return undefined;
  }
  return hit.value as T;
}

function cachedSet<T>(key: string, value: T, ttlMs: number): T {
  cacheStore.set(key, { value, expires: Date.now() + ttlMs });
  return value;
}

function invalidateCache(prefix: string): void {
  for (const key of Array.from(cacheStore.keys())) {
    if (key.startsWith(prefix)) cacheStore.delete(key);
  }
}

async function cachedLoad<T>(key: string, ttlMs: number, loader: () => Promise<T>): Promise<T> {
  const hit = cachedGet<T>(key);
  if (hit !== undefined) return hit;
  const value = await loader();
  return cachedSet(key, value, ttlMs);
}

function rowToProduct(r: Record<string, unknown>): Product {
  return {
    id: String(r.id ?? ''),
    name: typeof r.name === 'string' ? r.name : '',
    description: typeof r.description === 'string' ? r.description : '',
    category: typeof r.category === 'string' ? r.category : 'virts',
    price: typeof r.price === 'number' ? r.price : Number(r.price ?? 0) || 0,
    oldPrice: r.old_price == null ? null : typeof r.old_price === 'number' ? r.old_price : Number(r.old_price) || 0,
    stock: typeof r.stock === 'number' ? r.stock : Number(r.stock ?? 0) || 0,
    imageUrl: typeof r.image_url === 'string' ? r.image_url : '',
    badge: typeof r.badge === 'string' ? r.badge : '',
    status: typeof r.status === 'string' ? r.status : 'active',
    createdAt: typeof r.created_at === 'number' ? r.created_at : Number(r.created_at ?? 0) || 0,
    salesCount: typeof r.sales_count === 'number' ? r.sales_count : Number(r.sales_count ?? 0) || 0,
  };
}

function rowToOrder(r: Record<string, unknown>): Order {
  const raw = typeof r.items_json === 'string' ? r.items_json : '[]';
  const items = safeJsonParse<OrderItem[]>(raw, []);
  return {
    id: String(r.id ?? ''),
    items: Array.isArray(items) ? items : [],
    itemsRaw: raw,
    total: typeof r.total === 'number' ? r.total : Number(r.total ?? 0) || 0,
    status: typeof r.status === 'string' ? r.status : 'pending',
    contact: typeof r.contact === 'string' ? r.contact : '',
    customerNote: typeof r.customer_note === 'string' ? r.customer_note : '',
    displayName: typeof r.display_name === 'string' ? r.display_name : '',
    createdAt: typeof r.created_at === 'number' ? r.created_at : Number(r.created_at ?? 0) || 0,
    updatedAt: typeof r.updated_at === 'number' ? r.updated_at : Number(r.updated_at ?? 0) || 0,
  };
}

export async function getPlatformRole(): Promise<'MANAGER' | 'USER'> {
  try {
    if (window.currentRoleReady) {
      const role = await window.currentRoleReady;
      return role === 'MANAGER' ? 'MANAGER' : 'USER';
    }
  } catch {
    // fall through
  }
  try {
    const role = window.currentRole;
    return role === 'MANAGER' ? 'MANAGER' : 'USER';
  } catch {
    return 'USER';
  }
}

export async function ensureProfile(): Promise<Profile> {
  const q = await window.lingguang.db.query<Record<string, unknown>>({
    sql: \`select id, nickname, avatar_url, contact, created_at, updated_at from user_profiles order by created_at desc limit ?\`,
    binds: [1],
    timeoutMs: 8000,
  });
  if (q.success && Array.isArray(q.data) && q.data.length > 0) {
    const r = q.data[0];
    return {
      id: String(r.id ?? ''),
      nickname: typeof r.nickname === 'string' && r.nickname ? r.nickname : 'Игрок',
      avatarUrl: typeof r.avatar_url === 'string' ? r.avatar_url : '',
      contact: typeof r.contact === 'string' ? r.contact : '',
      createdAt: typeof r.created_at === 'number' ? r.created_at : Number(r.created_at ?? 0) || 0,
      updatedAt: typeof r.updated_at === 'number' ? r.updated_at : Number(r.updated_at ?? 0) || 0,
    };
  }

  const now = Date.now();
  const profile: Profile = {
    id: uid(),
    nickname: \`Игрок_\${Math.floor(1000 + Math.random() * 9000)}\`,
    avatarUrl: '',
    contact: '',
    createdAt: now,
    updatedAt: now,
  };
  const ins = await window.lingguang.db.execute({
    sql: \`insert into user_profiles (id, nickname, avatar_url, contact, created_at, updated_at) values (?, ?, ?, ?, ?, ?)\`,
    binds: [profile.id, profile.nickname, '', '', now, now],
    timeoutMs: 8000,
  });
  if (!ins.success) {
    throw new Error(ins.message || 'Не удалось создать профиль');
  }
  return profile;
}

export async function updateProfile(patch: { nickname?: string; contact?: string; avatarUrl?: string }): Promise<void> {
  const current = await ensureProfile();
  const nickname = typeof patch.nickname === 'string' ? patch.nickname : current.nickname;
  const contact = typeof patch.contact === 'string' ? patch.contact : current.contact;
  const avatarUrl = typeof patch.avatarUrl === 'string' ? patch.avatarUrl : current.avatarUrl;
  const res = await window.lingguang.db.execute({
    sql: \`update user_profiles set nickname = ?, contact = ?, avatar_url = ?, updated_at = ? where id = ?\`,
    binds: [nickname, contact, avatarUrl, Date.now(), current.id],
    timeoutMs: 8000,
  });
  if (!res.success) {
    throw new Error(res.message || 'Не удалось сохранить профиль');
  }
}

export async function fetchProducts(includeHidden = false): Promise<Product[]> {
  return cachedLoad(\`products:\${includeHidden ? 'all' : 'active'}\`, 60000, async () => {
  const sql = includeHidden
    ? \`select id, name, description, category, price, old_price, stock, image_url, badge, status, sales_count, created_at from products order by created_at desc limit ?\`
    : \`select id, name, description, category, price, old_price, stock, image_url, badge, status, sales_count, created_at from products where status = ? order by created_at desc limit ?\`;
  const res = await window.lingguang.db.query<Record<string, unknown>>({
    sql,
    binds: includeHidden ? [LIMIT] : ['active', LIMIT],
    timeoutMs: 8000,
  });
  if (!res.success) {
    throw new Error(res.message || 'Не удалось загрузить товары');
  }
  return (res.data ?? []).map(rowToProduct);
  });
}

export async function fetchCart(): Promise<CartItem[]> {
  const res = await window.lingguang.db.query<Record<string, unknown>>({
    sql: \`select c.id as cartId, c.product_id as productId, c.quantity, c.created_at as cartCreated, p.name, p.price, p.image_url as imageUrl, p.stock, p.status from cart_items c left join products p on c.product_id = p.id order by c.created_at desc limit ?\`,
    binds: [LIMIT],
    timeoutMs: 8000,
  });
  if (!res.success) {
    throw new Error(res.message || 'Не удалось загрузить корзину');
  }
  const items: CartItem[] = [];
  for (const r of res.data ?? []) {
    if (r.productId == null) continue;
    const status = typeof r.status === 'string' ? r.status : '';
    if (status !== 'active') continue;
    items.push({
      cartId: String(r.cartId ?? ''),
      productId: String(r.productId),
      quantity: typeof r.quantity === 'number' ? r.quantity : Number(r.quantity ?? 1) || 1,
      name: typeof r.name === 'string' ? r.name : 'Товар',
      price: typeof r.price === 'number' ? r.price : Number(r.price ?? 0) || 0,
      imageUrl: typeof r.imageUrl === 'string' ? r.imageUrl : '',
      stock: typeof r.stock === 'number' ? r.stock : Number(r.stock ?? 0) || 0,
      status,
    });
  }
  return items;
}

export async function fetchCartCount(): Promise<number> {
  const res = await window.lingguang.db.query<Record<string, unknown>>({
    sql: \`select count(*) as cnt from cart_items limit ?\`,
    binds: [1],
    timeoutMs: 6000,
  });
  if (!res.success) return 0;
  const v = res.data[0]?.cnt;
  return typeof v === 'number' ? v : Number(v ?? 0) || 0;
}

export async function addToCart(product: Product, quantity = 1): Promise<void> {
  const existing = await window.lingguang.db.query<Record<string, unknown>>({
    sql: \`select id, quantity from cart_items where product_id = ? order by created_at desc limit ?\`,
    binds: [product.id, 1],
    timeoutMs: 6000,
  });
  if (existing.success && Array.isArray(existing.data) && existing.data.length > 0) {
    const row = existing.data[0];
    const curQty = typeof row.quantity === 'number' ? row.quantity : Number(row.quantity ?? 1) || 1;
    const newQty = Math.min(product.stock > 0 ? product.stock : 99, curQty + quantity);
    const upd = await window.lingguang.db.execute({
      sql: \`update cart_items set quantity = ? where id = ?\`,
      binds: [newQty, String(row.id ?? '')],
      timeoutMs: 6000,
    });
    if (!upd.success) throw new Error(upd.message || 'Не удалось обновить корзину');
    return;
  }
  const ins = await window.lingguang.db.execute({
    sql: \`insert into cart_items (id, product_id, quantity, created_at) values (?, ?, ?, ?)\`,
    binds: [uid(), product.id, Math.max(1, Math.min(quantity, product.stock > 0 ? product.stock : 99)), Date.now()],
    timeoutMs: 6000,
  });
  if (!ins.success) throw new Error(ins.message || 'Не удалось добавить в корзину');
}

export async function updateCartQty(cartId: string, quantity: number): Promise<void> {
  const res = await window.lingguang.db.execute({
    sql: \`update cart_items set quantity = ? where id = ?\`,
    binds: [Math.max(1, Math.min(quantity, 99)), cartId],
    timeoutMs: 6000,
  });
  if (!res.success) throw new Error(res.message || 'Не удалось обновить количество');
}

export async function removeCartItem(cartId: string): Promise<void> {
  const res = await window.lingguang.db.execute({
    sql: \`delete from cart_items where id = ?\`,
    binds: [cartId],
    timeoutMs: 6000,
  });
  if (!res.success) throw new Error(res.message || 'Не удалось удалить товар');
}

export async function clearCart(_ids: string[]): Promise<void> {
  // Корзина в магазине общая (без привязки к пользователю) — очищаем одним запросом
  const res = await window.lingguang.db.execute({
    sql: \`delete from cart_items\`,
    binds: [],
    timeoutMs: 8000,
  });
  if (!res.success) throw new Error(res.message || 'Не удалось очистить корзину');
}

export async function createOrder(input: {
  items: CartItem[];
  total: number;
  contact: string;
  note: string;
  profile: Profile;
  buyerLogin?: string;
}): Promise<string> {
  const orderItems: OrderItem[] = input.items.map((it) => ({
    productId: it.productId,
    name: it.name,
    price: it.price,
    quantity: it.quantity,
  }));
  const now = Date.now();
  const orderId = uid().slice(0, 8).toUpperCase();
  const itemsJson = JSON.stringify(orderItems);
  const res = await window.lingguang.db.execute({
    sql: \`insert into orders (id, items_json, total, status, contact, customer_note, display_name, business_user_id, created_at, updated_at) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\`,
    binds: [orderId, itemsJson, input.total, 'pending', input.contact, input.note, input.profile.nickname, input.profile.id, now, now],
    timeoutMs: 8000,
  });
  if (!res.success) {
    throw new Error(res.message || 'Не удалось оформить заказ');
  }
  try {
    await window.lingguang.db.execute({
      sql: \`insert into shop_orders (id, items_json, total, status, contact, customer_note, display_name, buyer_login, buyer_id, created_at, updated_at) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\`,
      binds: [orderId, itemsJson, input.total, 'pending', input.contact, input.note, input.profile.nickname, typeof input.buyerLogin === 'string' ? input.buyerLogin : '', input.profile.id, now, now],
      timeoutMs: 8000,
    });
  } catch {
    // mirror write is best-effort: main order already stored
  }
  invalidateCache('stats');
  invalidateCache('orders');
  return orderId;
}

export async function fetchOrders(ownOnly?: string | null): Promise<Order[]> {
  const cacheKey = ownOnly ? \`orders:own:\${ownOnly}\` : 'orders:staff';
  return cachedLoad(cacheKey, 20000, async () => {
  if (ownOnly) {
    // «Мои заказы» — по логину вошедшего покупателя (зеркальная таблица shop_orders)
    const res = await window.lingguang.db.query<Record<string, unknown>>({
      sql: \`select id, items_json, total, status, contact, customer_note, display_name, created_at, updated_at from shop_orders where buyer_login = ? order by created_at desc limit ?\`,
      binds: [ownOnly, LIMIT],
      timeoutMs: 8000,
    });
    if (!res.success) {
      throw new Error(res.message || 'Не удалось загрузить заказы');
    }
    return (res.data ?? []).map(rowToOrder);
  }
  // Staff view: merge mirrored orders with legacy orders (dedupe by id)
  const [mirror, legacy] = await Promise.all([
    window.lingguang.db.query<Record<string, unknown>>({
      sql: \`select id, items_json, total, status, contact, customer_note, display_name, created_at, updated_at from shop_orders order by created_at desc limit ?\`,
      binds: [LIMIT],
      timeoutMs: 8000,
    }),
    window.lingguang.db.query<Record<string, unknown>>({
      sql: \`select id, items_json, total, status, contact, customer_note, display_name, created_at, updated_at from orders order by created_at desc limit ?\`,
      binds: [LIMIT],
      timeoutMs: 8000,
    }),
  ]);
  const map = new Map<string, Order>();
  for (const r of mirror.data ?? []) {
    const o = rowToOrder(r);
    if (o.id) map.set(o.id, o);
  }
  for (const r of legacy.data ?? []) {
    const o = rowToOrder(r);
    if (o.id && !map.has(o.id)) map.set(o.id, o);
  }
  return Array.from(map.values()).sort((a, b) => b.createdAt - a.createdAt).slice(0, LIMIT);
  });
}

export async function updateOrderStatus(orderId: string, status: string): Promise<void> {
  const now = Date.now();
  const res = await window.lingguang.db.execute({
    sql: \`update orders set status = ?, updated_at = ? where id = ?\`,
    binds: [status, now, orderId],
    timeoutMs: 6000,
  });
  if (!res.success) throw new Error(res.message || 'Не удалось обновить статус заказа');
  try {
    await window.lingguang.db.execute({
      sql: \`update shop_orders set status = ?, updated_at = ? where id = ?\`,
      binds: [status, now, orderId],
      timeoutMs: 6000,
    });
  } catch {
    // best-effort mirror
  }
  invalidateCache('orders');
  invalidateCache('stats');
}

export interface ProductDraft {
  id?: string;
  name: string;
  description: string;
  category: string;
  price: number;
  oldPrice: number | null;
  stock: number;
  badge: string;
  imageUrl: string;
}

export async function saveProduct(draft: ProductDraft): Promise<void> {
  const now = Date.now();
  if (draft.id) {
    const res = await window.lingguang.db.execute({
      sql: \`update products set name = ?, description = ?, category = ?, price = ?, old_price = ?, stock = ?, badge = ?, image_url = ?, updated_at = ? where id = ?\`,
      binds: [draft.name, draft.description, draft.category, draft.price, draft.oldPrice, draft.stock, draft.badge, draft.imageUrl, now, draft.id],
      timeoutMs: 8000,
    });
    if (!res.success) throw new Error(res.message || 'Не удалось сохранить товар');
    invalidateCache('products');
    invalidateCache('top:');
    return;
  }
  const res = await window.lingguang.db.execute({
    sql: \`insert into products (id, name, description, category, price, old_price, stock, badge, image_url, status, created_at, updated_at) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\`,
    binds: [uid(), draft.name, draft.description, draft.category, draft.price, draft.oldPrice, draft.stock, draft.badge, draft.imageUrl, 'active', now, now],
    timeoutMs: 8000,
  });
  if (!res.success) throw new Error(res.message || 'Не удалось добавить товар');
  invalidateCache('products');
  invalidateCache('top:');
}

export async function setProductStatus(productId: string, status: 'active' | 'archived'): Promise<void> {
  const res = await window.lingguang.db.execute({
    sql: \`update products set status = ?, updated_at = ? where id = ?\`,
    binds: [status, Date.now(), productId],
    timeoutMs: 6000,
  });
  if (!res.success) throw new Error(res.message || 'Не удалось изменить статус товара');
  invalidateCache('products');
  invalidateCache('top:');
}

export async function deleteProduct(productId: string): Promise<void> {
  const res = await window.lingguang.db.execute({
    sql: \`delete from products where id = ?\`,
    binds: [productId],
    timeoutMs: 6000,
  });
  if (!res.success) throw new Error(res.message || 'Не удалось удалить товар');
  invalidateCache('products');
  invalidateCache('top:');
}

export async function fetchTopProducts(limit = 6): Promise<Product[]> {
  return cachedLoad(\`top:\${limit}\`, 60000, async () => {
  const res = await window.lingguang.db.query<Record<string, unknown>>({
    sql: \`select id, name, description, category, price, old_price, stock, image_url, badge, status, sales_count, created_at from products where status = ? and sales_count > ? order by sales_count desc, updated_at desc limit ?\`,
    binds: ['active', 0, limit],
    timeoutMs: 8000,
  });
  if (!res.success) {
    throw new Error(res.message || 'Не удалось загрузить хиты продаж');
  }
  return (res.data ?? []).map(rowToProduct);
  });
}

export async function fetchRevenueByStatus(): Promise<Array<{ status: string; revenue: number; count: number }>> {
  const res = await window.lingguang.db.query<Record<string, unknown>>({
    sql: \`select status, sum(total) as rev, count(*) as cnt from shop_orders group by status limit ?\`,
    binds: [10],
    timeoutMs: 8000,
  });
  if (!res.success) {
    throw new Error(res.message || 'Не удалось загрузить статистику по статусам');
  }
  return (res.data ?? []).map((r) => ({
    status: typeof r.status === 'string' ? r.status : 'pending',
    revenue: typeof r.rev === 'number' ? r.rev : Number(r.rev ?? 0) || 0,
    count: typeof r.cnt === 'number' ? r.cnt : Number(r.cnt ?? 0) || 0,
  }));
}

export async function markOrderDone(order: Order): Promise<void> {
  await updateOrderStatus(order.id, 'done');
  try {
    await window.lingguang.db.execute({
      sql: \`update shop_orders set status = ?, updated_at = ? where id = ?\`,
      binds: ['done', Date.now(), order.id],
      timeoutMs: 6000,
    });
  } catch {
    // best-effort mirror
  }
  await Promise.all(
    order.items.map(async (item) => {
      const upd = await window.lingguang.db.execute({
        sql: \`update products set sales_count = sales_count + ?, updated_at = ? where id = ?\`,
        binds: [Math.max(0, Math.round(item.quantity || 0)), Date.now(), item.productId],
        timeoutMs: 6000,
      });
      if (!upd.success) {
        throw new Error(upd.message || 'Не удалось обновить продажи');
      }
    }),
  );
  invalidateCache('products');
  invalidateCache('top:');
  invalidateCache('stats');
  invalidateCache('orders');
}

export async function fetchStats(): Promise<ShopStats> {
  return cachedLoad('stats', 30000, async () => {
  // Три параллельных запроса вместо последовательных — считаем на стороне базы
  const [pRes, oRes, rRes] = await Promise.all([
    window.lingguang.db.query<Record<string, unknown>>({
      sql: \`select count(*) as cnt from products limit ?\`,
      binds: [1],
      timeoutMs: 6000,
    }),
    window.lingguang.db.query<Record<string, unknown>>({
      sql: \`select count(*) as cnt from shop_orders limit ?\`,
      binds: [1],
      timeoutMs: 6000,
    }),
    window.lingguang.db.query<Record<string, unknown>>({
      sql: \`select coalesce(sum(total), 0) as rev from shop_orders where status = ? limit ?\`,
      binds: ['done', 1],
      timeoutMs: 6000,
    }),
  ]);
  const num = (rows: Record<string, unknown>[] | undefined, key: string): number => {
    const v = rows?.[0]?.[key];
    return typeof v === 'number' ? v : Number(v ?? 0) || 0;
  };
  return {
    products: pRes.success ? num(pRes.data ?? [], 'cnt') : 0,
    orders: oRes.success ? num(oRes.data ?? [], 'cnt') : 0,
    revenue: rRes.success ? num(rRes.data ?? [], 'rev') : 0,
  };
  });
}

export async function fetchAllDataForExport(): Promise<{ products: Product[]; orders: Order[]; exportedAt: string }> {
  const [products, orders] = await Promise.all([fetchProducts(true), fetchOrders()]);
  return { products, orders, exportedAt: new Date().toISOString() };
}

/* ---------- Favorites ---------- */

export interface Favorite {
  id: string;
  productId: string;
  createdAt: number;
}

export async function fetchFavorites(): Promise<Favorite[]> {
  return cachedLoad('favs', 30000, async () => {
  const res = await window.lingguang.db.query<Record<string, unknown>>({
    sql: \`select id, product_id, created_at from favorites order by created_at desc limit ?\`,
    binds: [500],
    timeoutMs: 8000,
  });
  if (!res.success) {
    throw new Error(res.message || 'Не удалось загрузить избранное');
  }
  return (res.data ?? []).map((r) => ({
    id: String(r.id ?? ''),
    productId: String(r.product_id ?? ''),
    createdAt: typeof r.created_at === 'number' ? r.created_at : Number(r.created_at ?? 0) || 0,
  }));
  });
}

export async function addFavorite(productId: string): Promise<void> {
  const res = await window.lingguang.db.execute({
    sql: \`insert into favorites (id, product_id, created_at) values (?, ?, ?)\`,
    binds: [uid(), productId, Date.now()],
    timeoutMs: 6000,
  });
  if (!res.success) throw new Error(res.message || 'Не удалось добавить в избранное');
  invalidateCache('favs');
}

export async function removeFavorite(productId: string): Promise<void> {
  const res = await window.lingguang.db.execute({
    sql: \`delete from favorites where product_id = ?\`,
    binds: [productId],
    timeoutMs: 6000,
  });
  if (!res.success) throw new Error(res.message || 'Не удалось убрать из избранного');
  invalidateCache('favs');
}

export async function toggleFavorite(productId: string, current: boolean): Promise<boolean> {
  if (current) {
    await removeFavorite(productId);
    return false;
  }
  await addFavorite(productId);
  return true;
}`},{path:"src/lib/auth.ts",content:`import { uid } from './format';

/* ---------- Types ---------- */

export type ShopRole = 'owner' | 'admin' | 'moderator' | 'user';

export interface ShopUser {
  id: string;
  login: string;
  nickname: string;
  contact: string;
  role: ShopRole;
  createdAt: number;
  updatedAt: number;
}

export interface UserBan {
  id: string;
  login: string;
  reason: string;
  bannedBy: string;
  active: boolean;
  createdAt: number;
}

export const ROLE_META: Record<ShopRole, { label: string; icon: string; tone: string }> = {
  owner: { label: 'Владелец', icon: 'workspace_premium', tone: 'gold' },
  admin: { label: 'Администратор', icon: 'admin_panel_settings', tone: 'blue' },
  moderator: { label: 'Модератор', icon: 'verified_user', tone: 'green' },
  user: { label: 'Покупатель', icon: 'person', tone: 'gray' },
};

export function roleLabel(role: string): string {
  return ROLE_META[role as ShopRole]?.label ?? role;
}

/* ---------- Password hash ---------- */

const HASH_SALT = 'blackshop-v4';

export function hashPassword(pass: string): string {
  const s = \`\${HASH_SALT}::\${pass}\`;
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  let h3 = 0x7f4a7c15;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 + c, 0x85ebca6b) >>> 0;
    h3 = Math.imul(h3 ^ c, 0x9e3779b1) >>> 0;
  }
  h1 ^= h3 >>> 16;
  h2 ^= h1 >>> 13;
  h3 ^= h2 >>> 7;
  h1 = Math.imul(h1, 0x27d4eb2d) >>> 0;
  h2 = Math.imul(h2, 0x165667b1) >>> 0;
  h3 = Math.imul(h3, 0x9e3779b9) >>> 0;
  return [h1, h2, h3].map((n) => n.toString(16).padStart(8, '0')).join('');
}

/* ---------- Validation ---------- */

const LOGIN_RE = /^[A-Za-z0-9_]{3,20}$/;

export function validateLogin(login: string): string | null {
  if (!login.trim()) return 'Введите логин';
  if (!LOGIN_RE.test(login.trim())) return 'Логин: 3–20 символов, латиница, цифры, _';
  return null;
}

export function validatePassword(pass: string): string | null {
  if (!pass) return 'Введите пароль';
  if (pass.length < 4) return 'Пароль: минимум 4 символа';
  if (pass.length > 64) return 'Пароль слишком длинный';
  return null;
}

export function validateNickname(nick: string): string | null {
  if (!nick.trim()) return 'Введите никнейм';
  if (nick.trim().length > 30) return 'Никнейм: максимум 30 символов';
  return null;
}

/* ---------- Row mapping ---------- */

function rowToUser(r: Record<string, unknown>): ShopUser {
  const role = String(r.role ?? 'user');
  return {
    id: String(r.id ?? ''),
    login: String(r.login ?? ''),
    nickname: typeof r.nickname === 'string' && r.nickname ? r.nickname : String(r.login ?? ''),
    contact: typeof r.contact === 'string' ? r.contact : '',
    role: role === 'owner' || role === 'admin' || role === 'moderator' ? (role as ShopRole) : 'user',
    createdAt: typeof r.created_at === 'number' ? r.created_at : Number(r.created_at ?? 0) || 0,
    updatedAt: typeof r.updated_at === 'number' ? r.updated_at : Number(r.updated_at ?? 0) || 0,
  };
}

function rowToBan(r: Record<string, unknown>): UserBan {
  return {
    id: String(r.id ?? ''),
    login: String(r.login ?? ''),
    reason: typeof r.reason === 'string' ? r.reason : '',
    bannedBy: typeof r.banned_by === 'string' ? r.banned_by : '',
    active: r.active === 0 ? false : r.active === 1 ? true : String(r.active ?? '1') !== '0',
    createdAt: typeof r.created_at === 'number' ? r.created_at : Number(r.created_at ?? 0) || 0,
  };
}

/* ---------- Session (localStorage) ---------- */

const SESSION_KEY = 'bs_session_login';
const SESSION_USER_KEY = 'bs_session_user';

function readLS(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeLS(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // ignore quota / privacy errors
  }
}

function removeLS(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

export function getSessionLogin(): string | null {
  return readLS(SESSION_KEY);
}

export function getCachedSessionUser(): ShopUser | null {
  const raw = readLS(SESSION_USER_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<ShopUser>;
    if (!parsed || typeof parsed.login !== 'string' || !parsed.login) return null;
    return {
      id: typeof parsed.id === 'string' ? parsed.id : '',
      login: parsed.login,
      nickname: typeof parsed.nickname === 'string' && parsed.nickname ? parsed.nickname : parsed.login,
      contact: typeof parsed.contact === 'string' ? parsed.contact : '',
      role: parsed.role === 'owner' || parsed.role === 'admin' || parsed.role === 'moderator' ? parsed.role : 'user',
      createdAt: typeof parsed.createdAt === 'number' ? parsed.createdAt : 0,
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : 0,
    };
  } catch {
    return null;
  }
}

export function saveSession(user: ShopUser): void {
  writeLS(SESSION_KEY, user.login);
  writeLS(SESSION_USER_KEY, JSON.stringify(user));
}

export function clearSession(): void {
  removeLS(SESSION_KEY);
  removeLS(SESSION_USER_KEY);
}

/* ---------- DB: users ---------- */

export async function findShopUserByLogin(login: string): Promise<ShopUser | null> {
  const res = await window.lingguang.db.query<Record<string, unknown>>({
    sql: \`select id, login, nickname, contact, pass_hash, pass_salt, role, created_at, updated_at from shop_users where login = ? order by created_at desc limit ?\`,
    binds: [login, 1],
    timeoutMs: 8000,
  });
  if (!res.success || !Array.isArray(res.data) || res.data.length === 0) return null;
  return rowToUser(res.data[0]);
}

export async function loginUser(login: string, password: string): Promise<ShopUser> {
  const user = await findShopUserByLogin(login.trim());
  if (!user) throw new Error('Аккаунт не найден');
  const banned = await isLoginBanned(user.login);
  if (banned) {
    throw new Error(banned.reason ? \`Аккаунт заблокирован: \${banned.reason}\` : 'Аккаунт заблокирован');
  }
  const row = await window.lingguang.db.query<Record<string, unknown>>({
    sql: \`select pass_hash from shop_users where id = ? limit ?\`,
    binds: [user.id, 1],
    timeoutMs: 8000,
  });
  const stored = row.success && row.data?.[0] ? String(row.data[0].pass_hash ?? '') : '';
  if (!stored || stored !== hashPassword(password)) {
    throw new Error('Неверный пароль');
  }
  return user;
}

export async function registerUser(input: { nickname: string; login: string; password: string; contact?: string }): Promise<ShopUser> {
  const login = input.login.trim();
  const nick = input.nickname.trim();
  const errLogin = validateLogin(login);
  if (errLogin) throw new Error(errLogin);
  const errPass = validatePassword(input.password);
  if (errPass) throw new Error(errPass);
  const errNick = validateNickname(nick);
  if (errNick) throw new Error(errNick);

  const existing = await findShopUserByLogin(login);
  if (existing) throw new Error('Такой логин уже занят');

  const now = Date.now();
  const user: ShopUser = {
    id: uid(),
    login,
    nickname: nick,
    contact: typeof input.contact === 'string' ? input.contact.trim() : '',
    role: 'user',
    createdAt: now,
    updatedAt: now,
  };
  const res = await window.lingguang.db.execute({
    sql: \`insert into shop_users (id, login, nickname, contact, pass_hash, pass_salt, role, created_at, updated_at) values (?, ?, ?, ?, ?, ?, ?, ?, ?)\`,
    binds: [user.id, login, nick, user.contact, hashPassword(input.password), HASH_SALT, 'user', now, now],
    timeoutMs: 8000,
  });
  if (!res.success) {
    throw new Error(res.message || 'Не удалось создать аккаунт');
  }
  return user;
}

export async function restoreSessionUser(): Promise<ShopUser | null> {
  const login = getSessionLogin();
  if (!login) return null;
  try {
    const user = await findShopUserByLogin(login);
    if (!user) {
      clearSession();
      return null;
    }
    const banned = await isLoginBanned(user.login);
    if (banned) {
      clearSession();
      return null;
    }
    saveSession(user);
    return user;
  } catch {
    return getCachedSessionUser();
  }
}

export async function fetchShopUsers(): Promise<ShopUser[]> {
  const res = await window.lingguang.db.query<Record<string, unknown>>({
    sql: \`select id, login, nickname, contact, pass_hash, pass_salt, role, created_at, updated_at from shop_users order by created_at desc limit ?\`,
    binds: [500],
    timeoutMs: 8000,
  });
  if (!res.success) {
    throw new Error(res.message || 'Не удалось загрузить пользователей');
  }
  return (res.data ?? []).map(rowToUser);
}

export async function setUserRole(userId: string, role: ShopRole): Promise<void> {
  const res = await window.lingguang.db.execute({
    sql: \`update shop_users set role = ?, updated_at = ? where id = ?\`,
    binds: [role, Date.now(), userId],
    timeoutMs: 8000,
  });
  if (!res.success) {
    throw new Error(res.message || 'Не удалось изменить роль');
  }
}

export async function updateOwnUser(userId: string, patch: { nickname?: string; contact?: string }): Promise<void> {
  const res = await window.lingguang.db.execute({
    sql: \`update shop_users set nickname = ?, contact = ?, updated_at = ? where id = ?\`,
    binds: [patch.nickname ?? '', patch.contact ?? '', Date.now(), userId],
    timeoutMs: 8000,
  });
  if (!res.success) {
    throw new Error(res.message || 'Не удалось обновить профиль аккаунта');
  }
}

/* ---------- DB: bans ---------- */

export async function fetchActiveBans(): Promise<UserBan[]> {
  const res = await window.lingguang.db.query<Record<string, unknown>>({
    sql: \`select id, login, reason, banned_by, active, created_at from user_bans where active = ? order by created_at desc limit ?\`,
    binds: [1, 500],
    timeoutMs: 8000,
  });
  if (!res.success) return [];
  return (res.data ?? []).map(rowToBan);
}

export async function isLoginBanned(login: string): Promise<UserBan | null> {
  const res = await window.lingguang.db.query<Record<string, unknown>>({
    sql: \`select id, login, reason, banned_by, active, created_at from user_bans where login = ? and active = ? order by created_at desc limit ?\`,
    binds: [login, 1, 1],
    timeoutMs: 8000,
  });
  if (!res.success || !Array.isArray(res.data) || res.data.length === 0) return null;
  return rowToBan(res.data[0]);
}

export async function addBan(login: string, reason: string, bannedBy: string): Promise<void> {
  const now = Date.now();
  const res = await window.lingguang.db.execute({
    sql: \`insert into user_bans (id, login, reason, banned_by, active, created_at) values (?, ?, ?, ?, ?, ?)\`,
    binds: [uid(), login, reason, bannedBy, 1, now],
    timeoutMs: 8000,
  });
  if (!res.success) {
    throw new Error(res.message || 'Не удалось заблокировать пользователя');
  }
}

export async function removeBan(banId: string): Promise<void> {
  const res = await window.lingguang.db.execute({
    sql: \`delete from user_bans where id = ?\`,
    binds: [banId],
    timeoutMs: 8000,
  });
  if (!res.success) {
    throw new Error(res.message || 'Не удалось снять блокировку');
  }
}`},{path:"src/lib/settings.ts",content:`const THEME_KEY = 'bs_theme';
const PANEL_MODE_KEY = 'bs_panel_mode';
const SHOP_SETTINGS_KEY = 'bs_shop_settings';
const PROMO_KEY = 'bs_promo_codes';
const RECENT_KEY = 'bs_recent_products';
const SOUND_KEY = 'bs_sound_enabled';

export type Theme = 'dark' | 'light';
export type PanelMode = 'admin' | 'moderator';

export interface ShopSettings {
  shopName: string;
  contact: string;
  promoText: string;
  announcement: string;
}

export interface PromoCode {
  code: string;
  percent: number;
  active: boolean;
}

export const DEFAULT_SHOP_SETTINGS: ShopSettings = {
  shopName: 'BLACK SHOP',
  contact: '@black_shop_support',
  promoText: 'Вирты и аккаунты Black Russia с быстрой доставкой 24/7',
  announcement: '🔥 Хиты недели со скидкой до 30% · Доставка 5–15 минут',
};

function readLS(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeLS(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // ignore quota / privacy errors
  }
}

export function getTheme(): Theme {
  const v = readLS(THEME_KEY);
  return v === 'light' ? 'light' : 'dark';
}

export function setTheme(t: Theme): void {
  writeLS(THEME_KEY, t);
}

export function getPanelMode(): PanelMode {
  const v = readLS(PANEL_MODE_KEY);
  return v === 'moderator' ? 'moderator' : 'admin';
}

export function setPanelMode(m: PanelMode): void {
  writeLS(PANEL_MODE_KEY, m);
}

export function getShopSettings(): ShopSettings {
  const raw = readLS(SHOP_SETTINGS_KEY);
  const base: ShopSettings = { ...DEFAULT_SHOP_SETTINGS };
  if (!raw) return base;
  try {
    const parsed = JSON.parse(raw) as Partial<ShopSettings>;
    return {
      shopName: typeof parsed.shopName === 'string' && parsed.shopName.trim() ? parsed.shopName : DEFAULT_SHOP_SETTINGS.shopName,
      contact: typeof parsed.contact === 'string' && parsed.contact.trim() ? parsed.contact : DEFAULT_SHOP_SETTINGS.contact,
      promoText: typeof parsed.promoText === 'string' && parsed.promoText.trim() ? parsed.promoText : DEFAULT_SHOP_SETTINGS.promoText,
      announcement: typeof parsed.announcement === 'string' ? parsed.announcement : DEFAULT_SHOP_SETTINGS.announcement,
    };
  } catch {
    return base;
  }
}

export function saveShopSettings(s: ShopSettings): void {
  writeLS(SHOP_SETTINGS_KEY, JSON.stringify(s));
}

/* ---------- Promo codes ---------- */

export function getPromoCodes(): PromoCode[] {
  const raw = readLS(PROMO_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as PromoCode[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((p) => p && typeof p.code === 'string')
      .map((p) => ({
        code: String(p.code).trim().toUpperCase(),
        percent: typeof p.percent === 'number' ? Math.min(90, Math.max(1, Math.round(p.percent))) : 10,
        active: p.active !== false,
      }));
  } catch {
    return [];
  }
}

export function savePromoCodes(codes: PromoCode[]): void {
  writeLS(PROMO_KEY, JSON.stringify(codes));
}

export function findPromo(code: string): PromoCode | null {
  const c = code.trim().toUpperCase();
  if (!c) return null;
  return getPromoCodes().find((p) => p.active && p.code === c) ?? null;
}

/* ---------- Recently viewed ---------- */

const MAX_RECENT = 10;

export function getRecentIds(): string[] {
  const raw = readLS(RECENT_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === 'string').slice(0, MAX_RECENT);
  } catch {
    return [];
  }
}

export function addRecentId(id: string): void {
  if (!id) return;
  const list = [id, ...getRecentIds().filter((x) => x !== id)].slice(0, MAX_RECENT);
  writeLS(RECENT_KEY, JSON.stringify(list));
}

export function clearRecentIds(): void {
  try {
    window.localStorage.removeItem(RECENT_KEY);
  } catch {
    // ignore
  }
}

/* ---------- Sound toggle ---------- */

export function isSoundEnabled(): boolean {
  const v = readLS(SOUND_KEY);
  return v !== '0';
}

export function setSoundEnabled(on: boolean): void {
  writeLS(SOUND_KEY, on ? '1' : '0');
}

export function clearLocalCache(): void {
  const keys = [THEME_KEY, PANEL_MODE_KEY, SHOP_SETTINGS_KEY, PROMO_KEY, RECENT_KEY];
  try {
    keys.forEach((k) => window.localStorage.removeItem(k));
  } catch {
    // ignore
  }
}`},{path:"src/lib/format.ts",content:`export function uid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return \`id_\${Date.now()}_\${Math.random().toString(36).slice(2, 10)}\`;
}

export function fmtNum(n: number | null | undefined): string {
  const v = typeof n === 'number' ? n : 0;
  return v.toLocaleString('ru-RU');
}

export function fmtPrice(n: number | null | undefined): string {
  return \`\${fmtNum(n)} ₽\`;
}

export function fmtDate(ts: number | string | null | undefined): string {
  if (!ts) return '—';
  const d = typeof ts === 'number' ? new Date(ts) : new Date(ts);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function timeAgo(ts: number | string | null | undefined): string {
  if (!ts) return '';
  const t = typeof ts === 'number' ? ts : new Date(ts).getTime();
  if (Number.isNaN(t)) return '';
  const diff = Date.now() - t;
  const min = Math.floor(diff / 60000);
  if (min < 1) return 'только что';
  if (min < 60) return \`\${min} мин назад\`;
  const h = Math.floor(min / 60);
  if (h < 24) return \`\${h} ч назад\`;
  const d = Math.floor(h / 24);
  if (d < 7) return \`\${d} дн назад\`;
  return fmtDate(t);
}

export type OrderStatus = 'pending' | 'paid' | 'done' | 'cancelled';

export const ORDER_STATUSES: OrderStatus[] = ['pending', 'paid', 'done', 'cancelled'];

export const ORDER_STATUS_META: Record<OrderStatus, { label: string; icon: string; tone: string }> = {
  pending: { label: 'Ожидает', icon: 'hourglass_top', tone: 'amber' },
  paid: { label: 'Оплачен', icon: 'payments', tone: 'blue' },
  done: { label: 'Выполнен', icon: 'check_circle', tone: 'green' },
  cancelled: { label: 'Отменён', icon: 'cancel', tone: 'red' },
};

export function statusLabel(status: string): string {
  return ORDER_STATUS_META[status as OrderStatus]?.label ?? status;
}

export const CATEGORY_META: Record<string, { label: string; icon: string }> = {
  virts: { label: 'Вирты', icon: 'payments' },
  accounts: { label: 'Аккаунты', icon: 'person_pin' },
};

export function categoryLabel(cat: string): string {
  return CATEGORY_META[cat]?.label ?? cat;
}

export function categoryIcon(cat: string): string {
  return CATEGORY_META[cat]?.icon ?? 'sell';
}

export function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}`},{path:"src/lib/levels.ts",content:`export interface BuyerLevel {
  key: string;
  label: string;
  icon: string;
  min: number;
}

export const BUYER_LEVELS: BuyerLevel[] = [
  { key: 'newbie', label: 'Новичок', icon: 'eco', min: 0 },
  { key: 'regular', label: 'Покупатель', icon: 'shopping_bag', min: 1000 },
  { key: 'vip', label: 'VIP', icon: 'workspace_premium', min: 5000 },
  { key: 'legend', label: 'Легенда', icon: 'military_tech', min: 15000 },
];

export function buyerLevel(spent: number): BuyerLevel {
  let current = BUYER_LEVELS[0];
  for (const l of BUYER_LEVELS) {
    if (spent >= l.min) current = l;
  }
  return current;
}

export function nextLevel(spent: number): BuyerLevel | null {
  return BUYER_LEVELS.find((l) => l.min > spent) ?? null;
}

export function levelProgress(spent: number): { current: BuyerLevel; next: BuyerLevel | null; percent: number } {
  const current = buyerLevel(spent);
  const next = nextLevel(spent);
  if (!next) return { current, next, percent: 100 };
  const span = next.min - current.min;
  const done = spent - current.min;
  const percent = span > 0 ? Math.min(100, Math.max(0, Math.round((done / span) * 100))) : 100;
  return { current, next, percent };
}`},{path:"src/lib/sounds.ts",content:`import { Howl } from '@/lib/audio';
import { isSoundEnabled } from './settings';
import btn1 from '@/assets/facebook-sound-kit/buttons-and-navigation/button-1.m4a';
import btn3 from '@/assets/facebook-sound-kit/buttons-and-navigation/button-3.m4a';
import success1 from '@/assets/facebook-sound-kit/complete-and-success/success-1.m4a';
import success3 from '@/assets/facebook-sound-kit/complete-and-success/success-3.m4a';
import complete2 from '@/assets/facebook-sound-kit/complete-and-success/complete-2.m4a';
import error1 from '@/assets/facebook-sound-kit/errors-and-cancel/error-1.m4a';

export type SoundName = 'click' | 'add' | 'success' | 'complete' | 'error' | 'toggle';

let cache: Partial<Record<SoundName, Howl>> | null = null;

function ensureCache(): Partial<Record<SoundName, Howl>> {
  if (cache) return cache;
  cache = {
    click: new Howl({ src: [btn1], volume: 0.5 }),
    toggle: new Howl({ src: [btn3], volume: 0.45 }),
    add: new Howl({ src: [success1], volume: 0.5 }),
    success: new Howl({ src: [success3], volume: 0.55 }),
    complete: new Howl({ src: [complete2], volume: 0.6 }),
    error: new Howl({ src: [error1], volume: 0.5 }),
  };
  return cache;
}

export function playSound(name: SoundName): void {
  if (!isSoundEnabled()) return;
  try {
    const h = ensureCache()[name];
    if (h) {
      h.play();
    }
  } catch {
    // audio is optional
  }
}`},{path:"src/lib/utils.ts",content:`import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
`},{path:"src/components/ui.tsx",content:`import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ORDER_STATUS_META } from '../lib/format';
import { useApp } from '../context/AppContext';
import { playSound } from '../lib/sounds';

/* ---------- Button ---------- */

export function Button({
  variant = 'filled',
  size = 'md',
  icon,
  children,
  className = '',
  disabled,
  onClick,
  testId,
  type = 'button',
  sound = true,
}: {
  variant?: 'filled' | 'tonal' | 'outlined' | 'text';
  size?: 'sm' | 'md' | 'lg';
  icon?: string;
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  testId?: string;
  type?: 'button' | 'submit';
  sound?: boolean;
}) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number; size: number }>>([]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.2;
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev, { id, x: e.clientX - rect.left - size / 2, y: e.clientY - rect.top - size / 2, size }]);
    window.setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 650);
  };

  return (
    <button
      ref={btnRef}
      type={type}
      data-testid={testId}
      className={\`m3-btn m3-btn-\${variant} m3-btn-\${size} \${className}\`}
      disabled={disabled}
      onPointerDown={handlePointerDown}
      onClick={(e) => {
        if (sound && !disabled) playSound('click');
        onClick?.();
        void e;
      }}
    >
      {ripples.map((r) => (
        <span key={r.id} className="m3-ripple" style={{ left: r.x, top: r.y, width: r.size, height: r.size }} />
      ))}
      {icon ? <span className="material-icons m3-btn-icon">{icon}</span> : null}
      {children ? <span>{children}</span> : null}
    </button>
  );
}

export function IconBtn({
  icon,
  onClick,
  label,
  className = '',
  disabled,
  testId,
}: {
  icon: string;
  onClick?: () => void;
  label?: string;
  className?: string;
  disabled?: boolean;
  testId?: string;
}) {
  return (
    <button
      type="button"
      data-testid={testId}
      aria-label={label}
      className={\`m3-icon-btn \${className}\`}
      disabled={disabled}
      onClick={onClick}
    >
      <span className="material-icons">{icon}</span>
    </button>
  );
}

/* ---------- Chip ---------- */

export function Chip({
  selected,
  onClick,
  children,
  icon,
  testId,
}: {
  selected?: boolean;
  onClick?: () => void;
  children: ReactNode;
  icon?: string;
  testId?: string;
}) {
  return (
    <button
      type="button"
      data-testid={testId}
      className={\`m3-chip \${selected ? 'm3-chip-selected' : ''}\`}
      onClick={onClick}
    >
      {icon ? <span className="material-icons m3-chip-icon">{icon}</span> : null}
      <span>{children}</span>
    </button>
  );
}

/* ---------- Segmented ---------- */

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  testIdPrefix,
}: {
  options: Array<{ value: T; label: string; icon?: string }>;
  value: T;
  onChange: (v: T) => void;
  testIdPrefix?: string;
}) {
  return (
    <div className="m3-segmented" role="tablist">
      {options.map((o) => (
        <button
          type="button"
          key={o.value}
          data-testid={testIdPrefix ? \`\${testIdPrefix}-\${o.value}\` : undefined}
          role="tab"
          aria-selected={value === o.value}
          className={\`m3-segmented-item \${value === o.value ? 'm3-segmented-item-active' : ''}\`}
          onClick={() => onChange(o.value)}
        >
          {o.icon ? <span className="material-icons m3-segmented-icon">{o.icon}</span> : null}
          <span>{o.label}</span>
        </button>
      ))}
    </div>
  );
}

/* ---------- Status chip ---------- */

export function StatusChip({ status }: { status: string }) {
  const meta = ORDER_STATUS_META[status as keyof typeof ORDER_STATUS_META] ?? {
    label: status,
    icon: 'help',
    tone: 'gray',
  };
  return (
    <span className={\`m3-status m3-status-\${meta.tone}\`}>
      <span className="material-icons m3-status-icon">{meta.icon}</span>
      {meta.label}
    </span>
  );
}

/* ---------- Field ---------- */

export function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  textarea,
  testId,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  textarea?: boolean;
  testId?: string;
  hint?: string;
}) {
  return (
    <label className="m3-field" data-testid={testId}>
      <span className="m3-field-label">{label}</span>
      {textarea ? (
        <textarea
          className="m3-input m3-input-area"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
        />
      ) : (
        <input
          className="m3-input"
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {hint ? <span className="m3-field-hint">{hint}</span> : null}
    </label>
  );
}

/* ---------- Quantity stepper ---------- */

export function QtyStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  testIdPrefix,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  testIdPrefix?: string;
}) {
  return (
    <div className="m3-qty">
      <button
        type="button"
        data-testid={testIdPrefix ? \`\${testIdPrefix}-minus\` : undefined}
        className="m3-qty-btn"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
      >
        <span className="material-icons">remove</span>
      </button>
      <span className="m3-qty-value" data-testid={testIdPrefix ? \`\${testIdPrefix}-value\` : undefined}>
        {value}
      </span>
      <button
        type="button"
        data-testid={testIdPrefix ? \`\${testIdPrefix}-plus\` : undefined}
        className="m3-qty-btn"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
      >
        <span className="material-icons">add</span>
      </button>
    </div>
  );
}

/* ---------- Modal (bottom sheet) ---------- */

export function Modal({
  open,
  onClose,
  title,
  children,
  testId,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  testId?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <div className="m3-modal-root" data-testid={testId}>
          <motion.div
            className="m3-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <motion.div
            className="m3-modal-sheet"
            role="dialog"
            aria-modal="true"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 340 }}
          >
            <div className="m3-modal-grabber" />
            {title ? <div className="m3-modal-title">{title}</div> : null}
            <div className="m3-modal-body">{children}</div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

/* ---------- Confirm dialog ---------- */

export function ConfirmDialog({
  open,
  title,
  message,
  confirmText = 'Удалить',
  cancelText = 'Отмена',
  danger,
  onConfirm,
  onClose,
  testId,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
  onConfirm: () => void;
  onClose: () => void;
  testId?: string;
}) {
  return (
    <Modal open={open} onClose={onClose} testId={testId}>
      <div className="m3-dialog">
        <div className="m3-dialog-icon-wrap">
          <span className={\`material-icons \${danger ? 'm3-dialog-icon-danger' : ''}\`}>{danger ? 'delete' : 'info'}</span>
        </div>
        <div className="m3-dialog-title">{title}</div>
        <div className="m3-dialog-text">{message}</div>
        <div className="m3-dialog-actions">
          <Button variant="text" onClick={onClose} testId="confirm-cancel">
            {cancelText}
          </Button>
          <Button variant={danger ? 'filled' : 'tonal'} onClick={onConfirm} testId="confirm-ok">
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

/* ---------- Snackbar ---------- */

export function SnackbarHost() {
  const { snackbar } = useApp();
  return (
    <AnimatePresence>
      {snackbar ? (
        <motion.div
          key={snackbar.id}
          className={\`m3-snackbar m3-snackbar-\${snackbar.tone}\`}
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.96 }}
          transition={{ type: 'spring', damping: 26, stiffness: 320 }}
          role="status"
        >
          <span className="material-icons m3-snackbar-icon">
            {snackbar.tone === 'success' ? 'check_circle' : snackbar.tone === 'error' ? 'error' : 'info'}
          </span>
          <span className="m3-snackbar-text">{snackbar.text}</span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/* ---------- Empty state ---------- */

export function EmptyState({
  icon,
  title,
  text,
  action,
  testId,
}: {
  icon: string;
  title: string;
  text?: string;
  action?: ReactNode;
  testId?: string;
}) {
  return (
    <div className="m3-empty" data-testid={testId}>
      <div className="m3-empty-icon">
        <span className="material-icons">{icon}</span>
      </div>
      <div className="m3-empty-title">{title}</div>
      {text ? <div className="m3-empty-text">{text}</div> : null}
      {action ? <div className="m3-empty-action">{action}</div> : null}
    </div>
  );
}

/* ---------- Skeleton ---------- */

export function SkeletonCard() {
  return (
    <div className="m3-skeleton-card">
      <div className="m3-skeleton m3-skeleton-img" />
      <div className="m3-skeleton m3-skeleton-line" style={{ width: '70%' }} />
      <div className="m3-skeleton m3-skeleton-line" style={{ width: '45%' }} />
    </div>
  );
}

/* ---------- Section header ---------- */

export function PageHeader({
  title,
  subtitle,
  right,
  testId,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  testId?: string;
}) {
  return (
    <header className="m3-page-header" data-testid={testId}>
      <div className="m3-page-header-text">
        <h1 className="m3-page-title">{title}</h1>
        {subtitle ? <div className="m3-page-subtitle">{subtitle}</div> : null}
      </div>
      {right ? <div className="m3-page-header-right">{right}</div> : null}
    </header>
  );
}`},{path:"src/components/AuthPanel.tsx",content:`import { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { AuthMode } from '../context/AppContext';
import { Button, Field, Segmented } from './ui';
import { playSound } from '../lib/sounds';

export function AuthPanel({ mode, onModeChange }: { mode: AuthMode; onModeChange?: (m: AuthMode) => void }) {
  const { login, register, closeAuth, showSnackbar } = useApp();
  const [busy, setBusy] = useState(false);
  const [nickname, setNickname] = useState('');
  const [loginName, setLoginName] = useState('');
  const [password, setPassword] = useState('');
  const [contact, setContact] = useState('');
  const [formError, setFormError] = useState('');

  const handleMode = (m: AuthMode) => {
    if (busy) return;
    setFormError('');
    onModeChange ? onModeChange(m) : undefined;
  };

  const handleSubmit = async () => {
    if (busy) return;
    setFormError('');
    if (!loginName.trim() || !password) {
      setFormError('Заполните логин и пароль');
      return;
    }
    setBusy(true);
    try {
      if (mode === 'login') {
        const u = await login(loginName, password);
        playSound('complete');
        showSnackbar(\`Добро пожаловать, \${u.nickname}!\`, 'success');
        closeAuth();
      } else {
        if (!nickname.trim()) {
          setFormError('Укажите никнейм');
          setBusy(false);
          return;
        }
        const u = await register({ nickname, login: loginName, password, contact });
        playSound('complete');
        showSnackbar(\`Аккаунт создан. Привет, \${u.nickname}!\`, 'success');
        closeAuth();
      }
    } catch (err) {
      playSound('error');
      setFormError(err instanceof Error ? err.message : 'Ошибка');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="m3-auth">
      <div className="m3-auth-head">
        <div className="m3-auth-logo">
          <span className="material-icons">shield_person</span>
        </div>
        <div className="m3-auth-title">{mode === 'login' ? 'Вход в аккаунт' : 'Регистрация'}</div>
        <div className="m3-auth-sub">
          {mode === 'login'
            ? 'Войдите, чтобы покупать и управлять заказами'
            : 'Создайте аккаунт — покупайте вирты и аккаунты'}
        </div>
      </div>

      <Segmented<'login' | 'register'>
        options={[
          { value: 'login', label: 'Вход', icon: 'login' },
          { value: 'register', label: 'Регистрация', icon: 'person_add' },
        ]}
        value={mode}
        onChange={handleMode}
        testIdPrefix="auth-mode"
      />

      <div className="m3-auth-form">
        {mode === 'register' ? (
          <Field label="Никнейм" value={nickname} onChange={setNickname} placeholder="Как вас называть" testId="auth-nickname" />
        ) : null}
        <Field
          label="Логин"
          value={loginName}
          onChange={(v) => {
            setLoginName(v);
            setFormError('');
          }}
          placeholder="Ваш логин"
          testId="auth-login"
          hint={mode === 'register' ? '3–20 символов: латиница, цифры, _' : undefined}
        />
        <Field
          label="Пароль"
          value={password}
          onChange={(v) => {
            setPassword(v);
            setFormError('');
          }}
          placeholder="••••••••"
          type="password"
          testId="auth-password"
          hint={mode === 'register' ? 'Минимум 4 символа' : undefined}
        />
        {mode === 'register' ? (
          <Field label="Контакт (необязательно)" value={contact} onChange={setContact} placeholder="@telegram или discord" testId="auth-contact" />
        ) : null}
        {formError ? (
          <div className="m3-auth-error" data-testid="auth-error">
            <span className="material-icons">error</span> {formError}
          </div>
        ) : null}
        <Button variant="filled" size="lg" icon={mode === 'login' ? 'login' : 'person_add'} onClick={() => void handleSubmit()} disabled={busy} testId="auth-submit" className="m3-auth-submit">
          {busy ? 'Подождите…' : mode === 'login' ? 'Войти' : 'Создать аккаунт'}
        </Button>
        <p className="m3-auth-hint">
          {mode === 'login' ? 'Нет аккаунта? Переключитесь на регистрацию выше.' : 'После регистрации вы сможете покупать, а владелец магазина — выдавать роли.'}
        </p>
      </div>
    </div>
  );
}`},{path:"src/components/AuthModal.tsx",content:`import { useApp } from '../context/AppContext';
import { Modal } from './ui';
import { AuthPanel } from './AuthPanel';

export function AuthModal() {
  const { authOpen, closeAuth, authMode, openAuth } = useApp();

  return (
    <Modal open={authOpen} onClose={closeAuth} testId="auth-modal">
      <AuthPanel mode={authMode} onModeChange={openAuth} />
    </Modal>
  );
}`},{path:"src/components/BottomNav.tsx",content:`import { useApp } from '../context/AppContext';
import type { Page } from '../context/AppContext';

const BASE_TABS: Array<{ page: Page; label: string; icon: string; testId: string }> = [
  { page: 'home', label: 'Главная', icon: 'home', testId: 'nav-home' },
  { page: 'cart', label: 'Корзина', icon: 'shopping_cart', testId: 'nav-cart' },
  { page: 'orders', label: 'Заказы', icon: 'receipt_long', testId: 'nav-orders' },
  { page: 'profile', label: 'Профиль', icon: 'person', testId: 'nav-profile' },
];

export function BottomNav() {
  const { page, setPage, cartCount, isStaff } = useApp();

  const tabs = isStaff
    ? [...BASE_TABS.slice(0, 3), { page: 'admin' as Page, label: 'Панель', icon: 'admin_panel_settings', testId: 'nav-admin' }, BASE_TABS[3]]
    : BASE_TABS;

  return (
    <nav className="m3-bottom-nav" aria-label="Основная навигация">
      {tabs.map((t) => {
        const active = page === t.page;
        return (
          <button
            type="button"
            key={t.page}
            data-testid={t.testId}
            className={\`m3-nav-item \${active ? 'm3-nav-item-active' : ''}\`}
            onClick={() => setPage(t.page)}
            aria-current={active ? 'page' : undefined}
          >
            <span className="m3-nav-indicator" />
            <span className="m3-nav-icon-wrap">
              <span className="material-icons m3-nav-icon">{t.icon}</span>
              {t.page === 'cart' && cartCount > 0 ? (
                <span key={cartCount} className="m3-nav-badge m3-nav-badge-pop">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              ) : null}
            </span>
            <span className="m3-nav-label">{t.label}</span>
          </button>
        );
      })}
    </nav>
  );
}`},{path:"src/components/ProductCard.tsx",content:`import { memo, useRef, useState } from 'react';
import type { Product } from '../lib/data';
import { categoryIcon, categoryLabel, fmtNum, fmtPrice } from '../lib/format';
import { playSound } from '../lib/sounds';

export const ProductCard = memo(function ProductCard({
  product,
  index,
  onOpen,
  onAdd,
  onToggleFavorite,
  favorite,
  testId,
}: {
  product: Product;
  index: number;
  onOpen: (p: Product) => void;
  onAdd: (p: Product) => void;
  onToggleFavorite?: (p: Product) => void;
  favorite?: boolean;
  testId?: string;
}) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [pop, setPop] = useState(false);

  const soldOut = product.stock <= 0;
  const lowStock = !soldOut && product.stock <= 5;
  const discount = product.oldPrice && product.oldPrice > product.price;
  const hot = product.salesCount > 0;

  const handlePointerMove = (e: React.PointerEvent) => {
    const el = cardRef.current;
    if (!el || e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0 });

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (soldOut) return;
    setPop(true);
    window.setTimeout(() => setPop(false), 380);
    onAdd(product);
  };

  const handleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!onToggleFavorite) return;
    playSound('toggle');
    onToggleFavorite(product);
  };

  return (
    <article
      ref={cardRef}
      className="m3-product-card m3-card-enter"
      style={{ animationDelay: \`\${Math.min(index * 0.04, 0.35)}s\` }}
      data-testid={testId}
      onPointerMove={handlePointerMove}
      onPointerLeave={handleLeave}
      onClick={() => onOpen(product)}
    >
      <div
        className="m3-product-inner"
        style={{ transform: \`perspective(700px) rotateX(\${tilt.rx}deg) rotateY(\${tilt.ry}deg)\` }}
      >
        <div className="m3-product-media">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} loading="lazy" className="m3-product-img" />
          ) : (
            <div className="m3-product-img-placeholder">
              <span className="material-icons">{categoryIcon(product.category)}</span>
            </div>
          )}
          <div className="m3-product-shine" />
          <div className="m3-product-tags">
            {product.badge ? <span className="m3-tag m3-tag-badge">{product.badge}</span> : null}
            {soldOut ? <span className="m3-tag m3-tag-sold">Нет в наличии</span> : null}
            {lowStock && !soldOut ? <span className="m3-tag m3-tag-low">Осталось {product.stock}</span> : null}
          </div>
          {discount ? (
            <div className="m3-discount-chip">
              −{Math.round((1 - product.price / (product.oldPrice ?? product.price)) * 100)}%
            </div>
          ) : null}
          {hot ? (
            <div className="m3-sales-chip">
              <span className="material-icons">local_fire_department</span>
              {fmtNum(product.salesCount)}
            </div>
          ) : null}
          {onToggleFavorite ? (
            <button
              type="button"
              className={\`m3-fav-btn \${favorite ? 'm3-fav-btn-on' : ''}\`}
              aria-label={favorite ? 'Убрать из избранного' : 'В избранное'}
              onClick={handleFav}
              data-testid={testId ? \`\${testId}-fav\` : undefined}
            >
              <span key={favorite ? 'on' : 'off'} className="material-icons m3-fav-bounce">
                {favorite ? 'favorite' : 'favorite_border'}
              </span>
            </button>
          ) : null}
        </div>

        <div className="m3-product-info">
          <div className="m3-product-cat">
            <span className="material-icons m3-product-cat-icon">{categoryIcon(product.category)}</span>
            {categoryLabel(product.category)}
          </div>
          <div className="m3-product-name">{product.name}</div>
          <div className="m3-product-bottom">
            <div className="m3-product-price-wrap">
              <div className="m3-product-price">{fmtPrice(product.price)}</div>
              {product.oldPrice && product.oldPrice > product.price ? (
                <div className="m3-product-old">{fmtNum(product.oldPrice)} ₽</div>
              ) : null}
            </div>
            <button
              type="button"
              data-testid={testId ? \`\${testId}-add\` : undefined}
              className={\`m3-add-btn \${pop ? 'm3-add-btn-pop' : ''}\`}
              aria-label="В корзину"
              disabled={soldOut}
              onClick={handleAddClick}
            >
              <span className="material-icons">{soldOut ? 'block' : 'add_shopping_cart'}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
});`},{path:"src/components/ProductSheet.tsx",content:`import { useEffect, useState } from 'react';
import { addToCart } from '../lib/data';
import type { Product } from '../lib/data';
import { categoryIcon, categoryLabel, fmtNum, fmtPrice } from '../lib/format';
import { useApp } from '../context/AppContext';
import { playSound } from '../lib/sounds';
import { Button, Modal, QtyStepper } from './ui';

export function ProductSheet({
  product,
  onClose,
  favorite,
  onToggleFavorite,
  testId,
}: {
  product: Product | null;
  onClose: () => void;
  favorite?: boolean;
  onToggleFavorite?: (p: Product) => void;
  testId?: string;
}) {
  const { showSnackbar, refreshCartCount, user, openAuth } = useApp();
  const [qty, setQty] = useState(1);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (product) setQty(1);
  }, [product]);

  if (!product) return null;
  const soldOut = product.stock <= 0;
  const maxQty = Math.max(1, Math.min(product.stock > 0 ? product.stock : 99, 99));

  const handleAdd = async () => {
    if (busy) return;
    if (!user) {
      playSound('error');
      showSnackbar('Войдите или зарегистрируйтесь, чтобы покупать', 'error');
      openAuth('login');
      return;
    }
    setBusy(true);
    try {
      await addToCart(product, qty);
      await refreshCartCount();
      playSound('add');
      showSnackbar(\`Добавлено в корзину: \${product.name}\`, 'success');
      try {
        await window.lingguang.vibrate({ mode: 'short', intensity: 'light' });
      } catch {
        // haptic optional
      }
      onClose();
    } catch (err) {
      playSound('error');
      showSnackbar(err instanceof Error ? err.message : 'Ошибка при добавлении', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open={!!product} onClose={onClose} testId={testId}>
      <div className="m3-sheet-product">
        <div className="m3-sheet-media">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} className="m3-sheet-img" />
          ) : (
            <div className="m3-sheet-img-placeholder">
              <span className="material-icons">{categoryIcon(product.category)}</span>
            </div>
          )}
          {product.badge ? <span className="m3-tag m3-tag-badge m3-sheet-tag">{product.badge}</span> : null}
          {onToggleFavorite ? (
            <button
              type="button"
              className={\`m3-fav-btn m3-fav-btn-sheet \${favorite ? 'm3-fav-btn-on' : ''}\`}
              aria-label={favorite ? 'Убрать из избранного' : 'В избранное'}
              onClick={() => {
                playSound('toggle');
                onToggleFavorite(product);
              }}
              data-testid="sheet-fav"
            >
              <span key={favorite ? 'on' : 'off'} className="material-icons m3-fav-bounce">
                {favorite ? 'favorite' : 'favorite_border'}
              </span>
            </button>
          ) : null}
        </div>
        <div className="m3-sheet-cat">
          <span className="material-icons m3-product-cat-icon">{categoryIcon(product.category)}</span>
          {categoryLabel(product.category)}
          {product.salesCount > 0 ? (
            <span className="m3-sheet-sales">
              <span className="material-icons">local_fire_department</span>
              {fmtNum(product.salesCount)} продаж
            </span>
          ) : null}
        </div>
        <h2 className="m3-sheet-title">{product.name}</h2>
        {product.description ? <p className="m3-sheet-desc">{product.description}</p> : null}

        <div className="m3-sheet-price-row">
          <div className="m3-sheet-price">{fmtPrice(product.price)}</div>
          {product.oldPrice && product.oldPrice > product.price ? (
            <div className="m3-product-old">{fmtNum(product.oldPrice)} ₽</div>
          ) : null}
        </div>

        <div className="m3-sheet-stock">
          <span className={\`m3-stock-dot \${soldOut ? 'm3-stock-dot-off' : product.stock <= 5 ? 'm3-stock-dot-low' : ''}\`} />
          {soldOut ? 'Нет в наличии' : product.stock <= 5 ? \`Осталось всего \${product.stock} шт.\` : \`В наличии: \${fmtNum(product.stock)} шт.\`}
        </div>

        {!soldOut ? (
          <div className="m3-sheet-buy">
            <QtyStepper value={qty} onChange={setQty} min={1} max={maxQty} testIdPrefix="product-qty" />
            <Button
              variant="filled"
              size="lg"
              icon="add_shopping_cart"
              onClick={handleAdd}
              disabled={busy}
              testId="product-add-cart"
              className="m3-sheet-buy-btn"
            >
              {busy ? 'Добавляем…' : \`В корзину · \${fmtPrice(product.price * qty)}\`}
            </Button>
          </div>
        ) : (
          <div className="m3-sheet-sold-note">
            <span className="material-icons">inbox</span>
            Товар временно недоступен — напишите нам, привезём под заказ.
          </div>
        )}
      </div>
    </Modal>
  );
}`},{path:"src/components/CountUp.tsx",content:`import { useEffect, useRef, useState } from 'react';

export function CountUp({
  value,
  duration = 900,
  prefix = '',
  suffix = '',
  className = '',
}: {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(0);
  const fromRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const from = fromRef.current;
    const to = value;
    if (from === to) return;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const v = Math.round(from + (to - from) * eased);
      setDisplay(v);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        fromRef.current = to;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [value, duration]);

  const formatted = Math.round(display).toLocaleString('ru-RU');
  return (
    <span className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}`},{path:"src/components/Confetti.tsx",content:`import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#b3d16e', '#dbc87f', '#7fd0d8', '#e8a0d8', '#ffb4ab', '#a8d8f0', '#a5e6b8', '#ffd6a5'];

interface Piece {
  id: number;
  x: number;
  delay: number;
  rotate: number;
  color: string;
  size: number;
  drift: number;
}

export function ConfettiBurst({ trigger, count = 60 }: { trigger: number; count?: number }) {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    if (!trigger) return;
    const list: Piece[] = Array.from({ length: count }).map((_, i) => ({
      id: trigger * 1000 + i,
      x: Math.random() * 100,
      delay: Math.random() * 0.25,
      rotate: Math.random() * 540 - 270,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: 6 + Math.random() * 8,
      drift: (Math.random() - 0.5) * 60,
    }));
    setPieces(list);
    const timer = window.setTimeout(() => setPieces([]), 2600);
    return () => window.clearTimeout(timer);
  }, [trigger, count]);

  if (pieces.length === 0) return null;

  return (
    <div className="m3-confetti" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="m3-confetti-piece"
          style={{ left: \`\${p.x}%\`, width: p.size, height: p.size * 0.55, backgroundColor: p.color }}
          initial={{ y: -30, opacity: 1, rotate: 0 }}
          animate={{ y: '115vh', opacity: [1, 1, 0.9, 0], rotate: p.rotate, x: p.drift }}
          transition={{ duration: 1.9 + p.delay, delay: p.delay, ease: 'easeIn' }}
        />
      ))}
    </div>
  );
}

export function useConfetti() {
  const [burst, setBurst] = useState(0);
  const node = useMemo(() => <ConfettiBurst trigger={burst} />, [burst]);
  const fire = () => setBurst(Date.now());
  return { node, fire };
}`},{path:"src/components/AnnounceBar.tsx",content:`export function AnnounceBar({ text }: { text: string }) {
  if (!text) return null;
  return (
    <div className="m3-announce">
      <span className="m3-announce-icon material-icons">campaign</span>
      <div className="m3-announce-track">
        <span className="m3-announce-text">{text}</span>
        <span className="m3-announce-text">{text}</span>
      </div>
    </div>
  );
}`},{path:"src/pages/Home.tsx",content:`import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { addToCart, fetchFavorites, fetchProducts, fetchStats, fetchTopProducts, toggleFavorite } from '../lib/data';
import type { Product } from '../lib/data';
import { timeAgo } from '../lib/format';
import { addRecentId, getRecentIds, getShopSettings } from '../lib/settings';
import { useApp } from '../context/AppContext';
import { playSound } from '../lib/sounds';
import { ProductCard } from '../components/ProductCard';
import { ProductSheet } from '../components/ProductSheet';
import { AnnounceBar } from '../components/AnnounceBar';
import { CountUp } from '../components/CountUp';
import { Button, Chip, EmptyState, Segmented, SkeletonCard } from '../components/ui';

type Cat = 'all' | 'virts' | 'accounts' | 'fav';
type Sort = 'new' | 'cheap' | 'expensive' | 'popular';

const CATS: Array<{ value: Cat; label: string; icon: string }> = [
  { value: 'all', label: 'Всё', icon: 'apps' },
  { value: 'virts', label: 'Вирты', icon: 'payments' },
  { value: 'accounts', label: 'Аккаунты', icon: 'person_pin' },
  { value: 'fav', label: 'Избранное', icon: 'favorite' },
];

export function HomePage() {
  const { showSnackbar, refreshCartCount, theme, user, openAuth } = useApp();
  const [products, setProducts] = useState<Product[]>([]);
  const [hits, setHits] = useState<Product[]>([]);
  const [favIds, setFavIds] = useState<Set<string>>(new Set());
  const [stats, setStats] = useState<{ products: number; orders: number } | null>(null);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdatedAt, setLastUpdatedAt] = useState<number | null>(null);
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<Cat>('all');
  const [sort, setSort] = useState<Sort>('new');
  const [selected, setSelected] = useState<Product | null>(null);
  const [addingId, setAddingId] = useState<string | null>(null);
  const inFlight = useRef(false);
  const addingRef = useRef(false);
  const favIdsRef = useRef(favIds);
  favIdsRef.current = favIds;

  const load = useCallback(
    async (silent: boolean) => {
      if (inFlight.current) return;
      inFlight.current = true;
      if (!silent) setIsRefreshing(true);
      try {
        const [data, top, favs, st] = await Promise.all([
          fetchProducts(false),
          fetchTopProducts(6).catch(() => []),
          fetchFavorites().catch(() => []),
          fetchStats().catch(() => null),
        ]);
        setProducts(data);
        setHits(Array.isArray(top) ? top : []);
        setFavIds(new Set((Array.isArray(favs) ? favs : []).map((f) => f.productId)));
        if (st) setStats({ products: st.products, orders: st.orders });
        setError(null);
        setLastUpdatedAt(Date.now());
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Не удалось загрузить товары');
        if (!silent) showSnackbar('Не удалось обновить каталог', 'error');
      } finally {
        inFlight.current = false;
        setIsRefreshing(false);
        setIsInitialLoading(false);
      }
    },
    [showSnackbar],
  );

  useEffect(() => {
    void load(false);
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void load(true);
      }
    }, 120000);
    return () => window.clearInterval(timer);
  }, [load]);

  const handleAdd = useCallback(
    async (p: Product) => {
      if (!user) {
        playSound('error');
        showSnackbar('Войдите или зарегистрируйтесь, чтобы покупать', 'error');
        openAuth('login');
        return;
      }
      if (addingRef.current) return;
      addingRef.current = true;
      setAddingId(p.id);
      try {
        await addToCart(p, 1);
        await refreshCartCount();
        playSound('add');
        showSnackbar(\`\${p.name} — в корзине\`, 'success');
        try {
          await window.lingguang.vibrate({ mode: 'short', intensity: 'light' });
        } catch {
          // optional
        }
      } catch (err) {
        playSound('error');
        showSnackbar(err instanceof Error ? err.message : 'Ошибка', 'error');
      } finally {
        addingRef.current = false;
        setAddingId(null);
      }
    },
    [user, openAuth, showSnackbar, refreshCartCount],
  );

  const handleToggleFav = useCallback(
    async (p: Product) => {
      const was = favIdsRef.current.has(p.id);
      setFavIds((prev) => {
        const next = new Set(prev);
        if (was) next.delete(p.id);
        else next.add(p.id);
        return next;
      });
      try {
        const now = await toggleFavorite(p.id, was);
        showSnackbar(now ? 'Добавлено в избранное' : 'Убрано из избранного', 'success');
      } catch (err) {
        setFavIds((prev) => {
          const next = new Set(prev);
          if (was) next.add(p.id);
          else next.delete(p.id);
          return next;
        });
        showSnackbar(err instanceof Error ? err.message : 'Ошибка избранного', 'error');
      }
    },
    [showSnackbar],
  );

  const handleOpen = useCallback((p: Product) => {
    addRecentId(p.id);
    setSelected(p);
  }, []);

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        const matchCat = cat === 'all' || (cat === 'fav' ? favIds.has(p.id) : p.category === cat);
        const q = query.trim().toLowerCase();
        const matchQ = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
        return matchCat && matchQ;
      }),
    [products, cat, query, favIds],
  );

  const sorted = useMemo(
    () =>
      [...filtered].sort((a, b) => {
        if (sort === 'cheap') return a.price - b.price;
        if (sort === 'expensive') return b.price - a.price;
        if (sort === 'popular') return b.salesCount - a.salesCount;
        return b.createdAt - a.createdAt;
      }),
    [filtered, sort],
  );

  const recentProducts = useMemo(() => {
    const recentIds = getRecentIds().filter((id) => products.some((p) => p.id === id));
    return recentIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => !!p)
      .slice(0, 10);
  }, [products]);

  const settings = useMemo(() => getShopSettings(), []);

  return (
    <div className="m3-page m3-page-home">
      {/* Hero */}
      <motion.section
        className="m3-hero"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0.7, 0.3, 1] }}
      >
        <div className="m3-hero-blob m3-hero-blob-1" />
        <div className="m3-hero-blob m3-hero-blob-2" />
        <div className="m3-hero-shine" />
        <div className="m3-hero-content">
          <div className="m3-hero-logo">
            <span className="material-icons m3-hero-logo-icon">sports_esports</span>
            <span className="m3-hero-logo-text">{settings.shopName}</span>
          </div>
          <h2 className="m3-hero-title">
            Вирты и аккаунты
            <br />
            <span className="m3-hero-title-accent">Black Russia</span>
          </h2>
          <p className="m3-hero-sub">{settings.promoText}</p>
          <div className="m3-hero-stats">
            <div className="m3-hero-stat">
              <span className="material-icons m3-hero-stat-icon">bolt</span>
              Доставка 5–15 мин
            </div>
            <div className="m3-hero-stat">
              <span className="material-icons m3-hero-stat-icon">verified_user</span>
              Гарантия сделки
            </div>
            <div className="m3-hero-stat">
              <span className="material-icons m3-hero-stat-icon">support_agent</span>
              Поддержка 24/7
            </div>
          </div>
          <div className="m3-hero-numbers">
            <div className="m3-hero-number">
              <CountUp value={stats?.products ?? products.length} className="m3-hero-number-value" />
              <span className="m3-hero-number-label">товаров</span>
            </div>
            <div className="m3-hero-number-divider" />
            <div className="m3-hero-number">
              <CountUp value={stats?.orders ?? 0} className="m3-hero-number-value" />
              <span className="m3-hero-number-label">заказов</span>
            </div>
            <div className="m3-hero-number-divider" />
            <div className="m3-hero-number">
              <span className="m3-hero-number-value">24/7</span>
              <span className="m3-hero-number-label">онлайн</span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Announcement */}
      <AnnounceBar text={settings.announcement} />

      {/* Search */}
      <div className="m3-search-bar">
        <span className="material-icons m3-search-icon">search</span>
        <input
          className="m3-search-input"
          type="search"
          placeholder="Поиск: вирты, аккаунты…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          data-testid="catalog-search"
        />
        {query ? (
          <button
            type="button"
            className="m3-search-clear"
            aria-label="Очистить"
            onClick={() => setQuery('')}
            data-testid="catalog-search-clear"
          >
            <span className="material-icons">close</span>
          </button>
        ) : null}
      </div>

      {/* Filters */}
      <div className="m3-filters">
        <div className="m3-cats">
          {CATS.map((c) => (
            <Chip key={c.value} selected={cat === c.value} icon={c.icon} onClick={() => setCat(c.value)} testId={\`cat-\${c.value}\`}>
              {c.label}
              {c.value === 'fav' && favIds.size > 0 ? <span className="m3-chip-count">{favIds.size}</span> : null}
            </Chip>
          ))}
        </div>
        <Segmented<Sort>
          options={[
            { value: 'new', label: 'Новые', icon: 'schedule' },
            { value: 'popular', label: 'Хиты', icon: 'local_fire_department' },
            { value: 'cheap', label: 'Дешевле', icon: 'south' },
            { value: 'expensive', label: 'Дороже', icon: 'north' },
          ]}
          value={sort}
          onChange={setSort}
          testIdPrefix="sort"
        />
      </div>

      {/* Meta row */}
      <div className="m3-list-meta">
        <span>
          {sorted.length} {sorted.length === 1 ? 'товар' : sorted.length < 5 ? 'товара' : 'товаров'}
        </span>
        <button type="button" className="m3-refresh-btn" onClick={() => void load(false)} disabled={isRefreshing} data-testid="catalog-refresh">
          <span className={\`material-icons m3-refresh-icon \${isRefreshing ? 'm3-spin' : ''}\`}>refresh</span>
          {lastUpdatedAt ? \`обновлено \${new Date(lastUpdatedAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}\` : 'обновить'}
        </button>
      </div>

      {/* Hits row */}
      {!isInitialLoading && !error && hits.length > 0 && cat === 'all' && !query ? (
        <motion.section className="m3-row-section" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
          <div className="m3-row-title">
            <span className="material-icons m3-row-title-icon">local_fire_department</span>
            Хиты продаж
          </div>
          <div className="m3-hscroll">
            {hits.map((p, i) => (
              <div key={p.id} className="m3-hscroll-item">
                <ProductCard
                  product={p}
                  index={i}
                  onOpen={handleOpen}
                  onAdd={(prod) => void handleAdd(prod)}
                  onToggleFavorite={(prod) => void handleToggleFav(prod)}
                  favorite={favIds.has(p.id)}
                  testId={\`hit-\${p.id}\`}
                />
              </div>
            ))}
          </div>
        </motion.section>
      ) : null}

      {/* Recently viewed */}
      {!isInitialLoading && !error && recentProducts.length > 0 && cat === 'all' && !query ? (
        <motion.section className="m3-row-section" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <div className="m3-row-title">
            <span className="material-icons m3-row-title-icon">history</span>
            Вы недавно смотрели
          </div>
          <div className="m3-hscroll">
            {recentProducts.map((p, i) => (
              <div key={p.id} className="m3-hscroll-item">
                <ProductCard
                  product={p}
                  index={i}
                  onOpen={handleOpen}
                  onAdd={(prod) => void handleAdd(prod)}
                  onToggleFavorite={(prod) => void handleToggleFav(prod)}
                  favorite={favIds.has(p.id)}
                  testId={\`recent-\${p.id}\`}
                />
              </div>
            ))}
          </div>
        </motion.section>
      ) : null}

      {/* Grid */}
      {isInitialLoading ? (
        <div className="m3-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : error && products.length === 0 ? (
        <EmptyState
          icon="cloud_off"
          title="Не удалось загрузить каталог"
          text={error}
          action={
            <Button variant="tonal" icon="refresh" onClick={() => void load(false)}>
              Попробовать снова
            </Button>
          }
          testId="catalog-error"
        />
      ) : sorted.length === 0 ? (
        <EmptyState
          icon={cat === 'fav' ? 'favorite_border' : 'search_off'}
          title={cat === 'fav' ? 'В избранном пусто' : 'Ничего не найдено'}
          text={cat === 'fav' ? 'Нажимайте на сердечко у товаров, чтобы собрать список желаемого' : 'Попробуйте изменить запрос или категорию'}
          action={
            <Button
              variant="tonal"
              onClick={() => {
                setQuery('');
                setCat('all');
              }}
            >
              Сбросить фильтры
            </Button>
          }
          testId="catalog-empty"
        />
      ) : (
        <div className="m3-grid">
          {sorted.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              index={i}
              onOpen={handleOpen}
              onAdd={(prod) => void handleAdd(prod)}
              onToggleFavorite={(prod) => void handleToggleFav(prod)}
              favorite={favIds.has(p.id)}
              testId={\`product-\${p.id}\`}
            />
          ))}
        </div>
      )}

      {error && products.length > 0 ? (
        <div className="m3-stale-note">
          <span className="material-icons m3-stale-icon">warning</span>
          <span>
            Не удалось обновить список ({error}). Показаны данные от {lastUpdatedAt ? timeAgo(lastUpdatedAt) : 'прошлой загрузки'}.
          </span>
          <button type="button" className="m3-stale-retry" onClick={() => void load(false)}>
            Повторить
          </button>
        </div>
      ) : null}

      <div className="m3-bottom-spacer" />

      <ProductSheet
        product={selected}
        onClose={() => setSelected(null)}
        favorite={selected ? favIds.has(selected.id) : false}
        onToggleFavorite={(p) => void handleToggleFav(p)}
        testId="product-sheet"
      />

      {/* theme dependency keeps hero tint reactive */}
      <span style={{ display: 'none' }}>{theme}</span>
    </div>
  );
}`},{path:"src/pages/CartPage.tsx",content:`import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { clearCart, createOrder, fetchCart, removeCartItem, updateCartQty } from '../lib/data';
import type { CartItem } from '../lib/data';
import { fmtDate, fmtPrice, timeAgo } from '../lib/format';
import { findPromo } from '../lib/settings';
import type { PromoCode } from '../lib/settings';
import { useApp } from '../context/AppContext';
import { playSound } from '../lib/sounds';
import { useConfetti } from '../components/Confetti';
import { Button, EmptyState, Field, Modal, PageHeader, QtyStepper, SkeletonCard } from '../components/ui';

interface LastOrder {
  orderId: string;
  items: CartItem[];
  total: number;
  discount: number;
  promoCode: string | null;
  contact: string;
  createdAt: number;
}

function buildReceiptText(o: LastOrder): string {
  const lines: string[] = [];
  lines.push('══════════════════════════════');
  lines.push('        BLACK SHOP · ЧЕК');
  lines.push('══════════════════════════════');
  lines.push(\`Заказ: #\${o.orderId}\`);
  lines.push(\`Дата: \${fmtDate(o.createdAt)}\`);
  lines.push('──────────────────────────────');
  o.items.forEach((it) => {
    lines.push(\`\${it.name}\`);
    lines.push(\`  \${it.quantity} × \${fmtPrice(it.price)} = \${fmtPrice(it.price * it.quantity)}\`);
  });
  if (o.promoCode && o.discount > 0) {
    lines.push(\`Промокод \${o.promoCode}: −\${fmtPrice(o.discount)}\`);
  }
  lines.push('──────────────────────────────');
  lines.push(\`ИТОГО: \${fmtPrice(o.total)}\`);
  lines.push(\`Контакт: \${o.contact || '—'}\`);
  lines.push('══════════════════════════════');
  lines.push('Оплата и доставка — после подтверждения.');
  lines.push('Поддержка: свяжитесь с продавцом.');
  return lines.join('\\n');
}

export function CartPage() {
  const { showSnackbar, refreshCartCount, profile, setPage, user, openAuth } = useApp();
  const [items, setItems] = useState<CartItem[]>([]);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [contact, setContact] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [lastOrder, setLastOrder] = useState<LastOrder | null>(null);
  const [promoInput, setPromoInput] = useState('');
  const [promo, setPromo] = useState<PromoCode | null>(null);
  const [promoError, setPromoError] = useState('');
  const [receiptBusy, setReceiptBusy] = useState(false);
  const confetti = useConfetti();
  const inFlight = useRef(false);

  const load = useCallback(async (silent: boolean) => {
    if (inFlight.current) return;
    inFlight.current = true;
    if (!silent) setIsRefreshing(true);
    try {
      const data = await fetchCart();
      setItems(data);
      setError(null);
      setLastSyncedAt(Date.now());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось загрузить корзину');
      if (!silent) showSnackbar('Не удалось обновить корзину', 'error');
    } finally {
      inFlight.current = false;
      setIsRefreshing(false);
      setIsInitialLoading(false);
    }
  }, [showSnackbar]);

  useEffect(() => {
    void load(false);
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void load(true);
      }
    }, 90000);
    return () => window.clearInterval(timer);
  }, [load]);

  const baseTotal = items.reduce((sum, it) => sum + it.price * it.quantity, 0);
  const totalQty = items.reduce((sum, it) => sum + it.quantity, 0);
  const discount = promo ? Math.round((baseTotal * promo.percent) / 100) : 0;
  const total = Math.max(0, baseTotal - discount);

  const handleQty = async (it: CartItem, qty: number) => {
    try {
      await updateCartQty(it.cartId, qty);
      setItems((prev) => prev.map((x) => (x.cartId === it.cartId ? { ...x, quantity: qty } : x)));
      await refreshCartCount();
    } catch (err) {
      showSnackbar(err instanceof Error ? err.message : 'Ошибка', 'error');
    }
  };

  const handleRemove = async (it: CartItem) => {
    try {
      await removeCartItem(it.cartId);
      setItems((prev) => prev.filter((x) => x.cartId !== it.cartId));
      await refreshCartCount();
      showSnackbar('Товар удалён из корзины');
    } catch (err) {
      showSnackbar(err instanceof Error ? err.message : 'Ошибка', 'error');
    }
  };

  const handleApplyPromo = () => {
    const found = findPromo(promoInput);
    if (!found) {
      setPromo(null);
      setPromoError('Промокод не найден или неактивен');
      playSound('error');
      return;
    }
    setPromo(found);
    setPromoError('');
    playSound('toggle');
    showSnackbar(\`Промокод применён: −\${found.percent}%\`, 'success');
  };

  const handleOpenCheckout = () => {
    if (!user) {
      playSound('error');
      showSnackbar('Войдите или зарегистрируйтесь, чтобы оформить заказ', 'error');
      openAuth('login');
      return;
    }
    setCheckoutOpen(true);
  };

  const handleSubmitOrder = async () => {
    if (submitting || !profile || !user) return;
    if (!contact.trim()) {
      showSnackbar('Укажите контакт для связи', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const orderId = await createOrder({
        items,
        total,
        contact: contact.trim(),
        note: note.trim(),
        profile,
        buyerLogin: user.login,
      });
      await clearCart(items.map((it) => it.cartId));
      await refreshCartCount();
      setLastOrder({
        orderId,
        items,
        total,
        discount,
        promoCode: promo ? promo.code : null,
        contact: contact.trim(),
        createdAt: Date.now(),
      });
      setItems([]);
      setCheckoutOpen(false);
      confetti.fire();
      playSound('complete');
      showSnackbar(\`Заказ #\${orderId} оформлен!\`, 'success');
      try {
        await window.lingguang.vibrate({ mode: 'short', intensity: 'medium' });
      } catch {
        // optional
      }
    } catch (err) {
      playSound('error');
      showSnackbar(err instanceof Error ? err.message : 'Не удалось оформить заказ', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const closeCheckout = () => {
    if (submitting) return;
    setCheckoutOpen(false);
  };

  const handleDownloadReceipt = async () => {
    if (!lastOrder || receiptBusy) return;
    setReceiptBusy(true);
    try {
      const text = buildReceiptText(lastOrder);
      try {
        await window.lingguang.saveFile({ data: text, fileName: \`check-\${lastOrder.orderId}.txt\` });
        playSound('complete');
        showSnackbar('Чек сохранён файлом', 'success');
        return;
      } catch {
        // fallback to clipboard
      }
      try {
        await navigator.clipboard.writeText(text);
        playSound('complete');
        showSnackbar('Чек скопирован в буфер обмена', 'success');
      } catch {
        showSnackbar('Не удалось сохранить чек', 'error');
      }
    } catch (err) {
      showSnackbar(err instanceof Error ? err.message : 'Ошибка', 'error');
    } finally {
      setReceiptBusy(false);
    }
  };

  const handleCopyOrderId = async () => {
    if (!lastOrder) return;
    try {
      await navigator.clipboard.writeText(lastOrder.orderId);
      showSnackbar('Номер заказа скопирован', 'success');
    } catch {
      showSnackbar('Не удалось скопировать', 'error');
    }
  };

  return (
    <div className="m3-page">
      {confetti.node}
      <PageHeader
        title="Корзина"
        subtitle={items.length ? \`\${totalQty} \${totalQty === 1 ? 'позиция' : totalQty < 5 ? 'позиции' : 'позиций'}\` : undefined}
        right={
          <button type="button" className="m3-icon-btn" onClick={() => void load(false)} disabled={isRefreshing} data-testid="cart-refresh">
            <span className={\`material-icons \${isRefreshing ? 'm3-spin' : ''}\`}>refresh</span>
          </button>
        }
      />

      {isInitialLoading ? (
        <div className="m3-list">
          {Array.from({ length: 3 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : error && items.length === 0 && !lastOrder ? (
        <EmptyState
          icon="cloud_off"
          title="Не удалось загрузить корзину"
          text={error}
          action={
            <Button variant="tonal" icon="refresh" onClick={() => void load(false)}>
              Попробовать снова
            </Button>
          }
          testId="cart-error"
        />
      ) : items.length === 0 ? (
        lastOrder ? (
          <motion.div
            className="m3-order-success"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            data-testid="order-success"
          >
            <motion.div
              className="m3-order-success-icon"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 12, stiffness: 220, delay: 0.1 }}
            >
              <span className="material-icons">check</span>
            </motion.div>
            <h2 className="m3-order-success-title">Заказ оформлен!</h2>
            <p className="m3-order-success-text">
              Номер заказа: <strong>#{lastOrder.orderId}</strong>. Мы свяжемся с вами для подтверждения и доставки.
            </p>

            <div className="m3-receipt" data-testid="receipt-card">
              <div className="m3-receipt-head">
                <span className="material-icons m3-receipt-logo">receipt_long</span>
                <div>
                  <div className="m3-receipt-title">Чек · BLACK SHOP</div>
                  <div className="m3-receipt-meta">{fmtDate(lastOrder.createdAt)}</div>
                </div>
              </div>
              <div className="m3-receipt-items">
                {lastOrder.items.map((it, idx) => (
                  <div key={\`\${it.productId}-\${idx}\`} className="m3-receipt-item">
                    <span className="m3-receipt-item-name">{it.name}</span>
                    <span className="m3-receipt-item-right">
                      {it.quantity} × {fmtPrice(it.price)}
                      <strong>{fmtPrice(it.price * it.quantity)}</strong>
                    </span>
                  </div>
                ))}
                {lastOrder.promoCode && lastOrder.discount > 0 ? (
                  <div className="m3-receipt-item m3-receipt-promo">
                    <span>Промокод {lastOrder.promoCode}</span>
                    <span>−{fmtPrice(lastOrder.discount)}</span>
                  </div>
                ) : null}
              </div>
              <div className="m3-receipt-total">
                <span>Итого</span>
                <strong>{fmtPrice(lastOrder.total)}</strong>
              </div>
              {lastOrder.contact ? (
                <div className="m3-receipt-contact">
                  <span className="material-icons">forum</span> {lastOrder.contact}
                </div>
              ) : null}
              <div className="m3-receipt-foot">Спасибо за покупку! Доставка после подтверждения.</div>
            </div>

            <div className="m3-order-success-actions">
              <Button variant="filled" icon="download" onClick={() => void handleDownloadReceipt()} disabled={receiptBusy} testId="download-receipt">
                {receiptBusy ? 'Сохраняем…' : 'Скачать чек'}
              </Button>
              <Button variant="tonal" icon="content_copy" onClick={() => void handleCopyOrderId()} testId="copy-order-id">
                Номер заказа
              </Button>
              <Button variant="tonal" icon="receipt_long" onClick={() => setPage('orders')} testId="goto-orders">
                Мои заказы
              </Button>
              <Button variant="text" icon="storefront" onClick={() => setPage('home')} testId="goto-catalog">
                В каталог
              </Button>
            </div>
          </motion.div>
        ) : (
          <EmptyState
            icon="shopping_cart"
            title="Корзина пуста"
            text="Добавьте вирты или аккаунты из каталога"
            action={
              <Button variant="tonal" icon="storefront" onClick={() => setPage('home')} testId="goto-catalog">
                Перейти в каталог
              </Button>
            }
            testId="cart-empty"
          />
        )
      ) : (
        <div className="m3-list">
          <AnimatePresence initial={false}>
            {items.map((it) => (
              <motion.div
                key={it.cartId}
                className="m3-cart-item"
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.25 }}
                data-testid={\`cart-item-\${it.productId}\`}
              >
                <div className="m3-cart-thumb">
                  {it.imageUrl ? <img src={it.imageUrl} alt={it.name} loading="lazy" /> : <span className="material-icons">sell</span>}
                </div>
                <div className="m3-cart-main">
                  <div className="m3-cart-name">{it.name}</div>
                  <div className="m3-cart-price">{fmtPrice(it.price)}</div>
                  <div className="m3-cart-controls">
                    <QtyStepper value={it.quantity} onChange={(q) => void handleQty(it, q)} min={1} max={Math.max(1, Math.min(it.stock > 0 ? it.stock : 99, 99))} testIdPrefix={\`cart-qty-\${it.productId}\`} />
                    <button type="button" className="m3-cart-remove" onClick={() => void handleRemove(it)} data-testid={\`cart-remove-\${it.productId}\`}>
                      <span className="material-icons">delete_outline</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {error ? (
            <div className="m3-stale-note">
              <span className="material-icons m3-stale-icon">warning</span>
              <span>
                Обновление не удалось ({error}). Показано от {lastSyncedAt ? timeAgo(lastSyncedAt) : 'прошлой синхронизации'}.
              </span>
              <button type="button" className="m3-stale-retry" onClick={() => void load(false)}>
                Повторить
              </button>
            </div>
          ) : null}

          <div className="m3-cart-summary">
            <div className="m3-cart-summary-row">
              <span>Товары ({totalQty})</span>
              <span>{fmtPrice(baseTotal)}</span>
            </div>
            {promo ? (
              <div className="m3-cart-summary-row m3-cart-summary-promo">
                <span>
                  Промокод <strong>{promo.code}</strong> (−{promo.percent}%)
                </span>
                <span>−{fmtPrice(discount)}</span>
              </div>
            ) : null}
            <div className="m3-cart-summary-row m3-cart-summary-total">
              <span>Итого</span>
              <span>{fmtPrice(total)}</span>
            </div>
            <div className="m3-promo-row">
              <input
                className="m3-input m3-promo-input"
                type="text"
                placeholder="Промокод"
                value={promoInput}
                onChange={(e) => {
                  setPromoInput(e.target.value.toUpperCase());
                  setPromoError('');
                }}
                data-testid="promo-input"
                disabled={!!promo}
              />
              {promo ? (
                <Button variant="tonal" size="md" onClick={() => { setPromo(null); setPromoInput(''); setPromoError(''); }} testId="promo-clear">
                  Убрать
                </Button>
              ) : (
                <Button variant="tonal" size="md" onClick={handleApplyPromo} disabled={!promoInput.trim()} testId="promo-apply">
                  Применить
                </Button>
              )}
            </div>
            {promoError ? <div className="m3-promo-error">{promoError}</div> : null}
            <Button variant="filled" size="lg" icon="shopping_cart_checkout" onClick={handleOpenCheckout} testId="checkout-open" className="m3-cart-checkout-btn">
              Оформить заказ
            </Button>
            <p className="m3-cart-hint">
              Оплата и доставка обсуждаются с продавцом после подтверждения заказа. Никаких предоплат без согласования.
            </p>
          </div>
        </div>
      )}

      <div className="m3-bottom-spacer" />

      <Modal open={checkoutOpen} onClose={closeCheckout} title="Оформление заказа" testId="checkout-sheet">
        <div className="m3-checkout">
          <div className="m3-checkout-items">
            {items.map((it) => (
              <div key={it.cartId} className="m3-checkout-item">
                <span>{it.name}</span>
                <span>
                  {it.quantity} × {fmtPrice(it.price)}
                </span>
              </div>
            ))}
            {promo ? (
              <div className="m3-checkout-item m3-checkout-promo">
                <span>Промокод {promo.code} (−{promo.percent}%)</span>
                <span>−{fmtPrice(discount)}</span>
              </div>
            ) : null}
            <div className="m3-checkout-total">
              <span>Итого</span>
              <span>{fmtPrice(total)}</span>
            </div>
          </div>
          <Field
            label="Контакт для связи (Telegram / Discord)"
            value={contact}
            onChange={setContact}
            placeholder="@username или номер"
            testId="checkout-contact"
            hint="На этот контакт придёт подтверждение заказа"
          />
          <Field label="Комментарий к заказу" value={note} onChange={setNote} placeholder="Например: доставка после 20:00" textarea testId="checkout-note" />
          <Button variant="filled" size="lg" onClick={() => void handleSubmitOrder()} disabled={submitting} testId="checkout-submit">
            {submitting ? 'Отправляем…' : \`Подтвердить заказ · \${fmtPrice(total)}\`}
          </Button>
        </div>
      </Modal>
    </div>
  );
}`},{path:"src/pages/OrdersPage.tsx",content:`import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { fetchOrders, markOrderDone, updateOrderStatus } from '../lib/data';
import type { Order } from '../lib/data';
import { fmtDate, fmtPrice, timeAgo } from '../lib/format';
import { useApp } from '../context/AppContext';
import { playSound } from '../lib/sounds';
import { Button, EmptyState, PageHeader, Segmented, SkeletonCard, StatusChip } from '../components/ui';

type View = 'mine' | 'all';

export function OrdersPage() {
  const { showSnackbar, user, role, isAdmin, isModerator, openAuth, setPage } = useApp();
  const [orders, setOrders] = useState<Order[]>([]);
  const [view, setView] = useState<View>('mine');
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const inFlight = useRef(false);

  const isGuest = !user;
  const canSeeAll = isAdmin || isModerator;
  const effectiveView: View = canSeeAll ? view : 'mine';
  const canManage = isAdmin && effectiveView === 'all';

  const load = useCallback(
    async (silent: boolean) => {
      if (inFlight.current) return;
      inFlight.current = true;
      if (!silent) setIsRefreshing(true);
      try {
        const ownOnly = effectiveView === 'mine' ? user?.login ?? null : null;
        const data = await fetchOrders(ownOnly);
        setOrders(data);
        setError(null);
        setLastSyncedAt(Date.now());
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Не удалось загрузить заказы');
        if (!silent) showSnackbar('Не удалось обновить заказы', 'error');
      } finally {
        inFlight.current = false;
        setIsRefreshing(false);
        setIsInitialLoading(false);
      }
    },
    [effectiveView, user, showSnackbar],
  );

  useEffect(() => {
    void load(false);
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void load(true);
      }
    }, 90000);
    return () => window.clearInterval(timer);
  }, [load]);

  const handleStatus = async (order: Order, status: string) => {
    if (busyId || !canManage) return;
    setBusyId(order.id);
    try {
      if (status === 'done') {
        await markOrderDone(order);
        playSound('complete');
      } else {
        await updateOrderStatus(order.id, status);
        playSound('toggle');
      }
      setOrders((prev) => prev.map((o) => (o.id === order.id ? { ...o, status, updatedAt: Date.now() } : o)));
      showSnackbar(\`Заказ \${order.id}: статус обновлён\`, 'success');
    } catch (err) {
      playSound('error');
      showSnackbar(err instanceof Error ? err.message : 'Ошибка обновления статуса', 'error');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="m3-page">
      <PageHeader
        title="Заказы"
        subtitle={isModerator ? 'Наблюдение за заказами магазина' : isAdmin ? 'Управление заказами магазина' : 'История ваших покупок'}
        right={
          <button type="button" className="m3-icon-btn" onClick={() => void load(false)} disabled={isRefreshing} data-testid="orders-refresh">
            <span className={\`material-icons \${isRefreshing ? 'm3-spin' : ''}\`}>refresh</span>
          </button>
        }
      />

      {canSeeAll ? (
        <Segmented<View>
          options={[
            { value: 'mine', label: 'Мои', icon: 'person' },
            { value: 'all', label: 'Все', icon: 'groups' },
          ]}
          value={effectiveView}
          onChange={(v) => setView(v)}
          testIdPrefix="orders-view"
        />
      ) : null}

      <div className="m3-list-meta">
        <span>
          {orders.length} {orders.length === 1 ? 'заказ' : orders.length < 5 ? 'заказа' : 'заказов'}
        </span>
        {lastSyncedAt ? <span className="m3-meta-muted">обновлено {timeAgo(lastSyncedAt)}</span> : null}
      </div>

      {isGuest ? (
        <EmptyState
          icon="lock_person"
          title="Войдите в аккаунт"
          text="Чтобы видеть свои заказы, войдите или зарегистрируйтесь — это займёт пару секунд."
          action={
            <Button variant="filled" icon="login" onClick={() => openAuth('login')} testId="orders-login">
              Войти / Регистрация
            </Button>
          }
          testId="orders-guest"
        />
      ) : isInitialLoading ? (
        <div className="m3-list">
          {Array.from({ length: 3 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : error && orders.length === 0 ? (
        <EmptyState
          icon="cloud_off"
          title="Не удалось загрузить заказы"
          text={error}
          action={
            <Button variant="tonal" icon="refresh" onClick={() => void load(false)}>
              Попробовать снова
            </Button>
          }
          testId="orders-error"
        />
      ) : orders.length === 0 ? (
        <EmptyState
          icon="receipt_long"
          title={effectiveView === 'all' ? 'Заказов пока нет' : 'У вас пока нет заказов'}
          text={effectiveView === 'all' ? 'Клиенты ещё не оформляли покупки' : 'Оформите первый заказ из каталога'}
          action={
            <Button variant="tonal" icon="storefront" onClick={() => setPage('home')}>
              В каталог
            </Button>
          }
          testId="orders-empty"
        />
      ) : (
        <div className="m3-list">
          <AnimatePresence initial={false}>
            {orders.map((o) => (
              <motion.article
                key={o.id}
                className="m3-order-card"
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                data-testid={\`order-\${o.id}\`}
              >
                <div className="m3-order-head">
                  <div className="m3-order-id">
                    <span className="material-icons m3-order-id-icon">receipt</span>
                    #{o.id}
                  </div>
                  <StatusChip status={o.status} />
                </div>
                <div className="m3-order-meta">
                  <span>{fmtDate(o.createdAt)}</span>
                  {canManage && o.displayName ? <span>· {o.displayName}</span> : null}
                </div>

                <div className="m3-order-items">
                  {o.items.map((it, idx) => (
                    <div key={\`\${o.id}-\${idx}\`} className="m3-order-item">
                      <span className="m3-order-item-name">{it.name}</span>
                      <span className="m3-order-item-qty">×{it.quantity}</span>
                      <span className="m3-order-item-price">{fmtPrice(it.price * it.quantity)}</span>
                    </div>
                  ))}
                </div>

                {o.contact ? (
                  <div className="m3-order-contact">
                    <span className="material-icons m3-order-contact-icon">forum</span>
                    {o.contact}
                  </div>
                ) : null}
                {o.customerNote ? <div className="m3-order-note">💬 {o.customerNote}</div> : null}

                <div className="m3-order-foot">
                  <div className="m3-order-total">
                    <span>Сумма</span>
                    <strong>{fmtPrice(o.total)}</strong>
                  </div>
                  {canManage ? (
                    <div className="m3-order-actions">
                      {o.status === 'pending' ? (
                        <>
                          <Button variant="tonal" size="sm" icon="payments" onClick={() => void handleStatus(o, 'paid')} disabled={busyId === o.id} testId={\`order-\${o.id}-paid\`}>
                            Оплачен
                          </Button>
                          <Button variant="text" size="sm" icon="close" onClick={() => void handleStatus(o, 'cancelled')} disabled={busyId === o.id} testId={\`order-\${o.id}-cancel\`}>
                            Отменить
                          </Button>
                        </>
                      ) : o.status === 'paid' ? (
                        <>
                          <Button variant="tonal" size="sm" icon="check_circle" onClick={() => void handleStatus(o, 'done')} disabled={busyId === o.id} testId={\`order-\${o.id}-done\`}>
                            Выполнен
                          </Button>
                          <Button variant="text" size="sm" icon="close" onClick={() => void handleStatus(o, 'cancelled')} disabled={busyId === o.id} testId={\`order-\${o.id}-cancel2\`}>
                            Отменить
                          </Button>
                        </>
                      ) : (
                        <span className="m3-order-final">Заказ закрыт</span>
                      )}
                    </div>
                  ) : null}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>

          {error ? (
            <div className="m3-stale-note">
              <span className="material-icons m3-stale-icon">warning</span>
              <span>Обновление не удалось ({error}). Показаны данные от {lastSyncedAt ? timeAgo(lastSyncedAt) : 'прошлой синхронизации'}.</span>
              <button type="button" className="m3-stale-retry" onClick={() => void load(false)}>
                Повторить
              </button>
            </div>
          ) : null}
        </div>
      )}

      <div className="m3-bottom-spacer" />

      <span style={{ display: 'none' }}>{role}</span>
    </div>
  );
}`},{path:"src/pages/ProfilePage.tsx",content:`import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { fetchOrders, updateProfile } from '../lib/data';
import type { Order } from '../lib/data';
import { fmtPrice, timeAgo } from '../lib/format';
import { getShopSettings } from '../lib/settings';
import { buyerLevel, levelProgress, nextLevel } from '../lib/levels';
import { useApp } from '../context/AppContext';
import { ROLE_META, updateOwnUser } from '../lib/auth';
import type { ShopRole } from '../lib/auth';
import { AuthPanel } from '../components/AuthPanel';
import { Button, Field, Modal, PageHeader } from '../components/ui';

function RoleBadge({ role }: { role: ShopRole }) {
  const meta = ROLE_META[role] ?? ROLE_META.user;
  return (
    <span className={\`m3-role-badge m3-role-badge-\${meta.tone}\`} data-testid="profile-role-badge">
      <span className="material-icons m3-role-badge-icon">{meta.icon}</span>
      {meta.label}
    </span>
  );
}

export function ProfilePage() {
  const { profile, user, role, isOwner, isStaff, theme, toggleTheme, showSnackbar, setPage, openAuth, logout, setUser } = useApp();
  const [editOpen, setEditOpen] = useState(false);
  const [nickname, setNickname] = useState('');
  const [contact, setContact] = useState('');
  const [saving, setSaving] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [myOrders, setMyOrders] = useState<Order[]>([]);
  const [ordersLoaded, setOrdersLoaded] = useState(false);
  const loaded = useRef(false);

  const login = user?.login ?? null;

  useEffect(() => {
    if (!profile || !login || loaded.current) return;
    loaded.current = true;
    void (async () => {
      try {
        const data = await fetchOrders(login);
        setMyOrders(Array.isArray(data) ? data : []);
      } catch {
        setMyOrders([]);
      } finally {
        setOrdersLoaded(true);
      }
    })();
  }, [profile, login]);

  const openEdit = useCallback(() => {
    if (!user) return;
    setNickname(user.nickname);
    setContact(user.contact);
    setEditOpen(true);
  }, [user]);

  const handleSave = async () => {
    if (saving || !user || !profile) return;
    const nick = nickname.trim();
    if (!nick) {
      showSnackbar('Ник не может быть пустым', 'error');
      return;
    }
    setSaving(true);
    try {
      await Promise.all([
        updateOwnUser(user.id, { nickname: nick, contact: contact.trim() }),
        updateProfile({ nickname: nick, contact: contact.trim() }),
      ]);
      setUser({ ...user, nickname: nick, contact: contact.trim(), updatedAt: Date.now() });
      setEditOpen(false);
      showSnackbar('Профиль сохранён', 'success');
    } catch (err) {
      showSnackbar(err instanceof Error ? err.message : 'Ошибка сохранения', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleCopyId = async () => {
    if (!user) return;
    try {
      await navigator.clipboard.writeText(user.login);
      showSnackbar('Ваш логин скопирован', 'success');
    } catch {
      showSnackbar('Не удалось скопировать', 'error');
    }
  };

  const handleShare = async () => {
    try {
      const res = await window.lingguang.app.share({ content: [] });
      if (res.success) {
        showSnackbar('Панель поделиться открыта', 'success');
      } else {
        showSnackbar(res.message || 'Поделиться не удалось', 'error');
      }
    } catch (err) {
      showSnackbar(err instanceof Error ? err.message : 'Ошибка', 'error');
    }
  };

  const handleLogout = () => {
    logout();
    setPage('home');
    showSnackbar('Вы вышли из аккаунта');
  };

  /* ---- Гость: показываем вход / регистрацию ---- */
  if (!user) {
    return (
      <div className="m3-page">
        <PageHeader title="Профиль" subtitle="Войдите, чтобы покупать и следить за заказами" />
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div className="m3-auth-card">
            <AuthPanel mode="login" onModeChange={(m) => openAuth(m)} />
            <p className="m3-auth-inline-hint">
              Владелец магазина входит по своему логину и получает полное управление.
            </p>
          </div>
        </motion.div>
        <div className="m3-menu" style={{ marginTop: 16 }}>
          <button type="button" className="m3-menu-item" onClick={() => void handleShare()} data-testid="menu-share">
            <span className="material-icons m3-menu-icon">share</span>
            <span className="m3-menu-text">Поделиться магазином</span>
            <span className="material-icons m3-menu-arrow">chevron_right</span>
          </button>
          <div className="m3-menu-item m3-menu-item-static" data-testid="menu-theme">
            <span className="material-icons m3-menu-icon">{theme === 'dark' ? 'dark_mode' : 'light_mode'}</span>
            <span className="m3-menu-text">Тема оформления</span>
            <button
              type="button"
              className={\`m3-switch \${theme === 'light' ? 'm3-switch-on' : ''}\`}
              role="switch"
              aria-checked={theme === 'light'}
              onClick={toggleTheme}
              data-testid="theme-toggle"
            >
              <span className="m3-switch-thumb" />
            </button>
          </div>
          <button type="button" className="m3-menu-item" onClick={() => setAboutOpen(true)} data-testid="menu-about">
            <span className="material-icons m3-menu-icon">info</span>
            <span className="m3-menu-text">О магазине</span>
            <span className="material-icons m3-menu-arrow">chevron_right</span>
          </button>
        </div>
        <div className="m3-bottom-spacer" />
        <Modal open={aboutOpen} onClose={() => setAboutOpen(false)} title="О магазине" testId="about-sheet">
          <div className="m3-about">
            <div className="m3-about-logo">
              <span className="material-icons">sports_esports</span>
            </div>
            <div className="m3-about-name">{getShopSettings().shopName}</div>
            <p className="m3-about-text">
              Магазин виртов и аккаунтов Black Russia. Быстрая доставка, гарантия сделки, поддержка 24/7. Связь: {getShopSettings().contact}.
            </p>
            <div className="m3-about-note">
              <span className="material-icons">shield</span>
              Покупка виртуальных ценностей может нарушать правила игры — ответственность за использование лежит на покупателе.
            </div>
            <Button variant="text" onClick={() => setAboutOpen(false)}>
              Закрыть
            </Button>
          </div>
        </Modal>
      </div>
    );
  }

  const spent = myOrders.filter((o) => o.status === 'done').reduce((s, o) => s + o.total, 0);
  const settings = getShopSettings();
  const initial = user.nickname.trim().charAt(0).toUpperCase() || '?';
  const lvl = buyerLevel(spent);
  const lvlNext = nextLevel(spent);
  const prog = levelProgress(spent);

  return (
    <div className="m3-page">
      <PageHeader title="Профиль" subtitle="Ваш аккаунт и роли" />

      <motion.div className="m3-profile-card" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="m3-profile-top">
          <div className="m3-avatar">{initial}</div>
          <div className="m3-profile-info">
            <div className="m3-profile-name">{user.nickname}</div>
            <RoleBadge role={(role as ShopRole) ?? 'user'} />
          </div>
          <button type="button" className="m3-icon-btn" onClick={openEdit} data-testid="profile-edit">
            <span className="material-icons">edit</span>
          </button>
        </div>

        <button type="button" className="m3-profile-id" onClick={() => void handleCopyId()} data-testid="profile-id-copy">
          <span className="m3-profile-id-label">Ваш логин</span>
          <span className="m3-profile-id-value">{user.login}</span>
          <span className="material-icons m3-profile-id-copy">content_copy</span>
        </button>

        {user.contact ? (
          <div className="m3-profile-contact">
            <span className="material-icons">forum</span>
            {user.contact}
          </div>
        ) : null}

        <div className="m3-profile-stats">
          <div className="m3-profile-stat">
            <span className="m3-profile-stat-value">{ordersLoaded ? myOrders.length : '…'}</span>
            <span className="m3-profile-stat-label">заказов</span>
          </div>
          <div className="m3-profile-stat">
            <span className="m3-profile-stat-value">{ordersLoaded ? fmtPrice(spent) : '…'}</span>
            <span className="m3-profile-stat-label">куплено</span>
          </div>
          <div className="m3-profile-stat">
            <span className="m3-profile-stat-value">24/7</span>
            <span className="m3-profile-stat-label">поддержка</span>
          </div>
        </div>

        <div className="m3-level-card" data-testid="buyer-level">
          <div className="m3-level-head">
            <span className={\`m3-level-icon m3-level-\${lvl.key}\`}>
              <span className="material-icons">{lvl.icon}</span>
            </span>
            <div className="m3-level-info">
              <div className="m3-level-label">Ваш статус покупателя</div>
              <div className="m3-level-name">{lvl.label}</div>
            </div>
          </div>
          <div className="m3-level-progress">
            <motion.div
              className="m3-level-progress-fill"
              initial={{ width: 0 }}
              animate={{ width: \`\${prog.percent}%\` }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
          </div>
          <div className="m3-level-hint">
            {lvlNext ? (
              <>
                До уровня <strong>{lvlNext.label}</strong> осталось {fmtPrice(lvlNext.min - spent)}
              </>
            ) : (
              <>
                Максимальный уровень — <strong>Легенда магазина</strong> 🏆
              </>
            )}
          </div>
        </div>
      </motion.div>

      <div className="m3-menu">
        <button type="button" className="m3-menu-item" onClick={() => setPage('orders')} data-testid="menu-orders">
          <span className="material-icons m3-menu-icon">receipt_long</span>
          <span className="m3-menu-text">Мои заказы</span>
          <span className="material-icons m3-menu-arrow">chevron_right</span>
        </button>

        {isStaff ? (
          <button type="button" className="m3-menu-item" onClick={() => setPage('admin')} data-testid="menu-admin">
            <span className="material-icons m3-menu-icon m3-menu-icon-accent">admin_panel_settings</span>
            <span className="m3-menu-text">Панель управления</span>
            <span className="m3-menu-badge">{role === 'moderator' ? 'наблюдение' : 'заказы и статистика'}</span>
            <span className="material-icons m3-menu-arrow">chevron_right</span>
          </button>
        ) : null}

        {isOwner ? (
          <button type="button" className="m3-menu-item" onClick={() => setPage('dev')} data-testid="menu-dev">
            <span className="material-icons m3-menu-icon m3-menu-icon-dev">code</span>
            <span className="m3-menu-text">Меню разработчика</span>
            <span className="m3-menu-badge">товары, роли, экспорт</span>
            <span className="material-icons m3-menu-arrow">chevron_right</span>
          </button>
        ) : null}

        <button type="button" className="m3-menu-item" onClick={() => void handleShare()} data-testid="menu-share">
          <span className="material-icons m3-menu-icon">share</span>
          <span className="m3-menu-text">Поделиться магазином</span>
          <span className="material-icons m3-menu-arrow">chevron_right</span>
        </button>

        <div className="m3-menu-item m3-menu-item-static" data-testid="menu-theme">
          <span className="material-icons m3-menu-icon">{theme === 'dark' ? 'dark_mode' : 'light_mode'}</span>
          <span className="m3-menu-text">Тема оформления</span>
          <button
            type="button"
            className={\`m3-switch \${theme === 'light' ? 'm3-switch-on' : ''}\`}
            role="switch"
            aria-checked={theme === 'light'}
            onClick={toggleTheme}
            data-testid="theme-toggle"
          >
            <span className="m3-switch-thumb" />
          </button>
        </div>

        <button type="button" className="m3-menu-item" onClick={() => setAboutOpen(true)} data-testid="menu-about">
          <span className="material-icons m3-menu-icon">info</span>
          <span className="m3-menu-text">О магазине</span>
          <span className="material-icons m3-menu-arrow">chevron_right</span>
        </button>

        <button type="button" className="m3-menu-item m3-menu-item-danger" onClick={handleLogout} data-testid="menu-logout">
          <span className="material-icons m3-menu-icon">logout</span>
          <span className="m3-menu-text">Выйти из аккаунта</span>
          <span className="material-icons m3-menu-arrow">chevron_right</span>
        </button>
      </div>

      <div className="m3-bottom-spacer" />

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Редактировать профиль" testId="profile-edit-sheet">
        <div className="m3-checkout">
          <Field label="Никнейм" value={nickname} onChange={setNickname} placeholder="Как к вам обращаться" testId="profile-nickname" />
          <Field
            label="Контакт для связи"
            value={contact}
            onChange={setContact}
            placeholder="@telegram или discord"
            testId="profile-contact"
            hint="Будет подставляться в заказы"
          />
          <Button variant="filled" size="lg" onClick={() => void handleSave()} disabled={saving} testId="profile-save">
            {saving ? 'Сохраняем…' : 'Сохранить'}
          </Button>
        </div>
      </Modal>

      <Modal open={aboutOpen} onClose={() => setAboutOpen(false)} title="О магазине" testId="about-sheet">
        <div className="m3-about">
          <div className="m3-about-logo">
            <span className="material-icons">sports_esports</span>
          </div>
          <div className="m3-about-name">{settings.shopName}</div>
          <p className="m3-about-text">
            Магазин виртов и аккаунтов Black Russia. Быстрая доставка, гарантия сделки, поддержка 24/7. Связь: {settings.contact}.
          </p>
          <div className="m3-about-note">
            <span className="material-icons">shield</span>
            Покупка виртуальных ценностей может нарушать правила игры — ответственность за использование лежит на покупателе.
          </div>
          <Button variant="text" onClick={() => setAboutOpen(false)}>
            Закрыть
          </Button>
        </div>
      </Modal>

      <span style={{ display: 'none' }}>{timeAgo(Date.now())}</span>
    </div>
  );
}`},{path:"src/pages/AdminPage.tsx",content:`import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  deleteProduct,
  fetchOrders,
  fetchProducts,
  fetchRevenueByStatus,
  fetchStats,
  fetchTopProducts,
  markOrderDone,
  saveProduct,
  setProductStatus,
  updateOrderStatus,
} from '../lib/data';
import type { Order, Product, ShopStats } from '../lib/data';
import { categoryIcon, categoryLabel, fmtDate, fmtNum, fmtPrice, statusLabel, timeAgo } from '../lib/format';
import { ORDER_STATUS_META } from '../lib/format';
import { useApp } from '../context/AppContext';
import { addBan, fetchActiveBans, fetchShopUsers, findShopUserByLogin, removeBan, ROLE_META, setUserRole } from '../lib/auth';
import type { ShopRole, ShopUser, UserBan } from '../lib/auth';
import { playSound } from '../lib/sounds';
import { useConfetti } from '../components/Confetti';
import { CountUp } from '../components/CountUp';
import { Button, ConfirmDialog, EmptyState, Field, Modal, PageHeader, Segmented, StatusChip } from '../components/ui';

type Tab = 'products' | 'orders' | 'stats' | 'users';
type ImageState = 'idle' | 'choosing' | 'uploading' | 'ready' | 'error';

interface FormState {
  id?: string;
  name: string;
  description: string;
  category: string;
  price: string;
  oldPrice: string;
  stock: string;
  badge: string;
  imageUrl: string;
  imageStatus: ImageState;
  imageError: string;
}

const EMPTY_FORM: FormState = {
  name: '',
  description: '',
  category: 'virts',
  price: '',
  oldPrice: '',
  stock: '10',
  badge: '',
  imageUrl: '',
  imageStatus: 'idle',
  imageError: '',
};

const ROLE_PICKER: Array<{ value: ShopRole; icon: string; tone: string; title: string; desc: string }> = [
  { value: 'user', icon: 'person', tone: 'gray', title: 'Покупатель', desc: 'Покупки, избранное, заказы' },
  { value: 'moderator', icon: 'verified_user', tone: 'green', title: 'Модератор', desc: 'Наблюдает за заказами и пользователями' },
  { value: 'admin', icon: 'admin_panel_settings', tone: 'blue', title: 'Администратор', desc: 'Меняет статусы заказов, банит, видит статистику' },
];

export function AdminPage() {
  const { showSnackbar, user, role, isOwner, isAdmin, isStaff, setUser } = useApp();
  const [tab, setTab] = useState<Tab>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<ShopStats | null>(null);
  const [topProducts, setTopProducts] = useState<Product[]>([]);
  const [revenueByStatus, setRevenueByStatus] = useState<Array<{ status: string; revenue: number; count: number }>>([]);
  const [shopUsers, setShopUsers] = useState<ShopUser[]>([]);
  const [bans, setBans] = useState<UserBan[]>([]);
  const confetti = useConfetti();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [busyStatus, setBusyStatus] = useState<string | null>(null);
  const [banTarget, setBanTarget] = useState<ShopUser | null>(null);
  const [banReason, setBanReason] = useState('');
  const [roleBusy, setRoleBusy] = useState<string | null>(null);
  const [roleTarget, setRoleTarget] = useState<ShopUser | null>(null);
  const [roleNext, setRoleNext] = useState<ShopRole | null>(null);
  const inFlight = useRef(false);

  const isModerator = role === 'moderator';
  const canManageOrders = isAdmin;
  const canBan = isAdmin;

  const tabs: Array<{ value: Tab; label: string; icon: string }> = isOwner
    ? [
        { value: 'products', label: 'Товары', icon: 'inventory_2' },
        { value: 'orders', label: 'Заказы', icon: 'receipt_long' },
        { value: 'stats', label: 'Статистика', icon: 'monitoring' },
        { value: 'users', label: 'Пользователи', icon: 'groups' },
      ]
    : [
        { value: 'orders', label: 'Заказы', icon: 'receipt_long' },
        { value: 'stats', label: 'Статистика', icon: 'monitoring' },
        { value: 'users', label: 'Пользователи', icon: 'groups' },
      ];

  const loadAll = useCallback(
    async (silent: boolean) => {
      if (inFlight.current) return;
      inFlight.current = true;
      if (!silent) setRefreshing(true);
      try {
        const [p, o, s, top, rev, users, activeBans] = await Promise.all([
          fetchProducts(true),
          fetchOrders(),
          fetchStats(),
          fetchTopProducts(8).catch(() => []),
          fetchRevenueByStatus().catch(() => []),
          fetchShopUsers().catch(() => []),
          fetchActiveBans().catch(() => []),
        ]);
        setProducts(p);
        setOrders(o);
        setStats(s);
        setTopProducts(Array.isArray(top) ? top : []);
        setRevenueByStatus(Array.isArray(rev) ? rev : []);
        setShopUsers(Array.isArray(users) ? users : []);
        setBans(Array.isArray(activeBans) ? activeBans : []);
        setError(null);
        setLastSyncedAt(Date.now());
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Не удалось загрузить панель');
        if (!silent) showSnackbar('Не удалось обновить панель', 'error');
      } finally {
        inFlight.current = false;
        setRefreshing(false);
        setLoading(false);
      }
    },
    [showSnackbar],
  );

  useEffect(() => {
    void loadAll(false);
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void loadAll(true);
      }
    }, 90000);
    return () => window.clearInterval(timer);
  }, [loadAll]);

  /* ---------- Товары (только владелец) ---------- */

  const openCreate = () => {
    setForm({ ...EMPTY_FORM });
    setFormOpen(true);
  };

  const openEdit = (p: Product) => {
    setForm({
      id: p.id,
      name: p.name,
      description: p.description,
      category: p.category,
      price: String(p.price),
      oldPrice: p.oldPrice != null ? String(p.oldPrice) : '',
      stock: String(p.stock),
      badge: p.badge,
      imageUrl: p.imageUrl,
      imageStatus: p.imageUrl ? 'ready' : 'idle',
      imageError: '',
    });
    setFormOpen(true);
  };

  const handleImagePick = async () => {
    setForm((f) => ({ ...f, imageStatus: 'choosing', imageError: '' }));
    try {
      const res = await window.lingguang.chooseImage({ count: 1, sourceType: ['album', 'camera'], sizeType: ['compressed'] });
      const path = res.tempFiles[0]?.path;
      if (!path) {
        setForm((f) => ({ ...f, imageStatus: 'idle' }));
        return;
      }
      setForm((f) => ({ ...f, imageStatus: 'uploading' }));
      const up = await window.lingguang.uploadImage({ filePath: path, compress: 'auto' });
      if (!up.url) throw new Error('Не получен URL картинки');
      setForm((f) => ({ ...f, imageUrl: up.url, imageStatus: 'ready' }));
    } catch (err) {
      setForm((f) => ({
        ...f,
        imageStatus: 'error',
        imageError: err instanceof Error ? err.message : 'Не удалось загрузить картинку',
      }));
    }
  };

  const handleSave = async () => {
    if (saving) return;
    const name = form.name.trim();
    const price = Number(form.price);
    const stock = Math.max(0, Math.round(Number(form.stock) || 0));
    if (!name) {
      showSnackbar('Укажите название товара', 'error');
      return;
    }
    if (!form.price || Number.isNaN(price) || price <= 0) {
      showSnackbar('Укажите корректную цену', 'error');
      return;
    }
    setSaving(true);
    try {
      await saveProduct({
        id: form.id,
        name,
        description: form.description.trim(),
        category: form.category,
        price: Math.round(price),
        oldPrice: form.oldPrice ? Math.round(Number(form.oldPrice) || 0) || null : null,
        stock,
        badge: form.badge.trim(),
        imageUrl: form.imageUrl.trim(),
      });
      setFormOpen(false);
      showSnackbar(form.id ? 'Товар обновлён' : 'Товар добавлен', 'success');
      await loadAll(true);
    } catch (err) {
      showSnackbar(err instanceof Error ? err.message : 'Ошибка сохранения', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (p: Product) => {
    if (busyStatus) return;
    setBusyStatus(p.id);
    const next = p.status === 'active' ? 'archived' : 'active';
    try {
      await setProductStatus(p.id, next);
      setProducts((prev) => prev.map((x) => (x.id === p.id ? { ...x, status: next } : x)));
      showSnackbar(next === 'active' ? 'Товар опубликован' : 'Товар скрыт с витрины', 'success');
    } catch (err) {
      showSnackbar(err instanceof Error ? err.message : 'Ошибка', 'error');
    } finally {
      setBusyStatus(null);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteProduct(deleteTarget.id);
      setProducts((prev) => prev.filter((x) => x.id !== deleteTarget.id));
      setDeleteTarget(null);
      showSnackbar('Товар удалён', 'success');
    } catch (err) {
      showSnackbar(err instanceof Error ? err.message : 'Ошибка удаления', 'error');
    }
  };

  /* ---------- Заказы ---------- */

  const handleOrderStatus = async (o: Order, status: string) => {
    if (busyStatus || !canManageOrders) return;
    setBusyStatus(o.id);
    try {
      if (status === 'done') {
        await markOrderDone(o);
        setOrders((prev) => prev.map((x) => (x.id === o.id ? { ...x, status, updatedAt: Date.now() } : x)));
        confetti.fire();
        playSound('complete');
        showSnackbar(\`Заказ #\${o.id}: выполнен 🎉\`, 'success');
      } else {
        await updateOrderStatus(o.id, status);
        setOrders((prev) => prev.map((x) => (x.id === o.id ? { ...x, status, updatedAt: Date.now() } : x)));
        playSound('toggle');
        showSnackbar(\`Заказ #\${o.id}: \${statusLabel(status)}\`, 'success');
      }
      await loadAll(true);
    } catch (err) {
      playSound('error');
      showSnackbar(err instanceof Error ? err.message : 'Ошибка', 'error');
    } finally {
      setBusyStatus(null);
    }
  };

  /* ---------- Пользователи и баны ---------- */

  const banState = (u: ShopUser): UserBan | null => bans.find((b) => b.login === u.login) ?? null;

  const handleBan = async () => {
    if (!banTarget || !user) return;
    try {
      await addBan(banTarget.login, banReason.trim() || 'Нарушение правил магазина', user.login);
      setBanTarget(null);
      setBanReason('');
      playSound('complete');
      showSnackbar(\`\${banTarget.nickname} заблокирован\`, 'success');
      await loadAll(true);
    } catch (err) {
      playSound('error');
      showSnackbar(err instanceof Error ? err.message : 'Не удалось заблокировать', 'error');
    }
  };

  const handleUnban = async (u: ShopUser) => {
    const b = banState(u);
    if (!b) return;
    try {
      await removeBan(b.id);
      playSound('toggle');
      showSnackbar(\`Блокировка снята с \${u.nickname}\`, 'success');
      await loadAll(true);
    } catch (err) {
      showSnackbar(err instanceof Error ? err.message : 'Не удалось снять блокировку', 'error');
    }
  };

  const handleRoleChange = async (u: ShopUser, nextRole: ShopRole) => {
    if (roleBusy || !isOwner) return;
    setRoleBusy(u.id);
    try {
      await setUserRole(u.id, nextRole);
      playSound('toggle');
      showSnackbar(\`Роль \${u.nickname}: \${ROLE_META[nextRole].label}\`, 'success');
      // Если роль сменили самому себе — сразу обновляем контекст
      if (user && u.login === user.login) {
        const fresh = await findShopUserByLogin(u.login).catch(() => null);
        if (fresh) setUser(fresh);
      }
      setRoleTarget(null);
      await loadAll(true);
    } catch (err) {
      playSound('error');
      showSnackbar(err instanceof Error ? err.message : 'Не удалось изменить роль', 'error');
    } finally {
      setRoleBusy(null);
    }
  };

  const canBanUser = (u: ShopUser): boolean => {
    if (!canBan || !user) return false;
    if (u.role === 'owner') return false;
    if (u.login === user.login) return false;
    return true;
  };

  const activeTab = tabs.some((t) => t.value === tab) ? tab : tabs[0].value;

  if (!isStaff) {
    return (
      <div className="m3-page">
        <PageHeader title="Панель управления" subtitle="Только для сотрудников магазина" />
        <EmptyState icon="lock" title="Нет доступа" text="Войдите в аккаунт с ролью администратора или модератора, чтобы открыть панель." />
      </div>
    );
  }

  return (
    <div className="m3-page">
      {confetti.node}
      <PageHeader
        title="Панель управления"
        subtitle={isModerator ? 'Модератор: наблюдение за заказами и пользователями' : isOwner ? 'Полное управление магазином' : 'Администратор: заказы, баны, статистика'}
        right={
          <button type="button" className="m3-icon-btn" onClick={() => void loadAll(false)} disabled={refreshing} data-testid="admin-refresh">
            <span className={\`material-icons \${refreshing ? 'm3-spin' : ''}\`}>refresh</span>
          </button>
        }
      />

      <div className="m3-admin-tabs">
        <Segmented<Tab>
          options={tabs}
          value={activeTab}
          onChange={setTab}
          testIdPrefix="admin-tab"
        />
      </div>

      <div className="m3-list-meta">
        <span>{lastSyncedAt ? \`синхронизировано \${timeAgo(lastSyncedAt)}\` : 'загрузка…'}</span>
      </div>

      {loading ? (
        <div className="m3-admin-loading">
          <span className="material-icons m3-spin">progress_activity</span> Загружаем панель…
        </div>
      ) : error ? (
        <EmptyState
          icon="cloud_off"
          title="Не удалось загрузить панель"
          text={error}
          action={
            <Button variant="tonal" icon="refresh" onClick={() => void loadAll(false)}>
              Попробовать снова
            </Button>
          }
          testId="admin-error"
        />
      ) : (
        <>
          {activeTab === 'products' && isOwner ? (
            <div className="m3-list">
              <AnimatePresence initial={false}>
                {products.map((p) => (
                  <motion.div
                    key={p.id}
                    className="m3-admin-product"
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    data-testid={\`admin-product-\${p.id}\`}
                  >                    <div className="m3-admin-product-thumb">
                      {p.imageUrl ? (
                        <img src={p.imageUrl} alt={p.name} loading="lazy" />
                      ) : (
                        <span className="material-icons">{categoryIcon(p.category)}</span>
                      )}
                    </div>
                    <div className="m3-admin-product-main">
                      <div className="m3-admin-product-name">
                        {p.name}
                        {p.status !== 'active' ? <span className="m3-tag m3-tag-hidden">скрыт</span> : null}
                      </div>
                      <div className="m3-admin-product-sub">
                        {categoryLabel(p.category)} · {fmtPrice(p.price)} · в наличии {fmtNum(p.stock)}
                      </div>
                      <div className="m3-admin-product-actions">
                        <button type="button" className="m3-text-btn" onClick={() => openEdit(p)} data-testid={\`admin-edit-\${p.id}\`}>
                          <span className="material-icons">edit</span> Изменить
                        </button>
                        <button
                          type="button"
                          className="m3-text-btn"
                          onClick={() => void handleToggleStatus(p)}
                          disabled={busyStatus === p.id}
                          data-testid={\`admin-toggle-\${p.id}\`}
                        >
                          <span className="material-icons">{p.status === 'active' ? 'visibility_off' : 'visibility'}</span>
                          {p.status === 'active' ? 'Скрыть' : 'Показать'}
                        </button>
                        <button type="button" className="m3-text-btn m3-text-btn-danger" onClick={() => setDeleteTarget(p)} data-testid={\`admin-delete-\${p.id}\`}>
                          <span className="material-icons">delete</span> Удалить
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {products.length === 0 ? (
                <EmptyState icon="inventory_2" title="Товаров нет" text="Добавьте первый товар в магазин" />
              ) : null}
            </div>
          ) : null}

          {activeTab === 'orders' ? (
            <div className="m3-list">
              <AnimatePresence initial={false}>
                {orders.map((o) => (
                  <motion.article
                    key={o.id}
                    className="m3-order-card"
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    data-testid={\`admin-order-\${o.id}\`}
                  >
                    <div className="m3-order-head">
                      <div className="m3-order-id">
                        <span className="material-icons m3-order-id-icon">receipt</span>#{o.id}
                      </div>
                      <StatusChip status={o.status} />
                    </div>
                    <div className="m3-order-meta">
                      <span>{fmtDate(o.createdAt)}</span>
                      {o.displayName ? <span>· {o.displayName}</span> : null}
                      {o.contact ? <span>· {o.contact}</span> : null}
                    </div>
                    <div className="m3-order-items">
                      {o.items.map((it, idx) => (
                        <div key={\`\${o.id}-\${idx}\`} className="m3-order-item">
                          <span className="m3-order-item-name">{it.name}</span>
                          <span className="m3-order-item-qty">×{it.quantity}</span>
                          <span className="m3-order-item-price">{fmtPrice(it.price * it.quantity)}</span>
                        </div>
                      ))}
                    </div>
                    {o.customerNote ? <div className="m3-order-note">💬 {o.customerNote}</div> : null}
                    <div className="m3-order-foot">
                      <div className="m3-order-total">
                        <span>Сумма</span>
                        <strong>{fmtPrice(o.total)}</strong>
                      </div>
                      {canManageOrders ? (
                        <div className="m3-order-actions">
                          {o.status === 'pending' ? (
                            <>
                              <Button variant="tonal" size="sm" icon="payments" onClick={() => void handleOrderStatus(o, 'paid')} disabled={busyStatus === o.id} testId={\`admin-order-\${o.id}-paid\`}>
                                Оплачен
                              </Button>
                              <Button variant="text" size="sm" icon="close" onClick={() => void handleOrderStatus(o, 'cancelled')} disabled={busyStatus === o.id} testId={\`admin-order-\${o.id}-cancel\`}>
                                Отменить
                              </Button>
                            </>
                          ) : o.status === 'paid' ? (
                            <>
                              <Button variant="tonal" size="sm" icon="check_circle" onClick={() => void handleOrderStatus(o, 'done')} disabled={busyStatus === o.id} testId={\`admin-order-\${o.id}-done\`}>
                                Выполнен
                              </Button>
                              <Button variant="text" size="sm" icon="close" onClick={() => void handleOrderStatus(o, 'cancelled')} disabled={busyStatus === o.id} testId={\`admin-order-\${o.id}-cancel2\`}>
                                Отменить
                              </Button>
                            </>
                          ) : (
                            <span className="m3-order-final">Заказ закрыт</span>
                          )}
                        </div>
                      ) : null}
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
              {orders.length === 0 ? <EmptyState icon="receipt_long" title="Заказов пока нет" /> : null}
            </div>
          ) : null}

          {activeTab === 'stats' ? (
            <div className="m3-stats-wrap">
              <div className="m3-stats-grid">
                <motion.div className="m3-stat-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }} data-testid="stat-products">
                  <span className="material-icons m3-stat-card-icon">inventory_2</span>
                  <div className="m3-stat-card-value">
                    {stats ? <CountUp value={stats.products} /> : '—'}
                  </div>
                  <div className="m3-stat-card-label">Товаров в базе</div>
                </motion.div>
                <motion.div className="m3-stat-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 }} data-testid="stat-orders">
                  <span className="material-icons m3-stat-card-icon">receipt_long</span>
                  <div className="m3-stat-card-value">
                    {stats ? <CountUp value={stats.orders} /> : '—'}
                  </div>
                  <div className="m3-stat-card-label">Всего заказов</div>
                </motion.div>
                <motion.div className="m3-stat-card m3-stat-card-accent" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} data-testid="stat-revenue">
                  <span className="material-icons m3-stat-card-icon">savings</span>
                  <div className="m3-stat-card-value">
                    {stats ? <CountUp value={stats.revenue} prefix="" suffix=" ₽" /> : '—'}
                  </div>
                  <div className="m3-stat-card-label">Выручка (выполнено)</div>
                </motion.div>
                <motion.div className="m3-stat-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }} data-testid="stat-avg">
                  <span className="material-icons m3-stat-card-icon">trending_up</span>
                  <div className="m3-stat-card-value">
                    {stats && stats.orders > 0 ? <CountUp value={Math.round(stats.revenue / stats.orders)} suffix=" ₽" /> : '—'}
                  </div>
                  <div className="m3-stat-card-label">Средний чек</div>
                </motion.div>
              </div>

              <div className="m3-stat-panel">
                <div className="m3-dev-section-title">
                  <span className="material-icons">local_fire_department</span> Топ товаров по продажам
                </div>
                <div className="m3-top-list">
                  {topProducts.length === 0 ? (
                    <div className="m3-top-empty">Продаж пока нет — отметьте первый заказ как «Выполнен»</div>
                  ) : (
                    topProducts.map((p, i) => {
                      const max = topProducts[0]?.salesCount || 1;
                      const width = Math.max(8, Math.round((p.salesCount / max) * 100));
                      return (
                        <motion.div
                          key={p.id}
                          className="m3-top-row"
                          initial={{ opacity: 0, x: -14 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                        >
                          <span className="m3-top-rank">{i + 1}</span>
                          <div className="m3-top-main">
                            <div className="m3-top-name">{p.name}</div>
                            <div className="m3-top-bar">
                              <motion.div
                                className="m3-top-bar-fill"
                                initial={{ width: 0 }}
                                animate={{ width: \`\${width}%\` }}
                                transition={{ duration: 0.7, delay: 0.1 + i * 0.06, ease: 'easeOut' }}
                              />
                            </div>
                          </div>
                          <span className="m3-top-sales">{fmtNum(p.salesCount)} шт</span>
                        </motion.div>
                      );
                    })
                  )}
                </div>
              </div>

              <div className="m3-stat-panel">
                <div className="m3-dev-section-title">
                  <span className="material-icons">donut_small</span> Выручка по статусам
                </div>
                <div className="m3-status-stats">
                  {revenueByStatus.length === 0 ? (
                    <div className="m3-top-empty">Данных пока нет</div>
                  ) : (
                    revenueByStatus.map((r) => {
                      const meta = ORDER_STATUS_META[r.status as keyof typeof ORDER_STATUS_META] ?? { label: r.status, icon: 'help', tone: 'gray' };
                      const maxRev = Math.max(1, ...revenueByStatus.map((x) => x.revenue));
                      return (
                        <motion.div
                          key={r.status}
                          className="m3-status-stat"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.08 }}
                        >
                          <div className="m3-status-stat-head">
                            <span className={\`m3-status m3-status-\${meta.tone}\`}>
                              <span className="material-icons m3-status-icon">{meta.icon}</span>
                              {meta.label}
                            </span>
                            <span className="m3-status-stat-rev">{fmtPrice(r.revenue)}</span>
                          </div>
                          <div className="m3-status-stat-bar">
                            <motion.div
                              className={\`m3-status-stat-fill m3-status-stat-fill-\${meta.tone}\`}
                              initial={{ width: 0 }}
                              animate={{ width: \`\${Math.max(4, Math.round((r.revenue / maxRev) * 100))}%\` }}
                              transition={{ duration: 0.7, ease: 'easeOut' }}
                            />
                          </div>
                          <div className="m3-status-stat-count">{fmtNum(r.count)} заказов</div>
                        </motion.div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          ) : null}

          {activeTab === 'users' ? (
            <div className="m3-list">
              {isOwner ? (
                <div className="m3-users-hint">
                  <span className="material-icons">admin_panel_settings</span>
                  Вы владелец: нажмите на роль пользователя, чтобы назначить другую
                </div>
              ) : null}
              <AnimatePresence initial={false}>
                {shopUsers.map((u) => {
                  const banned = banState(u);                  const meta = ROLE_META[u.role] ?? ROLE_META.user;
                  const isSelf = u.login === user?.login;
                  return (
                    <motion.div
                      key={u.id}
                      className="m3-user-card"
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      data-testid={\`user-\${u.login}\`}
                    >
                      <div className="m3-user-avatar">{u.nickname.trim().charAt(0).toUpperCase() || '?'}</div>
                      <div className="m3-user-main">
                        <div className="m3-user-name">
                          {u.nickname}
                          {isSelf ? <span className="m3-tag m3-tag-you">это вы</span> : null}
                          {banned ? <span className="m3-tag m3-tag-banned">заблокирован</span> : null}
                        </div>
                        <div className="m3-user-sub">
                          <span className={\`m3-role-badge m3-role-badge-\${meta.tone} m3-role-badge-sm\`}>
                            <span className="material-icons m3-role-badge-icon">{meta.icon}</span>
                            {meta.label}
                          </span>
                          <span className="m3-user-login">@{u.login}</span>
                          {u.contact ? <span className="m3-user-contact">· {u.contact}</span> : null}
                        </div>
                        {banned ? (
                          <div className="m3-user-ban-reason">
                            <span className="material-icons">gavel</span> {banned.reason || 'Нарушение правил магазина'}
                          </div>
                        ) : null}
                      </div>
                      <div className="m3-user-actions">
                        {isOwner && u.role !== 'owner' ? (
                          <button
                            type="button"
                            className="m3-role-pick"
                            onClick={() => {
                              setRoleTarget(u);
                              setRoleNext(u.role);
                            }}
                            data-testid={\`user-role-\${u.login}\`}
                            aria-label="Изменить роль"
                          >
                            <span className={\`m3-role-badge m3-role-badge-\${meta.tone}\`}>
                              <span className="material-icons m3-role-badge-icon">{meta.icon}</span>
                              {meta.label}
                            </span>
                            <span className="material-icons m3-role-pick-icon">edit</span>
                          </button>
                        ) : null}
                        {canBanUser(u) ? (
                          banned ? (
                            <button type="button" className="m3-text-btn" onClick={() => void handleUnban(u)} data-testid={\`user-unban-\${u.login}\`}>
                              <span className="material-icons">lock_open</span> Разбанить
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="m3-text-btn m3-text-btn-danger"
                              onClick={() => {
                                setBanTarget(u);
                                setBanReason('');
                              }}
                              data-testid={\`user-ban-\${u.login}\`}
                            >
                              <span className="material-icons">block</span> Забанить
                            </button>
                          )
                        ) : null}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              {shopUsers.length === 0 ? (
                <EmptyState icon="groups" title="Пользователей пока нет" text="Покупатели появятся после регистрации" />
              ) : null}
            </div>
          ) : null}
        </>
      )}

      {activeTab === 'products' && isOwner && !loading && !error ? (
        <button type="button" className="m3-fab" onClick={openCreate} data-testid="admin-add-product">
          <span className="material-icons">add</span>
        </button>
      ) : null}

      <div className="m3-bottom-spacer" />

      {/* Product form */}
      <Modal open={formOpen} onClose={() => setFormOpen(false)} title={form.id ? 'Изменить товар' : 'Новый товар'} testId="product-form-sheet">
        <div className="m3-checkout">
          <Field label="Название" value={form.name} onChange={(v) => setForm((f) => ({ ...f, name: v }))} placeholder="Например: 10 000 000 виртов" testId="form-name" />
          <div className="m3-form-row">
            <Field label="Цена, ₽" value={form.price} onChange={(v) => setForm((f) => ({ ...f, price: v }))} placeholder="449" type="number" testId="form-price" />
            <Field label="Старая цена" value={form.oldPrice} onChange={(v) => setForm((f) => ({ ...f, oldPrice: v }))} placeholder="необязательно" type="number" testId="form-oldprice" />
          </div>
          <div className="m3-form-row">
            <Field label="Остаток, шт" value={form.stock} onChange={(v) => setForm((f) => ({ ...f, stock: v }))} placeholder="10" type="number" testId="form-stock" />
            <Field label="Бейдж" value={form.badge} onChange={(v) => setForm((f) => ({ ...f, badge: v }))} placeholder="Хит / VIP" testId="form-badge" />
          </div>
          <div className="m3-form-label">Категория</div>
          <Segmented<'virts' | 'accounts'>
            options={[
              { value: 'virts', label: 'Вирты', icon: 'payments' },
              { value: 'accounts', label: 'Аккаунты', icon: 'person_pin' },
            ]}
            value={(form.category as 'virts' | 'accounts') || 'virts'}
            onChange={(v) => setForm((f) => ({ ...f, category: v }))}
            testIdPrefix="form-category"
          />
          <div className="m3-form-label">Картинка</div>
          <div className="m3-form-image">
            {form.imageUrl ? (
              <div className="m3-form-image-preview">
                <img src={form.imageUrl} alt="Превью" />
                <button type="button" className="m3-form-image-clear" onClick={() => setForm((f) => ({ ...f, imageUrl: '', imageStatus: 'idle' }))}>
                  <span className="material-icons">close</span>
                </button>
              </div>
            ) : null}
            <Button variant="tonal" icon="photo_library" onClick={() => void handleImagePick()} disabled={form.imageStatus === 'choosing' || form.imageStatus === 'uploading'} testId="form-image-pick">
              {form.imageStatus === 'uploading' ? 'Загружаем…' : form.imageStatus === 'choosing' ? 'Выбираем…' : 'Выбрать фото'}
            </Button>
            {form.imageError ? <div className="m3-form-error">{form.imageError}</div> : null}
            <Field
              label="или ссылка на картинку"
              value={form.imageUrl}
              onChange={(v) => setForm((f) => ({ ...f, imageUrl: v, imageStatus: v ? 'ready' : 'idle' }))}
              placeholder="https://…"
              testId="form-image-url"
            />
          </div>
          <Field label="Описание" value={form.description} onChange={(v) => setForm((f) => ({ ...f, description: v }))} placeholder="Детали товара, условия доставки" textarea testId="form-description" />
          <Button variant="filled" size="lg" onClick={() => void handleSave()} disabled={saving} testId="form-save">
            {saving ? 'Сохраняем…' : form.id ? 'Сохранить изменения' : 'Добавить товар'}
          </Button>
        </div>
      </Modal>

      {/* Ban modal */}
      <Modal open={!!banTarget} onClose={() => setBanTarget(null)} title="Заблокировать пользователя" testId="ban-sheet">
        <div className="m3-checkout">
          <p className="m3-ban-hint">
            {banTarget ? (
              <>
                Пользователь <strong>{banTarget.nickname}</strong> (@{banTarget.login}) не сможет войти в аккаунт, пока блокировка активна.
              </>
            ) : null}
          </p>
          <Field
            label="Причина блокировки"
            value={banReason}
            onChange={setBanReason}
            placeholder="Нарушение правил магазина"
            testId="ban-reason"
            hint="Будет показана при попытке входа"
          />
          <div className="m3-dialog-actions">
            <Button variant="text" onClick={() => setBanTarget(null)}>
              Отмена
            </Button>
            <Button variant="filled" icon="block" onClick={() => void handleBan()} disabled={!banTarget} testId="ban-confirm">
              Заблокировать
            </Button>
          </div>
        </div>
      </Modal>

      {/* Role picker modal */}
      <Modal open={!!roleTarget} onClose={() => setRoleTarget(null)} title="Роль пользователя" testId="role-sheet">
        <div className="m3-checkout">
          {roleTarget ? (
            <p className="m3-ban-hint">
              Выберите новую роль для <strong>{roleTarget.nickname}</strong> (@{roleTarget.login}).
            </p>
          ) : null}
          <div className="m3-role-list">
            {ROLE_PICKER.map((opt) => {
              const selected = roleNext === opt.value;
              return (
                <button
                  type="button"
                  key={opt.value}
                  className={\`m3-role-option \${selected ? 'm3-role-option-selected' : ''}\`}
                  onClick={() => setRoleNext(opt.value)}
                  data-testid={\`role-option-\${opt.value}\`}
                >
                  <span className={\`m3-role-badge m3-role-badge-\${opt.tone}\`}>
                    <span className="material-icons m3-role-badge-icon">{opt.icon}</span>
                  </span>
                  <span className="m3-role-option-main">
                    <span className="m3-role-option-title">{opt.title}</span>
                    <span className="m3-role-option-desc">{opt.desc}</span>
                  </span>
                  {selected ? <span className="material-icons m3-role-option-check">check_circle</span> : null}
                </button>
              );
            })}
          </div>
          <div className="m3-dialog-actions">
            <Button variant="text" onClick={() => setRoleTarget(null)}>
              Отмена
            </Button>
            <Button
              variant="filled"
              icon="manage_accounts"
              onClick={() => roleTarget && roleNext ? void handleRoleChange(roleTarget, roleNext) : undefined}
              disabled={!roleTarget || !roleNext || roleNext === roleTarget.role || roleBusy === roleTarget.id}
              testId="role-confirm"
            >
              {roleBusy === roleTarget?.id ? 'Сохраняем…' : 'Назначить роль'}
            </Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Удалить товар?"
        message={deleteTarget ? \`«\${deleteTarget.name}» будет удалён навсегда.\` : ''}
        confirmText="Удалить"
        danger
        onConfirm={() => void handleDelete()}
        onClose={() => setDeleteTarget(null)}
        testId="delete-confirm"
      />
    </div>
  );
}`},{path:"src/pages/DevPage.tsx",content:`import { useEffect, useState } from 'react';
import { fetchAllDataForExport, fetchStats } from '../lib/data';
import type { ShopStats } from '../lib/data';
import { fmtNum, fmtPrice } from '../lib/format';
import { clearLocalCache, getPromoCodes, getShopSettings, isSoundEnabled, savePromoCodes, saveShopSettings, setSoundEnabled } from '../lib/settings';
import type { PromoCode, ShopSettings } from '../lib/settings';
import { SOURCE_BUNDLE } from '../lib/sourceBundle';
import { useApp } from '../context/AppContext';
import { playSound } from '../lib/sounds';
import { Button, EmptyState, Field, Modal, PageHeader } from '../components/ui';

export function DevPage() {
  const { showSnackbar, profile, isOwner, logout, setPage } = useApp();
  const [stats, setStats] = useState<ShopStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportText, setExportText] = useState('');
  const [exportBusy, setExportBusy] = useState(false);
  const [srcBusy, setSrcBusy] = useState(false);
  const [settings, setSettings] = useState<ShopSettings>(() => getShopSettings());
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>(() => getPromoCodes());
  const [newCode, setNewCode] = useState('');
  const [newPercent, setNewPercent] = useState('10');
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
  const [startedAt] = useState(() => new Date().toLocaleTimeString('ru-RU'));

  useEffect(() => {
    void (async () => {
      setStatsLoading(true);
      try {
        const s = await fetchStats();
        setStats(s);
      } catch {
        // keep null
      } finally {
        setStatsLoading(false);
      }
    })();
  }, []);

  const handleSaveDataFile = async () => {
    if (exportBusy) return;
    setExportBusy(true);
    try {
      const data = await fetchAllDataForExport();
      const text = JSON.stringify(data, null, 2);
      try {
        await window.lingguang.saveFile({ data: text, fileName: 'black-shop-data.json' });
        playSound('complete');
        showSnackbar('Данные сохранены файлом', 'success');
      } catch {
        setExportText(text);
        setExportOpen(true);
      }
    } catch (err) {
      showSnackbar(err instanceof Error ? err.message : 'Не удалось собрать данные', 'error');
    } finally {
      setExportBusy(false);
    }
  };

  const handleSaveSourceFile = async () => {
    if (srcBusy) return;
    setSrcBusy(true);
    try {
      const data = await fetchAllDataForExport().catch(() => null);
      const bundle = {
        project: SOURCE_BUNDLE.project,
        description: SOURCE_BUNDLE.description,
        generatedAt: SOURCE_BUNDLE.generatedAt,
        shopData: data,
        files: SOURCE_BUNDLE.files,
      };
      const text = JSON.stringify(bundle, null, 2);
      try {
        await window.lingguang.saveFile({ data: text, fileName: 'black-shop-source.json' });
        playSound('complete');
        showSnackbar('Исходный код сохранён файлом', 'success');
      } catch {
        setExportText(text);
        setExportOpen(true);
      }
    } catch (err) {
      showSnackbar(err instanceof Error ? err.message : 'Не удалось собрать исходники', 'error');
    } finally {
      setSrcBusy(false);
    }
  };

  const handleCopyExport = async () => {
    try {
      await navigator.clipboard.writeText(exportText);
      showSnackbar('Данные скопированы', 'success');
    } catch {
      showSnackbar('Не удалось скопировать — выделите текст вручную', 'error');
    }
  };

  const handleSaveSettings = () => {
    saveShopSettings({
      shopName: settings.shopName.trim() || 'BLACK SHOP',
      contact: settings.contact.trim(),
      promoText: settings.promoText.trim(),
      announcement: settings.announcement.trim(),
    });
    setSettingsSaved(true);
    window.setTimeout(() => setSettingsSaved(false), 2200);
    playSound('toggle');
    showSnackbar('Настройки магазина сохранены', 'success');
  };

  const handleAddPromo = () => {
    const code = newCode.trim().toUpperCase();
    const percent = Math.round(Number(newPercent) || 0);
    if (!code) {
      showSnackbar('Введите код промокода', 'error');
      return;
    }
    if (percent < 1 || percent > 90) {
      showSnackbar('Скидка должна быть от 1 до 90%', 'error');
      return;
    }
    if (promoCodes.some((p) => p.code === code)) {
      showSnackbar('Такой промокод уже есть', 'error');
      return;
    }
    const next = [...promoCodes, { code, percent, active: true }];
    setPromoCodes(next);
    savePromoCodes(next);
    setNewCode('');
    setNewPercent('10');
    playSound('add');
    showSnackbar(\`Промокод \${code} добавлен\`, 'success');
  };

  const handleTogglePromo = (code: string) => {
    const next = promoCodes.map((p) => (p.code === code ? { ...p, active: !p.active } : p));
    setPromoCodes(next);
    savePromoCodes(next);
    playSound('toggle');
  };

  const handleDeletePromo = (code: string) => {
    const next = promoCodes.filter((p) => p.code !== code);
    setPromoCodes(next);
    savePromoCodes(next);
    showSnackbar(\`Промокод \${code} удалён\`);
  };

  const handleClearCache = () => {
    clearLocalCache();
    showSnackbar('Локальный кэш очищен');
  };

  const env = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const envShort = env.length > 90 ? \`\${env.slice(0, 90)}…\` : env;

  if (!isOwner) {
    return (
      <div className="m3-page">
        <PageHeader title="Меню разработчика" subtitle="Только для владельца магазина" />
        <EmptyState
          icon="lock"
          title="Нет доступа"
          text="Меню разработчика открыто только владельцу магазина. Войдите в аккаунт владельца в профиле."
          action={
            <Button variant="tonal" icon="person" onClick={() => setPage('profile')}>
              Перейти в профиль
            </Button>
          }
          testId="dev-locked"
        />
        <div className="m3-bottom-spacer" />
        {profile ? (
          <Button variant="text" icon="logout" onClick={logout}>
            Выйти из аккаунта
          </Button>
        ) : null}
      </div>
    );
  }

  return (
    <div className="m3-page">
      <PageHeader title="Меню разработчика" subtitle="Диагностика, данные и настройки" />

      {/* System info */}
      <div className="m3-dev-section">
        <div className="m3-dev-section-title">
          <span className="material-icons">memory</span> Система
        </div>
        <div className="m3-dev-card">
          <div className="m3-dev-row">
            <span>Приложение</span>
            <strong>Black Shop v6.0.0</strong>
          </div>
          <div className="m3-dev-row">
            <span>Артефакт</span>
            <strong>{window.lingguang._getArtifactId?.() ?? '—'}</strong>
          </div>
          <div className="m3-dev-row">
            <span>Версия артефакта</span>
            <strong>{window.lingguang._getArtifactVersion?.() ?? '—'}</strong>
          </div>
          <div className="m3-dev-row">
            <span>Сессия запущена</span>
            <strong>{startedAt}</strong>
          </div>
          <div className="m3-dev-row">
            <span>Ваш бизнес-ID</span>
            <strong className="m3-dev-mono">{profile?.id ?? '—'}</strong>
          </div>
          <div className="m3-dev-row m3-dev-row-wrap">
            <span>Окружение</span>
            <strong className="m3-dev-mono">{envShort}</strong>
          </div>
        </div>
      </div>

      {/* DB stats */}
      <div className="m3-dev-section">
        <div className="m3-dev-section-title">
          <span className="material-icons">database</span> Статистика базы
        </div>
        <div className="m3-dev-card">
          <div className="m3-dev-stats">
            <div className="m3-dev-stat">
              <span className="m3-dev-stat-value">{statsLoading ? '…' : stats ? fmtNum(stats.products) : '—'}</span>
              <span className="m3-dev-stat-label">товаров</span>
            </div>
            <div className="m3-dev-stat">
              <span className="m3-dev-stat-value">{statsLoading ? '…' : stats ? fmtNum(stats.orders) : '—'}</span>
              <span className="m3-dev-stat-label">заказов</span>
            </div>
            <div className="m3-dev-stat">
              <span className="m3-dev-stat-value">{statsLoading ? '…' : stats ? fmtPrice(stats.revenue) : '—'}</span>
              <span className="m3-dev-stat-label">выручка</span>
            </div>
          </div>
          <Button
            variant="tonal"
            icon="refresh"
            onClick={() =>
              void (async () => {
                setStatsLoading(true);
                try {
                  setStats(await fetchStats());
                } catch (err) {
                  showSnackbar(err instanceof Error ? err.message : 'Ошибка статистики', 'error');
                } finally {
                  setStatsLoading(false);
                }
              })()
            }
            disabled={statsLoading}
            testId="dev-stats-refresh"
          >
            Обновить статистику
          </Button>
        </div>
      </div>

      {/* Shop settings */}
      <div className="m3-dev-section">
        <div className="m3-dev-section-title">
          <span className="material-icons">tune</span> Настройки магазина
        </div>
        <div className="m3-dev-card">
          <Field
            label="Название магазина"
            value={settings.shopName}
            onChange={(v) => setSettings((s) => ({ ...s, shopName: v }))}
            placeholder="BLACK SHOP"
            testId="dev-shop-name"
          />
          <Field
            label="Контакт поддержки"
            value={settings.contact}
            onChange={(v) => setSettings((s) => ({ ...s, contact: v }))}
            placeholder="@black_shop_support"
            testId="dev-shop-contact"
          />
          <Field
            label="Промо-текст на главной"
            value={settings.promoText}
            onChange={(v) => setSettings((s) => ({ ...s, promoText: v }))}
            placeholder="Вирты и аккаунты с быстрой доставкой"
            textarea
            testId="dev-shop-promo"
          />
          <Field
            label="Бегущая строка-объявление"
            value={settings.announcement}
            onChange={(v) => setSettings((s) => ({ ...s, announcement: v }))}
            placeholder="🔥 Акция: скидка 20% на вирты по промокоду"
            hint="Пусто — строка скрыта"
            testId="dev-shop-announce"
          />
          <Button variant="filled" icon="save" onClick={handleSaveSettings} testId="dev-shop-save">
            {settingsSaved ? 'Сохранено ✓' : 'Сохранить настройки'}
          </Button>
        </div>
      </div>

      {/* Promo codes */}
      <div className="m3-dev-section">
        <div className="m3-dev-section-title">
          <span className="material-icons">confirmation_number</span> Промокоды
        </div>
        <div className="m3-dev-card">
          <div className="m3-promo-form">
            <Field label="Код" value={newCode} onChange={setNewCode} placeholder="VIP20" testId="dev-promo-code" />
            <Field label="Скидка, %" value={newPercent} onChange={setNewPercent} placeholder="10" type="number" testId="dev-promo-percent" />
          </div>
          <Button variant="tonal" icon="add" onClick={handleAddPromo} testId="dev-promo-add">
            Добавить промокод
          </Button>
          {promoCodes.length > 0 ? (
            <div className="m3-promo-list">
              {promoCodes.map((p) => (
                <div key={p.code} className={\`m3-promo-item \${p.active ? '' : 'm3-promo-item-off'}\`} data-testid={\`promo-\${p.code}\`}>
                  <div className="m3-promo-item-main">
                    <span className="m3-promo-item-code">{p.code}</span>
                    <span className="m3-promo-item-percent">−{p.percent}%</span>
                  </div>
                  <div className="m3-promo-item-actions">
                    <button
                      type="button"
                      className={\`m3-switch \${p.active ? 'm3-switch-on' : ''}\`}
                      role="switch"
                      aria-checked={p.active}
                      onClick={() => handleTogglePromo(p.code)}
                      data-testid={\`promo-toggle-\${p.code}\`}
                    >
                      <span className="m3-switch-thumb" />
                    </button>
                    <button type="button" className="m3-icon-btn m3-icon-btn-sm" aria-label="Удалить" onClick={() => handleDeletePromo(p.code)} data-testid={\`promo-del-\${p.code}\`}>
                      <span className="material-icons">delete_outline</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="m3-promo-empty">Промокодов пока нет. Покупатели смогут вводить их при оформлении заказа.</div>
          )}
        </div>
      </div>

      {/* Tools */}
      <div className="m3-dev-section">
        <div className="m3-dev-section-title">
          <span className="material-icons">build</span> Инструменты
        </div>
        <div className="m3-dev-card m3-dev-tools">
          <Button variant="filled" icon="download" onClick={() => void handleSaveSourceFile()} disabled={srcBusy} testId="dev-download-source">
            {srcBusy ? 'Собираем исходники…' : 'Скачать исходный код'}
          </Button>
          <Button variant="tonal" icon="download" onClick={() => void handleSaveDataFile()} disabled={exportBusy} testId="dev-export">
            {exportBusy ? 'Собираем…' : 'Экспорт данных (JSON)'}
          </Button>
          <Button variant="tonal" icon="cleaning_services" onClick={handleClearCache} testId="dev-clear-cache">
            Очистить локальный кэш
          </Button>
          <div className="m3-dev-row">
            <span>Звуковые эффекты</span>
            <button
              type="button"
              className={\`m3-switch \${soundOn ? 'm3-switch-on' : ''}\`}
              role="switch"
              aria-checked={soundOn}
              onClick={() => {
                const next = !soundOn;
                setSoundOn(next);
                setSoundEnabled(next);
                playSound('toggle');
              }}
              data-testid="dev-sound-toggle"
            >
              <span className="m3-switch-thumb" />
            </button>
          </div>
        </div>
      </div>

      <div className="m3-bottom-spacer" />

      <Modal open={exportOpen} onClose={() => setExportOpen(false)} title="Экспорт (JSON)" testId="export-sheet">
        <div className="m3-checkout">
          <p className="m3-export-hint">Не удалось сохранить файл автоматически — скопируйте содержимое вручную.</p>
          <textarea className="m3-input m3-input-area m3-export-area" readOnly value={exportText} rows={10} data-testid="export-text" />
          <Button variant="filled" icon="content_copy" onClick={() => void handleCopyExport()} testId="export-copy">
            Скопировать
          </Button>
        </div>
      </Modal>
    </div>
  );
}`}]};function vn(){var R,B,z,L;const{showSnackbar:a,profile:p,isOwner:q,logout:$,setPage:H}=on(),[c,N]=r.useState(null),[u,g]=r.useState(!1),[K,v]=r.useState(!1),[C,P]=r.useState(""),[b,A]=r.useState(!1),[x,_]=r.useState(!1),[i,f]=r.useState(()=>sn()),[Y,E]=r.useState(!1),[l,y]=r.useState(()=>cn()),[I,T]=r.useState(""),[M,O]=r.useState("10"),[w,V]=r.useState(()=>ln()),[Q]=r.useState(()=>new Date().toLocaleTimeString("ru-RU"));r.useEffect(()=>{(async()=>{g(!0);try{const e=await U();N(e)}catch{}finally{g(!1)}})()},[]);const G=async()=>{if(!b){A(!0);try{const e=await D(),t=JSON.stringify(e,null,2);try{await window.lingguang.saveFile({data:t,fileName:"black-shop-data.json"}),m("complete"),a("Данные сохранены файлом","success")}catch{P(t),v(!0)}}catch(e){typeof globalThis.__instrumentedCatchMonitor=="function"&&globalThis.__instrumentedCatchMonitor(e),a(e instanceof Error?e.message:"Не удалось собрать данные","error")}finally{A(!1)}}},J=async()=>{if(!x){_(!0);try{const e=await D().catch(()=>null),t={project:h.project,description:h.description,generatedAt:h.generatedAt,shopData:e,files:h.files},o=JSON.stringify(t,null,2);try{await window.lingguang.saveFile({data:o,fileName:"black-shop-source.json"}),m("complete"),a("Исходный код сохранён файлом","success")}catch{P(o),v(!0)}}catch(e){typeof globalThis.__instrumentedCatchMonitor=="function"&&globalThis.__instrumentedCatchMonitor(e),a(e instanceof Error?e.message:"Не удалось собрать исходники","error")}finally{_(!1)}}},X=async()=>{try{await navigator.clipboard.writeText(C),a("Данные скопированы","success")}catch{a("Не удалось скопировать — выделите текст вручную","error")}},W=()=>{gn({shopName:i.shopName.trim()||"BLACK SHOP",contact:i.contact.trim(),promoText:i.promoText.trim(),announcement:i.announcement.trim()}),E(!0),window.setTimeout(()=>E(!1),2200),m("toggle"),a("Настройки магазина сохранены","success")},Z=()=>{const e=I.trim().toUpperCase(),t=Math.round(Number(M)||0);if(!e){a("Введите код промокода","error");return}if(t<1||t>90){a("Скидка должна быть от 1 до 90%","error");return}if(l.some(rn=>rn.code===e)){a("Такой промокод уже есть","error");return}const o=[...l,{code:e,percent:t,active:!0}];y(o),S(o),T(""),O("10"),m("add"),a(`Промокод ${e} добавлен`,"success")},nn=e=>{const t=l.map(o=>o.code===e?{...o,active:!o.active}:o);y(t),S(t),m("toggle")},en=e=>{const t=l.filter(o=>o.code!==e);y(t),S(t),a(`Промокод ${e} удалён`)},tn=()=>{fn(),a("Локальный кэш очищен")},k=typeof navigator<"u"?navigator.userAgent:"",an=k.length>90?`${k.slice(0,90)}…`:k;return q?n.jsxs("div",{className:"m3-page",children:[n.jsx(j,{title:"Меню разработчика",subtitle:"Диагностика, данные и настройки"}),n.jsxs("div",{className:"m3-dev-section",children:[n.jsxs("div",{className:"m3-dev-section-title",children:[n.jsx("span",{className:"material-icons",children:"memory"})," Система"]}),n.jsxs("div",{className:"m3-dev-card",children:[n.jsxs("div",{className:"m3-dev-row",children:[n.jsx("span",{children:"Приложение"}),n.jsx("strong",{children:"Black Shop v6.0.0"})]}),n.jsxs("div",{className:"m3-dev-row",children:[n.jsx("span",{children:"Артефакт"}),n.jsx("strong",{children:((B=(R=window.lingguang)._getArtifactId)==null?void 0:B.call(R))??"—"})]}),n.jsxs("div",{className:"m3-dev-row",children:[n.jsx("span",{children:"Версия артефакта"}),n.jsx("strong",{children:((L=(z=window.lingguang)._getArtifactVersion)==null?void 0:L.call(z))??"—"})]}),n.jsxs("div",{className:"m3-dev-row",children:[n.jsx("span",{children:"Сессия запущена"}),n.jsx("strong",{children:Q})]}),n.jsxs("div",{className:"m3-dev-row",children:[n.jsx("span",{children:"Ваш бизнес-ID"}),n.jsx("strong",{className:"m3-dev-mono",children:(p==null?void 0:p.id)??"—"})]}),n.jsxs("div",{className:"m3-dev-row m3-dev-row-wrap",children:[n.jsx("span",{children:"Окружение"}),n.jsx("strong",{className:"m3-dev-mono",children:an})]})]})]}),n.jsxs("div",{className:"m3-dev-section",children:[n.jsxs("div",{className:"m3-dev-section-title",children:[n.jsx("span",{className:"material-icons",children:"database"})," Статистика базы"]}),n.jsxs("div",{className:"m3-dev-card",children:[n.jsxs("div",{className:"m3-dev-stats",children:[n.jsxs("div",{className:"m3-dev-stat",children:[n.jsx("span",{className:"m3-dev-stat-value",children:u?"…":c?F(c.products):"—"}),n.jsx("span",{className:"m3-dev-stat-label",children:"товаров"})]}),n.jsxs("div",{className:"m3-dev-stat",children:[n.jsx("span",{className:"m3-dev-stat-value",children:u?"…":c?F(c.orders):"—"}),n.jsx("span",{className:"m3-dev-stat-label",children:"заказов"})]}),n.jsxs("div",{className:"m3-dev-stat",children:[n.jsx("span",{className:"m3-dev-stat-value",children:u?"…":c?mn(c.revenue):"—"}),n.jsx("span",{className:"m3-dev-stat-label",children:"выручка"})]})]}),n.jsx(s,{variant:"tonal",icon:"refresh",onClick:()=>void(async()=>{g(!0);try{N(await U())}catch(e){typeof globalThis.__instrumentedCatchMonitor=="function"&&globalThis.__instrumentedCatchMonitor(e),a(e instanceof Error?e.message:"Ошибка статистики","error")}finally{g(!1)}})(),disabled:u,testId:"dev-stats-refresh",children:"Обновить статистику"})]})]}),n.jsxs("div",{className:"m3-dev-section",children:[n.jsxs("div",{className:"m3-dev-section-title",children:[n.jsx("span",{className:"material-icons",children:"tune"})," Настройки магазина"]}),n.jsxs("div",{className:"m3-dev-card",children:[n.jsx(d,{label:"Название магазина",value:i.shopName,onChange:e=>f(t=>({...t,shopName:e})),placeholder:"BLACK SHOP",testId:"dev-shop-name"}),n.jsx(d,{label:"Контакт поддержки",value:i.contact,onChange:e=>f(t=>({...t,contact:e})),placeholder:"@black_shop_support",testId:"dev-shop-contact"}),n.jsx(d,{label:"Промо-текст на главной",value:i.promoText,onChange:e=>f(t=>({...t,promoText:e})),placeholder:"Вирты и аккаунты с быстрой доставкой",textarea:!0,testId:"dev-shop-promo"}),n.jsx(d,{label:"Бегущая строка-объявление",value:i.announcement,onChange:e=>f(t=>({...t,announcement:e})),placeholder:"🔥 Акция: скидка 20% на вирты по промокоду",hint:"Пусто — строка скрыта",testId:"dev-shop-announce"}),n.jsx(s,{variant:"filled",icon:"save",onClick:W,testId:"dev-shop-save",children:Y?"Сохранено ✓":"Сохранить настройки"})]})]}),n.jsxs("div",{className:"m3-dev-section",children:[n.jsxs("div",{className:"m3-dev-section-title",children:[n.jsx("span",{className:"material-icons",children:"confirmation_number"})," Промокоды"]}),n.jsxs("div",{className:"m3-dev-card",children:[n.jsxs("div",{className:"m3-promo-form",children:[n.jsx(d,{label:"Код",value:I,onChange:T,placeholder:"VIP20",testId:"dev-promo-code"}),n.jsx(d,{label:"Скидка, %",value:M,onChange:O,placeholder:"10",type:"number",testId:"dev-promo-percent"})]}),n.jsx(s,{variant:"tonal",icon:"add",onClick:Z,testId:"dev-promo-add",children:"Добавить промокод"}),l.length>0?n.jsx("div",{className:"m3-promo-list",children:l.map(e=>n.jsxs("div",{className:`m3-promo-item ${e.active?"":"m3-promo-item-off"}`,"data-testid":`promo-${e.code}`,children:[n.jsxs("div",{className:"m3-promo-item-main",children:[n.jsx("span",{className:"m3-promo-item-code",children:e.code}),n.jsxs("span",{className:"m3-promo-item-percent",children:["−",e.percent,"%"]})]}),n.jsxs("div",{className:"m3-promo-item-actions",children:[n.jsx("button",{type:"button",className:`m3-switch ${e.active?"m3-switch-on":""}`,role:"switch","aria-checked":e.active,onClick:()=>nn(e.code),"data-testid":`promo-toggle-${e.code}`,children:n.jsx("span",{className:"m3-switch-thumb"})}),n.jsx("button",{type:"button",className:"m3-icon-btn m3-icon-btn-sm","aria-label":"Удалить",onClick:()=>en(e.code),"data-testid":`promo-del-${e.code}`,children:n.jsx("span",{className:"material-icons",children:"delete_outline"})})]})]},e.code))}):n.jsx("div",{className:"m3-promo-empty",children:"Промокодов пока нет. Покупатели смогут вводить их при оформлении заказа."})]})]}),n.jsxs("div",{className:"m3-dev-section",children:[n.jsxs("div",{className:"m3-dev-section-title",children:[n.jsx("span",{className:"material-icons",children:"build"})," Инструменты"]}),n.jsxs("div",{className:"m3-dev-card m3-dev-tools",children:[n.jsx(s,{variant:"filled",icon:"download",onClick:()=>void J(),disabled:x,testId:"dev-download-source",children:x?"Собираем исходники…":"Скачать исходный код"}),n.jsx(s,{variant:"tonal",icon:"download",onClick:()=>void G(),disabled:b,testId:"dev-export",children:b?"Собираем…":"Экспорт данных (JSON)"}),n.jsx(s,{variant:"tonal",icon:"cleaning_services",onClick:tn,testId:"dev-clear-cache",children:"Очистить локальный кэш"}),n.jsxs("div",{className:"m3-dev-row",children:[n.jsx("span",{children:"Звуковые эффекты"}),n.jsx("button",{type:"button",className:`m3-switch ${w?"m3-switch-on":""}`,role:"switch","aria-checked":w,onClick:()=>{const e=!w;V(e),pn(e),m("toggle")},"data-testid":"dev-sound-toggle",children:n.jsx("span",{className:"m3-switch-thumb"})})]})]})]}),n.jsx("div",{className:"m3-bottom-spacer"}),n.jsx(un,{open:K,onClose:()=>v(!1),title:"Экспорт (JSON)",testId:"export-sheet",children:n.jsxs("div",{className:"m3-checkout",children:[n.jsx("p",{className:"m3-export-hint",children:"Не удалось сохранить файл автоматически — скопируйте содержимое вручную."}),n.jsx("textarea",{className:"m3-input m3-input-area m3-export-area",readOnly:!0,value:C,rows:10,"data-testid":"export-text"}),n.jsx(s,{variant:"filled",icon:"content_copy",onClick:()=>void X(),testId:"export-copy",children:"Скопировать"})]})})]}):n.jsxs("div",{className:"m3-page",children:[n.jsx(j,{title:"Меню разработчика",subtitle:"Только для владельца магазина"}),n.jsx(dn,{icon:"lock",title:"Нет доступа",text:"Меню разработчика открыто только владельцу магазина. Войдите в аккаунт владельца в профиле.",action:n.jsx(s,{variant:"tonal",icon:"person",onClick:()=>H("profile"),children:"Перейти в профиль"}),testId:"dev-locked"}),n.jsx("div",{className:"m3-bottom-spacer"}),p?n.jsx(s,{variant:"text",icon:"logout",onClick:$,children:"Выйти из аккаунта"}):null]})}export{vn as DevPage};
