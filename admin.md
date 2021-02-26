# 管理员 ( Admin ) 相关文档

## 管理员登录 ✅

请求地址：**POST** `/admin/login`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`username` | body | String | 否 | 是 | 管理员用户名
`password` | body | String | 否 | 是 | 管理员密码
`remember` | body | Boolean | 否 | 否 | 记住我（对Web有效，生成cookie）

### 使用示例：

```javascript
// 管理员登录 - 成功 - /api/admin/login 
input = {
  "username": "yourtion",
  "password": "123456"
};
output = {
  "success": true,
  "result": {
    "msg": "登录成功",
    "nickname": "Yourtion",
    "user": "yourtion",
    "role": "super",
    "projects": []
  }
};

// 管理员登录 - 失败 - /api/admin/login 
input = {
  "username": "yourtion",
  "password": "123456"
};
output = {
  "success": false,
  "error_code": -1,
  "message": "用户名或密码错误",
  "msg": "用户名或密码错误"
};

```

## 更改管理员密码 ✅

请求地址：**POST** `/admin/change_password`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`old_password` | body | String | 否 | 是 | 原密码
`password` | body | String | 否 | 是 | 新密码

### 使用示例：

```javascript
// 更改管理员密码 - /api/admin/change_password 
input = {
  "old_password": "123456",
  "password": "Wed Feb 24 2021 17:41:19 GMT+0800 (China Standard Time)"
};
output = {
  "success": true,
  "result": "操作成功"
};

```

## 管理员退出登录 ✅

请求地址：**GET** `/admin/logout`

参数：无参数

### 使用示例：

```javascript
// 管理员退出登录 - 失败 - /api/admin/logout 
input = {};
output = {
  "success": true,
  "result": "你还没有登录，先登录下再试试！"
};

// 管理员登录 - 成功 - /api/admin/logout 
input = {};
output = {
  "success": true,
  "result": "退出成功"
};

```

## 管理员列表 ✅

请求地址：**GET** `/admins`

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
// 管理员列表 - /api/admins 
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
        "name": "yourtion",
        "nickname": "Yourtion",
        "role": "super",
        "note": null,
        "created_at": "2019-10-08T09:48:21.000Z",
        "updated_at": "2021-02-24T09:41:19.000Z"
      }
    ]
  }
};

```

## 管理员简化列表 ✅

请求地址：**GET** `/admins/simple`

参数：无参数

### 使用示例：

```javascript
// 管理员简化列表 - /api/admins/simple 
input = {};
output = {
  "success": true,
  "result": [
    {
      "id": 1,
      "name": "yourtion"
    }
  ]
};

```

## 添加管理员 ✅

请求地址：**POST** `/admin/add`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`id` | body | Integer | 否 | 否 | 管理员ID
`name` | body | String | 否 | 是 | 管理员用户名
`nickname` | body | String | 否 | 否 | 管理员昵称
`password` | body | String | 否 | 是 | 密码
`role` | body | ENUM | 否 | 是 | 权限（super 超级管理员、editor 编辑、viewer 查看） (super,editor,viewer)
`note` | body | NullableString | 否 | 否 | 备注

### 使用示例：

```javascript
// 添加管理员 - /api/admin/add 
input = {
  "name": "5:41:19 PM",
  "password": "123456789",
  "role": "editor",
  "nickname": "Yourtion"
};
output = {
  "success": true,
  "result": "操作成功"
};

```

## 修改管理员信息 ✅

请求地址：**PUT** `/admin/edit`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`id` | body | Integer | 否 | 是 | 管理员ID
`name` | body | String | 否 | 否 | 管理员用户名
`nickname` | body | String | 否 | 否 | 管理员昵称
`password` | body | String | 否 | 否 | 密码
`role` | body | ENUM | 否 | 否 | 权限（super 超级管理员、editor 编辑、viewer 查看） (super,editor,viewer)
`note` | body | NullableString | 否 | 否 | 备注

### 使用示例：

```javascript
// 修改管理员信息 - /api/admin/edit 
input = {
  "id": 16,
  "nickname": "Wed Feb 24 2021 17:41:19 GMT+0800 (China Standard Time)",
  "password": "Wed Feb 24 2021 17:41:19 GMT+0800 (China Standard Time)"
};
output = {
  "success": true,
  "result": "操作成功"
};

```

## 删除管理员 ✅

请求地址：**DELETE** `/admin/delete`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`admin_id` | query | Integer | 否 | 是 | 管理员ID

### 使用示例：

```javascript
// 删除管理员 - /api/admin/delete?admin_id=16 
input = {
  "admin_id": 16
};
output = {
  "success": true,
  "result": "操作成功"
};

```