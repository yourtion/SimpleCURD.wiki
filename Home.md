# SimpleCURD

数据库管理系统API文档

测试服务器： http://127.0.0.1:4000/api

生成时间： 2/24/2021 4:42:56 PM

JS-SDK（ 基于 axios ）：[jssdk.js](./jssdk.js)

文档列表：

- [/index - 首页相关文档](wikiindex)
  - GET `/index` - 测试路由
- [/admin - 管理员相关文档](wikiadmin)
  - POST `/admin/login` - 管理员登录
  - POST `/admin/change_password` - 更改管理员密码
  - GET `/admin/logout` - 管理员退出登录
  - GET `/admins` - 管理员列表
  - GET `/admins/simple` - 管理员简化列表
  - POST `/admin/add` - 添加管理员
  - PUT `/admin/edit` - 修改管理员信息
  - DELETE `/admin/delete` - 删除管理员
- [/schema - 模型相关文档](wikischema)
  - GET `/scheams` - 获取模型
  - GET `/schema/list` - 获取模型数据列表
  - POST `/scheam/:table` - 添加表格数据
  - PUT `/scheam/:table` - 修改表格数据
  - DELETE `/scheam/:table` - 删除表格数据
  - GET `/schema/export/excel` - 导出Excel
  - GET `/schema/export/csv` - 导出CSV
- [/collect - 数据收集相关文档](wikicollect)
  - GET `/collect/:table` - 数据表信息
  - POST `/collect/:table` - 创建收集数据
  - PUT `/collect/:table` - 修改收集数据
  - GET `/collect/:table/list` - 获取收集数据列表
  - GET `/collect/:table/item` - 获取收集数据条目
  - POST `/collect/:table/incr` - 获取收集数据列自增
- [/project - 项目相关文档](wikiproject)
  - GET `/projects` - 项目列表
  - POST `/project` - 创建项目
  - GET `/project` - 获取项目信息
  - PUT `/project` - 修改项目信息
  - DELETE `/project` - 删除项目
  - POST `/project/role` - 更新项目授权
- [/table - 表格相关文档](wikitable)
  - GET `/tables` - 表格列表
  - POST `/table` - 添加表格数据
  - GET `/table` - 获取表格信息
  - PUT `/table` - 修改表格信息
  - DELETE `/table` - 删除表格