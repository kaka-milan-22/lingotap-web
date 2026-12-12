# 分享一个开源 Chrome 英语阅读插件：把生词和原句一起留下

大家好，我是 Kaka，LingoTap 的开发者。读文档时遇到 *drain*，在 “drain a node” 和 “drain the queue” 里，理解它要看后面的对象。我想保存的是自己读到的用法，所以做了一个能把词和原句一起收藏的扩展。

在网页中选中完整句子，点击翻译，可以看当前语境里的意思、听原文发音，再决定收藏哪个词。生词本存在当前 Chrome profile，可导出 JSON。翻译会把选区发给你设置的 AI Provider；可选 OpenAI、Claude 或兼容接口。云服务一般需要自备 API Key，按服务商价格计费。本地兼容服务是否需要 Key 由服务端决定。

[先试不用 Key 的网页演示](https://lingotap.kakacn.com/zh-cn/?utm_source=linux_do&utm_medium=referral&utm_campaign=community#demo) · [扩展源码](https://github.com/kaka-milan-22/LingoTap)

如果你也用英文技术文档积累表达，想听听你会保留怎样的例句，尤其是隔一周还愿意复习的那种。
