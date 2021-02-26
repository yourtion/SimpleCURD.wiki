# 模型 ( Schema ) 相关文档

## 获取模型 ✅

请求地址：**GET** `/scheams`

参数：无参数

### 使用示例：

```javascript
// 获取模型 - /api/scheams 
input = {};
output = {
  "success": true,
  "result": [
    {
      "name": "PWed Feb 24 2021 17:41:19 GMT+0800 (China Standard Time)",
      "id": 15,
      "tables": [
        {
          "schema": {
            "id": {
              "name": "id",
              "type": "Integer",
              "comment": "",
              "nullable": false,
              "default": null
            },
            "article": {
              "name": "article",
              "type": "String",
              "comment": "",
              "nullable": false,
              "default": ""
            },
            "count": {
              "name": "count",
              "type": "Integer",
              "comment": "",
              "nullable": false,
              "default": "0"
            }
          },
          "primary": "id",
          "id": 1,
          "table_name": "collect_test",
          "is_update": 1
        }
      ]
    }
  ]
};

```

## 获取模型数据列表 ✅

请求地址：**GET** `/schema/list`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`table` | query | String | 否 | 是 | 表名
`field` | query | String | 否 | 否 | 查询字段
`operate` | query | ENUM | 否 | 否 | 查询操作符 (=,>,>=,<>,<,<=,like)
`value` | query | String | 否 | 否 | 查询条件
`page` | query | Integer | 否 | 否 | 第n页
`page_count` | query | Integer | 否 | 否 | 每页数量（默认30）
`order` | query | String | 否 | 否 | 排序字段（默认id）
`asc` | query | Boolean | 否 | 否 | 是否升序（默认false）
`limit` | query | Integer | 否 | 否 | 限制n条数据（优先）
`offset` | query | Integer | 否 | 否 | 跳过n条数据（优先）

### 使用示例：

```javascript
// 获取模型数据列表 - /api/schema/list?table=collect_test 
input = {
  "table": "collect_test"
};
output = {
  "success": true,
  "result": {
    "page_data": {
      "page": 1,
      "page_count": 30,
      "count": 1
    },
    "list": [
      {
        "id": 1,
        "article": "AWed Feb 24 2021 17:41:19 GMT+0800 (China Standard Time)",
        "count": 0
      }
    ]
  }
};

```

## 添加表格数据 ✅

请求地址：**POST** `/scheam/:table`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`table` | params | String | 否 | 是 | 表名
`data` | body | Object | 否 | 是 | 需要创建的对象

### 使用示例：

```javascript
// 添加表格数据 - /api/scheam/collect_test 
input = {
  "data": {
    "article": "AWed Feb 24 2021 17:41:19 GMT+0800 (China Standard Time)"
  }
};
output = {
  "success": true,
  "result": "操作成功"
};

```

## 修改表格数据 ✅

请求地址：**PUT** `/scheam/:table`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`table` | params | String | 否 | 是 | 表名
`primary` | body | String | 否 | 是 | 主键名
`data` | body | Object | 否 | 是 | 修改后的对象

### 使用示例：

```javascript
// 修改表格数据 - /api/scheam/collect_test 
input = {
  "primary": "id",
  "data": {
    "count": 10,
    "id": 1,
    "article": "AWed Feb 24 2021 17:41:19 GMT+0800 (China Standard Time)"
  }
};
output = {
  "success": true,
  "result": "操作成功"
};

```

## 删除表格数据 ✅

请求地址：**DELETE** `/scheam/:table`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`table` | params | String | 否 | 是 | 表名
`primary` | query | String | 否 | 是 | 主键名
`id` | query | String | 否 | 是 | 主键值

### 使用示例：

```javascript
// 删除表格数据 - /api/scheam/collect_test?primary=id&id=1 
input = {
  "primary": "id",
  "id": 1
};
output = {
  "success": true,
  "result": "操作成功"
};

```

## 导出Excel ✅

请求地址：**GET** `/schema/export/excel`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`table` | query | String | 否 | 是 | 表名

## 导出CSV ✅

请求地址：**GET** `/schema/export/csv`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`table` | query | String | 否 | 是 | 表名