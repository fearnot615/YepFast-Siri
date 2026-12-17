# YepFast 脚本兼容性测试

仅用于自己的设备。三个脚本只返回固定文字，不读取请求、密钥或存储，不发起网络请求。没有接入任何模型。

将下方地址复制到 HTTPS 重写的「导入重写规则」。使用前请检查仓库地址与默认分支。

```
https://raw.githubusercontent.com/fearnot615/YepFast-Siri/main/test.conf
```

确认仅有 example.org 和以下三条规则。若缺少规则或类型不同，先停用并检查导入结果。测试期间使用规则模式，在 Safari 中逐个打开链接。

| 测试 | 脚本类型 | 预期正文 |
| --- | --- | --- |
| [flat](https://example.org/yepfast-flat) | Echo Response | YEP-OK-FLAT |
| [nested](https://example.org/yepfast-nested) | Request Header | YEP-OK-NESTED |
| [body](https://example.org/yepfast-body) | Response Body（需要响应体） | YEP-OK-BODY |

前两项测试请求阶段的直接响应。第三项需先收到服务器响应，受网络和站点状态影响。只有看到对应文字才算通过。白屏或 404 不能单独证明客户端不支持脚本。通过也不能保证 Siri 项目的存储、网络请求或页面功能可用。

完成后删除测试分组。不要向仓库上传订阅地址、日志或密钥。