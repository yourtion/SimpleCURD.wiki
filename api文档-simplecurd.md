# SimpleCURD

数据库管理系统API文档

测试服务器： http://127.0.0.1:4000/api

生成时间： 2/24/2021 4:42:56 PM

JS-SDK（ 基于 axios ）：[jssdk.js](./jssdk.js)

文档列表：

- [首页 ( Index ) 相关](#index)
- [管理员 ( Admin ) 相关](#admin)
- [模型 ( Schema ) 相关](#schema)
- [数据收集 ( Collect ) 相关](#collect)
- [项目 ( Project ) 相关](#project)
- [表格 ( Table ) 相关](#table)
- [类型相关文档](#types)
- [错误信息文档](#errors)

# <a id="index">首页 ( Index ) 相关文档</a>

## 测试路由 ❌

请求地址：**GET** `/index`

参数：无参数
# <a id="admin">管理员 ( Admin ) 相关文档</a>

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
  "password": "Wed Feb 24 2021 16:42:54 GMT+0800 (China Standard Time)"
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
        "updated_at": "2021-02-24T08:42:53.000Z"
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
  "name": "4:42:53 PM",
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
  "id": 13,
  "nickname": "Wed Feb 24 2021 16:42:54 GMT+0800 (China Standard Time)",
  "password": "Wed Feb 24 2021 16:42:54 GMT+0800 (China Standard Time)"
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
// 删除管理员 - /api/admin/delete?admin_id=13 
input = {
  "admin_id": 13
};
output = {
  "success": true,
  "result": "操作成功"
};

```
# <a id="collect">数据收集 ( Collect ) 相关文档</a>

## 数据表信息 ✅

请求地址：**GET** `/collect/:table`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`table` | params | String | 否 | 是 | 表名

### 使用示例：

```javascript
// 数据表信息 - /api/collect/collect_test 
input = {};
output = {
  "success": true,
  "result": {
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
};

```

## 创建收集数据 ✅

请求地址：**POST** `/collect/:table`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`table` | params | String | 否 | 是 | 表名
`data` | body | Object | 否 | 是 | 收集的数据
`update` | body | Boolean | 否 | 否 | 插入冲突是否更新数据
`info` | body | Boolean | 否 | 否 | 是否需要插入后详情

### 使用示例：

```javascript
// 创建收集数据 - /api/collect/collect_test 
input = {
  "data": {
    "article": "CWed Feb 24 2021 16:42:53 GMT+0800 (China Standard Time)"
  }
};
output = {
  "success": true,
  "result": "操作成功"
};

// 创建收集数据 - /api/collect/collect_test 
input = {
  "data": {
    "count": 30,
    "id": 1,
    "article": "AWed Feb 24 2021 16:42:53 GMT+0800 (China Standard Time)"
  },
  "update": true
};
output = {
  "success": true,
  "result": "操作成功"
};

```

## 修改收集数据 ✅

请求地址：**PUT** `/collect/:table`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`table` | params | String | 否 | 是 | 表名
`field` | body | String | 否 | 是 | 唯一键名
`data` | body | Object | 否 | 是 | 需要修改的对象

### 使用示例：

```javascript
// 修改收集数据 - /api/collect/collect_test 
input = {
  "field": "id",
  "data": {
    "count": 20,
    "id": 2
  }
};
output = {
  "success": true,
  "result": "操作成功"
};

```

## 获取收集数据列表 ✅

请求地址：**GET** `/collect/:table/list`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`table` | params | String | 否 | 是 | 表名
`page` | query | Integer | 否 | 否 | 第n页
`page_count` | query | Integer | 否 | 否 | 每页数量（默认30）
`order` | query | String | 否 | 否 | 排序字段（默认id）
`asc` | query | Boolean | 否 | 否 | 是否升序（默认false）
`limit` | query | Integer | 否 | 否 | 限制n条数据（优先）
`offset` | query | Integer | 否 | 否 | 跳过n条数据（优先）

### 使用示例：

```javascript
// 获取收集数据列表 - /api/collect/collect_test/list 
input = {};
output = {
  "success": true,
  "result": {
    "page_data": {
      "page": 1,
      "page_count": 30,
      "count": 2
    },
    "list": [
      {
        "id": 1,
        "article": "AWed Feb 24 2021 16:42:53 GMT+0800 (China Standard Time)",
        "count": 30
      },
      {
        "id": 2,
        "article": "CWed Feb 24 2021 16:42:53 GMT+0800 (China Standard Time)",
        "count": 0
      }
    ]
  }
};

```

## 获取收集数据条目 ✅

请求地址：**GET** `/collect/:table/item`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`table` | params | String | 否 | 是 | 表名
`field` | query | String | 否 | 是 | 键名
`data` | query | String | 否 | 是 | 键值
`rank` | query | String | 否 | 否 | 排名字段
`count` | query | Boolean | 否 | 否 | 是否获取总数

### 使用示例：

```javascript
// 获取收集数据条目 - /api/collect/collect_test/item?field=id&data=2&rank=id&count=true 
input = {
  "field": "id",
  "data": 2,
  "rank": "id",
  "count": true
};
output = {
  "success": true,
  "result": {
    "id": 2,
    "article": "CWed Feb 24 2021 16:42:53 GMT+0800 (China Standard Time)",
    "count": 2,
    "rank": 1
  }
};

```

## 获取收集数据列自增 ✅

请求地址：**POST** `/collect/:table/incr`

### 参数：

参数名 | 位置 | 类型 | 格式化 | 必填 | 说明 
---|---|---|---|---|---
`table` | params | String | 否 | 是 | 表名
`primary` | body | String | 否 | 是 | 主键值
`primaryName` | body | String | 否 | 否 | 主键名
`field` | body | String | 否 | 是 | 增加键
`count` | body | Integer | 否 | 否 | 增加数量(默认1)

### 使用示例：

```javascript
// 获取收集数据列自增 - /api/collect/collect_test/incr 
input = {
  "primary": "2",
  "field": "count",
  "count": 2
};
output = {
  "success": true,
  "result": "操作成功"
};

```
# <a id="project">项目 ( Project ) 相关文档</a>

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
# <a id="schema">模型 ( Schema ) 相关文档</a>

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
      "name": "PWed Feb 24 2021 16:42:53 GMT+0800 (China Standard Time)",
      "id": 12,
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
        "article": "AWed Feb 24 2021 16:42:53 GMT+0800 (China Standard Time)",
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
    "article": "AWed Feb 24 2021 16:42:53 GMT+0800 (China Standard Time)"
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
    "article": "AWed Feb 24 2021 16:42:53 GMT+0800 (China Standard Time)"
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
# <a id="table">表格 ( Table ) 相关文档</a>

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
# <a id="types">类型相关文档</a>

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

# <a id="errors">错误信息文档</a>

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