/**
 * Entrypoint serverless da Vercel.
 *
 * Re-exporta o servidor Express empacotado (dist/server.mjs). A Vercel exige
 * um entrypoint em `api/` (ou `app`/`index`/`server` na raiz) que exporte a
 * instância Express por omissão; o `buildCommand` apaga `server.ts` para
 * evitar que a plataforma tente compilar o código-fonte TS inteiro, e este
 * ficheiro é o ponte leve para o bundle pronto.
 */
export { default } from '../dist/server.mjs';
