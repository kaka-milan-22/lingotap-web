# 做了个开源 Chrome 插件，把读技术文档时遇到的词和原句一起收藏

我是 LingoTap 的开发者 Kaka。比如读到 “The deployment was rolled back after the error rate rose.”，单记一个 *roll* 很难还原原文。在网页里选整句翻译，可以结合上下文理解 *rolled back*，听原文，把表达和例句放进当前浏览器的生词本。

扩展用 TypeScript 和 WXT 开发。可以选 OpenAI、Claude 或自定义兼容接口。使用云服务需要自己的 API Key，调用可能产生费用；选区会发给选定的服务商。生词本留在本地，可导出 JSON。官网提供预设数据演示，手机上也能试。

[官网与演示](https://lingotap.kakacn.com/zh-cn/?utm_source=v2ex&utm_medium=referral&utm_campaign=community) · [GitHub](https://github.com/kaka-milan-22/LingoTap)

欢迎反馈具体的阅读场景。如果某类网页的选区操作不顺手，可以附 Chrome 版本和公开可复现的步骤。
