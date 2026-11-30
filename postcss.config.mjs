// Só usado no build com webpack (Hostinger: `npm run build:hostinger`).
// Na Vercel o Tailwind roda pelo Turbopack (regra em next.config.mjs) e aqui fica vazio.
const comWebpack = process.env.HOSTINGER === "1";
export default { plugins: comWebpack ? { "@tailwindcss/postcss": {} } : {} };
