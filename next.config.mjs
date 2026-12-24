/** @type {import('next').NextConfig} */
const nextConfig = {
  // 首頁依 ?page= 動態產生，部署後仍需要讀得到文章檔
  outputFileTracingIncludes: { '/': ['./posts/**/*'] },
}

export default nextConfig
