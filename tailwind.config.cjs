/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			// ===== 布局令牌(layout tokens)=====
			// 中文页根字号为 15px、英文页 16px,rem 会随语言缩放;
			// 布局骨架一律用这里的 px 令牌,保证中英切换零位移。
			// 新增加固布局尺寸时,先在这里命名,再在组件里引用,不要散落字面量。
			spacing: {
				sidebar: '304px',  // 侧栏宽度
				avatar: '136px',   // 侧栏头像
				topbar: '64px',    // 移动端顶栏高度
				topgap: '40px',    // 正文区上边距
				gap: '20px',       // 标题容器/切换按钮的统一间距
				pill: '24px',      // 语言切换按钮高度
				sidehead: '20px',  // 侧栏头像上边距
				sidefoot: '24px',  // 侧栏头像下边距
			},
			maxWidth: {
				content: '900px',  // 正文区最大宽度
				article: '750px',  // 博客文章阅读列宽
			},
		},
	},
	plugins: [require("@tailwindcss/typography"),require("daisyui")],
	daisyui: {
		themes: true, // true: all themes | false: only light + dark | array: specific themes like this ["light", "dark", "cupcake"]
		darkTheme: "dark", // name of one of the included themes for dark mode
		logs: false, // Shows info about daisyUI version and used config in the console when building your CSS
	  }
}
