# 表格 ( Table ) 相关文档

## 表格列表 ✅

请求地址：**GET** `/tables`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`page` | query | Integer | 否 | 否 | 第n页
`page_count` | query | Integer | 否 | 否 | 每页数量（默认30）
`order` | query | String | 否 | 否 | 排序字段（默认id）
`asc` | query | Boolean | 否 | 否 | 是否升序（默认false）
`limit` | query | Integer | 否 | 否 | 限制n条数据（优先）
`offset` | query | Integer | 否 | 否 | 跳过n条数据（优先）

### 使用示例：

```javascript
// 表格列表 - /api/tables 
input = {};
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
        "name": "collect_test",
        "project_id": 12,
        "is_offline": 0,
        "is_update": 1,
        "note": null,
        "created_at": "2021-02-24T08:42:55.000Z",
        "updated_at": "2021-02-24T08:42:55.000Z"
      }
    ]
  }
};

```

## 添加表格数据 ✅

请求地址：**POST** `/table`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`name` | body | String | 否 | 否 | 表名
`project_id` | body | Integer | 否 | 否 | 项目ID
`database_id` | body | NullableInteger | 否 | 否 | 数据库
`is_offline` | body | Integer | 否 | 否 | 是否下线
`note` | body | NullableString | 否 | 否 | 备注

### 使用示例：

```javascript
// 添加表格数据 - /api/table 
input = {
  "name": "collect_test",
  "project_id": 12
};
output = {
  "success": true,
  "result": "操作成功"
};

```

## 获取表格信息 ✅

请求地址：**GET** `/table`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`table_id` | query | Integer | 否 | 否 | 数据表ID

### 使用示例：

```javascript
// 获取表格信息 - /api/table?table_id=1 
input = {
  "table_id": 1
};
output = {
  "success": true,
  "result": {
    "id": 1,
    "name": "collect_test",
    "project_id": 12,
    "is_offline": 0,
    "is_update": 1,
    "note": "2021-02-24T08:42:55.665Z",
    "created_at": "2021-02-24T08:42:55.000Z",
    "updated_at": "2021-02-24T08:42:55.000Z"
  }
};

```

## 修改表格信息 ✅

请求地址：**PUT** `/table`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`id` | body | Integer | 否 | 是 | 数据表ID
`name` | body | String | 否 | 否 | 表名
`project_id` | body | Integer | 否 | 否 | 项目ID
`database_id` | body | NullableInteger | 否 | 否 | 数据库
`is_offline` | body | Integer | 否 | 否 | 是否下线
`note` | body | NullableString | 否 | 否 | 备注

### 使用示例：

```javascript
// 修改表格信息 - /api/table 
input = {
  "id": 1,
  "note": "2021-02-24T08:42:55.665Z"
};
output = {
  "success": true,
  "result": "操作成功"
};

```

## 删除表格 ✅

请求地址：**DELETE** `/table`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`table_id` | query | Integer | 否 | 否 | 数据表ID

### 使用示例：

```javascript
// 删除表格 - /api/table?table_id=1 
input = {
  "table_id": 1
};
output = {
  "success": true,
  "result": "操作成功"
};

```