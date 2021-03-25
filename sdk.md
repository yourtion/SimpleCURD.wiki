# SimpleCURD SDK

## 使用方法

```javascript
// 初始化
var client = new DBCURD("test_curd");
// 获取信息
client.info(console.log);
// 获取列表
client.list({ page: 2 }, console.log)
// 创建数据
client.create({
	username: "Yourtion",
}, console.log)
// 更新数据
client.update(23248, { username: "Yourtion2" }, console.log)
// 获取单条记录
client.get(23248, console.log)
// 获取记录和排名
client.rank(23248, "id", console.log)
// 数据记录自增
client.incr(23248, "weight", console.log)
```

* [DBCURD](#DBCURD)
    * [new client(table, option)](#new_DBCURD_new)
    * [.info(cb)](#DBCURD+info)
    * [.list(listInfo, cb)](#DBCURD+list)
    * [.page(pageInfo, cb)](#DBCURD+page)
    * [._create(data, update, info, cb)](#DBCURD+_create) ℗
    * [.create(data, cb)](#DBCURD+create)
    * [._update(field, value, data, cb)](#DBCURD+_update) ℗
    * [.update(key, data, cb)](#DBCURD+update)
    * [._get(field, data, rankKey, count, cb)](#DBCURD+_get) ℗
    * [.rank(value, rankKey, cb)](#DBCURD+rank)
    * [.get(value, cb)](#DBCURD+get)
    * [._incr(primary, field, count, cb)](#DBCURD+_incr) ℗
    * [.incr(primary, field, cb)](#DBCURD+incr)

[funcCallback](#funcCallback) : `function`

| Param | Type | Description |
| --- | --- | --- |
| err | `Error` | null |
| data | `Object` | undefined |


## new client(table, option)

| Param | Type | Description |
| --- | --- | --- |
| table | `String` | 表名 |
| option | `Object` | 初始化参数 |
| option.field | `String` | 默认主键（id） |
| option.host | `String` | 主机（100jc） |

**Example** `js var client = new DBCURD("test_curd", { field: "openid" });`

## client.info(cb)

获取表信息

**Kind**: instance method of [`DBCURD`](#DBCURD)

| Param | Type | Description |
| --- | --- | --- |
| cb | [`funcCallback`](#funcCallback) | 回调 |

**Example** `js client.info(console.log);`

## client.list(listInfo, cb)

获取列表

**Kind**: instance method of [`DBCURD`](#DBCURD)

| Param | Type | Description |
| --- | --- | --- |
| listInfo | `Object` | 分页参数 |
| listInfo.limit | `Number` | 获取数据数量 |
| listInfo.offset | `Number` | 跳过条数 |
| listInfo.fields | `Boolean` | 所选字段 |
| listInfo.addtion | `Object` | 更多筛选字段 |
| cb | [`funcCallback`](#funcCallback) | 回调 |

**Example** `js client.list({ limit: 2, offset: 2 }, console.log)`

## client.page(pageInfo, cb)

获取列表

**Kind**: instance method of [`DBCURD`](#DBCURD)

| Param | Type | Description |
| --- | --- | --- |
| pageInfo | `Object` | 分页参数 |
| pageInfo.page | `Number` | 第n页 |
| pageInfo.pageCount | `Number` | 每页数量 |
| pageInfo.order | `String` | 排序字段 |
| pageInfo.asc | `Boolean` | 是否升序 |
| pageInfo.fields | `Boolean` | 所选字段 |
| pageInfo.addtion | `Object` | 更多筛选字段 |
| cb | [`funcCallback`](#funcCallback) | 回调 |

**Example** `js client.list({ page: 2 }, console.log)`

## client._create(data, update, info, cb) ℗

创建记录

**Kind**: instance method of [`DBCURD`](#DBCURD) **Access**: private

| Param | Type | Description |
| --- | --- | --- |
| data | `Object` | 收集的数据 |
| update | `Boolean` | 插入冲突是否更新数据 |
| info | `Boolean` | 是否需要数据详情 |
| cb | [`funcCallback`](#funcCallback) | 回调 |

**Example** `js client.create({ username: "Yourtion" }, console.log)`

## client.create(data, cb)

创建记录

**Kind**: instance method of [`DBCURD`](#DBCURD)

| Param | Type | Description |
| --- | --- | --- |
| data | `Object` | 收集的数据 |
| cb | [`funcCallback`](#funcCallback) | 回调 |



## client._update(field, value, data, cb) ℗

更新数据

**Kind**: instance method of [`DBCURD`](#DBCURD) **Access**: private

| Param | Type | Description |
| --- | --- | --- |
| field | `String` | 唯一键名 |
| value | `String` | 唯一键的值 |
| data | `Object` | 更新的数据 |
| cb | [`funcCallback`](#funcCallback) | 回调 |



## client.update(key, data, cb)

更新数据

**Kind**: instance method of [`DBCURD`](#DBCURD)

| Param | Type | Description |
| --- | --- | --- |
| key | `String` | 主键的值 |
| data | `Object` | 更新的数据 |
| cb | [`funcCallback`](#funcCallback) | 回调 |

**Example** `js client.update(23248, { username: "Yourtion2" }, console.log)`

## client._get(field, data, rankKey, count, cb) ℗

获取单条数据和排名

**Kind**: instance method of [`DBCURD`](#DBCURD) **Access**: private

| Param | Type | Description |
| --- | --- | --- |
| field | `String` | 唯一键名 |
| data | `String` | 查询键的值 |
| rankKey | `String` | 排名的键 |
| count | `Boolean` | 计算总数 |
| cb | [`funcCallback`](#funcCallback) | 回调 |



## client.rank(value, rankKey, cb)

获取单条数据和排名

**Kind**: instance method of [`DBCURD`](#DBCURD)

| Param | Type | Description |
| --- | --- | --- |
| value | `String` | 查询键的值 |
| rankKey | `String` | 排名的键 |
| cb | [`funcCallback`](#funcCallback) | 回调 |

**Example** `js client.rank(23248, "id", console.log)`

## client.get(value, cb)

获取单条数据

**Kind**: instance method of [`DBCURD`](#DBCURD)

| Param | Type | Description |
| --- | --- | --- |
| value | `String` | 查询键的值 |
| cb | [`funcCallback`](#funcCallback) | 回调 |

**Example** `js client.get(23248, console.log)`

## client._incr(primary, field, count, cb) ℗

数据条目自增

**Kind**: instance method of [`DBCURD`](#DBCURD) **Access**: private

| Param | Type | Description |
| --- | --- | --- |
| primary | `String` | 主键的值 |
| field | `String` | 需要自增的字段名 |
| count | `Number` | 需要自增数量（默认1） |
| cb | [`funcCallback`](#funcCallback) | 回调 |



## client.incr(primary, field, cb)

数据条目自增 1

**Kind**: instance method of [`DBCURD`](#DBCURD)

| Param | Type | Description |
| --- | --- | --- |
| primary | `String` | 主键的值 |
| field | `String` | 需要自增的字段名 |
| cb | [`funcCallback`](#funcCallback) | 回调 |

**Example** `js client.incr(23248, "weight", console.log)`