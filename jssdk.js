
    // SimpleCURD 2/24/2021 5:41:20 PM
    import axios from 'axios';
    const BASE = "http://127.0.0.1:4000/api";

    const api = {
      instance: axios.create({
        baseURL: BASE,
      }),
      
    // 测试路由
    getIndex(
      
      ) {
      return this.instance.get(
        '/index'
        )
    },

    // 管理员登录
    postAdminLogin(
      
      { username, password, remember }) {
      return this.instance.post(
        '/admin/login'
        , { username, password, remember })
    },

    // 更改管理员密码
    postAdminChange_password(
      
      { old_password, password }) {
      return this.instance.post(
        '/admin/change_password'
        , { old_password, password })
    },

    // 管理员退出登录
    getAdminLogout(
      
      ) {
      return this.instance.get(
        '/admin/logout'
        )
    },

    // 管理员列表
    getAdmins(
      
      { page, page_count, order, asc, limit, offset }) {
      return this.instance.get(
        '/admins'
        , {
        params: { page, page_count, order, asc, limit, offset }
      })
    },

    // 管理员简化列表
    getAdminsSimple(
      
      ) {
      return this.instance.get(
        '/admins/simple'
        )
    },

    // 添加管理员
    postAdminAdd(
      
      { id, name, nickname, password, role, note }) {
      return this.instance.post(
        '/admin/add'
        , { id, name, nickname, password, role, note })
    },

    // 修改管理员信息
    putAdminEdit(
      
      { id, name, nickname, password, role, note }) {
      return this.instance.put(
        '/admin/edit'
        , { id, name, nickname, password, role, note })
    },

    // 删除管理员
    deleteAdminDelete(
      
      ) {
      return this.instance.delete(
        '/admin/delete'
        )
    },

    // 数据表信息
    getCollectTable(
      table,
      ) {
      return this.instance.get(
        `/collect/${table}`
        )
    },

    // 创建收集数据
    postCollectTable(
      table,
      { data, update, info }) {
      return this.instance.post(
        `/collect/${table}`
        , { data, update, info })
    },

    // 修改收集数据
    putCollectTable(
      table,
      { field, data }) {
      return this.instance.put(
        `/collect/${table}`
        , { field, data })
    },

    // 获取收集数据列表
    getCollectTableList(
      table,
      { page, page_count, order, asc, limit, offset }) {
      return this.instance.get(
        `/collect/${table}/list`
        , {
        params: { page, page_count, order, asc, limit, offset }
      })
    },

    // 获取收集数据条目
    getCollectTableItem(
      table,
      { field, data, rank, count }) {
      return this.instance.get(
        `/collect/${table}/item`
        , {
        params: { field, data, rank, count }
      })
    },

    // 获取收集数据列自增
    postCollectTableIncr(
      table,
      { primary, primaryName, field, count }) {
      return this.instance.post(
        `/collect/${table}/incr`
        , { primary, primaryName, field, count })
    },

    // 项目列表
    getProjects(
      
      { page, page_count, order, asc, limit, offset }) {
      return this.instance.get(
        '/projects'
        , {
        params: { page, page_count, order, asc, limit, offset }
      })
    },

    // 创建项目
    postProject(
      
      { name, note }) {
      return this.instance.post(
        '/project'
        , { name, note })
    },

    // 获取项目信息
    getProject(
      
      { project_id }) {
      return this.instance.get(
        '/project'
        , {
        params: { project_id }
      })
    },

    // 修改项目信息
    putProject(
      
      { id, name, note }) {
      return this.instance.put(
        '/project'
        , { id, name, note })
    },

    // 删除项目
    deleteProject(
      
      ) {
      return this.instance.delete(
        '/project'
        )
    },

    // 更新项目授权
    postProjectRole(
      
      { project_id, deleted, added }) {
      return this.instance.post(
        '/project/role'
        , { project_id, deleted, added })
    },

    // 获取模型
    getScheams(
      
      ) {
      return this.instance.get(
        '/scheams'
        )
    },

    // 获取模型数据列表
    getSchemaList(
      
      { table, field, operate, value, page, page_count, order, asc, limit, offset }) {
      return this.instance.get(
        '/schema/list'
        , {
        params: { table, field, operate, value, page, page_count, order, asc, limit, offset }
      })
    },

    // 添加表格数据
    postScheamTable(
      table,
      { data }) {
      return this.instance.post(
        `/scheam/${table}`
        , { data })
    },

    // 修改表格数据
    putScheamTable(
      table,
      { primary, data }) {
      return this.instance.put(
        `/scheam/${table}`
        , { primary, data })
    },

    // 删除表格数据
    deleteScheamTable(
      table,
      ) {
      return this.instance.delete(
        `/scheam/${table}`
        )
    },

    // 导出Excel
    getSchemaExportExcel(
      
      { table }) {
      return this.instance.get(
        '/schema/export/excel'
        , {
        params: { table }
      })
    },

    // 导出CSV
    getSchemaExportCsv(
      
      { table }) {
      return this.instance.get(
        '/schema/export/csv'
        , {
        params: { table }
      })
    },

    // 表格列表
    getTables(
      
      { page, page_count, order, asc, limit, offset }) {
      return this.instance.get(
        '/tables'
        , {
        params: { page, page_count, order, asc, limit, offset }
      })
    },

    // 添加表格数据
    postTable(
      
      { name, project_id, database_id, is_offline, note }) {
      return this.instance.post(
        '/table'
        , { name, project_id, database_id, is_offline, note })
    },

    // 获取表格信息
    getTable(
      
      { table_id }) {
      return this.instance.get(
        '/table'
        , {
        params: { table_id }
      })
    },

    // 修改表格信息
    putTable(
      
      { id, name, project_id, database_id, is_offline, note }) {
      return this.instance.put(
        '/table'
        , { id, name, project_id, database_id, is_offline, note })
    },

    // 删除表格
    deleteTable(
      
      ) {
      return this.instance.delete(
        '/table'
        )
    }
    };

    export default api;
  