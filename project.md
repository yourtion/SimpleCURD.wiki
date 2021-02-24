# 项目 ( Project ) 相关文档

## 项目列表 ✅

请求地址：**GET** `/projects`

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
// 项目列表 - /api/projects 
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
        "id": 12,
        "name": "PWed Feb 24 2021 16:42:53 GMT+0800 (China Standard Time)",
        "note": "2021-02-24T08:42:55.284Z",
        "created_at": "2021-02-24T08:42:55.000Z",
        "updated_at": "2021-02-24T08:42:55.000Z",
        "admin": null
      }
    ]
  }
};

```

## 创建项目 ✅

请求地址：**POST** `/project`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`name` | body | String | 否 | 否 | 项目名称
`note` | body | NullableString | 否 | 否 | 项目备注

### 使用示例：

```javascript
// 创建项目 - /api/project 
input = {
  "name": "PWed Feb 24 2021 16:42:53 GMT+0800 (China Standard Time)"
};
output = {
  "success": true,
  "result": "操作成功"
};

```

## 获取项目信息 ✅

请求地址：**GET** `/project`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`project_id` | query | Integer | 否 | 是 | 项目ID

### 使用示例：

```javascript
// 获取项目信息 - /api/project?project_id=12 
input = {
  "project_id": 12
};
output = {
  "success": true,
  "result": {
    "id": 12,
    "name": "PWed Feb 24 2021 16:42:53 GMT+0800 (China Standard Time)",
    "note": "2021-02-24T08:42:55.284Z",
    "created_at": "2021-02-24T08:42:55.000Z",
    "updated_at": "2021-02-24T08:42:55.000Z"
  }
};

```

## 修改项目信息 ✅

请求地址：**PUT** `/project`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`id` | body | Integer | 否 | 是 | 项目ID
`name` | body | String | 否 | 否 | 项目名称
`note` | body | NullableString | 否 | 否 | 项目备注

### 使用示例：

```javascript
// 修改项目信息 - /api/project 
input = {
  "id": 12,
  "note": "2021-02-24T08:42:55.284Z"
};
output = {
  "success": true,
  "result": "操作成功"
};

```

## 删除项目 ✅

请求地址：**DELETE** `/project`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`project_id` | query | Integer | 否 | 是 | 项目ID

### 使用示例：

```javascript
// 删除项目 - /api/project?project_id=12 
input = {
  "project_id": 12
};
output = {
  "success": true,
  "result": "操作成功"
};

```

## 更新项目授权 ✅

请求地址：**POST** `/project/role`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`project_id` | body | Integer | 否 | 是 | 项目ID
`deleted` | body | Array | 否 | 是 | 删除授权管理员IDs
`added` | body | Array | 否 | 是 | 添加授权管理员IDs

### 使用示例：

```javascript
// 更新项目授权 - /api/project/role 
input = {
  "project_id": 12,
  "deleted": [
    1
  ],
  "added": [
    1
  ]
};
output = {
  "success": true,
  "result": "操作成功"
};

```