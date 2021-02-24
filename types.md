## 默认数据类型

类型 | 描述 | 检查 | 格式化 | 解析 
---|---|---|---|---
`Boolean` | 布尔值 | 是 | 是 | 否
`Date` | 日期(2017-05-01) | 是 | 否 | 否
`String` | 字符串 | 是 | 否 | 否
`TrimString` | 自动去首尾空格的字符串 | 是 | 是 | 否
`Number` | 数值 | 是 | 否 | 是
`Integer` | 整数 | 是 | 是 | 否
`Float` | 浮点数 | 是 | 是 | 否
`Object` | 对象 | 是 | 否 | 否
`Array` | 数组 | 是 | 否 | 否
`JSON` | 来源于JSON字符串的对象 | 是 | 是 | 否
`JSONString` | JSON字符串 | 是 | 是 | 否
`Any` | 任意类型 | 是 | 否 | 否
`MongoIdString` | MongoDB ObjectId 字符串 | 是 | 否 | 否
`Email` | 邮箱地址 | 是 | 否 | 否
`Domain` | 域名（比如：domain.com） | 是 | 否 | 否
`Alpha` | 字母字符串（a-zA-Z） | 是 | 否 | 否
`AlphaNumeric` | 字母和数字字符串（a-zA-Z0-9） | 是 | 否 | 否
`Ascii` | ASCII字符串 | 是 | 否 | 否
`Base64` | base64字符串 | 是 | 否 | 否
`URL` | URL字符串 | 是 | 否 | 否
`ENUM` | 枚举类型 | 是 | 否 | 否
`IntArray` | 逗号分隔的Int数组 | 是 | 否 | 是
`StringArray` | 逗号分隔的字符串数组 | 是 | 是 | 是
`NullableString` | 可为null字符串 | 是 | 否 | 否
`NullableInteger` | 可为null整数 | 是 | 是 | 否

## 自定义数据类型

类型 | 描述 | 检查 | 格式化 | 解析 
---|---|---|---|---
