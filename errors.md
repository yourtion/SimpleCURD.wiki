# 错误类型
错误 | 错误码 | 描述 | 显示 | 日志 
---|---|---|---|---
`INTERNAL_ERROR` | -1000 | 内部错误 | 是 | 是
`RATE_LIMITED` | -1001 | 请求过多 | 是 | 否
`MISSING_PARAMETER` | -1002 | 缺少参数 | 是 | 否
`INVALID_PARAMETER` | -1003 | 参数不合法 | 是 | 否
`PERMISSIONS_ERROR` | -1004 | 权限不足 | 是 | 是
`NOT_FOUND_ERROR` | -1005 | 找不到内容 | 是 | 否
`EXCE_INVALID_ERROR` | -1006 | 不合法执行 | 是 | 否
`DATABASE_ERROR` | -1007 | 数据库错误 | 否 | 是
`REPEAT_ERROR` | -1008 | 该记录已经存在 | 是 | 否
`DEPEND_ERROR` | -1009 | 数据存在依赖 | 是 | 否