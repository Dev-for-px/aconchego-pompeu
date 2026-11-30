// Arquivo em JavaScript puro (não .ts): o servidor da Hostinger tem um Linux antigo e
// compila o site com o SWC em WebAssembly, que não lê next.config.ts.
import { createRequire } from "node:module";
const pacote = createRequire(import.meta.url)("./package.json");

// Na Hostinger (HOSTINGER=1) as fotos não passam pelo redimensionador (sharp/libvips não roda
// no Linux de lá); elas já são enviadas leves e em WebP pelo painel.
const naHostinger = process.env.HOSTINGER === "1";

/** @type {import("next").NextConfig} */

const nextConfig = {
  // Versão do site (docs/CHANGELOG.md) — aparece no painel em Mais
  env: { NEXT_PUBLIC_VERSAO: pacote.version },
  // Código do navegador sai minificado e sem "source maps" (não dá para ver o código original)
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
  images: {
    unoptimized: naHostinger,
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400, // 31 dias: fotos não mudam de endereço (nome novo a cada envio)
    remotePatterns: [{ protocol: "https", hostname: "yfjdwxdqhvggsibigqif.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
